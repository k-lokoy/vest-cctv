import { HlsJsVideo } from "@videojs/react/media/hlsjs-video"
import { LiveVideoPlayer, LiveVideoSkin } from "@videojs/react/live-video"
import { useStore } from "../../store/useStore";
import type { Feed } from "../Feeds/types";
import './Embeds.css'
import { useRef, type CSSProperties, type SyntheticEvent } from "react";
import type { HlsJsAdapter } from "@videojs/hlsjs-video";

export const Embeds = function() {
  const store = useStore();
  const gridSize = Math.max(1, Math.ceil(Math.sqrt(store.activeFeeds.length)));

  const children = store.mode === 'multi' ? <MultiEmbeds /> : <Embed feed={store.activeFeeds.at(0)}/>;

  return (
    <div
      className={`embeds embeds--${store.mode}`}
      style={{ "--columns": gridSize, "--rows": gridSize } as CSSProperties}
    >
      {children}
    </div>
  );
}

const Embed = function({feed}: { feed: Feed | undefined }) {
  const store = useStore();
  const mediaRef = useRef<HlsJsAdapter>(null);

  if (!feed) return null;

  const updateMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    const media = mediaRef.current;
    const engine = media?.engine;
    const levelIndex = engine
      ? engine.currentLevel >= 0 ? engine.currentLevel : engine.loadLevel
      : -1;
    const level = levelIndex >= 0 ? engine?.levels[levelIndex] : undefined;
    const bitrate = formatBitrate(level?.realBitrate || level?.bitrate)

    store.updateFeedTelemetry(feed.id, {
      resolution: video.videoWidth && video.videoHeight
        ? `${video.videoHeight}p`
        : undefined,
      bitrate,
    });
  };

  const updateStatus = (status: 'loading' | 'live' | 'offline') => {
    store.updateFeedTelemetry(feed.id, { status });
  };

  return (
    <LiveVideoPlayer title={feed.title}>
      <LiveVideoSkin style={{ width: "100%", height: "100%", borderRadius: "16px", overflow: 'hidden' }}>
        <HlsJsVideo
          src={feed.src}
          autoPlay
          muted
          playsInline
          mediaRef={mediaRef}
          onLoadStart={() => updateStatus('loading')}
          onPlaying={(event) => {
            updateStatus('live');
            updateMetadata(event);
          }}
          onWaiting={() => updateStatus('loading')}
          onStalled={() => updateStatus('loading')}
          onError={() => updateStatus('offline')}
          onLoadedMetadata={updateMetadata}
          onResize={updateMetadata}
          onTimeUpdate={updateMetadata}
          onProgress={updateMetadata}
        />
      </LiveVideoSkin>
    </LiveVideoPlayer>
  )
}

const MultiEmbeds = function() {
  const store = useStore();

  return store.activeFeeds.map((feed) => (
    <div key={feed.id} className="embed-item">
      <Embed feed={feed} />
    </div>
  ));
}

const formatBitrate = (bitrate: number | undefined) => {
  if (bitrate === undefined) return '';

  return `${(bitrate / 1_000_000).toFixed(1)} Mbps`
};
