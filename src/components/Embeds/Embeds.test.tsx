import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps, ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { feeds } from '../../feeds';
import { StoreProvider } from '../../store/StoreProvider';
import { useStore } from '../../store/useStore';
import { Embeds } from './Embeds';

const mocks = vi.hoisted(() => ({
  resumeMediaWhenVisible: vi.fn(),
}));

type MockVideoProps = Pick<
  ComponentProps<'video'>,
  | 'src'
  | 'onLoadStart'
  | 'onPlaying'
  | 'onWaiting'
  | 'onStalled'
  | 'onError'
  | 'onLoadedMetadata'
  | 'onResize'
  | 'onTimeUpdate'
  | 'onProgress'
>;

vi.mock('@videojs/react/media/hlsjs-video', () => ({
  HlsJsVideo: (props: MockVideoProps) => (
    <video data-testid="feed-video" {...props} />
  ),
}));

vi.mock('@videojs/react/live-video', () => ({
  LiveVideoPlayer: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

vi.mock('./playbackUtils', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./playbackUtils')>();
  return {
    ...actual,
    resumeMediaWhenVisible: mocks.resumeMediaWhenVisible,
  };
});

function TelemetryProbe() {
  const { feedTelemetry } = useStore();
  return (
    <output aria-label="feed telemetry">
      {JSON.stringify(feedTelemetry[feeds[0].id] ?? null)}
    </output>
  );
}

function renderEmbeds(activeFeedIds = [feeds[0].id]) {
  localStorage.setItem('activeFeedIds', activeFeedIds.join('|'));
  localStorage.setItem('viewMode', 'single');

  return render(
    <StoreProvider>
      <Embeds />
      <TelemetryProbe />
    </StoreProvider>,
  );
}

describe('video player behavior', () => {
  beforeEach(() => {
    localStorage.clear();
    mocks.resumeMediaWhenVisible.mockClear();
  });

  afterEach(cleanup);

  test('maps player events to live, loading, and offline telemetry', () => {
    renderEmbeds();
    const video = screen.getByTestId('feed-video');
    const telemetry = () => screen.getByLabelText('feed telemetry').textContent;

    fireEvent.loadStart(video);
    expect(telemetry()).toBe('{"status":"loading"}');

    fireEvent.playing(video);
    expect(telemetry()).toBe('{"status":"live","bitrate":""}');

    fireEvent.waiting(video);
    expect(JSON.parse(telemetry()!).status).toBe('loading');

    fireEvent.stalled(video);
    expect(JSON.parse(telemetry()!).status).toBe('loading');

    fireEvent.error(video);
    expect(JSON.parse(telemetry()!).status).toBe('offline');
  });

  test('reports resolution metadata when video dimensions become available', () => {
    renderEmbeds();
    const video = screen.getByTestId('feed-video');
    Object.defineProperties(video, {
      videoWidth: { configurable: true, value: 1920 },
      videoHeight: { configurable: true, value: 1080 },
    });

    fireEvent.loadedMetadata(video);

    expect(JSON.parse(screen.getByLabelText('feed telemetry').textContent!))
      .toEqual({
        status: 'loading',
        resolution: '1080p',
        bitrate: '',
      });
  });

  test('removes the document visibility listener when unmounted', () => {
    const removeEventListener = vi.spyOn(document, 'removeEventListener');
    const { unmount } = renderEmbeds();

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith(
      'visibilitychange',
      expect.any(Function),
    );
  });

  test('passes the current media and visibility state to playback recovery', () => {
    renderEmbeds();

    document.dispatchEvent(new Event('visibilitychange'));

    expect(mocks.resumeMediaWhenVisible).toHaveBeenCalledWith(
      null,
      document.visibilityState,
    );
  });
});
