/**
 * build-content.mjs — colecciones de contenido e i18n para mini-astro.
 *
 * Lee src/content/**\/*.{es,en}.md y genera las páginas .html que mini-astro
 * compone después. Se ejecuta antes de `mini-astro build`.
 *
 * Por qué un paso previo y no un fork de mini-astro: es reversible, no obliga a
 * mantener un ciclo de publicación de la herramienta, y si se estabiliza se
 * sube a mini-astro más adelante.
 *
 * Rutas generadas:
 *   /                      ES  home
 *   /trabajo/              ES  índice de casos
 *   /trabajo/<slug>/       ES  caso
 *   /sobre-mi/             ES  about
 *   /en/                   EN  home
 *   /en/work/              EN  índice
 *   /en/work/<slug>/       EN  caso
 *   /en/about/             EN  about
 *
 * Nota sobre mini-astro: `pages/x/index.html` saldría como `/x/index/`, así que
 * la home en inglés se emite como `pages/en.html` → `/en/`. Las subrutas
 * (`pages/en/work/sgc.html` → `/en/work/sgc/`) sí funcionan de forma normal.
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { marked } from 'marked';
import { PALETTE, PALETTE_PICKER, PALETTES, LINK_V1 } from '../site.config.mjs';
import { portfolio } from '../src/data/portfolio.mjs';
import { versionRenderers, versions } from '../src/data/versions/index.mjs';
import { renderCatalog, renderFilters } from '../src/data/versions/_landing.mjs';
import { lectorData, route, seal } from '../src/data/versions/_lector.mjs';
import { FULLSCREEN } from '../src/data/versions/_fullscreen.mjs';

if (!PALETTES.includes(PALETTE)) {
  throw new Error(
    `PALETTE="${PALETTE}" no es válida. Opciones: ${PALETTES.join(', ')}. ` +
    `Se define en site.config.mjs o por variable de entorno.`,
  );
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'src');
const contentDir = join(srcDir, 'content');
const pagesDir = join(srcDir, 'pages');

/**
 * `.build/` es lo que mini-astro compila: componentes y plantillas copiados de
 * `src/`, más las páginas generadas desde `src/content/`. Se borra y se rehace
 * en cada compilación y está en .gitignore.
 *
 * El motivo es separar lo escrito a mano de lo generado. Antes las 16 páginas
 * de idioma se escribían dentro de `src/pages/` y acababan versionadas en git
 * — artefactos de build en control de versiones. Con esta separación `src/`
 * solo contiene fuentes y no hace falta ningún manifiesto para saber qué
 * borrar: `.build/` se tira entero.
 */
const buildDir = join(root, '.build');
const buildPagesDir = join(buildDir, 'pages');

const SITE = 'https://ivansantander.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/ivan-santander/';
const GITHUB_URL = 'https://github.com/ivansantander-hub';

/** ES vive en la raíz; EN bajo /en/. x-default apunta a EN: un visitante cuyo
 *  idioma no coincide con ninguno es, casi siempre, internacional. */
const LANGS = {
  es: { prefix: '', work: 'trabajo', about: 'sobre-mi', locale: 'es_CO', htmlLang: 'es' },
  en: { prefix: '/en', work: 'work', about: 'about', locale: 'en_US', htmlLang: 'en' },
};

const UI = {
  es: {
    workTitle: 'Casos', workDesc: 'Casos de arquitectura, liderazgo técnico y producto.',
    backToWork: 'Volver a casos', role: 'Rol', period: 'Periodo', context: 'Contexto',
    prev: 'Anterior', next: 'Siguiente', pager: 'Navegación entre proyectos',
    toc: 'En este caso', tocAbout: 'En esta página', details: 'Ficha del caso', contact: 'Contacto',
    stack: 'Stack', more: 'Ver el detalle',
  },
  en: {
    workTitle: 'Work', workDesc: 'Case studies in architecture, technical leadership and product.',
    backToWork: 'Back to work', role: 'Role', period: 'Period', context: 'Context',
    prev: 'Previous', next: 'Next', pager: 'Project navigation',
    toc: 'In this case', tocAbout: 'On this page', details: 'Case details', contact: 'Contact',
    stack: 'Stack', more: 'Read the details',
  },
};

const esc = s => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

marked.setOptions({ mangle: false, headerIds: false });

/* ── Lectura del contenido ────────────────────────────────────────────────── */

/* ── Marquee del SubBanner (v1) ───────────────────────────────────────────── */

/**
 * mini-astro 0.2 ya no genera el texto del marquee: antes lo hacía su núcleo al
 * ver `title1`/`title2` en un include. Ahora se arma aquí, sobre las páginas
 * escritas a mano, y llega al componente como `line1content`/`line2content`.
 * Mismo resultado que el de mini-astro 0.1, carácter por carácter.
 */
function repetirMarquee(titulo, conProjects = true) {
  const segmento = `<span>${titulo}</span> ${titulo} `;
  const bloque = segmento.repeat(4) + (conProjects ? ' <span> PROJECTS </span> ' : ' ') + segmento.repeat(4);
  return bloque.repeat(6).trim();
}

function expandirSubBanners(html) {
  return html.replace(
    /<mini-include src="molecules\/SubBanner" title1="([^"]*)" title2="([^"]*)" \/>/g,
    (_, t1, t2) =>
      `<mini-include src="molecules/SubBanner" line1content="${repetirMarquee(t1)}" ` +
      `line2content="${repetirMarquee(t2, t1 !== t2)}" />`
  );
}

function readCollection(sub) {
  const dir = join(contentDir, sub);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(file => {
      const m = file.match(/^(.+)\.(es|en)\.md$/);
      if (!m) throw new Error(`Nombre sin idioma: ${sub}/${file} (esperado <slug>.<es|en>.md)`);
      /* Normalizar CRLF: en Windows cualquier editor (o script) puede guardar
         con \r\n, y un \r al final de línea rompía el regex de campos —
         `**title:** ...\r` dejaba de coincidir y el titular salía vacío.
         El contenido no puede depender del final de línea del archivo. */
      const raw = readFileSync(join(dir, file), 'utf8').replace(/\r\n?/g, '\n');
      const { data, content } = matter(raw);
      return { slug: m[1], lang: m[2], data, content };
    });
}

/**
 * Las páginas de copy (home, about) usan secciones `## nombre` con campos
 * `**clave:** valor`. El valor puede continuar en las líneas siguientes hasta
 * el próximo `**clave:**` o el final de la sección — así se pueden escribir
 * párrafos sin meterlos todos en un renglón.
 *
 * Devuelve { seccion: { clave: valor, ..., _rest } } donde _rest es el texto
 * de la sección que no pertenece a ningún campo.
 */
function parseSections(md) {
  const out = {};
  const blocks = md.split(/^##\s+/m).slice(1);

  for (const block of blocks) {
    const nl = block.indexOf('\n');
    const name = block.slice(0, nl).trim();
    const lines = block.slice(nl + 1).split('\n');

    const fields = {};
    const rest = [];
    let key = null, buf = [];

    const flush = () => {
      if (key) fields[key] = buf.join('\n').trim();
      key = null; buf = [];
    };

    for (const line of lines) {
      /* `---` separa secciones en el archivo. Sin esto se colaba dentro del
         último campo de cada sección — la última cifra salía como
         "3 industrias\n\n---". */
      if (line.trim() === '---') { flush(); continue; }

      const m = line.match(/^\*\*(.+?):\*\*\s*(.*)$/);
      if (m) {
        flush();
        key = m[1].trim();
        buf = m[2] ? [m[2]] : [];
      } else if (key !== null) {
        /* Un campo sigue abierto hasta el próximo `**clave:**` o el fin de la
           sección. Las líneas en blanco se conservan para poder escribir
           varios párrafos dentro de un mismo campo. */
        buf.push(line);
      } else if (line.trim() !== '') {
        rest.push(line);
      }
    }
    flush();

    fields._rest = rest.join('\n').trim();
    out[name] = fields;
  }
  return out;
}

/* ── Emisión de páginas ───────────────────────────────────────────────────── */

function pageFile(lang, ...segments) {
  const L = LANGS[lang];
  // La home de cada idioma: ES → index.html, EN → en.html (evita /en/index/)
  if (segments.length === 0) return lang === 'es' ? 'index.html' : 'en.html';
  return join(...(L.prefix ? ['en', ...segments] : segments)) + '.html';
}

function urlFor(lang, ...segments) {
  const L = LANGS[lang];
  return `${L.prefix}/${segments.join('/')}${segments.length ? '/' : ''}` || '/';
}

/**
 * Todas las páginas cargan los mismos scripts desde la plantilla, así que no
 * hay nada específico de la home. Se conserva el parámetro por si vuelve a
 * hacer falta cargar algo solo en una ruta.
 */
const HOME_SCRIPTS = '';

/* ── Datos estructurados ──────────────────────────────────────────────────
   Van EMBEBIDOS en cada página. Un .jsonld suelto en public/ no lo lee nadie:
   Google solo interpreta JSON-LD dentro de un <script type="application/ld+json">
   del documento. Ese fue el error de la versión anterior. */

const PERSONA = {
  '@type': 'Person',
  '@id': `${SITE}/#persona`,
  name: 'Iván Santander',
  // Sin tilde: así lo escribe la mayoría al buscar.
  alternateName: ['Ivan Santander'],
  jobTitle: 'Tech Lead & Technical Product Owner',
  description:
    'Tech Lead y Technical Product Owner. Arquitectura, liderazgo técnico y producto en salud digital, fintech y SaaS.',
  // Hay otras personas públicas con el mismo nombre (p. ej. un bailarín español);
  // esto le dice al buscador cuál es esta.
  disambiguatingDescription:
    'Ingeniero de software colombiano de Medellín; Tech Lead y Technical Product Owner en LearUp.',
  worksFor: { '@type': 'Organization', name: 'LearUp' },
  nationality: { '@type': 'Country', name: 'Colombia' },
  url: SITE,
  address: { '@type': 'PostalAddress', addressLocality: 'Medellín', addressCountry: 'CO' },
  sameAs: [LINKEDIN_URL, GITHUB_URL],
  knowsAbout: [
    'Arquitectura de software', 'Liderazgo técnico', 'TypeScript', 'Python',
    'Sistemas distribuidos', 'Gestión de producto',
  ],
};

/** Migas para que el buscador entienda la jerarquía del sitio. */
function migas(lang, items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.url}`,
    })),
  };
}

function jsonLd(grafo) {
  return `<script type="application/ld+json">${
    JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo })
      .replace(/</g, '\\u003c')
  }</script>`;
}

function emit(relFile, { lang, title, description, canonical, altUrl, body, scripts = '', schema = [] }) {
  const L = LANGS[lang];
  const other = lang === 'es' ? 'en' : 'es';

  /* Los descriptivos se recortan aquí y no a mano en el contenido: un título
     de más de ~60 caracteres o una descripción de más de ~160 se cortan en los
     resultados de búsqueda, y el corte lo decide el buscador, no nosotros. */
  const recorta = (s, max) => {
    const t = String(s).replace(/\s+/g, ' ').trim();
    if (t.length <= max) return t;
    const corte = t.slice(0, max - 1);
    return corte.slice(0, corte.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…';
  };

  const frontmatter = [
    '---',
    'layout: Doc',
    `schema: ${schema.length ? jsonLd(schema) : ''}`,
    `palette: ${PALETTE}`,
    `palettePicker: ${PALETTE_PICKER ? '<script src="/js/palette-picker.js" defer></script>' : ''}`,
    `pageScripts: ${scripts.replace(/\n/g, ' ')}`,
    `lang: ${L.htmlLang}`,
    `title: ${recorta(title, 60)}`,
    `description: ${recorta(description, 158)}`,
    `canonical: ${SITE}${canonical}`,
    `altUrl: ${SITE}${altUrl}`,
    `altLang: ${LANGS[other].htmlLang}`,
    `ogLocale: ${L.locale}`,
    `langToggleHref: ${altUrl}`,
    `langToggleLabel: ${other.toUpperCase()}`,
    `navWorkHref: ${urlFor(lang, L.work)}`,
    `navWorkLabel: ${lang === 'es' ? 'Trabajo' : 'Work'}`,
    `navAboutHref: ${urlFor(lang, L.about)}`,
    `navAboutLabel: ${lang === 'es' ? 'Sobre mí' : 'About'}`,
    `linkV1: ${LINK_V1 ? `<a class="site-footer__v1" href="/v1/" title="${lang === 'es' ? 'Portafolio de 2022, con 3D' : '2022 portfolio, with 3D'}">v1</a>` : ''}`,
    '---',
    '',
  ].join('\n');

  const outPath = join(buildPagesDir, relFile);
  /* Una página generada nunca puede pisar una escrita a mano. Como `.build/`
     se arma copiando primero `src/pages/`, si el nombre ya existe aquí es
     porque colisiona con una página manual. */
  if (existsSync(outPath)) {
    throw new Error(
      `La página generada "${relFile}" colisiona con una escrita a mano en src/pages/.\n` +
      `  Renombra una de las dos.`,
    );
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, frontmatter + body, 'utf8');
  return relFile;
}

/* ── Plantillas de cuerpo ─────────────────────────────────────────────────── */

/* Tarjeta visual: imagen del caso, proyecto, título y una línea fija (cardLine o
   el contexto del caso), sin cifras que envejecen. Reemplaza a
   la tarjeta de texto en la portada y en /trabajo/: casi nadie lee el párrafo,
   todos miran la imagen. */
function caseThumb(d) {
  return d.media?.image || d.media?.poster || d.gallery?.[0]?.src || '';
}
function renderVisualCard(item, lang, nivel = 3) {
  const L = LANGS[lang], d = item.data;
  const img = caseThumb(d);
  return `
      <li class="vcard">
        <a class="vcard__link" href="${urlFor(lang, L.work, item.slug)}">
          ${img ? `<img class="vcard__img" src="${esc(img)}" alt="" loading="lazy" decoding="async">` : '<span class="vcard__img vcard__img--empty" aria-hidden="true"></span>'}
          <span class="vcard__project">${esc(d.project || d.domain)}</span>
          <h${nivel} class="vcard__title">${esc(d.title)}</h${nivel}>
          <span class="vcard__metric">${esc(d.cardLine || d.domain || '')}</span>
        </a>
      </li>`;
}
function renderAllCard(lang, total) {
  const L = LANGS[lang];
  return `
      <li class="vcard vcard--all">
        <a class="vcard__link" href="${urlFor(lang, L.work)}">
          <span class="vcard__all-n">${total}</span>
          <span class="vcard__title">${lang === 'es' ? 'Ver todos los casos' : 'See all the work'} &rarr;</span>
        </a>
      </li>`;
}

function renderCase(item, lang, all) {
  const L = LANGS[lang], t = UI[lang], d = item.data;

  /* Anterior / siguiente en el mismo orden que /trabajo/. Llevan rel="prev" y
     rel="next": public/js/keys.js los usa para navegar con ← y →. */
  const pos = all.findIndex(i => i.slug === item.slug);
  const prev = all[pos - 1], next = all[pos + 1];
  const pagerLink = (target, dir) => target
    ? `      <a class="case__pager-link case__pager-link--${dir}" rel="${dir}" href="${urlFor(lang, L.work, target.slug)}">
        <span class="case__pager-dir">${dir === 'prev' ? `&larr; ${t.prev}` : `${t.next} &rarr;`}</span>
        <span class="case__pager-title">${esc(target.data.title)}</span>
      </a>`
    : `      <span class="case__pager-link case__pager-link--empty" aria-hidden="true"></span>`;
  const metrics = Array.isArray(d.metrics) ? d.metrics : [];

  const metricsHtml = metrics.length ? `
      <dl class="case__metrics">
${metrics.map(m => `        <div class="metric"><dd class="metric__value">${esc(m.value)}</dd><dt class="metric__label">${esc(m.label)}</dt></div>`).join('\n')}
      </dl>` : '';

  const stackHtml = Array.isArray(d.stack) ? `
      <ul class="case__stack">
${d.stack.map(s => `        <li>${esc(s)}</li>`).join('\n')}
      </ul>` : '';

  /* Enlaces de prueba: repo, demo desplegada, lo que se pueda verificar.
     Un caso que afirma cifras y no da forma de comprobarlas se lee como humo. */
  const links = Array.isArray(d.links) && d.links.length ? `
      <ul class="case__links">
${d.links.map(l => `        <li><a href="${esc(l.href)}" rel="noopener noreferrer" target="_blank">${esc(l.label)} <span aria-hidden="true">&#8599;</span></a></li>`).join('\n')}
      </ul>` : '';

  /* Resumen escaneable. Nadie lee 900 palabras de un desconocido: esto es lo
     que se lleva quien solo pasa los ojos. */
  const summary = Array.isArray(d.summary) && d.summary.length ? `
  <dl class="case__summary">
${d.summary.map(s => `    <div><dt>${esc(s.k)}</dt><dd>${esc(s.v)}</dd></div>`).join('\n')}
  </dl>` : '';

  const { html: bodyHtml, toc } = conAnclas(marked.parse(item.content));

  /* Formato corto: un caso con `points` se entiende en 30 segundos. Arriba
     la imagen o el video, las cifras y tres líneas; el texto largo queda
     plegado en <details> para quien quiera leerlo. Los casos sin `points`
     siguen con el formato largo de siempre. */
  const short = Array.isArray(d.points) && d.points.length > 0;
  const m = d.media || {};
  const mediaHtml = m.video ? `
  <figure class="case__media case__media--video"${m.poster ? ` style="background-image:url('${esc(m.poster)}')"` : ''}>
    <video src="${esc(m.video)}"${m.poster ? ` poster="${esc(m.poster)}"` : ''} autoplay muted loop playsinline preload="metadata" aria-label="${esc(m.alt)}"></video>
  </figure>` : m.image ? `
  <figure class="case__media">
    <img src="${esc(m.image)}" alt="${esc(m.alt)}"${m.width ? ` width="${esc(m.width)}" height="${esc(m.height)}"` : ''} decoding="async">
  </figure>` : '';
  const pointsHtml = short ? `
  <ul class="case__points">
${d.points.map(p => `    <li><span>${marked.parseInline(String(p))}</span></li>`).join('\n')}
  </ul>` : '';
  const gallery = Array.isArray(d.gallery) ? d.gallery : [];
  const galleryHtml = gallery.length ? `
  <div class="case__gallery${d.galleryShape === 'vertical' ? ' case__gallery--vertical' : ''}">
${gallery.map(g => `    <figure><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" decoding="async">${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}</figure>`).join('\n')}
  </div>` : '';

  if (short) {
    return `
<article class="case case--short" data-zone="clear">
  <header class="case__head">
    <div class="case__intro">
      <p class="eyebrow">${esc(d.project || d.domain)}</p>
      <h1 class="case__title" data-reveal>${esc(d.title)}</h1>
      <p class="case__headline">${esc(d.headline)}</p>
    </div>
    <aside class="case__panel" aria-label="${t.details}">
      <dl class="case__facts">
        <div><dt>${t.context}</dt><dd>${esc(d.domain)}</dd></div>
        <div><dt>${t.role}</dt><dd>${esc(d.role)}</dd></div>
${d.period ? `        <div><dt>${t.period}</dt><dd>${esc(d.period)}</dd></div>\n` : ''}      </dl>
${stackHtml}${links}
    </aside>
  </header>
${mediaHtml}
${metricsHtml}
${pointsHtml}
${galleryHtml}
  <details class="case__more">
    <summary>${esc(d.moreLabel || t.more)}</summary>
    <div class="case__body prose">
${bodyHtml}
    </div>
  </details>
  <a class="link-back case__back" href="${urlFor(lang, L.work)}">${t.backToWork}</a>

  <footer class="case__foot">
    <nav class="case__pager" aria-label="${t.pager}">
${pagerLink(prev, 'prev')}
${pagerLink(next, 'next')}
    </nav>
  </footer>
</article>
`;
  }

  /* En pantallas anchas: cabecera con la ficha a la derecha y, debajo, el
     texto con un índice fijo al lado. Así la columna derecha acompaña todo
     el scroll en vez de quedar vacía. En móvil todo vuelve a una columna. */
  return `
<article class="case" data-zone="clear">
  <header class="case__head">
    <div class="case__intro">
      <p class="eyebrow">${esc(d.project || d.domain)}</p>
      <h1 class="case__title" data-reveal>${esc(d.title)}</h1>
      <p class="case__headline">${esc(d.headline)}</p>
    </div>
    <aside class="case__panel" aria-label="${t.details}">
      <dl class="case__facts">
        <div><dt>${t.context}</dt><dd>${esc(d.domain)}</dd></div>
        <div><dt>${t.role}</dt><dd>${esc(d.role)}</dd></div>
${d.period ? `        <div><dt>${t.period}</dt><dd>${esc(d.period)}</dd></div>\n` : ''}      </dl>
${stackHtml}${links}
    </aside>
${metricsHtml}
  </header>
${summary}
  <div class="case__layout">
    <div class="case__body prose">
${bodyHtml}
    </div>
    <aside class="case__aside">
${renderToc(toc, t.toc)}
      <a class="link-back" href="${urlFor(lang, L.work)}">${t.backToWork}</a>
    </aside>
  </div>

  <footer class="case__foot">
    <nav class="case__pager" aria-label="${t.pager}">
${pagerLink(prev, 'prev')}
${pagerLink(next, 'next')}
    </nav>
  </footer>
</article>
`;
}

function renderWorkIndex(items, lang) {
  const t = UI[lang];
  /* Aquí el h1 es "Casos", así que las tarjetas son h2. En la home van bajo
     un h2, así que allí son h3. Saltar de h1 a h3 rompe la jerarquía. */
  return `
<section class="work-index" data-zone="clear">
  <h1 class="work-index__title">${t.workTitle}</h1>
  <p class="work-index__lead">${t.workDesc}</p>
  <ul class="vgrid" data-stagger>
${items.map(i => renderVisualCard(i, lang, 2)).join('\n')}
  </ul>
</section>
`;
}

function renderHome(sections, work, lang, total = work.length) {
  const L = LANGS[lang];
  const hero = sections.hero || {};
  const thesis = sections.thesis || {};
  const workIntro = sections.work_intro || {};
  const secondary = sections.secondary || {};
  const contact = sections.contact || {};

  const md = s => (s ? marked.parse(s) : '');

  /* Las cifras viven en el contenido, no aquí: cambiarlas no debería exigir
     tocar el generador. Formato: "7+ / años · 20+ / proyectos · 3 / industrias" */
  const stats = String(hero.stats || '').split('·')
    .map(p => p.split('/').map(x => x.trim()))
    .filter(p => p.length === 2 && p[0]);

  return `
<section class="hero" id="hero">
  <div class="hero__copy">
    <!-- Nombre, frase y disciplinas van en el MISMO h1: el nombre gana las
         búsquedas de marca y las otras dos líneas aportan el resto del texto
         indexable sin añadir otro titular a la página. -->
    <h1 class="hero__title">
      <span class="hero__name" data-split>${esc(hero.name)}</span>
      <span class="hero__statement" data-hero-in>${esc(hero.statement)}</span>
      <span class="hero__role" data-hero-in>${esc(hero.role)}</span>
    </h1>
    <div class="hero__lead" data-hero-in>
${String(hero.lead || '').split(/\n\s*\n/).filter(p => p.trim())
  .map(p => `      <p>${esc(p.replace(/\s+/g, ' ').trim())}</p>`).join('\n')}
    </div>
    <p class="hero__actions" data-hero-in>
      <a class="btn btn--primary" href="${urlFor(lang, L.work)}">${esc(hero.cta_primary)}</a>
      <a class="btn" href="#contact">${esc(hero.cta_secondary)}</a>
    </p>
    <dl class="hero__readout" data-hero-in>
${stats.map(([v, l]) => `      <div><dd>${esc(v)}</dd><dt>${esc(l)}</dt></div>`).join('\n')}
    </dl>
  </div>
</section>

${thesis.title ? `<section class="thesis">
  <h2 class="thesis__title" data-reveal>${esc(thesis.title)}</h2>
  <div class="thesis__body" data-reveal>${md(thesis.body)}</div>
  ${thesis.note ? `<p class="thesis__note">${esc(thesis.note)}</p>` : ''}
</section>` : ''}

<section class="work-preview">
  <div class="section-head" data-reveal>
    <h2 class="section-title">${esc(workIntro.title)}</h2>
    <div class="prose">${md(workIntro.body)}</div>
  </div>
  <ul class="vgrid" data-stagger>
${work.map(i => renderVisualCard(i, lang)).join('\n')}
${renderAllCard(lang, total)}
  </ul>
</section>

${secondary.title ? `<section class="secondary">
  <div class="section-head" data-reveal>
    <h2 class="section-title">${esc(secondary.title)}</h2>
    <div class="prose">${md(secondary.body)}</div>
  </div>
</section>` : ''}

<section class="contact" id="contact">
  <h2 class="section-title" data-reveal>${esc(contact.title)}</h2>
  <div class="prose">${md(contact.body)}</div>
  <p class="contact__actions">
    <a class="btn btn--primary" href="${LINKEDIN_URL}" rel="noopener noreferrer" target="_blank">${esc(contact.cta_primary)}</a>
    <a class="btn" href="${GITHUB_URL}" rel="noopener noreferrer" target="_blank">${esc(contact.cta_secondary)}</a>
  </p>
  <p class="contact__location">${esc(contact.location)}</p>
</section>
`;
}

/* "Sobre mí" con datos estructurados (frontmatter con `timeline`): ficha y
   cifras arriba, trayectoria como línea de tiempo, principios en tarjetas,
   stack en etiquetas y los proyectos propios como tarjetas con imagen,
   sacadas de los casos para que nunca queden desactualizadas. */
function renderAboutRich(doc, lang, work) {
  const L = LANGS[lang], t = UI[lang], d = doc.data;
  const list = v => (Array.isArray(v) ? v : []);
  const thumb = i => i.data.media?.image || i.data.media?.poster || i.data.gallery?.[0]?.src || '';
  const projects = work.filter(i => !i.data.confidential && thumb(i));
  const section = (id, title, inner) => `
  <section class="about-sec" id="${id}" aria-labelledby="${id}-t">
    <h2 class="about-sec__title" id="${id}-t">${esc(title)}</h2>
${inner}
  </section>`;
  return `
<article class="case case--short about-rich" data-zone="clear">
  <header class="case__head">
    <div class="case__intro">
      <p class="eyebrow">${esc(d.title)}</p>
      <h1 class="case__title" data-reveal>${esc(d.name)}</h1>
      <p class="case__headline">${esc(d.lead)}</p>
    </div>
    <aside class="case__panel" aria-label="${t.details}">
      <dl class="case__facts">
${list(d.facts).map(f => `        <div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n')}
      </dl>
      <ul class="case__links">
        <li><a href="https://www.linkedin.com/in/ivan-santander/" rel="noopener noreferrer" target="_blank">LinkedIn <span aria-hidden="true">&#8599;</span></a></li>
        <li><a href="https://github.com/ivansantander-hub" rel="noopener noreferrer" target="_blank">GitHub <span aria-hidden="true">&#8599;</span></a></li>
        <li><a href="/cv/ivan-santander-cv-${lang}.pdf" target="_blank" rel="noopener">${lang === 'es' ? 'Hoja de vida (PDF)' : 'Résumé (PDF)'} <span aria-hidden="true">&#8599;</span></a></li>
      </ul>
    </aside>
  </header>
  <dl class="case__metrics">
${list(d.metrics).map(m => `    <div class="metric"><dd class="metric__value">${esc(m.value)}</dd><dt class="metric__label">${esc(m.label)}</dt></div>`).join('\n')}
  </dl>
${section('trayectoria', d.timelineTitle, `    <ol class="timeline">
${list(d.timeline).map(e => `      <li class="timeline__item">
        <p class="timeline__period">${esc(e.period)}</p>
        <div class="timeline__body">
          <h3 class="timeline__org">${esc(e.org)}</h3>
          <p class="timeline__role">${list(e.roles).slice().reverse().map(r => esc(r.short || r.role)).join(' <span aria-hidden="true">&rarr;</span> ')}</p>
        </div>
      </li>`).join('\n')}
    </ol>
    <details class="case__more">
      <summary>${esc(d.timelineMore)}</summary>
      <div class="case__body prose">
${list(d.timeline).map(e => list(e.roles).map(r => `        <p><strong>${esc(e.org)} · ${esc(r.role)}.</strong> ${esc(r.text)}</p>`).join('\n')).join('\n')}
      </div>
    </details>`)}
${list(d.hobbies).length ? section('fuera-del-trabajo', d.hobbiesTitle, `    <ul class="hobbies">
${list(d.hobbies).map(h => `      <li>${h.href ? `<a class="hobby" href="${esc(h.href)}">` : '<div class="hobby">'}
        <strong>${esc(h.k)}</strong>
        <span>${esc(h.v)}</span>${h.href ? ' <span class="hobby__go" aria-hidden="true">&rarr;</span>' : ''}
      ${h.href ? '</a>' : '</div>'}</li>`).join('\n')}
    </ul>`) : ''}
  <div class="principles">
${list(d.principles).map((g, gi) => section(`principios-${gi + 1}`, g.title, `    <ul class="principles__list">
${list(g.items).map(it => `      <li>${esc(String(it.k).replace(/\.$/, ''))}</li>`).join('\n')}
    </ul>`)).join('\n')}
  </div>
  <details class="case__more">
    <summary>${esc(d.principlesMore)}</summary>
    <div class="case__body prose">
${list(d.principles).flatMap(g => list(g.items)).map(it => `      <p><strong>${esc(it.k)}</strong> ${esc(it.v)}</p>`).join('\n')}
    </div>
  </details>
${section('stack', d.stackTitle, `    <div class="stack-groups">
${list(d.stack).map(s => `      <div class="stack-group"><p class="stack-group__k">${esc(s.k)}</p><ul class="case__stack">${list(s.items).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('\n')}
    </div>`)}
${section('proyectos', d.projectsTitle, `    <p class="about-sec__lead">${esc(d.projectsLead)}</p>
    <ul class="project-grid">
${projects.map(i => `      <li><a class="project-card" href="${urlFor(lang, L.work, i.slug)}">
        <img src="${esc(thumb(i))}" alt="" loading="lazy" decoding="async">
        <span class="project-card__name">${esc(i.data.project || i.data.title)}</span>
        <span class="project-card__title">${esc(i.data.title)}</span>
      </a></li>`).join('\n')}
    </ul>`)}
</article>
`;
}

function renderAbout(md, titulo, lang) {
  /* El h1 lo pone el generador: el markdown empieza en prosa y la página se
     quedaba sin encabezado principal. Al lado, en pantallas anchas, un índice
     fijo con las secciones y los enlaces de contacto. */
  const t = UI[lang];
  const { html, toc } = conAnclas(marked.parse(md));
  return `
<article class="about">
  <div class="about__main prose">
    <h1 class="about__title" data-reveal>${esc(titulo)}</h1>
${html}
  </div>
  <aside class="about__aside">
${renderToc(toc, t.tocAbout)}
    <p class="toc__title">${t.contact}</p>
    <ul class="about__contact">
      <li><a href="https://www.linkedin.com/in/ivan-santander/" rel="noopener noreferrer" target="_blank">LinkedIn <span aria-hidden="true">&#8599;</span></a></li>
      <li><a href="https://github.com/ivansantander-hub" rel="noopener noreferrer" target="_blank">GitHub <span aria-hidden="true">&#8599;</span></a></li>
    </ul>
  </aside>
</article>
`;
}

/* ── Índice de secciones ───────────────────────────────────────────────────
   marked no pone id a los encabezados. Se les da uno a partir del texto para
   poder enlazarlos desde el índice lateral (public/js/page.js marca el activo). */
function conAnclas(html) {
  const toc = [];
  const usados = new Set();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    const texto = inner.replace(/<[^>]+>/g, '').trim();
    let id = texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'seccion';
    while (usados.has(id)) id += '-2';
    usados.add(id);
    toc.push({ id, texto });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  /* mini-astro interpreta {{ }} y {{{ }}} como variables; en el texto de un
     caso son literales (el de mini-astro los explica), así que se escapan. */
  return { html: out.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;'), toc };
}

function renderToc(toc, titulo) {
  if (!toc.length) return '';
  return `      <nav class="toc" aria-label="${titulo}">
        <p class="toc__title">${titulo}</p>
        <ol class="toc__list">
${toc.map(s => `          <li><a href="#${s.id}">${esc(s.texto)}</a></li>`).join('\n')}
        </ol>
      </nav>`;
}

/* ── Ejecución ────────────────────────────────────────────────────────────── */

/**
 * Se rehace `.build/` desde cero: se tira entero y se copia lo escrito a mano.
 * Al no quedar nada generado dentro de `src/`, ya no hace falta llevar un
 * manifiesto de qué borrar — el estado anterior simplemente no existe.
 */
rmSync(buildDir, { recursive: true, force: true });
mkdirSync(buildPagesDir, { recursive: true });

for (const sub of ['templates', 'atoms', 'molecules', 'organisms', 'data']) {
  const from = join(srcDir, sub);
  if (existsSync(from)) cpSync(from, join(buildDir, sub), { recursive: true });
}

/* Versión en la URL de cada CSS y JS propio (`?v=<hash del contenido>`). El
   CDN guarda estos archivos horas; sin versión, una página nueva puede llegar
   con el CSS viejo y salir sin estilos (pasó el 2026-11-22 con el formato
   corto de casos). Con el hash, un cambio siempre pide un archivo nuevo. */
{
  const docPath = join(buildDir, 'templates', 'Doc.html');
  const publicDir = join(root, 'public');
  const html = readFileSync(docPath, 'utf8').replace(
    /((?:href|src)=")(\/(?:css|js)\/[^"?]+\.(?:css|js))"/g,
    (all, attr, url) => {
      const file = join(publicDir, url);
      if (!existsSync(file)) return all;
      const v = createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 10);
      return `${attr}${url}?v=${v}"`;
    },
  );
  /* Cloudflare Web Analytics: sin cookies y sin aviso de privacidad. Solo se
     inyecta si Railway define CF_WEB_ANALYTICS_TOKEN; sin token no cambia nada. */
  const cfToken = (process.env.CF_WEB_ANALYTICS_TOKEN || '').trim();
  const beacon = /^[A-Za-z0-9]+$/.test(cfToken)
    ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${cfToken}"}'></script>\n</body>`
    : '</body>';
  writeFileSync(docPath, html.replace('</body>', beacon), 'utf8');
}

// Páginas escritas a mano (v1.html y las que se añadan). `src/content/` no
// cuenta: de ahí salen las generadas.
if (existsSync(pagesDir)) {
  cpSync(pagesDir, buildPagesDir, { recursive: true });
  for (const file of readdirSync(buildPagesDir, { recursive: true })) {
    if (!String(file).endsWith('.html')) continue;
    const path = join(buildPagesDir, String(file));
    writeFileSync(path, expandirSubBanners(readFileSync(path, 'utf8')), 'utf8');
  }
}

/* ── Versiones (/versions/) generadas desde la fuente única ──────────────────
   Cada versión es un renderizador en src/data/versions/ que mapea el contenido
   de src/data/portfolio.mjs (fuente única) a su propio diseño. El contenido se
   edita una sola vez. Salen a .build/ (nunca a src/), igual que las páginas de
   contenido; el sitio sigue 100% estático. */
const versionsWritten = [];
/* El texto completo de los casos, una sola vez para las 119 versiones. */
writeFileSync(join(root, 'public/js/versions-casos.json'), JSON.stringify(lectorData(portfolio)), 'utf8');

/**
 * Semántica mínima para lectores de pantalla en los diseños que imitan HTML de
 * época: si la versión no trae `<main>` o `<h1>`, se añaden sin tocar su aspecto
 * (`display:contents` no crea caja; el título queda oculto a la vista).
 */
function landmarks(body, title) {
  const h1 = /<h1[\s>]/.test(body) ? ''
    : `<h1 style="position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap">${title}</h1>`;
  if (/<main[\s>]/.test(body)) return body.replace(/<main[^>]*>/, m => m + h1);
  return `<main style="display:contents">${h1}${body}</main>`;
}
for (const r of versionRenderers) {
  /* Dos formas de renderizador: `pages` (varias páginas reales con URL propia,
     como los sitios de los 90/2000) o `render` (una sola landing). La portada
     va a `versions/<slug>.html` → /versions/<slug>/; una subpágina 'trabajo' va
     a `versions/<slug>/trabajo.html` → /versions/<slug>/trabajo/ (en mini-astro
     `x/index.html` saldría como /x/index/, por eso la portada no es un index). */
  const outputs = typeof r.pages === 'function'
    ? r.pages(route(portfolio))
    : [{ path: '', title: r.title, body: r.render(route(portfolio)) }];

  for (const pg of outputs) {
    const rel = pg.path
      ? join('versions', r.slug, `${pg.path}.html`)
      : join('versions', `${r.slug}.html`);
    const outPath = join(buildPagesDir, rel);
    /* Guarda: una versión generada no puede pisar un placeholder escrito a mano
       en src/pages/versions/ (se copian antes). Si choca, hay que borrar el
       placeholder: su contenido ahora vive en src/data/. */
    if (existsSync(outPath)) {
      throw new Error(
        `La versión generada "${rel}" colisiona con una página en src/pages/versions/.\n` +
        `  Borra el placeholder correspondiente (ahora se genera desde src/data/).`,
      );
    }
    mkdirSync(dirname(outPath), { recursive: true });
    const fm = ['---', 'layout: Blank', `title: ${pg.title}`, '---', ''].join('\n');
    writeFileSync(outPath, fm + seal(r.slug, landmarks(pg.body, pg.title)) + FULLSCREEN, 'utf8');
    versionsWritten.push(rel);
  }
}

/* ── Portada /versions/: la lista se genera desde el catálogo (fuente única) ──
   `src/pages/versions.html` es solo la plantilla (estilo CRT, sonido, teclado);
   aquí se sustituyen sus marcadores por los grupos/filas del catálogo, para que
   la lista nunca se desajuste del registro de `versions`. */
{
  const landingPath = join(buildPagesDir, 'versions.html');
  if (!existsSync(landingPath)) {
    throw new Error('Falta src/pages/versions.html (plantilla de la portada /versions/).');
  }
  let landing = readFileSync(landingPath, 'utf8');
  if (!landing.includes('<!--VERSIONS_CATALOG-->')) {
    throw new Error(
      'src/pages/versions.html no tiene el marcador <!--VERSIONS_CATALOG-->.\n' +
      '  La lista de versiones se genera ahí desde src/data/versions/index.mjs.',
    );
  }
  landing = landing
    .replace('<!--VERSIONS_CATALOG-->', () => renderCatalog(versions))
    .replace('<!--VERSIONS_FILTERS-->', renderFilters)
    .replace(/<!--VERSIONS_TOTAL-->/g, String(versions.length));
  writeFileSync(landingPath, landing + FULLSCREEN, 'utf8');
  /* El juego: sus proyectos salen de la misma fuente que las versiones. */
  const gamePath = join(buildPagesDir, 'juego.html');
  const datos = portfolio.projects.map(p => ({ slug: p.slug, short: p.short, title: p.title, img: p.images[0].src }));
  writeFileSync(gamePath, readFileSync(gamePath, 'utf8')
    .replace('<!--JUEGO_DATOS-->', () => JSON.stringify(datos).replace(/</g, '\\u003c'))
    .replace('<!--JUEGO_TOTAL-->', String(datos.length)) + FULLSCREEN, 'utf8');
  console.log(`[versions] portada /versions/ generada desde el catálogo (${versions.length} versiones).`);
}

const work = readCollection('work');
const pages = readCollection('pages');
const written = [];

for (const lang of Object.keys(LANGS)) {
  const L = LANGS[lang], other = lang === 'es' ? 'en' : 'es';
  const O = LANGS[other];

  const items = work
    .filter(i => i.lang === lang)
    .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));

  // Home
  const homeDoc = pages.find(p => p.slug === 'home' && p.lang === lang);
  if (homeDoc) {
    written.push(emit(pageFile(lang), {
      lang,
      title: homeDoc.data.title,
      description: homeDoc.data.description,
      canonical: lang === 'es' ? '/' : '/en/',
      altUrl: other === 'es' ? '/' : '/en/',
      body: renderHome(parseSections(homeDoc.content), items.filter(i => i.data.featured), lang, items.length),
      scripts: HOME_SCRIPTS,
      schema: [
        PERSONA,
        {
          '@type': 'WebSite',
          '@id': `${SITE}/#sitio`,
          url: SITE,
          name: 'Iván Santander',
          inLanguage: L.htmlLang,
          publisher: { '@id': `${SITE}/#persona` },
        },
        {
          '@type': 'ProfilePage',
          url: `${SITE}${lang === 'es' ? '/' : '/en/'}`,
          name: homeDoc.data.title,
          description: homeDoc.data.description,
          inLanguage: L.htmlLang,
          mainEntity: { '@id': `${SITE}/#persona` },
        },
      ],
    }));
  }

  // Índice de casos
  written.push(emit(pageFile(lang, L.work), {
    lang,
    title: `${UI[lang].workTitle} — Iván Santander`,
    description: UI[lang].workDesc,
    canonical: urlFor(lang, L.work),
    altUrl: urlFor(other, O.work),
    body: renderWorkIndex(items, lang),
    schema: [
      PERSONA,
      {
        '@type': 'CollectionPage',
        url: `${SITE}${urlFor(lang, L.work)}`,
        name: UI[lang].workTitle,
        description: UI[lang].workDesc,
        inLanguage: L.htmlLang,
        about: { '@id': `${SITE}/#persona` },
        hasPart: items.map(i => ({
          '@type': 'CreativeWork',
          name: i.data.title,
          url: `${SITE}${urlFor(lang, L.work, i.slug)}`,
        })),
      },
      migas(lang, [
        { name: lang === 'es' ? 'Inicio' : 'Home', url: lang === 'es' ? '/' : '/en/' },
        { name: UI[lang].workTitle, url: urlFor(lang, L.work) },
      ]),
    ],
  }));

  // Casos
  for (const item of items) {
    written.push(emit(pageFile(lang, L.work, item.slug), {
      lang,
      title: `${item.data.title} — Iván Santander`,
      description: item.data.headline,
      canonical: urlFor(lang, L.work, item.slug),
      altUrl: urlFor(other, O.work, item.slug),
      body: renderCase(item, lang, items),
      schema: [
        PERSONA,
        {
          '@type': 'Article',
          headline: item.data.title,
          description: item.data.headline,
          url: `${SITE}${urlFor(lang, L.work, item.slug)}`,
          inLanguage: L.htmlLang,
          author: { '@id': `${SITE}/#persona` },
          about: item.data.domain,
          keywords: (item.data.stack || []).join(', '),
        },
        migas(lang, [
          { name: lang === 'es' ? 'Inicio' : 'Home', url: lang === 'es' ? '/' : '/en/' },
          { name: UI[lang].workTitle, url: urlFor(lang, L.work) },
          { name: item.data.project || item.data.title, url: urlFor(lang, L.work, item.slug) },
        ]),
      ],
    }));
  }

  // About
  const aboutDoc = pages.find(p => p.slug === 'about' && p.lang === lang);
  if (aboutDoc) {
    written.push(emit(pageFile(lang, L.about), {
      lang,
      title: `${aboutDoc.data.title} — Iván Santander`,
      description: aboutDoc.data.description,
      canonical: urlFor(lang, L.about),
      altUrl: urlFor(other, O.about),
      body: Array.isArray(aboutDoc.data.timeline)
        ? renderAboutRich(aboutDoc, lang, items)
        : renderAbout(aboutDoc.content, aboutDoc.data.title, lang),
      schema: [
        PERSONA,
        {
          '@type': 'AboutPage',
          url: `${SITE}${urlFor(lang, L.about)}`,
          name: aboutDoc.data.title,
          description: aboutDoc.data.description,
          inLanguage: L.htmlLang,
          mainEntity: { '@id': `${SITE}/#persona` },
        },
        migas(lang, [
          { name: lang === 'es' ? 'Inicio' : 'Home', url: lang === 'es' ? '/' : '/en/' },
          { name: aboutDoc.data.title, url: urlFor(lang, L.about) },
        ]),
      ],
    }));
  }
}

/* ── SEO: sitemap, robots y datos estructurados ───────────────────────────── */

const publicDir = join(root, 'public');
const urls = [];
for (const lang of Object.keys(LANGS)) {
  const L = LANGS[lang], other = lang === 'es' ? 'en' : 'es', O = LANGS[other];
  const items = work.filter(i => i.lang === lang);
  urls.push({ loc: lang === 'es' ? '/' : '/en/', alt: other === 'es' ? '/' : '/en/', lang, other });
  urls.push({ loc: urlFor(lang, L.work), alt: urlFor(other, O.work), lang, other });
  urls.push({ loc: urlFor(lang, L.about), alt: urlFor(other, O.about), lang, other });
  for (const i of items) {
    urls.push({ loc: urlFor(lang, L.work, i.slug), alt: urlFor(other, O.work, i.slug), lang, other });
  }
}

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urls.map(u => [
    '  <url>',
    `    <loc>${SITE}${u.loc}</loc>`,
    `    <xhtml:link rel="alternate" hreflang="${u.lang}" href="${SITE}${u.loc}"/>`,
    `    <xhtml:link rel="alternate" hreflang="${u.other}" href="${SITE}${u.alt}"/>`,
    // Un visitante cuyo idioma no coincide con ninguno es, casi siempre, internacional.
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${u.lang === 'en' ? u.loc : u.alt}"/>`,
    '  </url>',
  ].join('\n')),
  '</urlset>',
  '',
].join('\n');

writeFileSync(join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
writeFileSync(
  join(publicDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
  'utf8',
);

/* Antes aquí se escribía public/person.jsonld. Se eliminó: un .jsonld suelto
   no lo lee ningún buscador — los datos estructurados tienen que ir dentro de
   un <script type="application/ld+json"> del propio documento, que es lo que
   hace ahora `jsonLd()` en cada página. */

console.log(`[paleta]  ${PALETTE}${PALETTE_PICKER ? '  (selector ACTIVO)' : ''}`);
console.log(`[content] ${written.length} página(s) generada(s) desde src/content/`);
for (const w of written) console.log(`           ${w.replace(/\\/g, '/')}`);
console.log(`[versions] ${versionsWritten.length} versión(es) generada(s) desde src/data/portfolio.mjs`);
for (const v of versionsWritten) console.log(`           ${v.replace(/\\/g, '/')}`);
console.log(`[seo]     sitemap.xml (${urls.length} URLs), robots.txt`);
