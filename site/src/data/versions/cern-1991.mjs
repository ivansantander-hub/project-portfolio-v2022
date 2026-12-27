// @ts-check
/**
 * Renderizador de la versión «El primer sitio web» (info.cern.ch, 1991) —
 * MULTIPÁGINA.
 *
 * Familia «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí, el PRIMER sitio web de la historia, el
 * que Tim Berners-Lee publicó en el CERN sobre info.cern.ch: un documento de
 * hipertexto purísimo renderizado por el navegador WorldWideWeb de NeXT. Fondo
 * blanco, texto negro con tipografía serif del sistema (Times), títulos h1/h2
 * grandes, enlaces azules SUBRAYADOS (visitados morados), listas con viñetas,
 * listas de definiciones (dt/dd) y <hr>. Sin CSS de color ni columnas: un solo
 * documento que fluye a todo el ancho de línea. Sin imágenes decorativas —la
 * etiqueta <img> no llegó hasta Mosaic, en 1993—: las capturas de los casos van
 * como enlaces «[imagen]» al archivo, que es como la web temprana enlazaba
 * medios externos. El gesto funcional es el propio hipertexto: los enlaces
 * navegan entre documentos, cada uno con su URL. GENERADA desde
 * src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: Wikipedia, «World Wide Web» e «Info.cern.ch». El primer sitio web se
 * publicó sobre info.cern.ch; su página raíz, TheProject.html, describía el
 * propio proyecto WorldWideWeb con un índice de temas en forma de lista de
 * definiciones. El navegador-editor WorldWideWeb corría en NeXTSTEP y mostraba
 * los enlaces subrayados en un documento serif sobre fondo blanco.
 */

import { esc, projectUrl } from './_shared.mjs';

const BASE = '/versions/cern-1991/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);
/** URL «de la época» que se muestra en la barra del navegador NeXT. */
const addr = (/** @type {string} */ path) =>
  'http://info.cern.ch/hypertext/ivansantander/' + (path ? path : 'TheProject') + '.html';

const NAV = [
  { path: '', label: 'Índice' },
  { path: 'trabajo', label: 'Trabajo en empresa' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos propios' },
  { path: 'contacto', label: 'Contacto' },
];

/**
 * Las capturas de los casos, como la web temprana enlazaba un medio externo:
 * un enlace «[imagen]» al archivo, no una etiqueta <img> (que llegó con Mosaic
 * en 1993).
 */
function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  return m.images.map(im =>
    `<a href="${esc(im.src)}" target="_blank" rel="noopener noreferrer">[imagen: ${esc(im.alt)}]</a>`
  ).join(' &middot; ');
}

/** Enlace «[ Volver al índice ]», arriba de cada sub-documento. */
function backLink() {
  return `  <p class="back"><a href="${url('')}">[ Volver al índice ]</a></p>`;
}

/** Lista de enlaces a los otros documentos, al pie de cada página. */
function navList(/** @type {string} */ active) {
  const items = NAV.filter(n => n.path !== active)
    .map(n => `    <li><a href="${url(n.path)}">${esc(n.label)}</a></li>`).join('\n');
  return `  <p>Ir a otro documento de este hipertexto:</p>
  <ul>
${items}
  </ul>`;
}

/* ── Documentos ──────────────────────────────────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const sections = [
    { href: url('trabajo'), label: p.copy.casesTitle, desc: p.copy.casesIntro },
    { href: url('sobre'), label: p.copy.aboutTitle, desc: p.copy.aboutLead },
    { href: url('proyectos'), label: p.copy.projectsTitle, desc: p.copy.projectsIntro },
    { href: url('contacto'), label: p.copy.contactTitle, desc: p.copy.contactBody },
  ];
  const index = sections.map(s =>
    `    <dt><a href="${s.href}">${esc(s.label)}</a></dt>\n    <dd>${esc(s.desc)}</dd>`
  ).join('\n');

  const cifras = p.numbers.map(n =>
    `    <dt>${esc(n.value)}</dt>\n    <dd>${esc(n.label)}</dd>`
  ).join('\n');

  const casos = p.cases.map(c =>
    `    <li><a href="${url('trabajo')}">${esc(c.name)}</a> &mdash; ${esc(c.meta)}.</li>`
  ).join('\n');

  return `  <h1>World Wide Web</h1>
  <p>El portafolio de <b>${esc(p.profile.name)}</b>, escrito como el primer documento
  de hipertexto. ${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p>

  <p>Este documento es el punto de partida. Sigue los enlaces subrayados para moverte
  entre los temas; cada uno es otro documento con su propia direcci&oacute;n.</p>

  <h2>&Iacute;ndice de temas</h2>
  <dl>
${index}
  </dl>

  <hr>

  <h2>${esc(p.copy.numbersTitle)}</h2>
  <dl>
${cifras}
  </dl>

  <hr>

  <h2>${esc(p.copy.casesTitle)}</h2>
  <p>Trabajo hecho en empresa; cada caso con su detalle en el documento de Trabajo:</p>
  <ul>
${casos}
  </ul>

  <hr>

  <p><a href="/versions/">Todas las versiones</a> de este portafolio &middot;
  <a href="/">ivansantander.com</a>, el todo el portafolio.</p>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const blocks = p.cases.map(c => {
    const enlace = c.link
      ? `<br>\n  Enlace: <a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a>.`
      : '';
    return `  <h3>${esc(c.name)} &mdash; ${esc(c.meta)}</h3>
  <p>${esc(c.description)}<br>
  Hecho con: ${esc(c.stack.join(', '))}.${enlace}<br>
  ${shotImg(c.media)}</p>`;
  }).join('\n\n');

  return `  <h1>${esc(p.copy.casesTitle)}</h1>
  <p>${esc(p.copy.casesIntro)} En 1991 la web a&uacute;n no mostraba im&aacute;genes dentro
  del documento, as&iacute; que las pantallas reales van como enlaces al archivo.</p>

  <hr>

${blocks}`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const facts = p.facts.map(f => `    <dt>${esc(f.k)}</dt>\n    <dd>${esc(f.v)}</dd>`).join('\n');
  const numbers = p.numbers.map(n => `    <li><b>${esc(n.value)}</b> &mdash; ${esc(n.label)}.</li>`).join('\n');
  const experience = p.experience.map(j =>
    `    <dt>${esc(j.org)} &mdash; ${esc(j.period)}</dt>\n` +
    j.roles.map(r => `    <dd>${esc(r.title)} ${esc(r.desc)}</dd>`).join('\n')
  ).join('\n');
  const ways = p.waysOfWorking.map(w => `    <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n');
  const leadership = p.leadership.map(w => `    <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n');
  const stack = p.stackGroups.map(g => `    <dt>${esc(g.label)}</dt>\n    <dd>${esc(g.items.join(', '))}.</dd>`).join('\n');
  const hobbies = p.hobbies.map(h => `    <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n');

  return `  <h1>${esc(p.copy.aboutTitle)} &mdash; ${esc(p.copy.aboutHeading)}</h1>
  <p>${esc(p.copy.aboutLead)}</p>

  <dl>
${facts}
  </dl>

  <hr>

  <h2>${esc(p.copy.numbersTitle)}</h2>
  <ul>
${numbers}
  </ul>

  <h2>${esc(p.copy.experienceTitle)}</h2>
  <dl>
${experience}
  </dl>

  <h2>${esc(p.copy.waysTitle)}</h2>
  <ul>
${ways}
  </ul>

  <h2>${esc(p.copy.leadershipTitle)}</h2>
  <ul>
${leadership}
  </ul>

  <h2>${esc(p.copy.stackTitle)}</h2>
  <dl>
${stack}
  </dl>

  <h2>${esc(p.copy.hobbiesTitle)}</h2>
  <ul>
${hobbies}
  </ul>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = p.projects.map(pr => `    <li><b><a href="${projectUrl(pr)}">${esc(pr.title)}</a></b> &mdash; ${esc(pr.note)}.</li>`).join('\n');
  return `  <h1>${esc(p.copy.projectsTitle)} &mdash; ${esc(p.copy.projectsHeading)}</h1>
  <p>${esc(p.copy.projectsIntro)}</p>

  <hr>

  <ul>
${items}
  </ul>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h1>${esc(p.copy.contactTitle)} &mdash; ${esc(p.copy.contactHeading)}</h1>
  <p>${esc(p.copy.contactBody)}</p>

  <hr>

  <ul>
    <li><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a></li>
    <li><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Mira mi GitHub</a></li>
  </ul>
  <p>${esc(p.profile.location)}.</p>`;
}

/* ── Chrome ──────────────────────────────────────────────────────────────────── */

/** Un marco mínimo del navegador-editor WorldWideWeb de NeXT en torno al documento. */
function chrome(/** @type {string} */ active, /** @type {string} */ inner) {
  const isHome = active === '';
  const nav = isHome ? '' : `\n${backLink()}\n`;
  return STYLE +
`<div class="ns-window">
  <div class="ns-title">
    <span class="ns-dot" aria-hidden="true"></span>
    <span class="ns-name">WorldWideWeb</span>
    <span class="ns-sub">NeXTSTEP &middot; CERN</span>
  </div>
  <div class="ns-doc-bar">
    <span class="ns-field">Document&nbsp;URL:</span>
    <span class="ns-url">${esc(addr(active))}</span>
  </div>

  <div class="doc">
${nav}${inner}${isHome ? '' : `
  <p><a href="/versions/">Todas las versiones</a> de este portafolio.</p>`}

  <hr>

${navList(active)}

  <address>
    <b>Versi&oacute;n &laquo;El primer sitio web&raquo;.</b> El portafolio montado dentro del
    dise&ntilde;o del primer sitio de la historia: info.cern.ch, publicado por Tim Berners-Lee
    en el CERN y mostrado por el navegador WorldWideWeb de NeXT. Documento de hipertexto puro
    &mdash; serif, enlaces subrayados, listas y reglas, sin im&aacute;genes dentro del texto (la
    etiqueta &lt;img&gt; lleg&oacute; con Mosaic en 1993). Fuente: Wikipedia, &laquo;World Wide
    Web&raquo; e &laquo;Info.cern.ch&raquo;.<br>
    &copy;1991 &mdash; recreaci&oacute;n. Contenido: Iv&aacute;n Santander.
  </address>
  </div>
</div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'cern-1991',
  title: 'El primer sitio web · CERN 1991 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `World Wide Web — ${name} (CERN 1991)`, body: chrome('', homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (CERN 1991)`, body: chrome('trabajo', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (CERN 1991)`, body: chrome('sobre', sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (CERN 1991)`, body: chrome('proyectos', proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (CERN 1991)`, body: chrome('contacto', contactoMain(p)) },
    ];
  },
};

/* ── Estilo ──────────────────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/cern-1991/ — el portafolio como el primer sitio web (info.cern.ch,
   1991), mostrado por el navegador WorldWideWeb de NeXT.
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{ --link:#0000ee; --vlink:#551a8b; --alink:#ee0000; --ink:#000000; --paper:#ffffff;
  --ns-bar:#cfcfcf; --ns-line:#808080; color-scheme:light; }
*{box-sizing:border-box}
html,body{margin:0;background:#9a9a9a}
body{color:var(--ink);line-height:1.45;padding:18px 14px 40px;
  font-family:"Times New Roman",Times,Georgia,serif;font-size:17px}

/* Ventana del navegador NeXT (marco mínimo, no tapa el documento) */
.ns-window{max-width:760px;margin:0 auto;background:var(--paper);
  border:2px solid #000;box-shadow:3px 3px 0 rgba(0,0,0,.45)}
.ns-title{display:flex;align-items:center;gap:8px;background:var(--ns-bar);
  border-bottom:1px solid var(--ns-line);padding:5px 10px;
  font-family:Helvetica,Arial,"Liberation Sans",sans-serif;font-size:13px}
.ns-dot{width:11px;height:11px;border:1px solid #444;background:#eaeaea;border-radius:2px;flex:0 0 auto}
.ns-name{font-weight:700;color:#111}
.ns-sub{color:#555;margin-left:auto;font-size:11px}
.ns-doc-bar{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;
  background:#f2f2f2;border-bottom:1px solid var(--ns-line);padding:4px 10px;
  font-family:Helvetica,Arial,"Liberation Sans",sans-serif;font-size:11px;color:#333}
.ns-field{color:#666}
.ns-url{color:#111;word-break:break-all}

/* El documento de hipertexto: fluye a todo el ancho, austero */
.doc{padding:20px 26px 26px}
.doc h1{font-size:30px;font-weight:700;line-height:1.15;margin:0 0 .5em}
.doc h2{font-size:23px;font-weight:700;line-height:1.2;margin:1.1em 0 .35em}
.doc h3{font-size:19px;font-weight:700;line-height:1.25;margin:1em 0 .2em}
.doc p{margin:0 0 .85em}
.doc b{font-weight:700}
.doc a{color:var(--link);text-decoration:underline}
.doc a:visited{color:var(--vlink)}
.doc a:active{color:var(--alink)}
.doc a:hover{text-decoration:underline}
.doc ul{margin:.3em 0 1em;padding-left:1.7em;list-style:disc}
.doc li{margin:0 0 .4em}
.doc dl{margin:.3em 0 1em}
.doc dt{font-weight:700;margin:.6em 0 0}
.doc dd{margin:0 0 .35em 1.7em}
.doc hr{border:0;border-top:1px solid #000;margin:1.2em 0}
.doc .back{margin:0 0 1em}
.doc address{display:block;font-style:italic;color:#333;font-size:14px;line-height:1.5;margin-top:1em}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:560px){
  body{font-size:16px;padding:10px 6px 30px}
  .doc{padding:16px 15px 20px}
  .doc h1{font-size:25px}
  .doc h2{font-size:20px}
  .ns-sub{display:none}
}
</style>

`;
