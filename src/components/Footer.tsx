import useLanguage from '../translations/useLanguage'

export default function Footer() {
 const { t } = useLanguage()
 return (
    <footer className="footer">
      <div className="site-container footer-content">
        <img src="/favicon.svg" alt="" className="footer-logo" />
        <p>{t('footer.rights')}</p>
        {/* Credit for the Homepage backdrop photo (Unsplash). */}
        <p className="footer-line">
          {t('footer.photoCredit')}{' '}
          <a href="https://unsplash.com/@opixels" target="_blank" rel="noopener noreferrer">
            Hugh Whyte
          </a>
        </p>
        {/* The privacy policy and the legal notice of the current language, PDFs in public/;
            `download` saves them. */}
        <p className="footer-line footer-line--links">
          <a href={t('footer.privacyFile')} download>
            {t('footer.privacy')}
          </a>
          <a href={t('footer.legalFile')} download>
            {t('footer.legal')}
          </a>
        </p>
      </div>
    </footer>
 );
}
