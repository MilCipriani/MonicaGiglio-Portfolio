import Rich from '../translations/Rich'
import useLanguage from '../translations/useLanguage'

export default function Services() {
 const { t } = useLanguage()
 return (
    <section id="services" className="services">
      <div className="site-container services-content">
        <div className="services-heading">
          <h2>{t('services.heading')}</h2>
          <p><Rich text={t('services.text')} /></p>
        </div>
        <div className="services-card">
          <div className="services-card-content">
            <h3 className="services-card-title">{t('services.cardTitle')}</h3>
            <p className="services-card-text">{t('services.cardText')}</p>
            <a
              href="https://inlumine.es"
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary button-primary--white"
            >
              {t('services.cardButton')}
            </a>
          </div>
        </div>
      </div>
    </section>
 );
}
