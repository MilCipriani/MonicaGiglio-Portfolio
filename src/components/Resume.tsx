import useLanguage from '../translations/useLanguage'

export default function Resume() {
 const { t } = useLanguage()
 return (
    <section>
      <div className="site-container resume-content">
        <h2>{t('resume.heading')}</h2>
        {/* The PDF of the current language, from public/. `download` saves it instead of opening it. */}
        <a href={t('resume.file')} download className="button-primary button-primary--blue">
          {t('resume.button')}
        </a>
      </div>
    </section>
 );
}
