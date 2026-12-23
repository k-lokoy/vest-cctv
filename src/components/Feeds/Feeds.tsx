import { useEffect, useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { feeds } from "./feeds"
import './Feeds.css'
import { FeedIndicator } from "../FeedIndicator/FeedIndicator";
import type { Feed } from "./types";

export const Feeds = function() {
  const store = useStore();
  const { activeFeeds, mode, setActiveFeeds } = store;
  const [search, setSearch] = useState("");
  const activeFeedIds = useMemo(() => activeFeeds.map((feed) => feed.id), [activeFeeds]);
  const toggleFeed = (feed: Feed) => {
    const nextFeeds = activeFeeds.some((activeFeed) => activeFeed.id === feed.id)
      ? activeFeeds.filter((activeFeed) => activeFeed.id !== feed.id)
      : [...activeFeeds, feed];

    setActiveFeeds(nextFeeds);
  };
  const filteredFeeds = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return feeds.filter((feed) =>
      `${feed.title} ${feed.source.name}`.toLocaleLowerCase().includes(query)
    );
  }, [search]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.ctrlKey || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;

      const target = event.target;
      if (
        target instanceof HTMLElement
        && (target.isContentEditable || target.closest("input, textarea, select"))
      ) {
        return;
      }

      if (filteredFeeds.length === 0) return;

      event.preventDefault();
      const currentIndex = filteredFeeds.findIndex((feed) => feed.id === activeFeeds[0]?.id);
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const pageSize = mode === "multi"
        ? Math.min(Math.max(activeFeeds.length, 1), filteredFeeds.length)
        : 1;
      const startIndex = currentIndex < 0
        ? direction > 0 ? 0 : filteredFeeds.length - pageSize
        : currentIndex;
      const nextStartIndex = (startIndex + direction * pageSize + filteredFeeds.length) % filteredFeeds.length;
      const nextFeeds = Array.from({ length: pageSize }, (_, index) =>
        filteredFeeds[(nextStartIndex + index) % filteredFeeds.length]
      );

      setActiveFeeds(nextFeeds);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeFeeds, filteredFeeds, mode, setActiveFeeds]);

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

        return (<li
          key={feed.id}
          className={`feed-item ${isActive ? 'feed-item--active' : ''} ${mode === 'multi' ? 'feed-item--multi' : ''}`}
          onClick={() => mode === 'multi' ? toggleFeed(feed) : setActiveFeeds([feed])}
        >
          {mode === 'multi' ? (
            <input
              className="feed-item__checkbox"
              type="checkbox"
              checked={isActive}
              aria-label={`Vis ${feed.title} i flerkameravisning`}
              onClick={(event) => event.stopPropagation()}
              onChange={() => toggleFeed(feed)}
            />
          ) : null}
          <img className="feed-item__thumb" src={`/thumbs/${feed.id}.jpg`} alt={feed.title}/>
          <span className="feed-item__title">{feed.title}</span>
          <span className="feed-item__source">{isActive ? <FeedIndicator feedId={feed.id} /> : null}{feed.source.name}</span>
        </li>
      )})}
    </ul>
  </div>);
}