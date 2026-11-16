export default function Services() {
 return (
    <section id="services" className="services">
      <div className="site-container services-content">
        <div className="services-heading">
          <h2>Servizi</h2>
          <p>
            Soul coaching, percorsi di naturopatia, riflessologia e corsi di formazione.
            <br />
            Tutto il mio lavoro vive su <strong className="font-medium">In Lumine</strong>, dove
            trovi i dettagli di ogni percorso
          </p>
        </div>
        <div className="services-card">
          <div className="services-card-content">
            <h3 className="services-card-title">In Lumine</h3>
            <p className="services-card-text">
              Dove trovi i miei percorsi, i corsi in programma e tutte le collaborazioni con
              professionisti del settore healthcare e wellness
            </p>
            <a
              href="https://inlumine.es"
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary button-primary--white"
            >
              Visita il sito
            </a>
          </div>
        </div>
      </div>
    </section>
 );
}
