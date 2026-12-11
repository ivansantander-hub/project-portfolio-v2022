// @ts-check
/**
 * Renderizador de la versión «GNOME 2» (~2004, escritorio Linux) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como un escritorio GNOME 2 con el tema Clearlooks: fondo azul
 * sobrio, DOS paneles (la seña de GNOME 2) — el SUPERIOR con los menús
 * «Aplicaciones / Lugares / Sistema» a la izquierda y, a la derecha, reloj con
 * fecha + iconos de notificación y sonido; el INFERIOR con el botón «mostrar
 * escritorio», la lista de ventanas, el paginador de espacios de trabajo y la
 * papelera. Ventana Metacity con barra de título GRIS (no azul intenso),
 * botones redondeados min/max/cerrar a la derecha y, para el contenido, el
 * gestor de archivos Nautilus con su barra de ruta por botones (breadcrumb de
 * pastillas). VENTANA ARRASTRABLE por la barra de título, reloj vivo y
 * paginador funcional. Varias páginas con URL propia.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «GNOME» y «GNOME 2» (Wikipedia). GNOME 2 (serie 2002–2011) adoptó el
 * gestor de ventanas Metacity y el tema Clearlooks; GNOME 2.6 (marzo de 2004)
 * estrenó el Nautilus «espacial» y el menú de tres partes
 * «Aplicaciones / Lugares / Sistema». La disposición clásica son dos paneles
 * (superior e inferior). Tipografía «Sans» (bitstream/DejaVu Sans; aquí
 * system-ui / «DejaVu Sans» / Verdana con fallback).
 *
 * ── Qué lo distingue de la versión KDE ──────────────────────────────────────
 * KDE 3 (~2004) usa UN solo panel (el Kicker, abajo), un botón «K» que abre un
 * menú único y el tema Keramik de AZUL brillante y relieve plástico. GNOME 2 es
 * lo contrario y por eso aquí se nota: DOS paneles (arriba y abajo), los TRES
 * menús «Aplicaciones / Lugares / Sistema» repartidos en el panel superior (no
 * un menú único), y el tema Clearlooks de GRIS CLARO con degradados suaves y un
 * acento azul discreto; las barras de título de las ventanas (Metacity) son
 * grises, no azul intenso. El contenido va en Nautilus con barra de ruta de
 * pastillas, no en una ventana Konqueror.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/gnome-2/';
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

/* ── Contenido por página (va dentro del área de Nautilus) — idéntico al molde ─ */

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

/* ── Chrome: paneles, menús Aplicaciones/Lugares/Sistema, Nautilus ──────────── */

/** El pie del foot "huella" de GNOME, dibujado por código. */
const FOOT = `<svg class="gfoot" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><g fill="#3465a4"><ellipse cx="7" cy="10.5" rx="4.4" ry="4"/><circle cx="3.2" cy="4.4" r="1.5"/><circle cx="6.1" cy="3" r="1.6"/><circle cx="9.3" cy="3.3" r="1.6"/><circle cx="12" cy="5" r="1.4"/></g></svg>`;

/** Los TRES menús del panel superior: Aplicaciones, Lugares, Sistema. FUNCIONALES. */
function topMenus(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const apps = NAV.filter(n => n.path !== '').map(n =>
    `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}><span class="mi">${n.icon}</span>${n.label}</a>`).join('');
  return `    <div class="gmenu" data-menu><button class="mt">${FOOT}Aplicaciones</button><div class="drop">${apps}<div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="mi">&#128279;</span>LinkedIn&hellip;</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="mi">&#128187;</span>GitHub&hellip;</a></div></div>
    <div class="gmenu" data-menu><button class="mt">Lugares</button><div class="drop"><a href="${url('')}"${active === '' ? ' class="on"' : ''}><span class="mi">&#127968;</span>Carpeta personal</a><a href="${url('proyectos')}"><span class="mi">&#128193;</span>Proyectos</a><div class="sep"></div><a href="/versions/"><span class="mi">&#127760;</span>Otras versiones</a><a href="/"><span class="mi">&#128187;</span>ivansantander.com</a></div></div>
    <div class="gmenu" data-menu><button class="mt">Sistema</button><div class="drop"><a href="${url('sobre')}"><span class="mi">&#128295;</span>Acerca de esta versi&oacute;n</a><button data-action="copylink"><span class="mi">&#128279;</span>Copiar direcci&oacute;n</button><div class="sep"></div><a href="/versions/"><span class="mi">&#9211;</span>Cerrar sesi&oacute;n (salir)</a></div></div>`;
}

/** Barra de ruta de Nautilus: pastillas navegables (breadcrumb). */
function pathbar(/** @type {string} */ active) {
  const cur = NAV.find(n => n.path === active);
  const home = `<a class="crumb${active === '' ? ' cur' : ''}" href="${url('')}"><span class="mi">&#127968;</span>${active === '' ? 'Carpeta personal' : 'ivan'}</a>`;
  if (active === '') return `    <div class="pathbar">${home}</div>`;
  return `    <div class="pathbar">${home}<span class="crsep">&#9656;</span><a class="crumb cur" href="${url(active)}">${cur ? cur.label : esc(active)}</a></div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE +
`<div class="gpanel top">
  <div class="menus">
${topMenus(active, p)}
  </div>
  <div class="tray">
    <button class="trbtn" id="snd" title="Volumen" aria-label="Volumen">&#128266;</button>
    <button class="trbtn" title="Notificaciones" aria-label="Notificaciones">&#9993;&#65039;</button>
    <span class="clock" id="clock">00:00</span>
  </div>
</div>

<div class="desktop" id="desktop">
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <span class="wtitle"><span class="wicon">&#128193;</span>${esc(winTitle)}</span>
      <span class="wbtns">
        <button class="wb" id="wb-min" title="Minimizar" aria-label="Minimizar"><span class="g-min"></span></button>
        <button class="wb" id="wb-max" title="Maximizar" aria-label="Maximizar"><span class="g-max"></span></button>
        <button class="wb close" id="wb-close" title="Cerrar" aria-label="Cerrar"><span class="g-close"></span></button>
      </span>
    </div>
    <div class="nautbar">
${pathbar(active)}
    </div>
    <main class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;GNOME 2&raquo;</b> (~2004). GNOME 2 adopt&oacute; el gestor de ventanas <b>Metacity</b> y el tema
        <b>Clearlooks</b> (gris claro con acento azul); su disposici&oacute;n cl&aacute;sica son <b>dos paneles</b> y, desde GNOME 2.6
        (marzo de 2004), el men&uacute; de tres partes <b>Aplicaciones / Lugares / Sistema</b> y el Nautilus &laquo;espacial&raquo; con
        barra de ruta por botones. La ventana se puede <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
  </div>
</div>

<div class="gpanel bottom">
  <button class="showdesk" id="showdesk" title="Mostrar el escritorio" aria-label="Mostrar el escritorio">&#128421;&#65039;</button>
  <div class="winlist"><button class="winbtn active" id="winbtn"><span class="wicon">&#128193;</span>${esc(winTitle)}</button></div>
  <div class="pager" id="pager" role="group" aria-label="Espacios de trabajo">
    <button class="wsp active" data-ws="1" title="Espacio 1" aria-label="Espacio 1"></button>
    <button class="wsp" data-ws="2" title="Espacio 2" aria-label="Espacio 2"></button>
    <button class="wsp" data-ws="3" title="Espacio 3" aria-label="Espacio 3"></button>
    <button class="wsp" data-ws="4" title="Espacio 4" aria-label="Espacio 4"></button>
  </div>
  <a class="trash" href="/" title="Papelera">&#128465;&#65039;</a>
</div>

<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'gnome-2',
  title: 'GNOME 2 (~2004) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — GNOME 2 (~2004)`, body: chrome(p, '', `${p.profile.name} — Carpeta personal`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (GNOME 2)`, body: chrome(p, 'trabajo', `Trabajo — ${p.profile.name}`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (GNOME 2)`, body: chrome(p, 'sobre', `Sobre mí — ${p.profile.name}`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (GNOME 2)`, body: chrome(p, 'proyectos', `Proyectos — ${p.profile.name}`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (GNOME 2)`, body: chrome(p, 'contacto', `Contacto — ${p.profile.name}`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/gnome-2/ — GNOME 2 (~2004), Clearlooks, multipágina y funcional ─
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   DOS paneles + menús Aplicaciones/Lugares/Sistema + tema Clearlooks (gris claro,
   acento azul discreto, barras de título grises de Metacity). Tipografía Sans:
   DejaVu Sans no siempre está, se usa system-ui/Verdana de respaldo. */
:root{
  --sans:system-ui,"DejaVu Sans","Bitstream Vera Sans",Verdana,"Segoe UI",sans-serif;
  /* Clearlooks: grises cálidos claros y un acento azul Tango sobrio */
  --face:#ece9e3; --face-lo:#d6d2ca; --face-hi:#f7f6f3; --line:#9b968c;
  --line-lo:#8a857b; --text:#1d1b17; --muted:#5f5b53;
  --blue:#3465a4; --blue-lo:#2a5489; --sel:#4a6fa5; --sel-lo:#3a5c90;
  --panel1:#efedea; --panel2:#d3cfc7;
  --bgtop:#5b7fa6; --bgbot:#39597e;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#3f5f84}
body{font-family:var(--sans);font-size:13px;color:var(--text);min-height:100vh;position:relative;
  padding-top:28px;padding-bottom:30px;
  background:linear-gradient(180deg,var(--bgtop),var(--bgbot));background-attachment:fixed}

/* ── Paneles (la seña de GNOME 2: dos, arriba y abajo) ─────────────────────── */
.gpanel{position:fixed;left:0;right:0;z-index:60;display:flex;align-items:stretch;height:28px;
  background:linear-gradient(180deg,var(--panel1),var(--panel2));
  border-bottom:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.4) inset}
.gpanel.top{top:0}
.gpanel.bottom{bottom:0;top:auto;height:30px;border-bottom:0;border-top:1px solid var(--line);
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset}
.menus{display:flex;align-items:stretch}
.gmenu{position:relative;display:flex}
.gmenu .mt{display:flex;align-items:center;gap:5px;font-family:var(--sans);font-size:13px;color:var(--text);
  background:none;border:1px solid transparent;cursor:default;padding:1px 9px;line-height:1}
.gmenu.open .mt,.gmenu .mt:hover{background:var(--sel);color:#fff;border-color:var(--sel-lo);border-radius:3px}
.gfoot{vertical-align:middle;flex:none}
.gmenu.open .mt .gfoot g,.gmenu .mt:hover .gfoot g{fill:#fff}
.gmenu .drop{position:absolute;top:100%;left:0;min-width:210px;display:none;z-index:200;padding:3px;
  background:var(--face);border:1px solid var(--line-lo);border-radius:0 0 4px 4px;
  box-shadow:0 4px 12px rgba(0,0,0,.35)}
.gmenu.open .drop{display:block}
.gmenu .drop a,.gmenu .drop button{display:flex;align-items:center;gap:9px;width:100%;text-align:left;
  font-family:var(--sans);font-size:13px;padding:5px 12px;border:0;background:none;color:var(--text);
  text-decoration:none;cursor:default;white-space:nowrap;border-radius:3px}
.gmenu .drop a.on{font-weight:700}
.gmenu .drop a:hover,.gmenu .drop button:hover{background:var(--sel);color:#fff}
.gmenu .drop .mi{width:18px;text-align:center;font-size:14px;flex:none}
.gmenu .drop .sep{height:1px;margin:4px 6px;background:var(--line);box-shadow:0 1px 0 var(--face-hi)}

.tray{margin-left:auto;display:flex;align-items:center;gap:4px;padding:0 8px}
.trbtn{background:none;border:1px solid transparent;cursor:default;font-size:14px;line-height:1;padding:2px 4px;border-radius:3px;color:var(--text)}
.trbtn:hover{background:rgba(255,255,255,.5);border-color:var(--line)}
.clock{font-size:12px;color:var(--text);padding:0 6px 0 4px;white-space:nowrap}

/* ── Escritorio y ventana (Metacity + Nautilus) ───────────────────────────── */
.desktop{min-height:calc(100vh - 58px);display:flex;justify-content:center;align-items:flex-start;padding:20px 14px}
.win{width:100%;max-width:900px;background:var(--face);border:1px solid var(--line-lo);border-radius:6px 6px 4px 4px;
  box-shadow:0 14px 40px rgba(0,0,0,.4);display:flex;flex-direction:column;position:relative;overflow:hidden}
.win.max{position:fixed;inset:34px 8px 38px;width:auto;max-width:none;z-index:50}

/* barra de título Metacity: GRIS con degradado suave (no azul), botones a la derecha */
.titlebar{height:26px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 5px 0 9px;cursor:default;user-select:none;
  background:linear-gradient(180deg,#f3f1ee,#dedacf 55%,#d2cdc2);border-bottom:1px solid var(--line)}
.wtitle{color:#201e18;font-weight:700;font-size:12.5px;display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wicon{font-size:13px}
.wbtns{display:flex;gap:4px;flex:none}
.wb{width:18px;height:18px;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(180deg,var(--face-hi),var(--face-lo));border:1px solid var(--line)}
.wb:hover{background:linear-gradient(180deg,#ffffff,#e5e1d9)}
.wb:active{background:linear-gradient(180deg,#d6d2ca,#e8e5de)}
.wb.close:hover{background:linear-gradient(180deg,#f0a28f,#d6513a);border-color:#b23a26}
.wb.close:hover .g-close::before,.wb.close:hover .g-close::after{background:#fff}
.g-min{width:7px;height:2px;background:#2a2824;margin-top:7px}
.g-max{width:9px;height:8px;border:1.5px solid #2a2824}
.g-close{width:9px;height:9px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:4px;top:0;width:1.5px;height:10px;background:#2a2824;border-radius:1px}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

/* barra de Nautilus con la ruta por pastillas */
.nautbar{background:linear-gradient(180deg,#f4f2ef,#e5e1d9);border-bottom:1px solid var(--line);padding:5px 8px}
.pathbar{display:flex;align-items:center;gap:3px;flex-wrap:wrap}
.crumb{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:var(--text);text-decoration:none;
  padding:3px 10px;border-radius:4px;border:1px solid var(--line);
  background:linear-gradient(180deg,var(--face-hi),var(--face-lo))}
.crumb:hover{background:linear-gradient(180deg,#ffffff,#e9e5dd)}
.crumb.cur{background:linear-gradient(180deg,#dfe8f4,#c4d5ec);border-color:var(--blue);color:var(--blue-lo);font-weight:700}
.crumb .mi{font-size:13px}
.crsep{color:var(--muted);font-size:11px;padding:0 1px}

/* contenido (panel blanco de Nautilus) */
.content{flex:1;background:#fff;padding:18px 22px 22px;min-height:380px;overflow:auto}
.content h1{font-size:19px;color:var(--blue-lo);margin-bottom:4px;font-weight:700}
.content .role{color:var(--muted);margin-bottom:8px}
.lead{color:#2b2a25;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:14px;color:var(--blue-lo);margin:20px 0 9px;padding-bottom:4px;border-bottom:1px solid #d8e0ec}
.welcome{background:linear-gradient(180deg,#f4f7fb,#e9eff8);border:1px solid #cdd8ea;border-radius:5px;padding:13px 15px}
.welcome h1{color:var(--blue-lo)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.num{background:linear-gradient(180deg,#f7f6f3,#eceae4);border:1px solid #d6d2ca;border-radius:5px;text-align:center;padding:11px 7px}
.num b{display:block;font-size:21px;color:var(--blue)}
.num span{font-size:11px;color:var(--muted);display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.card{display:block;background:#fff;border:1px solid #d6d2ca;border-radius:5px;padding:11px 13px;text-decoration:none;color:var(--text)}
.card:hover{background:#f6f8fc;border-color:#9fb6d8}
.card .ic{font-size:20px}
.card b{display:block;color:var(--blue-lo);margin:4px 0 2px}
.card .d{font-size:11px;color:var(--muted)}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #e6e4df}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;border:1px solid #b7b2a8;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:15px;color:var(--blue-lo)}
.cmeta{color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#2a6a2a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:linear-gradient(180deg,#f7f6f3,#eceae4);border:1px solid #d6d2ca;border-radius:5px;padding:7px 11px}
.fact .k{font-size:10px;text-transform:uppercase;color:var(--muted);letter-spacing:.05em}
.fact .v{font-weight:700;color:var(--text)}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:var(--blue)}
.list .r{font-weight:700;color:var(--blue-lo)}.list .t{color:var(--muted)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:linear-gradient(180deg,#f7f6f3,#eceae4);border:1px solid #d6d2ca;border-radius:5px;padding:11px}
.panel h4{color:var(--blue-lo);margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:var(--text)}
.gk{color:var(--blue-lo);margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:linear-gradient(180deg,var(--face-hi),var(--face-lo));border:1px solid #c7c2b8;border-radius:3px;padding:1px 8px;font-size:12px;color:var(--text)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.hob .hh{background:linear-gradient(180deg,#f7f6f3,#eceae4);border:1px solid #d6d2ca;border-radius:5px;padding:10px}
.hob .hk{font-weight:700;color:var(--blue-lo);margin-bottom:3px}.hob .hv{color:var(--muted);font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:var(--text);font-size:13px;padding:6px 18px;cursor:pointer;border-radius:4px;
  background:linear-gradient(180deg,var(--face-hi),var(--face-lo));border:1px solid var(--line)}
.btn:hover{background:linear-gradient(180deg,#ffffff,#e9e5dd);border-color:var(--blue)}
.btn:active{background:linear-gradient(180deg,#d6d2ca,#e8e5de)}
.loc{color:var(--muted);margin-top:8px}
a{color:var(--blue)}
.foot{margin-top:20px;border-top:1px solid #e6e4df;padding-top:12px;color:var(--muted);font-size:11px;line-height:1.6}

/* ── Panel inferior: mostrar escritorio, lista de ventanas, paginador, papelera ─ */
.showdesk{flex:none;background:linear-gradient(180deg,var(--face-hi),var(--face-lo));border:1px solid var(--line);cursor:default;
  font-size:14px;line-height:1;padding:0 8px;margin:3px 0 3px 4px;border-radius:4px;color:var(--text)}
.showdesk:hover{background:linear-gradient(180deg,#ffffff,#e5e1d9)}
.winlist{flex:1;display:flex;align-items:center;padding:3px 6px;gap:5px;min-width:0}
.winbtn{display:flex;align-items:center;gap:7px;color:var(--text);font-size:12.5px;cursor:default;max-width:280px;
  overflow:hidden;white-space:nowrap;text-overflow:ellipsis;padding:3px 11px;border-radius:4px;border:1px solid var(--line);
  background:linear-gradient(180deg,var(--face-hi),var(--face-lo))}
.winbtn.active{background:linear-gradient(180deg,#e6ecf6,#cfdaec);border-color:var(--blue);font-weight:700}
.pager{display:flex;align-items:center;gap:3px;padding:0 6px;flex:none}
.wsp{width:22px;height:16px;border:1px solid var(--line-lo);border-radius:2px;cursor:default;padding:0;
  background:linear-gradient(180deg,#cfd6e0,#b7c0ce)}
.wsp.active{background:linear-gradient(180deg,#dfe8f4,#9db7dc);border-color:var(--blue);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5)}
.wsp:hover{border-color:var(--blue)}
.trash{flex:none;text-decoration:none;font-size:15px;line-height:1;padding:0 10px;margin-right:4px;border-radius:4px;color:var(--text)}
.trash:hover{background:rgba(255,255,255,.45)}

.toast{position:fixed;bottom:40px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;
  background:rgba(30,28,24,.9);color:#fff;font-size:12px;padding:7px 15px;border-radius:5px;opacity:0;pointer-events:none;
  transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:720px){
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .clock{max-width:92px;overflow:hidden;text-overflow:ellipsis}
  .winbtn{max-width:40vw}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Reloj vivo con fecha, al estilo GNOME 2 (p. ej. "mié 10 dic, 14:30").
  var DW=['dom','lun','mar','mié','jue','vie','sáb'];
  var MO=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=(h<10?'0':'')+h,mm=(m<10?'0':'')+m;
    var s=DW[d.getDay()]+' '+d.getDate()+' '+MO[d.getMonth()]+', '+hh+':'+mm;
    var el=document.getElementById('clock'); if(el) el.textContent=s;
  }
  tick(); setInterval(tick,20000);

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }

  var win=document.getElementById('win');

  // Menús del panel superior (Aplicaciones / Lugares / Sistema), FUNCIONALES.
  var menus=[].slice.call(document.querySelectorAll('.gmenu[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var t=m.querySelector('.mt');
    t.addEventListener('click', function(e){ e.stopPropagation(); var was=m.classList.contains('open'); closeMenus(); if(!was) m.classList.add('open'); });
    t.addEventListener('mouseenter', function(){ if(menus.some(function(x){ return x.classList.contains('open'); })){ closeMenus(); m.classList.add('open'); } });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenus(); });

  // Acciones de los menús (copiar dirección).
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault(); closeMenus();
      var a=b.getAttribute('data-action');
      if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });

  // Controles de la ventana (Metacity): minimizar, maximizar, cerrar.
  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max');
  var wbtn=document.getElementById('winbtn'), sd=document.getElementById('showdesk');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  function minimize(){ if(win) win.style.display = (win.style.display==='none') ? '' : 'none'; }
  if(mi) mi.addEventListener('click', minimize);
  if(wbtn) wbtn.addEventListener('click', minimize);
  if(sd) sd.addEventListener('click', minimize);
  if(mx) mx.addEventListener('click', function(){ if(!win)return; var m=win.classList.toggle('max');
    if(m){win.style.left='';win.style.top='';win.style.width='';win.style.position='';} });

  // Paginador de espacios de trabajo (cosmético, FUNCIONAL al clic).
  var wsps=[].slice.call(document.querySelectorAll('.wsp'));
  wsps.forEach(function(w){ w.addEventListener('click', function(){
    wsps.forEach(function(x){ x.classList.remove('active'); }); w.classList.add('active');
    toast('Espacio de trabajo '+w.getAttribute('data-ws'));
  }); });

  // Icono de sonido: alterna mudo (cosmético).
  var snd=document.getElementById('snd');
  if(snd) snd.addEventListener('click', function(){
    var on=snd.textContent.trim()==='\\uD83D\\uDD08';
    snd.textContent= on ? '\\uD83D\\uDD07' : '\\uD83D\\uDD08';
  });

  // Ventana ARRASTRABLE por la barra de título.
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.wb'))return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px';
      win.style.width=Math.min(r.width,window.innerWidth-16)+'px';
      try{tb.setPointerCapture(e.pointerId);}catch(_){}
    });
    tb.addEventListener('pointermove', function(e){
      if(!drag)return;
      var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(-40,Math.min(nx,window.innerWidth-80));
      ny=Math.max(28,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{tb.releasePointerCapture(e.pointerId);}catch(_){}} }
    tb.addEventListener('pointerup', endDrag);
    tb.addEventListener('pointercancel', endDrag);
  }
})();
</script>`;
