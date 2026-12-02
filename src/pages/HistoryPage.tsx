import { Link } from "react-router";
import Timeline from "../components/Timeline";
import Moments from "../components/Moments";

// Route layout, same rhythm as the Homepage: blocks spaced by --section-gap,
// each section owns its .site-container.
export default function HistoryPage() {
 return (
    <div className="page-stack history-page">
      <header className="site-container history-header">
        <h1 className="history-title">
           Conoscimi
        </h1>
      </header>
      <Timeline />
      <Moments />
      <section className="site-container history-cta">
        <h2>Ora che mi conosci un po’ meglio, lascia che sia io a conoscere te.</h2>
        <div className="history-cta-actions">
          <Link to="/#contacts" className="button-primary button-primary--blue">Scrivimi</Link>
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-primary link-primary--blue"
          >
            Scopri In Lumine
          </a>
        </div>
      </section>
    </div>
 );
}
