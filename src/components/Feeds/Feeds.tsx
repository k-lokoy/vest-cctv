import { useEffect, useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { feeds } from "../../feeds"
import './Feeds.css'
import { FeedIndicator } from "../FeedIndicator/FeedIndicator";
import type { Feed } from "./types";

type FeedGrouping = "ingen" | "kilde" | "kommune" | "type";

export const Feeds = function() {
  const store = useStore();
  const { activeFeeds, mode, setActiveFeeds } = store;
  const [search, setSearch] = useState("");
  const [grouping, setGrouping] = useState<FeedGrouping>("ingen");
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(() => new Set());

  const activeFeedIds = useMemo(() => activeFeeds.map((feed) => feed.id), [activeFeeds]);
  const filteredFeeds = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return feeds.filter((feed) =>
      `${feed.title} ${feed.source.name}`.toLocaleLowerCase().includes(query)
    );
  }, [search]);

  const groupedFeeds = useMemo(() => {
    if (grouping === "ingen") return [];

    const groups = new Map<string, Feed[]>();

    filteredFeeds.forEach((feed) => {
      const groupName = grouping === "kilde"
        ? feed.source.name
        : grouping === "kommune"
          ? feed.municipality
          : feed.type;
      const groupFeeds = groups.get(groupName) ?? [];
      groupFeeds.push(feed);
      groups.set(groupName, groupFeeds);
    });

    return Array.from(groups.entries())
      .sort(([first], [second]) => first.localeCompare(second, "nb"))
      .map(([name, groupFeeds]) => ({ name, feeds: groupFeeds }));
  }, [filteredFeeds, grouping]);
  const alphabetizedFeeds = useMemo(
    () => [...filteredFeeds].sort((first, second) => first.title.localeCompare(second.title, "nb")),
    [filteredFeeds]
  );

  const toggleFeed = (feed: Feed) => {
    const nextFeeds = activeFeeds.some((activeFeed) => activeFeed.id === feed.id)
      ? activeFeeds.filter((activeFeed) => activeFeed.id !== feed.id)
      : [...activeFeeds, feed];

    setActiveFeeds(nextFeeds);
  };

  const toggleGroup = (groupId: string) => {
    setCollapsedGroups((currentGroups) => {
      const nextGroups = new Set(currentGroups);
      if (nextGroups.has(groupId)) {
        nextGroups.delete(groupId);
      } else {
        nextGroups.add(groupId);
      }
      return nextGroups;
    });
  };

  const renderFeed = (feed: Feed) => {
    const isActive = activeFeedIds.includes(feed.id);

    return (
      <li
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
        <span className="feed-item__source">{isActive ? <FeedIndicator feedId={feed.id} /> : null}{feed.municipality}</span>
      </li>
    );
  };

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
    <div className="feeds-heading">
      <h3>Kameraer ({filteredFeeds.length})</h3>
      <label className="feeds-grouping">
        <span className="feeds-grouping__label">Grupper etter</span>
        <span className="feeds-grouping__control">
          <select
            className="feeds-grouping__select"
            value={grouping}
            onChange={(event) => setGrouping(event.target.value as FeedGrouping)}
          >
            <option value="ingen">Ingen</option>
            <option value="kilde">Kilde</option>
            <option value="kommune">Kommune</option>
            <option value="type">Type</option>
          </select>
        </span>
      </label>
    </div>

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
      {grouping === "ingen"
        ? alphabetizedFeeds.map(renderFeed)
        : groupedFeeds.map(({ name, feeds: groupFeeds }, groupIndex) => {
        const groupId = `${grouping}-${name}`;
        const headingId = `feed-group-heading-${groupIndex}`;
        const isExpanded = !collapsedGroups.has(groupId);

        return (
          <li className="feed-group" key={groupId}>
            <h4 className="feed-group__heading">
              <button
                className={`feed-group__toggle ${isExpanded ? "feed-group__toggle--expanded" : ""}`}
                type="button"
                aria-expanded={isExpanded}
                aria-controls={headingId}
                onClick={() => toggleGroup(groupId)}
              >
                {name}
              </button>
            </h4>
            <ul className="feeds feed-group__feeds" id={headingId} hidden={!isExpanded}>
              {groupFeeds.map(renderFeed)}
            </ul>
          </li>
        );
      })}
    </ul>
  </div>);
}