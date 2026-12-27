import { act, cleanup, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { feeds } from '../feeds';
import { StoreProvider } from './StoreProvider';
import { useStore } from './useStore';

const wrapper = ({ children }: { children: ReactNode }) => (
  <StoreProvider>{children}</StoreProvider>
);

describe('StoreProvider', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  test('defaults to the first feed in single view when storage is empty', () => {
    const { result } = renderHook(() => useStore(), { wrapper });

    expect(result.current.activeFeeds).toEqual([feeds[0]]);
    expect(result.current.mode).toBe('single');
  });

  test('restores saved feed selections and view mode, ignoring unknown feed IDs', () => {
    localStorage.setItem(
      'activeFeedIds',
      `${feeds[1].id}|unknown-feed|${feeds[2].id}`,
    );
    localStorage.setItem('viewMode', 'multi');

    const { result } = renderHook(() => useStore(), { wrapper });

    expect(result.current.activeFeeds.map((feed) => feed.id)).toEqual([
      feeds[1].id,
      feeds[2].id,
    ]);
    expect(result.current.mode).toBe('multi');
  });

  test('infers multi view from multiple saved feeds when the saved mode is invalid', () => {
    localStorage.setItem('activeFeedIds', `${feeds[1].id}|${feeds[2].id}`);
    localStorage.setItem('viewMode', 'invalid');

    const { result } = renderHook(() => useStore(), { wrapper });

    expect(result.current.mode).toBe('multi');
  });

  test('falls back to the first feed when storage contains no valid feed IDs', () => {
    localStorage.setItem('activeFeedIds', 'unknown-feed');

    const { result } = renderHook(() => useStore(), { wrapper });

    expect(result.current.activeFeeds).toEqual([feeds[0]]);
  });

  test('persists active feed selections', () => {
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.setActiveFeeds([feeds[1], feeds[2]]);
    });

    expect(localStorage.getItem('activeFeedIds')).toBe(
      `${feeds[1].id}|${feeds[2].id}`,
    );
  });

  test('persists view mode changes', () => {
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.setMode('multi');
    });

    expect(localStorage.getItem('viewMode')).toBe('multi');
  });

  test('keeps the first active feed when switching to single view', () => {
    localStorage.setItem('activeFeedIds', `${feeds[1].id}|${feeds[2].id}`);
    localStorage.setItem('viewMode', 'multi');

    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.setMode('single');
    });

    expect(result.current.mode).toBe('single');
    expect(result.current.activeFeeds.map((feed) => feed.id)).toEqual([
      feeds[1].id,
    ]);
  });

  test('selects the first feed when switching to single view with no active feeds', () => {
    localStorage.setItem('activeFeedIds', '');
    localStorage.setItem('viewMode', 'multi');
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.setActiveFeeds([]);
      result.current.setMode('single');
    });

    expect(result.current.activeFeeds).toEqual([feeds[0]]);
  });

  test('disables auto-switching when switching to multi view', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.setAutoSwitch(true);
    });

    expect(vi.getTimerCount()).toBe(1);

    act(() => {
      result.current.setMode('multi');
    });

    expect(result.current.autoSwitch).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  test('advances to the next feed every 30 seconds when auto-switching', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useStore(), { wrapper });
    const initialFeedId = result.current.activeFeeds[0].id;
    const initialIndex = feeds.findIndex((feed) => feed.id === initialFeedId);
    const expectedFeed = feeds[(initialIndex + 1) % feeds.length];

    act(() => {
      result.current.setAutoSwitch(true);
    });
    act(() => {
      vi.advanceTimersByTime(30_000);
    });

    expect(result.current.activeFeeds).toEqual([expectedFeed]);
  });

  test('wraps to the first feed after the last feed', () => {
    vi.useFakeTimers();
    localStorage.setItem('activeFeedIds', feeds.at(-1)!.id);
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.setAutoSwitch(true);
    });
    act(() => {
      vi.advanceTimersByTime(30_000);
    });

    expect(result.current.activeFeeds).toEqual([feeds[0]]);
  });

  test('clears the auto-switch interval when auto-switching is disabled', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.setAutoSwitch(true);
    });
    expect(vi.getTimerCount()).toBe(1);

    act(() => {
      result.current.setAutoSwitch(false);
    });

    expect(vi.getTimerCount()).toBe(0);
  });

  test('merges telemetry updates and defaults a new feed to loading', () => {
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.updateFeedTelemetry('feed-1', { bitrate: '2 Mbps' });
      result.current.updateFeedTelemetry('feed-1', {
        status: 'live',
        resolution: '1080p',
      });
    });

    expect(result.current.feedTelemetry['feed-1']).toEqual({
      status: 'live',
      resolution: '1080p',
      bitrate: '2 Mbps',
    });

    act(() => {
      result.current.updateFeedTelemetry('feed-2', {});
    });

    expect(result.current.feedTelemetry['feed-2']).toEqual({
      status: 'loading',
    });
  });
});
