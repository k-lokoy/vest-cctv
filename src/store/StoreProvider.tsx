import { useCallback, useState, type ReactNode } from "react"
import { StoreContext, type FeedTelemetry, type Mode } from "./StoreContext"
import type { Feed } from "../components/Feeds/types";
import { feeds } from "../components/Feeds/feeds";

export const StoreProvider = function({children}: {children: ReactNode}) {
  const [mode, setMode] = useState<Mode>('single');
  const [activeFeeds, setActiveFeeds] = useState<Feed[]>([feeds[0]])
  const [feedTelemetry, setFeedTelemetry] = useState<Record<string, FeedTelemetry>>({});

  const updateFeedTelemetry = useCallback((feedId: string, telemetry: Partial<FeedTelemetry>) => {
    setFeedTelemetry((current) => {
      const previous = current[feedId];
      const next: FeedTelemetry = {
        ...previous,
        ...telemetry,
        status: telemetry.status ?? previous?.status ?? 'loading',
      };

      if (previous
        && previous.status     === next.status
        && previous.resolution === next.resolution
        && previous.bitrate    === next.bitrate
      ) {
        return current;
      }

      return { ...current, [feedId]: next };
    });
  }, []);

  return <StoreContext.Provider value={{
    mode,
    setMode,
    activeFeeds,
    setActiveFeeds,
    feedTelemetry,
    updateFeedTelemetry,
  }}>{children}</StoreContext.Provider>

}