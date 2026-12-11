// @ts-check
/**
 * Renderizador de la versión «Windows 10» (2015) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como el escritorio de Windows 10: estética PLANA con color de
 * acento (#0078d7), ventana de Explorador de archivos con CINTA (ribbon),
 * barra de acceso rápido y migas de pan (breadcrumb); barra de tareas INFERIOR
 * oscura con los elementos ALINEADOS A LA IZQUIERDA (botón Inicio de 4 cuadros
 * blancos, caja de búsqueda «Escribe aquí para buscar» de Cortana y botón de
 * Vista de tareas); menú Inicio HÍBRIDO de 10 (columna izquierda con lista de
 * apps + usuario + encendido, y a la derecha un panel de LIVE TILES coloridos);
 * y el Centro de actividades (Action Center) deslizable desde la derecha.
 * Ventana arrastrable, min/max/cerrar, reloj con fecha vivo. Varias páginas con
 * URL propia. GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Qué lo distingue de las otras dos versiones de Windows:
 *   · Frente a «Windows 7» (Aero, 2009): aquí NO hay Aero Glass. El cristal
 *     translúcido con desenfoque y los bordes de vidrio del orbe desaparecen:
 *     todo es PLANO, mate, con un único color de acento sólido, barras de título
 *     finas y botones min/max/cerrar CUADRADOS y grandes (sin gradientes).
 *   · Frente a «Windows 11»: el botón Inicio y los elementos de la barra de
 *     tareas van a la IZQUIERDA (Windows 11 los centra), y el menú Inicio es el
 *     híbrido de 10 con LIVE TILES coloridos heredados de Metro (Windows 11 los
 *     quitó por una rejilla de iconos anclados centrada). Esquinas poco
 *     redondeadas (Windows 11 las redondea mucho).
 *
 * Fuentes: «Windows 10» (Wikipedia): se lanzó el 29 de julio de 2015; trajo de
 * vuelta el menú Inicio uniendo la lista de apps con los live tiles de Metro,
 * Cortana y su caja de búsqueda en la barra de tareas, la Vista de tareas y el
 * Centro de actividades; diseño plano con color de acento. Tipografía del
 * sistema: Segoe UI (no libre → fallback a system-ui/Tahoma).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-10/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio', icon: '&#127968;' },
  { path: 'trabajo', label: 'Trabajo', icon: '&#128188;' },
  { path: 'sobre', label: 'Sobre m&iacute;', icon: '&#128100;' },
  { path: 'proyectos', label: 'Proyectos', icon: '&#129520;' },
  { path: 'contacto', label: 'Contacto', icon: '&#9993;' },
];

/** Live tiles del menú Inicio: color de acento sólido por sección (seña de 10). */
const TILES = [
  { path: 'trabajo', label: 'Trabajo en empresa', icon: '&#128188;', cls: 'wide t-blue' },
  { path: 'sobre', label: 'Sobre m&iacute;', icon: '&#128100;', cls: 'sq t-teal' },
  { path: 'proyectos', label: 'Proyectos', icon: '&#129520;', cls: 'sq t-orange' },
  { path: 'contacto', label: 'Contacto', icon: '&#9993;', cls: 'sq t-purple' },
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
          <a class="btn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome de Windows 10 ──────────────────────────────────────────────────── */

/** Logo de Inicio: 4 cuadros blancos planos (sin perspectiva, como en 10). */
const WINLOGO = `<svg class="winlogo" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><rect x="0" y="0" width="7" height="7" fill="currentColor"/><rect x="9" y="0" width="7" height="7" fill="currentColor"/><rect x="0" y="9" width="7" height="7" fill="currentColor"/><rect x="9" y="9" width="7" height="7" fill="currentColor"/></svg>`;

/** Menú Inicio híbrido de Windows 10: lista de apps + panel de live tiles. */
function startMenu(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const n0 = p.numbers[0], n1 = p.numbers[1] ?? p.numbers[0];
  const left = NAV.map(n => `        <a href="${url(n.path)}"><span class="ic">${n.icon}</span><span>${n.label}</span></a>`).join('\n');
  const tiles = TILES.map(t => `        <button class="tile ${t.cls}" data-go="${t.path}"><span class="ic">${t.icon}</span><b>${t.label}</b></button>`).join('\n');
  return `<div class="startmenu" id="startmenu" aria-hidden="true">
    <div class="sm-left">
      <div class="sm-user"><span class="av">&#128100;</span><span class="un">${esc(p.profile.name)}</span></div>
      <div class="sm-apps">
${left}
        <div class="sm-sep"></div>
        <a href="/versions/"><span class="ic">&#127760;</span><span>Todas las versiones</span></a>
        <a href="/"><span class="ic">&#128187;</span><span>Sitio actual</span></a>
      </div>
      <div class="sm-foot">
        <a class="sm-ib" href="${url('sobre')}" title="Configuraci&oacute;n"><span class="ic">&#9881;</span><span>Configuraci&oacute;n</span></a>
        <a class="sm-ib" href="/" title="Inicio/apagado"><span class="ic">&#9211;</span><span>Inicio/apagado</span></a>
      </div>
    </div>
    <div class="sm-right">
      <p class="sm-grp">Portafolio</p>
      <div class="tiles">
${tiles}
        <div class="tile sq livetile" aria-hidden="true">
          <div class="lt-faces">
            <div class="lt-face"><span class="big">${esc(n0.value)}</span><span>${esc(n0.label)}</span></div>
            <div class="lt-face back"><span class="big">${esc(n1.value)}</span><span>${esc(n1.label)}</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/** Centro de actividades (Action Center), deslizable desde la derecha. */
function actionCenter(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `<aside class="actioncenter" id="actioncenter" aria-hidden="true">
    <div class="ac-head"><span>Centro de actividades</span></div>
    <div class="ac-notes">
      <p class="ac-app">Portafolio</p>
      <a class="ac-note" href="${url('trabajo')}"><b>Nuevo caso disponible</b><span>Hay ${esc(p.cases.length)} casos con pantallas reales en Trabajo.</span></a>
      <a class="ac-note" href="${url('proyectos')}"><b>Proyectos propios</b><span>${esc(p.projects.length)} cosas que ${esc(p.profile.name)} construye por fuera.</span></a>
    </div>
    <div class="ac-quick">
      <a class="qa" href="${url('')}"><span class="ic">&#127968;</span><span>Inicio</span></a>
      <a class="qa" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128279;</span><span>LinkedIn</span></a>
      <a class="qa" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128025;</span><span>GitHub</span></a>
      <a class="qa" href="/versions/"><span class="ic">&#127760;</span><span>Versiones</span></a>
    </div>
  </aside>`;
}

/** Cinta (ribbon) del Explorador de archivos (FUNCIONAL). */
function ribbon(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const navLinks = NAV.map(n => `<a class="rb-btn big" href="${url(n.path)}"${n.path === active ? ' aria-current="page"' : ''}><span class="ic">${n.icon}</span><span>${n.label}</span></a>`).join('');
  return `    <div class="ribbon">
      <div class="rb-tabs" id="rb-tabs">
        <button class="rb-tab" data-tab="archivo">Archivo</button>
        <button class="rb-tab on" data-tab="inicio">Inicio</button>
        <button class="rb-tab" data-tab="compartir">Compartir</button>
        <button class="rb-tab" data-tab="vista">Vista</button>
      </div>
      <div class="rb-body">
        <div class="rb-panel on" data-panel="inicio">
          <div class="rb-grp">
            <button class="rb-btn big" data-action="copylink"><span class="ic">&#128203;</span><span>Copiar<br>direcci&oacute;n</span></button>
            <button class="rb-btn big" data-action="selectall"><span class="ic">&#9745;</span><span>Seleccionar<br>todo</span></button>
          </div>
          <div class="rb-sep"></div>
          <div class="rb-grp label"><span class="rb-lbl">Ir a</span>${navLinks}</div>
        </div>
        <div class="rb-panel" data-panel="compartir">
          <div class="rb-grp">
            <button class="rb-btn big" data-action="copylink"><span class="ic">&#128279;</span><span>Compartir<br>enlace</span></button>
            <a class="rb-btn big" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128100;</span><span>LinkedIn</span></a>
            <a class="rb-btn big" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128025;</span><span>GitHub</span></a>
          </div>
        </div>
        <div class="rb-panel" data-panel="vista">
          <div class="rb-grp">
            <a class="rb-btn big" href="${url('')}"><span class="ic">&#127968;</span><span>Inicio</span></a>
            <a class="rb-btn big" href="/versions/"><span class="ic">&#127760;</span><span>Todas las<br>versiones</span></a>
            <a class="rb-btn big" href="/"><span class="ic">&#128187;</span><span>Sitio<br>actual</span></a>
          </div>
        </div>
        <div class="rb-panel" data-panel="archivo">
          <div class="rb-grp">
            <a class="rb-btn big" href="${url('')}"><span class="ic">&#127968;</span><span>Abrir Inicio</span></a>
            <a class="rb-btn big" href="/"><span class="ic">&#128187;</span><span>Abrir sitio<br>actual</span></a>
            <button class="rb-btn big" data-action="close"><span class="ic">&#10005;</span><span>Cerrar</span></button>
          </div>
        </div>
      </div>
    </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  const crumbs = NAV.find(n => n.path === active);
  const crumbLabel = crumbs ? crumbs.label : 'Inicio';
  // Destinos para la búsqueda (Cortana + explorador): secciones + casos.
  const searchItems = [
    ...NAV.map(n => ({ t: n.label.replace('&iacute;', 'í'), g: 'App', go: n.path, ic: n.icon })),
    ...p.cases.map(c => ({ t: c.name, g: c.meta, go: 'trabajo', ic: '&#128188;' })),
    ...p.projects.map(pr => ({ t: pr.title, g: 'Proyecto propio', go: 'proyectos', ic: '&#129520;' })),
  ];
  const SEARCH = JSON.stringify(searchItems).replace(/</g, '\\u003c');
  return STYLE + WALL +
`<div class="desktop">
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <span class="qat" aria-hidden="true"><span class="qicon">&#128193;</span><span class="qdiv">&#8964;</span></span>
      <span class="wtitle">${esc(winTitle)}</span>
      <span class="wbtns">
        <button class="wb" id="wb-min" title="Minimizar" aria-label="Minimizar"><span class="g-min"></span></button>
        <button class="wb" id="wb-max" title="Maximizar" aria-label="Maximizar"><span class="g-max"></span></button>
        <button class="wb close" id="wb-close" title="Cerrar" aria-label="Cerrar"><span class="g-close"></span></button>
      </span>
    </div>
${ribbon(active, p)}
    <div class="addrbar">
      <button class="nav-ic" id="nav-back" title="Atr&aacute;s" aria-label="Atr&aacute;s">&#8592;</button>
      <button class="nav-ic" id="nav-up" title="Arriba" aria-label="Arriba">&#8593;</button>
      <nav class="crumbs" aria-label="Ruta">
        <a href="${url('')}">Este equipo</a><span class="sep">&rsaquo;</span><a href="${url('')}">Portafolio</a><span class="sep">&rsaquo;</span><span class="cur">${esc(crumbLabel)}</span>
      </nav>
      <div class="searchbox"><span class="ic">&#128269;</span><input type="text" id="explorer-search" placeholder="Buscar en Portafolio" autocomplete="off" aria-label="Buscar en el portafolio"></div>
    </div>
    <div class="win-body">
      <nav class="sidebar" aria-label="Acceso r&aacute;pido">
        <p class="sb-grp">Acceso r&aacute;pido</p>
${NAV.map(n => `        <a class="sb-item${n.path === active ? ' on' : ''}" href="${url(n.path)}"><span class="ic">${n.icon}</span><span>${n.label}</span></a>`).join('\n')}
        <div class="sb-sep"></div>
        <a class="sb-item" href="/versions/"><span class="ic">&#127760;</span><span>Versiones</span></a>
        <a class="sb-item" href="/"><span class="ic">&#128187;</span><span>Sitio actual</span></a>
      </nav>
      <main class="content" id="content">
${content}
        <div class="foot">
          <p><b>Versi&oacute;n &laquo;Windows 10&raquo;</b> (2015, lanzado el 29 de julio de 2015). Dise&ntilde;o PLANO con color de acento (#0078d7),
          sin el Aero Glass de 7; el men&uacute; Inicio h&iacute;brido une la lista de apps con los <b>live tiles</b> de Metro, con Cortana en la barra de
          tareas, Vista de tareas y Centro de actividades. La barra de tareas va a la IZQUIERDA (Windows 11 la centra). Tipograf&iacute;a Segoe UI.
          La ventana se puede <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
          <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
        </div>
      </main>
    </div>
  </div>
</div>

<div class="taskbar">
  <button class="startbtn" id="startbtn" aria-label="Inicio">${WINLOGO}</button>
  <div class="tb-search" id="tb-search">
    <span class="ic">&#128269;</span>
    <input type="text" id="cortana" placeholder="Escribe aqu&iacute; para buscar" autocomplete="off" aria-label="Escribe aqu&iacute; para buscar">
  </div>
  <button class="tb-taskview" id="tb-taskview" title="Vista de tareas" aria-label="Vista de tareas">
    <span class="tv-ic"><i></i><i></i></span>
  </button>
  <div class="tb-apps">
    <button class="taskwin active" id="taskwin"><span class="wicon">&#128193;</span><span class="tw-lb">${esc(winTitle)}</span></button>
  </div>
  <div class="tray">
    <button class="tray-clock" id="clock" aria-label="Fecha y hora"><b>12:00</b><i>01/01/2026</i></button>
    <button class="tray-ac" id="tray-ac" title="Centro de actividades" aria-label="Centro de actividades">&#128172;</button>
  </div>
</div>

<!-- Resultados de la búsqueda de Cortana (encima de la barra de tareas) -->
<div class="cortana-panel" id="cortana-panel" aria-hidden="true">
  <p class="cp-head">Resultados principales</p>
  <ul class="cp-res" id="cortana-res"></ul>
</div>

<!-- Vista de tareas -->
<div class="taskview" id="taskview" aria-hidden="true">
  <p class="tv-head">Vista de tareas &middot; secciones del portafolio</p>
  <div class="tv-grid">
${NAV.map(n => `    <button class="tv-card" data-go="${n.path}"><span class="ic">${n.icon}</span><b>${n.label}</b></button>`).join('\n')}
  </div>
</div>

${startMenu(p)}
${actionCenter(p)}
<div class="scrim" id="scrim"></div>
<div class="toast" id="toast" aria-live="polite"></div>
<script>window.__W10_SEARCH=${SEARCH};</script>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-10',
  title: 'Windows 10 (2015) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows 10 (2015)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows 10)`, body: chrome(p, 'trabajo', `${p.profile.name} — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows 10)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows 10)`, body: chrome(p, 'proyectos', `${p.profile.name} — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows 10)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Fondo del escritorio ──────────────────────────────────────────────────── */

const WALL = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="w10sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#062d4e"/><stop offset="0.5" stop-color="#0a4e86"/><stop offset="1" stop-color="#021a33"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#w10sky)"/>
  <g fill="none" stroke="#2aa0e6" stroke-opacity="0.22" stroke-width="2">
    <path d="M-50,420 L 500,250 L 1050,470 L 1680,270"/>
    <path d="M-50,560 L 480,420 L 1120,640 L 1680,430"/>
    <path d="M-50,700 L 520,560 L 1080,790 L 1680,590"/>
  </g>
  <g fill="#0f6fb8" opacity="0.5">
    <polygon points="500,250 1050,470 480,420"/>
    <polygon points="1050,470 1680,270 1120,640"/>
    <polygon points="480,420 1120,640 520,560"/>
  </g>
  <g fill="#0a4e86" opacity="0.45">
    <polygon points="1050,470 1120,640 480,420"/>
    <polygon points="520,560 1080,790 480,420"/>
  </g>
</svg>
</div>`;

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/windows-10/ — Windows 10 (2015) ───────────────────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   PLANO, con color de acento sólido (#0078d7): sin el Aero Glass de 7 (nada de
   cristal translúcido con desenfoque ni gradientes en los botones). Inicio y
   barra de tareas a la IZQUIERDA (Windows 11 los centra) y menú Inicio híbrido
   con live tiles coloridos de Metro. Segoe UI con fallback a system-ui/Tahoma. */
:root{
  --sans:"Segoe UI","Segoe WP",system-ui,Tahoma,sans-serif;
  --accent:#0078d7; --accent-dk:#005a9e; --accent-lt:#cfe8fb;
  --taskbar:#1f1f1f; --panel:#f2f2f2; --ink:#202020; --line:#d9d9d9;
  --t-blue:#0078d7; --t-teal:#008575; --t-orange:#ca5010; --t-purple:#6b69d6; --t-green:#498205;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#021a33}
body{font-family:var(--sans);font-size:13px;color:var(--ink);min-height:100vh;position:relative;padding-bottom:48px}
.wall{position:fixed;inset:0;z-index:-1;overflow:hidden}
.wall svg{position:absolute;inset:0;width:100%;height:100%;display:block}
a{color:var(--accent-dk)}

.desktop{display:flex;justify-content:center;padding:28px 14px 0}
.win{width:100%;max-width:960px;overflow:hidden;position:relative;background:#fff;
  border:1px solid rgba(0,0,0,.35);box-shadow:0 20px 56px rgba(0,8,24,.5);transition:max-width .18s}
.win.max{position:fixed;inset:6px 6px 48px;width:auto;max-width:none;margin:0;z-index:55}

/* barra de título PLANA y fina */
.titlebar{height:32px;display:flex;align-items:center;gap:8px;padding:0 0 0 8px;cursor:default;user-select:none;
  background:#fff;border-bottom:1px solid #eee}
.qat{display:flex;align-items:center;gap:6px;color:#555;font-size:12px}
.qat .qicon{font-size:14px}.qat .qdiv{font-size:10px;opacity:.6}
.wtitle{flex:1;color:#333;font-size:12px;font-weight:400;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbtns{display:flex;align-items:stretch;height:32px}
/* botones CUADRADOS grandes y planos (sin gradiente), cierre rojo al hover */
.wb{width:46px;height:32px;border:0;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
.wb:hover{background:#e5e5e5}
.wb.close:hover{background:#e81123}
.wb.close:hover .g-close::before,.wb.close:hover .g-close::after{background:#fff}
.g-min{width:10px;height:1px;background:#333;margin-top:6px}
.g-max{width:10px;height:10px;border:1px solid #333}
.g-close{width:11px;height:11px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:5px;top:-1px;width:1.5px;height:14px;background:#333}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

/* CINTA (ribbon) */
.ribbon{background:var(--panel);border-bottom:1px solid var(--line)}
.rb-tabs{display:flex;gap:1px;padding:0 6px;background:#fff;border-bottom:1px solid var(--line)}
.rb-tab{font-family:var(--sans);font-size:12px;background:none;border:0;cursor:default;padding:6px 14px 7px;color:#333;border-bottom:2px solid transparent}
.rb-tab:hover{background:#eef6fd}
.rb-tab.on{color:var(--accent-dk);border-bottom-color:var(--accent);font-weight:600}
.rb-body{min-height:76px;padding:6px 10px;display:flex;align-items:stretch}
.rb-panel{display:none;align-items:stretch;gap:8px;width:100%}
.rb-panel.on{display:flex}
.rb-grp{display:flex;align-items:flex-start;gap:4px;flex-wrap:wrap}
.rb-grp.label{position:relative;padding-bottom:16px}
.rb-lbl{position:absolute;bottom:0;left:0;right:0;text-align:center;font-size:10px;color:#888}
.rb-sep{width:1px;background:var(--line);margin:2px 6px}
.rb-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:58px;padding:5px 8px;
  background:none;border:1px solid transparent;border-radius:2px;cursor:pointer;color:#222;font-family:var(--sans);font-size:11px;
  text-align:center;text-decoration:none;line-height:1.2}
.rb-btn .ic{font-size:20px}
.rb-btn.big{min-width:62px}
.rb-btn:hover{background:#dcedfb;border-color:#bcdff7}
.rb-btn[aria-current="page"]{background:#cde6fa;border-color:#9ccbf0}

/* barra de direcciones + migas + búsqueda del explorador */
.addrbar{display:flex;align-items:center;gap:6px;padding:4px 8px;background:#fff;border-bottom:1px solid var(--line)}
.nav-ic{width:24px;height:24px;border:0;background:none;cursor:pointer;color:var(--accent);font-size:15px;border-radius:50%}
.nav-ic:hover{background:#eaf4fd}
.crumbs{flex:1;display:flex;align-items:center;gap:5px;min-width:0;border:1px solid var(--line);border-radius:2px;padding:4px 8px;overflow:hidden;white-space:nowrap}
.crumbs a{color:#333;text-decoration:none}.crumbs a:hover{color:var(--accent-dk)}
.crumbs .sep{color:#aaa;font-size:11px}
.crumbs .cur{color:#111}
.searchbox{display:flex;align-items:center;gap:6px;width:200px;border:1px solid var(--line);border-radius:2px;padding:4px 8px;color:#777}
.searchbox input{flex:1;min-width:0;border:0;outline:none;font:inherit;font-size:12px;color:#222;background:none}

/* cuerpo: sidebar + contenido */
.win-body{display:flex;min-height:420px}
.sidebar{flex:0 0 170px;background:#fbfbfb;border-right:1px solid var(--line);padding:8px 6px}
.sb-grp{font-size:11px;color:#888;padding:4px 8px 6px}
.sb-item{display:flex;align-items:center;gap:8px;padding:5px 8px;text-decoration:none;color:#222;border-radius:2px;font-size:12px}
.sb-item .ic{font-size:14px;width:18px;text-align:center}
.sb-item:hover{background:#eaf4fd}
.sb-item.on{background:#cde6fa}
.sb-sep{height:1px;background:var(--line);margin:6px 8px}

.content{flex:1;min-width:0;background:#fff;padding:18px 22px 24px}
.content h1{font-size:21px;color:#111;font-weight:600;margin-bottom:4px}
.content .role{color:#666;margin-bottom:8px}
.lead{color:#333;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:15px;color:var(--accent-dk);font-weight:600;margin:20px 0 10px;padding-bottom:4px;border-bottom:1px solid var(--line)}
.welcome{background:#f3f9ff;border-left:4px solid var(--accent);padding:14px 16px}
.welcome h1{color:#0b3d66}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.num{background:#f7f7f7;border:1px solid var(--line);text-align:center;padding:12px 8px}
.num b{display:block;font-size:22px;color:var(--accent);font-weight:600}
.num span{font-size:11px;color:#666;display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.card{display:block;background:#fff;border:1px solid var(--line);padding:12px 14px;text-decoration:none;color:inherit}
.card:hover{background:#f3f9ff;border-color:var(--accent)}
.card .ic{font-size:20px}
.card b{display:block;color:#0b3d66;margin:4px 0 2px}
.card .d{font-size:11px;color:#666}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #eee}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border:1px solid var(--line);background:#000}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:600;font-size:15px;color:#111}
.cmeta{color:#888;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a6a3a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:#f7f7f7;border:1px solid var(--line);padding:7px 11px}
.fact .k{font-size:10px;text-transform:uppercase;color:#888;letter-spacing:.05em}
.fact .v{font-weight:600;color:#1b1b1b}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:var(--accent)}
.list .r{font-weight:600;color:#111}.list .t{color:#666}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{background:#f7f7f7;border:1px solid var(--line);padding:12px}
.panel h4{color:var(--accent-dk);margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#1b1b1b}
.gk{color:#111;margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:#eef5fb;border:1px solid #cfe2f3;padding:1px 9px;font-size:12px;color:#14466e}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.hob .hh{background:#f7f7f7;border:1px solid var(--line);padding:11px}
.hob .hk{font-weight:600;color:#111;margin-bottom:3px}.hob .hv{color:#666;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#fff;font-size:13px;padding:9px 20px;background:var(--accent);border:1px solid var(--accent)}
.btn:hover{background:var(--accent-dk);border-color:var(--accent-dk)}
.loc{color:#888;margin-top:8px}
.foot{margin-top:20px;border-top:1px solid var(--line);padding-top:12px;color:#777;font-size:11px;line-height:1.6}

/* ── Barra de tareas inferior (oscura, elementos a la IZQUIERDA) ── */
.taskbar{position:fixed;left:0;right:0;bottom:0;height:42px;z-index:60;display:flex;align-items:center;gap:0;
  background:var(--taskbar);box-shadow:0 -1px 0 rgba(255,255,255,.06)}
.startbtn{width:46px;height:42px;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;background:transparent;color:#fff}
.startbtn:hover{background:rgba(255,255,255,.14)}
.startbtn.on{background:var(--accent)}
.winlogo{color:#fff}
.tb-search{display:flex;align-items:center;gap:8px;height:42px;padding:0 12px;width:300px;max-width:34vw;background:#fff;color:#555}
.tb-search .ic{font-size:14px}
.tb-search input{flex:1;min-width:0;border:0;outline:none;font:inherit;font-size:12px;color:#222;background:none}
.tb-taskview{width:46px;height:42px;border:0;cursor:pointer;background:transparent;display:flex;align-items:center;justify-content:center}
.tb-taskview:hover{background:rgba(255,255,255,.14)}
.tv-ic{position:relative;width:18px;height:15px}
.tv-ic i{position:absolute;display:block;border:1.5px solid #e6e6e6;background:#2b2b2b}
.tv-ic i:nth-child(1){left:0;top:3px;width:11px;height:9px}
.tv-ic i:nth-child(2){left:6px;top:0;width:11px;height:9px}
.tb-apps{display:flex;align-items:center;gap:2px;flex:1;padding:0 6px;overflow:hidden}
.taskwin{display:flex;align-items:center;gap:7px;color:#eaeaea;font-size:12px;height:38px;padding:0 12px;cursor:pointer;max-width:220px;
  overflow:hidden;white-space:nowrap;background:rgba(255,255,255,.06);border:0;border-bottom:2px solid transparent}
.taskwin .wicon{font-size:14px}
.taskwin .tw-lb{overflow:hidden;text-overflow:ellipsis}
.taskwin.active{background:rgba(255,255,255,.14);border-bottom-color:var(--accent)}
.taskwin:hover{background:rgba(255,255,255,.2)}
.tray{display:flex;align-items:stretch;height:42px;margin-left:auto}
.tray-clock{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;line-height:1.2;color:#eaeaea;
  background:none;border:0;cursor:pointer;font-family:var(--sans);padding:0 12px;text-align:right}
.tray-clock:hover{background:rgba(255,255,255,.14)}
.tray-clock b{font-size:12px;font-weight:400}.tray-clock i{font-size:11px;font-style:normal}
.tray-ac{width:40px;border:0;background:none;cursor:pointer;color:#eaeaea;font-size:15px}
.tray-ac:hover{background:rgba(255,255,255,.14)}

/* ── Menú Inicio híbrido (lista de apps + live tiles) ── */
.startmenu{position:fixed;left:0;bottom:42px;z-index:70;display:none;
  background:rgba(28,28,28,.98);box-shadow:0 0 30px rgba(0,0,0,.6);border-top:2px solid var(--accent)}
.startmenu.on{display:flex}
.sm-left{width:230px;display:flex;flex-direction:column;background:rgba(18,18,18,.6);padding:8px 0}
.sm-user{display:flex;align-items:center;gap:10px;padding:8px 14px 12px;color:#fff}
.sm-user .av{width:30px;height:30px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:16px}
.sm-user .un{font-size:13px;font-weight:600}
.sm-apps{flex:1;overflow-y:auto;padding:0 6px}
.sm-apps a{display:flex;align-items:center;gap:12px;padding:8px 10px;text-decoration:none;color:#eaeaea;font-size:13px}
.sm-apps a:hover{background:rgba(255,255,255,.12)}
.sm-apps .ic{font-size:16px;width:20px;text-align:center}
.sm-sep{height:1px;background:rgba(255,255,255,.12);margin:6px 10px}
.sm-foot{border-top:1px solid rgba(255,255,255,.1);padding:6px}
.sm-ib{display:flex;align-items:center;gap:12px;padding:8px 10px;text-decoration:none;color:#eaeaea;font-size:13px}
.sm-ib:hover{background:rgba(255,255,255,.12)}
.sm-ib .ic{font-size:16px;width:20px;text-align:center}
.sm-right{width:320px;padding:14px 16px;background:rgba(40,40,40,.4)}
.sm-grp{color:#cfcfcf;font-size:12px;margin-bottom:10px}
.tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;grid-auto-rows:92px}
.tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;padding:10px;text-align:left;
  border:0;cursor:pointer;color:#fff;font-family:var(--sans);overflow:hidden}
.tile .ic{position:absolute;top:8px;left:10px;font-size:22px;opacity:.95}
.tile b{font-size:13px;font-weight:600}
.tile.wide{grid-column:span 2}
.tile.sq{grid-column:span 1}
.t-blue{background:var(--t-blue)}.t-teal{background:var(--t-teal)}.t-orange{background:var(--t-orange)}
.t-purple{background:var(--t-purple)}.t-green{background:var(--t-green)}
.tile:hover{outline:2px solid rgba(255,255,255,.7);outline-offset:-2px}
.livetile{background:var(--t-green);perspective:600px;cursor:default}
.livetile .lt-faces{position:absolute;inset:0;transform-style:preserve-3d;animation:ltflip 7s infinite}
.livetile .lt-face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;padding:10px;backface-visibility:hidden}
.livetile .lt-face.back{transform:rotateX(180deg)}
.livetile .lt-face .big{font-weight:300;font-size:30px;line-height:1}
.livetile .lt-face span{font-size:11px;color:rgba(255,255,255,.85)}
@keyframes ltflip{0%,42%{transform:rotateX(0)}50%,92%{transform:rotateX(180deg)}100%{transform:rotateX(360deg)}}

/* ── Centro de actividades (Action Center) ── */
.actioncenter{position:fixed;top:0;right:0;bottom:42px;width:360px;max-width:92vw;z-index:72;background:rgba(28,28,28,.98);
  color:#eaeaea;transform:translateX(100%);transition:transform .18s ease;display:flex;flex-direction:column}
.actioncenter.on{transform:translateX(0)}
.ac-head{padding:14px 16px 8px;font-size:15px}
.ac-notes{flex:1;overflow-y:auto;padding:4px 12px}
.ac-app{font-size:11px;color:#9a9a9a;margin:6px 4px}
.ac-note{display:block;background:rgba(255,255,255,.06);padding:10px 12px;margin-bottom:8px;text-decoration:none;color:#eaeaea;border-left:3px solid var(--accent)}
.ac-note b{display:block;font-size:13px;margin-bottom:2px}
.ac-note span{font-size:12px;color:#bdbdbd}
.ac-note:hover{background:rgba(255,255,255,.12)}
.ac-quick{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;padding:10px;background:rgba(0,0,0,.25)}
.ac-quick .qa{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;text-decoration:none;color:#eaeaea;font-size:11px}
.ac-quick .qa .ic{font-size:18px}
.ac-quick .qa:hover{background:rgba(255,255,255,.12)}

/* ── Cortana / resultados de búsqueda de la barra de tareas ── */
.cortana-panel{position:fixed;left:0;bottom:42px;width:346px;max-width:92vw;z-index:71;display:none;
  background:rgba(28,28,28,.98);box-shadow:0 0 24px rgba(0,0,0,.55);border-top:2px solid var(--accent);padding:10px 0}
.cortana-panel.on{display:block}
.cp-head{color:#9a9a9a;font-size:11px;padding:4px 16px 8px}
.cp-res{list-style:none;max-height:300px;overflow-y:auto}
.cp-res li{padding:9px 16px;cursor:pointer;color:#eaeaea;display:flex;align-items:center;gap:10px}
.cp-res li .ic{font-size:16px;width:20px;text-align:center}
.cp-res li:hover{background:var(--accent)}
.cp-res .rt{font-size:13px}.cp-res .rg{font-size:11px;color:#aaa;display:block}
.cp-res li:hover .rg{color:#e6f1fb}

/* ── Vista de tareas ── */
.taskview{position:fixed;inset:0 0 42px 0;z-index:68;display:none;flex-direction:column;align-items:center;justify-content:center;gap:22px;
  background:rgba(20,30,45,.9);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);padding:24px}
.taskview.on{display:flex}
.tv-head{color:#dce7f2;font-size:14px}
.tv-grid{display:grid;grid-template-columns:repeat(5,minmax(120px,1fr));gap:16px;max-width:760px;width:100%}
.tv-card{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;aspect-ratio:4/3;
  background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);cursor:pointer;color:#fff;font-family:var(--sans)}
.tv-card .ic{font-size:30px}.tv-card b{font-size:13px}
.tv-card:hover{background:var(--accent);border-color:var(--accent)}

.scrim{position:fixed;inset:0;z-index:66;background:transparent;display:none}
.scrim.on{display:block}

.toast{position:fixed;bottom:56px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:#1f1f1f;color:#fff;
  font-size:12px;padding:8px 16px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;border:1px solid #444}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:820px){
  .sidebar{display:none}
  .searchbox{width:150px}
  .tv-grid{grid-template-columns:repeat(3,1fr)}
}
@media (max-width:720px){
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .startmenu{flex-direction:column;width:94vw}
  .sm-left,.sm-right{width:100%}
  .tb-search{width:160px}
  .rb-grp.label{display:none}
  .tv-grid{grid-template-columns:repeat(2,1fr)}
}
@media (prefers-reduced-motion:reduce){
  *{transition:none!important}
  .livetile .lt-faces{animation:none}
  .livetile .lt-face.back{display:none}
}
</style>

`;

/* ── Script ────────────────────────────────────────────────────────────────── */

const SCRIPT = `<script>
(function(){
  function two(n){return(n<10?'0':'')+n;}
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=((h+11)%12)+1,ap=h<12?'a.\\u00A0m.':'p.\\u00A0m.';
    var el=document.getElementById('clock'); if(el){ var b=el.querySelector('b'),i=el.querySelector('i');
      if(b)b.textContent=hh+':'+two(m)+' '+ap;
      if(i)i.textContent=two(d.getDate())+'/'+two(d.getMonth()+1)+'/'+d.getFullYear(); }
  }
  tick(); setInterval(tick,20000);

  var win=document.getElementById('win');
  var sm=document.getElementById('startmenu');
  var sb=document.getElementById('startbtn');
  var ac=document.getElementById('actioncenter');
  var cortana=document.getElementById('cortana-panel');
  var taskview=document.getElementById('taskview');
  var scrim=document.getElementById('scrim');

  function closeAll(){
    [sm,ac,cortana,taskview].forEach(function(e){ if(e) e.classList.remove('on'); });
    if(sb) sb.classList.remove('on');
    if(scrim) scrim.classList.remove('on');
  }
  function openScrim(){ if(scrim) scrim.classList.add('on'); }

  // Menú Inicio
  function toggleStart(e){ e.stopPropagation(); var on=sm.classList.contains('on'); closeAll(); if(!on){ sm.classList.add('on'); sb.classList.add('on'); openScrim(); } }
  if(sb) sb.addEventListener('click', toggleStart);
  if(sm) sm.addEventListener('click', function(e){ e.stopPropagation(); });

  // Centro de actividades
  var trayAc=document.getElementById('tray-ac');
  if(trayAc) trayAc.addEventListener('click', function(e){ e.stopPropagation(); var on=ac.classList.contains('on'); closeAll(); if(!on){ ac.classList.add('on'); openScrim(); } });
  if(ac) ac.addEventListener('click', function(e){ e.stopPropagation(); });

  // Vista de tareas
  var tvBtn=document.getElementById('tb-taskview');
  if(tvBtn) tvBtn.addEventListener('click', function(e){ e.stopPropagation(); var on=taskview.classList.contains('on'); closeAll(); if(!on){ taskview.classList.add('on'); openScrim(); } });
  if(taskview) taskview.addEventListener('click', function(e){ if(e.target===taskview){ closeAll(); } });

  if(scrim) scrim.addEventListener('click', closeAll);
  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeAll(); });

  // Navegación por data-go (tiles del menú Inicio y tarjetas de Vista de tareas)
  var BASE='${BASE}';
  [].slice.call(document.querySelectorAll('[data-go]')).forEach(function(el){
    el.addEventListener('click', function(e){ e.stopPropagation(); var p=el.getAttribute('data-go'); window.location.href = p ? BASE+p+'/' : BASE; });
  });

  // Búsqueda (Cortana + explorador): campo real que filtra y navega
  var SEARCH=(window.__W10_SEARCH||[]);
  function norm(s){ return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''); }
  function renderRes(q){
    var ul=document.getElementById('cortana-res'); if(!ul) return; ul.innerHTML='';
    var qn=norm(q);
    SEARCH.filter(function(it){ return !qn || norm(it.t+' '+it.g).indexOf(qn)>=0; }).forEach(function(it){
      var li=document.createElement('li');
      li.innerHTML='<span class="ic">'+it.ic+'</span><span><span class="rt">'+it.t.replace(/</g,'&lt;')+'</span><span class="rg">'+it.g.replace(/</g,'&lt;')+'</span></span>';
      li.addEventListener('click', function(){ window.location.href = it.go ? BASE+it.go+'/' : BASE; });
      ul.appendChild(li);
    });
  }
  var cort=document.getElementById('cortana');
  if(cort){
    cort.addEventListener('focus', function(e){ e.stopPropagation(); var on=cortana.classList.contains('on'); closeAll(); if(!on){ cortana.classList.add('on'); openScrim(); } renderRes(cort.value); });
    cort.addEventListener('input', function(){ if(!cortana.classList.contains('on')){ closeAll(); cortana.classList.add('on'); openScrim(); } renderRes(cort.value); });
    cort.addEventListener('click', function(e){ e.stopPropagation(); });
  }
  var tbs=document.getElementById('tb-search');
  if(tbs) tbs.addEventListener('click', function(e){ e.stopPropagation(); if(cort) cort.focus(); });
  if(cortana) cortana.addEventListener('click', function(e){ e.stopPropagation(); });

  // Búsqueda del explorador (barra de direcciones): reusa la misma lista
  var exs=document.getElementById('explorer-search');
  if(exs){
    exs.addEventListener('input', function(){
      var qn=norm(exs.value);
      var hit=SEARCH.filter(function(it){ return !qn || norm(it.t+' '+it.g).indexOf(qn)>=0; })[0];
      if(qn && hit){ /* mostramos el primer resultado al pulsar Enter */ }
    });
    exs.addEventListener('keydown', function(e){
      if(e.key==='Enter'){ var qn=norm(exs.value); var hit=SEARCH.filter(function(it){ return !qn || norm(it.t+' '+it.g).indexOf(qn)>=0; })[0];
        if(hit){ window.location.href = hit.go ? BASE+hit.go+'/' : BASE; } }
    });
  }

  // Ventana: minimizar / maximizar / cerrar
  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max'), tw=document.getElementById('taskwin');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  function minimize(){ win.style.display = (win.style.display==='none') ? '' : 'none'; }
  if(mi) mi.addEventListener('click', minimize);
  if(tw) tw.addEventListener('click', minimize);
  if(mx) mx.addEventListener('click', function(){ var on=win.classList.toggle('max'); if(on){ win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin=''; } });

  // Arrastrar la ventana por la barra de título
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.wb'))return;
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

  // Pestañas de la cinta (ribbon)
  var tabs=[].slice.call(document.querySelectorAll('.rb-tab'));
  var panels=[].slice.call(document.querySelectorAll('.rb-panel'));
  tabs.forEach(function(t){ t.addEventListener('click', function(){
    var id=t.getAttribute('data-tab');
    tabs.forEach(function(x){ x.classList.toggle('on', x===t); });
    panels.forEach(function(x){ x.classList.toggle('on', x.getAttribute('data-panel')===id); });
  }); });

  // Botones de atrás/arriba
  var back=document.getElementById('nav-back'), up=document.getElementById('nav-up');
  if(back) back.addEventListener('click', function(){ history.back(); });
  if(up) up.addEventListener('click', function(){ window.location.href=BASE; });

  // Acciones de la cinta
  function toast(msg){ var t=document.getElementById('toast'); if(!t) return; t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }
  [].slice.call(document.querySelectorAll('[data-action]')).forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault();
      var a=b.getAttribute('data-action');
      if(a==='close'){ window.location.href='/versions/'; }
      else if(a==='selectall'){ var r=document.createRange(); r.selectNodeContents(document.getElementById('content'));
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });
})();
</script>`;
