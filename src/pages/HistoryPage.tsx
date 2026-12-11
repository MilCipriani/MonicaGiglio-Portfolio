import { Link } from "react-router";
import Timeline from "../components/Timeline";
import Moments from "../components/Moments";
import useLanguage from "../translations/useLanguage";

// Route layout, same rhythm as the Homepage: blocks spaced by --section-gap,
// each section owns its .site-container.
export default function HistoryPage() {
 const { t, path } = useLanguage();
 return (
    <div className="page-stack history-page">
      <header className="site-container history-header">
        <h1 className="history-title">
           {t('history.title')}
        </h1>
      </header>
      <Timeline />
      <Moments />
      <section className="site-container history-cta">
        <h2>{t('history.cta.heading')}</h2>
        <div className="history-cta-actions">
          <Link to={`${path('home')}#contacts`}className="button-primary button-primary--blue">{t('history.cta.write')}</Link>
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-primary link-primary--blue"
          >
            {t('history.cta.discover')}
          </a>
        </div>
      </section>
    </div>
 );
}
