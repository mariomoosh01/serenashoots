import type { Translation } from './en'

/**
 * Spanish copy. Must match the shape of `en.ts`; TypeScript fails the build if
 * a key is missing or extra.
 *
 * DRAFT TRANSLATION: written during the build and not yet reviewed by a
 * native speaker or by Serena. See docs/STATUS.md.
 *
 * Official names stay in English: badges and awards (Distinguished Rifleman's
 * Badge, President's Hundred), organisations (CMP) and disciplines (Service
 * Rifle, Long Range, High Power, Bullseye Pistol).
 */
const es: Translation = {
  common: {
    photo: 'Foto',
    logoAlt: 'Insignia del logotipo de Serena Shoots',
  },
  meta: {
    home: 'Serena Shoots',
    shooting: 'Tiro | Serena Shoots',
    highPower: 'High Power | Serena Shoots',
    notFound: 'Página no encontrada | Serena Shoots',
  },
  header: {
    followAlong: 'Sígueme',
    socialOn: 'Serena Shoots en {{network}}',
    brandHome: 'Serena Shoots, inicio',
    brandTop: 'Serena Shoots, volver arriba',
    menu: 'Menú',
    primaryNav: 'Principal',
    language: 'Idioma',
  },
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    portfolio: 'Portafolio',
    shooting: 'Tiro',
    journal: 'Diario',
    contact: 'Contacto',
    subscribe: 'Suscribirse',
    photography: 'Fotografía',
  },
  disciplines: {
    highPower: 'High Power',
    silhouette: 'Siluetas',
    bullseyePistol: 'Bullseye Pistol',
    hunting: 'Caza',
  },
  footer: {
    tagline: 'Serena Juchnowski — escritora de vida al aire libre, tiradora de competición y fotógrafa.',
    site: 'Sitio',
    workWithMe: 'Trabaja conmigo',
    legal: 'Legal',
    email: 'Correo electrónico',
    sponsorships: 'Patrocinios',
    privacy: 'Política de privacidad',
    terms: 'Términos',
    copyright: '© {{year}} Serena Shoots. Todos los derechos reservados.',
  },
  home: {
    hero: {
      tag: 'Probado en el campo',
      roles: {
        writer: 'Escritora de vida al aire libre',
        shooter: 'Tiradora de competición',
        hunter: 'Cazadora',
      },
      lede: 'Historias, experiencia de campo y análisis de equipo, desde la línea de tiro hasta el monte.',
      readArticles: 'Leer artículos',
      aboutSerena: 'Sobre Serena',
      workWithMe: 'Trabaja conmigo',
      photoLabel: 'Aquí va la foto principal',
    },
    creds: {
      rifleman:
        'Distinguished Rifleman’s Badge, el máximo reconocimiento del Gobierno de EE. UU. a la puntería',
      presidents: 'Clasificaciones en el President’s Hundred, además de un récord nacional del CMP en 200 yardas de pie',
      bylines: 'Artículos firmados en medios del sector, sobre armas, equipo y el campo de tiro',
      years: 'Años creando contenido editorial, estrategia de marca y redes sociales para el sector de las actividades al aire libre',
    },
    social: {
      tag: 'Redes',
      title: 'Lo último en redes',
      sub: 'Publicaciones recientes desde el campo de tiro y el monte, directamente de Instagram y Facebook.',
      tileLabel: 'Última publicación',
      note: 'Diseño de muestra. En el sitio publicado, un complemento llenará estos recuadros automáticamente con tus publicaciones más recientes.',
    },
    about: {
      tag: 'Conóceme',
      title: 'Sobre Serena',
      p1: 'Soy creadora de contenido, tiradora de competición y cazadora, apasionada por la vida al aire libre y por compartirla con los demás. Crecí en una familia amante de la naturaleza, pero no empecé a tirar hasta octavo grado ni a cazar hasta los dieciséis; desde entonces me he dedicado por completo a los deportes de tiro.',
      p2: 'Soy secretaria voluntaria de mi club local, entreno a tiradores principiantes y uso la escritura y la fotografía para enseñar sobre el tiro y la caza. Compito en Service Rifle, Long Range y siluetas, y voy tras el Distinguished Pistol Shot Badge. También soy miembro, con orgullo, del equipo de Ultimate Reloader, donde trabajo sobre todo tras bambalinas como editora.',
      representing: 'Marcas que represento actualmente como tiradora de competición',
      readBio: 'Leer la biografía completa',
    },
    services: {
      tag: 'Cómo puedo ayudar',
      title: 'Servicios',
      sub: 'Disponible para encargos independientes y colaboraciones con marcas en todo el sector del tiro y las actividades al aire libre. Compito con el apoyo de varias marcas, pero trabajo con todas, y mis servicios son independientes de esos patrocinios.',
      contact: 'Contáctame',
      items: {
        writing: { title: 'Reportajes', text: 'Historias de fondo sobre caza, competición y vida al aire libre.' },
        testing: { title: 'Pruebas de campo', text: 'Reseñas prácticas de equipo y armas, desde el campo de tiro y el monte.' },
        photography: { title: 'Fotografía', text: 'Fotografía editorial y de producto para medios impresos y digitales.' },
        consulting: { title: 'Consultoría', text: 'Estrategia de marca y de contenido para empresas de deportes de tiro.' },
      },
    },
    work: {
      tag: 'Trabajos seleccionados',
      title: 'Portafolio publicado',
      sub: 'Una muestra de pruebas de campo, reseñas de producto y reportajes escritos para medios del sector del tiro y la caza.',
      readMore: 'Leer más',
      readMoreAbout: 'Leer más: {{title}}',
      alsoIn: 'También publicada en',
      summaries: {
        sightron: '¿Buscas una mira para competir en High Power Service Rifle?',
        browning:
          'La versión de percusión anular de la famosa 1911 de Browning dio resultados dispares en nuestras pruebas de campo',
        daisy: 'La mayoría de los cazadores y tiradores de hoy empezaron con una Daisy Red Ryder.',
        mantis: 'Dueños de AR-15, atención… ¡el entrenamiento en seco por fin se vuelve real!',
      },
    },
    photography: {
      tag: 'Detrás de la cámara',
      title: 'Muestra fotográfica',
      sub: 'Una selección de fotografía editorial y de campo — coloca aquí tus propias imágenes.',
    },
    journal: {
      tag: 'Del diario',
      title: 'Diario',
      sub: 'Ensayos personales e historias desde el campo de tiro y el monte, con mi propia voz.',
      readTime: '{{date}} · {{minutes}} min de lectura',
      featureExcerpt:
        '5 de mayo de 2019, 8:16 p. m.: miraba fijamente la pantalla de la computadora, con una rúbrica abierta en un monitor y un documento en blanco en el otro. Diez páginas. Solo necesitaba diez páginas — y apenas lograba escribir una palabra.',
      continueReading: 'Seguir leyendo',
    },
    insider: {
      tag: 'Copropietaria y colaboradora',
      title: 'Lo último de Shooting Insider',
      sub: 'Pruebas de equipo, cobertura de competiciones y guías prácticas publicadas en el sitio del que soy copropietaria.',
      allPosts: 'Todas mis publicaciones',
      note: 'Serena Juchnowski es copropietaria de Shooting Insider.',
    },
    follow: {
      title: 'Sigue a Serena Shoots',
      text: 'Lo que pasa entre bastidores en el campo de tiro, en el monte y dondequiera que se escribe.',
    },
    newsletter: {
      title: 'Suscríbete a mi boletín',
      text: 'Recibe nuevas historias, reseñas e informes de campo directamente en tu correo.',
      placeholder: 'tu@correo.com',
      emailLabel: 'Correo electrónico',
      submit: 'Suscribirse',
    },
  },
  shooting: {
    hero: {
      tag: 'En la línea de tiro',
      title: 'Tiro',
      lede: 'Compito en Service Rifle, Long Range y siluetas, y voy tras el Distinguished Pistol Shot Badge.',
    },
    highlights: {
      tag: 'Historial de competición',
      title: 'Logros destacados',
      items: {
        rifleman: {
          title: 'Distinguished Rifleman',
          text: 'Obtuve el Distinguished Rifleman’s Badge en 2019, el máximo reconocimiento del Gobierno de EE. UU. a la puntería.',
        },
        presidents: {
          title: 'President’s Hundred',
          text: 'Tres clasificaciones en el President’s Hundred, además de un récord nacional del CMP en 200 yardas de pie.',
        },
        pistol: {
          title: 'Distinguished Pistol',
          text: 'Voy tras el Distinguished Pistol Shot Badge, a la par de mi trabajo con rifle.',
        },
        coaching: {
          title: 'Entrenamiento y club',
          text: 'Secretaria de mi club local; entreno a tiradores principiantes y enseño a otros mediante la escritura y la fotografía.',
        },
      },
    },
    disciplines: {
      tag: 'Dónde compito y cazo',
      title: 'Disciplinas',
      sub: 'Cada disciplina tendrá su propia página.',
      comingSoon: 'Página próximamente',
      openHighPower: 'Abrir High Power',
      note: 'Las descripciones breves son provisionales, tomadas de tu sitio. Edítalas con tus propias palabras.',
      items: {
        highPower:
          'Competición de Service Rifle y Long Range, desde la línea de 200 yardas de pie hasta la línea de tiro de larga distancia.',
        silhouette: 'Compito en pruebas de siluetas, a la par de mi trabajo con rifle y pistola.',
        bullseyePistol: 'Trabajando para conseguir el Distinguished Pistol Shot Badge.',
        hunting: 'Cazo desde los dieciséis años; una fuente constante de historias y fotografías.',
      },
    },
  },
  highPower: {
    hero: {
      tag: 'Service Rifle y Long Range',
      lede: 'Competición de Service Rifle y Long Range, desde la línea de 200 yardas de pie hasta la línea de tiro de larga distancia.',
    },
    stats: {
      rifleman: 'Distinguished Rifleman’s Badge, el máximo reconocimiento del Gobierno de EE. UU. a la puntería',
      presidents: 'Clasificaciones en el President’s Hundred',
      record: 'Récord nacional en 200 yardas de pie',
    },
    story: {
      tag: 'Mi historia',
      title: 'En la línea',
      text: 'Aquí va la historia de tu trayectoria en High Power: cómo empezaste, las competiciones que te formaron y hacia dónde te diriges ahora.',
      back: 'Volver a Tiro',
    },
    photos: {
      tag: 'Fotos',
      title: 'Desde la línea de tiro',
      sub: 'Coloca aquí tus propias fotos de competición.',
      note: 'Texto y espacios para fotos provisionales. Sustitúyelos por tu propia historia e imágenes.',
    },
  },
  notFound: {
    crumb: 'No encontrada',
    tag: '404',
    title: 'Página no encontrada',
    lede: 'Esa página no existe. Puede que se haya movido o que el enlace sea incorrecto.',
    back: 'Volver al inicio',
  },
}

export default es
