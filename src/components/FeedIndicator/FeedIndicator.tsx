import { useStore } from "../../store/useStore";
import './FeedIndicator.css';

type Props = {
  className?: string;
  feedId: string;
}

export const FeedIndicator = function({ className, feedId }: Props) {
  const { feedTelemetry } = useStore();
  const status = feedTelemetry[feedId]?.status ?? 'loading';
  const label = {
    loading: 'Laster',
    live:    'Direkte',
    offline: 'Frakoblet',
  }[status];

  return (
    <span className={`feed-indicator feed-indicator--${status} ${className}`} role="status">
      {label}
    </span>
  );
}
