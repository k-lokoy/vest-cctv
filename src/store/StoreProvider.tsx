import { useCallback, useEffect, useState, type ReactNode } from "react"
import { StoreContext, type FeedTelemetry, type Mode } from "./StoreContext"
import type { Feed } from "../components/Feeds/types";
import { feeds } from "../components/Feeds/feeds";

const ACTIVE_FEEDS_STORAGE_KEY = "activeFeedIds";
const VIEW_MODE_STORAGE_KEY = "viewMode";

const getInitialActiveFeeds = (): Feed[] => {
  const savedFeedIds = localStorage.getItem(ACTIVE_FEEDS_STORAGE_KEY);
  if (savedFeedIds === null) return [feeds[0]];

  const savedFeeds = savedFeedIds
    .split("|")
    .map((id) => feeds.find((feed) => feed.id === id))
    .filter((feed): feed is Feed => feed !== undefined);

  return savedFeeds.length > 0 ? savedFeeds : [feeds[0]];
};

const getInitialMode = (activeFeeds: Feed[]): Mode => {
  const savedMode = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
  if (savedMode === 'single' || savedMode === 'multi') return savedMode;

  return activeFeeds.length > 1 ? 'multi' : 'single';
};

export const StoreProvider = function({children}: {children: ReactNode}) {
  const [activeFeeds, setActiveFeeds] = useState<Feed[]>(getInitialActiveFeeds)
  const [mode, setCurrentMode] = useState<Mode>(() => getInitialMode(activeFeeds));
  const [autoSwitch, setAutoSwitch] = useState(false);
  const [feedTelemetry, setFeedTelemetry] = useState<Record<string, FeedTelemetry>>({});

  const setMode = useCallback((nextMode: Mode) => {
    setCurrentMode(nextMode);
    if (nextMode === 'multi') {
      setAutoSwitch(false);
    } else {
      setActiveFeeds((currentFeeds) => [currentFeeds[0] ?? feeds[0]]);
    }
  }, [setActiveFeeds]);

  useEffect(() => {
    localStorage.setItem(
      ACTIVE_FEEDS_STORAGE_KEY,
      activeFeeds.map((feed) => feed.id).join("|"),
    );
  }, [activeFeeds]);

  useEffect(() => {
    localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
  }, [mode]);

  useEffect(() => {
    if (mode !== 'single' || !autoSwitch) return;

    const intervalId = window.setInterval(() => {
      setActiveFeeds((currentFeeds) => {
        const currentIndex = feeds.findIndex((feed) => feed.id === currentFeeds[0]?.id);
        const startIndex = currentIndex < 0 ? 0 : currentIndex;
        const nextIndex = (startIndex + 1) % feeds.length;
        return [feeds[nextIndex]];
      });
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, [autoSwitch, mode]);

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
    autoSwitch,
    setAutoSwitch,
    feedTelemetry,
    updateFeedTelemetry,
  }}>{children}</StoreContext.Provider>

}