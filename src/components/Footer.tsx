import useLanguage from '../translations/useLanguage'

export default function Footer() {
 const { t } = useLanguage()
 return (
    <footer className="footer">
      <div className="site-container footer-content">
        <img src="/favicon.svg" alt="" className="footer-logo" />
        <p>{t('footer.rights')}</p>
        {/* Credit for the Homepage backdrop photo (Unsplash). */}
        <p className="footer-credits">
          {t('footer.photoCredit')}{' '}
          <a href="https://unsplash.com/@opixels" target="_blank" rel="noopener noreferrer">
            Hugh Whyte
          </a>
        </p>
      </div>
    </footer>
 );
}
