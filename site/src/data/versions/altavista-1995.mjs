// @ts-check
/**
 * Renderizador de la versión «AltaVista 1995» — MULTIPÁGINA.
 *
 * Familia «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí, AltaVista tal como se veía en 1995-1997:
 * el primer gran buscador, pero NO minimalista como Google 1998 — un PORTAL
 * DENSO. Cabecera azul con el logotipo «AltaVista» (montaña + sol), una caja de
 * búsqueda ANCHA con menú desplegable («Buscar: la Web / Imágenes / Vídeo /
 * Noticias»), botón «Search» y enlaces «Advanced Search» y «Help»; una fila de
 * categorías del portal arriba y una columna lateral de categorías; y resultados
 * densos con título azul subrayado, descripción, la URL en verde y la línea de
 * detalles de la época (tamaño «3K», fecha, idioma, «[Traducir]» como guiño a
 * Babel Fish). Cada resultado es una sección o un caso del portafolio.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes (Wikipedia, «AltaVista»): AltaVista abrió al público el 15 de diciembre
 * de 1995 como escaparate tecnológico de Digital Equipment Corporation (DEC),
 * corriendo sobre sistemas DEC Alpha 8400 TurboLaser, con un índice inicial de
 * unos 16 millones de documentos. Su traductor Babel Fish se lanzó en 1997.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/altavista-1995/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Las categorías del portal (fila superior) — guiño decorativo de la época. */
const PORTAL_CATS = ['Imágenes', 'MP3/Audio', 'Vídeo', 'Directorio', 'Noticias', 'Mapas', 'Babel Fish', 'Compras'];

/** La columna lateral de categorías del portal — decorativa, estilo 1997. */
const SIDE_CATS = [
  'Ordenadores e Internet', 'Negocios y finanzas', 'Ciencia y tecnología',
  'Arte y cultura', 'Noticias y medios', 'Salud', 'Referencia', 'Regional',
];

/** Las URL «de la época» que se pintan en verde bajo cada enlace azul. */
const RESULT_URL = {
  trabajo: 'www.ivansantander.com/trabajo',
  sobre: 'www.ivansantander.com/sobre-mi',
  proyectos: 'www.ivansantander.com/proyectos',
  contacto: 'www.ivansantander.com/contacto',
};

/** Detalles «de la época» (tamaño, fecha, idioma) deterministas por índice. */
function meta(/** @type {number} */ i) {
  const sizes = ['2K', '3K', '4K', '5K', '7K', '9K', '11K', '14K', '6K', '8K'];
  const days = ['3 ene 96', '15 dic 95', '22 feb 96', '8 mar 96', '19 nov 95',
    '2 abr 96', '27 may 96', '11 jun 96', '30 jul 96', '14 oct 95'];
  return { size: sizes[i % sizes.length], date: days[i % days.length] };
}

/** El logotipo «AltaVista»: montaña + sol sobre la cabecera azul marino. */
function logo(/** @type {string} */ cls) {
  return `<span class="avlogo ${cls}" role="img" aria-label="AltaVista">` +
    `<span class="avmark" aria-hidden="true"></span>` +
    `<span class="avword"><span class="alta">Alta</span><span class="vista">Vista</span></span></span>`;
}

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── El formulario de búsqueda (desplegable + caja ancha + botón) ─────────────── */

function searchForm(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const term = esc(p.profile.name);
  return `    <form class="sform" id="sform" action="${url('trabajo')}" method="get" role="search">
      <div class="srow">
        <label class="slbl" for="scope">Buscar:</label>
        <select class="sscope" id="scope" name="scope" aria-label="Buscar en">
          <option>la Web</option>
          <option>Imágenes</option>
          <option>Vídeo</option>
          <option>Noticias</option>
        </select>
        <input class="sbox" id="q" name="q" type="text" value="${term}" aria-label="Términos de búsqueda" autocomplete="off">
        <button class="sbtn" id="go" type="submit">Search</button>
      </div>
      <div class="slinks">
        <a href="#" id="advanced">Advanced Search</a> &middot;
        <a href="#" id="help">Help</a> &middot;
        <label class="babel"><input type="checkbox" id="babel"> Babel Fish</label>
        <span class="tip">Consejo: usa <b>+casos</b> para forzar una palabra, <b>-ruido</b> para excluirla.</span>
      </div>
    </form>`;
}

/* ── Página de inicio: la portada densa de AltaVista + resultados ─────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const sectionResults = [
    {
      href: url('trabajo'), rurl: RESULT_URL.trabajo, lang: 'Spanish',
      title: `${p.copy.casesTitle} — ${p.profile.name}`,
      snippet: `${p.copy.casesIntro} ${p.cases.length} casos con pantallas reales: ${p.cases.map(c => c.name).join(', ')}.`,
    },
    {
      href: url('sobre'), rurl: RESULT_URL.sobre, lang: 'Spanish',
      title: `${p.copy.aboutTitle}: ${p.copy.aboutHeading} — ${p.profile.name}`,
      snippet: `${p.copy.aboutLead} ${p.profile.roleFull} en ${p.profile.locationShort}.`,
    },
    {
      href: url('proyectos'), rurl: RESULT_URL.proyectos, lang: 'Spanish',
      title: `${p.copy.projectsTitle}: ${p.copy.projectsHeading}`,
      snippet: `${p.copy.projectsIntro} ${p.projects.length} proyectos propios, entre ellos ${p.projects.slice(0, 3).map(pr => pr.title).join('; ')}.`,
    },
    {
      href: url('contacto'), rurl: RESULT_URL.contacto, lang: 'Spanish',
      title: `${p.copy.contactTitle} — ${p.copy.contactHeading}`,
      snippet: `${p.copy.contactBody} LinkedIn, GitHub y correo.`,
    },
    {
      href: url('sobre'), rurl: RESULT_URL.sobre + '#numeros', lang: 'Spanish',
      title: `${p.copy.numbersTitle}: ${p.numbers.map(n => n.value).join(' · ')}`,
      snippet: p.numbers.map(n => `${n.value} ${n.label}`).join('. ') + '.',
    },
  ];
  const caseResults = p.cases.map(c => ({
    href: url('trabajo'), rurl: 'www.ivansantander.com/trabajo/' + esc(c.slug), lang: 'Spanish',
    title: `${c.name} — ${c.meta}`,
    snippet: `${c.description} Hecho con ${c.stack.join(', ')}.`,
  }));
  const results = sectionResults.concat(caseResults);

  const items = results.map((r, i) => {
    const m = meta(i);
    return `      <li class="result">
        <span class="rnum">${i + 1}.</span>
        <a class="rtitle" href="${r.href}">${esc(r.title)}</a>
        <div class="rsnippet">${esc(r.snippet)}</div>
        <div class="rmeta"><a class="rurl" href="${r.href}">${esc(r.rurl)}</a> - size ${m.size} - ${m.date} - ${r.lang} - <a class="xlate" href="#">[Traducir]</a></div>
      </li>`;
  }).join('\n');

  return `    <p class="rcount" id="rcount">AltaVista encontr&oacute; aproximadamente <b>1.340</b> documentos para la consulta <b>${esc(p.profile.name)}</b>. Mostrando <b>1</b>-<b id="rshown">${results.length}</b>.</p>
    <ol class="results" id="results">
${items}
    </ol>
    <p class="noresult" id="noresult" hidden>No se encontraron documentos que coincidan con la b&uacute;squeda.</p>
    <p class="pager">Resultados: <b>[1]</b> <a href="#">2</a> <a href="#">3</a> <a href="#">4</a> &middot; <a href="#">[Siguiente &raquo;]</a></p>`;
}

/* ── Contenido de las secciones (páginas de resultado/contenido) ──────────────── */

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const rows = p.cases.map((c, i) => {
    const m = meta(i);
    return `        <tr>
          <td class="thumb">${shotImg(c.media)}</td>
          <td class="rbody">
            <span class="rnum">${i + 1}.</span>
            <a class="rtitle" ${c.link ? `href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer"` : 'href="#"'}>${esc(c.name)} &mdash; ${esc(c.meta)}</a>
            <div class="rsnippet">${esc(c.description)}</div>
            <div class="rstack"><b>Hecho con:</b> ${esc(c.stack.join(', '))}</div>
            <div class="rmeta"><span class="rurl">${c.link ? esc(c.link.href.replace(/^https?:\/\//, '').replace(/\/$/, '')) : 'www.ivansantander.com/trabajo/' + esc(c.slug)}</span> - size ${m.size} - ${m.date} - Spanish - <a class="xlate" href="#">[Traducir]</a></div>
          </td>
        </tr>`;
  }).join('\n');
  return `    <h2 class="sec">${esc(p.copy.casesTitle)}</h2>
    <p class="lead">${esc(p.copy.casesIntro)}</p>
    <table class="list">
${rows}
    </table>`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `    <h2 class="sec">${esc(p.copy.aboutTitle)} &mdash; ${esc(p.copy.aboutHeading)}</h2>
    <p class="lead">${esc(p.copy.aboutLead)}</p>

    <h3 class="sub" id="numeros">${esc(p.copy.numbersTitle)}</h3>
    <ul class="plain">
${p.numbers.map(n => `      <li><b class="green">${esc(n.value)}</b> &mdash; ${esc(n.label)}</li>`).join('\n')}
    </ul>

    <h3 class="sub">${esc(p.copy.experienceTitle)}</h3>
    <ul class="plain">
${p.experience.map(j => `      <li><b>${esc(j.org)}</b> (${esc(j.period)})` +
    j.roles.map(r => `<br><span class="role">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n')}
    </ul>

    <h3 class="sub">${esc(p.copy.waysTitle)}</h3>
    <ul class="plain">
${p.waysOfWorking.map(w => `      <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
    </ul>

    <h3 class="sub">${esc(p.copy.leadershipTitle)}</h3>
    <ul class="plain">
${p.leadership.map(w => `      <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
    </ul>

    <h3 class="sub">${esc(p.copy.stackTitle)}</h3>
    <table class="stack">
${p.stackGroups.map(g => `      <tr><td class="k">${esc(g.label)}:</td><td>${esc(g.items.join(' · '))}</td></tr>`).join('\n')}
    </table>

    <h3 class="sub">${esc(p.copy.hobbiesTitle)}</h3>
    <ul class="plain">
${p.hobbies.map(h => `      <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n')}
    </ul>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `    <h2 class="sec">${esc(p.copy.projectsTitle)} &mdash; ${esc(p.copy.projectsHeading)}</h2>
    <p class="lead">${esc(p.copy.projectsIntro)}</p>
    <ul class="plain">
${p.projects.map(pr => `      <li><a class="rtitle" href="#">${esc(pr.title)}</a><br><span class="rsnippet">${esc(pr.note)}</span></li>`).join('\n')}
    </ul>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `    <h2 class="sec">${esc(p.copy.contactTitle)} &mdash; ${esc(p.copy.contactHeading)}</h2>
    <p class="lead">${esc(p.copy.contactBody)}</p>
    <ul class="plain">
      <li><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a> <span class="rurl">linkedin.com/in/ivan-santander</span></li>
      <li><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Mira mi GitHub</a> <span class="rurl">github.com/ivansantander-hub</span></li>
    </ul>
    <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome (igual en todas las páginas) ───────────────────────────────────── */

function tabs(/** @type {string} */ active) {
  return NAV.map(n => `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
}

function portalBar() {
  return PORTAL_CATS.map(c => `      <a href="#">${esc(c)}</a>`).join('\n');
}

function sidebar() {
  return `  <aside class="side">
    <div class="sidebox">
      <p class="sidehead">CATEGOR&Iacute;AS</p>
      <ul class="sidelist">
${SIDE_CATS.map(c => `        <li><a href="#">${esc(c)}</a></li>`).join('\n')}
      </ul>
    </div>
    <div class="sidebox">
      <p class="sidehead">DIRECTORIO</p>
      <ul class="sidelist">
        <li><a href="${url('trabajo')}">Trabajo en empresa</a></li>
        <li><a href="${url('proyectos')}">Proyectos propios</a></li>
        <li><a href="${url('sobre')}">Trayectoria</a></li>
        <li><a href="${url('contacto')}">Contacto</a></li>
      </ul>
    </div>
    <div class="sidebox promo">
      <p class="sidehead">&iexcl;NUEVO!</p>
      <p class="promotext">Prueba <b>Babel Fish</b>, el traductor de AltaVista. <i>Ignorance is no longer an excuse.</i></p>
    </div>
  </aside>`;
}

/** El cromado de AltaVista: fila de portal, cabecera azul con logo + caja, pestañas, barra lateral. */
function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ content) {
  return STYLE +
`<div class="page">
  <div class="portalbar">
${portalBar()}
  </div>

  <div class="header">
    <a class="headlogo" href="${url('')}">${logo('big')}</a>
    <div class="headsearch">
      <p class="tagline">La gu&iacute;a m&aacute;s potente y &uacute;til de la Red para encontrar a ${esc(p.profile.name)}.</p>
${searchForm(p)}
    </div>
  </div>

  <div class="tabrow">
${tabs(active)}
  </div>

  <div class="body">
${sidebar()}
    <main class="main">
${content}
    </main>
  </div>

${FOOTER}
</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'altavista-1995',
  title: 'AltaVista 1995 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — AltaVista 1995`, body: chrome(p, '', homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (AltaVista 1995)`, body: chrome(p, 'trabajo', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (AltaVista 1995)`, body: chrome(p, 'sobre', sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (AltaVista 1995)`, body: chrome(p, 'proyectos', proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (AltaVista 1995)`, body: chrome(p, 'contacto', contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const FOOTER = `  <div class="foot">
    <p class="footnav"><a href="${BASE}">Inicio</a> &middot; <a href="/versions/">Todas las versiones</a> &middot; <a href="/">ivansantander.com</a>
    &middot; Advanced Search &middot; Help &middot; Add a Page &middot; Babel Fish</p>
    <p class="note"><b>Versi&oacute;n &laquo;AltaVista 1995&raquo;.</b> El portafolio montado dentro del dise&ntilde;o del primer gran
    buscador. AltaVista abri&oacute; al p&uacute;blico el 15 de diciembre de 1995 como escaparate tecnol&oacute;gico de Digital
    Equipment Corporation (DEC), sobre sistemas DEC Alpha 8400 TurboLaser y con un &iacute;ndice inicial de unos 16 millones de
    documentos; su traductor Babel Fish lleg&oacute; en 1997. A diferencia del Google de 1998, era un <b>portal denso</b>:
    categor&iacute;as, columna lateral, caja ancha con desplegable y resultados con URL en verde, tama&ntilde;o, fecha e idioma.
    Fuente: Wikipedia, &laquo;AltaVista&raquo;.</p>
    <p class="copy">&copy;1995-1996 &mdash; recreaci&oacute;n. Contenido: ${esc('Iván Santander')}.</p>
  </div>`;

const STYLE = `<style>
/* ── /versions/altavista-1995/ — el portafolio como AltaVista (1995-1997) ──────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  --navy:#002d6b; --navy2:#0a4aa0; --blue:#0000cc; --vlink:#551a8b;
  --green:#008000; --red:#cc0000; --gold:#e8a800; --grey:#666666;
  --rule:#b9c4d6; --panel:#eef1f7;
}
*{box-sizing:border-box}
body{margin:0;background:#ffffff;color:#000000;line-height:1.4;
  font-family:Arial,Helvetica,"Liberation Sans",sans-serif;font-size:13px}
a{color:var(--blue);text-decoration:underline}
a:visited{color:var(--vlink)}
.page{max-width:900px;margin:0 auto;background:#fff}

/* ── fila de categorías del portal ───────────────────────────────────────── */
.portalbar{display:flex;flex-wrap:wrap;align-items:center;gap:0;
  background:#dfe6f2;border-bottom:1px solid var(--rule);font-size:11.5px;padding:3px 8px}
.portalbar a{color:var(--navy);text-decoration:none;padding:2px 9px;border-right:1px solid #c3cde0}
.portalbar a:last-child{border-right:0}
.portalbar a:hover{text-decoration:underline;background:#cfd9ec}

/* ── cabecera azul con logo + caja ────────────────────────────────────────── */
.header{background:linear-gradient(180deg,var(--navy2),var(--navy));color:#fff;
  padding:12px 14px;display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.headlogo{text-decoration:none;flex:0 0 auto}
.headlogo:hover{text-decoration:none}
.headsearch{flex:1 1 420px;min-width:260px}

/* logotipo AltaVista: marca (montaña + sol) + palabra */
.avlogo{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.avmark{display:inline-block;border-radius:3px;background:
  radial-gradient(circle at 70% 30%, #ffd24a 0 7%, rgba(255,210,74,0) 22%),
  linear-gradient(180deg,#2a6fd6 0 52%,#0b3f86 52% 60%,#0b3f86 100%);
  position:relative;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.avmark::after{content:"";position:absolute;left:0;right:0;bottom:0;height:42%;
  background:
    linear-gradient(135deg,transparent 46%,#0a2f63 46% 54%,transparent 54%),
    linear-gradient(225deg,transparent 40%,#0a2f63 40% 48%,transparent 48%),
    #16539e}
.avword{font-family:"Trebuchet MS","Segoe UI",Arial,sans-serif;font-weight:700;letter-spacing:-.5px;line-height:1}
.avword .alta{color:#ffffff}
.avword .vista{color:#ffd24a}
.avlogo.big .avmark{width:34px;height:34px}
.avlogo.big .avword{font-size:30px}

.tagline{margin:0 0 8px;color:#dce7fb;font-size:12px;font-style:italic}

/* formulario de búsqueda */
.sform{margin:0}
.srow{display:flex;gap:6px;align-items:stretch;flex-wrap:wrap}
.slbl{color:#fff;font-size:12px;align-self:center}
.sscope{font-family:Arial,Helvetica,sans-serif;font-size:12px;border:1px solid #9bb3d8;padding:2px;background:#fff;color:#000}
.sbox{font-family:Arial,Helvetica,sans-serif;font-size:14px;padding:3px 5px;border:2px inset #cfd6e4;
  flex:1 1 340px;min-width:160px;background:#fff;color:#000}
.sbtn{font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:#002d6b;
  background:linear-gradient(#fff,#d9e2f2);border:1px outset #cfd6e4;padding:3px 16px;cursor:pointer}
.sbtn:active{border-style:inset}
.slinks{margin-top:6px;font-size:11.5px;color:#cfdcf5}
.slinks a{color:#ffe08a}
.slinks .babel{color:#fff;margin-left:2px}
.slinks .babel input{vertical-align:middle;margin:0 3px 0 0}
.slinks .tip{display:block;margin-top:4px;color:#aebfe0;font-size:11px}
.slinks .tip b{color:#fff;font-family:"Courier New",monospace}

/* ── pestañas de sección (navegación real del portafolio) ─────────────────── */
.tabrow{background:#c9d4e8;border-bottom:3px solid var(--navy);padding:5px 8px 0;font-size:12.5px}
.tabrow a{display:inline-block;padding:4px 14px 5px;margin-right:2px;text-decoration:none;color:var(--navy);
  background:#e6ecf7;border:1px solid var(--rule);border-bottom:0;border-radius:4px 4px 0 0}
.tabrow a:visited{color:var(--navy)}
.tabrow a:hover{background:#f3f6fc}
.tabrow a.on{background:var(--navy);color:#fff;font-weight:700;border-color:var(--navy)}

/* ── cuerpo: barra lateral + principal ────────────────────────────────────── */
.body{display:flex;gap:16px;padding:12px 14px 4px;align-items:flex-start}
.side{flex:0 0 190px}
.main{flex:1 1 auto;min-width:0}

.sidebox{border:1px solid var(--rule);background:var(--panel);margin:0 0 12px}
.sidehead{margin:0;background:var(--navy);color:#fff;font-size:11px;font-weight:700;letter-spacing:.06em;padding:4px 8px}
.sidelist{list-style:none;margin:0;padding:6px 10px}
.sidelist li{margin:0 0 4px}
.sidelist a{font-size:12px}
.sidebox.promo{border-color:var(--gold)}
.sidebox.promo .sidehead{background:var(--red)}
.promotext{margin:0;padding:8px 10px;font-size:11.5px;color:#333}
.promotext i{color:var(--grey)}

/* ── línea de conteo y resultados densos ──────────────────────────────────── */
.rcount{font-size:12px;color:#000;background:var(--panel);border:1px solid var(--rule);
  padding:5px 9px;margin:0 0 12px}
.rcount b{font-weight:700}
.results{list-style:none;margin:0;padding:0}
.result{margin:0 0 14px;padding:0 0 0 2px}
.rnum{color:var(--grey);font-weight:700;margin-right:3px}
.rtitle{color:var(--blue);text-decoration:underline;font-size:15px;line-height:1.25;font-family:Arial,Helvetica,sans-serif}
.rtitle:visited{color:var(--vlink)}
.rsnippet{color:#000;font-size:13px;line-height:1.4;max-width:66ch;margin:1px 0}
.rstack{color:#333;font-size:12px;margin:1px 0}
.rmeta{font-size:11.5px;color:var(--grey);margin-top:1px}
.rmeta .rurl{color:var(--green);text-decoration:none}
.rmeta .rurl:visited{color:var(--green)}
.rmeta .xlate{color:var(--blue)}
.rurl{color:var(--green)}
.noresult{color:var(--grey);font-size:13px;padding:8px 0}
.pager{font-size:12px;color:#333;border-top:1px solid var(--rule);padding:8px 0 0;margin-top:6px}
.pager a{text-decoration:none}

/* ── contenido de secciones ──────────────────────────────────────────────── */
.main h2.sec{font-family:Arial,Helvetica,sans-serif;font-size:18px;color:var(--navy);margin:2px 0 6px;font-weight:700}
.main h3.sub{font-family:Arial,Helvetica,sans-serif;font-size:14px;color:var(--navy);margin:16px 0 4px;
  border-bottom:1px solid var(--rule);padding-bottom:2px}
.lead{font-size:13px;color:#333;margin:0 0 12px;max-width:66ch}
.green{color:var(--green)}
ul.plain{margin:4px 0 10px;padding-left:22px}
ul.plain li{margin:0 0 7px}
ul.plain .role{font-weight:700}
ul.plain .rsnippet{display:inline}

/* tabla de casos (con miniatura) */
table.list{border-collapse:collapse;width:100%;margin:6px 0}
table.list td{vertical-align:top;padding:8px 8px 14px;border-bottom:1px solid #e6e6e6}
.thumb{width:168px}
.shot{width:156px;height:112px;object-fit:cover;object-position:top center;border:1px solid #9aa6bd}
.phones{display:inline-flex;gap:3px;flex-wrap:wrap}
.shot.phone{width:46px;height:94px;object-fit:cover;object-position:top center;border:1px solid #9aa6bd}
.rbody .rtitle{font-size:15px}

/* tabla del stack */
table.stack{border-collapse:collapse;margin:4px 0 8px;font-size:13px}
table.stack td{padding:2px 10px 2px 0;vertical-align:top}
table.stack .k{color:var(--green);font-weight:700;white-space:nowrap}
.loc{color:var(--grey);font-size:12px;margin-top:10px}

/* ── pie ──────────────────────────────────────────────────────────────────── */
.foot{border-top:3px solid var(--navy);margin:10px 14px 0;padding:10px 0 26px;color:var(--grey);font-size:11px;line-height:1.6}
.footnav{text-align:center;color:#555}
.footnav a{color:var(--blue)}
.foot .note{max-width:760px;margin:8px auto;text-align:center}
.foot .copy{color:#999;text-align:center}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:640px){
  .header{gap:10px}
  .avlogo.big .avword{font-size:24px}
  .body{flex-direction:column}
  .side{flex:1 1 auto;width:100%;display:flex;flex-wrap:wrap;gap:12px}
  .sidebox{flex:1 1 160px;margin:0}
  .thumb{width:auto;display:block}
  table.list td{display:block;border-bottom:0;padding-bottom:4px}
  table.list tr{display:block;border-bottom:1px solid #e6e6e6;margin-bottom:10px}
}
</style>

`;

const SCRIPT = `<script>
(function(){
  var sform=document.getElementById('sform');
  var q=document.getElementById('q');
  var base=${JSON.stringify(BASE)};

  // Babel Fish: guiño inocuo — muestra/oculta los enlaces [Traducir].
  var babel=document.getElementById('babel');
  if(babel){
    var sync=function(){
      var on=babel.checked;
      [].forEach.call(document.querySelectorAll('.xlate'),function(a){ a.style.display=on?'':'none'; });
    };
    babel.addEventListener('change',sync);
  }

  // En la portada: filtrar los resultados en vivo (gesto funcional de búsqueda).
  var results=document.getElementById('results');
  if(sform && q && results){
    var items=[].slice.call(results.querySelectorAll('.result'));
    var none=document.getElementById('noresult');
    var shown=document.getElementById('rshown');
    function norm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''); }
    function filter(){
      var query=norm(q.value.trim()), n=0;
      items.forEach(function(li){
        var ok=!query || norm(li.textContent).indexOf(query)>=0;
        li.style.display=ok?'':'none'; if(ok) n++;
      });
      if(none) none.hidden=n>0;
      if(shown) shown.textContent=String(n);
    }
    q.addEventListener('input',filter);
    sform.addEventListener('submit',function(ev){
      // Con texto escrito, filtra en la misma página; sin texto, deja navegar a Trabajo.
      if(q.value.trim()){ ev.preventDefault(); filter(); q.blur(); }
    });
  }
})();
</script>`;
