import { HlsJsVideo } from "@videojs/react/media/hlsjs-video"
import { LiveVideoPlayer } from "@videojs/react/live-video"
import { useStore } from "../../store/useStore";
import type { Feed } from "../Feeds/types";
import './Embeds.css'
import { useEffect, useRef, type CSSProperties, type SyntheticEvent } from "react";
import type { HlsJsAdapter } from "@videojs/hlsjs-video";
import { Icon } from "../Icon/Icon";
import {
  formatResolution,
  getCurrentLevelBitrate,
  resumeMediaWhenVisible,
} from "./playbackUtils";

export const Embeds = function() {
  const store = useStore();
  const rows = Math.max(1, Math.ceil(Math.sqrt(store.activeFeeds.length)));
  const columns = Math.max(1, Math.ceil(store.activeFeeds.length / rows));

  const children = store.activeFeeds.length === 0
    ? <EmptyEmbed />
    : store.mode === 'multi' ? <MultiEmbeds /> : <Embed feed={store.activeFeeds.at(0)}/>;

  return (
    <div
      className={`embeds embeds--${store.mode}`}
      style={{ "--columns": columns, "--rows": rows } as CSSProperties}
    >
      {children}
    </div>
  );
}

const EmptyEmbed = function() {
  return (
    <div className="embed-video embed-empty">
      <Icon icon="videocam_off" className="embed-empty__icon" />
      <div className="embed-empty__message">
        <h2>Ingen aktiv videostrøm</h2>
        <p>Velg en videostrøm fra sidemenyen for å vise den her.</p>
      </div>
    </div>
  );
}

const Embed = function({feed}: { feed: Feed | undefined }) {
  const store = useStore();
  const mediaRef = useRef<HlsJsAdapter>(null);

  useEffect(() => {
    const handleVisibilityChange = () => {
      resumeMediaWhenVisible(mediaRef.current, document.visibilityState);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  if (!feed) return null;

  const updateMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    const media = mediaRef.current;
    const engine = media?.engine;
    const bitrate = getCurrentLevelBitrate(engine)

    store.updateFeedTelemetry(feed.id, {
      resolution: formatResolution(video.videoWidth, video.videoHeight),
      bitrate,
    });
  };

  const updateStatus = (status: 'loading' | 'live' | 'offline') => {
    store.updateFeedTelemetry(feed.id, { status });
  };

  return (
    <LiveVideoPlayer title={feed.title}>
      <div className="embed-video">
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
      </div>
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
