// @ts-check
/**
 * Renderizador de la versión «Amiga Workbench» (AmigaOS 1.3, 1988) — MULTIPÁGINA
 * y FUNCIONAL.
 *
 * El portafolio como el escritorio del Commodore Amiga con Workbench 1.3: fondo
 * azul sólido icónico (#0055AA), barra de pantalla (screen bar) blanca arriba con
 * el gadget de profundidad (depth gadget) a la derecha, iconos de AmigaDOS en el
 * LADO DERECHO del escritorio (como en el Amiga real) con etiqueta debajo,
 * seleccionables e que abren con doble clic, y una ventana con el cromo Amiga:
 * barra de título con el gadget de CIERRE a la izquierda, gadgets de arrastre /
 * profundidad a la derecha, borde grueso, barras de desplazamiento con flechas en
 * la esquina y gadget de tamaño (sizing) abajo a la derecha. La ventana se
 * ARRASTRA por su barra de título y el depth gadget la manda al fondo / la trae al
 * frente. Paleta ESTRICTA de 4 colores del hardware real (azul, blanco, negro,
 * naranja), sin degradados. Varias páginas con URL propia.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Workbench (AmigaOS)» (Wikipedia): Workbench 1.3 se lanzó en 1988;
 * los iconos del Amiga usaban solo cuatro colores; los disquetes y cajones viven a
 * la derecha del escritorio. Paleta por defecto de Workbench 1.x de 4 colores:
 * azul #0055AA (fondo), blanco #FFFFFF, negro #000000 y naranja #FF8800. Los menús
 * del Amiga viven en la barra de pantalla (se abren con el botón derecho); aquí se
 * abren con clic izquierdo, por accesibilidad — adaptación documentada. Tipografía:
 * «Topaz» (bitmap 8×8, no libre) → fallback monoespaciado "Topaz","Courier
 * New",monospace, documentado aquí.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/amiga-workbench/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre m&iacute;' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── Iconos AmigaDOS (SVG en la paleta de 4 colores: negro, blanco, naranja) ──── */

const ICO = {
  disk: `<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><rect x="6" y="6" width="36" height="36" fill="#fff" stroke="#000" stroke-width="2"/><rect x="14" y="6" width="20" height="13" fill="#fff" stroke="#000" stroke-width="2"/><rect x="26" y="8" width="5" height="9" fill="#000"/><rect x="12" y="24" width="24" height="14" fill="#FF8800" stroke="#000" stroke-width="2"/><rect x="16" y="28" width="16" height="2" fill="#000"/><rect x="16" y="32" width="16" height="2" fill="#000"/></svg>`,
  drawer: `<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><rect x="6" y="12" width="36" height="28" fill="#fff" stroke="#000" stroke-width="2"/><rect x="6" y="12" width="36" height="9" fill="#FF8800" stroke="#000" stroke-width="2"/><rect x="20" y="25" width="8" height="4" fill="#000"/></svg>`,
  doc: `<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><path d="M12 6 h18 l6 6 v30 h-24 z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M30 6 v6 h6" fill="none" stroke="#000" stroke-width="2"/><rect x="16" y="20" width="16" height="2" fill="#000"/><rect x="16" y="26" width="16" height="2" fill="#000"/><rect x="16" y="32" width="10" height="2" fill="#FF8800"/></svg>`,
  globe: `<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="#fff" stroke="#000" stroke-width="2"/><ellipse cx="24" cy="24" rx="7" ry="17" fill="none" stroke="#000" stroke-width="2"/><line x1="7" y1="24" x2="41" y2="24" stroke="#000" stroke-width="2"/><path d="M11 15 h26 M11 33 h26" stroke="#FF8800" stroke-width="2"/></svg>`,
  trash: `<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><rect x="13" y="14" width="22" height="26" fill="#fff" stroke="#000" stroke-width="2"/><rect x="10" y="9" width="28" height="5" fill="#000"/><rect x="19" y="6" width="10" height="4" fill="#FF8800" stroke="#000" stroke-width="2"/><line x1="20" y1="19" x2="20" y2="35" stroke="#000" stroke-width="2"/><line x1="28" y1="19" x2="28" y2="35" stroke="#000" stroke-width="2"/></svg>`,
};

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
        <h2 class="h">Explora</h2>
        <div class="cards">
          <a class="card" href="${url('trabajo')}"><span class="ic">${ICO.disk}</span><b>Trabajo en empresa</b><span class="d">${esc(p.cases.length)} casos con pantallas reales</span></a>
          <a class="card" href="${url('sobre')}"><span class="ic">${ICO.doc}</span><b>Sobre m&iacute;</b><span class="d">Trayectoria, forma de trabajar y stack</span></a>
          <a class="card" href="${url('proyectos')}"><span class="ic">${ICO.drawer}</span><b>Proyectos propios</b><span class="d">${esc(p.projects.length)} cosas que construyo por fuera</span></a>
          <a class="card" href="${url('contacto')}"><span class="ic">${ICO.doc}</span><b>Contacto</b><span class="d">Hablemos de arquitectura y producto</span></a>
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

/* ── Cromo: iconos del escritorio (derecha), menús de la barra de pantalla ────── */

/* Iconos de AmigaDOS en el lado DERECHO del escritorio (como en el Amiga real),
   seleccionables (clic) y que abren con doble clic. */
function deskIcons(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = [
    { href: url('trabajo'), ic: ICO.disk, label: 'Work:' },
    { href: url('proyectos'), ic: ICO.drawer, label: 'Portafolio' },
    { href: url('sobre'), ic: ICO.doc, label: 'Sobre m&iacute;' },
    { href: url('contacto'), ic: ICO.doc, label: 'Contacto' },
    { href: '/versions/', ic: ICO.globe, label: 'Otras versiones' },
    { href: '/', ic: ICO.trash, label: 'Papelera' },
  ];
  return `  <div class="dicons">
${items.map(i => `    <a class="dicon" href="${i.href}"><span class="di-ic">${i.ic}</span><span class="di-lb">${i.label}</span></a>`).join('\n')}
  </div>`;
}

/** Menús del Amiga (viven en la barra de pantalla). Abren con clic izquierdo. */
function menus(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const ver = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `    <div class="menus" id="menus">
      <div class="menu" data-menu><button class="mt">Workbench</button><div class="drop"><a href="${url('')}">Inicio</a><a href="${url('sobre')}">Sobre esta versi&oacute;n</a><div class="sep"></div><button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button><div class="sep"></div><button data-action="close">Cerrar Workbench</button></div></div>
      <div class="menu" data-menu><button class="mt">Disco</button><div class="drop">${ver}</div></div>
      <div class="menu" data-menu><button class="mt">Iconos</button><div class="drop"><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn&hellip;</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub&hellip;</a><div class="sep"></div><a href="/versions/">Otras versiones&hellip;</a><a href="/">Sitio actual&hellip;</a></div></div>
      <div class="menu" data-menu><button class="mt">Especial</button><div class="drop"><button data-action="size">Agrandar ventana</button><button data-action="back">Ventana al fondo / al frente</button></div></div>
    </div>`;
}

/* Depth gadget (dos rectángulos superpuestos), dibujado por CSS vía clases. */
function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE +
`<div class="screen" id="screen">
  <div class="screenbar">
${menus(active, p)}
    <div class="sb-right">
      <span class="sb-mem" id="clock">512K gr&aacute;f.&nbsp;&nbsp;512K otra</span>
      <button class="sdepth" id="sdepth" title="Profundidad de la pantalla" aria-label="Profundidad de la pantalla"><span class="gback"></span><span class="gfront"></span></button>
    </div>
  </div>
  <div class="deskarea" id="desktop">
${deskIcons(p)}
    <div class="win" id="win">
      <div class="titlebar" id="titlebar">
        <button class="g-close" id="g-close" title="Cerrar" aria-label="Cerrar"><span></span></button>
        <span class="wtitle">${esc(winTitle)}</span>
        <span class="wgads">
          <button class="g-back" id="g-back" title="Al fondo" aria-label="Enviar al fondo"><span class="gback"></span><span class="gfront"></span></button>
          <button class="g-front" id="g-front" title="Al frente" aria-label="Traer al frente"><span class="gback"></span><span class="gfront"></span></button>
        </span>
      </div>
      <div class="wbody">
        <main class="content" id="content">
${content}
          <div class="foot">
            <p><b>Versi&oacute;n &laquo;Amiga Workbench&raquo;</b> (AmigaOS 1.3, 1988). As&iacute; se v&iacute;a el escritorio del
            Commodore Amiga: fondo azul s&oacute;lido, barra de pantalla blanca con el <b>gadget de profundidad</b> a la
            derecha, iconos a la derecha del escritorio y ventanas con el gadget de <b>cierre a la izquierda</b> y los
            de arrastre, profundidad y tama&ntilde;o a la derecha. Paleta estricta de 4 colores (azul, blanco, negro,
            naranja). La ventana se <b>arrastra</b> por su barra de t&iacute;tulo y el depth gadget la manda al fondo o la
            trae al frente. Tipograf&iacute;a Topaz (bitmap).</p>
            <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
          </div>
        </main>
        <div class="vscroll" aria-hidden="true">
          <div class="vknob"></div>
          <div class="varrows"><button class="g-arr up"></button><button class="g-arr down"></button></div>
        </div>
      </div>
      <div class="wbottom">
        <div class="hscroll" aria-hidden="true"><div class="hknob"></div><div class="harrows"><button class="g-arr left"></button><button class="g-arr right"></button></div></div>
        <button class="g-size" id="g-size" title="Tama&ntilde;o" aria-label="Agrandar ventana"><span></span></button>
      </div>
    </div>
  </div>
</div>
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'amiga-workbench',
  title: 'Amiga Workbench (1988) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Amiga Workbench (1988)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Amiga Workbench)`, body: chrome(p, 'trabajo', `Work: — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Amiga Workbench)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Amiga Workbench)`, body: chrome(p, 'proyectos', `Portafolio — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Amiga Workbench)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/amiga-workbench/ — Amiga Workbench (AmigaOS 1.3, 1988) ──────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Topaz es un bitmap 8×8 no libre: se usa como primera opción y cae a Courier
   New / monospace. Paleta ESTRICTA de 4 colores del hardware real, sin degradados:
   azul #0055AA (fondo), blanco, negro y naranja #FF8800. */
:root{
  --topaz:"Topaz","Courier New",ui-monospace,monospace;
  --blue:#0055AA; --white:#FFFFFF; --black:#000000; --orange:#FF8800;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--blue)}
body{font-family:var(--topaz);font-size:13px;line-height:1.5;color:var(--black);min-height:100vh;
  -webkit-font-smoothing:none;image-rendering:pixelated}

.screen{min-height:100vh;display:flex;flex-direction:column}

/* barra de pantalla (screen bar) blanca con el depth gadget a la derecha */
.screenbar{display:flex;align-items:stretch;justify-content:space-between;background:var(--white);
  border-bottom:2px solid var(--black);height:26px;position:relative;z-index:40}
.menus{display:flex;align-items:stretch}
.menu{position:relative;display:flex}
.menu .mt{font-family:var(--topaz);font-size:13px;font-weight:700;background:none;border:0;border-right:2px solid var(--black);
  cursor:pointer;padding:0 12px;color:var(--black)}
.menu.open .mt,.menu .mt:hover{background:var(--black);color:var(--white)}
.menu .drop{position:absolute;top:100%;left:0;min-width:210px;display:none;background:var(--white);z-index:200;
  border:2px solid var(--black);box-shadow:3px 3px 0 var(--black)}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;font-family:var(--topaz);font-size:13px;
  padding:4px 16px;border:0;background:none;color:var(--black);text-decoration:none;cursor:pointer;white-space:nowrap}
.menu .drop a.on::before{content:"\\2713\\00A0";margin-left:-14px}
.menu .drop a:hover,.menu .drop button:hover{background:var(--orange);color:var(--black)}
.menu .drop .sep{height:2px;margin:3px 0;background:var(--black)}
.sb-right{display:flex;align-items:center;gap:10px;padding:0 6px 0 12px;border-left:2px solid var(--black)}
.sb-mem{font-size:12px;color:var(--black);white-space:nowrap}

/* depth gadget: dos rectángulos superpuestos (patrón del Amiga) */
.sdepth,.g-back,.g-front{border:2px solid var(--black);background:var(--white);cursor:pointer;position:relative;flex:none;padding:0}
.sdepth{width:34px;height:18px}
.sdepth .gback,.g-back .gback,.g-front .gback{position:absolute;top:2px;left:2px;width:16px;height:9px;border:2px solid var(--black);background:var(--white)}
.sdepth .gfront,.g-back .gfront,.g-front .gfront{position:absolute;bottom:2px;right:2px;width:16px;height:9px;border:2px solid var(--black);background:var(--orange)}

/* escritorio azul */
.deskarea{flex:1;position:relative;padding:14px;display:flex;justify-content:flex-start}

/* iconos del escritorio: columna a la DERECHA (convención Amiga) */
.dicons{position:absolute;top:14px;right:14px;display:flex;flex-direction:column;gap:14px;width:96px;z-index:3}
.dicon{display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;color:var(--white);padding:3px;cursor:pointer}
.di-ic{line-height:0}
.di-lb{font-size:12px;text-align:center;background:var(--white);color:var(--black);padding:0 4px;border:1px solid var(--black);line-height:1.3}
.dicon.sel .di-lb{background:var(--orange);color:var(--black)}
.dicon.sel .di-ic svg{filter:invert(1)}

/* ventana Amiga */
.win{width:100%;max-width:860px;margin-right:116px;background:var(--white);border:2px solid var(--black);
  display:flex;flex-direction:column;position:relative;z-index:2}
.win.max{max-width:1180px}
.win.back{z-index:1}
.titlebar{height:24px;display:flex;align-items:stretch;background:var(--white);border-bottom:2px solid var(--black);
  cursor:default;user-select:none}
.g-close{width:26px;flex:none;border:0;border-right:2px solid var(--black);background:var(--white);cursor:pointer;
  display:flex;align-items:center;justify-content:center}
.g-close span{width:9px;height:9px;border:2px solid var(--black);background:var(--white)}
.g-close:hover{background:var(--orange)}
.wtitle{flex:1;display:flex;align-items:center;padding:0 10px;font-weight:700;font-size:13px;white-space:nowrap;
  overflow:hidden;text-overflow:ellipsis}
.wgads{display:flex;flex:none}
.g-back,.g-front{width:30px;height:auto;border:0;border-left:2px solid var(--black)}
.g-front .gfront{background:var(--orange)}
.g-back:hover,.g-front:hover{background:var(--orange)}

.wbody{display:flex;align-items:stretch}
.content{flex:1;min-width:0;background:var(--white);padding:16px 18px 20px;min-height:380px;overflow:auto}
/* barra de desplazamiento vertical (decorativa) con flechas en la esquina */
.vscroll{flex:none;width:18px;border-left:2px solid var(--black);background:var(--white);display:flex;flex-direction:column}
.vknob{flex:1;margin:2px;background:var(--black);min-height:34px}
.varrows{display:flex;flex-direction:column}
.g-arr{height:16px;border:0;border-top:2px solid var(--black);background:var(--white);cursor:default;position:relative}
.g-arr::before{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:0;height:0}
.g-arr.up::before{border-left:4px solid transparent;border-right:4px solid transparent;border-bottom:6px solid var(--black)}
.g-arr.down::before{border-left:4px solid transparent;border-right:4px solid transparent;border-top:6px solid var(--black)}
.g-arr.left::before{border-top:4px solid transparent;border-bottom:4px solid transparent;border-right:6px solid var(--black)}
.g-arr.right::before{border-top:4px solid transparent;border-bottom:4px solid transparent;border-left:6px solid var(--black)}

.wbottom{display:flex;align-items:stretch;height:18px;border-top:2px solid var(--black)}
.hscroll{flex:1;display:flex;background:var(--white)}
.hknob{flex:1;margin:2px;background:var(--black);min-width:60px}
.harrows{display:flex}
.hscroll .g-arr{width:18px;height:auto;border:0;border-left:2px solid var(--black)}
/* gadget de tamaño (sizing), abajo a la derecha */
.g-size{width:18px;flex:none;border:0;border-left:2px solid var(--black);background:var(--white);cursor:pointer;position:relative}
.g-size span{position:absolute;inset:3px;border:2px solid var(--black);background:var(--white)}
.g-size span::after{content:"";position:absolute;right:1px;bottom:1px;width:5px;height:5px;background:var(--orange)}
.g-size:hover{background:var(--orange)}

/* ── contenido ─────────────────────────────────────────────────────────────── */
.content h1{font-size:18px;color:var(--black);margin-bottom:6px;border-bottom:2px solid var(--black);padding-bottom:4px}
.content .role{margin-bottom:8px}
.lead{max-width:62ch;margin:6px 0 12px}
h2.h{font-size:14px;color:var(--white);background:var(--black);padding:3px 8px;margin:18px 0 10px}
.welcome{border:2px solid var(--black);padding:12px 14px;margin-bottom:6px}
.welcome h1{border-bottom:0;padding-bottom:0}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.num{border:2px solid var(--black);text-align:center;padding:10px 6px}
.num b{display:block;font-size:20px;color:var(--black)}
.num span{font-size:11px;display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.card{display:block;border:2px solid var(--black);padding:10px 12px;text-decoration:none;color:var(--black)}
.card:hover{background:var(--orange)}
.card .ic{line-height:0;display:inline-block}
.card b{display:block;margin:4px 0 2px}
.card .d{font-size:11px}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:2px solid var(--black)}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:var(--black);border:2px solid var(--black)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:14px}
.cmeta{font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{font-size:12px;margin-top:5px}
.cstack b{background:var(--orange);padding:0 3px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{border:2px solid var(--black);padding:7px 11px}
.fact .k{font-size:10px;text-transform:uppercase;letter-spacing:.05em}
.fact .v{font-weight:700}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25A0";position:absolute;left:2px;top:4px;color:var(--orange)}
.list .r{font-weight:700}.list .t{color:var(--black)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{border:2px solid var(--black);padding:11px}
.panel h4{margin-bottom:6px;background:var(--black);color:var(--white);padding:2px 6px}
.panel li{list-style:none;margin-bottom:7px}
.gk{margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{border:2px solid var(--black);padding:0 8px;font-size:12px}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hob .hh{border:2px solid var(--black);padding:10px}
.hob .hk{font-weight:700;margin-bottom:3px}.hob .hv{font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:var(--black);font-size:13px;font-weight:700;padding:5px 18px;
  background:var(--white);cursor:pointer;border:2px solid var(--black);box-shadow:3px 3px 0 var(--black)}
.btn:hover{background:var(--orange)}
.btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--black)}
.loc{margin-top:8px}
a{color:var(--black);text-decoration:underline}
a:hover{background:var(--orange)}
.foot{margin-top:20px;border-top:2px solid var(--black);padding-top:12px;font-size:11px;line-height:1.6}

.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;
  background:var(--white);color:var(--black);font-size:12px;padding:6px 12px;border:2px solid var(--black);
  box-shadow:3px 3px 0 var(--black);opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:760px){
  .dicons{position:static;flex-direction:row;flex-wrap:wrap;width:auto;margin-bottom:12px;gap:8px}
  .dicon{width:84px}
  .deskarea{flex-direction:column}
  .win{margin-right:0;max-width:100%}
  .win.max{max-width:100%}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .sb-mem{display:none}
  .menu .mt{padding:0 9px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}.btn:active{transform:none}}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Reloj vivo en la barra de pantalla (muchos Workbench mostraban reloj).
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=(h<10?'0':'')+h,mm=(m<10?'0':'')+m;
    var el=document.getElementById('clock'); if(el) el.innerHTML='Workbench 1.3&nbsp;&nbsp;'+hh+':'+mm;
  }
  tick(); setInterval(tick,20000);

  var win=document.getElementById('win');

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }

  // Gadget de cierre: vuelve al índice de versiones.
  var cl=document.getElementById('g-close');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });

  // Depth gadgets: al fondo / al frente.
  var gb=document.getElementById('g-back'), gf=document.getElementById('g-front'), sd=document.getElementById('sdepth');
  function back(){ win.classList.add('back'); toast('Ventana al fondo'); }
  function front(){ win.classList.remove('back'); toast('Ventana al frente'); }
  if(gb) gb.addEventListener('click', back);
  if(gf) gf.addEventListener('click', front);
  if(sd) sd.addEventListener('click', function(){ win.classList.toggle('back'); toast(win.classList.contains('back')?'Ventana al fondo':'Ventana al frente'); });

  // Gadget de tamaño: agranda / encoge la ventana.
  var gs=document.getElementById('g-size');
  if(gs) gs.addEventListener('click', function(){ win.classList.toggle('max'); });

  // Ventana ARRASTRABLE por la barra de título.
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.g-close')||e.target.closest('.g-back')||e.target.closest('.g-front'))return;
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

  // Iconos del escritorio: clic selecciona, doble clic abre.
  var dicons=[].slice.call(document.querySelectorAll('.dicon'));
  dicons.forEach(function(d){
    d.addEventListener('click', function(e){
      e.preventDefault();
      dicons.forEach(function(x){x.classList.remove('sel');});
      d.classList.add('sel');
    });
    d.addEventListener('dblclick', function(e){ e.preventDefault(); window.location.href=d.getAttribute('href'); });
  });
  var desk=document.getElementById('desktop');
  if(desk) desk.addEventListener('click', function(e){
    if(e.target===desk) dicons.forEach(function(x){x.classList.remove('sel');});
  });

  // Menús de la barra de pantalla FUNCIONALES (clic izquierdo).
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
      else if(a==='size'){ win.classList.toggle('max'); }
      else if(a==='back'){ win.classList.toggle('back'); toast(win.classList.contains('back')?'Ventana al fondo':'Ventana al frente'); }
      else if(a==='selectall'){ var r=document.createRange(); r.selectNodeContents(document.getElementById('content'));
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });
})();
</script>`;
