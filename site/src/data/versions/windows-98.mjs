// @ts-check
/**
 * Renderizador de la versión «Windows 98» (1998) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como un escritorio de Windows 98: fondo teal (#008080), ventana
 * con el mismo relieve 3D gris (#c0c0c0) que Windows 95 pero con los detalles
 * propios de la evolución de 1998. Varias páginas con URL propia.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Windows 98» (Wikipedia): lanzado el 25 de junio de 1998; sucesor de
 * Windows 95 que fundió el escritorio con Internet Explorer 4 (shell «Active
 * Desktop»), añadió la barra Inicio rápido (Quick Launch) junto al botón Inicio
 * y generalizó la navegación con la barra de Dirección. UI en «MS Sans Serif»
 * (bitmap, no libre → fallback a Tahoma/Arial). Relieve 3D: luces
 * #dfdfdf/#ffffff arriba-izquierda, sombras #808080/#000 abajo-derecha.
 *
 * ── QUÉ DISTINGUE ESTE «98» DEL «95» (no es un clon) ──────────────────────────
 *  1. Barra «Inicio rápido» (Quick Launch) pegada al botón Inicio, con los iconos
 *     pequeños de «Mostrar escritorio», Internet Explorer (la «e») y Outlook
 *     Express, y separadores con relieve. Esto NO existía en 95.
 *  2. «Active Desktop» / estilo web: los iconos del escritorio y los enlaces del
 *     contenido se subrayan en azul al pasar el ratón (hover de un solo clic,
 *     cursor de mano), la gran novedad de 98 al integrar IE en el shell.
 *  3. Internet Explorer integrado: barra de «Dirección» con el logo de IE, campo
 *     editable con autocompletar (datalist de las rutas) y botón «Ir» que navega
 *     de verdad. En 95 la ruta era solo texto fijo.
 *  4. Bandeja (system tray) con icono de altavoz y de conexión de IE junto al
 *     reloj vivo.
 *  5. Menú Inicio con la franja vertical azul «Windows 98» (no «95»).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-98/';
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

/* ── Contenido por página (va dentro del área del «explorador») ─────────────── */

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

/* ── Chrome: banderita, iconos, IE, Quick Launch, menú Inicio, barra de menús ── */

const FLAG = `<svg class="flag" viewBox="0 0 16 15" width="16" height="15" aria-hidden="true"><g transform="skewX(-6)"><path d="M1 2h6v5H1z" fill="#ff3b30"/><path d="M8 2h7v5H8z" fill="#34c759"/><path d="M1 8h6v5H1z" fill="#007aff"/><path d="M8 8h7v5H8z" fill="#ffcc00"/></g></svg>`;

/* Logo de Internet Explorer (la «e» con la órbita amarilla), la cara de 98. */
const IE = `<svg class="ielogo" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><ellipse cx="8" cy="9.2" rx="7" ry="3.1" fill="none" stroke="#ffcf3f" stroke-width="1.5" transform="rotate(-20 8 9.2)"/><text x="8.2" y="12.2" font-family="Georgia,'Times New Roman',serif" font-size="12.5" font-weight="700" fill="#1569c7" text-anchor="middle">e</text></svg>`;

/* «Mostrar escritorio»: el blotter azul con lápiz del Quick Launch. */
const SHOWDESK = `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="2" y="3" width="10" height="11" rx="1" fill="#2a63c8" stroke="#163a84"/><path d="M4 5h6M4 7h6M4 9h4" stroke="#cfe0ff" stroke-width="1"/><path d="M12 10l3-3 1 1-3 3z" fill="#e8c23a" stroke="#8a6a12" stroke-width=".5"/></svg>`;

/* Outlook Express: el sobre con el «swoosh» azul. */
const OUTLOOK = `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="1" y="4" width="14" height="9" rx="1" fill="#fff" stroke="#8a8a8a"/><path d="M1.5 4.5L8 9l6.5-4.5" fill="none" stroke="#8a8a8a"/><path d="M0 12c3-1 4-5 8-5s5 4 8 5v4H0z" fill="#1569c7" opacity=".85"/></svg>`;

/* Iconos del escritorio (arriba-izquierda), con estilo web (subrayado al pasar). */
function deskIcons(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = [
    { href: url('trabajo'), ic: '&#128421;&#65039;', label: 'Mi PC' },
    { href: url('proyectos'), ic: '&#128193;', label: 'Mis documentos' },
    { href: url('sobre'), ic: '&#128100;', label: 'Sobre m&iacute;' },
    { href: url('contacto'), ic: '&#9993;&#65039;', label: 'Contacto' },
    { href: '/', ic: '&#127760;', label: 'Internet Explorer' },
    { href: '/versions/', ic: '&#128250;', label: 'Mis sitios de red' },
    { href: '/', ic: '&#128465;&#65039;', label: 'Papelera' },
  ];
  return `  <div class="dicons">
${items.map(i => `    <a class="dicon" href="${i.href}"><span class="di-ic">${i.ic}</span><span class="di-lb">${i.label}</span></a>`).join('\n')}
  </div>`;
}

function startMenu(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const prog = NAV.map(n => `      <a href="${url(n.path)}"><span class="ic">${n.icon}</span>${n.label}</a>`).join('\n');
  return `<div class="startmenu" id="startmenu" aria-hidden="true">
    <div class="sm-banner"><span>Windows<b>98</b></span></div>
    <div class="sm-list">
${prog}
      <div class="sm-sep"></div>
      <a href="/" class="sm-ie"><span class="ic ic-ie">${IE}</span>Internet Explorer</a>
      <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128279;</span>LinkedIn&hellip;</a>
      <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128187;</span>GitHub&hellip;</a>
      <a href="/versions/"><span class="ic">&#127760;</span>Otras versiones&hellip;</a>
      <div class="sm-sep"></div>
      <a href="/" class="sm-off"><span class="ic">&#9211;</span>Apagar&hellip;</a>
    </div>
  </div>`;
}

/** Barra de menús de la ventana (Archivo, Edición, Ver, Favoritos, Ayuda), FUNCIONAL. */
function menubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const ver = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `    <div class="menubar" id="menubar">
      <div class="menu" data-menu><button class="mt"><u>A</u>rchivo</button><div class="drop"><a href="${url('')}">Inicio</a><a href="/">Abrir sitio actual</a><div class="sep"></div><button data-action="close">Cerrar</button></div></div>
      <div class="menu" data-menu><button class="mt"><u>E</u>dici&oacute;n</button><div class="drop"><button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button></div></div>
      <div class="menu" data-menu><button class="mt"><u>V</u>er</button><div class="drop">${ver}</div></div>
      <div class="menu" data-menu><button class="mt">Fa<u>v</u>oritos</button><div class="drop"><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><div class="sep"></div><a href="/versions/">Todas las versiones</a><a href="/">Sitio actual</a></div></div>
      <div class="menu" data-menu><button class="mt">A<u>y</u>uda</button><div class="drop"><a href="${url('sobre')}">Acerca de esta versi&oacute;n</a><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a></div></div>
    </div>`;
}

/** Barra de Dirección con IE integrado: campo editable, autocompletar (datalist) y «Ir». */
function addressbar(/** @type {string} */ winTitle) {
  const opts = NAV.map(n => `<option value="C:\\Portafolio\\${(n.path || 'Inicio').toUpperCase()}">`).join('');
  return `    <div class="toolbar">
      <span class="tb-addr">Direcci&oacute;n</span>
      <label class="tb-field">${IE}<input id="addr" class="tb-input" type="text" value="C:\\Portafolio\\${esc(winTitle)}" spellcheck="false" aria-label="Direcci&oacute;n" list="addr-list"><span class="tb-arrow" aria-hidden="true"></span></label>
      <datalist id="addr-list">${opts}<option value="/versions/"><option value="https://ivansantander.com/"></datalist>
      <button class="tb-go" id="addr-go" type="button"><span class="go-ie">${IE}</span>Ir</button>
    </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE +
`<div class="desktop" id="desktop">
${deskIcons(p)}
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
${addressbar(winTitle)}
    <main class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;Windows 98&raquo;</b> (1998). Windows 98 sali&oacute; el 25 de junio de 1998 y fundi&oacute; el
        escritorio con <b>Internet Explorer</b> (shell &laquo;Active Desktop&raquo;): barra de <b>Inicio r&aacute;pido</b> junto al
        bot&oacute;n Inicio, navegaci&oacute;n estilo web con <b>subrayado al pasar</b> y barra de <b>Direcci&oacute;n</b>. Mantiene el
        relieve gris 3D y la tipograf&iacute;a MS Sans Serif de 95. La ventana se puede <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
    <div class="statusbar"><span class="sb-cell" id="sbcount"></span><span class="sb-cell grow"></span><span class="sb-cell sb-ie">${IE}&nbsp;Internet</span><span class="sb-cell">C:\\Portafolio</span></div>
  </div>
</div>

<div class="taskbar">
  <button class="startbtn" id="startbtn">${FLAG}<i>Inicio</i></button>
  <div class="quicklaunch" id="quicklaunch" title="Inicio r&aacute;pido">
    <button class="ql" id="ql-showdesk" title="Mostrar escritorio" aria-label="Mostrar escritorio">${SHOWDESK}</button>
    <a class="ql" id="ql-ie" href="/" title="Internet Explorer" aria-label="Internet Explorer">${IE}</a>
    <a class="ql" href="${url('contacto')}" title="Outlook Express" aria-label="Outlook Express">${OUTLOOK}</a>
  </div>
  <div class="ql-sep"></div>
  <div class="tasks"><button class="taskwin active" id="taskwin"><span class="wicon">&#128193;</span>${esc(winTitle)}</button></div>
  <div class="tray">
    <span class="tray-ic" title="Conexi&oacute;n de Internet Explorer" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="3" width="9" height="6" rx="1" fill="#1b4fa0" stroke="#0a2a66"/><rect x="2.5" y="4.2" width="6" height="3.6" fill="#7fb0ef"/><rect x="6" y="7" width="9" height="6" rx="1" fill="#1b4fa0" stroke="#0a2a66"/><rect x="7.5" y="8.2" width="6" height="3.6" fill="#7fb0ef"/></svg></span>
    <span class="tray-ic" title="Volumen" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M2 6h3l4-3v10l-4-3H2z" fill="#333"/><path d="M11 5c1.5 1.2 1.5 4.8 0 6" fill="none" stroke="#333" stroke-width="1.2"/></svg></span>
    <span class="clock" id="clock">12:00</span>
  </div>
</div>

${startMenu(p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-98',
  title: 'Windows 98 (1998) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows 98 (1998)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows 98)`, body: chrome(p, 'trabajo', `Mi PC — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows 98)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows 98)`, body: chrome(p, 'proyectos', `Mis documentos — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows 98)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/windows-98/ — Windows 98 (1998), multipágina y funcional ───────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   MS Sans Serif es bitmap y no libre: se usa como primera opción y cae a
   Tahoma/Arial. Relieve 3D clásico con bordes de luz y sombra.
   Novedades 98 frente a 95: Quick Launch, Active Desktop (estilo web con
   subrayado al pasar), IE integrado en la barra de Dirección. */
:root{
  --sans:"MS Sans Serif","Segoe UI",Tahoma,Geneva,Arial,sans-serif;
  --face:#c0c0c0; --lit:#ffffff; --hl:#dfdfdf; --sh:#808080; --dk:#000000;
  --navy1:#000083; --navy2:#1084d0; --teal:#008080; --sel:#000080; --web:#0066cc;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--teal)}
body{font-family:var(--sans);font-size:12px;color:#000;min-height:100vh;position:relative;padding-bottom:30px;
  -webkit-font-smoothing:none;image-rendering:pixelated}

/* relieve 3D reutilizable */
.out{border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl);box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.in{border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh);box-shadow:inset 1px 1px 0 var(--dk),inset -1px -1px 0 var(--lit)}

.desktop{min-height:calc(100vh - 30px);padding:8px;position:relative;display:flex;justify-content:center;align-items:flex-start}

/* iconos del escritorio — estilo web (Active Desktop): subrayan al pasar */
.dicons{position:absolute;top:10px;left:10px;display:flex;flex-direction:column;gap:14px;width:88px;z-index:1}
.dicon{display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;color:#fff;width:80px;padding:3px;cursor:pointer}
.di-ic{font-size:30px;line-height:1;filter:drop-shadow(1px 1px 0 rgba(0,0,0,.4))}
.di-lb{font-size:11px;text-align:center;text-shadow:1px 1px 0 #000;padding:1px 3px;line-height:1.2}
.dicon:hover .di-lb{text-decoration:underline;color:#cfe6ff}
.dicon.sel .di-lb{background:var(--sel);outline:1px dotted #fff;text-decoration:none;color:#fff}
.dicon.sel .di-ic{filter:drop-shadow(0 0 0 #000) brightness(.85) sepia(.3) hue-rotate(185deg)}

/* ventana */
.win{width:100%;max-width:880px;margin-top:4px;background:var(--face);
  border:2px solid;border-color:var(--hl) var(--dk) var(--dk) var(--hl);
  box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--sh),2px 2px 0 rgba(0,0,0,.35);
  display:flex;flex-direction:column;position:relative;z-index:2}
.win.max{position:fixed;inset:6px 6px 36px;width:auto;max-width:none;margin:0;border-radius:0;z-index:50}
.titlebar{height:22px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2px 2px 2px 3px;margin:2px;
  background:linear-gradient(90deg,var(--navy1),var(--navy2));cursor:default;user-select:none}
.wtitle{color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wicon{font-size:13px}
.wbtns{display:flex;gap:2px;flex:none}
.wb{width:18px;height:16px;background:var(--face);cursor:pointer;display:flex;align-items:center;justify-content:center;
  border:1px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.wb:active{border-color:var(--dk) var(--lit) var(--lit) var(--dk);box-shadow:inset -1px -1px 0 var(--hl),inset 1px 1px 0 var(--sh)}
.g-min{width:6px;height:2px;background:#000;margin-top:7px}
.g-max{width:9px;height:8px;border:1px solid #000;border-top-width:2px}
.g-close{width:8px;height:8px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:3px;top:-1px;width:1px;height:10px;background:#000}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

/* barra de menús */
.menubar{display:flex;align-items:stretch;padding:1px 2px;margin:0 2px;background:var(--face)}
.menu{position:relative}
.menu .mt{font-family:var(--sans);font-size:12px;background:none;border:1px solid transparent;cursor:default;padding:2px 7px;color:#000}
.menu .mt u{text-decoration:underline}
.menu.open .mt{background:var(--sel);color:#fff;border-color:transparent}
.menu .drop{position:absolute;top:100%;left:0;min-width:190px;display:none;background:var(--face);z-index:200;padding:2px;
  border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh),2px 2px 0 rgba(0,0,0,.4)}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;font-family:var(--sans);font-size:12px;padding:3px 20px;border:0;background:none;color:#000;text-decoration:none;cursor:default;white-space:nowrap}
.menu .drop a.on::before{content:"\\2713\\00A0";margin-left:-14px}
.menu .drop a:hover,.menu .drop button:hover{background:var(--sel);color:#fff}
.menu .drop .sep{height:2px;margin:3px 2px;border-top:1px solid var(--sh);border-bottom:1px solid var(--lit)}

/* barra de Dirección con IE integrado */
.toolbar{display:flex;align-items:center;gap:6px;margin:2px;padding:3px 4px;background:var(--face)}
.tb-addr{font-size:11px;color:#404040}
.tb-field{flex:1;display:flex;align-items:center;gap:5px;background:#fff;padding:1px 2px 1px 5px;min-width:0;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh);box-shadow:inset 1px 1px 0 var(--dk)}
.tb-field .ielogo{flex:none}
.tb-input{flex:1;min-width:0;border:0;outline:0;background:transparent;font-family:var(--sans);font-size:12px;color:#000;padding:2px 2px}
.tb-arrow{flex:none;width:16px;height:16px;position:relative;background:var(--face);
  border:1px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.tb-arrow::after{content:"";position:absolute;left:4px;top:6px;border:4px solid transparent;border-top-color:#000;border-bottom:0}
.tb-go{display:flex;align-items:center;gap:4px;font-family:var(--sans);font-size:12px;color:#000;padding:2px 10px;background:var(--face);cursor:pointer;
  border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.tb-go:active{border-color:var(--dk) var(--lit) var(--lit) var(--dk);box-shadow:inset 1px 1px 0 var(--sh)}
.go-ie{display:flex}

/* contenido */
.content{flex:1;margin:0 2px;background:#fff;padding:16px 18px 20px;min-height:380px;overflow:auto;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh);box-shadow:inset 1px 1px 0 var(--dk)}
.content h1{font-size:18px;color:var(--navy1);margin-bottom:4px}
.content .role{color:#555;margin-bottom:8px}
.lead{color:#222;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:14px;color:#fff;background:linear-gradient(90deg,var(--navy1),var(--navy2));padding:3px 8px;margin:18px 0 10px}
.welcome{background:#efefef;padding:12px 14px;margin-bottom:6px;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.welcome h1{color:var(--navy1)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.num{background:#efefef;text-align:center;padding:10px 6px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.num b{display:block;font-size:20px;color:var(--navy1)}
.num span{font-size:11px;color:#555;display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
/* tarjetas estilo web (Active Desktop): subrayan al pasar */
.card{display:block;background:#efefef;padding:10px 12px;text-decoration:none;color:#000;
  border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.card:hover b{text-decoration:underline}
.card:active{border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.card .ic{font-size:20px}
.card b{display:block;color:var(--web);margin:4px 0 2px}
.card .d{font-size:11px;color:#555}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #d0d0d0}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:14px;color:var(--navy1)}
.cmeta{color:#777;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a6a1a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:#efefef;padding:7px 11px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.fact .k{font-size:10px;text-transform:uppercase;color:#777;letter-spacing:.05em}
.fact .v{font-weight:700;color:#000}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:var(--navy2)}
.list .r{font-weight:700;color:var(--navy1)}.list .t{color:#555}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:#efefef;padding:11px;border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.panel h4{color:var(--navy1);margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#000}
.gk{color:var(--navy1);margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:var(--face);padding:1px 8px;font-size:12px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hob .hh{background:#efefef;padding:10px;border:2px solid;border-color:var(--hl) var(--sh) var(--sh) var(--hl)}
.hob .hk{font-weight:700;color:var(--navy1);margin-bottom:3px}.hob .hv{color:#555;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#000;font-size:12px;padding:5px 18px;background:var(--face);cursor:pointer;
  border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.btn:active{border-color:var(--dk) var(--lit) var(--lit) var(--dk)}
.loc{color:#777;margin-top:8px}
/* enlaces estilo web: azul y subrayado al pasar (Active Desktop) */
a{color:var(--web)}
.content a:hover{text-decoration:underline}
.foot{margin-top:20px;border-top:1px solid #d0d0d0;padding-top:12px;color:#666;font-size:11px;line-height:1.6}

/* barra de estado de la ventana */
.statusbar{display:flex;gap:3px;margin:0 2px 2px;padding:1px}
.sb-cell{font-size:11px;color:#333;padding:2px 7px;background:var(--face);
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.sb-cell.grow{flex:1}
.sb-ie{display:flex;align-items:center;gap:3px}
.sb-ie .ielogo{flex:none}

/* barra de tareas */
.taskbar{position:fixed;left:0;right:0;bottom:0;height:30px;z-index:60;display:flex;align-items:center;gap:3px;padding:2px 3px;
  background:var(--face);border-top:1px solid var(--lit);box-shadow:inset 0 1px 0 var(--hl)}
.startbtn{display:flex;align-items:center;gap:5px;cursor:pointer;color:#000;font-weight:700;font-size:12px;height:23px;padding:0 8px 0 5px;
  background:var(--face);border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh)}
.startbtn.on{border-color:var(--dk) var(--lit) var(--lit) var(--dk);box-shadow:inset 1px 1px 0 var(--sh)}
.startbtn i{font-style:normal}
.flag{flex:none}
/* Inicio rápido (Quick Launch): la novedad de 98 junto al botón Inicio */
.quicklaunch{display:flex;align-items:center;gap:1px;height:23px;padding:0 2px;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.ql{width:22px;height:19px;display:flex;align-items:center;justify-content:center;cursor:pointer;background:var(--face);
  border:1px solid transparent;text-decoration:none}
.ql:hover{border-color:var(--lit) var(--sh) var(--sh) var(--lit)}
.ql:active{border-color:var(--sh) var(--lit) var(--lit) var(--sh)}
.ql-sep{width:3px;align-self:stretch;margin:3px 1px;border-left:1px solid var(--sh);border-right:1px solid var(--lit)}
.tasks{display:flex;align-items:center;gap:4px;flex:1;padding:0 3px}
.taskwin{display:flex;align-items:center;gap:6px;color:#000;font-size:12px;height:23px;padding:0 9px;cursor:pointer;max-width:200px;
  overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:var(--face);
  border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit)}
.taskwin.active{border-color:var(--dk) var(--lit) var(--lit) var(--dk);box-shadow:inset 1px 1px 0 var(--sh);
  background:repeating-conic-gradient(#c0c0c0 0% 25%,#b8b8b8 0% 50%) 0/4px 4px;font-weight:700}
.tray{display:flex;align-items:center;gap:7px;height:23px;padding:0 9px;
  border:2px solid;border-color:var(--sh) var(--hl) var(--hl) var(--sh)}
.tray-ic{display:flex;align-items:center}
.clock{font-size:12px;color:#000}

/* menú inicio */
.startmenu{position:fixed;left:3px;bottom:30px;z-index:70;width:260px;display:none;background:var(--face);
  border:2px solid;border-color:var(--lit) var(--dk) var(--dk) var(--lit);box-shadow:inset 1px 1px 0 var(--hl),inset -1px -1px 0 var(--sh),2px 2px 0 rgba(0,0,0,.4)}
.startmenu.on{display:flex}
.sm-banner{width:30px;flex:none;background:linear-gradient(#0a0a60,#1a3d9c);position:relative}
.sm-banner span{position:absolute;bottom:10px;left:50%;transform:translateX(-50%) rotate(-90deg);transform-origin:center;
  white-space:nowrap;color:#c7c7d8;font-size:17px;letter-spacing:.02em}
.sm-banner b{color:#fff;font-weight:700;margin-left:4px}
.sm-list{flex:1;padding:2px}
.sm-list a{display:flex;align-items:center;gap:10px;padding:5px 8px;text-decoration:none;color:#000;font-size:12px}
.sm-list a:hover{background:var(--sel);color:#fff}
.sm-list .ic{font-size:17px;width:20px;text-align:center}
.sm-list .ic-ie{display:flex;align-items:center;justify-content:center}
.sm-sep{height:2px;margin:3px 2px;border-top:1px solid var(--sh);border-bottom:1px solid var(--lit)}

.toast{position:fixed;bottom:42px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:#ffffcc;color:#000;
  font-size:12px;padding:5px 12px;border:1px solid #000;opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:720px){
  .dicons{position:static;flex-direction:row;flex-wrap:wrap;width:auto;margin-bottom:8px;gap:6px}
  .desktop{flex-direction:column;align-items:stretch}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .startmenu{width:84vw}
  .toolbar{flex-wrap:wrap}
  .tb-addr{display:none}
  .quicklaunch .ql:last-child{display:none}
  .sb-ie{display:none}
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
  var sm=document.getElementById('startmenu');
  var sb=document.getElementById('startbtn');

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

  // Menú Inicio.
  function toggleStart(e){ e.stopPropagation(); var open=sm.classList.toggle('on'); sb.classList.toggle('on',open); if(open)blip(760,0.05); }
  if(sb) sb.addEventListener('click', toggleStart);
  document.addEventListener('click', function(){ sm.classList.remove('on'); sb.classList.remove('on'); });
  if(sm) sm.addEventListener('click', function(e){ e.stopPropagation(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ sm.classList.remove('on'); sb.classList.remove('on'); } });

  // Controles de ventana.
  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max'), tw=document.getElementById('taskwin');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  function minimize(){ win.style.display = (win.style.display==='none') ? '' : 'none'; }
  if(mi) mi.addEventListener('click', minimize);
  if(tw) tw.addEventListener('click', minimize);
  if(mx) mx.addEventListener('click', function(){ var mxd=win.classList.toggle('max'); if(mxd){win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin='';} });

  // Inicio rápido (Quick Launch): «Mostrar escritorio» minimiza/restaura la ventana.
  var sd=document.getElementById('ql-showdesk');
  if(sd) sd.addEventListener('click', function(){ minimize(); blip(600,0.03,0.02); });

  // Ventana ARRASTRABLE por la barra de título.
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.wb'))return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px';
      win.style.width=Math.min(r.width,window.innerWidth-8)+'px';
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

  // Iconos de escritorio: clic selecciona (estilo web + subrayado al pasar por CSS), doble clic abre.
  var dicons=[].slice.call(document.querySelectorAll('.dicon'));
  dicons.forEach(function(d){
    d.addEventListener('click', function(e){
      e.preventDefault();
      dicons.forEach(function(x){x.classList.remove('sel');});
      d.classList.add('sel'); blip(520,0.03,0.02);
    });
    d.addEventListener('dblclick', function(e){ e.preventDefault(); window.location.href=d.getAttribute('href'); });
  });
  document.getElementById('desktop').addEventListener('click', function(e){
    if(e.target.id==='desktop') dicons.forEach(function(x){x.classList.remove('sel');});
  });

  // Barra de Dirección con IE integrado: «Ir» navega (autocompletar por datalist).
  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }
  var addr=document.getElementById('addr'), go=document.getElementById('addr-go');
  var routes={'inicio':'${url('')}','trabajo':'${url('trabajo')}','sobre':'${url('sobre')}','sobre m':'${url('sobre')}','proyectos':'${url('proyectos')}','contacto':'${url('contacto')}'};
  function navigate(){
    var v=(addr.value||'').trim();
    if(!v){ toast('Escribe una direcci\\u00F3n'); return; }
    if(/^(https?:)?\\//.test(v)){ window.location.href=v; return; }
    var key=v.replace(/^.*\\\\/,'').toLowerCase().replace(/\\s+/g,' ').trim();
    for(var k in routes){ if(key.indexOf(k)===0){ window.location.href=routes[k]; return; } }
    toast('No se encuentra: '+v);
  }
  if(go) go.addEventListener('click', navigate);
  if(addr){
    addr.addEventListener('focus', function(){ addr.select(); });
    addr.addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); navigate(); } });
  }

  // Barra de menús FUNCIONAL (Archivo, Edición, Ver, Favoritos, Ayuda).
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

  // Barra de estado: "N objeto(s)".
  var n=document.querySelectorAll('#content a, #content .case, #content .num').length;
  var sc=document.getElementById('sbcount'); if(sc) sc.textContent=n+' objeto(s)';
})();
</script>`;
