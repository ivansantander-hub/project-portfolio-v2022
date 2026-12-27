// @ts-check
/**
 * portfolio.mjs — FUENTE ÚNICA del contenido del portafolio.
 *
 * Todas las versiones de `/versions/` (y en el futuro el sitio principal) leen
 * de aquí: el contenido vive una sola vez. Cada versión es un renderizador en
 * `src/data/versions/<slug>.mjs` que mapea estos datos a su propio diseño.
 *
 * Esto NO es una base de datos en runtime: el sitio se despliega 100% estático.
 * Se consume en tiempo de build (`scripts/build-content.mjs`) y el HTML final
 * sigue siendo estático. Para cambiar un caso, una cifra o un enlace, se edita
 * aquí y se recompila — nunca en el markup de cada versión.
 */

/** @type {import('./portfolio.types.d.ts').Portfolio} */
export const portfolio = {
  profile: {
    name: 'Iván Santander',
    nameNoAccent: 'Ivan Santander',
    roleFull: 'Tech Lead y Technical Product Owner',
    roleShort: 'Tech Lead · Technical Product Owner',
    statement: 'Tech Lead y Product Owner.',
    lead:
      'Simplifico sistemas en producción que crecieron más rápido que su ' +
      'equipo, sin frenar las entregas. Por fuera del trabajo construyo ' +
      'productos propios.',
    location: 'Medellín, Colombia · Trabajo en remoto',
    locationShort: 'Medellín, Colombia',
  },

  stats: [
    { value: '+2M', label: 'vistas al mes' },
    { value: '2019', label: 'escribiendo software' },
    { value: '3', label: 'sectores' },
  ],

  facts: [
    { k: 'Ahora', v: 'Technical Product Owner en LearUp' },
    { k: 'Base', v: 'Medellín, Colombia · remoto' },
    { k: 'Sectores', v: 'Salud digital, fintech y SaaS' },
  ],

  numbers: [
    { value: '2019', label: 'escribiendo software' },
    { value: '3', label: 'roles en LearUp: de developer a TPO' },
    { value: '+2M', label: 'vistas al mes en las cuentas que alimenta mi estudio' },
    { value: '3', label: 'sectores: salud, fintech y SaaS' },
  ],

  cases: [
    {
      slug: 'learup',
      name: 'LearUp',
      meta: 'Plataforma de ensayos clínicos',
      description:
        'Plataforma de productividad para equipos de investigación clínica: ' +
        'seguimiento de ensayos, captura de datos y flujos de cumplimiento.',
      stack: ['Next.js', 'TypeScript'],
      link: { href: 'https://learup.com/home/', label: 'learup.com' },
      media: {
        kind: 'image',
        images: [
          { src: '/img/portafolio/learupm.webp', alt: 'LearUp — plataforma de ensayos clínicos', w: 450, h: 300 },
        ],
      },
    },
    {
      slug: 'be4care',
      name: 'BE4CARE',
      meta: 'App de salud móvil · BE4TECH',
      description:
        'Aplicación móvil de salud: seguimiento de pacientes y registros en el ' +
        'día a día, dentro del ecosistema de BE4TECH.',
      stack: ['Ionic', 'Angular', 'Salud'],
      link: null,
      media: {
        kind: 'phones',
        images: [
          { src: '/img/portafolio/be4care-1.webp', alt: 'BE4CARE — pantalla principal', w: 150, h: 320 },
          { src: '/img/portafolio/be4care-2.webp', alt: 'BE4CARE — registros', w: 150, h: 320 },
          { src: '/img/portafolio/be4care-3.webp', alt: 'BE4CARE — panel', w: 150, h: 320 },
        ],
      },
    },
    {
      slug: 'qr-access',
      name: 'QR Access',
      meta: 'Control de accesos · NEWO',
      description:
        'Sistema de gestión de entradas con acceso por código QR para eventos y recintos.',
      stack: ['Angular', 'QR'],
      link: { href: 'https://www.newo.co/', label: 'newo.co' },
      media: {
        kind: 'image',
        images: [
          { src: '/img/portafolio/newo.webp', alt: 'QR Access — control de accesos para NEWO', w: 450, h: 280 },
        ],
      },
    },
    {
      slug: 'irocket',
      name: 'iRocket',
      meta: 'Plataforma web propia',
      description:
        'Plataforma web con panel de control y vista móvil, diseñada y ' +
        'construida de punta a punta.',
      stack: ['React', 'Node.js'],
      link: null,
      media: {
        kind: 'image',
        images: [
          { src: '/img/portafolio/irocket-1.webp', alt: 'iRocket — panel principal', w: 450, h: 280 },
        ],
      },
    },
    {
      slug: 'be4tech',
      name: 'BE4TECH',
      meta: 'Landing de empresa',
      description:
        'Sitio institucional de BE4TECH: hero, secciones de producto y presencia de marca.',
      stack: ['Angular', 'Landing'],
      link: { href: 'https://www.linkedin.com/company/be4tech/', label: 'LinkedIn de BE4TECH' },
      media: {
        kind: 'image',
        images: [
          { src: '/img/portafolio/be4tech-1.webp', alt: 'BE4TECH — landing', w: 450, h: 280 },
        ],
      },
    },
  ],

  experience: [
    {
      org: 'LearUp',
      period: '2024 – presente',
      roles: [
        { title: 'Sr. Associate Technical Product Owner.', desc: 'Defino y priorizo las iniciativas de la plataforma; coordino desarrollo, QA y operaciones.' },
        { title: 'Sr. Associate Tech Lead.', desc: 'Lideré al equipo en diseño e implementación. Arquitectura de servicios y decisiones técnicas de fondo.' },
        { title: 'Associate Product Full Stack Developer.', desc: 'Núcleo de la plataforma en JavaScript y Python. Entrega continua.' },
      ],
    },
    {
      org: 'CogenTech',
      period: 'jun 2023 – jul 2024',
      roles: [
        { title: 'Product Full Stack Developer.', desc: 'Ciclo completo de apps web. TypeScript, Python, PostgreSQL. APIs GraphQL y REST.' },
      ],
    },
    {
      org: 'Cielum / Omnivida',
      period: '2023',
      roles: [
        { title: 'Software Developer.', desc: 'Gestor de APIs en Azure y automatización de procesos para salud.' },
      ],
    },
    {
      org: 'Newo',
      period: '2023',
      roles: [
        { title: 'Software Developer.', desc: 'Lideré una pasarela de pagos con cobros automáticos y por demanda, integrada en una app móvil.' },
      ],
    },
    {
      org: 'Be4tech',
      period: 'ago 2021 – jun 2023',
      roles: [
        { title: 'Software Developer.', desc: 'Aplicaciones híbridas y web, casi todas en salud digital.' },
      ],
    },
  ],

  waysOfWorking: [
    { title: 'Inventario antes de proponer.', desc: 'Un listado real de servicios, dependencias y uso convierte «el sistema se siente pesado» en datos que cualquiera puede evaluar.' },
    { title: 'Dos opciones con sus costos.', desc: 'Las decisiones grandes llegan con alternativas, para que decida quien tiene el contexto de negocio.' },
    { title: 'Migración por partes.', desc: 'El sistema nuevo absorbe piezas mientras el viejo sigue funcionando, con criterios de vuelta atrás desde el inicio.' },
    { title: 'Decisiones por escrito.', desc: 'Qué se decidió y por qué, para revisarlo cuando cambie el contexto.' },
  ],

  leadership: [
    { title: 'Operación cubierta.', desc: 'Durante una migración, una persona del equipo se dedica a soporte y bugs del día a día.' },
    { title: 'Compromisos primero.', desc: 'Las entregas ya comprometidas van antes que los cambios de arquitectura.' },
    { title: 'De lo pequeño a lo grande.', desc: 'Primero los cambios de bajo riesgo, para ganar confianza antes de lo costoso.' },
    { title: 'Revisión de código y entrevistas.', desc: 'Dos de las tareas con más impacto en un equipo; se hacen en persona.' },
  ],

  stackGroups: [
    { label: 'Principal', items: ['TypeScript', 'Python', 'React', 'Next.js', 'Node.js', 'PostgreSQL'] },
    { label: 'Infraestructura', items: ['Docker', 'Kubernetes', 'ArgoCD', 'AWS', 'Cloudflare'] },
    { label: 'Datos y APIs', items: ['GraphQL', 'REST', 'tRPC', 'Prisma', 'SQLAlchemy'] },
    { label: 'También', items: ['FastAPI', 'Astro', 'React Native', 'Auth0', 'Stripe', 'Blender', 'FreeCAD'] },
  ],

  hobbies: [
    { title: 'Creación digital y 3D', desc: 'Escenas, personajes y cortos animados en Blender, escritos en código.' },
    { title: 'Diseño mecánico', desc: 'Piezas en Inventor y FreeCAD, con planos y cálculos para fabricarlas.' },
    { title: 'Raspberry Pi y electrónica', desc: 'Proyectos con placas, sensores y circuitos.' },
  ],

  projects: [
    { slug: 'avatar-studio', short: 'Avatar Studio', title: 'Un estudio que produce y publica videos cortos con IA', note: 'Autor único · producto, arquitectura, código y dirección' },
    { slug: 'kinora', short: 'Kinora', title: 'Un estudio creativo donde la IA propone y la persona aprueba', note: 'Product owner y desarrollador' },
    { slug: 'mini-astro', short: 'mini-astro', title: 'Un generador de sitios estáticos propio', note: 'Autor único · mini-astro' },
    { slug: 'super-8', short: 'Super 8', title: 'Animación 3D escrita en código', note: 'Autor único · escenas, rig, render y sitio' },
    { slug: 'mark-1', short: 'Mark-1', title: 'Piezas reales diseñadas en código', note: 'Autor único · modelado, planos y cálculo · Mark-1' },
    { slug: 'modo-7', short: 'Modo 7', title: 'Emuladores y juegos en el navegador, de C a WebAssembly', note: 'Autor único · CHIP-8, RetroArch, DOOM y Quake · Modo 7' },
    { slug: 'megabyte', short: 'megabyte', title: 'Un agente de terminal con modelos locales', note: 'Autor único de la capa megabyte' },
    { slug: 'sgc', short: 'Talonaria', title: 'Talonaria: un ERP multi-tenant para pymes', note: 'Autor único · diseño, arquitectura y desarrollo' },
    { slug: 'english', short: 'English', title: 'Una app para practicar inglés a diario', note: 'Autor único · diseño y desarrollo' },
    { slug: 'eco-loop', short: 'eco-loop', title: 'Dos IAs conversando entre ellas', note: 'Autor único · experimento' },
    { slug: 'scrum-poker', short: 'Scrum Poker', title: 'Planning poker en tiempo real', note: 'Autor único · tiempo real' },
    { slug: 'blog-26', short: 'blog-26', title: 'El historial de versiones que rehice tres veces', note: 'Autor único · diseño y desarrollo' },
    { slug: 'plataforma', short: 'Plataforma', title: 'Convertir pantallas escritas a mano en una plataforma configurable', note: 'Technical Lead · arquitectura y equipo' },
  ],

  copy: {
    casesTitle: 'Trabajo en empresa',
    casesIntro: 'Cada caso tiene el detalle para quien quiera leer más. Pantallas reales, no maquetas.',
    aboutTitle: 'Sobre mí',
    aboutHeading: 'Quién hay detrás',
    aboutLead: 'Tech Lead y Technical Product Owner en salud digital. Por fuera del trabajo construyo productos propios.',
    numbersTitle: 'En números',
    experienceTitle: 'Trayectoria',
    waysTitle: 'Cómo trabajo',
    leadershipTitle: 'Cómo lidero',
    stackTitle: 'Stack',
    hobbiesTitle: 'Fuera del trabajo',
    projectsTitle: 'Proyectos propios',
    projectsHeading: 'Lo que construyo por fuera',
    projectsIntro: 'Sirven para probar ideas antes de llevarlas a un equipo.',
    contactTitle: 'Contacto',
    contactHeading: '¿Hablamos?',
    contactBody: 'Para hablar de arquitectura, liderazgo técnico o de alguno de estos casos, escríbeme.',
  },

  links: {
    linkedin: 'https://www.linkedin.com/in/ivan-santander/',
    github: 'https://github.com/ivansantander-hub',
    site: '/',
    versions: '/versions/',
  },
};
