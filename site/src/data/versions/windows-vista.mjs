// @ts-check
/**
 * Renderizador de la versión «Windows Vista» (2007) — MULTIPÁGINA, FUNCIONAL y
 * con GUIÑO a su mala fama: «que se bugue».
 *
 * Vista estrenó Aero Glass (cristal translúcido oscuro, la aurora de fondo) pero
 * se recuerda por lo PESADO y por el UAC («Windows necesita tu permiso para
 * continuar») que salía por todo. Aquí el escritorio es Aero de verdad Y, como
 * chiste cariñoso, simula sus bugs: un diálogo UAC que atenúa la pantalla, la
 * barra de título que pone «(No responde)» con la clepsidra girando, y avisos de
 * «procesando…». TODOS los bugs son COSMÉTICOS, breves y se resuelven solos:
 * nunca bloquean la navegación real ni la accesibilidad (y `prefers-reduced-
 * motion` los calma).
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Windows Vista» (Wikipedia): al público el 30 de enero de 2007;
 * introdujo Aero y el Control de cuentas de usuario (UAC); criticado por el
 * rendimiento y por los avisos de UAC. Tipografía Segoe UI (no libre → fallback).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-vista/';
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

/* ── Chrome Aero (Vista) ───────────────────────────────────────────────────── */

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
      <div class="sm-search"><span class="ic">&#128269;</span>Iniciar b&uacute;squeda</div>
      <a class="sm-off" href="/">Apagar</a>
    </div>
  </div>`;
}

function menubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const ver = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `    <div class="menubar" id="menubar">
      <div class="menu" data-menu><button class="mt">Archivo</button><div class="drop"><a href="${url('')}">Inicio</a><a href="/">Abrir sitio actual</a><div class="sep"></div><button data-action="close">Cerrar</button></div></div>
      <div class="menu" data-menu><button class="mt">Edici&oacute;n</button><div class="drop"><button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button></div></div>
      <div class="menu" data-menu><button class="mt">Ver</button><div class="drop">${ver}</div></div>
      <div class="menu" data-menu><button class="mt">Ayuda</button><div class="drop"><a href="${url('sobre')}">Acerca de esta versi&oacute;n</a><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a></div></div>
    </div>`;
}

/* Diálogo UAC (el guiño). Atenúa la pantalla y pide permiso «otra vez». */
function uac() {
  return `<div class="uac-dim" id="uacDim" aria-hidden="true">
    <div class="uac" role="alertdialog" aria-label="Control de cuentas de usuario">
      <div class="uac-head">Control de cuentas de usuario</div>
      <div class="uac-body">
        <div class="uac-shield">&#128737;&#65039;</div>
        <div class="uac-msg">
          <p class="uac-q">&iquest;Permites que este portafolio contin&uacute;e?</p>
          <p class="uac-sub">Un programa necesita tu permiso para continuar. (S&iacute;, otra vez.)</p>
          <p class="uac-prog"><span class="uac-prog-name">Programa:</span> Portafolio de Iv&aacute;n Santander</p>
        </div>
      </div>
      <div class="uac-foot">
        <button class="uac-btn" id="uacOk">Continuar</button>
        <button class="uac-btn ghost" id="uacNo">Cancelar</button>
      </div>
    </div>
  </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE + WALL +
`<div class="desktop">
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <span class="wtitle"><span class="wicon">&#128193;</span><span class="wt-txt" id="wtTxt">${esc(winTitle)}</span><span class="wt-busy" id="wtBusy"> (No responde)</span></span>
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
        <p><b>Versi&oacute;n &laquo;Windows Vista&raquo;</b> (Aero, 2007) &mdash; con gui&ntilde;o a su fama. Vista estren&oacute; Aero Glass y el
        <b>UAC</b> (&laquo;Windows necesita tu permiso para continuar&raquo;), pero se recuerda por lo pesado. Aqu&iacute; los &laquo;bugs&raquo; son
        de chiste: el UAC que atena la pantalla, el <b>(No responde)</b> con la clepsidra y los avisos de &laquo;procesando&raquo; son
        cosm&eacute;ticos, breves y nunca bloquean de verdad. Sali&oacute; el 30 de enero de 2007. Tipograf&iacute;a Segoe UI.</p>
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
${uac()}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-vista',
  title: 'Windows Vista (Aero, 2007) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows Vista (2007)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows Vista)`, body: chrome(p, 'trabajo', `${p.profile.name} — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows Vista)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows Vista)`, body: chrome(p, 'proyectos', `${p.profile.name} — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows Vista)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const WALL = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#01040a"/><stop offset="0.55" stop-color="#042033"/><stop offset="1" stop-color="#021018"/>
    </linearGradient>
    <linearGradient id="vaur" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#1fd6c0" stop-opacity="0"/><stop offset="0.5" stop-color="#2fe0b0" stop-opacity="0.8"/><stop offset="1" stop-color="#2aa6ff" stop-opacity="0"/>
    </linearGradient>
    <filter id="vsoft"><feGaussianBlur stdDeviation="34"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#vsky)"/>
  <g filter="url(#vsoft)">
    <path d="M-80,560 C 360,380 820,700 1680,420" fill="none" stroke="url(#vaur)" stroke-width="70"/>
    <path d="M-80,660 C 420,520 920,820 1680,560" fill="none" stroke="url(#vaur)" stroke-width="44" stroke-opacity="0.7"/>
    <path d="M-80,470 C 300,360 760,560 1680,330" fill="none" stroke="#7fe8ff" stroke-opacity="0.25" stroke-width="30"/>
  </g>
  <g fill="#bfe6ff" opacity="0.7">
    <circle cx="260" cy="230" r="1.7"/><circle cx="520" cy="170" r="1.4"/><circle cx="1180" cy="210" r="1.7"/><circle cx="1380" cy="150" r="1.3"/><circle cx="880" cy="120" r="1.5"/>
  </g>
</svg>
</div>`;

const STYLE = `<style>
/* ── /versions/windows-vista/ — Windows Vista (Aero, 2007) + guiño «buggy» ────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Segoe UI no es libre: primera opción con fallback. Cristal con backdrop-filter
   donde el navegador lo soporta. Los «bugs» son cosméticos y respetan
   prefers-reduced-motion. */
:root{
  --sans:"Segoe UI","Frutiger",system-ui,Tahoma,sans-serif;
  --ink:#0b2a4a; --line:rgba(120,160,200,.5); --accent:#2b88d8;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#01080f}
body{font-family:var(--sans);font-size:13px;color:#102030;min-height:100vh;position:relative;padding-bottom:46px}
body.busy,body.busy *{cursor:wait!important}
.wall{position:fixed;inset:0;z-index:-1;overflow:hidden}
.wall svg{position:absolute;inset:0;width:100%;height:100%;display:block}

.desktop{display:flex;justify-content:center;padding:30px 14px 0}
.win{width:100%;max-width:920px;border-radius:8px 8px 6px 6px;overflow:hidden;position:relative;
  background:rgba(238,246,255,.97);border:1px solid rgba(255,255,255,.4);
  box-shadow:0 0 0 1px rgba(20,50,90,.6),0 22px 60px rgba(0,8,20,.7);transition:max-width .2s}
.win.max{position:fixed;inset:6px 6px 46px;width:auto;max-width:none;margin:0;border-radius:0;z-index:55}
/* barra de título de vidrio oscuro (Aero Vista) */
.titlebar{height:34px;display:flex;align-items:center;justify-content:space-between;padding:0 2px 0 10px;cursor:default;user-select:none;
  background:linear-gradient(180deg,rgba(60,90,125,.72),rgba(20,45,78,.6));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  border-bottom:1px solid rgba(120,170,220,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.wtitle{color:#eaf3ff;font-weight:600;font-size:13px;display:flex;align-items:center;gap:7px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.wicon{font-size:15px}
.wt-busy{color:#ffd0c4;display:none}
.titlebar.hang .wt-busy{display:inline}
.wbtns{display:flex;gap:2px;align-items:center}
.wb{width:30px;height:22px;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(rgba(255,255,255,.5),rgba(170,200,235,.3));border:1px solid rgba(150,190,230,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}
.wb:hover{background:linear-gradient(rgba(255,255,255,.85),rgba(150,200,245,.6))}
.wb.close{width:44px;background:linear-gradient(#f6a39a,#e06153);border-color:#c9483b}
.wb.close:hover{background:linear-gradient(#ff8c7e,#e23d2c)}
.g-min{width:9px;height:2px;background:#e9f3ff;margin-top:7px}
.g-max{width:10px;height:9px;border:1.5px solid #e9f3ff;border-radius:1px}
.g-close{width:11px;height:11px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:5px;top:0;width:2px;height:12px;background:#fff;border-radius:1px}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

.menubar{display:flex;align-items:stretch;background:rgba(244,249,255,.92);border-bottom:1px solid var(--line);padding:1px 6px}
.menu{position:relative}
.menu .mt{font-family:var(--sans);font-size:12px;background:none;border:1px solid transparent;border-radius:3px;cursor:default;padding:3px 9px;color:#1b3b5a}
.menu.open .mt,.menu .mt:hover{background:rgba(120,180,235,.35);border-color:rgba(120,170,220,.6)}
.menu .drop{position:absolute;top:100%;left:0;min-width:200px;display:none;z-index:200;padding:3px;border-radius:5px;
  background:rgba(250,253,255,.98);border:1px solid rgba(150,190,230,.8);box-shadow:0 10px 26px rgba(0,20,50,.35)}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;font-family:var(--sans);font-size:12px;padding:5px 14px;border:0;border-radius:4px;background:none;color:#143a5e;text-decoration:none;cursor:default;white-space:nowrap}
.menu .drop a.on::before{content:"\\2713\\00A0";margin-left:-14px;color:var(--accent)}
.menu .drop a:hover,.menu .drop button:hover{background:linear-gradient(#eaf4ff,#d6ebff);color:#0b3d66}
.menu .drop .sep{height:1px;background:var(--line);margin:3px 6px}

.toolbar{padding:5px 12px;background:rgba(238,246,255,.85);border-bottom:1px solid var(--line)}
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

/* barra de tareas de vidrio oscuro */
.taskbar{position:fixed;left:0;right:0;bottom:0;height:40px;z-index:60;display:flex;align-items:center;gap:6px;padding:0 6px 0 0;
  background:linear-gradient(180deg,rgba(12,30,54,.82),rgba(4,14,30,.9));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  border-top:1px solid rgba(120,175,225,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.22)}
.orb{width:52px;height:40px;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;background:transparent;position:relative}
.orb::before{content:"";position:absolute;width:38px;height:38px;border-radius:50%;
  background:radial-gradient(circle at 50% 35%,#cdeeff,#2f94e6 55%,#0a4f9e);box-shadow:0 0 12px rgba(80,180,255,.7),inset 0 1px 2px rgba(255,255,255,.8)}
.orb.on::before{background:radial-gradient(circle at 50% 35%,#e6f7ff,#45a6f0 55%,#0b5cb0)}
.orb-flag{position:relative;z-index:2}
.tasks{display:flex;align-items:center;gap:5px;flex:1;padding:0 4px}
.taskwin{display:flex;align-items:center;gap:7px;color:#eaf4ff;font-size:12px;height:32px;padding:0 12px;cursor:pointer;max-width:240px;
  overflow:hidden;white-space:nowrap;border-radius:5px;background:linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,.05));
  border:1px solid rgba(150,195,235,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
.taskwin .tw-lb{overflow:hidden;text-overflow:ellipsis}
.taskwin.active{background:linear-gradient(rgba(150,200,250,.45),rgba(90,150,215,.3));border-color:rgba(180,220,255,.65)}
.tray{display:flex;align-items:center;height:40px;padding:0 14px;border-left:1px solid rgba(150,195,235,.3)}
.clock{display:flex;flex-direction:column;align-items:center;line-height:1.15;color:#eaf4ff;text-shadow:0 1px 1px rgba(0,0,0,.5)}
.clock b{font-size:12px;font-weight:600}.clock i{font-size:10px;font-style:normal;opacity:.85}

/* menú inicio */
.startmenu{position:fixed;left:6px;bottom:40px;z-index:70;width:420px;display:none;border-radius:6px;overflow:hidden;
  background:linear-gradient(180deg,rgba(10,28,52,.94),rgba(4,16,34,.96));backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  border:1px solid rgba(120,175,225,.5);box-shadow:0 16px 50px rgba(0,8,20,.75)}
.startmenu.on{display:block}
.sm-cols{display:flex;gap:1px}
.sm-left{flex:1;background:rgba(250,253,255,.97);padding:7px;min-height:260px}
.sm-right{width:150px;padding:10px 8px;background:rgba(200,228,252,.1)}
.sm-left a{display:flex;align-items:center;gap:10px;padding:7px 9px;text-decoration:none;color:#15324e;font-size:13px;border-radius:4px}
.sm-left a:hover{background:linear-gradient(#eaf4ff,#d3e9ff)}
.sm-left .ic{font-size:18px;width:22px;text-align:center}
.sm-right a{display:block;padding:5px 7px;text-decoration:none;color:#eaf4ff;font-size:12px;border-radius:4px}
.sm-right a:hover{background:rgba(255,255,255,.14)}
.sm-sep{height:1px;background:rgba(140,180,220,.4);margin:5px 4px}
.sm-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:rgba(4,14,30,.6)}
.sm-search{flex:1;display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.92);border-radius:4px;padding:5px 9px;font-size:11px;color:#6a7f94}
.sm-off{color:#eaf4ff;text-decoration:none;font-size:12px;padding:6px 14px;border-radius:4px;background:rgba(255,255,255,.14);border:1px solid rgba(150,195,235,.35)}
.sm-off:hover{background:rgba(255,255,255,.24)}

/* UAC (el guiño): atenúa toda la pantalla */
.uac-dim{position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;
  background:rgba(0,0,0,.6);backdrop-filter:grayscale(.6) brightness(.7);-webkit-backdrop-filter:grayscale(.6) brightness(.7)}
.uac-dim.on{display:flex;animation:uacIn .18s ease}
@keyframes uacIn{from{opacity:0}to{opacity:1}}
.uac{width:440px;max-width:94vw;border-radius:6px;overflow:hidden;color:#eaf3ff;
  background:linear-gradient(180deg,rgba(18,44,78,.97),rgba(8,24,46,.98));border:1px solid rgba(120,175,225,.6);box-shadow:0 20px 60px rgba(0,0,0,.7)}
.uac-head{background:linear-gradient(#2f6cab,#1b4e86);padding:8px 14px;font-weight:600;font-size:13px;border-bottom:1px solid rgba(0,0,0,.3)}
.uac-body{display:flex;gap:14px;padding:16px 16px 6px}
.uac-shield{font-size:34px;line-height:1}
.uac-q{font-size:15px;font-weight:600;color:#fff;margin-bottom:5px}
.uac-sub{font-size:12px;color:#bcd4ee;margin-bottom:8px}
.uac-prog{font-size:12px;color:#dce9f8}.uac-prog-name{color:#9fc0e4}
.uac-foot{display:flex;justify-content:flex-end;gap:8px;padding:10px 16px 14px}
.uac-btn{font-family:var(--sans);font-size:12px;color:#0b3d66;padding:6px 16px;border:1px solid #9cc4e8;border-radius:4px;cursor:pointer;
  background:linear-gradient(#fdfefe,#dcecfb 46%,#cfe4f8)}
.uac-btn:hover{background:linear-gradient(#fff,#e6f2ff 46%,#c2ddf7)}
.uac-btn.ghost{color:#cfe0f2;background:rgba(255,255,255,.08);border-color:rgba(150,195,235,.4)}

.toast{position:fixed;bottom:54px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:rgba(6,20,40,.92);color:#fff;
  font-size:12px;padding:7px 15px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;backdrop-filter:blur(6px);
  display:flex;align-items:center;gap:9px}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.spinner{width:13px;height:13px;border:2px solid rgba(255,255,255,.35);border-top-color:#9fe0ff;border-radius:50%;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

@media (max-width:720px){
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .startmenu{width:94vw}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.spinner{display:none}}
</style>

`;

const SCRIPT = `<script>
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  var toastEl=document.getElementById('toast');
  function toast(msg,spin){ if(!toastEl) return;
    toastEl.innerHTML=(spin?'<span class="spinner"></span>':'')+'<span></span>';
    toastEl.querySelector('span:last-child').textContent=msg;
    toastEl.classList.add('on'); clearTimeout(toastEl._h); toastEl._h=setTimeout(function(){ toastEl.classList.remove('on'); },1700); }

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

  /* ── El guiño «buggy» (cosmético, nunca bloquea de verdad) ────────────────── */
  var dim=document.getElementById('uacDim');
  var pending=null; // enlace interno que espera «Continuar»

  function showUAC(href){
    if(!dim) { if(href) location.href=href; return; }
    pending=href||null; dim.classList.add('on');
  }
  var ok=document.getElementById('uacOk'), no=document.getElementById('uacNo');
  if(ok) ok.addEventListener('click', function(){ dim.classList.remove('on'); var h=pending; pending=null;
    if(h){ busyThen(function(){ location.href=h; }); } });
  if(no) no.addEventListener('click', function(){ dim.classList.remove('on'); pending=null; toast('Operaci\\u00F3n cancelada por el usuario'); });

  // Un breve «no responde» + clepsidra, luego hace la acción.
  function busyThen(fn){
    if(reduce){ fn(); return; }
    document.body.classList.add('busy'); if(tb)tb.classList.add('hang'); toast('Procesando\\u2026 (esto puede tardar)',true);
    setTimeout(function(){ document.body.classList.remove('busy'); if(tb)tb.classList.remove('hang'); fn(); }, 900);
  }

  // El UAC salta UNA vez por carga, en el primer clic a un enlace interno del
  // contenido (cards, menú Ver). Después, navega normal. No afecta enlaces
  // externos ni los controles de ventana.
  var uacArmed = !reduce && !sessionStorage.getItem('vista-uac-'+location.pathname);
  function internal(a){ try{ var u=new URL(a.href, location.href); return u.origin===location.origin && u.pathname.indexOf('/versions/windows-vista/')===0; }catch(e){ return false; } }
  document.addEventListener('click', function(e){
    var a=e.target.closest && e.target.closest('a[href]'); if(!a) return;
    if(!internal(a)) return;
    if(uacArmed){ e.preventDefault(); uacArmed=false; try{sessionStorage.setItem('vista-uac-'+location.pathname,'1');}catch(_){ } showUAC(a.getAttribute('href')); }
  }, true);

  // «(No responde)» ocasional y espontáneo, breve, solo cosmético.
  if(!reduce){
    function randomHang(){
      var delay=9000+Math.random()*12000;
      setTimeout(function(){
        if(tb){ tb.classList.add('hang'); document.body.classList.add('busy');
          setTimeout(function(){ tb.classList.remove('hang'); document.body.classList.remove('busy'); }, 1100); }
        randomHang();
      }, delay);
    }
    randomHang();
  }
})();
</script>`;
