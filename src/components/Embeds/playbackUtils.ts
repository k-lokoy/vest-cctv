type SeekableRanges = {
  length: number;
  end: (index: number) => number;
}

type BitrateLevel = {
  realBitrate?: number;
  bitrate?: number;
}

type PlaybackEngine = {
  currentLevel: number;
  loadLevel: number;
  levels?: readonly BitrateLevel[];
}

type LiveMedia = {
  currentTime: number;
  paused: boolean;
  play: () => Promise<void>;
  seekable?: SeekableRanges;
  engine?: {
    liveSyncPosition?: number | null;
  } | null;
}

export const formatBitrate = (bitrate: number | undefined) => {
  if (bitrate === undefined) return '';

  return `${(bitrate / 1_000_000).toFixed(1)} Mbps`
};

export const formatLevelBitrate = (level: BitrateLevel | undefined) =>
  formatBitrate(level?.realBitrate || level?.bitrate);

export const getCurrentLevelBitrate = (
  engine: PlaybackEngine | null | undefined,
) => {
  const levelIndex = engine
    ? engine.currentLevel >= 0 ? engine.currentLevel : engine.loadLevel
    : -1;
  const level = levelIndex >= 0 ? engine?.levels?.[levelIndex] : undefined;

  return formatLevelBitrate(level);
};

export const formatResolution = (width: number, height: number) =>
  width && height ? `${height}p` : undefined;

export const getLivePosition = (
  liveSyncPosition: number | null | undefined,
  seekable: SeekableRanges | undefined,
) => {
  const seekableEnd = seekable?.length
    ? seekable.end(seekable.length - 1)
    : undefined;
  const livePosition = liveSyncPosition !== null && liveSyncPosition !== undefined
    && Number.isFinite(liveSyncPosition) && liveSyncPosition >= 0
    ? liveSyncPosition
    : seekableEnd;

  return livePosition !== undefined && Number.isFinite(livePosition)
    ? livePosition
    : undefined;
};

export const resumeMediaWhenVisible = (
  media: LiveMedia | null,
  visibilityState: DocumentVisibilityState,
) => {
  if (visibilityState !== 'visible' || !media) return;

  const livePosition = getLivePosition(
    media.engine?.liveSyncPosition,
    media.seekable,
  );

  if (livePosition !== undefined) {
    media.currentTime = livePosition;
  }

  if (media.paused) {
    void media.play().catch((error: unknown) => {
      console.error('Failed to resume video playback after tab became visible.', error);
    });
  }
};
