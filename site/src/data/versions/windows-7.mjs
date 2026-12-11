// @ts-check
/**
 * Renderizador de la versión «Windows 7» (Aero, 2009) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como el escritorio de Windows 7 con Aero Glass: fondo con la
 * aurora azul, ventana de VIDRIO (barra de título translúcida con desenfoque,
 * botones grandes min/max/close con el cierre rojo), barra de tareas inferior
 * translúcida con el ORBE de Inicio (globo de Windows en círculo), botones de
 * app grandes y bandeja con reloj y fecha, y un menú Inicio de dos columnas con
 * caja de búsqueda. Ventana arrastrable. Varias páginas con URL propia.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Windows 7» / «Windows Aero» (Wikipedia): Windows 7 se lanzó el 22
 * de octubre de 2009; Aero añadió cristal translúcido con desenfoque, bordes de
 * ventana de vidrio y el orbe de Inicio redondo. Tipografía del sistema: Segoe
 * UI (no libre → fallback a system-ui/Frutiger/Tahoma).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-7/';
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
          <a class="btn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome Aero ───────────────────────────────────────────────────────────── */

const ORB = `<svg class="orb-flag" viewBox="0 0 16 16" width="19" height="19" aria-hidden="true"><g transform="skewX(-7)"><path d="M1.5 2.2h5.6v5.1H1.5z" fill="#f7513a"/><path d="M8 2.2h6.1v5.1H8z" fill="#7cc13a"/><path d="M1.5 8.1h5.6v5.1H1.5z" fill="#15a6e2"/><path d="M8 8.1h6.1v5.1H8z" fill="#ffc723"/></g></svg>`;

function startMenu(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const left = NAV.map(n => `        <a href="${url(n.path)}"><span class="ic">${n.icon}</span><span>${n.label}</span></a>`).join('\n');
  return `<div class="startmenu" id="startmenu" aria-hidden="true">
    <div class="sm-cols">
      <div class="sm-left">
${left}
        <div class="sm-sep"></div>
        <a href="/versions/"><span class="ic">&#127760;</span><span>Todas las versiones</span></a>
        <a href="/"><span class="ic">&#128187;</span><span>Sitio actual</span></a>
      </div>
      <div class="sm-right">
        <a href="${url('trabajo')}"><b>Trabajo</b></a>
        <a href="${url('proyectos')}"><b>Proyectos</b></a>
        <a href="${url('sobre')}"><b>Sobre m&iacute;</b></a>
        <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <div class="sm-sep"></div>
        <a href="${url('sobre')}">Panel de control</a>
      </div>
    </div>
    <div class="sm-foot">
      <div class="sm-search"><span class="ic">&#128269;</span>Buscar programas y archivos</div>
      <a class="sm-off" href="/">Apagar</a>
    </div>
  </div>`;
}

/** Barra de menús de la ventana (FUNCIONAL). */
function menubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const ver = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `    <div class="menubar" id="menubar">
      <div class="menu" data-menu><button class="mt">Archivo</button><div class="drop"><a href="${url('')}">Inicio</a><a href="/">Abrir sitio actual</a><div class="sep"></div><button data-action="close">Cerrar</button></div></div>
      <div class="menu" data-menu><button class="mt">Edici&oacute;n</button><div class="drop"><button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button></div></div>
      <div class="menu" data-menu><button class="mt">Ver</button><div class="drop">${ver}</div></div>
      <div class="menu" data-menu><button class="mt">Ayuda</button><div class="drop"><a href="${url('sobre')}">Acerca de esta versi&oacute;n</a><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a></div></div>
    </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE + WALL +
`<div class="desktop">
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <span class="wtitle"><span class="wicon">&#128193;</span>${esc(winTitle)}</span>
      <span class="wbtns">
        <button class="wb" id="wb-min" title="Minimizar" aria-label="Minimizar"><span class="g-min"></span></button>
        <button class="wb" id="wb-max" title="Maximizar" aria-label="Maximizar"><span class="g-max"></span></button>
        <button class="wb close" id="wb-close" title="Cerrar" aria-label="Cerrar"><span class="g-close"></span></button>
      </span>
    </div>
${menubar(active, p)}
    <div class="toolbar"><span class="tb-path">Portafolio &rsaquo; ${esc(winTitle)}</span></div>
    <main class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;Windows 7&raquo;</b> (Aero, 2009). Aero Glass trajo el cristal transl&uacute;cido con desenfoque, los bordes
        de ventana de vidrio y el <b>orbe</b> de Inicio redondo; Windows 7 sali&oacute; el 22 de octubre de 2009. Tipograf&iacute;a Segoe UI.
        La ventana se puede <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
  </div>
</div>

<div class="taskbar">
  <button class="orb" id="startbtn" aria-label="Inicio">${ORB}</button>
  <div class="tasks"><button class="taskwin active" id="taskwin"><span class="wicon">&#128193;</span><span class="tw-lb">${esc(winTitle)}</span></button></div>
  <div class="tray"><span class="clock" id="clock"><b>12:00</b><i>01/01/2026</i></span></div>
</div>

${startMenu(p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-7',
  title: 'Windows 7 (Aero, 2009) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows 7 (Aero, 2009)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows 7)`, body: chrome(p, 'trabajo', `${p.profile.name} — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows 7)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows 7)`, body: chrome(p, 'proyectos', `${p.profile.name} — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows 7)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const WALL = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="w7sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#071a33"/><stop offset="0.5" stop-color="#0a4a86"/><stop offset="1" stop-color="#0a2f5c"/>
    </linearGradient>
    <radialGradient id="w7glow" cx="0.5" cy="0.92" r="0.75">
      <stop offset="0" stop-color="#2aa6ff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#1573cc" stop-opacity="0.35"/><stop offset="1" stop-color="#1573cc" stop-opacity="0"/>
    </radialGradient>
    <filter id="w7soft"><feGaussianBlur stdDeviation="24"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#w7sky)"/>
  <ellipse cx="800" cy="980" rx="900" ry="360" fill="url(#w7glow)"/>
  <g fill="none" stroke="#7fd0ff" stroke-opacity="0.5" filter="url(#w7soft)">
    <path d="M-50,760 C 420,560 980,900 1680,620" stroke-width="40"/>
    <path d="M-50,840 C 500,700 1050,980 1680,740" stroke-width="26" stroke-opacity="0.35"/>
  </g>
  <g fill="#bfe6ff" opacity="0.8">
    <circle cx="300" cy="300" r="2"/><circle cx="520" cy="200" r="1.6"/><circle cx="1180" cy="260" r="2"/><circle cx="1360" cy="180" r="1.5"/><circle cx="900" cy="150" r="1.6"/>
  </g>
</svg>
</div>`;

const STYLE = `<style>
/* ── /versions/windows-7/ — Windows 7 (Aero, 2009) ───────────────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Segoe UI no es libre: primera opción con fallback a system-ui/Tahoma. El
   cristal usa backdrop-filter donde el navegador lo soporta, con color de
   respaldo si no. */
:root{
  --sans:"Segoe UI","Frutiger",system-ui,Tahoma,sans-serif;
  --glass:rgba(235,245,255,.55); --glass2:rgba(210,232,250,.42);
  --ink:#0b2a4a; --line:rgba(120,160,200,.5); --accent:#2b88d8;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#0a2f5c}
body{font-family:var(--sans);font-size:13px;color:#102030;min-height:100vh;position:relative;padding-bottom:46px}
.wall{position:fixed;inset:0;z-index:-1;overflow:hidden}
.wall svg{position:absolute;inset:0;width:100%;height:100%;display:block}

.desktop{display:flex;justify-content:center;padding:30px 14px 0}
.win{width:100%;max-width:920px;border-radius:8px 8px 6px 6px;overflow:hidden;position:relative;
  background:rgba(244,249,255,.96);border:1px solid rgba(255,255,255,.6);
  box-shadow:0 0 0 1px rgba(40,90,150,.5),0 22px 60px rgba(0,10,30,.55);transition:max-width .2s}
.win.max{position:fixed;inset:6px 6px 46px;width:auto;max-width:none;margin:0;border-radius:0;z-index:55}
/* barra de título de vidrio */
.titlebar{height:34px;display:flex;align-items:center;justify-content:space-between;padding:0 2px 0 10px;cursor:default;user-select:none;
  background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(205,230,252,.55));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  border-bottom:1px solid rgba(150,190,230,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.9)}
.wtitle{color:#153d66;font-weight:600;font-size:13px;display:flex;align-items:center;gap:7px;text-shadow:0 1px 0 rgba(255,255,255,.8)}
.wicon{font-size:15px}
.wbtns{display:flex;gap:2px;align-items:center}
.wb{width:30px;height:22px;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(rgba(255,255,255,.7),rgba(200,225,250,.5));border:1px solid rgba(150,190,230,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.9)}
.wb:hover{background:linear-gradient(rgba(255,255,255,.95),rgba(190,225,255,.8))}
.wb.close{width:44px;background:linear-gradient(#f6a39a,#e06153);border-color:#c9483b}
.wb.close:hover{background:linear-gradient(#ff8c7e,#e23d2c)}
.g-min{width:9px;height:2px;background:#0b3d66;margin-top:7px}
.g-max{width:10px;height:9px;border:1.5px solid #0b3d66;border-radius:1px}
.g-close{width:11px;height:11px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:5px;top:0;width:2px;height:12px;background:#fff;border-radius:1px}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

.menubar{display:flex;align-items:stretch;background:rgba(244,249,255,.9);border-bottom:1px solid var(--line);padding:1px 6px}
.menu{position:relative}
.menu .mt{font-family:var(--sans);font-size:12px;background:none;border:1px solid transparent;border-radius:3px;cursor:default;padding:3px 9px;color:#1b3b5a}
.menu.open .mt,.menu .mt:hover{background:rgba(120,180,235,.35);border-color:rgba(120,170,220,.6)}
.menu .drop{position:absolute;top:100%;left:0;min-width:200px;display:none;z-index:200;padding:3px;border-radius:5px;
  background:rgba(250,253,255,.97);border:1px solid rgba(150,190,230,.8);box-shadow:0 10px 26px rgba(0,20,50,.3)}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;font-family:var(--sans);font-size:12px;padding:5px 14px;border:0;border-radius:4px;background:none;color:#143a5e;text-decoration:none;cursor:default;white-space:nowrap}
.menu .drop a.on::before{content:"\\2713\\00A0";margin-left:-14px;color:var(--accent)}
.menu .drop a:hover,.menu .drop button:hover{background:linear-gradient(#eaf4ff,#d6ebff);color:#0b3d66}
.menu .drop .sep{height:1px;background:var(--line);margin:3px 6px}

.toolbar{padding:5px 12px;background:rgba(238,246,255,.82);border-bottom:1px solid var(--line)}
.tb-path{font-size:12px;color:#3a6a95}

.content{background:#fff;padding:18px 22px 24px;min-height:400px}
.content h1{font-size:21px;color:#13486f;font-weight:600;margin-bottom:4px}
.content .role{color:#5a7085;margin-bottom:8px}
.lead{color:#243a4e;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:15px;color:#13486f;font-weight:600;margin:20px 0 10px;padding-bottom:4px;border-bottom:1px solid #cfe2f3}
.welcome{background:linear-gradient(#f3f9ff,#e7f2fd);border:1px solid #cfe2f3;border-radius:7px;padding:14px 16px}
.welcome h1{color:#13486f}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.num{background:linear-gradient(#f6fbff,#eaf4fd);border:1px solid #d3e5f5;border-radius:6px;text-align:center;padding:12px 8px}
.num b{display:block;font-size:22px;color:#1c7fd6;font-weight:600}
.num span{font-size:11px;color:#5a7085;display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.card{display:block;background:#fff;border:1px solid #d3e5f5;border-radius:6px;padding:12px 14px;text-decoration:none;color:inherit}
.card:hover{background:linear-gradient(#f3f9ff,#e7f2fd);border-color:#a9cdee}
.card .ic{font-size:20px}
.card b{display:block;color:#13486f;margin:4px 0 2px}
.card .d{font-size:11px;color:#5a7085}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #eaf1f7}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border:1px solid #c7d8e8;border-radius:4px;box-shadow:0 1px 4px rgba(0,30,60,.18);background:#000}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:600;font-size:15px;color:#13486f}
.cmeta{color:#7389a0;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a6a3a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:linear-gradient(#f6fbff,#eaf4fd);border:1px solid #d3e5f5;border-radius:6px;padding:7px 11px}
.fact .k{font-size:10px;text-transform:uppercase;color:#8097ac;letter-spacing:.05em}
.fact .v{font-weight:600;color:#13324e}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:#2b88d8}
.list .r{font-weight:600;color:#13486f}.list .t{color:#5a7085}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{background:linear-gradient(#f6fbff,#eaf4fd);border:1px solid #d3e5f5;border-radius:6px;padding:12px}
.panel h4{color:#13486f;margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#13324e}
.gk{color:#13486f;margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:linear-gradient(#fbfdff,#e9f3fd);border:1px solid #cfe0f0;border-radius:4px;padding:1px 9px;font-size:12px;color:#13324e}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.hob .hh{background:linear-gradient(#f6fbff,#eaf4fd);border:1px solid #d3e5f5;border-radius:6px;padding:11px}
.hob .hk{font-weight:600;color:#13486f;margin-bottom:3px}.hob .hv{color:#5a7085;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#0b3d66;font-size:13px;padding:7px 18px;border:1px solid #9cc4e8;border-radius:5px;
  background:linear-gradient(#fdfefe,#dcecfb 46%,#cfe4f8);box-shadow:inset 0 1px 0 #fff}
.btn:hover{background:linear-gradient(#ffffff,#e6f2ff 46%,#c2ddf7);border-color:#2b88d8}
.loc{color:#7389a0;margin-top:8px}
a{color:#1763a8}
.foot{margin-top:20px;border-top:1px solid #e3edf5;padding-top:12px;color:#5a7085;font-size:11px;line-height:1.6}

/* barra de tareas de vidrio */
.taskbar{position:fixed;left:0;right:0;bottom:0;height:40px;z-index:60;display:flex;align-items:center;gap:6px;padding:0 6px 0 0;
  background:linear-gradient(180deg,rgba(28,60,100,.72),rgba(10,30,60,.82));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  border-top:1px solid rgba(150,195,240,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
.orb{width:52px;height:40px;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;background:transparent;position:relative}
.orb::before{content:"";position:absolute;width:38px;height:38px;border-radius:50%;
  background:radial-gradient(circle at 50% 35%,#cdeeff,#2f94e6 55%,#0a4f9e);box-shadow:0 0 10px rgba(80,180,255,.6),inset 0 1px 2px rgba(255,255,255,.8)}
.orb.on::before{background:radial-gradient(circle at 50% 35%,#e6f7ff,#45a6f0 55%,#0b5cb0)}
.orb-flag{position:relative;z-index:2}
.tasks{display:flex;align-items:center;gap:5px;flex:1;padding:0 4px}
.taskwin{display:flex;align-items:center;gap:7px;color:#eaf4ff;font-size:12px;height:32px;padding:0 12px;cursor:pointer;max-width:240px;
  overflow:hidden;white-space:nowrap;border-radius:5px;background:linear-gradient(rgba(255,255,255,.22),rgba(255,255,255,.06));
  border:1px solid rgba(160,200,240,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
.taskwin .tw-lb{overflow:hidden;text-overflow:ellipsis}
.taskwin.active{background:linear-gradient(rgba(170,215,255,.5),rgba(110,170,230,.35));border-color:rgba(190,225,255,.7)}
.tray{display:flex;align-items:center;height:40px;padding:0 14px;border-left:1px solid rgba(160,200,240,.35)}
.clock{display:flex;flex-direction:column;align-items:center;line-height:1.15;color:#eaf4ff;text-shadow:0 1px 1px rgba(0,0,0,.4)}
.clock b{font-size:12px;font-weight:600}.clock i{font-size:10px;font-style:normal;opacity:.85}

/* menú inicio */
.startmenu{position:fixed;left:6px;bottom:40px;z-index:70;width:420px;display:none;border-radius:6px;overflow:hidden;
  background:linear-gradient(180deg,rgba(18,48,88,.92),rgba(10,32,62,.95));backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  border:1px solid rgba(150,195,240,.5);box-shadow:0 16px 50px rgba(0,10,30,.6)}
.startmenu.on{display:block}
.sm-cols{display:flex;gap:1px}
.sm-left{flex:1;background:rgba(250,253,255,.97);padding:7px;min-height:260px}
.sm-right{width:150px;padding:10px 8px;background:rgba(220,236,252,.14)}
.sm-left a{display:flex;align-items:center;gap:10px;padding:7px 9px;text-decoration:none;color:#15324e;font-size:13px;border-radius:4px}
.sm-left a:hover{background:linear-gradient(#eaf4ff,#d3e9ff)}
.sm-left .ic{font-size:18px;width:22px;text-align:center}
.sm-right a{display:block;padding:5px 7px;text-decoration:none;color:#eaf4ff;font-size:12px;border-radius:4px}
.sm-right a:hover{background:rgba(255,255,255,.14)}
.sm-sep{height:1px;background:rgba(140,180,220,.4);margin:5px 4px}
.sm-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:rgba(10,30,60,.5)}
.sm-search{flex:1;display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.92);border-radius:4px;padding:5px 9px;font-size:11px;color:#6a7f94}
.sm-off{color:#eaf4ff;text-decoration:none;font-size:12px;padding:6px 14px;border-radius:4px;background:rgba(255,255,255,.14);border:1px solid rgba(160,200,240,.35)}
.sm-off:hover{background:rgba(255,255,255,.24)}

.toast{position:fixed;bottom:54px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:rgba(10,30,55,.9);color:#fff;
  font-size:12px;padding:7px 15px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;backdrop-filter:blur(6px)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:720px){
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .startmenu{width:94vw}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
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
  var sm=document.getElementById('startmenu');
  var sb=document.getElementById('startbtn');

  function toggleStart(e){ e.stopPropagation(); var open=sm.classList.toggle('on'); sb.classList.toggle('on',open); }
  if(sb) sb.addEventListener('click', toggleStart);
  document.addEventListener('click', function(){ sm.classList.remove('on'); sb.classList.remove('on'); });
  if(sm) sm.addEventListener('click', function(e){ e.stopPropagation(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ sm.classList.remove('on'); sb.classList.remove('on'); } });

  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max'), tw=document.getElementById('taskwin');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  function minimize(){ win.style.display = (win.style.display==='none') ? '' : 'none'; }
  if(mi) mi.addEventListener('click', minimize);
  if(tw) tw.addEventListener('click', minimize);
  if(mx) mx.addEventListener('click', function(){ var mxd=win.classList.toggle('max'); if(mxd){win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin='';} });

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

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }
  var menus=[].slice.call(document.querySelectorAll('.menu[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var t=m.querySelector('.mt');
    t.addEventListener('click', function(e){ e.stopPropagation(); var was=m.classList.contains('open'); closeMenus(); if(!was) m.classList.add('open'); });
    t.addEventListener('mouseenter', function(){ if(menus.some(function(x){ return x.classList.contains('open'); })){ closeMenus(); m.classList.add('open'); } });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenus(); });
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault(); closeMenus();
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
