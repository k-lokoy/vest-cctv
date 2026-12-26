import { useStore } from "../../store/useStore";
import { FeedIndicator } from "../FeedIndicator/FeedIndicator";
import { Icon } from "../Icon/Icon";
import './ActiveFeed.css';

export const ActiveFeed = function() {
  const store = useStore();
  const feed = store.activeFeeds.at(0);

  if (store.mode === 'multi') {
    return (
      <div className="active-feed active-feed--multi">
        <div className="active-feed__multi-heading">
          <h3>Aktive kamera</h3>
          <button
            className="active-feed__clear"
            type="button"
            onClick={() => store.setActiveFeeds([])}
          >
            Fjern alle
          </button>
        </div>
        {store.activeFeeds.length === 0
          ? <div className="active-feed__multi-empty">Velg kameraer fra listen</div>
          : (
            <ul className="active-feed__multi">
              {store.activeFeeds.map((activeFeed) => {
                const telemetry = store.feedTelemetry[activeFeed.id];

                return (
                  <li className="active-feed__multi-item" key={activeFeed.id}>
                    <img
                      className="active-feed__multi-thumb"
                      src={`/thumbs/${activeFeed.id}.jpg`}
                      alt={activeFeed.title}
                    />
                    <span className="active-feed__multi-title">{activeFeed.title}</span>
                    <span className="active-feed__multi-details">
                      <FeedIndicator feedId={activeFeed.id} className="active-feed__multi-status" />
                      <span className="active-feed__multi-separator" aria-hidden="true">·</span>
                      <span>{activeFeed.municipality}</span>
                      {telemetry?.resolution ? (
                        <>
                          <span className="active-feed__multi-separator" aria-hidden="true">·</span>
                          <span>{telemetry.resolution}</span>
                        </>
                      ) : null}
                    </span>
                    <button
                      className="active-feed__remove"
                      type="button"
                      aria-label={`Fjern ${activeFeed.title}`}
                      onClick={() => store.setActiveFeeds(
                        store.activeFeeds.filter((feed) => feed.id !== activeFeed.id)
                      )}
                    >
                      <Icon icon="close" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
      </div>
    );
  }

  if (!feed) return null
  const telemetry = store.feedTelemetry[feed.id];

  return (<div className="active-feed">
    <h3>Detaljer</h3>

    <div className="active-feed__details">
      <img className="feed-details__thumb" src={`/thumbs/${feed.id}.jpg`} alt={feed.title}/>
      <span className="feed-details__title">{feed.longTitle ?? feed.title}</span>
      <FeedIndicator feedId={feed.id} className="feed-details__status"/>
    </div>

    <div className="active-feed__stats">
      <div className="active-feed-stat">
        <Icon icon="location_on"/>
        <span>Kommune</span>
        <span>{feed.municipality}</span>
      </div>

      <div className="active-feed-stat">
        <Icon icon="videocam"/>
        <span>Type</span>
        <span>{feed.type}</span>
      </div>

      <div className="active-feed-stat">
        <Icon icon="attribution"/>
        <span>Kilde</span>
        <span className="feed-details__source">
          <a href={feed.source.url} target="_blank" rel="noopener noreferrer">
            {feed.source.name}
          </a>
          <Icon icon="open_in_new" className="feed-details__external-icon" />
        </span>
      </div>

      <div className="active-feed-stat">
        <Icon icon="desktop_windows"/>
        <span>Oppløsning</span>
        <span>{telemetry?.resolution}</span>
      </div>

      <div className="active-feed-stat">
        <Icon icon="monitoring"/>
        <span>Bitrate</span>
        <span>{telemetry?.bitrate}</span>
      </div>
    </div>

  </div>);
}