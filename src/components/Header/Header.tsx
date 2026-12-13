import { useEffect, useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { Modal } from "../Modal/Modal";
import './Header.css'

export const Header = function() {
  const store = useStore();
  const [now, setNow] = useState(() => new Date());

  const title = useMemo(() => {
    if (store.mode === 'single') {
      return store.activeFeeds[0].title;
    }

    return `Multi View (${store.activeFeeds.length} feeds)`;
  }, [store.mode, store.activeFeeds]);

  useEffect(() => {
    const appName = 'Vest CCTV';
    if (store.mode === 'multi') {
      document.title = `Multi view | ${appName}`;
      return
    }

    const feed = store.activeFeeds.at(0)
    if (!feed) {
      document.title = appName;
      return
    }

    document.title = `${feed.title} | ${appName}`;
  }, [store.mode, store.activeFeeds]);

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <header className="header">
      <h1 className="logo">Vest CCTV</h1>
      <h2 className="title">{title}</h2>
      <div className="header-actions">
        <span className="date">{dateFormatter.format(now)}</span>
        <Modal
          title="Om Vest CCTV"
          triggerLabel="Om Vest CCTV"
          triggerClassName="modal-trigger"
          trigger={
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5m0-8h.01" />
            </svg>
          }
        >
          <p>
            Vest CCTV samler direktesendte bilder fra trafikkameraer i
            Bergensområdet, slik at du enkelt kan se trafikkforholdene flere
            steder.
          </p>
          <p>
            Velg et kamera fra listen for å se det alene. Videostrømmene leveres av de respektive
            kildene.
          </p>
          <p>
            Bruk Ctrl + ↓ for å gå til neste kamera og Ctrl + ↑ for å gå til forrige.
            Listen starter på nytt fra begynnelsen eller slutten når du passerer kanten.
            Snarveiene følger aktive søkeresultater og fungerer ikke mens du skriver i et tekstfelt.
          </p>
        </Modal>
      </div>
    </header>
  );
}


const dateFormatter = new Intl.DateTimeFormat('nb-NO', {
  dateStyle: 'short',
  timeStyle: 'short',
});