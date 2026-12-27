import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  formatResolution,
  getCurrentLevelBitrate,
  formatLevelBitrate,
  getLivePosition,
  resumeMediaWhenVisible,
} from './playbackUtils';

describe('playback utilities', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('formats real bitrate and falls back to the estimated bitrate', () => {
    expect(formatLevelBitrate({ realBitrate: 2_500_000, bitrate: 3_000_000 }))
      .toBe('2.5 Mbps');
    expect(formatLevelBitrate({ bitrate: 1_500_000 })).toBe('1.5 Mbps');
    expect(formatLevelBitrate(undefined)).toBe('');
  });

  test('uses the current playback level and falls back to the requested level', () => {
    const engine = {
      currentLevel: 1,
      loadLevel: 0,
      levels: [
        { bitrate: 1_000_000 },
        { realBitrate: 2_500_000 },
      ],
    };

    expect(getCurrentLevelBitrate(engine)).toBe('2.5 Mbps');
    expect(getCurrentLevelBitrate({ ...engine, currentLevel: -1 }))
      .toBe('1.0 Mbps');
    expect(getCurrentLevelBitrate(null)).toBe('');
  });

  test('formats video resolution only when dimensions are available', () => {
    expect(formatResolution(1920, 1080)).toBe('1080p');
    expect(formatResolution(1920, 0)).toBeUndefined();
  });

  test('uses a valid live sync position before the end of the seekable range', () => {
    const seekable = {
      length: 2,
      end: vi.fn(() => Number.POSITIVE_INFINITY),
    };

    expect(getLivePosition(12, seekable)).toBe(12);
  });

  test('falls back to the end of the last seekable range for an invalid live position', () => {
    const seekable = { length: 2, end: vi.fn((index: number) => [20, 42][index]) };

    expect(getLivePosition(Number.NaN, seekable)).toBe(42);
    expect(seekable.end).toHaveBeenCalledWith(1);
  });

  test('does not return an invalid seekable end or a missing position', () => {
    expect(getLivePosition(-1, { length: 1, end: () => Number.POSITIVE_INFINITY }))
      .toBeUndefined();
    expect(getLivePosition(undefined, { length: 0, end: () => 0 })).toBeUndefined();
  });

  test('seeks to live and resumes paused playback when the document is visible', () => {
    const play = vi.fn().mockResolvedValue(undefined);
    const media = {
      currentTime: 3,
      paused: true,
      play,
      seekable: { length: 1, end: () => 40 },
      engine: { liveSyncPosition: 35 },
    };

    resumeMediaWhenVisible(media, 'visible');

    expect(media.currentTime).toBe(35);
    expect(play).toHaveBeenCalledOnce();
  });

  test('falls back to the last seekable position without restarting active playback', () => {
    const play = vi.fn().mockResolvedValue(undefined);
    const media = {
      currentTime: 3,
      paused: false,
      play,
      seekable: { length: 2, end: (index: number) => [30, 40][index] },
      engine: { liveSyncPosition: -1 },
    };

    resumeMediaWhenVisible(media, 'visible');

    expect(media.currentTime).toBe(40);
    expect(play).not.toHaveBeenCalled();
  });

  test('does not seek or resume playback while the document is hidden', () => {
    const play = vi.fn().mockResolvedValue(undefined);
    const media = {
      currentTime: 3,
      paused: true,
      play,
      seekable: { length: 1, end: () => 40 },
      engine: { liveSyncPosition: 35 },
    };

    resumeMediaWhenVisible(media, 'hidden');

    expect(media.currentTime).toBe(3);
    expect(play).not.toHaveBeenCalled();
  });

  test('logs an explicit error when resuming playback fails', async () => {
    const error = new Error('playback denied');
    const play = vi.fn().mockRejectedValue(error);
    const logError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const media = {
      currentTime: 3,
      paused: true,
      play,
      seekable: { length: 0, end: () => 40 },
    };

    resumeMediaWhenVisible(media, 'visible');
    await Promise.resolve();

    expect(logError).toHaveBeenCalledWith(
      'Failed to resume video playback after tab became visible.',
      error,
    );
  });
});
