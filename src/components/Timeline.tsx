import radiciVocazioneImg from "../assets/historyImg/RadiciVocazione.webp";
import ayurvedaImg from "../assets/historyImg/Ayurveda.webp";
import maiorcaImg from "../assets/historyImg/Maiorca.webp";
import riconoscimentiImg from "../assets/historyImg/Riconoscimenti.webp";
import oggiImg from "../assets/historyImg/Oggi.webp";

import Rich from "../translations/Rich";
import useLanguage from "../translations/useLanguage";

// Static content: picture first in every item; --reverse puts the picture on the right.
// Every picture after the first loads lazily (the browser fetches it a screen or two ahead).
export default function Timeline() {
 const { t } = useLanguage();
 return (
    <section className="timeline">
      <div className="site-container timeline-heading">
        <h2>{t('timeline.heading')}</h2>
        <p>{t('timeline.text')}</p>
      </div>

      <ol className="site-container timeline-list">
        <li className="timeline-item timeline-item--first">
          <div className="timeline-picture">
            <img src={radiciVocazioneImg} alt="" className="timeline-img" />
          </div>
          <div className="timeline-text">
            <h3><Rich text={t('timeline.roots.title')} /></h3>
            <p>
              <Rich text={t('timeline.roots.text')} />
            </p>
          </div>
        </li>
        <li className="timeline-item timeline-item--reverse">
          <div className="timeline-picture">
            <img src={ayurvedaImg} alt="" className="timeline-img" loading="lazy" />
          </div>
          <div className="timeline-text">
            <h3><Rich text={t('timeline.ayurveda.title')} /></h3>
            <p>
              <Rich text={t('timeline.ayurveda.text')} />
            </p>
          </div>
        </li>
        <li className="timeline-item">
          <div className="timeline-picture">
            <img src="/favicon.svg" alt="" className="timeline-img" />
          </div>
          <div className="timeline-text">
            <h3><Rich text={t('timeline.inLumine.title')} /></h3>
            <p>
              <Rich text={t('timeline.inLumine.text')} />
            </p>
          </div>
        </li>
      </ol>

      <div className="timeline-break">
        <div className="site-container timeline-break-content">
          <h3>{t('timeline.majorca.title')}</h3>
          <div className="timeline-break-picture">
            {/* width/height: the file's own size (update them if the image changes). They give the
                browser the proportions, so it reserves the space and nothing jumps when it loads. */}
            <img src={maiorcaImg} alt="" className="timeline-break-img" width="1000" height="1000" loading="lazy" />
          </div>
          <p>
            <Rich text={t('timeline.majorca.text')} />
          </p>
        </div>
      </div>

      <ol className="site-container timeline-list">
        <li className="timeline-item timeline-item--reverse">
          <div className="timeline-picture">
            <img src={riconoscimentiImg} alt="" className="timeline-img" loading="lazy" />
          </div>
          <div className="timeline-text">
            <h3><Rich text={t('timeline.recognition.title')} /></h3>
            <p>
              <Rich text={t('timeline.recognition.text')} />
            </p>
          </div>
        </li>
        <li className="timeline-item">
          <div className="timeline-picture">
            <img src={oggiImg} alt="" className="timeline-img" loading="lazy" />
          </div>
          <div className="timeline-text">
            <h3><Rich text={t('timeline.today.title')} /></h3>
            <p>
              <Rich text={t('timeline.today.text')} />
            </p>
          </div>
        </li>
      </ol>
    </section>
 );
}
