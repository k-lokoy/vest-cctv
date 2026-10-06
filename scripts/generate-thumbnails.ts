import { createServer } from "node:http";
import { access, mkdir, rename, rm } from "node:fs/promises";
import { constants } from "node:fs";
import { delimiter, join } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import type Hls from "hls.js";
import { chromium } from "playwright-core";
import { feeds } from "../src/components/Feeds/feeds.ts";

declare global {
  interface Window {
    Hls: typeof Hls;
    captureHls?: Hls;
  }
}

const require = createRequire(import.meta.url);
const hlsScriptPath = require.resolve("hls.js/dist/hls.min.js");
const outputDirectory = fileURLToPath(new URL("../public/thumbs/", import.meta.url));
const captureTimeoutMs = 60_000;
const width = 1280;
const height = 720;

async function findChromiumExecutable(): Promise<string> {
  const executableNames =
    process.platform === "win32"
      ? ["chrome.exe", "chromium.exe", "msedge.exe"]
      : ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"];
  const candidates = [
    process.env.CHROMIUM_PATH,
    ...((process.env.PATH ?? "").split(delimiter).flatMap((directory) =>
      executableNames.map((name) => join(directory, name)),
    )),
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      await access(candidate, constants.X_OK);
      return candidate;
    } catch {
      // Try the next browser executable on PATH.
    }
  }

  throw new Error(
    "Chromium is required. Install Chromium or Chrome and ensure it is on PATH (or set CHROMIUM_PATH).",
  );
}

function startCaptureServer(): Promise<{ server: ReturnType<typeof createServer>; url: string }> {
  const server = createServer((_request, response) => {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html>
      <html><head><style>
        html, body { margin: 0; width: ${width}px; height: ${height}px; overflow: hidden; background: #000; }
        video { display: block; width: ${width}px; height: ${height}px; object-fit: cover; }
      </style></head>
      <body><video id="feed" autoplay muted playsinline></video></body></html>`);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("Could not determine the thumbnail capture server address."));
        return;
      }
      resolve({ server, url: `http://127.0.0.1:${address.port}` });
    });
  });
}

async function waitForVideoFrame(page: import("playwright-core").Page, source: string): Promise<void> {
  await page.evaluate(
    ({ streamUrl, timeoutMs }) =>
      new Promise<void>((resolve, reject) => {
        const video = document.querySelector<HTMLVideoElement>("#feed");
        if (!video) {
          reject(new Error("Capture page is missing its video element."));
          return;
        }
        const hls = new window.Hls();
        window.captureHls = hls;
        let settled = false;
        let firstMediaTime: number | undefined;

        const finish = (error?: Error) => {
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          if (error) {
            hls.destroy();
            delete window.captureHls;
            reject(error);
          } else {
            resolve();
          }
        };

        const timeout = setTimeout(
          () => finish(new Error(`No video frame received within ${timeoutMs / 1000} seconds.`)),
          timeoutMs,
        );

        hls.on(window.Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            finish(new Error(`HLS playback failed: ${data.details}`));
          }
        });

        hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch((error) => finish(error));
        });

        video.addEventListener(
          "playing",
          () => {
            const checkFrame = (_now: number, metadata: VideoFrameCallbackMetadata) => {
              if (firstMediaTime === undefined) firstMediaTime = metadata.mediaTime;
              if (metadata.mediaTime - firstMediaTime >= 5) {
                finish();
              } else {
                video.requestVideoFrameCallback(checkFrame);
              }
            };
            video.requestVideoFrameCallback(checkFrame);
          },
          { once: true },
        );

        hls.loadSource(streamUrl);
        hls.attachMedia(video);
      }),
    { streamUrl: source, timeoutMs: captureTimeoutMs },
  );
}

async function main(): Promise<void> {
  const requestedIds = process.argv.slice(2).filter((argument) => argument !== "--");
  if (requestedIds.length > 1) {
    throw new Error("Pass at most one feed ID, or omit it to generate thumbnails for all feeds.");
  }
  const selectedFeeds = requestedIds.length
    ? feeds.filter((feed) => feed.id === requestedIds[0])
    : feeds;
  if (requestedIds.length && selectedFeeds.length === 0) {
    throw new Error(`Unknown feed ID: ${requestedIds[0]}`);
  }

  const executablePath = await findChromiumExecutable();
  const { server, url } = await startCaptureServer();
  let browser;

  try {
    browser = await chromium.launch({ executablePath, headless: true });
    await mkdir(outputDirectory, { recursive: true });
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.goto(url);
    await page.addScriptTag({ path: hlsScriptPath });

    const failures = [];
    for (const feed of selectedFeeds) {
      const outputFile = fileURLToPath(new URL(`../public/thumbs/${feed.id}.jpg`, import.meta.url));
      const temporaryFile = fileURLToPath(new URL(`../public/thumbs/${feed.id}.tmp.jpg`, import.meta.url));

      console.log(`Generating ${feed.id}.jpg (${feed.title})`);
      try {
        await page.evaluate(() => {
          if (window.captureHls) {
            window.captureHls.destroy();
            delete window.captureHls;
          }
          const video = document.querySelector<HTMLVideoElement>("#feed");
          if (!video) throw new Error("Capture page is missing its video element.");
          video.pause();
          video.removeAttribute("src");
          video.load();
        });
        await waitForVideoFrame(page, feed.src);
        await page.locator("#feed").screenshot({ path: temporaryFile, type: "jpeg", quality: 90 });
        await rename(temporaryFile, outputFile);
        console.log(`Saved ${outputFile}`);
      } catch (error) {
        await rm(temporaryFile, { force: true });
        const message = error instanceof Error ? error.message : String(error);
        failures.push({ feed, message });
        console.error(`Failed ${feed.id}: ${message}`);
      }
    }

    if (failures.length > 0) {
      throw new Error(`Thumbnail generation failed for ${failures.length} of ${selectedFeeds.length} feeds.`);
    }

    console.log(`Generated ${selectedFeeds.length} thumbnails in ${outputDirectory}`);
  } finally {
    if (browser) await browser.close();
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
