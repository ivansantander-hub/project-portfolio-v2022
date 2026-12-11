// @ts-check
/**
 * Renderizador de la versión «Windows 1.0» (1985) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como Windows 1.0, el primer Windows: PRE-95, PRE-3.1. Sus rasgos
 * definitorios eran otros. (1) Ventanas EN MOSAICO (tiled): NUNCA se solapaban;
 * el área se reparte en paneles que se dividen el espacio. (2) El shell era
 * MS-DOS Executive, una lista de archivos/programas en texto (poco más que un
 * `DIR` con ratón, sin iconos en la lista): aquí es el «home», un directorio
 * monoespaciado de «programas» (las secciones) que se abren. (3) Paleta CGA/EGA
 * saturada de época (azul #0000AA, cian #00AAAA, blanco, negro, ámbar), sin
 * degradados ni relieve 3D suave; el fondo del escritorio es un trama (dither) de
 * dos colores. (4) Barra de título simple con el nombre centrado; los menús se
 * abrían hacia ABAJO; NO había botones min/max modernos ni botón de cerrar en la
 * barra: solo una caja de «menú de control» a la izquierda. (5) Los programas
 * iconizados aparecían en una franja de iconos AL PIE de la pantalla. (6)
 * Tipografía de sistema bitmap → fallback monoespaciado, `image-rendering:
 * pixelated`, sin antialias.
 *
 * Gesto funcional propio de 1.0: NADA de arrastre libre de ventanas (no se
 * solapaban). En su lugar, mosaico real: la MS-DOS Executive queda como panel de
 * navegación y, al elegir un programa, su panel se muestra al lado; además se
 * puede cambiar el panel ACTIVO (solo el activo lleva la barra de título rellena),
 * los menús desplegables funcionan y la caja de control iconiza/cierra.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Windows 1.0» (Wikipedia): anunciado en 1983, LANZADO el 20 de
 * noviembre de 1985. Shell MS-DOS Executive; ventanas solo en mosaico (no se
 * solapaban); menús que requerían mantener el botón del ratón; sin barra de
 * tareas; los programas minimizados se mostraban como iconos en una franja al pie
 * de la pantalla. Corría como entorno de 16 bits sobre MS-DOS con gráficos
 * CGA/EGA. Tipografía de sistema bitmap (no libre) → fallback monoespaciado.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-1-0/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: 'trabajo', label: 'Trabajo', file: 'TRABAJO.EXE', desc: 'Trabajo en empresa' },
  { path: 'sobre', label: 'Sobre m&iacute;', file: 'SOBRE.EXE', desc: 'Sobre m&iacute;' },
  { path: 'proyectos', label: 'Proyectos', file: 'PROYECTO.EXE', desc: 'Proyectos propios' },
  { path: 'contacto', label: 'Contacto', file: 'CONTACTO.EXE', desc: 'Contacto' },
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

/* ── MS-DOS Executive: el shell/home como listado de «programas» ─────────────── */

/**
 * El listado monoespaciado de MS-DOS Executive: directorio C:\IVAN con los
 * programas (secciones). Cada entrada abre su panel.
 * @param {string} active ruta de la sección activa, para resaltarla
 */
function execListing(active) {
  const line = (/** @type {string} */ href, /** @type {string} */ file, /** @type {string} */ desc, /** @type {boolean} */ on, /** @type {boolean} */ ext) =>
    `      <a class="ex-row${on ? ' sel' : ''}" href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="ex-nm">${file}</span><span class="ex-ds">${desc}</span></a>`;
  const progs = NAV.map(n => line(url(n.path), n.file, n.desc, n.path === active, false)).join('\n');
  return `    <div class="ex-drives" aria-hidden="true"><span class="dv">A:</span><span class="dv">B:</span><span class="dv on">C:</span></div>
    <div class="ex-path">C:\\IVAN</div>
    <div class="ex-list">
${line(url(''), 'IVAN     &lt;DIR&gt;', 'Portafolio (este directorio)', active === '' && false, false)}
${progs}
      <a class="ex-row" href="https://www.linkedin.com/in/ivan-santander/" target="_blank" rel="noopener noreferrer"><span class="ex-nm">LINKEDIN.URL</span><span class="ex-ds">Perfil en LinkedIn</span></a>
      <a class="ex-row" href="https://github.com/ivansantander-hub" target="_blank" rel="noopener noreferrer"><span class="ex-nm">GITHUB.URL</span><span class="ex-ds">C&oacute;digo en GitHub</span></a>
      <a class="ex-row" href="/versions/"><span class="ex-nm">VERSIONS &lt;DIR&gt;</span><span class="ex-ds">Otras versiones del portafolio</span></a>
      <a class="ex-row" href="/"><span class="ex-nm">SITIO    .URL</span><span class="ex-ds">ivansantander.com (sitio actual)</span></a>
    </div>`;
}

/** Contenido extra del home dentro de la Executive: banner + cifras monoespaciadas. */
function execHomeExtra(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `    <div class="ex-banner">
      <p class="rem">REM  ${esc(p.profile.name)} &mdash; ${esc(p.profile.roleFull)}</p>
      <p class="rem">REM  ${esc(p.profile.lead)}</p>
      <p class="rem">REM  Doble clic en un programa para ejecutarlo.</p>
    </div>
    <div class="ex-nums">
      <p class="ex-numt">C:\\IVAN&gt; TYPE NUMEROS.TXT</p>
${p.numbers.map(n => `      <p class="ex-num"><b>${esc(n.value)}</b> ${esc(n.label)}</p>`).join('\n')}
    </div>`;
}

/* ── Cromo de ventana: barra de título, caja de control y barra de menús ─────── */

/** Caja de «menú de control» a la izquierda de la barra de título (sin botones modernos). */
const CTRLBOX = `<span class="ctrl" data-menu><button class="ctrl-b" aria-label="Men&uacute; de control"><span class="ctrl-bar"></span></button><div class="drop drop-l"><button data-action="iconize">Iconizar</button><button data-action="restore">Restaurar</button><div class="sep"></div><button data-action="close">Cerrar</button></div></span>`;

/** Barra de menús de una ventana (se abre hacia ABAJO), funcional. */
function menubar(/** @type {{label:string,drop:string}[]} */ menus) {
  return `      <div class="menubar">
${menus.map(m => `        <div class="menu" data-menu><button class="mt">${m.label}</button><div class="drop">${m.drop}</div></div>`).join('\n')}
      </div>`;
}

/** La ventana MS-DOS Executive (shell / navegación). */
function execWindow(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {boolean} */ home) {
  const verItems = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.desc}</a>`).join('');
  const menus = [
    { label: '<u>A</u>rchivo', drop: `<a href="${url('trabajo')}">Correr programa&hellip;</a><a href="/">Abrir sitio actual</a><div class="sep"></div><button data-action="close">Salir</button>` },
    { label: '<u>V</u>er', drop: verItems },
    { label: 'E<u>s</u>pecial', drop: `<a href="/versions/">Otras versiones&hellip;</a><a href="${url('sobre')}">Acerca de esta versi&oacute;n</a>` },
  ];
  return `  <section class="win exec${home ? ' is-active' : ''}" tabindex="0" aria-label="MS-DOS Executive">
    <div class="titlebar">${CTRLBOX}<span class="wtitle">MS-DOS Executive</span><span class="tspacer" aria-hidden="true"></span></div>
${menubar(menus)}
    <div class="pane">
${execListing(active)}${home ? '\n' + execHomeExtra(p) : ''}
    </div>
    <div class="sbar" aria-hidden="true"><span class="sb-ar">&#9650;</span><span class="sb-th"></span><span class="sb-ar">&#9660;</span></div>
  </section>`;
}

/** La ventana de aplicación (la sección abierta). */
function appWindow(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  const menus = [
    { label: '<u>A</u>rchivo', drop: `<a href="${url('')}">Volver a MS-DOS Executive</a><div class="sep"></div><button data-action="close">Cerrar</button>` },
    { label: '<u>E</u>dici&oacute;n', drop: `<button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button>` },
    { label: 'A<u>y</u>uda', drop: `<a href="${url('sobre')}">Acerca de esta versi&oacute;n</a><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme&hellip;</a>` },
  ];
  return `  <section class="win app is-active" tabindex="0" aria-label="${esc(winTitle)}">
    <div class="titlebar">${CTRLBOX}<span class="wtitle">${esc(winTitle)}</span><span class="tspacer" aria-hidden="true"></span></div>
${menubar(menus)}
    <main class="pane content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;Windows 1.0&raquo;</b> (1985). El primer Windows, lanzado el <b>20 de noviembre de 1985</b>:
        ventanas en <b>mosaico</b> (nunca solapadas), shell <b>MS-DOS Executive</b> (una lista de programas en texto), paleta
        CGA/EGA, men&uacute;s hacia abajo y una <b>caja de control</b> en vez de botones min/max. Aqu&iacute; el panel de la
        izquierda es la Executive: elige un programa y su panel se muestra al lado. Fuente: Wikipedia, &laquo;Windows 1.0&raquo;.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
    <div class="sbar" aria-hidden="true"><span class="sb-ar">&#9650;</span><span class="sb-th"></span><span class="sb-ar">&#9660;</span></div>
  </section>`;
}

/** Franja de iconos de programa al pie (programas «iconizados»). */
function iconStrip(/** @type {string} */ active) {
  const items = [
    { href: url(''), ic: '&#9707;', label: 'MS-DOS Exec.', on: active === '' },
    { href: url('trabajo'), ic: '&#9636;', label: 'Trabajo', on: active === 'trabajo' },
    { href: url('sobre'), ic: '&#9633;', label: 'Sobre m&iacute;', on: active === 'sobre' },
    { href: url('proyectos'), ic: '&#9707;', label: 'Proyectos', on: active === 'proyectos' },
    { href: url('contacto'), ic: '&#9993;', label: 'Contacto', on: active === 'contacto' },
  ];
  return `  <div class="iconstrip" aria-label="Programas">
${items.map(i => `    <a class="pico${i.on ? ' on' : ''}" href="${i.href}"><span class="pico-ic">${i.ic}</span><span class="pico-lb">${i.label}</span></a>`).join('\n')}
    <span class="icoclock" id="clock" aria-hidden="true"></span>
  </div>`;
}

/**
 * Compone una página completa en mosaico. Si `content` es null, es el home:
 * la MS-DOS Executive ocupa todo el ancho. Si no, mosaico: Executive + app.
 */
function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string|null} */ content) {
  const home = content === null;
  const tiles = home
    ? execWindow(p, active, true)
    : execWindow(p, active, false) + '\n' + appWindow(p, active, winTitle, content);
  return STYLE +
`<div class="screen">
  <div class="tiles${home ? ' tiles-home' : ''}" id="tiles">
${tiles}
  </div>
${iconStrip(active)}
</div>
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-1-0',
  title: 'Windows 1.0 (1985) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows 1.0 (1985)`, body: chrome(p, '', `${p.profile.name} — Inicio`, null) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows 1.0)`, body: chrome(p, 'trabajo', 'TRABAJO.EXE', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows 1.0)`, body: chrome(p, 'sobre', 'SOBRE.EXE', sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows 1.0)`, body: chrome(p, 'proyectos', 'PROYECTO.EXE', proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows 1.0)`, body: chrome(p, 'contacto', 'CONTACTO.EXE', contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/windows-1-0/ — Windows 1.0 (1985), mosaico y funcional ────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Paleta CGA/EGA saturada, sin degradados ni relieve 3D. La fuente de sistema de
   1.0 era bitmap (no libre): se cae a monoespaciado, con image-rendering
   pixelado y sin antialias. Fondo del escritorio en trama (dither) de dos
   colores, como entre las ventanas en mosaico. */
:root{
  --blue:#0000aa; --cyan:#00aaaa; --white:#ffffff; --black:#000000;
  --grey:#aaaaaa; --amber:#aa5500; --hi:#ffff55; --lblue:#5555ff;
  --mono:"Px437 IBM VGA8","Courier New",Courier,"Lucida Console",monospace;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--cyan)}
body{font-family:var(--mono);font-size:13px;line-height:1.35;color:#000;min-height:100vh;
  -webkit-font-smoothing:none;-moz-osx-font-smoothing:unset;image-rendering:pixelated;
  /* trama (dither) azul/cian de 2 px, el look del escritorio de 1.0 */
  background-color:var(--blue);
  background-image:repeating-conic-gradient(var(--cyan) 0 25%,var(--blue) 0 50%);
  background-size:4px 4px}

.screen{min-height:100vh;display:flex;flex-direction:column;padding:4px 4px 0}

/* mosaico: paneles que se reparten el espacio, NUNCA solapados */
.tiles{flex:1;display:flex;gap:4px;align-items:stretch;min-height:0;padding-bottom:4px}
.tiles-home{align-items:stretch}
.win{background:var(--white);border:2px solid var(--black);display:flex;flex-direction:column;min-width:0;min-height:0;position:relative}
.win.exec{flex:0 0 34%;max-width:360px}
.win.app{flex:1}
.tiles-home .win.exec{flex:1;max-width:none}

/* barra de título: simple, nombre CENTRADO; solo la ventana ACTIVA va rellena */
.titlebar{display:flex;align-items:stretch;height:22px;border-bottom:2px solid var(--black);background:var(--white);color:#000}
.win.is-active .titlebar{background:var(--blue);color:#fff}
.wtitle{flex:1;text-align:center;font-weight:700;align-self:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px;letter-spacing:.02em}
.tspacer{width:20px;flex:none}

/* caja de menú de control (izquierda) — sin botones min/max modernos */
.ctrl{position:relative;width:20px;flex:none;border-right:2px solid var(--black);display:flex}
.ctrl-b{width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.ctrl-bar{display:block;width:11px;height:3px;background:#000;border:1px solid #000}
.win.is-active .ctrl-bar{background:#fff;border-color:#fff}

/* barra de menús (se abre hacia ABAJO) */
.menubar{display:flex;align-items:stretch;border-bottom:2px solid var(--black);background:var(--white)}
.menu{position:relative}
.menu .mt{font-family:var(--mono);font-size:13px;background:none;border:0;cursor:pointer;padding:2px 10px;color:#000}
.menu .mt u{text-decoration:underline}
.menu.open .mt{background:var(--black);color:var(--white)}
.ctrl.open .ctrl-b{background:var(--black)}
.ctrl.open .ctrl-bar{background:#fff;border-color:#fff}
.drop{position:absolute;top:100%;left:-2px;min-width:200px;display:none;background:var(--white);z-index:60;
  border:2px solid var(--black);padding:2px 0}
.drop-l{left:-2px}
.menu.open .drop,.ctrl.open .drop{display:block}
.drop a,.drop button{display:block;width:100%;text-align:left;font-family:var(--mono);font-size:13px;padding:3px 16px;
  border:0;background:none;color:#000;text-decoration:none;cursor:pointer;white-space:nowrap}
.drop a.on::before{content:"\\00BB\\00A0";margin-left:-14px;color:var(--amber)}
.drop a:hover,.drop button:hover{background:var(--blue);color:#fff}
.drop .sep{height:0;margin:3px 0;border-top:2px solid var(--black)}

/* área de contenido (pane) + barra de scroll decorativa de 1.0 (con trama) */
.pane{flex:1;overflow:auto;padding:8px 10px;background:var(--white);min-height:0}
.sbar{position:absolute;right:0;top:46px;bottom:0;width:16px;border-left:2px solid var(--black);
  display:flex;flex-direction:column;align-items:stretch;background:var(--white)}
.sb-ar{height:16px;display:flex;align-items:center;justify-content:center;font-size:9px;border-bottom:2px solid var(--black);border-top:2px solid var(--black)}
.sb-ar:first-child{border-top:0}
.sb-th{flex:1;background-color:var(--grey);
  background-image:repeating-conic-gradient(#fff 0 25%,var(--grey) 0 50%);background-size:4px 4px}
.pane{margin-right:0}
.win .sbar+*{}
.win>.pane{padding-right:22px}

/* ── MS-DOS Executive ─────────────────────────────────────────────────────── */
.ex-drives{display:flex;gap:0;border:2px solid var(--black);margin-bottom:6px}
.ex-drives .dv{flex:1;text-align:center;padding:2px 0;font-weight:700;border-right:2px solid var(--black)}
.ex-drives .dv:last-child{border-right:0}
.ex-drives .dv.on{background:var(--blue);color:#fff}
.ex-path{font-weight:700;color:var(--amber);margin-bottom:4px}
.ex-list{display:flex;flex-direction:column}
.ex-row{display:flex;gap:8px;text-decoration:none;color:#000;padding:1px 2px;align-items:baseline}
.ex-row .ex-nm{flex:0 0 13ch;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ex-row .ex-ds{color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ex-row:hover,.ex-row:focus{background:var(--blue);color:#fff;outline:none}
.ex-row:hover .ex-ds,.ex-row:focus .ex-ds{color:#cfe}
.ex-row.sel{background:var(--amber);color:#fff}
.ex-row.sel .ex-ds{color:#ffd}
.ex-banner{margin:10px 0 6px;border-top:2px solid var(--black);padding-top:6px}
.ex-banner .rem{color:var(--amber)}
.ex-nums{margin-top:8px;border-top:2px dashed var(--black);padding-top:6px}
.ex-numt{font-weight:700;margin-bottom:4px}
.ex-num{padding:1px 0}
.ex-num b{display:inline-block;min-width:5ch;color:var(--blue)}

/* ── contenido de las secciones (plano, monocromo, bordes negros de 2 px) ──── */
.content h1{font-size:18px;color:var(--blue);margin-bottom:4px;text-transform:uppercase;letter-spacing:.03em}
.content .role{color:#333;margin-bottom:8px}
.lead{color:#111;max-width:64ch;margin:4px 0 12px}
h2.h{font-size:14px;color:#fff;background:var(--blue);padding:2px 8px;margin:16px 0 10px;text-transform:uppercase;letter-spacing:.04em}
.content h4{color:var(--blue);margin-bottom:6px;text-transform:uppercase;font-size:13px}

.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.num{text-align:center;padding:8px 4px;border:2px solid var(--black)}
.num b{display:block;font-size:19px;color:var(--blue)}
.num span{font-size:12px;color:#333;display:block;margin-top:3px;line-height:1.25}

.case{display:flex;gap:12px;padding:12px 0;border-bottom:2px solid var(--black)}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 160px;text-align:center}
.shot{width:150px;height:112px;object-fit:cover;object-position:top center;background:#000;border:2px solid var(--black);
  filter:grayscale(1) contrast(1.15)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:46px;height:96px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:15px;color:var(--blue)}
.cmeta{color:#555;font-size:12px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:var(--amber);font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}
.fact{padding:6px 10px;border:2px solid var(--black)}
.fact .k{font-size:11px;text-transform:uppercase;color:#555;letter-spacing:.05em}
.fact .v{font-weight:700;color:#000}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:var(--amber)}
.list .r{font-weight:700;color:var(--blue)}.list .t{color:#555}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.panel{padding:10px;border:2px solid var(--black)}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#000}
.gk{color:var(--blue);margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{padding:1px 8px;font-size:12px;border:2px solid var(--black)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.hob .hh{padding:9px;border:2px solid var(--black)}
.hob .hk{font-weight:700;color:var(--blue);margin-bottom:3px}.hob .hv{color:#555;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#000;font-size:13px;padding:4px 16px;background:var(--white);cursor:pointer;
  border:2px solid var(--black)}
.btn:hover{background:var(--blue);color:#fff}
.loc{color:#555;margin-top:8px}
a{color:var(--blue)}
.content a{color:var(--blue)}
.foot{margin-top:18px;border-top:2px solid var(--black);padding-top:10px;color:#444;font-size:12px;line-height:1.5}

/* ── franja de iconos al pie (programas iconizados) ─────────────────────────── */
.iconstrip{flex:none;display:flex;align-items:center;gap:10px;padding:4px 8px;border-top:2px solid var(--black);
  background:var(--cyan);min-height:44px}
.pico{display:flex;flex-direction:column;align-items:center;gap:1px;text-decoration:none;color:#000;width:64px;padding:2px}
.pico-ic{width:30px;height:24px;display:flex;align-items:center;justify-content:center;font-size:16px;background:var(--white);border:2px solid var(--black)}
.pico-lb{font-size:11px;text-align:center;color:#000;background:var(--cyan);padding:0 2px;white-space:nowrap}
.pico.on .pico-ic{background:var(--amber);color:#fff}
.pico.on .pico-lb{background:#000;color:#fff}
.pico:hover .pico-ic{background:var(--blue);color:#fff}
.icoclock{margin-left:auto;font-weight:700;color:#000;background:var(--white);border:2px solid var(--black);padding:2px 8px}

.toast{position:fixed;left:50%;bottom:58px;transform:translateX(-50%) translateY(8px);z-index:120;
  background:var(--hi);color:#000;font-size:12px;padding:4px 12px;border:2px solid var(--black);
  opacity:0;pointer-events:none;transition:opacity .12s,transform .12s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

/* ── móvil: los paneles del mosaico pasan a vertical ────────────────────────── */
@media (max-width:760px){
  .tiles{flex-direction:column}
  .win.exec{flex:0 0 auto;max-width:none;max-height:42vh}
  .tiles-home .win.exec{max-height:none}
  .win.app{flex:1 0 auto}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .iconstrip{flex-wrap:wrap;min-height:auto}
  .icoclock{margin-left:0}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Reloj de la franja de iconos (hora real).
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var el=document.getElementById('clock');
    if(el) el.textContent=(h<10?'0':'')+h+':'+(m<10?'0':'')+m;
  }
  tick(); setInterval(tick,20000);

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }

  // Panel ACTIVO: solo el activo lleva la barra de título rellena (como en 1.0).
  var wins=[].slice.call(document.querySelectorAll('.win'));
  function activate(w){ wins.forEach(function(x){ x.classList.toggle('is-active', x===w); }); }
  wins.forEach(function(w){
    w.addEventListener('pointerdown', function(e){ if(e.target.closest('.drop'))return; activate(w); });
    w.addEventListener('focus', function(){ activate(w); });
  });

  // Menús (barra de menús y caja de control): se abren hacia ABAJO, funcionales.
  var menus=[].slice.call(document.querySelectorAll('[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var t=m.querySelector('.mt,.ctrl-b');
    if(!t) return;
    t.addEventListener('click', function(e){ e.stopPropagation();
      var was=m.classList.contains('open'); closeMenus();
      if(!was){ m.classList.add('open'); var w=m.closest('.win'); if(w) activate(w); } });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenus(); });

  // Acciones de los menús.
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); closeMenus();
      var a=b.getAttribute('data-action'), win=b.closest('.win');
      if(a==='close'){ window.location.href='/versions/'; }
      else if(a==='iconize'){ if(win){ win.style.display='none';
          var other=wins.filter(function(w){return w!==win && w.style.display!=='none';})[0];
          if(other){ other.style.flex='1'; activate(other); } toast('Programa iconizado'); } }
      else if(a==='restore'){ wins.forEach(function(w){ w.style.display=''; w.style.flex=''; }); toast('Ventanas restauradas'); }
      else if(a==='selectall'){ var pane=win?win.querySelector('.pane'):null; if(pane){ var r=document.createRange();
          r.selectNodeContents(pane); var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); } }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });
})();
</script>`;
