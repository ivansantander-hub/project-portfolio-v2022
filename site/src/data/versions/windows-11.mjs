// @ts-check
/**
 * Renderizador de la versión «Windows 11» (Fluent / Mica, 2021) — MULTIPÁGINA y
 * FUNCIONAL.
 *
 * El portafolio como el escritorio de Windows 11: fondo «Bloom» azul abstracto,
 * barra de tareas CENTRADA y translúcida (acrílico claro) con el botón Inicio y
 * los iconos agrupados al centro y la bandeja con reloj a la derecha; menú
 * Inicio centrado con esquina redondeada, campo de búsqueda arriba, cuadrícula
 * de «Aplicaciones ancladas», fila «Recomendados» y barra de usuario + apagar;
 * ventana con materiales Mica (esquinas muy redondeadas, sombras suaves), los
 * tres controles arriba-derecha (minimizar, maximizar con Snap layouts al pasar
 * el ratón, y cerrar rojo al hover), explorador con barra de comandos moderna y
 * breadcrumb redondeado. Ventana arrastrable. Varias páginas con URL propia.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Windows 11» (Wikipedia): anunciado el 24 de junio de 2021 y lanzado
 * el 5 de octubre de 2021; estrenó la barra de tareas y el menú Inicio
 * centrados, esquinas redondeadas, los materiales Fluent/Mica (acrílico, Mica),
 * Snap layouts y un Explorador de archivos con barra de comandos en vez de la
 * cinta antigua. Tipografía del sistema: Segoe UI Variable (no libre → fallback
 * a «Segoe UI»/system-ui).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-11/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio', icon: '&#127968;' },
  { path: 'trabajo', label: 'Trabajo', icon: '&#128188;' },
  { path: 'sobre', label: 'Sobre m&iacute;', icon: '&#128100;' },
  { path: 'proyectos', label: 'Proyectos', icon: '&#129520;' },
  { path: 'contacto', label: 'Contacto', icon: '&#9993;' },
];

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── Contenido por página ──────────────────────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <div class="welcome">
          <h1>Bienvenido a la p&aacute;gina de ${esc(p.profile.name)}</h1>
          <p class="role">${esc(p.profile.roleFull)}</p>
          <p>${esc(p.profile.lead)}</p>
        </div>
        <h2 class="h">En n&uacute;meros</h2>
        <div class="nums">
${p.numbers.map(n => `          <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
        </div>
        <h2 class="h">Explora</h2>
        <div class="cards">
          <a class="card" href="${url('trabajo')}"><span class="ic">&#128188;</span><b>Trabajo en empresa</b><span class="d">${esc(p.cases.length)} casos con pantallas reales</span></a>
          <a class="card" href="${url('sobre')}"><span class="ic">&#128100;</span><b>Sobre m&iacute;</b><span class="d">Trayectoria, forma de trabajar y stack</span></a>
          <a class="card" href="${url('proyectos')}"><span class="ic">&#129520;</span><b>Proyectos propios</b><span class="d">${esc(p.projects.length)} cosas que construyo por fuera</span></a>
          <a class="card" href="${url('contacto')}"><span class="ic">&#9993;</span><b>Contacto</b><span class="d">Hablemos de arquitectura y producto</span></a>
        </div>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = p.cases.map(c => `        <div class="case">
          <div class="shotcell">${shotImg(c.media)}</div>
          <div class="cbody">
            <p class="cname">${esc(c.name)}</p>
            <p class="cmeta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="cstack"><b>Hecho con:</b> ${esc(c.stack.join(', '))}</p>${c.link ? `
            <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &raquo;</a></p>` : ''}
          </div>
        </div>`).join('\n');
  return `        <h1>${esc(p.copy.casesTitle)}</h1>
        <p class="lead">${esc(p.copy.casesIntro)}</p>
${items}`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.aboutHeading)}</h1>
        <p class="lead">${esc(p.copy.aboutLead)}</p>
        <div class="facts">
${p.facts.map(f => `          <div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
        </div>
        <h2 class="h">${esc(p.copy.numbersTitle)}</h2>
        <div class="nums">
${p.numbers.map(n => `          <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
        </div>
        <h2 class="h">${esc(p.copy.experienceTitle)}</h2>
        <ul class="list">
${p.experience.map(j => `          <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
        </ul>
        <h2 class="h">C&oacute;mo trabajo y lidero</h2>
        <div class="cols">
          <div class="panel"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul></div>
          <div class="panel"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul></div>
        </div>
        <h2 class="h">${esc(p.copy.stackTitle)}</h2>
${p.stackGroups.map(g => `        <p class="gk"><b>${esc(g.label)}:</b></p>
        <div class="keys">${g.items.map(x => `<span class="key">${esc(x)}</span>`).join('')}</div>`).join('\n')}
        <h2 class="h">${esc(p.copy.hobbiesTitle)}</h2>
        <div class="hob">
${p.hobbies.map(h => `          <div class="hh"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
        </div>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.projectsTitle)}</h1>
        <p class="lead">${esc(p.copy.projectsIntro)}</p>
        <ul class="list">
${p.projects.map(pr => `          <li>${esc(pr.title)} <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
        </ul>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.contactHeading)}</h1>
        <p class="lead">${esc(p.copy.contactBody)}</p>
        <div class="actions">
          <a class="btn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a>
          <a class="btn ghost" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome Windows 11 ─────────────────────────────────────────────────────── */

/* El logotipo de Windows 11: cuatro cuadrados azules planos (ya no en
   perspectiva como en 7/XP). */
const LOGO = `<svg class="w11-logo" viewBox="0 0 16 16" width="17" height="17" aria-hidden="true"><path fill="#0a84e0" d="M1 1.6h6.3v6.3H1zM8.7 1.6H15v6.3H8.7zM1 9.3h6.3v6.3H1zM8.7 9.3H15v6.3H8.7z"/></svg>`;

/** Aplicaciones ancladas del menú Inicio (cuadrícula). Las secciones del sitio. */
function pinnedApps() {
  return NAV.map(n => `        <a class="pin" href="${url(n.path)}" data-name="${esc(n.label.replace(/&[^;]+;/g, ''))} ${esc(n.label)}"><span class="pin-ic">${n.icon}</span><span class="pin-lb">${n.label}</span></a>`).join('\n');
}

function startMenu(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `<div class="startwrap" id="startwrap" aria-hidden="true">
  <div class="startmenu" id="startmenu">
    <div class="sm-search">
      <span class="sm-sic" aria-hidden="true">&#128269;</span>
      <input type="search" id="sm-search" placeholder="Buscar aplicaciones y secciones" aria-label="Buscar" autocomplete="off">
    </div>
    <div class="sm-section">
      <div class="sm-head"><span>Anclados</span><span class="sm-chip">Todas &rsaquo;</span></div>
      <div class="sm-grid" id="sm-grid">
${pinnedApps()}
        <a class="pin" href="/versions/" data-name="todas las versiones versiones"><span class="pin-ic">&#127760;</span><span class="pin-lb">Versiones</span></a>
        <a class="pin" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" data-name="linkedin"><span class="pin-ic">&#128279;</span><span class="pin-lb">LinkedIn</span></a>
        <a class="pin" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" data-name="github"><span class="pin-ic">&#128187;</span><span class="pin-lb">GitHub</span></a>
        <a class="pin" href="/" data-name="sitio actual"><span class="pin-ic">&#127758;</span><span class="pin-lb">Sitio</span></a>
      </div>
      <p class="sm-empty" id="sm-empty" hidden>No se encontraron resultados para la b&uacute;squeda.</p>
    </div>
    <div class="sm-section">
      <div class="sm-head"><span>Recomendados</span><span class="sm-chip">M&aacute;s &rsaquo;</span></div>
      <div class="sm-reco">
        <a class="reco" href="${url('trabajo')}"><span class="reco-ic">&#128188;</span><span class="reco-tx"><b>Trabajo en empresa</b><i>${esc(p.cases.length)} casos con pantallas reales</i></span></a>
        <a class="reco" href="${url('proyectos')}"><span class="reco-ic">&#129520;</span><span class="reco-tx"><b>Proyectos propios</b><i>Lo que construyo por fuera</i></span></a>
        <a class="reco" href="${url('sobre')}"><span class="reco-ic">&#128100;</span><span class="reco-tx"><b>Sobre m&iacute;</b><i>Trayectoria y stack</i></span></a>
        <a class="reco" href="${url('contacto')}"><span class="reco-ic">&#9993;</span><span class="reco-tx"><b>Contacto</b><i>Hablemos de producto</i></span></a>
      </div>
    </div>
    <div class="sm-foot">
      <div class="sm-user"><span class="sm-av">&#128100;</span><span>${esc(p.profile.name)}</span></div>
      <a class="sm-power" href="/" title="Apagar" aria-label="Apagar">&#9211;</a>
    </div>
  </div>
</div>`;
}

/** Barra de comandos del explorador (moderna, no la cinta antigua) + breadcrumb. */
function commandbar(/** @type {string} */ winTitle) {
  return `    <div class="cmdbar">
      <div class="cmdnav">
        <button class="cmd-ib" data-action="back" title="Atr&aacute;s" aria-label="Atr&aacute;s">&#8249;</button>
        <button class="cmd-ib" data-action="fwd" title="Adelante" aria-label="Adelante">&#8250;</button>
        <button class="cmd-ib" data-action="up" title="Subir" aria-label="Subir">&#8593;</button>
        <button class="cmd-ib" data-action="reload" title="Actualizar" aria-label="Actualizar">&#10227;</button>
      </div>
      <div class="crumb"><span class="crumb-ic">&#128193;</span><a href="${url('')}">Portafolio</a><span class="crumb-sep">&rsaquo;</span><span class="crumb-cur">${esc(winTitle)}</span></div>
      <div class="cmdtools">
        <button class="cmd-pill" data-action="copylink">&#128203; Copiar</button>
        <button class="cmd-pill" data-action="selectall">&#8862; Seleccionar</button>
        <button class="cmd-ib" data-action="view" title="Ver" aria-label="Ver">&#9783;</button>
      </div>
    </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  const tabs = NAV.map(n => `<a class="tab${n.path === active ? ' on' : ''}" href="${url(n.path)}"><span class="tab-ic">&#128193;</span><span class="tab-lb">${n.label}</span></a>`).join('');
  return STYLE + WALL +
`<div class="desktop">
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <div class="tabstrip">${tabs}<span class="tab-new" title="Nueva pesta&ntilde;a">+</span></div>
      <span class="wbtns">
        <button class="wb" id="wb-min" title="Minimizar" aria-label="Minimizar"><span class="g-min"></span></button>
        <div class="maxwrap">
          <button class="wb" id="wb-max" title="Maximizar" aria-label="Maximizar"><span class="g-max"></span></button>
          <div class="snap" id="snap" role="menu" aria-label="Dise&ntilde;os de ajuste">
            <div class="snap-row">
              <button class="snap-opt l2" data-snap="2a" title="Dos a la mitad"><i></i><i></i></button>
              <button class="snap-opt l2b" data-snap="2b" title="Grande + peque&ntilde;a"><i class="big"></i><i></i></button>
            </div>
            <div class="snap-row">
              <button class="snap-opt l3" data-snap="3" title="Tres columnas"><i></i><i></i><i></i></button>
              <button class="snap-opt l4" data-snap="4" title="Cuatro cuadrantes"><i></i><i></i><i></i><i></i></button>
            </div>
          </div>
        </div>
        <button class="wb close" id="wb-close" title="Cerrar" aria-label="Cerrar"><span class="g-close"></span></button>
      </span>
    </div>
${commandbar(winTitle)}
    <main class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;Windows 11&raquo;</b> (Fluent / Mica, 2021). Windows 11 se anunci&oacute; el 24 de junio y se
        lanz&oacute; el <b>5 de octubre de 2021</b>: estren&oacute; la barra de tareas y el men&uacute; Inicio <b>centrados</b>, esquinas muy
        redondeadas, los materiales <b>Mica</b> y ac&iacute;rlico, los <b>Snap layouts</b> (pasa el rat&oacute;n por maximizar) y un
        Explorador con barra de comandos en lugar de la cinta antigua. Tipograf&iacute;a Segoe UI Variable.
        La ventana se puede <b>arrastrar</b> por su barra de pesta&ntilde;as.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
  </div>
</div>

<div class="taskbar">
  <div class="tb-center">
    <button class="tb-start" id="startbtn" aria-label="Inicio" title="Inicio">${LOGO}</button>
    <button class="tb-ic" title="Buscar" data-action="openstart" aria-label="Buscar">&#128269;</button>
    <a class="tb-ic" href="${url('trabajo')}" title="Trabajo">&#128188;</a>
    <a class="tb-ic" href="${url('proyectos')}" title="Proyectos">&#129520;</a>
    <a class="tb-ic" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" title="GitHub">&#128187;</a>
    <button class="tb-ic app active" id="taskwin" title="${esc(winTitle)}">&#128193;</button>
  </div>
  <div class="tb-tray">
    <span class="tray-ic" aria-hidden="true">&#9650;</span>
    <span class="tray-ic" aria-hidden="true">&#128246;</span>
    <span class="tray-ic" aria-hidden="true">&#128266;</span>
    <span class="clock" id="clock"><b>12:00</b><i>01/01/2026</i></span>
  </div>
</div>

${startMenu(p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-11',
  title: 'Windows 11 (2021) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows 11 (2021)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows 11)`, body: chrome(p, 'trabajo', `${p.profile.name} — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows 11)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows 11)`, body: chrome(p, 'proyectos', `${p.profile.name} — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows 11)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

/* Fondo «Bloom»: la flor azul abstracta de Windows 11, por código. */
const WALL = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="w11bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1a4a8f"/><stop offset="0.5" stop-color="#1f5fb0"/><stop offset="1" stop-color="#0e3a76"/>
    </linearGradient>
    <radialGradient id="w11glow" cx="0.5" cy="0.5" r="0.6">
      <stop offset="0" stop-color="#6fb8ff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#2f7fd8" stop-opacity="0.4"/><stop offset="1" stop-color="#2f7fd8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="w11petal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9fd4ff" stop-opacity="0.95"/><stop offset="1" stop-color="#2d74cc" stop-opacity="0.65"/>
    </linearGradient>
    <filter id="w11soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#w11bg)"/>
  <ellipse cx="800" cy="500" rx="760" ry="620" fill="url(#w11glow)"/>
  <g transform="translate(800,500)" filter="url(#w11soft)">
    <g fill="url(#w11petal)">
      <g><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(72)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(144)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(216)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(288)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
    </g>
    <circle cx="0" cy="0" r="70" fill="#cfe8ff" opacity="0.85"/>
  </g>
</svg>
</div>`;

const STYLE = `<style>
/* ── /versions/windows-11/ — Windows 11 (Fluent / Mica, 2021) ────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Segoe UI Variable no es libre: primera opción con fallback a Segoe UI/
   system-ui. Los materiales Mica/acrílico usan backdrop-filter donde el
   navegador lo soporta, con color de respaldo si no. */
:root{
  --sans:"Segoe UI Variable","Segoe UI",system-ui,"Helvetica Neue",Arial,sans-serif;
  --accent:#0a84e0; --accent-dk:#0067c0; --ink:#1b1b1b; --muted:#5a6572;
  --panel:#f3f3f3; --line:#e3e6ea; --mica:rgba(246,248,251,.86);
  --acrylic:rgba(243,246,250,.72); --radius:10px;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#0e3a76}
body{font-family:var(--sans);font-size:13px;color:var(--ink);min-height:100vh;position:relative;padding-bottom:62px}
.wall{position:fixed;inset:0;z-index:-1;overflow:hidden}
.wall svg{position:absolute;inset:0;width:100%;height:100%;display:block}

.desktop{display:flex;justify-content:center;padding:34px 16px 0}
.win{width:100%;max-width:960px;border-radius:12px;overflow:hidden;position:relative;
  background:var(--mica);backdrop-filter:blur(30px) saturate(1.3);-webkit-backdrop-filter:blur(30px) saturate(1.3);
  border:1px solid rgba(255,255,255,.65);box-shadow:0 0 0 1px rgba(0,30,70,.18),0 30px 70px rgba(0,10,40,.45);transition:max-width .2s}
.win.max{position:fixed;inset:8px 8px 62px;width:auto;max-width:none;margin:0;border-radius:8px;z-index:55}

/* barra de título con pestañas (Explorer de Windows 11) */
.titlebar{height:40px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 2px 0 8px;cursor:default;user-select:none;
  background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(236,242,249,.3))}
.tabstrip{display:flex;align-items:flex-end;gap:3px;overflow:hidden;flex:1;min-width:0;padding-top:6px}
.tab{display:flex;align-items:center;gap:7px;height:32px;padding:0 12px;max-width:150px;border-radius:8px 8px 0 0;text-decoration:none;
  color:#3a4653;font-size:12px;white-space:nowrap;overflow:hidden;background:transparent}
.tab .tab-lb{overflow:hidden;text-overflow:ellipsis}
.tab:hover{background:rgba(255,255,255,.5)}
.tab.on{background:#fbfcfe;color:#17324e;box-shadow:0 -1px 0 rgba(0,0,0,.04)}
.tab-ic{font-size:13px;opacity:.8}
.tab-new{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin:0 0 3px 2px;border-radius:6px;color:#44525f;font-size:16px}
.tab-new:hover{background:rgba(255,255,255,.55)}
.wbtns{display:flex;align-items:center;height:40px}
.wb{width:46px;height:40px;border:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center}
.wb:hover{background:rgba(0,0,0,.06)}
.maxwrap{position:relative}
.wb.close:hover{background:#e81123}
.wb.close:hover .g-close::before,.wb.close:hover .g-close::after{background:#fff}
.g-min{width:10px;height:1.5px;background:#2b2b2b}
.g-max{width:9px;height:9px;border:1.3px solid #2b2b2b;border-radius:2px}
.g-close{width:11px;height:11px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:5px;top:-1px;width:1.4px;height:13px;background:#2b2b2b;border-radius:1px}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

/* Snap layouts: popover al pasar el ratón por el botón maximizar */
.snap{position:absolute;top:40px;right:-6px;z-index:120;display:none;padding:10px;gap:10px;flex-direction:column;
  background:var(--mica);backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);
  border:1px solid rgba(255,255,255,.7);border-radius:10px;box-shadow:0 14px 40px rgba(0,10,40,.3)}
.maxwrap:hover .snap,.snap:hover{display:flex}
.snap-row{display:flex;gap:10px}
.snap-opt{display:flex;gap:3px;width:116px;height:66px;padding:6px;border:1px solid var(--line);border-radius:8px;background:#fafbfd;cursor:pointer}
.snap-opt:hover{border-color:var(--accent);background:#eef6fe}
.snap-opt i{flex:1;background:#cfe0f2;border-radius:3px;display:block}
.snap-opt:hover i{background:#9ac8f0}
.snap-opt.l2b i.big{flex:2}
.snap-opt.l4{flex-wrap:wrap}
.snap-opt.l4 i{flex:0 0 calc(50% - 1.5px);height:calc(50% - 1.5px)}

/* barra de comandos del explorador (moderna) */
.cmdbar{display:flex;align-items:center;gap:10px;padding:7px 12px;background:rgba(251,252,254,.9);border-bottom:1px solid var(--line)}
.cmdnav{display:flex;gap:1px}
.cmd-ib{width:30px;height:30px;border:0;border-radius:6px;background:transparent;cursor:pointer;color:#3c4652;font-size:15px;display:flex;align-items:center;justify-content:center}
.cmd-ib:hover{background:rgba(10,132,224,.12)}
.crumb{flex:1;display:flex;align-items:center;gap:6px;min-width:0;height:30px;padding:0 12px;border-radius:7px;
  background:#fff;border:1px solid var(--line);font-size:12px;color:#44525f;overflow:hidden}
.crumb a{color:#44525f;text-decoration:none;white-space:nowrap}
.crumb a:hover{color:var(--accent)}
.crumb-sep{color:#9aa6b3}
.crumb-cur{color:#17324e;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cmdtools{display:flex;align-items:center;gap:4px}
.cmd-pill{height:30px;padding:0 12px;border:0;border-radius:6px;background:transparent;cursor:pointer;color:#3c4652;font-size:12px;font-family:var(--sans)}
.cmd-pill:hover{background:rgba(10,132,224,.12)}

.content{background:#fbfcfe;padding:20px 24px 26px;min-height:420px}
.content h1{font-size:23px;color:#17324e;font-weight:600;letter-spacing:-.01em;margin-bottom:4px}
.content .role{color:var(--muted);margin-bottom:8px}
.lead{color:#30404f;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:16px;color:#17324e;font-weight:600;margin:22px 0 11px}
.welcome{background:linear-gradient(135deg,#eef5fe,#e3effc);border:1px solid #d6e6f6;border-radius:12px;padding:16px 18px}
.welcome h1{color:#15335a}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:11px}
.num{background:#fff;border:1px solid var(--line);border-radius:10px;text-align:center;padding:14px 8px;box-shadow:0 1px 2px rgba(0,20,50,.04)}
.num b{display:block;font-size:24px;color:var(--accent);font-weight:600}
.num span{font-size:11px;color:var(--muted);display:block;margin-top:4px;line-height:1.35}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:11px}
.card{display:block;background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 16px;text-decoration:none;color:inherit;transition:transform .12s,box-shadow .12s}
.card:hover{border-color:#bcd9f4;box-shadow:0 6px 18px rgba(0,30,80,.1);transform:translateY(-1px)}
.card .ic{font-size:22px}
.card b{display:block;color:#17324e;margin:6px 0 2px}
.card .d{font-size:11px;color:var(--muted)}

.case{display:flex;gap:16px;padding:14px 0;border-bottom:1px solid #eef1f5}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border:1px solid #dde4ec;border-radius:8px;box-shadow:0 2px 8px rgba(0,30,70,.14);background:#000}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px;border-radius:7px}
.cbody{min-width:0}
.cname{font-weight:600;font-size:16px;color:#17324e}
.cmeta{color:#7c8794;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a7a44;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:9px;margin:8px 0 4px}
.fact{background:#fff;border:1px solid var(--line);border-radius:9px;padding:8px 13px}
.fact .k{font-size:10px;text-transform:uppercase;color:#8894a2;letter-spacing:.05em}
.fact .v{font-weight:600;color:#1a3450}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"";position:absolute;left:3px;top:10px;width:6px;height:6px;border-radius:50%;background:var(--accent)}
.list .r{font-weight:600;color:#17324e}.list .t{color:var(--muted)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px}
.panel h4{color:#17324e;margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#1a3450}
.gk{color:#17324e;margin:8px 0 3px}
.keys{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.key{background:#fff;border:1px solid var(--line);border-radius:999px;padding:2px 11px;font-size:12px;color:#1a3450}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}
.hob .hh{background:#fff;border:1px solid var(--line);border-radius:10px;padding:13px}
.hob .hk{font-weight:600;color:#17324e;margin-bottom:3px}.hob .hv{color:var(--muted);font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
.btn{display:inline-block;text-decoration:none;color:#fff;font-size:13px;font-weight:600;padding:9px 20px;border-radius:999px;
  background:var(--accent);border:1px solid var(--accent-dk);box-shadow:0 2px 6px rgba(10,132,224,.3)}
.btn:hover{background:var(--accent-dk)}
.btn.ghost{color:#17324e;background:#fff;border:1px solid var(--line);box-shadow:none}
.btn.ghost:hover{border-color:#bcd9f4;background:#f3f8fe}
.loc{color:#7c8794;margin-top:8px}
a{color:var(--accent-dk)}
.foot{margin-top:22px;border-top:1px solid #eaeef3;padding-top:12px;color:var(--muted);font-size:11px;line-height:1.6}

/* barra de tareas CENTRADA, translúcida (acrílico claro) */
.taskbar{position:fixed;left:0;right:0;bottom:0;height:48px;z-index:60;display:flex;align-items:center;
  background:var(--acrylic);backdrop-filter:blur(34px) saturate(1.5);-webkit-backdrop-filter:blur(34px) saturate(1.5);
  border-top:1px solid rgba(255,255,255,.55);box-shadow:0 -1px 10px rgba(0,20,60,.12)}
.tb-center{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:4px}
.tb-start,.tb-ic{width:40px;height:40px;border:0;background:transparent;cursor:pointer;border-radius:7px;
  display:flex;align-items:center;justify-content:center;font-size:19px;color:#2b3b4b;text-decoration:none;position:relative}
.tb-start:hover,.tb-ic:hover{background:rgba(120,160,210,.22)}
.tb-start.on{background:rgba(120,160,210,.3)}
.tb-ic.app.active::after{content:"";position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:16px;height:3px;border-radius:2px;background:var(--accent)}
.tb-tray{position:absolute;right:8px;display:flex;align-items:center;gap:10px;height:48px;padding:0 8px;border-radius:7px;color:#2b3b4b}
.tb-tray:hover{background:rgba(120,160,210,.16)}
.tray-ic{font-size:12px;opacity:.75}
.clock{display:flex;flex-direction:column;align-items:flex-end;line-height:1.2;font-size:12px;color:#223}
.clock b{font-weight:500}.clock i{font-size:11px;font-style:normal;opacity:.85}

/* menú Inicio CENTRADO */
.startwrap{position:fixed;left:0;right:0;bottom:56px;z-index:70;display:none;justify-content:center;pointer-events:none}
.startwrap.on{display:flex}
.startmenu{pointer-events:auto;width:620px;max-width:94vw;padding:22px 26px 14px;border-radius:12px;
  background:var(--mica);backdrop-filter:blur(40px) saturate(1.4);-webkit-backdrop-filter:blur(40px) saturate(1.4);
  border:1px solid rgba(255,255,255,.7);box-shadow:0 26px 70px rgba(0,10,40,.5);animation:smrise .18s ease}
@keyframes smrise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
.sm-search{display:flex;align-items:center;gap:9px;height:38px;padding:0 14px;border-radius:999px;background:#fff;border:1px solid var(--line);margin-bottom:18px}
.sm-sic{color:#7c8794;font-size:14px}
.sm-search input{flex:1;border:0;outline:0;background:transparent;font-family:var(--sans);font-size:13px;color:#1b1b1b}
.sm-section{margin-bottom:16px}
.sm-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13px;font-weight:600;color:#1a3450}
.sm-chip{font-size:11px;font-weight:500;color:#44525f;background:rgba(255,255,255,.6);border-radius:999px;padding:3px 10px;cursor:default}
.sm-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
.pin{display:flex;flex-direction:column;align-items:center;gap:7px;padding:12px 4px 10px;border-radius:8px;text-decoration:none;color:#1a3450;text-align:center}
.pin:hover{background:rgba(255,255,255,.55)}
.pin-ic{font-size:26px;line-height:1}
.pin-lb{font-size:11px;line-height:1.2;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sm-empty{color:var(--muted);font-size:12px;padding:8px 2px}
.sm-reco{display:grid;grid-template-columns:1fr 1fr;gap:4px}
.reco{display:flex;align-items:center;gap:11px;padding:9px 10px;border-radius:8px;text-decoration:none;color:inherit}
.reco:hover{background:rgba(255,255,255,.55)}
.reco-ic{font-size:22px;width:30px;text-align:center}
.reco-tx{display:flex;flex-direction:column;min-width:0}
.reco-tx b{color:#1a3450;font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.reco-tx i{color:var(--muted);font-size:11px;font-style:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sm-foot{display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding-top:12px;border-top:1px solid rgba(160,180,210,.4)}
.sm-user{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;color:#1a3450}
.sm-av{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#6fb8ff,#2d74cc);font-size:16px}
.sm-power{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:7px;color:#44525f;text-decoration:none;font-size:17px}
.sm-power:hover{background:rgba(255,255,255,.6)}

.toast{position:fixed;bottom:64px;left:50%;transform:translateX(-50%) translateY(10px);z-index:130;background:rgba(32,38,46,.92);color:#fff;
  font-size:12px;padding:8px 16px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;backdrop-filter:blur(6px)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:760px){
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .sm-grid{grid-template-columns:repeat(4,1fr)}
  .sm-reco{grid-template-columns:1fr}
  .tab-lb{display:none}.tab{max-width:46px;padding:0 10px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=((h+11)%12)+1,ap=h<12?'a.\\u00A0m.':'p.\\u00A0m.',mm=(m<10?'0':'')+m;
    var dd=(d.getDate()<10?'0':'')+d.getDate(),mo=(d.getMonth()+1<10?'0':'')+(d.getMonth()+1);
    var el=document.getElementById('clock'); if(el){ var b=el.querySelector('b'),i=el.querySelector('i');
      if(b)b.textContent=hh+':'+mm+' '+ap; if(i)i.textContent=dd+'/'+mo+'/'+d.getFullYear(); }
  }
  tick(); setInterval(tick,20000);

  var win=document.getElementById('win');
  var sw=document.getElementById('startwrap');
  var sb=document.getElementById('startbtn');

  function openStart(open){ sw.classList.toggle('on',open); sb.classList.toggle('on',open);
    if(open){ var f=document.getElementById('sm-search'); if(f) setTimeout(function(){ f.focus(); },30); } }
  function toggleStart(e){ e.stopPropagation(); openStart(!sw.classList.contains('on')); }
  if(sb) sb.addEventListener('click', toggleStart);
  document.addEventListener('click', function(){ openStart(false); });
  if(sw) sw.addEventListener('click', function(e){ if(e.target===sw) openStart(false); else e.stopPropagation(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') openStart(false); });

  // Búsqueda real: filtra las aplicaciones ancladas por nombre.
  var sf=document.getElementById('sm-search'), grid=document.getElementById('sm-grid'), empty=document.getElementById('sm-empty');
  if(sf&&grid){
    sf.addEventListener('input', function(){
      var q=sf.value.trim().toLowerCase(), pins=grid.querySelectorAll('.pin'), shown=0;
      pins.forEach(function(pin){
        var name=(pin.getAttribute('data-name')||'').toLowerCase();
        var ok=!q||name.indexOf(q)>-1; pin.style.display=ok?'':'none'; if(ok)shown++;
      });
      if(empty) empty.hidden = shown>0;
    });
    sf.addEventListener('keydown', function(e){
      if(e.key==='Enter'){ var first=grid.querySelector('.pin:not([style*="display: none"])');
        if(first){ e.preventDefault(); first.click(); } }
    });
  }

  // Controles de ventana.
  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max'), tw=document.getElementById('taskwin');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  function minimize(){ win.style.display = (win.style.display==='none') ? '' : 'none'; }
  if(mi) mi.addEventListener('click', minimize);
  if(tw) tw.addEventListener('click', minimize);
  function toggleMax(){ var on=win.classList.toggle('max'); if(on){win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin='';} }
  if(mx) mx.addEventListener('click', toggleMax);
  // Snap layouts: cualquier diseño ajusta la ventana a maximizada (decorativo pero funcional).
  document.querySelectorAll('[data-snap]').forEach(function(o){ o.addEventListener('click', function(e){ e.stopPropagation(); if(!win.classList.contains('max')) win.classList.add('max'); }); });

  // Arrastre de la ventana por su barra de pestañas.
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.wb')||e.target.closest('.tab')||e.target.closest('.maxwrap'))return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px'; win.style.width=Math.min(r.width,window.innerWidth-16)+'px';
      try{tb.setPointerCapture(e.pointerId);}catch(_){}
    });
    tb.addEventListener('pointermove', function(e){
      if(!drag)return; var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(-40,Math.min(nx,window.innerWidth-80)); ny=Math.max(0,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{tb.releasePointerCapture(e.pointerId);}catch(_){}} }
    tb.addEventListener('pointerup', endDrag); tb.addEventListener('pointercancel', endDrag);
  }

  // Acciones de la barra de comandos del explorador.
  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){
      var a=b.getAttribute('data-action');
      if(a==='openstart'){ e.stopPropagation(); openStart(!sw.classList.contains('on')); return; }
      e.preventDefault();
      if(a==='back'){ history.back(); }
      else if(a==='fwd'){ history.forward(); }
      else if(a==='up'||a==='reload'){ if(a==='up'){ window.location.href='${BASE}'; } else { window.location.reload(); } }
      else if(a==='view'){ toast('Vista: iconos medianos'); }
      else if(a==='selectall'){ var r=document.createRange(); r.selectNodeContents(document.getElementById('content'));
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });
})();
</script>`;
