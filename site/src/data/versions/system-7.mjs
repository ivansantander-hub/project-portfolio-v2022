// @ts-check
/**
 * Renderizador de la versión «Mac System 7 / Platinum» (1991) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como un Macintosh con System 7: barra de menús GLOBAL fija arriba
 * (blanca, con la línea negra fina abajo) con el menú Apple (manzana de colores),
 * Archivo, Edición, Ver, Especial y Ayuda; reloj vivo con formato Mac a la derecha.
 * Escritorio gris con el patrón clásico de puntos (desktop pattern), icono
 * «Macintosh HD» arriba-derecha y la Papelera abajo-derecha. Ventana estilo
 * Platinum: barra de título con RAYAS horizontales (pinstripes) cuando está
 * activa, close box cuadrado a la IZQUIERDA, zoom box a la derecha, título
 * centrado en negrita, borde negro 1px. La ventana se ARRASTRA por su barra de
 * título y se pliega (windowshade) con doble clic. Varias páginas con URL propia.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «System 7» (Wikipedia): lanzado el 13 de mayo de 1991; introdujo el
 * color en el Finder, los alias, el menú Apple personalizable y el globo de ayuda.
 * «Platinum (theme)» / Appearance Manager (Wikipedia): la apariencia gris en 3D
 * con rayas en la barra de título; en System 7 los colores de la ventana se
 * generan desde la tabla 'wctb' (rayas gris claro/oscuro, gadgets grises).
 * Tipografías del sistema: Chicago (barra de menús y títulos) y Geneva (texto);
 * son bitmap de Apple y no libres, así que se usan como primera opción y caen a
 * "Charcoal"/system-ui (títulos) y Verdana/sans-serif (texto). Paleta Platinum:
 * blanco #fff, gris claro #dddddd, gris medio #aaaaaa, gris de sombra #808080,
 * negro #000; el resaltado de menú es inverso (fondo negro, texto blanco).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/system-7/';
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

/* ── Contenido por página (va dentro del área de la ventana) ─────────────────── */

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
        <h2 class="h">Carpetas</h2>
        <div class="cards">
          <a class="card" href="${url('trabajo')}"><span class="ic">&#128193;</span><b>Trabajo en empresa</b><span class="d">${esc(p.cases.length)} casos con pantallas reales</span></a>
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

/* ── Chrome: manzana de colores, barra de menús global, iconos del escritorio ── */

/* Manzana arcoíris clásica del menú Apple (dibujada; el glifo  no es portable). */
const APPLE = `<svg class="apple" viewBox="0 0 48 56" width="13" height="15" aria-hidden="true">` +
  `<defs><clipPath id="s7a"><path d="M38 18c-3-3-8-3-11-1-2 1-3 1-5 0-3-2-8-2-11 1-5 5-5 15 0 24 2 4 5 8 8 8 2 0 3-1 5-1s3 1 5 1c3 0 6-4 8-8 1-2 2-4 2-5-5-2-6-9-1-13z"/></clipPath></defs>` +
  `<path d="M28 2c0 5-4 9-8 9 0-5 4-9 8-9z" fill="#5aa52b"/>` +
  `<g clip-path="url(#s7a)">` +
  `<rect x="0" y="12" width="48" height="7" fill="#5aa52b"/>` +
  `<rect x="0" y="19" width="48" height="7" fill="#f6e000"/>` +
  `<rect x="0" y="26" width="48" height="7" fill="#f68e1e"/>` +
  `<rect x="0" y="33" width="48" height="7" fill="#e02020"/>` +
  `<rect x="0" y="40" width="48" height="7" fill="#9b2d8e"/>` +
  `<rect x="0" y="47" width="48" height="9" fill="#2a5db0"/>` +
  `</g></svg>`;

/** Barra de menús GLOBAL (Apple, Archivo, Edición, Ver, Especial, Ayuda) + reloj. */
function menubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const navItems = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  const navApple = NAV.map(n => `<a href="${url(n.path)}">${n.icon} ${n.label}</a>`).join('');
  return `  <div class="menubar" id="menubar">
    <div class="menu apple" data-menu><button class="mt" aria-label="Men&uacute; Apple">${APPLE}</button><div class="drop">
      <a href="${url('sobre')}">Acerca de ${esc(p.profile.name)}&hellip;</a>
      <div class="sep"></div>
      ${navApple}
      <div class="sep"></div>
      <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">&#128279; LinkedIn&hellip;</a>
      <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">&#128187; GitHub&hellip;</a>
      <a href="/versions/">&#127760; Otras versiones&hellip;</a>
    </div></div>
    <div class="menu" data-menu><button class="mt">Archivo</button><div class="drop">
      <a href="${url('')}">Abrir Inicio</a>
      <a href="/">Abrir sitio actual</a>
      <div class="sep"></div>
      <button data-action="close">Cerrar</button>
    </div></div>
    <div class="menu" data-menu><button class="mt">Edici&oacute;n</button><div class="drop">
      <button data-action="copylink">Copiar direcci&oacute;n</button>
      <button data-action="selectall">Seleccionar todo</button>
    </div></div>
    <div class="menu" data-menu><button class="mt">Ver</button><div class="drop">${navItems}</div></div>
    <div class="menu" data-menu><button class="mt">Especial</button><div class="drop">
      <button data-action="cleanup">Ordenar escritorio</button>
      <button data-action="emptytrash">Vaciar la Papelera&hellip;</button>
      <div class="sep"></div>
      <button data-action="restart">Reiniciar</button>
      <a href="/">Apagar&hellip;</a>
    </div></div>
    <div class="menu" data-menu><button class="mt">Ayuda</button><div class="drop">
      <a href="${url('sobre')}">Acerca de esta versi&oacute;n</a>
      <div class="sep"></div>
      <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a>
    </div></div>
    <div class="mb-spacer"></div>
    <span class="mb-clock" id="clock">12:00&nbsp;PM</span>
  </div>`;
}

/* Iconos del escritorio: Macintosh HD (arriba-derecha) y la Papelera (abajo-der.). */
function deskIcons() {
  return `  <a class="dicon hd" href="${url('trabajo')}"><span class="di-ic">&#128190;</span><span class="di-lb">Macintosh&nbsp;HD</span></a>
  <a class="dicon trash" href="/versions/"><span class="di-ic">&#128465;&#65039;</span><span class="di-lb">Papelera</span></a>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE +
`<div class="screen" id="screen">
${menubar(active, p)}
  <div class="desktop" id="desktop">
${deskIcons()}
    <div class="win active" id="win">
      <div class="titlebar active" id="titlebar">
        <button class="closebox" id="closebox" title="Cerrar" aria-label="Cerrar"></button>
        <span class="wtitle">${esc(winTitle)}</span>
        <button class="zoombox" id="zoombox" title="Zoom" aria-label="Zoom"></button>
      </div>
      <main class="content" id="content">
${content}
        <div class="foot">
          <p><b>Versi&oacute;n &laquo;Mac System 7&raquo;</b> (1991). System 7 trajo el color al Finder, los alias, el men&uacute;
          Apple personalizable y el globo de ayuda; sali&oacute; el 13 de mayo de 1991. La apariencia <b>Platinum</b> aporta el gris
          en 3D y las <b>rayas</b> de la barra de t&iacute;tulo. Tipograf&iacute;as Chicago y Geneva. Arrastra la ventana por su
          barra de t&iacute;tulo; doble clic en la barra la <b>pliega</b>.</p>
          <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
        </div>
      </main>
    </div>
  </div>
</div>
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'system-7',
  title: 'Mac System 7 (1991) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Mac System 7 (1991)`, body: chrome(p, '', `${p.profile.name}`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Mac System 7)`, body: chrome(p, 'trabajo', `Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Mac System 7)`, body: chrome(p, 'sobre', `Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Mac System 7)`, body: chrome(p, 'proyectos', `Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Mac System 7)`, body: chrome(p, 'contacto', `Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/system-7/ — Mac System 7 / Platinum (1991), multipágina ────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Chicago y Geneva son bitmap de Apple y no libres: se usan como primera opción
   y caen a "Charcoal"/system-ui (títulos) y Verdana/sans (texto). Paleta Platinum
   gris; resaltado de menú inverso (negro/blanco). */
:root{
  --chicago:"Chicago","ChicagoFLF","Charcoal",system-ui,-apple-system,sans-serif;
  --geneva:"Geneva","Verdana",-apple-system,"Helvetica Neue",Arial,sans-serif;
  --face:#dddddd; --face2:#cccccc; --lit:#ffffff; --md:#aaaaaa; --sh:#808080; --dk:#000000;
  --ink:#111111; --mut:#555555; --link:#0000cc;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
/* Escritorio: patrón de puntos gris clásico (dither 50%). */
body{font-family:var(--geneva);font-size:13px;color:var(--ink);min-height:100vh;
  background-color:#9a9a9a;
  background-image:
    radial-gradient(var(--lit) 0.6px, transparent 0.7px),
    radial-gradient(var(--lit) 0.6px, transparent 0.7px);
  background-size:4px 4px;background-position:0 0,2px 2px;
  -webkit-font-smoothing:antialiased}

.screen{min-height:100vh;display:flex;flex-direction:column}

/* ── Barra de menús GLOBAL ─────────────────────────────────────────────────── */
.menubar{position:sticky;top:0;z-index:100;display:flex;align-items:stretch;height:21px;
  background:var(--lit);border-bottom:1px solid var(--dk);
  font-family:var(--chicago);font-size:13px;padding:0 4px;user-select:none}
.menu{position:relative;display:flex;align-items:stretch}
.menu .mt{display:flex;align-items:center;height:20px;padding:0 9px;background:none;border:0;cursor:default;
  font-family:var(--chicago);font-size:13px;color:var(--ink);line-height:1}
.menu.apple .mt{padding:0 8px}
.apple{display:flex;align-items:center}
.menu.open .mt{background:var(--dk);color:var(--lit)}
.menu.open.apple .mt .apple path,.menu.open.apple .mt .apple rect{filter:none}
.menu .drop{position:absolute;top:21px;left:0;min-width:210px;display:none;z-index:200;
  background:var(--lit);border:1px solid var(--dk);padding:3px 0;
  box-shadow:2px 2px 0 rgba(0,0,0,.45)}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;cursor:default;
  font-family:var(--chicago);font-size:13px;color:var(--ink);text-decoration:none;
  padding:3px 22px 3px 18px;border:0;background:none;white-space:nowrap;line-height:1.1}
.menu .drop a.on::before{content:"\\2713";position:absolute;margin-left:-13px}
.menu .drop a.on{position:relative}
/* Resaltado de menú INVERSO, como en el Mac clásico. */
.menu .drop a:hover,.menu .drop button:hover{background:var(--dk);color:var(--lit)}
.menu .sep{height:0;margin:3px 6px;border-top:1px solid var(--md)}
.mb-spacer{flex:1}
.mb-clock{display:flex;align-items:center;padding:0 8px;font-family:var(--chicago);font-size:13px;color:var(--ink)}

/* ── Escritorio e iconos ───────────────────────────────────────────────────── */
.desktop{flex:1;position:relative;padding:16px;display:flex;justify-content:center;align-items:flex-start}
.dicon{position:absolute;display:flex;flex-direction:column;align-items:center;gap:1px;width:78px;padding:2px;
  text-decoration:none;color:var(--dk);cursor:default;z-index:1}
.dicon.hd{top:10px;right:14px}
.dicon.trash{bottom:14px;right:16px}
.di-ic{font-size:30px;line-height:1;filter:drop-shadow(1px 1px 0 rgba(0,0,0,.25))}
.di-lb{font-family:var(--geneva);font-size:11px;text-align:center;line-height:1.15;
  background:var(--lit);padding:0 3px;border:1px solid transparent}
.dicon.sel .di-lb{background:var(--dk);color:var(--lit)}
.dicon.sel .di-ic{filter:brightness(.4) contrast(1.3)}

/* ── Ventana estilo Platinum ───────────────────────────────────────────────── */
.win{width:100%;max-width:880px;margin-top:6px;background:var(--lit);
  border:1px solid var(--dk);box-shadow:1px 1px 0 var(--sh),3px 3px 0 rgba(0,0,0,.28);
  display:flex;flex-direction:column;position:relative;z-index:2}
.win.max{max-width:1180px}
.win.shaded .content{display:none}
.titlebar{height:19px;display:flex;align-items:center;gap:6px;padding:0 5px;
  border-bottom:1px solid var(--dk);background:var(--face);cursor:default;user-select:none}
/* Rayas (pinstripes) cuando la ventana está activa. */
.titlebar.active{background:repeating-linear-gradient(to bottom,#000 0 1px,#dedede 1px 2px)}
.wtitle{flex:1;text-align:center;font-family:var(--chicago);font-size:13px;font-weight:700;color:var(--dk);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px;background:var(--lit);
  margin:0 2px;line-height:17px;max-width:fit-content;margin-inline:auto}
.titlebar.active .wtitle{box-shadow:0 0 0 2px var(--lit)}
.closebox,.zoombox{flex:none;width:12px;height:12px;background:var(--lit);border:1px solid var(--dk);
  cursor:default;padding:0;position:relative;z-index:1}
.titlebar:not(.active) .closebox,.titlebar:not(.active) .zoombox{visibility:hidden}
.closebox:active{background:var(--sh)}
.closebox:active::before,.closebox:active::after{content:"";position:absolute;inset:2px;background:var(--lit)}
/* El zoom box lleva un cuadrito en la esquina superior izquierda. */
.zoombox::before{content:"";position:absolute;top:1px;left:1px;width:5px;height:5px;border:1px solid var(--dk)}
.zoombox:active{background:var(--md)}

/* ── Contenido ─────────────────────────────────────────────────────────────── */
.content{flex:1;background:var(--lit);padding:18px 20px 22px;min-height:380px;overflow:auto}
.content h1{font-family:var(--chicago);font-size:19px;color:var(--dk);margin-bottom:4px;font-weight:700}
.content .role{color:var(--mut);margin-bottom:8px}
.lead{color:#222;max-width:62ch;margin:6px 0 12px}
h2.h{font-family:var(--chicago);font-size:14px;color:var(--dk);font-weight:700;margin:20px 0 10px;
  padding-bottom:3px;border-bottom:2px solid var(--dk)}
.welcome{background:var(--face);padding:12px 14px;margin-bottom:6px;border:1px solid var(--sh)}
.welcome h1{color:var(--dk)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.num{background:var(--face);text-align:center;padding:11px 6px;border:1px solid var(--sh)}
.num b{display:block;font-family:var(--chicago);font-size:21px;color:var(--dk)}
.num span{font-size:11px;color:var(--mut);display:block;margin-top:4px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.card{display:block;background:var(--face);padding:11px 13px;text-decoration:none;color:var(--ink);border:1px solid var(--sh)}
.card:active{background:var(--dk);color:var(--lit)}
.card:active b,.card:active .d{color:var(--lit)}
.card .ic{font-size:22px}
.card b{display:block;color:var(--dk);margin:4px 0 2px;font-family:var(--chicago);font-weight:700}
.card .d{font-size:11px;color:var(--mut)}

.case{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid var(--md)}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;border:1px solid var(--dk)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-family:var(--chicago);font-weight:700;font-size:15px;color:var(--dk)}
.cmeta{color:var(--sh);font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a5a1a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:var(--face);padding:7px 11px;border:1px solid var(--sh)}
.fact .k{font-size:10px;text-transform:uppercase;color:var(--sh);letter-spacing:.05em}
.fact .v{font-family:var(--chicago);font-weight:700;color:var(--dk)}
ul.list{list-style:none}
ul.list li{position:relative;padding:5px 0 5px 18px}
ul.list li::before{content:"\\25C6";position:absolute;left:2px;top:5px;color:var(--sh);font-size:10px}
.list .r{font-family:var(--chicago);font-weight:700;color:var(--dk)}.list .t{color:var(--mut)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:var(--face);padding:12px;border:1px solid var(--sh)}
.panel h4{font-family:var(--chicago);color:var(--dk);margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:var(--dk)}
.gk{color:var(--dk);margin:8px 0 3px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:var(--face);padding:2px 9px;font-size:12px;border:1px solid var(--sh)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hob .hh{background:var(--face);padding:11px;border:1px solid var(--sh)}
.hob .hk{font-family:var(--chicago);font-weight:700;color:var(--dk);margin-bottom:3px}.hob .hv{color:var(--mut);font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
/* Botón Mac clásico: redondeado, borde negro, relieve claro. */
.btn{display:inline-block;text-decoration:none;color:var(--dk);font-family:var(--chicago);font-size:13px;
  padding:4px 18px;background:var(--lit);cursor:default;border:1px solid var(--dk);border-radius:9px;
  box-shadow:inset 0 -2px 0 var(--face2),0 1px 0 var(--sh)}
.btn:active{background:var(--dk);color:var(--lit);box-shadow:none}
.loc{color:var(--sh);margin-top:8px}
a{color:var(--link)}
.foot{margin-top:22px;border-top:1px solid var(--md);padding-top:12px;color:var(--mut);font-size:11px;line-height:1.6}

.toast{position:fixed;left:50%;bottom:40px;transform:translateX(-50%) translateY(10px);z-index:300;
  background:var(--lit);color:var(--dk);font-family:var(--geneva);font-size:12px;padding:6px 14px;
  border:1px solid var(--dk);box-shadow:2px 2px 0 rgba(0,0,0,.4);opacity:0;pointer-events:none;
  transition:opacity .15s,transform .15s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:720px){
  .dicon.hd{position:static;flex-direction:row;width:auto;margin:0 0 8px auto}
  .dicon.trash{position:static;flex-direction:row;width:auto;margin:8px 0 0 auto}
  .desktop{flex-direction:column;align-items:stretch;padding:10px}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .menu .mt{padding:0 7px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Reloj vivo con formato Mac clásico: "3:04 PM".
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var ap=h<12?'AM':'PM'; var h12=h%12; if(h12===0)h12=12;
    var mm=(m<10?'0':'')+m;
    var el=document.getElementById('clock'); if(el) el.innerHTML=h12+':'+mm+'\\u00A0'+ap;
  }
  tick(); setInterval(tick,15000);

  var win=document.getElementById('win');
  var tb=document.getElementById('titlebar');

  // Clic al abrir un menú (Web Audio, mínimo).
  var AC=null;
  function blip(freq,dur,vol){
    try{ if(!AC){var C=window.AudioContext||window.webkitAudioContext; if(!C)return; AC=new C();}
      if(AC.state==='suspended')AC.resume();
      var t0=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
      o.type='square';o.frequency.value=freq;
      g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(vol||0.025,t0+0.004);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+(dur||0.05));
      o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+(dur||0.05)+0.02);
    }catch(e){}
  }

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1700); }

  // Barra de menús global FUNCIONAL.
  var menus=[].slice.call(document.querySelectorAll('.menu[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var t=m.querySelector('.mt');
    t.addEventListener('click', function(e){ e.stopPropagation(); var was=m.classList.contains('open'); closeMenus(); if(!was){ m.classList.add('open'); blip(660,0.04); } });
    t.addEventListener('mouseenter', function(){ if(menus.some(function(x){ return x.classList.contains('open'); })){ closeMenus(); m.classList.add('open'); } });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenus(); });

  // Acciones de los menús.
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault(); closeMenus();
      var a=b.getAttribute('data-action');
      if(a==='close'){ window.location.href='/versions/'; }
      else if(a==='selectall'){ var r=document.createRange(); r.selectNodeContents(document.getElementById('content'));
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
      else if(a==='cleanup'){ dicons.forEach(function(x){ x.classList.remove('sel'); }); toast('Escritorio ordenado'); }
      else if(a==='emptytrash'){ toast('La Papelera est\\u00E1 vac\\u00EDa.'); }
      else if(a==='restart'){ window.location.reload(); }
    });
  });

  // Close box y zoom box de la ventana.
  var cb=document.getElementById('closebox'), zb=document.getElementById('zoombox');
  if(cb) cb.addEventListener('click', function(e){ e.stopPropagation(); window.location.href='/versions/'; });
  if(zb) zb.addEventListener('click', function(e){ e.stopPropagation(); win.classList.toggle('max'); });

  // Doble clic en la barra de título: plegar (windowshade).
  if(tb) tb.addEventListener('dblclick', function(e){ if(e.target.closest('.closebox,.zoombox'))return; win.classList.toggle('shaded'); blip(520,0.05); });

  // Ventana ARRASTRABLE por la barra de título.
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0,moved=false;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.closebox,.zoombox'))return;
      drag=true; moved=false; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px';
      win.style.width=Math.min(r.width,window.innerWidth-12)+'px';
      try{tb.setPointerCapture(e.pointerId);}catch(_){}
    });
    tb.addEventListener('pointermove', function(e){
      if(!drag)return; moved=true;
      var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(-40,Math.min(nx,window.innerWidth-80));
      ny=Math.max(22,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{tb.releasePointerCapture(e.pointerId);}catch(_){}} }
    tb.addEventListener('pointerup', endDrag);
    tb.addEventListener('pointercancel', endDrag);
  }

  // Iconos del escritorio: clic selecciona, doble clic abre.
  var dicons=[].slice.call(document.querySelectorAll('.dicon'));
  dicons.forEach(function(d){
    d.addEventListener('click', function(e){
      e.preventDefault(); e.stopPropagation();
      dicons.forEach(function(x){x.classList.remove('sel');});
      d.classList.add('sel'); blip(500,0.03,0.02);
    });
    d.addEventListener('dblclick', function(e){ e.preventDefault(); window.location.href=d.getAttribute('href'); });
  });
  var desk=document.getElementById('desktop');
  if(desk) desk.addEventListener('click', function(e){ if(e.target===desk) dicons.forEach(function(x){x.classList.remove('sel');}); });
})();
</script>`;
