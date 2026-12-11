import portrait from "../assets/portrait560px.webp";
import Rich from "../translations/Rich";
import useLanguage from "../translations/useLanguage";

export default function Hero() {
 const { t } = useLanguage();
 return (
    <section className="hero">
      <div className="site-container hero-content">
        <p className="hero-eyebrow"><Rich text={t('hero.eyebrow')} /></p>
        <h1 className="hero-title">{t('hero.title')}</h1>
        <p className="hero-subtitle">{t('hero.subtitle')}</p>
        <img src={portrait} alt={t('hero.portraitAlt')} className="hero-portrait" />
        <div className="hero-cta">
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary button-primary--blue"
          >
            {t('hero.discover')}
          </a>
          <a href="#contacts" className="link-primary link-primary--blue">{t('hero.write')}</a>
        </div>
      </div>
    </section>
 );
}
