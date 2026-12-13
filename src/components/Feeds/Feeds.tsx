import { useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { feeds } from "./feeds"
import './Feeds.css'
import { FeedIndicator } from "../FeedIndicator/FeedIndicator";

export const Feeds = function() {
  const store = useStore();
  const [search, setSearch] = useState("");
  const activeFeedIds = useMemo(() => store.activeFeeds.map((feed) => feed.id), [store.activeFeeds]);
  const filteredFeeds = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return feeds.filter((feed) =>
      `${feed.title} ${feed.source.name}`.toLocaleLowerCase().includes(query)
    );
  }, [search]);

  return (<div className="feeds-container">
    <h3>Kameraer ({filteredFeeds.length})</h3>

    <label className="feeds-search">
      <span className="feeds-search__label">Søk etter kamera</span>
      <input
        className="feeds-search__input"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Søk etter kamera..."
      />
    </label>

    <ul className="feeds">
      {filteredFeeds.length === 0 ? <li className="feeds-empty">Ingen kamera funnet</li> : null}
      {filteredFeeds.map((feed) => {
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