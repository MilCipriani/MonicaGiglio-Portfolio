import { Link } from 'react-router'
import useLanguage from '../translations/useLanguage'

export default function About() {
 const { t, path } = useLanguage()
 return (
    <section>
      <div className="site-container about-content">
        <h2 className="about-heading">{t('about.heading')}</h2>
        <div className="about-text">
          <p>{t('about.text')}</p>
          <Link to={path('history')}className="link-primary link-primary--blue">
            {t('about.link')}
          </Link>
        </div>
      </div>
    </section>
 );
}
