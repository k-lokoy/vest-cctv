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
      <span>Kilde</span>
      <a className="feed-details__source" href={feed.source.url} target="_blank" rel="noopener noreferrer">
        {feed.source.name}
        <svg className="feed-details__external-icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M10 2h4v4h-1.5V4.56L7.28 9.78l-1.06-1.06 5.22-5.22H10V2ZM4.5 3.5h3v1.25h-3v7.75h7.75v-3H13.5v3.75a.5.5 0 0 1-.5.5H3.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5h1Z" />
        </svg>
      </a>
      <span>Kvalitet</span><span>{telemetry?.resolution} • {telemetry?.bitrate}</span>
    </div>

  </div>);
}