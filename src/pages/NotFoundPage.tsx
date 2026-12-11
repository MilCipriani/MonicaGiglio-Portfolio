import { Link } from "react-router";
import useLanguage from "../translations/useLanguage";

// Any address with no page. In the build it becomes dist/404.html, which Cloudflare serves
// with a real 404 status (without it, Cloudflare would answer every unknown address with the
// Homepage, which Google flags as a "soft 404").
export default function NotFoundPage() {
  const { t, path } = useLanguage();
  return (
    <div className="page-stack not-found-page">
      <section className="site-container not-found">
        <h1 className="not-found-title">{t('notFound.heading')}</h1>
        <p>{t('notFound.text')}</p>
        <Link to={path('home')} className="button-primary button-primary--blue">
          {t('notFound.link')}
        </Link>
      </section>
    </div>
  );
}
