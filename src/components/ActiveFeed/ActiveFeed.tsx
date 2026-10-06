import { useStore } from "../../store/useStore";
import { FeedIndicator } from "../FeedIndicator/FeedIndicator";
import './ActiveFeed.css';

export const ActiveFeed = function() {
  const store = useStore();
  const feed = store.activeFeeds.at(0);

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
      <span>Kilde</span><a href={feed.source.url}>{feed.source.name}</a>
      <span>Kvalitet</span><span>{telemetry?.resolution} • {telemetry?.bitrate}</span>
    </div>

  </div>);
}