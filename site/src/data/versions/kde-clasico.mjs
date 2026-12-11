// @ts-check
/**
 * Renderizador de la versión «KDE clásico» (KDE 2/3, ~2000-2003) — MULTIPÁGINA
 * y FUNCIONAL.
 *
 * El portafolio como un escritorio Linux con KDE clásico: fondo azul KDE, iconos
 * de escritorio (Inicio, Papelera, Konqueror) que se seleccionan y abren (doble
 * clic), una ventana con decoración estilo Keramik/Plastik (barra de título azul
 * con degradado glossy, botón de ayuda y de menú a la IZQUIERDA, botones
 * redondeados de minimizar/maximizar/cerrar a la DERECHA, bordes con relieve),
 * un gestor de archivos/visor tipo Konqueror con barra de dirección y marcos,
 * VENTANA ARRASTRABLE por la barra de título, y el panel Kicker abajo con el
 * botón K (la «K» del engranaje, dibujada en SVG), lanzadores rápidos, lista de
 * ventanas, paginador de escritorios virtuales, bandeja del sistema y reloj
 * digital. El menú K se abre desde el botón K con cabecera lateral.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «KDE» y «KDE Plasma» (Wikipedia). KDE 2.0 salió en octubre de 2000 e
 * introdujo Konqueror y el framework KParts; KDE 3.0 en abril de 2002. El tema
 * de widgets y decoración «Keramik» (de Jen «Fredrikson») se volvió el aspecto
 * emblemático de la serie KDE 3.x (predeterminado en KDE 3.1, enero de 2003);
 * «Plastik» llegó después y sería el predeterminado en KDE 3.3. El panel se
 * llama «Kicker» y el lanzador, el «menú K». Widgets en gris claro con acentos
 * azul KDE; tipografía del sistema (sans): Helvetica/Verdana con fallback.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/kde-clasico/';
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

/* ── Contenido por página (va dentro del marco de Konqueror) ─────────────────── */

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

/* ── Chrome: logo K del engranaje, iconos de escritorio, menú K, Kicker ──────── */

/* El logo «K» del engranaje de KDE clásico, dibujado en SVG: una rueda dentada
   azul con la letra K. Teeth colocados a mano cada 45°. */
const KGEAR = `<svg class="kgear" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
  <g fill="#1f4e9b">
    <rect x="14" y="0" width="4" height="7"/><rect x="14" y="25" width="4" height="7"/>
    <rect x="0" y="14" width="7" height="4"/><rect x="25" y="14" width="7" height="4"/>
    <rect x="14" y="0" width="4" height="7" transform="rotate(45 16 16)"/>
    <rect x="14" y="0" width="4" height="7" transform="rotate(90 16 16)"/>
    <rect x="14" y="0" width="4" height="7" transform="rotate(135 16 16)"/>
  </g>
  <circle cx="16" cy="16" r="12" fill="#2f6bc8"/>
  <circle cx="16" cy="16" r="12" fill="none" stroke="#89b4ea" stroke-width="1"/>
  <text x="16" y="22" text-anchor="middle" font-family="Verdana,Helvetica,sans-serif" font-size="15" font-weight="700" fill="#fff">K</text>
</svg>`;

/* Iconos del escritorio (arriba-izquierda), seleccionables y con doble clic. */
function deskIcons(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = [
    { href: url(''), ic: '&#127968;', label: 'Inicio' },
    { href: url('trabajo'), ic: '&#127760;', label: 'Konqueror' },
    { href: url('proyectos'), ic: '&#128193;', label: 'Mis documentos' },
    { href: url('sobre'), ic: '&#128100;', label: 'Sobre m&iacute;' },
    { href: '/versions/', ic: '&#128421;&#65039;', label: 'Otras versiones' },
    { href: '/', ic: '&#128465;&#65039;', label: 'Papelera' },
  ];
  return `  <div class="dicons">
${items.map(i => `    <a class="dicon" href="${i.href}"><span class="di-ic">${i.ic}</span><span class="di-lb">${i.label}</span></a>`).join('\n')}
  </div>`;
}

function kmenu(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const prog = NAV.map(n => `      <a href="${url(n.path)}"><span class="ic">${n.icon}</span>${n.label}</a>`).join('\n');
  return `<div class="kmenu" id="kmenu" aria-hidden="true">
    <div class="km-banner"><span>KDE</span></div>
    <div class="km-list">
      <div class="km-head">${esc(p.profile.name)} &mdash; Portafolio</div>
${prog}
      <div class="km-sep"></div>
      <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128279;</span>LinkedIn&hellip;</a>
      <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128187;</span>GitHub&hellip;</a>
      <a href="/versions/"><span class="ic">&#128260;</span>Otras versiones&hellip;</a>
      <div class="km-sep"></div>
      <a href="/" class="km-off"><span class="ic">&#9211;</span>Salir&hellip;</a>
    </div>
  </div>`;
}

/** Barra de menús de la ventana (Ubicaci&oacute;n, Editar, Ver, Ir, Ayuda), FUNCIONAL. */
function menubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const ir = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `    <div class="menubar" id="menubar">
      <div class="menu" data-menu><button class="mt"><u>U</u>bicaci&oacute;n</button><div class="drop"><a href="${url('')}">Inicio</a><a href="/">Abrir sitio actual</a><div class="sep"></div><button data-action="close">Cerrar ventana</button></div></div>
      <div class="menu" data-menu><button class="mt"><u>E</u>ditar</button><div class="drop"><button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button></div></div>
      <div class="menu" data-menu><button class="mt"><u>V</u>er</button><div class="drop">${ir}</div></div>
      <div class="menu" data-menu><button class="mt"><u>I</u>r</button><div class="drop"><a href="${url('')}">Inicio</a><a href="${url('trabajo')}">Trabajo</a><a href="${url('proyectos')}">Proyectos</a><div class="sep"></div><a href="/versions/">Otras versiones</a></div></div>
      <div class="menu" data-menu><button class="mt">A<u>y</u>uda</button><div class="drop"><a href="${url('sobre')}">Acerca de esta versi&oacute;n</a><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a></div></div>
    </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  const pager = [1, 2, 3, 4].map(n => `<button class="pg${n === 1 ? ' on' : ''}" data-desk="${n}" title="Escritorio ${n}" aria-label="Escritorio ${n}">${n}</button>`).join('');
  return STYLE +
`<div class="desktop" id="desktop">
${deskIcons(p)}
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <span class="wleft">
        <button class="wb wb-help" title="Ayuda" aria-label="Ayuda"><span class="g-help">?</span></button>
        <button class="wb wb-menu" title="Men&uacute;" aria-label="Men&uacute;"><span class="g-menu"></span></button>
      </span>
      <span class="wtitle"><span class="wicon">&#127760;</span>${esc(winTitle)}</span>
      <span class="wbtns">
        <button class="wb" id="wb-min" title="Minimizar" aria-label="Minimizar"><span class="g-min"></span></button>
        <button class="wb" id="wb-max" title="Maximizar" aria-label="Maximizar"><span class="g-max"></span></button>
        <button class="wb close" id="wb-close" title="Cerrar" aria-label="Cerrar"><span class="g-close"></span></button>
      </span>
    </div>
${menubar(active, p)}
    <div class="toolbar">
      <button class="tbtn" title="Atr&aacute;s" aria-label="Atr&aacute;s">&#8592;</button>
      <button class="tbtn" title="Adelante" aria-label="Adelante">&#8594;</button>
      <button class="tbtn" title="Inicio" aria-label="Inicio">&#8962;</button>
      <span class="tb-addr">Direcci&oacute;n:</span>
      <span class="tb-path">file:/home/ivan/Portafolio/${esc(winTitle)}</span>
    </div>
    <main class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;KDE cl&aacute;sico&raquo;</b> (~2000-2003). El escritorio Linux KDE de la serie 2/3:
        KDE 2.0 (oct. 2000) tra&iacute;a Konqueror y KParts; KDE 3.0 lleg&oacute; en abril de 2002. El tema emblem&aacute;tico
        <b>Keramik</b> (predeterminado en KDE 3.1, enero de 2003) daba barras de t&iacute;tulo azules glossy y botones
        redondeados; el panel se llama <b>Kicker</b> y el lanzador, el <b>men&uacute; K</b>. La ventana se puede
        <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
    <div class="statusbar"><span class="sb-cell" id="sbcount"></span><span class="sb-cell grow"></span><span class="sb-cell">Konqueror</span></div>
  </div>
</div>

<div class="kicker">
  <button class="kbtn" id="kbtn">${KGEAR}<i>Men&uacute; K</i></button>
  <div class="klaunch">
    <a href="${url('trabajo')}" class="kl" title="Trabajo">&#128188;</a>
    <a href="${url('sobre')}" class="kl" title="Sobre m&iacute;">&#128100;</a>
    <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" class="kl" title="LinkedIn">&#128279;</a>
  </div>
  <div class="kpager" id="kpager">${pager}</div>
  <div class="ktasks"><button class="ktask active" id="ktask"><span class="wicon">&#127760;</span>${esc(winTitle)}</button></div>
  <div class="ktray">
    <span class="tray-ic" title="Red">&#128246;</span>
    <span class="tray-ic" title="Sonido">&#128266;</span>
    <span class="kclock" id="clock">12:00</span>
  </div>
</div>

${kmenu(p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'kde-clasico',
  title: 'KDE clásico (~2002) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — KDE clásico (~2002)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (KDE clásico)`, body: chrome(p, 'trabajo', `Konqueror — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (KDE clásico)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (KDE clásico)`, body: chrome(p, 'proyectos', `Konqueror — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (KDE clásico)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/kde-clasico/ — KDE clásico (KDE 2/3, ~2000-2003), funcional ────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Tipografía del sistema (sans) de la época: Helvetica/Verdana con fallback.
   Widgets gris claro con acentos azul KDE; decoración estilo Keramik/Plastik. */
:root{
  --sans:"Helvetica Neue",Helvetica,Verdana,"DejaVu Sans","Segoe UI",Arial,sans-serif;
  --desk:#4e6d9e;        /* azul KDE del escritorio */
  --face:#dcdcdc;        /* gris de widgets KDE */
  --face-dk:#c3c3c3;
  --lit:#ffffff; --hl:#eeeeee; --sh:#9a9a9a; --dk:#5f5f5f;
  --kblue1:#cfe0f5; --kblue2:#6a9bd8; --kblue3:#3d74c0; --kblue-dk:#25548f;
  --sel:#3c6eb4; --ink:#1e2430;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--desk)}
body{font-family:var(--sans);font-size:12px;color:var(--ink);min-height:100vh;position:relative;padding-bottom:36px;
  background:radial-gradient(1200px 800px at 50% 0,#5e80b4,var(--desk) 70%)}

/* relieve suave reutilizable (botones/paneles KDE) */
.out{border:1px solid;border-color:var(--lit) var(--sh) var(--sh) var(--lit)}
.in{border:1px solid;border-color:var(--sh) var(--lit) var(--lit) var(--sh)}

.desktop{min-height:calc(100vh - 36px);padding:10px;position:relative;display:flex;justify-content:center;align-items:flex-start}

/* iconos del escritorio */
.dicons{position:absolute;top:12px;left:12px;display:flex;flex-direction:column;gap:16px;width:88px;z-index:1}
.dicon{display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;color:#fff;width:80px;padding:4px;cursor:default;border:1px solid transparent;border-radius:4px}
.di-ic{font-size:32px;line-height:1;filter:drop-shadow(1px 1px 1px rgba(0,0,0,.45))}
.di-lb{font-size:11px;text-align:center;text-shadow:1px 1px 1px #000;padding:1px 4px;line-height:1.2;border-radius:3px}
.dicon.sel{background:rgba(60,110,180,.35);border-color:rgba(255,255,255,.5)}
.dicon.sel .di-lb{background:var(--sel);outline:1px dotted #fff}

/* ventana con decoración Keramik/Plastik */
.win{width:100%;max-width:900px;margin-top:6px;background:var(--face);position:relative;z-index:2;
  display:flex;flex-direction:column;border-radius:5px 5px 2px 2px;
  border:1px solid var(--kblue-dk);box-shadow:0 14px 40px rgba(0,0,0,.45)}
.win.max{position:fixed;inset:8px 8px 42px;width:auto;max-width:none;margin:0;z-index:50}
.titlebar{height:26px;display:flex;align-items:center;gap:6px;padding:0 5px;cursor:default;user-select:none;
  border-radius:4px 4px 0 0;
  background:linear-gradient(180deg,var(--kblue1) 0%,#a9c7ec 42%,var(--kblue2) 55%,var(--kblue3) 100%);
  border-bottom:1px solid var(--kblue-dk)}
.wleft{display:flex;gap:3px;flex:none}
.wtitle{flex:1;text-align:center;color:#13335f;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center;gap:6px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 0 rgba(255,255,255,.55)}
.wicon{font-size:13px}
.wbtns{display:flex;gap:3px;flex:none}
/* botones redondeados (pill) estilo Keramik */
.wb{width:19px;height:18px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(180deg,#f3f8ff,#bcd3ee 55%,#8fb2db);border:1px solid #5e86b6;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.8)}
.wb:hover{filter:brightness(1.07)}
.wb:active{background:linear-gradient(180deg,#9fbce0,#cfe0f5)}
.wb.close{background:linear-gradient(180deg,#ffd0c4,#f08a76 55%,#da5b43);border-color:#b23b26}
.wb-help .g-help{font-size:11px;font-weight:700;color:#13335f;line-height:1}
.g-menu{width:9px;height:2px;background:#13335f;box-shadow:0 3px 0 #13335f,0 -3px 0 #13335f}
.g-min{width:7px;height:2px;background:#13335f;margin-top:7px}
.g-max{width:9px;height:8px;border:1px solid #13335f;border-top-width:2px}
.g-close{width:9px;height:9px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:4px;top:-1px;width:1.5px;height:11px;background:#5a1206}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

/* barra de menús */
.menubar{display:flex;align-items:stretch;padding:2px 4px;background:var(--face);border-bottom:1px solid var(--sh)}
.menu{position:relative}
.menu .mt{font-family:var(--sans);font-size:12px;background:none;border:1px solid transparent;cursor:default;padding:2px 8px;color:var(--ink);border-radius:3px}
.menu .mt u{text-decoration:underline}
.menu.open .mt,.menu .mt:hover{background:var(--sel);color:#fff}
.menu .drop{position:absolute;top:100%;left:0;min-width:200px;display:none;background:var(--face);z-index:200;padding:3px;border-radius:4px;
  border:1px solid var(--dk);box-shadow:0 4px 12px rgba(0,0,0,.4)}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;font-family:var(--sans);font-size:12px;padding:4px 20px;border:0;background:none;color:var(--ink);text-decoration:none;cursor:default;white-space:nowrap;border-radius:3px}
.menu .drop a.on::before{content:"\\2713\\00A0";margin-left:-14px}
.menu .drop a:hover,.menu .drop button:hover{background:var(--sel);color:#fff}
.menu .drop .sep{height:1px;margin:4px 2px;background:var(--sh)}

/* barra de herramientas / dirección */
.toolbar{display:flex;align-items:center;gap:6px;padding:4px 6px;background:var(--face);border-bottom:1px solid var(--sh)}
.tbtn{width:22px;height:20px;background:linear-gradient(180deg,var(--hl),var(--face-dk));border:1px solid;border-color:var(--lit) var(--sh) var(--sh) var(--lit);border-radius:3px;cursor:pointer;color:var(--ink);font-size:12px;line-height:1}
.tbtn:active{border-color:var(--sh) var(--lit) var(--lit) var(--sh)}
.tb-addr{font-size:11px;color:#444;margin-left:4px}
.tb-path{flex:1;background:#fff;font-size:12px;padding:3px 7px;border-radius:3px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
  border:1px solid;border-color:var(--sh) var(--lit) var(--lit) var(--sh)}

/* contenido (marco de Konqueror) */
.content{flex:1;margin:6px;background:#fff;padding:16px 18px 20px;min-height:380px;overflow:auto;border-radius:3px;
  border:1px solid;border-color:var(--sh) var(--lit) var(--lit) var(--sh)}
.content h1{font-size:18px;color:var(--kblue-dk);margin-bottom:4px}
.content .role{color:#555;margin-bottom:8px}
.lead{color:#222;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:14px;color:#fff;background:linear-gradient(180deg,var(--kblue2),var(--kblue3));padding:4px 10px;margin:18px 0 10px;border-radius:3px}
.welcome{background:linear-gradient(180deg,#eef4fc,#dce8f7);padding:12px 14px;margin-bottom:6px;border-radius:4px;
  border:1px solid #b7cce8}
.welcome h1{color:var(--kblue-dk)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.num{background:#f1f5fb;text-align:center;padding:10px 6px;border:1px solid #c6d6ec;border-radius:4px}
.num b{display:block;font-size:20px;color:var(--kblue3)}
.num span{font-size:11px;color:#555;display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.card{display:block;background:#f1f5fb;padding:10px 12px;text-decoration:none;color:var(--ink);border:1px solid #c6d6ec;border-radius:4px}
.card:hover{background:#e6eefa;border-color:#8fb2db}
.card .ic{font-size:20px}
.card b{display:block;color:var(--kblue-dk);margin:4px 0 2px}
.card .d{font-size:11px;color:#555}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #d6dfea}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;border:1px solid #88a;border-radius:3px;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:14px;color:var(--kblue-dk)}
.cmeta{color:#777;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a6a1a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:#f1f5fb;padding:7px 11px;border:1px solid #c6d6ec;border-radius:4px}
.fact .k{font-size:10px;text-transform:uppercase;color:#777;letter-spacing:.05em}
.fact .v{font-weight:700;color:var(--ink)}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:var(--kblue3)}
.list .r{font-weight:700;color:var(--kblue-dk)}.list .t{color:#555}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:#f1f5fb;padding:11px;border:1px solid #c6d6ec;border-radius:4px}
.panel h4{color:var(--kblue-dk);margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:var(--ink)}
.gk{color:var(--kblue-dk);margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:linear-gradient(180deg,var(--hl),var(--face-dk));padding:1px 8px;font-size:12px;border-radius:3px;border:1px solid;border-color:var(--lit) var(--sh) var(--sh) var(--lit)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hob .hh{background:#f1f5fb;padding:10px;border:1px solid #c6d6ec;border-radius:4px}
.hob .hk{font-weight:700;color:var(--kblue-dk);margin-bottom:3px}.hob .hv{color:#555;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:var(--ink);font-size:12px;padding:5px 18px;cursor:pointer;border-radius:4px;
  background:linear-gradient(180deg,#f8fbff,#dbe8f7 55%,#c3d7ef);border:1px solid #6e93c4;box-shadow:inset 0 1px 0 rgba(255,255,255,.8)}
.btn:hover{filter:brightness(1.05);border-color:var(--kblue3)}
.btn:active{background:linear-gradient(180deg,#c3d7ef,#dbe8f7)}
.loc{color:#777;margin-top:8px}
a{color:#1a53a6}
.foot{margin-top:20px;border-top:1px solid #d6dfea;padding-top:12px;color:#666;font-size:11px;line-height:1.6}

/* barra de estado de la ventana */
.statusbar{display:flex;gap:4px;margin:0 6px 6px;padding:1px}
.sb-cell{font-size:11px;color:#333;padding:2px 7px;background:var(--face);border-radius:3px;border:1px solid;border-color:var(--sh) var(--lit) var(--lit) var(--sh)}
.sb-cell.grow{flex:1}

/* panel Kicker */
.kicker{position:fixed;left:0;right:0;bottom:0;height:36px;z-index:60;display:flex;align-items:center;gap:6px;padding:3px 5px;
  background:linear-gradient(180deg,var(--hl),var(--face) 45%,var(--face-dk));border-top:1px solid var(--lit);box-shadow:0 -1px 4px rgba(0,0,0,.3)}
.kbtn{display:flex;align-items:center;gap:6px;cursor:pointer;color:#13335f;font-weight:700;font-size:12px;height:30px;padding:0 12px 0 6px;border-radius:5px;
  background:linear-gradient(180deg,#f3f8ff,#c9ddf5 55%,#a6c6ea);border:1px solid #6e93c4;box-shadow:inset 0 1px 0 rgba(255,255,255,.85)}
.kbtn.on{background:linear-gradient(180deg,#a6c6ea,#c9ddf5)}
.kbtn i{font-style:normal}
.kgear{flex:none}
.klaunch{display:flex;align-items:center;gap:3px;padding:0 3px;border-right:1px solid var(--sh)}
.kl{width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:16px;text-decoration:none;border-radius:4px;color:var(--ink);
  border:1px solid transparent}
.kl:hover{background:var(--hl);border-color:var(--sh)}
.kpager{display:flex;gap:2px;padding:0 4px;border-right:1px solid var(--sh)}
.pg{width:20px;height:28px;font-size:11px;cursor:pointer;color:#444;border-radius:3px;
  background:linear-gradient(180deg,var(--hl),var(--face-dk));border:1px solid;border-color:var(--lit) var(--sh) var(--sh) var(--lit)}
.pg.on{background:linear-gradient(180deg,var(--kblue2),var(--kblue3));color:#fff;border-color:var(--kblue-dk);font-weight:700}
.ktasks{display:flex;align-items:center;gap:4px;flex:1;padding:0 4px}
.ktask{display:flex;align-items:center;gap:6px;color:var(--ink);font-size:12px;height:28px;padding:0 10px;cursor:pointer;max-width:240px;border-radius:4px;
  overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:linear-gradient(180deg,var(--hl),var(--face-dk));
  border:1px solid;border-color:var(--lit) var(--sh) var(--sh) var(--lit)}
.ktask.active{background:linear-gradient(180deg,#d6e6fa,#b7d1ef);border-color:var(--kblue3);font-weight:700}
.ktray{display:flex;align-items:center;gap:7px;height:28px;padding:0 10px;border-radius:4px;
  border:1px solid;border-color:var(--sh) var(--lit) var(--lit) var(--sh)}
.tray-ic{font-size:13px;line-height:1}
.kclock{font-size:12px;color:var(--ink);font-variant-numeric:tabular-nums}

/* menú K */
.kmenu{position:fixed;left:5px;bottom:36px;z-index:70;width:280px;display:none;overflow:hidden;border-radius:6px 6px 0 0;
  border:1px solid var(--kblue-dk);box-shadow:0 10px 36px rgba(0,0,0,.5)}
.kmenu.on{display:flex}
.km-banner{width:34px;flex:none;position:relative;
  background:linear-gradient(180deg,var(--kblue3),var(--kblue-dk))}
.km-banner span{position:absolute;bottom:14px;left:50%;transform:translateX(-50%) rotate(-90deg);transform-origin:center;
  white-space:nowrap;color:#fff;font-size:18px;font-weight:700;letter-spacing:.14em;text-shadow:0 1px 1px rgba(0,0,0,.4)}
.km-list{flex:1;background:var(--face);padding:3px}
.km-head{background:linear-gradient(180deg,var(--kblue2),var(--kblue3));color:#fff;font-weight:700;font-size:12px;padding:6px 9px;margin:-3px -3px 4px;text-shadow:0 1px 1px rgba(0,0,0,.3)}
.km-list a{display:flex;align-items:center;gap:10px;padding:5px 9px;text-decoration:none;color:var(--ink);font-size:12px;border-radius:3px}
.km-list a:hover{background:var(--sel);color:#fff}
.km-list .ic{font-size:16px;width:20px;text-align:center}
.km-sep{height:1px;margin:4px 3px;background:var(--sh)}

.toast{position:fixed;bottom:48px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:#2a3a52;color:#fff;
  font-size:12px;padding:7px 15px;border-radius:5px;opacity:0;pointer-events:none;transition:opacity .18s,transform .18s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:720px){
  .dicons{position:static;flex-direction:row;flex-wrap:wrap;width:auto;margin-bottom:8px;gap:8px}
  .desktop{flex-direction:column;align-items:stretch}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .kmenu{width:86vw}
  .klaunch,.tray-ic{display:none}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=(h<10?'0':'')+h,mm=(m<10?'0':'')+m;
    var el=document.getElementById('clock'); if(el) el.textContent=hh+':'+mm;
  }
  tick(); setInterval(tick,20000);

  var win=document.getElementById('win');
  var km=document.getElementById('kmenu');
  var kb=document.getElementById('kbtn');

  /* Sonido retro mínimo (Web Audio): un clic al abrir menús. */
  var AC=null;
  function blip(freq,dur,vol){
    try{ if(!AC){var C=window.AudioContext||window.webkitAudioContext; if(!C)return; AC=new C();}
      if(AC.state==='suspended')AC.resume();
      var t0=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
      o.type='square';o.frequency.value=freq;
      g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(vol||0.03,t0+0.004);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+(dur||0.05));
      o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+(dur||0.05)+0.02);
    }catch(e){}
  }

  // Menú K.
  function toggleK(e){ e.stopPropagation(); var open=km.classList.toggle('on'); kb.classList.toggle('on',open); if(open)blip(760,0.05); }
  if(kb) kb.addEventListener('click', toggleK);
  document.addEventListener('click', function(){ km.classList.remove('on'); kb.classList.remove('on'); });
  if(km) km.addEventListener('click', function(e){ e.stopPropagation(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ km.classList.remove('on'); kb.classList.remove('on'); } });

  // Controles de ventana.
  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max'), tw=document.getElementById('ktask');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  function minimize(){ win.style.display = (win.style.display==='none') ? '' : 'none'; }
  if(mi) mi.addEventListener('click', minimize);
  if(tw) tw.addEventListener('click', minimize);
  if(mx) mx.addEventListener('click', function(){ var mxd=win.classList.toggle('max'); if(mxd){win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin='';} });

  // Ventana ARRASTRABLE por la barra de título.
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.wb'))return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px';
      win.style.width=Math.min(r.width,window.innerWidth-10)+'px';
      try{tb.setPointerCapture(e.pointerId);}catch(_){}
    });
    tb.addEventListener('pointermove', function(e){
      if(!drag)return;
      var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(-40,Math.min(nx,window.innerWidth-80));
      ny=Math.max(0,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{tb.releasePointerCapture(e.pointerId);}catch(_){}} }
    tb.addEventListener('pointerup', endDrag);
    tb.addEventListener('pointercancel', endDrag);
  }

  // Iconos de escritorio: clic selecciona, doble clic abre.
  var dicons=[].slice.call(document.querySelectorAll('.dicon'));
  dicons.forEach(function(d){
    d.addEventListener('click', function(e){
      e.preventDefault();
      dicons.forEach(function(x){x.classList.remove('sel');});
      d.classList.add('sel'); blip(520,0.03,0.02);
    });
    d.addEventListener('dblclick', function(e){ e.preventDefault(); window.location.href=d.getAttribute('href'); });
  });
  var desk=document.getElementById('desktop');
  if(desk) desk.addEventListener('click', function(e){
    if(e.target.id==='desktop') dicons.forEach(function(x){x.classList.remove('sel');});
  });

  // Paginador de escritorios virtuales (cambia el escritorio activo).
  var pager=document.getElementById('kpager');
  if(pager){
    var pgs=[].slice.call(pager.querySelectorAll('.pg'));
    pgs.forEach(function(b){ b.addEventListener('click', function(){
      pgs.forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); blip(600,0.03,0.02);
    });});
  }

  // Barra de menús FUNCIONAL (Ubicación, Editar, Ver, Ir, Ayuda).
  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }
  var menus=[].slice.call(document.querySelectorAll('.menu[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var t=m.querySelector('.mt');
    t.addEventListener('click', function(e){ e.stopPropagation(); var was=m.classList.contains('open'); closeMenus(); if(!was){m.classList.add('open');blip(680,0.04);} });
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

  // Barra de estado: "N elemento(s)".
  var n=document.querySelectorAll('#content a, #content .case, #content .num').length;
  var sc=document.getElementById('sbcount'); if(sc) sc.textContent=n+' elemento(s)';
})();
</script>`;
