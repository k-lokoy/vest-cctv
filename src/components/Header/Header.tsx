import { useEffect, useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { Modal } from "../Modal/Modal";
import './Header.css'

export const Header = function() {
  const store = useStore();
  const [now, setNow] = useState(() => new Date());
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  );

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

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      nextTheme === 'light' ? '#f5f7fb' : '#0b1220',
    );
    setTheme(nextTheme);

    try {
      window.localStorage.setItem('vest-cctv-theme', nextTheme);
    } catch (error) {
      console.error('Could not save the theme preference.', error);
    }
  };

  return (
    <header className="header">
      <h1 className="logo">Vest CCTV</h1>
      <h2 className="title">{title}</h2>
      <div className="header-actions">
        <span className="date">{dateFormatter.format(now)}</span>
        <button
          type="button"
          className="iconButton"
          role="switch"
          aria-checked={theme === 'light'}
          aria-label="Light theme"
          title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          onClick={toggleTheme}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            {theme === 'light' ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </>
            ) : (
              <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
            )}
          </svg>
        </button>
        <Modal
          title="Om Vest CCTV"
          triggerLabel="Om Vest CCTV"
          triggerClassName="iconButton"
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