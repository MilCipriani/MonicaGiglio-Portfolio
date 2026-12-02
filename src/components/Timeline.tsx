import radiciVocazioneImg from "../assets/historyImg/RadiciVocazione.webp";
import ayurvedaImg from "../assets/historyImg/Ayurveda.webp";
import logo from "../assets/logo.svg";
import maiorcaImg from "../assets/historyImg/Maiorca.webp";
import riconoscimentiImg from "../assets/historyImg/Riconoscimenti.webp";
import oggiImg from "../assets/historyImg/Oggi.webp";

// Static content: picture first in every item; --reverse puts the picture on the right.
export default function Timeline() {
 return (
    <section className="timeline">
      <div className="site-container timeline-heading">
        <h2>La mia Storia</h2>
        <p>Il percorso che mi ha portata ad essere la persona che sono oggi.</p>
      </div>

      <ol className="site-container timeline-list">
        <li className="timeline-item timeline-item--first">
          <div className="timeline-picture">
            <img src={radiciVocazioneImg} alt="" className="timeline-img" />
          </div>
          <div className="timeline-text">
            <h3>Le radici della mia vocazione</h3>
            <p>
              La mia passione nasce fin da bambina, ispirata dall’amore di mio padre per la
              medicina. Crescendo, mi avvicino alle discipline olistiche, che mi offrono una nuova
              visione della salute: una visione che cerca la causa, non solo il sintomo. Questo mi
              porta a studiare psicosomatica e antropologia.
            </p>
          </div>
        </li>
        <li className="timeline-item timeline-item--reverse">
          <div className="timeline-picture">
            <img src={ayurvedaImg} alt="" className="timeline-img" />
          </div>
          <div className="timeline-text">
            <h3>Il cammino nella naturopatia e nell’ayurveda</h3>
            <p>
              Mi iscrivo a una scuola di naturopatia e, dopo{" "}
              <strong className="font-medium">tre anni di studio e due master</strong>, scopro una
              nuova passione: la medicina ayurvedica. Anni di formazione come operatrice
              ayurvedica e tanta pratica sul campo mi trasformano in uno strumento al servizio del
              benessere altrui.
            </p>
          </div>
        </li>
        <li className="timeline-item">
          <div className="timeline-picture">
            <img src={logo} alt="" className="timeline-img" />
          </div>
          <div className="timeline-text">
            <h3>
              Evoluzione personale e nascita di <strong className="font-medium">In Lumine</strong>
            </h3>
            <p>
              Parallelamente alla mia formazione professionale, porto avanti un profondo percorso
              personale. In questo processo nasce il sogno di In Lumine: un centro di formazione,
              consapevolezza ed evoluzione interiore. Il mio obiettivo è creare{" "}
              <strong className="font-medium">uno spazio dedicato alla trasformazione</strong>,
              dove corpo, mente e spirito possano ritrovare equilibrio.
            </p>
          </div>
        </li>
      </ol>

      <div className="timeline-break">
        <div className="site-container timeline-break-content">
          <h3>La svolta: Maiorca e nuovi strumenti</h3>
          <div className="timeline-break-picture">
            <img src={maiorcaImg} alt="" className="timeline-break-img" />
          </div>
          <p>
            Nel 2011, una profonda crisi mi spinge a cambiare tutto. Scelgo di trasferirmi a
            Maiorca, luogo che ho sempre sentito come casa. Qui riscopro la natura, il tempo, la
            spiritualità. Continuo a formarmi con nuovi strumenti come la bioneuroemozione, la
            biodescodificazione dell’albero genealogico e l’epigenetica.
          </p>
        </div>
      </div>

      <ol className="site-container timeline-list">
        <li className="timeline-item timeline-item--reverse">
          <div className="timeline-picture">
            <img src={riconoscimentiImg} alt="" className="timeline-img" />
          </div>
          <div className="timeline-text">
            <h3>Collaborazioni e riconoscimenti</h3>
            <p>
              Negli anni, inizio a collaborare con medici e professionisti delle terapie olistiche
              tra Italia e Spagna. Dal <strong className="font-medium">2022</strong> faccio parte
              del team della Dott.ssa Monica Greco come Coach A.M.A. e dal{" "}
              <strong className="font-medium">2024</strong> sono docente presso la sua Accademia di
              Naturopatia Scientifica del Terreno. Dal{" "}
              <strong className="font-medium">2025</strong> faccio parte del team della Dott.ssa
              Katya Wulhfard. Nel <strong className="font-medium">2023</strong>, con
              l’accreditamento all’Associazione Professionale Spagnola di Naturopatia e Bioterapia,
              nasce ufficialmente il Centro di Formazione In Lumine.
            </p>
          </div>
        </li>
        <li className="timeline-item">
          <div className="timeline-picture">
            <img src={oggiImg} alt="" className="timeline-img" />
          </div>
          <div className="timeline-text">
            <h3>Il viaggio continua</h3>
            <p>
              Oggi mi sento una persona completa, realizzata, al servizio di me stessa e degli
              altri, come Soul Coach. Accompagno le anime verso il loro benessere fisico, emotivo e
              spirituale con un metodo personale costruito negli anni attraverso esperienze, studio
              e pratica.
            </p>
          </div>
        </li>
      </ol>
    </section>
 );
}
