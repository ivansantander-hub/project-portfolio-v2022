/**
 * Tipos de la fuente única del portafolio (`portfolio.mjs`).
 *
 * El repo es ESM puro (sin toolchain de TypeScript): estos tipos sirven para el
 * chequeo del editor vía `// @ts-check` + JSDoc en `portfolio.mjs`. No se
 * compilan ni intervienen en el build.
 */

export interface Link {
  href: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Fact {
  k: string;
  v: string;
}

/** Una pantalla real del producto (solo la usan las versiones que muestran imágenes). */
export interface MediaImage {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface CaseMedia {
  /** `image` = una captura; `phones` = varias capturas de móvil en fila. */
  kind: "image" | "phones";
  images: MediaImage[];
}

export interface Case {
  slug: string;
  name: string;
  meta: string;
  description: string;
  stack: string[];
  link: Link | null;
  media: CaseMedia;
}

export interface Role {
  title: string;
  desc: string;
}

export interface Job {
  org: string;
  period: string;
  roles: Role[];
}

export interface TitledNote {
  title: string;
  desc: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface Project {
  slug: string;
  short: string;
  title: string;
  note: string;
  headline: string;
  domain: string;
  period: string;
  order: number;
  summary: { k: string; v: string }[];
  metrics: Stat[];
  points: string[];
  stack: string[];
  tags: string[];
  links: Link[];
  video: { src: string; poster: string; alt: string } | null;
  /** La primera es la principal. Todas existen en `public/`. */
  images: (MediaImage & { caption: string })[];
  /** Texto completo, en Markdown. */
  body: string;
}

/** Un caso de `src/content/work/`. */
export type Work = Project;

export interface Profile {
  name: string;
  /** Sin tilde: así lo escribe la mayoría al buscar. */
  nameNoAccent: string;
  roleFull: string;
  roleShort: string;
  statement: string;
  lead: string;
  location: string;
  locationShort: string;
}

/** Títulos e intros de sección, compartidos por todas las versiones. */
export interface Copy {
  casesTitle: string;
  casesIntro: string;
  aboutTitle: string;
  aboutHeading: string;
  aboutLead: string;
  numbersTitle: string;
  experienceTitle: string;
  waysTitle: string;
  leadershipTitle: string;
  stackTitle: string;
  hobbiesTitle: string;
  projectsTitle: string;
  projectsHeading: string;
  projectsIntro: string;
  contactTitle: string;
  contactHeading: string;
  contactBody: string;
}

export interface Links {
  linkedin: string;
  github: string;
  site: string;
  versions: string;
}

export interface Portfolio {
  profile: Profile;
  stats: Stat[];
  facts: Fact[];
  numbers: Stat[];
  cases: Case[];
  experience: Job[];
  waysOfWorking: TitledNote[];
  leadership: TitledNote[];
  stackGroups: StackGroup[];
  hobbies: TitledNote[];
  projects: Project[];
  copy: Copy;
  links: Links;
}

/** Una página de una versión multipágina. */
export interface VersionPage {
  /** Subruta: '' = la portada (/versions/<slug>/); 'trabajo' → /versions/<slug>/trabajo/. */
  path: string;
  /** Título para el `<title>` (frontmatter). */
  title: string;
  /** El `<body>` renderizado de esa página. */
  body: string;
}

/**
 * Un renderizador de versión. Dos formas:
 *  - `render`: una sola página (landing). El patrón moderno (~2011+).
 *  - `pages`:  varias páginas reales con URL propia (inicio, trabajo, sobre mí…),
 *    como se hacían los sitios de los 90 y 2000.
 * Se da una de las dos.
 */
export interface VersionRenderer {
  /** Dónde se abre un caso en esta versión, si no está en `VIEWS` (ver `_lector.mjs`). */
  lector?: { m: "in" | "over"; s: string[]; b?: string; keep?: string; css?: string };
  slug: string;
  /** Título por defecto para el `<title>` (lo usa la forma `render`). */
  title: string;
  render?: (p: Portfolio) => string;
  pages?: (p: Portfolio) => VersionPage[];
}

/**
 * Categoría de una versión en la portada `/versions/`:
 *  - `web`:  una tendencia de diseño de interfaz (Flat, Glassmorphism…).
 *  - `os`:   una versión calcada de un sistema operativo real (Windows, Mac…).
 *  - `site`: el portafolio montado dentro de una web histórica (Google, MySpace…).
 *  - `app`:  un programa que marcó época (Winamp, Encarta…).
 *  - `device`: un aparato o terminal (Nokia 3310, Wii, Minitel…).
 */
export type VersionCategory = "web" | "os" | "site" | "app" | "device" | "game";

/**
 * Una entrada del catálogo de `/versions/` (ver `versions/index.mjs`): enlaza un
 * renderizador con los metadatos que la portada necesita para listarlo.
 */
export interface VersionCatalogEntry {
  renderer: VersionRenderer;
  /** Igual al `slug` del renderizador (y al de la URL). */
  slug: string;
  /** Año de ORIGEN del estilo/versión, no su final. */
  year: number;
  category: VersionCategory;
  /** Nombre visible en la portada; puede llevar un guiño tras un «·». */
  name: string;
  /** Qué vale la pena probar ahí dentro; puede ir vacío. */
  hint: string;
}
