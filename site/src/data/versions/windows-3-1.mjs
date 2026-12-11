// @ts-check
/**
 * Renderizador de la versión «Windows 3.1» (1992) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como el «Administrador de programas» (Program Manager) de
 * Windows 3.1, PRE-95: NO hay botón Inicio ni barra de tareas. La portada es el
 * Administrador de programas, una ventana MDI gris que contiene ventanas-grupo
 * («Portafolio», «Accesorios») con iconos de programa en rejilla; cada icono
 * abre una sección (doble clic). Cromo 3.1: barra de título azul marino LISA
 * (#000080, texto blanco, SIN degradado), caja de menú de control a la IZQUIERDA
 * (cuadro con un guion) y botones ▼ (minimizar) / ▲ (maximizar) a la derecha
 * (triángulos, no los glifos de 95); borde gris con relieve 3D fino. Barra de
 * menús con aceleradores subrayados (Archivo, Opciones, Ventana, Ayuda),
 * funcional. Fondo del escritorio teal liso, SIN barra de tareas. Accesorio
 * «Reloj» con hora real. Ventanas (grupo y aplicación) ARRASTRABLES por su barra
 * de título; menú de control desplegable.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Windows 3.1x» (Wikipedia): Windows 3.1 se lanzó el 6 de abril de
 * 1992; el shell es el Administrador de programas (Program Manager), una ventana
 * MDI con ventanas-grupo de iconos. La caja de menú de control va a la izquierda
 * de la barra de título; minimizar (▼) y maximizar (▲) a la derecha; no hay
 * botón de cerrar en la barra (se cierra con doble clic en la caja de control).
 * UI en «MS Sans Serif» (bitmap, no libre → fallback a Tahoma/Arial). Relieve 3D
 * clásico: luces #dfdfdf/#ffffff arriba-izquierda, sombras #808080/#000
 * abajo-derecha. (Windows 3.1 es anterior a Windows 95: nada de barra de tareas.)
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-3-1/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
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

/* ── Contenido por sección (va dentro de la ventana de aplicación) ───────────── */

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

/* ── Portada: el Administrador de programas con ventanas-grupo de iconos ─────── */

/** Un icono de programa 32×32 con etiqueta centrada debajo, seleccionable y que abre con doble clic. */
function progIcon(/** @type {string} */ href, /** @type {string} */ ic, /** @type {string} */ label, /** @type {boolean} */ ext) {
  const attrs = ext ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="pIcon" href="${href}"${attrs}><span class="pIc">${ic}</span><span class="pLb">${label}</span></a>`;
}

/** Caja de menú de control (a la IZQUIERDA de la barra de título): cuadro con un guion. */
const CTLBOX = `<button class="ctl" data-ctl type="button" aria-label="Men&uacute; de control"><span class="ctl-bar"></span></button>`;
/** Botones minimizar (▼) y maximizar (▲): triángulos, no los glifos de 95. */
const WBTNS = `<span class="wbtns"><button class="wb wmin" type="button" title="Minimizar" aria-label="Minimizar"><i class="tri dn"></i></button><button class="wb wmax" type="button" title="Maximizar" aria-label="Maximizar"><i class="tri up"></i></button></span>`;

function pmGroups(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const portafolio = [
    progIcon(url('trabajo'), '&#128188;', 'Trabajo'),
    progIcon(url('sobre'), '&#128100;', 'Sobre m&iacute;'),
    progIcon(url('proyectos'), '&#129520;', 'Proyectos'),
    progIcon(url('contacto'), '&#9993;&#65039;', 'Contacto'),
  ].join('\n          ');
  const accesorios = [
    progIcon(url('sobre'), '&#8505;&#65039;', 'Acerca de m&iacute;'),
    progIcon(esc(p.links.linkedin), '&#128279;', 'LinkedIn', true),
    progIcon(esc(p.links.github), '&#128187;', 'GitHub', true),
    progIcon('/versions/', '&#127760;', 'Otras versiones'),
    progIcon('/', '&#128421;&#65039;', 'Sitio actual'),
  ].join('\n          ');
  return `      <div class="group active" data-group style="left:16px;top:16px;width:320px">
        <div class="gtitle" data-gtitle>
          ${CTLBOX}
          <span class="gname">Portafolio</span>
          ${WBTNS}
        </div>
        <div class="gbody">
          ${portafolio}
        </div>
      </div>
      <div class="group" data-group style="left:360px;top:86px;width:300px">
        <div class="gtitle" data-gtitle>
          ${CTLBOX}
          <span class="gname">Accesorios</span>
          ${WBTNS}
        </div>
        <div class="gbody">
          ${accesorios}
        </div>
      </div>`;
}

/* ── Barras de menús (Archivo, Opciones, Ventana, Ayuda), FUNCIONALES ────────── */

/** Lista de secciones para el menú «Ventana». */
function ventanaItems(/** @type {string} */ active) {
  const home = `<a href="${url('')}"${active === '' ? ' class="on"' : ''}>Administrador de programas</a>`;
  const secs = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return home + `<div class="sep"></div>` + secs;
}

/** Barra de menús del Administrador de programas. */
function pmMenubar(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `    <div class="menubar" id="menubar">
      <div class="menu" data-menu><button class="mt" type="button"><u>A</u>rchivo</button><div class="drop">${NAV.map(n => `<a href="${url(n.path)}">Abrir: ${n.label}</a>`).join('')}<div class="sep"></div><button data-action="close" type="button">Salir de Windows&hellip;</button></div></div>
      <div class="menu" data-menu><button class="mt" type="button"><u>O</u>pciones</button><div class="drop"><button data-action="toggle" type="button" class="chk on">Organizaci&oacute;n autom&aacute;tica</button><button data-action="toggle" type="button" class="chk">Minimizar al usar</button><button data-action="arrange" type="button">Organizar iconos</button></div></div>
      <div class="menu" data-menu><button class="mt" type="button"><u>V</u>entana</button><div class="drop">${ventanaItems('')}</div></div>
      <div class="menu" data-menu><button class="mt" type="button">Ay<u>u</u>da</button><div class="drop"><button data-action="about" type="button">&Iacute;ndice</button><button data-action="about" type="button">Acerca de esta versi&oacute;n&hellip;</button><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a></div></div>
    </div>`;
}

/** Barra de menús de una ventana de aplicación (sección). */
function appMenubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `    <div class="menubar" id="menubar">
      <div class="menu" data-menu><button class="mt" type="button"><u>A</u>rchivo</button><div class="drop"><a href="${url('')}">Volver al Administrador de programas</a><a href="/">Abrir sitio actual</a><div class="sep"></div><button data-action="close" type="button">Cerrar</button></div></div>
      <div class="menu" data-menu><button class="mt" type="button"><u>E</u>dici&oacute;n</button><div class="drop"><button data-action="copylink" type="button">Copiar direcci&oacute;n</button><button data-action="selectall" type="button">Seleccionar todo</button></div></div>
      <div class="menu" data-menu><button class="mt" type="button"><u>V</u>entana</button><div class="drop">${ventanaItems(active)}</div></div>
      <div class="menu" data-menu><button class="mt" type="button">Ay<u>u</u>da</button><div class="drop"><button data-action="about" type="button">Acerca de esta versi&oacute;n&hellip;</button><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a></div></div>
    </div>`;
}

/* ── Accesorio «Reloj» (digital), con hora real ─────────────────────────────── */

function clockApp() {
  return `  <div class="clockwin" id="clockwin" data-group style="right:18px;top:18px">
    <div class="gtitle" data-gtitle>
      ${CTLBOX}
      <span class="gname">Reloj</span>
    </div>
    <div class="clockbody"><span class="clock" id="clock">12:00</span></div>
  </div>`;
}

/* ── Cromo ───────────────────────────────────────────────────────────────────── */

/** Portada: el Administrador de programas (ventana MDI con grupos). */
function pmChrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return STYLE +
`<div class="desktop" id="desktop">
  <div class="win pm" id="win">
    <div class="titlebar" id="titlebar">
      ${CTLBOX}
      <span class="wtitle">Administrador de programas</span>
      ${WBTNS}
    </div>
${pmMenubar(p)}
    <div class="mdi" id="mdi">
${pmGroups(p)}
    </div>
    <div class="statusbar"><span class="sb-cell grow">${esc(p.profile.name)} &mdash; ${esc(p.profile.roleFull)}</span><span class="sb-cell" id="sbcount"></span></div>
  </div>
${clockApp()}
</div>
${FOOT(p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** Sección: una ventana de aplicación sobre el escritorio teal. */
function appChrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE +
`<div class="desktop" id="desktop">
  <div class="win app" id="win">
    <div class="titlebar" id="titlebar">
      ${CTLBOX}
      <span class="wtitle">${esc(winTitle)}</span>
      ${WBTNS}
    </div>
${appMenubar(active, p)}
    <main class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;Windows 3.1&raquo;</b> (1992). Windows 3.1 es <b>anterior</b> a Windows 95: NO hay bot&oacute;n
        Inicio ni barra de tareas. El shell es el <b>Administrador de programas</b>, una ventana MDI con ventanas-grupo de iconos.
        Barra de t&iacute;tulo azul marino lisa, caja de men&uacute; de control a la izquierda y botones &#9660; / &#9650; a la derecha.
        Las ventanas se pueden <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
    <div class="statusbar"><span class="sb-cell" id="sbcount"></span><span class="sb-cell grow"></span><span class="sb-cell">${esc(winTitle)}</span></div>
  </div>
${clockApp()}
</div>
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

function FOOT(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `<div class="deskfoot">
  <p><b>Versi&oacute;n &laquo;Windows 3.1&raquo;</b> (1992). La portada es el <b>Administrador de programas</b>: abre un grupo y haz doble clic en un icono. Sin bot&oacute;n Inicio ni barra de tareas (eso lleg&oacute; con Windows 95).</p>
  <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
</div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-3-1',
  title: 'Windows 3.1 (1992) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows 3.1 (1992)`, body: pmChrome(p) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows 3.1)`, body: appChrome(p, 'trabajo', 'Trabajo', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows 3.1)`, body: appChrome(p, 'sobre', 'Sobre mí', sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows 3.1)`, body: appChrome(p, 'proyectos', 'Proyectos', proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows 3.1)`, body: appChrome(p, 'contacto', 'Contacto', contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/windows-3-1/ — Windows 3.1 (1992), multipágina y funcional ─────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   MS Sans Serif es bitmap y no libre: se usa como primera opción y cae a
   Tahoma/Arial. Windows 3.1 es PRE-95: nada de barra de tareas ni botón Inicio.
   Relieve 3D clásico con bordes de luz y sombra; barra de título azul marino
   LISA (sin degradado). */
:root{
  --sans:"MS Sans Serif","Segoe UI",Tahoma,Geneva,Arial,sans-serif;
  --face:#c0c0c0; --lit:#ffffff; --hl:#dfdfdf; --sh:#808080; --dk:#000000;
  --navy:#000080; --teal:#008080; --sel:#000080; --work:#9c9c9c;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--teal)}
body{font-family:var(--sans);font-size:12px;color:#000;min-height:100vh;position:relative;
  -webkit-font-smoothing:none;image-rendering:pixelated}

.desktop{min-height:100vh;padding:10px;position:relative;display:flex;justify-content:center;align-items:flex-start}

/* ventana (genérica): relieve 3D fino, gris */
.win{width:100%;background:var(--face);position:relative;z-index:2;display:flex;flex-direction:column;
  border:2px solid;border-color:var(--hl) var(--dk) var(--dk) var(--hl);
  box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--sh),1px 1px 0 var(--dk)}
.win.pm{max-width:760px;min-height:460px}
.win.app{max-width:880px}
.win.max{position:fixed;inset:8px;width:auto;max-width:none;margin:0;z-index:50}

/* barra de título: azul marino LISA, texto blanco */
.titlebar{height:20px;display:flex;align-items:center;gap:4px;padding:1px 2px;margin:2px;
  background:var(--navy);cursor:default;user-select:none}
.wtitle{color:#fff;font-weight:700;font-size:12px;flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.01em}

/* caja de menú de control (izquierda): cuadro con un guion */
.ctl{flex:none;width:18px;height:16px;background:var(--face);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;
  border:1px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.ctl:active,.ctl.on{border-color:var(--dk) var(--lit) var(--lit) var(--dk);box-shadow:inset 1px 1px 0 var(--sh)}
.ctl-bar{width:10px;height:3px;background:#000;border-top:1px solid var(--sh)}

/* botones minimizar (▼) / maximizar (▲): triángulos */
.wbtns{display:flex;gap:1px;flex:none}
.wb{width:18px;height:16px;background:var(--face);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;
  border:1px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.wb:active{border-color:var(--dk) var(--lit) var(--lit) var(--dk);box-shadow:inset 1px 1px 0 var(--sh)}
.tri{display:block;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent}
.tri.dn{border-top:6px solid #000}
.tri.up{border-bottom:6px solid #000}

/* barra de menús con aceleradores subrayados */
.menubar{display:flex;align-items:stretch;padding:0 2px 1px;margin:0 2px;background:var(--face);border-bottom:1px solid var(--sh);box-shadow:0 1px 0 var(--lit)}
.menu{position:relative}
.menu .mt{font-family:var(--sans);font-size:12px;background:none;border:1px solid transparent;cursor:default;padding:2px 9px;color:#000}
.menu .mt u{text-decoration:underline}
.menu.open .mt{background:var(--sel);color:#fff}
.menu .drop{position:absolute;top:100%;left:0;min-width:210px;display:none;background:var(--face);z-index:200;padding:2px;
  border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh),2px 2px 0 rgba(0,0,0,.4)}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;font-family:var(--sans);font-size:12px;padding:3px 22px;border:0;background:none;color:#000;text-decoration:none;cursor:default;white-space:nowrap}
.menu .drop a.on::before,.menu .drop button.chk.on::before{content:"\\2713\\00A0";margin-left:-14px}
.menu .drop a:hover,.menu .drop button:hover{background:var(--sel);color:#fff}
.menu .drop .sep{height:2px;margin:3px 2px;border-top:1px solid var(--sh);border-bottom:1px solid var(--lit)}

/* área de trabajo MDI (workspace gris oscuro, hundido) */
.mdi{position:relative;flex:1;margin:2px;min-height:360px;overflow:hidden;background:var(--work);
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh);box-shadow:inset 1px 1px 0 var(--dk)}

/* ventana-grupo (dentro del MDI) */
.group{position:absolute;background:var(--face);z-index:3;display:flex;flex-direction:column;
  border:2px solid;border-color:var(--hl) var(--dk) var(--dk) var(--hl);
  box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--sh)}
.group .gtitle{background:#b0b0b0}
.group.active{z-index:5}
.group.active .gtitle{background:var(--navy)}
.group.active .gname{color:#fff}
.gtitle{height:20px;display:flex;align-items:center;gap:4px;padding:1px 2px;cursor:default;user-select:none}
.gname{flex:1;text-align:center;font-weight:700;font-size:12px;color:#404040;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gbody{background:#fff;margin:2px;padding:8px 6px;display:flex;flex-wrap:wrap;gap:6px;min-height:92px;align-content:flex-start;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh);box-shadow:inset 1px 1px 0 var(--dk)}
.group.rolled .gbody{display:none}
.group.gmax{left:0!important;top:0!important;width:100%!important;height:100%}
.group.gmax .gbody{min-height:260px}

/* iconos de programa 32×32 con etiqueta centrada debajo */
.pIcon{display:flex;flex-direction:column;align-items:center;gap:2px;text-decoration:none;color:#000;width:74px;padding:4px 2px;cursor:default}
.pIc{width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:26px;line-height:1;
  background:#eee;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.pLb{font-size:11px;text-align:center;line-height:1.15;padding:0 2px;max-width:72px}
.pIcon.sel .pLb{background:var(--sel);color:#fff;outline:1px dotted #fff}
.pIcon.sel .pIc{outline:1px dotted var(--navy)}

/* accesorio Reloj */
.clockwin{position:absolute;width:150px;z-index:6;background:var(--face);
  border:2px solid;border-color:var(--hl) var(--dk) var(--dk) var(--hl);
  box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--sh),1px 1px 0 var(--dk)}
.clockwin .gtitle{background:var(--navy)}
.clockwin .gname{color:#fff}
.clockbody{background:#004000;margin:2px;padding:12px 6px;text-align:center;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh);box-shadow:inset 1px 1px 0 var(--dk)}
.clock{font-family:"Courier New",monospace;font-size:24px;font-weight:700;color:#4dff6a;letter-spacing:2px;text-shadow:0 0 6px rgba(77,255,106,.5)}

/* barra de estado de la ventana */
.statusbar{display:flex;gap:3px;margin:0 2px 2px;padding:1px}
.sb-cell{font-size:11px;color:#333;padding:2px 7px;background:var(--face);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.sb-cell.grow{flex:1}

/* contenido de las secciones (ventana de aplicación) */
.content{flex:1;margin:0 2px;background:#fff;padding:16px 18px 20px;min-height:380px;overflow:auto;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh);box-shadow:inset 1px 1px 0 var(--dk)}
.content h1{font-size:18px;color:var(--navy);margin-bottom:4px}
.lead{color:#222;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:14px;color:#fff;background:var(--navy);padding:3px 8px;margin:18px 0 10px}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.num{background:#efefef;text-align:center;padding:10px 6px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.num b{display:block;font-size:20px;color:var(--navy)}
.num span{font-size:11px;color:#555;display:block;margin-top:3px;line-height:1.3}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #d0d0d0}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:14px;color:var(--navy)}
.cmeta{color:#777;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a6a1a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:#efefef;padding:7px 11px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.fact .k{font-size:10px;text-transform:uppercase;color:#777;letter-spacing:.05em}
.fact .v{font-weight:700;color:#000}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:var(--navy)}
.list .r{font-weight:700;color:var(--navy)}.list .t{color:#555}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:#efefef;padding:11px;border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.panel h4{color:var(--navy);margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#000}
.gk{color:var(--navy);margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:var(--face);padding:1px 8px;font-size:12px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hob .hh{background:#efefef;padding:10px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.hob .hk{font-weight:700;color:var(--navy);margin-bottom:3px}.hob .hv{color:#555;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#000;font-size:12px;padding:5px 18px;background:var(--face);cursor:pointer;
  border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.btn:active{border-color:var(--dk) var(--lit) var(--lit) var(--dk)}
.loc{color:#777;margin-top:8px}
a{color:#0000c0}
.foot{margin-top:20px;border-top:1px solid #d0d0d0;padding-top:12px;color:#666;font-size:11px;line-height:1.6}

.deskfoot{max-width:760px;margin:10px auto 0;color:#cfeeee;font-size:11px;line-height:1.6;text-shadow:1px 1px 0 rgba(0,0,0,.35);padding:0 4px}
.deskfoot a{color:#fff}

.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:#ffffcc;color:#000;
  font-size:12px;padding:5px 12px;border:1px solid #000;opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:760px){
  .desktop{align-items:stretch}
  .mdi{min-height:0;overflow:visible;background:var(--work);padding:8px;display:flex;flex-direction:column;gap:10px}
  .group{position:static!important;width:auto!important;left:auto!important;top:auto!important}
  .clockwin{position:static;width:auto;margin-top:10px}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .deskfoot{max-width:none}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Reloj accesorio con hora real.
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes(),s=d.getSeconds();
    function p2(n){return (n<10?'0':'')+n;}
    var el=document.getElementById('clock'); if(el) el.textContent=p2(h)+':'+p2(m)+':'+p2(s);
  }
  tick(); setInterval(tick,1000);

  var win=document.getElementById('win');

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1700); }

  // Hacer ARRASTRABLE cualquier ventana por su barra de título (barra de la app
  // o de las ventanas-grupo). La barra puede ser .titlebar o [data-gtitle].
  function makeDraggable(handle, winEl, clampToParent){
    if(!handle||!winEl) return;
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    handle.addEventListener('pointerdown', function(e){
      if(e.target.closest('.wb')||e.target.closest('.ctl')) return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var parent=winEl.offsetParent||document.body;
      var pr=parent.getBoundingClientRect(), r=winEl.getBoundingClientRect();
      if(clampToParent){ ox=r.left-pr.left; oy=r.top-pr.top; winEl.style.position='absolute'; }
      else { ox=r.left; oy=r.top; winEl.style.position='fixed'; winEl.style.margin='0'; winEl.style.width=Math.min(r.width,window.innerWidth-12)+'px'; }
      winEl.style.left=ox+'px'; winEl.style.top=oy+'px';
      // traer al frente los grupos
      if(clampToParent){ document.querySelectorAll('.group').forEach(function(g){g.classList.remove('active');}); winEl.classList.add('active'); }
      try{handle.setPointerCapture(e.pointerId);}catch(_){}
    });
    handle.addEventListener('pointermove', function(e){
      if(!drag) return;
      var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      if(clampToParent){
        var parent=winEl.offsetParent||document.body;
        var maxX=parent.clientWidth-40, maxY=parent.clientHeight-20;
        nx=Math.max(-20,Math.min(nx,maxX)); ny=Math.max(0,Math.min(ny,maxY));
      } else {
        nx=Math.max(-40,Math.min(nx,window.innerWidth-80));
        ny=Math.max(0,Math.min(ny,window.innerHeight-60));
      }
      winEl.style.left=nx+'px'; winEl.style.top=ny+'px';
    });
    function end(e){ if(drag){drag=false; try{handle.releasePointerCapture(e.pointerId);}catch(_){}} }
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  // Ventana principal (app o Administrador de programas): arrastrable a pantalla.
  var tb=document.getElementById('titlebar');
  if(tb && win && !win.classList.contains('max')) makeDraggable(tb, win, false);

  // Ventanas-grupo y Reloj: arrastrables dentro de su contenedor.
  document.querySelectorAll('[data-group]').forEach(function(g){
    var h=g.querySelector('[data-gtitle]');
    var clamp = g.classList.contains('group'); // los grupos se mueven dentro del MDI
    makeDraggable(h, g, clamp);
  });

  // Botones minimizar (▼) / maximizar (▲) de cada ventana.
  document.querySelectorAll('.wmin').forEach(function(b){
    b.addEventListener('click', function(e){ e.stopPropagation();
      var g=b.closest('.group'); if(g){ g.classList.toggle('rolled'); return; }
      if(win){ win.style.display=(win.style.display==='none')?'':'none'; }
    });
  });
  document.querySelectorAll('.wmax').forEach(function(b){
    b.addEventListener('click', function(e){ e.stopPropagation();
      var g=b.closest('.group'); if(g){ g.classList.toggle('gmax'); return; }
      if(win){ var mx=win.classList.toggle('max'); if(mx){win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin='';} }
    });
  });

  // Caja de menú de control: clic abre un menú; doble clic cierra la ventana.
  document.querySelectorAll('.ctl').forEach(function(c){
    c.addEventListener('dblclick', function(e){ e.stopPropagation();
      var g=c.closest('.group'); if(g){ g.style.display='none'; return; }
      var cw=c.closest('.clockwin'); if(cw){ cw.style.display='none'; return; }
      window.location.href='/versions/';
    });
    c.addEventListener('click', function(e){ e.stopPropagation();
      var g=c.closest('.group'); var cw=c.closest('.clockwin');
      if(g){ toast('Men\\u00FA de control \\u2014 doble clic para cerrar el grupo'); return; }
      if(cw){ toast('Men\\u00FA de control \\u2014 doble clic para cerrar el Reloj'); return; }
      toast('Men\\u00FA de control \\u2014 doble clic para cerrar');
    });
  });

  // Iconos de programa: clic selecciona, doble clic abre.
  var icons=[].slice.call(document.querySelectorAll('.pIcon'));
  icons.forEach(function(ic){
    ic.addEventListener('click', function(e){ e.preventDefault();
      icons.forEach(function(x){x.classList.remove('sel');}); ic.classList.add('sel'); });
    ic.addEventListener('dblclick', function(e){ e.preventDefault();
      var ext=ic.getAttribute('target')==='_blank';
      if(ext) window.open(ic.getAttribute('href'),'_blank','noopener');
      else window.location.href=ic.getAttribute('href'); });
  });
  var mdi=document.getElementById('mdi');
  if(mdi) mdi.addEventListener('click', function(e){ if(e.target===mdi) icons.forEach(function(x){x.classList.remove('sel');}); });

  // Barra de menús FUNCIONAL (Archivo, Opciones, Ventana, Ayuda).
  var menus=[].slice.call(document.querySelectorAll('.menu[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var t=m.querySelector('.mt');
    t.addEventListener('click', function(e){ e.stopPropagation(); var was=m.classList.contains('open'); closeMenus(); if(!was) m.classList.add('open'); });
    t.addEventListener('mouseenter', function(){ if(menus.some(function(x){return x.classList.contains('open');})){ closeMenus(); m.classList.add('open'); } });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenus(); });

  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); closeMenus();
      var a=b.getAttribute('data-action');
      if(a==='close'){ window.location.href='/versions/'; }
      else if(a==='toggle'){ b.classList.toggle('on'); toast(b.textContent.trim()+(b.classList.contains('on')?': activado':': desactivado')); }
      else if(a==='arrange'){ toast('Iconos organizados'); }
      else if(a==='about'){ toast('Windows 3.1 (1992) \\u2014 portafolio de Iv\\u00E1n Santander'); }
      else if(a==='selectall'){ var c=document.getElementById('content'); if(c){ var r=document.createRange(); r.selectNodeContents(c); var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); } }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });

  // Barra de estado: "N objeto(s)".
  var n=document.querySelectorAll('.pIcon, #content a, #content .case, #content .num').length;
  var sc=document.getElementById('sbcount'); if(sc) sc.textContent=n+' objeto(s)';
})();
</script>`;
