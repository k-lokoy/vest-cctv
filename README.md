# Vest CCTV

Vest CCTV is a web-based traffic camera viewer for Vestlandet. It collects live HLS video streams from several local and public sources and presents them in a responsive interface.

![screenshot](screenshot.jpg)

## Features

- Watch live traffic camera feeds from Vestlandet
- Search cameras by name or source
- Group the camera list by municipality, source, or type
- Switch between single-camera and responsive multi-camera views
- Choose multiple cameras with checkboxes in multi-view
- See stream status, resolution, and estimated bitrate
- Open the source's original traffic-camera page
- Automatically switch to the next feed every 30 seconds in single view
- Save selected cameras and the view mode in the browser

The camera list includes locations along E16, E39, rv.555, and around Askøy, Sotra, Haukeland, Danmarksplass, and other Vestlandet routes.

## Keyboard shortcuts

Use **Ctrl + ↓** to move to the next feed and **Ctrl + ↑** to move to the previous feed. Navigation wraps around the currently visible feed list, including search results. In multi-view, the shortcuts replace the selection with the next or previous group of the same size. The shortcuts are inactive while typing in a text field.

Use the auto-switch button in the header to automatically advance every 30 seconds in single view. It wraps to the first feed after the last and is disabled in multi-view.

## Sources

Vest CCTV is an aggregator and does not operate the camera feeds. Streams and thumbnails are sourced from:

- [Bergens Tidende](https://www.bt.no/emne/webkamera)
- [Vestnytt](https://www.vestnytt.no/nyheter/i/Ooylk3/vestnytt-sine-trafikkamera-langs-rv-555)
- [Statens vegvesen](https://www.vegvesen.no/trafikk/hvaskjer)
- [Askøyværingen](https://www.av-avis.no/nyheter/i/yEj5xg/trafikken-direkte)

Availability, quality, and copyright remain with the respective providers.

## Technology

- React 19
- TypeScript
- Vite 8
- Video.js React components
- HLS.js
- pnpm

## Development

Node.js 24 or newer is recommended.

```bash
pnpm install
pnpm dev
```

The development server is served by Vite and prints its local URL in the terminal.

## Tests

Run the business-logic and interaction tests with:

```bash
pnpm test
```

## Build and preview

```bash
pnpm build
pnpm preview
```

The production build is written to `dist/`.

## Thumbnail generation

The project includes a script that captures one JPEG thumbnail for each configured camera feed.

```bash
pnpm generate-thumbnails
```

This generates a 1280×720 JPEG in `public/thumbs/` for every feed, using the feed ID as the filename. To update one feed only, pass its ID:

```bash
pnpm generate-thumbnails -- straumsundet
```

The script reuses one browser page and HLS video element, waits five seconds of decoded playback for each feed, and saves screenshots as `FEED_ID.jpg`.

Requirements:

- Node.js 24 or newer
- Chromium, Chrome, or Edge available on `PATH`, or `CHROMIUM_PATH` set to the executable path

## Deployment

A GitHub Actions workflow builds the Vite application and deploys `dist/` to GitHub Pages when changes are pushed to `main`.
