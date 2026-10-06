import { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { feeds } from "./feeds"
import './Feeds.css'
import { FeedIndicator } from "../FeedIndicator/FeedIndicator";

export const Feeds = function() {
  const store = useStore();
  const activeFeedIds = useMemo(() => store.activeFeeds.map((feed) => feed.id), [store.activeFeeds]);

  return (<div className="feeds-container">
    <h3>Kameraer ({feeds.length})</h3>

    <ul className="feeds">
      {feeds.map((feed) => {
        const isActive = activeFeedIds.includes(feed.id);

        return (<li key={feed.id} className={`feed-item ${isActive ? 'feed-item--active' : ''}`} onClick={() => store.setActiveFeeds([feed])}>
          <img className="feed-item__thumb" src={`/thumbs/${feed.id}.jpg`} alt={feed.title}/>
          <span className="feed-item__title">{feed.title}</span>
          <span className="feed-item__source">{isActive ? <FeedIndicator feedId={feed.id} /> : null}{feed.source.name}</span>
        </li>
      )})}
    </ul>
  </div>);
}