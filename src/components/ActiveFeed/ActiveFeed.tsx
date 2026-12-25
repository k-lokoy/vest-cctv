import { useStore } from "../../store/useStore";
import { FeedIndicator } from "../FeedIndicator/FeedIndicator";
import { Icon } from "../Icon/Icon";
import './ActiveFeed.css';

export const ActiveFeed = function() {
  const store = useStore();
  const feed = store.activeFeeds.at(0);

  if (store.mode === 'multi') {
    return (
      <div className="active-feed">
        <h3>Multikameravisning</h3>
        <div className="active-feed__multi">
          <span>
            {store.activeFeeds.length === 0
              ? 'Velg kameraer fra listen'
              : `${store.activeFeeds.length} kamera${store.activeFeeds.length === 1 ? '' : 'er'} valgt`}
          </span>
        </div>
      </div>
    );
  }

  if (!feed) return null
  const telemetry = store.feedTelemetry[feed.id];

  return (<div className="active-feed">
    <h3>Detaljer</h3>

    <div className="active-feed__details">
      <img className="feed-details__thumb" src={`/thumbs/${feed.id}.jpg`} alt={feed.title}/>
      <span className="feed-details__title">{feed.title}</span>
      <FeedIndicator feedId={feed.id} className="feed-details__status"/>
    </div>

    <div className="active-feed__stats">
      <span>Kilde</span>
      <span className="feed-details__source">
        <a href={feed.source.url} target="_blank" rel="noopener noreferrer">
          {feed.source.name}
        </a>
        <Icon icon="open_in_new" className="feed-details__external-icon" />
      </span>
      <span>Kvalitet</span><span>{telemetry?.resolution} • {telemetry?.bitrate}</span>
    </div>

  </div>);
}