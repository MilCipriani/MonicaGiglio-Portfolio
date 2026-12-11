import type { Translations } from './types'

// Spanish draft, to be reviewed by the copywriter. Typed with Translations, so a missing or
// extra key fails the type-check. Markup: **text** is bold, \n is a line break.
const es: Translations = {
  nav: {
    label: 'Principal',
    services: 'Servicios',
    history: 'Conóceme',
    contacts: 'Contacto',
    inLumine: 'In Lumine',
    openMenu: 'Abrir el menú',
    closeMenu: 'Cerrar el menú',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'El valor de elegirse a uno mismo: \nSoul Coaching, Naturopatía y disciplinas holísticas desde hace 25 años.',
    title: 'Mereces lo mejor de ti.',
    subtitle:
      'Hagamos un trozo de camino juntos: no importa en qué momento de la vida te encuentres. Te ayudaré a recuperar el equilibrio y a reconocer tus recursos, para que puedas construir un presente que se parezca a ti, en sintonía con tu esencia.',
    portraitAlt: 'Retrato de Monica Giglio',
    discover: 'Descubre In Lumine',
    write: 'Escríbeme',
  },
  about: {
    heading: 'Acompaño a las personas hacia su propio equilibrio.',
    text: 'Me dedico al bienestar holístico, la transformación personal y la evolución interior. Me guía una profunda pasión por la búsqueda de la conexión entre mente, cuerpo y espíritu.',
    link: 'Lee aquí mi historia',
  },
  services: {
    heading: 'Servicios',
    text: 'Soul coaching, naturopatía, disciplinas holísticas complementarias y cursos de formación.\n\nTe acompaño en un camino de escucha y redescubrimiento de ti, para comprender lo que pertenece a tu historia, recuperar la armonía en el presente y dar forma a nuevas posibilidades. Te ofrezco herramientas concretas para valorar tus potencialidades, desarrollar conciencia y seguir tu camino con autonomía, a través de recorridos personalizados según tus necesidades.\n\nTodo mi trabajo vive en **In Lumine**, donde encuentras los detalles de cada camino',
    cardTitle: 'In Lumine',
    cardText:
      'Donde encuentras mis caminos, los cursos programados y todas las colaboraciones con profesionales del sector healthcare y wellness',
    cardButton: 'Visita el sitio',
  },
  resume: {
    heading: 'Mi Currículum',
    button: 'Descarga el CV (PDF)',
    file: '/curriculum-monica-giglio-it.pdf', // TODO: the Italian CV until the Spanish one exists
  },
  contacts: {
    heading: 'Contacto',
    text: 'Si estás aquí, tu viaje ya ha comenzado. Sea cual sea el motivo, escríbeme.',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    social: 'Redes',
    copied: 'Copiado',
  },
  footer: {
    rights: '© 2026 Monica Giglio. Todos los derechos reservados.',
    photoCredit: 'Créditos: foto de portada de',
    privacy: 'Descarga la política de privacidad',
    privacyFile: '/politica-de-privacidad.pdf',
    legal: 'Descarga el aviso legal',
    legalFile: '/aviso-legal.pdf',
  },
  history: {
    title: 'Conóceme',
    cta: {
      heading: 'Ahora que me conoces un poco mejor, deja que sea yo quien te conozca a ti.',
      write: 'Escríbeme',
      discover: 'Descubre In Lumine',
    },
  },
  timeline: {
    heading: 'Mi Historia',
    text: 'El camino que me ha llevado a ser la persona que soy hoy.',
    roots: {
      title: 'Las raíces de mi vocación',
      text: 'Mi pasión nace desde niña, inspirada por el amor de mi padre por la medicina. Al crecer, me acerco a las disciplinas holísticas, que me ofrecen una nueva visión de la salud: una visión que busca la causa, no solo el síntoma. Esto me lleva a estudiar psicosomática y antropología.',
    },
    ayurveda: {
      title: 'El camino en la naturopatía y el ayurveda',
      text: 'Me inscribo en una escuela de naturopatía y, tras **tres años de estudio y dos másteres**, descubro una nueva pasión: la medicina ayurvédica. Años de formación como terapeuta ayurvédica y mucha práctica sobre el terreno me convierten en un instrumento al servicio del bienestar de los demás.',
    },
    inLumine: {
      title: 'Evolución personal y nacimiento de **In Lumine**',
      text: 'Paralelamente a mi formación profesional, sigo adelante con un profundo camino personal. En ese proceso nace el sueño de In Lumine: un centro de formación, conciencia y evolución interior. Mi objetivo es crear **un espacio dedicado a la transformación**, donde cuerpo, mente y espíritu puedan reencontrar el equilibrio.',
    },
    majorca: {
      title: 'El punto de inflexión: Mallorca y nuevas herramientas',
      text: 'En 2011, una profunda crisis me empuja a cambiarlo todo. Decido trasladarme a Mallorca, un lugar que siempre he sentido como mi hogar. Aquí redescubro la naturaleza, el tiempo, la espiritualidad. Sigo formándome con nuevas herramientas como la bioneuroemoción, la biodescodificación del árbol genealógico y la epigenética.',
    },
    recognition: {
      title: 'Colaboraciones y reconocimientos',
      text: 'Con los años, empiezo a colaborar con médicos y profesionales de las terapias holísticas entre Italia y España. Desde **2022** formo parte del equipo de la Dra. Monica Greco como Coach A.M.A. y desde **2024** soy docente en su Academia de Naturopatía Científica del Terreno. Desde **2025** formo parte del equipo de la Dra. Katya Wulhfard. En **2023**, con la acreditación en la Asociación Profesional Española de Naturopatía y Bioterapia, nace oficialmente el Centro de Formación In Lumine.',
    },
    today: {
      title: 'El viaje continúa',
      text: 'Hoy me siento una persona completa, realizada, al servicio de mí misma y de los demás, como Soul Coach. Acompaño a las almas hacia su bienestar físico, emocional y espiritual con un método personal construido a lo largo de los años a través de experiencias, estudio y práctica.',
    },
  },
  moments: {
    heading: 'Momentos',
    text: 'Lugares, encuentros y pequeños recuerdos que forman parte de mi camino.',
  },
  notFound: {
    heading: 'Página no encontrada',
    text: 'La página que buscas no existe o se ha movido.',
    link: 'Volver al inicio',
  },
  seo: {
    home: {
      title: 'Monica Giglio | Soul Coach y Naturópata',
      description:
        'Soul coaching, naturopatía y disciplinas holísticas desde hace 25 años. Caminos personalizados online y presenciales, en España e Italia.',
    },
    history: {
      title: 'Conóceme | Monica Giglio, Soul Coach y Naturópata',
      description:
        'Mi historia: de la naturopatía al ayurveda, hasta el nacimiento de In Lumine y mi trabajo como Soul Coach entre Italia y España.',
    },
    notFound: {
      title: 'Página no encontrada | Monica Giglio',
    },
    jobTitle: 'Soul Coach y Naturópata',
    previewAlt:
      'Monica Giglio, Soul Coach y Naturópata: su retrato en un círculo dorado sobre una playa vista desde arriba.',
    knowsAbout:
      'Soul coaching, Naturopatía, Medicina ayurvédica, Disciplinas holísticas, Bioneuroemoción, Biodescodificación, Epigenética',
  },
}

export default es
