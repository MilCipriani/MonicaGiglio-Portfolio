import { Link } from 'react-router'

export default function About() {
 return (
    <section>
      <div className="site-container about-content">
        <h2 className="about-heading">Accompagno le persone verso il proprio equilibrio.</h2>
        <div className="about-text">
          <p>
            Mi occupo di benessere olistico, trasformazione personale ed evoluzione interiore.
            Sono guidata da una profonda passione per l’equilibrio e per la connessione tra
            mente, corpo e spirito.
          </p>
          <Link to="/history" className="link-primary link-primary--blue">
            Leggi qui la mia storia
          </Link>
        </div>
      </div>
    </section>
 );
}
