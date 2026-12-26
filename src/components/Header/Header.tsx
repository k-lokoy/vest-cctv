import { useEffect, useMemo } from "react";
import { useStore } from "../../store/useStore";
import { Modal } from "../Modal/Modal";
import { Icon } from "../Icon/Icon";
import './Header.css'

export const Header = function() {
  const store = useStore();

  const title = useMemo(() => {
    if (store.mode === 'single') {
      return store.activeFeeds[0].longTitle ?? store.activeFeeds[0].title;
    }

    return `Flervisning (${store.activeFeeds.length} kameraer)`;
  }, [store.mode, store.activeFeeds]);

  useEffect(() => {
    const appName = 'Vest CCTV';
    if (store.mode === 'multi') {
      document.title = `Flervisning | ${appName}`;
      return
    }

    const feed = store.activeFeeds.at(0)
    if (!feed) {
      document.title = appName;
      return
    }

    document.title = `${feed.title} | ${appName}`;
  }, [store.mode, store.activeFeeds]);

  return (
    <header className="header">
      <h1 className="logo">Vest CCTV</h1>
      <h2 className="title">{title}</h2>
      <div className="header-actions">
        <button
          type="button"
          className={`multi-view-button multi-view-button--${store.mode}`}
          aria-label={store.mode === 'multi' ? 'Bytt til enkeltvisning' : 'Bytt til flervisning'}
          aria-pressed={store.mode === 'multi'}
          onClick={() => store.setMode(store.mode === 'multi' ? 'single' : 'multi')}
        >
          <span className={`multi-view-option ${store.mode === 'single' ? 'multi-view-option--active' : ''}`} aria-hidden="true">
            <Icon icon="desktop_windows" />
            <span>Enkel</span>
          </span>
          <span className={`multi-view-option ${store.mode === 'multi' ? 'multi-view-option--active' : ''}`} aria-hidden="true">
            <Icon icon="grid_view" />
            <span>Flere</span>
          </span>
        </button>
        <button
          type="button"
          className={`iconButton auto-switch-button ${store.autoSwitch && store.mode === 'single' ? 'iconButton--active' : ''}`}
          role="switch"
          aria-checked={store.autoSwitch && store.mode === 'single'}
          aria-label="Automatisk kamerabytte (kun enkeltvisning)"
          title={store.mode === 'multi'
            ? 'Automatisk kamerabytte er kun tilgjengelig i enkeltvisning'
            : store.autoSwitch
              ? 'Stopp automatisk kamerabytte'
              : 'Bytt kamera hvert 30. sekund'}
          disabled={store.mode === 'multi'}
          onClick={() => store.setAutoSwitch(!store.autoSwitch)}
        >
          <Icon icon="autorenew"/>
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
            Slå på Flervisning for å velge flere kameraer med avkrysningsboksene i listen og vise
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
