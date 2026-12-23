import { useEffect, useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { Modal } from "../Modal/Modal";
import { Icon } from "../Icon/Icon";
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
          className={`multi-view-button ${store.mode === 'multi' ? 'multi-view-button--active' : ''}`}
          aria-pressed={store.mode === 'multi'}
          onClick={() => store.setMode(store.mode === 'multi' ? 'single' : 'multi')}
        >
          Multikamera
        </button>
        <button
          type="button"
          className={`iconButton auto-switch-button ${store.autoSwitch && store.mode === 'single' ? 'iconButton--active' : ''}`}
          role="switch"
          aria-checked={store.autoSwitch && store.mode === 'single'}
          aria-label="Automatic feed switching (single view only)"
          title={store.mode === 'multi'
            ? 'Automatic feed switching is only available in single view'
            : store.autoSwitch
              ? 'Stop automatic feed switching'
              : 'Switch feeds every 30 seconds'}
          disabled={store.mode === 'multi'}
          onClick={() => store.setAutoSwitch(!store.autoSwitch)}
        >
          <Icon icon="clock" />
        </button>
        <button
          type="button"
          className="iconButton"
          role="switch"
          aria-checked={theme === 'light'}
          aria-label="Light theme"
          title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          onClick={toggleTheme}
        >
          <Icon icon={theme === 'light' ? 'sun' : 'moon'} />
        </button>
        <Modal
          title="Om Vest CCTV"
          triggerLabel="Om Vest CCTV"
          triggerClassName="iconButton"
          trigger={<Icon icon="info" />}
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
            Slå på Multikamera for å velge flere kameraer med avkrysningsboksene i listen og vise
            dem samtidig.
          </p>
          <p>
            Bruk Ctrl + ↓ for å gå til neste kamera og Ctrl + ↑ for å gå til forrige.
            Listen starter på nytt fra begynnelsen eller slutten når du passerer kanten.
            Snarveiene følger aktive søkeresultater og fungerer ikke mens du skriver i et tekstfelt.
          </p>
          <p>
            Slå på automatisk kamerabytte med knappen i toppfeltet for å bytte til neste kamera
            hvert 30. sekund i enkeltvisning. Etter siste kamera starter listen på nytt.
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