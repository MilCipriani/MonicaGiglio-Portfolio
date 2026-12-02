import portrait from "../assets/portrait.jpg";

export default function Hero() {
 return (
    <section className="hero">
      <div className="site-container hero-content">
        <p className="hero-eyebrow">Il valore di scegliere sé stessi: <br />Soul Coaching, Naturopatia e discipline olistiche da 25 anni.</p>
        <h1 className="hero-title">Meriti il meglio di te.</h1>
        <p className="hero-subtitle">Facciamo un pezzo di strada insieme:
          non importa in che momento di vita ti trovi.
          Ti aiuterò a ritrovare l’equilibrio e riconoscere le tue risorse,
          affinché tu possa costruire un presente che ti somigli, in linea con la tua essenza.</p>
        <img src={portrait} alt="Ritratto di Monica Giglio" className="hero-portrait" />
        <div className="hero-cta">
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary button-primary--blue"
          >
            Scopri In Lumine
          </a>
          <a href="#contacts" className="link-primary link-primary--blue">Scrivimi</a>
        </div>
      </div>
    </section>
 );
}
