// Italian copy: the source of truth. The shape of this object defines the type every other
// language must follow (see types.ts).
// Markup inside strings (rendered by <Rich>): **text** is bold (font-medium), \n is a line break.
const it = {
  nav: {
    label: 'Principale',
    services: 'Servizi',
    history: 'Conoscimi',
    contacts: 'Contatti',
    inLumine: 'In Lumine',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    language: 'Lingua',
  },
  hero: {
    eyebrow: 'Il valore di scegliere sé stessi: \nSoul Coaching, Naturopatia e discipline olistiche da 25 anni.',
    title: 'Meriti il meglio di te.',
    subtitle:
      'Facciamo un pezzo di strada insieme: non importa in che momento di vita ti trovi. Ti aiuterò a ritrovare l’equilibrio e riconoscere le tue risorse, affinché tu possa costruire un presente che ti somigli, in linea con la tua essenza.',
    portraitAlt: 'Ritratto di Monica Giglio',
    discover: 'Scopri In Lumine',
    write: 'Scrivimi',
  },
  about: {
    heading: 'Accompagno le persone verso il proprio equilibrio.',
    text: 'Mi occupo di benessere olistico, trasformazione personale ed evoluzione interiore. Sono guidata da una profonda passione per la ricerca della connessione tra mente, corpo e spirito.',
    link: 'Leggi qui la mia storia',
  },
  services: {
    heading: 'Servizi',
    text: 'Soul coaching, naturopatia, discipline olistiche complementari e corsi di formazione.\n\nTi accompagno in un percorso di ascolto e riscoperta di te, per comprendere ciò che appartiene alla tua storia, ritrovare armonia nel presente e dare forma a nuove possibilità. Ti offro strumenti concreti per valorizzare le tue potenzialità, sviluppare consapevolezza e proseguire il tuo cammino in autonomia, attraverso percorsi personalizzati a seconda delle tue esigenze.\n\nTutto il mio lavoro vive su **In Lumine**, dove trovi i dettagli di ogni percorso',
    cardTitle: 'In Lumine',
    cardText:
      'Dove trovi i miei percorsi, i corsi in programma e tutte le collaborazioni con professionisti del settore healthcare e wellness',
    cardButton: 'Visita il sito',
  },
  resume: {
    heading: 'Il mio Curriculum',
    button: 'Scarica il CV (PDF)',
    file: '/curriculum-monica-giglio-it.pdf', // in public/
  },
  contacts: {
    heading: 'Contatti',
    text: 'Se ti trovi qui, il tuo viaggio è già iniziato. Qualunque sia il motivo, scrivimi.',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    social: 'Social',
    copied: 'Copiato',
  },
  footer: {
    rights: '© 2026 Monica Giglio. Tutti i diritti riservati.',
    // Followed by the photographer's name, as a link (Footer.tsx).
    photoCredit: 'Crediti: foto di copertina di',
    privacy: 'Scarica l’informativa sulla privacy',
    privacyFile: '/informativa-privacy.pdf', // in public/
    legal: 'Scarica l’avviso legale',
    legalFile: '/avviso-legale.pdf',
  },
  history: {
    title: 'Conoscimi',
    cta: {
      heading: 'Ora che mi conosci un po’ meglio, lascia che sia io a conoscere te.',
      write: 'Scrivimi',
      discover: 'Scopri In Lumine',
    },
  },
  timeline: {
    heading: 'La mia Storia',
    text: 'Il percorso che mi ha portata ad essere la persona che sono oggi.',
    roots: {
      title: 'Le radici della mia vocazione',
      text: 'La mia passione nasce fin da bambina, ispirata dall’amore di mio padre per la medicina. Crescendo, mi avvicino alle discipline olistiche, che mi offrono una nuova visione della salute: una visione che cerca la causa, non solo il sintomo. Questo mi porta a studiare psicosomatica e antropologia.',
    },
    ayurveda: {
      title: 'Il cammino nella naturopatia e nell’ayurveda',
      text: 'Mi iscrivo a una scuola di naturopatia e, dopo **tre anni di studio e due master**, scopro una nuova passione: la medicina ayurvedica. Anni di formazione come operatrice ayurvedica e tanta pratica sul campo mi trasformano in uno strumento al servizio del benessere altrui.',
    },
    inLumine: {
      title: 'Evoluzione personale e nascita di **In Lumine**',
      text: 'Parallelamente alla mia formazione professionale, porto avanti un profondo percorso personale. In questo processo nasce il sogno di In Lumine: un centro di formazione, consapevolezza ed evoluzione interiore. Il mio obiettivo è creare **uno spazio dedicato alla trasformazione**, dove corpo, mente e spirito possano ritrovare equilibrio.',
    },
    majorca: {
      title: 'La svolta: Maiorca e nuovi strumenti',
      text: 'Nel 2011, una profonda crisi mi spinge a cambiare tutto. Scelgo di trasferirmi a Maiorca, luogo che ho sempre sentito come casa. Qui riscopro la natura, il tempo, la spiritualità. Continuo a formarmi con nuovi strumenti come la bioneuroemozione, la biodescodificazione dell’albero genealogico e l’epigenetica.',
    },
    recognition: {
      title: 'Collaborazioni e riconoscimenti',
      text: 'Negli anni, inizio a collaborare con medici e professionisti delle terapie olistiche tra Italia e Spagna. Dal **2022** faccio parte del team della Dott.ssa Monica Greco come Coach A.M.A. e dal **2024** sono docente presso la sua Accademia di Naturopatia Scientifica del Terreno. Dal **2025** faccio parte del team della Dott.ssa Katya Wulhfard. Nel **2023**, con l’accreditamento all’Associazione Professionale Spagnola di Naturopatia e Bioterapia, nasce ufficialmente il Centro di Formazione In Lumine.',
    },
    today: {
      title: 'Il viaggio continua',
      text: 'Oggi mi sento una persona completa, realizzata, al servizio di me stessa e degli altri, come Soul Coach. Accompagno le anime verso il loro benessere fisico, emotivo e spirituale con un metodo personale costruito negli anni attraverso esperienze, studio e pratica.',
    },
  },
  moments: {
    heading: 'Momenti',
    text: 'Luoghi, incontri e piccoli ricordi che fanno parte del mio percorso.',
  },
  notFound: {
    heading: 'Pagina non trovata',
    text: 'La pagina che cerchi non esiste o è stata spostata.',
    link: 'Torna alla home',
  },
  // Search results, link previews and structured data (src/seo.ts). Titles under ~60
  // characters, descriptions under ~160, or search engines cut them.
  seo: {
    home: {
      title: 'Monica Giglio | Soul Coach e Naturopata',
      description:
        'Soul coaching, naturopatia e discipline olistiche da 25 anni. Percorsi personalizzati online e in presenza, in Spagna e in Italia.',
    },
    history: {
      title: 'Conoscimi | Monica Giglio, Soul Coach e Naturopata',
      description:
        "La mia storia: dalla naturopatia all’ayurveda, fino alla nascita di In Lumine e al lavoro come Soul Coach tra Italia e Spagna.",
    },
    notFound: {
      title: 'Pagina non trovata | Monica Giglio',
    },
    jobTitle: 'Soul Coach e Naturopata',
    // Alt text of the link-preview picture (public/preview.jpg).
    previewAlt:
      'Monica Giglio, Soul Coach e Naturopata: il suo ritratto in un cerchio dorato su una spiaggia vista dall’alto.',
    // Comma-separated: each item becomes one entry of knowsAbout in the structured data.
    knowsAbout:
      'Soul coaching, Naturopatia, Medicina ayurvedica, Discipline olistiche, Bioneuroemozione, Biodescodificazione, Epigenetica',
  },
}

export default it
