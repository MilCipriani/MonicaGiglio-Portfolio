export default function Hero() {
 return (
    <section className="hero">
      <div className="site-container hero-content">
        <div className="hero-text">
          <p className="hero-eyebrow">La guarigione inizia dalla consapevolezza di sé</p>
          <h1>Monica Giglio</h1>
          <p className="hero-subtitle">Naturopatia e discipline olistiche da 25 anni</p>
        </div>
        <div className="hero-cta">
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary button-primary--blue"
          >
            Scopri In Lumine
          </a>
          <a href="#contacts" className="link-primary link-primary--white">Scrivimi</a>
        </div>
      </div>
    </section>
 );
}
