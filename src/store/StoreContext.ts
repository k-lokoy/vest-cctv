import { createContext } from 'react';
import type { Feed } from '../components/Feeds/types';

export type Mode = 'single' | 'multi';

export type FeedPlaybackStatus = 'loading' | 'live' | 'offline';

export type FeedTelemetry = {
  status: FeedPlaybackStatus;
  resolution?: string;
  bitrate?: string;
}

export type StoreState = {
  mode: Mode;
  setMode: (mode: Mode) => void;
  activeFeeds: Feed[];
  setActiveFeeds: (feeds: Feed[]) => void;
  autoSwitch: boolean;
  setAutoSwitch: (enabled: boolean) => void;
  feedTelemetry: Record<string, FeedTelemetry>;
  updateFeedTelemetry: (feedId: string, telemetry: Partial<FeedTelemetry>) => void;
}

export const StoreContext = createContext<StoreState | null>(null);