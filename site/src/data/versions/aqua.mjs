// @ts-check
/**
 * Renderizador de la versión «Aqua» (Mac OS X, 2000-2003) — MULTIPÁGINA.
 *
 * El portafolio como un sitio de la época: varias páginas reales con URL propia
 * (/versions/aqua/, /trabajo/, /sobre/, /proyectos/, /contacto/), navegación
 * entre ellas, barra de menús FUNCIONAL (menús desplegables de verdad), ventana
 * Aqua con pinstripes y semáforo funcional, botones gel, botón por defecto azul
 * que pulsa (y responde a Return) y Dock con ampliación real. Lucida Grande.
 * Aquí SÍ hay imágenes (usa `case.media`). Página independiente (Blank).
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Aqua (user interface)» y «Mac OS X 10.0» (Wikipedia); Lucida Grande.
 * Aqua: Macworld 6-ene-2000; Public Beta 13-sep-2000; 10.0 «Cheetah» 24-mar-2001.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/aqua/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

/** Las páginas del sitio y su etiqueta en la navegación. */
const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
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

/* ── Contenido por página ──────────────────────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <div class="hero">
          <h1>${esc(p.profile.name)}</h1>
          <p class="role">${esc(p.profile.roleFull)}</p>
          <p class="lead">${esc(p.profile.lead)}</p>
          <div class="loading" aria-hidden="true"><span class="bar"><i></i></span><span>Bienvenido al portafolio&hellip;</span></div>
        </div>

        <h2 class="sec">En números</h2>
        <div class="nums">
${p.numbers.map(n => `          <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
        </div>

        <h2 class="sec">Explora</h2>
        <div class="cards-nav">
          <a class="navcard" href="${url('trabajo')}"><b>Trabajo en empresa</b><span>${esc(p.cases.length)} casos con pantallas reales</span></a>
          <a class="navcard" href="${url('sobre')}"><b>Sobre mí</b><span>Trayectoria, forma de trabajar y stack</span></a>
          <a class="navcard" href="${url('proyectos')}"><b>Proyectos propios</b><span>${esc(p.projects.length)} cosas que construyo por fuera</span></a>
          <a class="navcard" href="${url('contacto')}"><b>Contacto</b><span>Hablemos de arquitectura y producto</span></a>
        </div>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const rows = p.cases.map(c => `          <tr>
            <td class="shotcell">${shotImg(c.media)}</td>
            <td>
              <p class="cname">${esc(c.name)}</p>
              <p class="cmeta">${esc(c.meta)}</p>
              <p>${esc(c.description)}</p>
              <p class="cstack">${c.stack.map(s => `<span class="pill">${esc(s)}</span>`).join(' ')}</p>${c.link ? `
              <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &#8599;</a></p>` : ''}
            </td>
          </tr>`).join('\n');
  return `        <h1>${esc(p.copy.casesTitle)}</h1>
        <p class="lead">${esc(p.copy.casesIntro)}</p>
        <table>
${rows}
        </table>`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.aboutHeading)}</h1>
        <div class="facts">
${p.facts.map(f => `          <div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
        </div>
        <p class="lead" style="max-width:62ch">${esc(p.copy.aboutLead)}</p>

        <h3 class="block">${esc(p.copy.numbersTitle)}</h3>
        <div class="nums">
${p.numbers.map(n => `          <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
        </div>

        <h3 class="block">${esc(p.copy.experienceTitle)}</h3>
        <ul class="list">
${p.experience.map(j => `          <li class="job"><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
        </ul>

        <h3 class="block">Cómo trabajo y lidero</h3>
        <div class="cols">
          <div class="card"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `            <li><b>${esc(w.title)}</b><span>${esc(w.desc)}</span></li>`).join('\n')}
          </ul></div>
          <div class="card"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `            <li><b>${esc(w.title)}</b><span>${esc(w.desc)}</span></li>`).join('\n')}
          </ul></div>
        </div>

        <h3 class="block">${esc(p.copy.stackTitle)}</h3>
${p.stackGroups.map(g => `        <p style="font-size:12px;color:#1b3f6e;margin:6px 0 2px"><b>${esc(g.label)}</b></p>
        <div class="keys">${g.items.map(x => `<span class="pill">${esc(x)}</span>`).join('')}</div>`).join('\n')}

        <h3 class="block">${esc(p.copy.hobbiesTitle)}</h3>
        <div class="hob">
${p.hobbies.map(h => `          <div class="h"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
        </div>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.projectsTitle)}</h1>
        <p class="lead">${esc(p.copy.projectsIntro)}</p>
        <ul class="list">
${p.projects.map(pr => `          <li>${esc(pr.title)} <span style="color:#6a7686">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
        </ul>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.contactHeading)}</h1>
        <p style="color:#2b3340;max-width:52ch">${esc(p.copy.contactBody)}</p>
        <div class="actions">
          <a class="aqua-btn default" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escríbeme en LinkedIn</a>
          <a class="aqua-btn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </div>
        <p class="loc">${esc(p.profile.location)} &middot; Pulsa <b>Return</b> para el botón por defecto.</p>`;
}

/* ── Chrome (igual en todas las páginas) ───────────────────────────────────── */

function menubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const vis = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `<div class="menubar" id="menubar">
  <div class="menu" data-menu><button class="mtitle apple" aria-label="Menú Apple"><svg viewBox="0 0 14 17" width="13" height="16"><path fill="currentColor" d="M9.9 9c0-1.8 1.5-2.7 1.6-2.8-.9-1.3-2.2-1.4-2.7-1.5-1.1-.1-2.2.7-2.8.7-.6 0-1.5-.6-2.4-.6C2.3 4.8 1 5.6.4 6.8c-1.3 2.3-.3 5.6.9 7.5.6.9 1.4 1.8 2.4 1.8s1.3-.6 2.4-.6 1.4.6 2.4.6 1.6-.8 2.3-1.8c.4-.6.6-1.2.6-1.3 0 0-1.5-.6-1.5-2.1zM8.2 3.8c.5-.6.9-1.5.8-2.4-.8 0-1.6.5-2.1 1.1-.5.6-.9 1.4-.8 2.3.8.1 1.6-.4 2.1-1z"/></svg></button>
    <div class="drop"><a href="${url('')}">Ir al inicio</a><a href="${url('sobre')}">Acerca de Iván&hellip;</a><div class="sep"></div><a href="/versions/">Todas las versiones</a><a href="/">Sitio actual (ivansantander.com)</a></div></div>
  <div class="menu" data-menu><button class="mtitle"><b>Finder</b></button>
    <div class="drop"><a href="${url('')}">Inicio</a><a href="${url('sobre')}">Acerca de Iván&hellip;</a><div class="sep"></div><button data-action="close">Cerrar (volver a Versions)</button></div></div>
  <div class="menu" data-menu><button class="mtitle">Archivo</button>
    <div class="drop"><a href="${url('trabajo')}">Abrir Trabajo</a><a href="${url('proyectos')}">Abrir Proyectos</a><div class="sep"></div><a href="/">Abrir sitio actual</a><button data-action="close">Cerrar ventana</button></div></div>
  <div class="menu" data-menu><button class="mtitle">Edición</button>
    <div class="drop"><button data-action="copylink">Copiar enlace de esta página</button><button data-action="selectall">Seleccionar todo</button><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Buscar a Iván en LinkedIn</a></div></div>
  <div class="menu" data-menu><button class="mtitle">Visualización</button>
    <div class="drop">${vis}</div></div>
  <div class="menu" data-menu><button class="mtitle">Ventana</button>
    <div class="drop"><button data-action="min">Minimizar</button><button data-action="zoom">Zoom</button><div class="sep"></div><a href="${url('')}">Traer el inicio al frente</a></div></div>
  <div class="menu" data-menu><button class="mtitle">Ayuda</button>
    <div class="drop"><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escríbeme en LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a><div class="sep"></div><a href="${url('sobre')}">Sobre esta versión (Aqua)</a></div></div>
  <span class="spacer"></span>
  <span class="clock" id="clock">9:41 a.&nbsp;m.</span>
</div>`;
}

function dock(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `<nav class="dock" id="dock" aria-label="Dock">
  <a class="dock-item" data-label="Inicio" href="${url('')}">&#127968;</a>
  <a class="dock-item" data-label="Trabajo" href="${url('trabajo')}">&#128188;</a>
  <a class="dock-item" data-label="Sobre mí" href="${url('sobre')}">&#128100;</a>
  <a class="dock-item" data-label="Proyectos" href="${url('proyectos')}">&#129520;</a>
  <a class="dock-item" data-label="Contacto" href="${url('contacto')}">&#9993;</a>
  <span class="sep"></span>
  <a class="dock-item" data-label="Todas las versiones" href="/versions/">&#127760;</a>
  <a class="dock-item" data-label="LinkedIn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">&#128279;</a>
  <a class="dock-item" data-label="GitHub" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">&#128187;</a>
</nav>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  const seg = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return STYLE +
`${menubar(active, p)}

<div class="desk">
  <div class="win" id="win">
    <div class="titlebar">
      <div class="lights">
        <span class="light red" id="tl-close" role="button" title="Cerrar"></span>
        <span class="light yel" id="tl-min" role="button" title="Minimizar"></span>
        <span class="light grn" id="tl-zoom" role="button" title="Zoom"></span>
      </div>
      <div class="title">${esc(winTitle)}</div>
    </div>
    <div class="body">
      <div class="toolbar"><div class="seg">${seg}</div></div>
      <div class="pad">
${content}

        <div class="foot">
          <p><b>Versión «Aqua»</b> &mdash; un sitio multipágina, como se hacían en 2000. Apple present&oacute; Aqua en
          Macworld el 6 de enero de 2000; Steve Jobs: &laquo;when you saw it you wanted to lick it&raquo;. Public Beta el
          13 de septiembre de 2000; Mac OS X 10.0 &laquo;Cheetah&raquo; el 24 de marzo de 2001. Pinstripes, sem&aacute;foro,
          botones gel, bot&oacute;n azul que pulsa y Dock con ampliaci&oacute;n. Tipograf&iacute;a Lucida Grande.</p>
          <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
        </div>
      </div>
    </div>
  </div>
</div>

${dock(active, p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'aqua',
  title: 'Aqua (Mac OS X, 2000) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Aqua (Mac OS X, 2000)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Aqua)`, body: chrome(p, 'trabajo', `${p.profile.name} — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Aqua)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Aqua)`, body: chrome(p, 'proyectos', `${p.profile.name} — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Aqua)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script (iguales en todas las páginas) ────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
<style>
/* ── /versions/aqua/ — Mac OS X «Aqua» (2000), multipágina ───────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  --aqua:#2f7bd8; --aqua-dk:#1b57a8; --ink:#1d2430;
  --pin1:#ffffff; --pin2:#eef3fa;
  --font:"Lucida Grande","Lucida Sans Unicode","Lucida Sans","Nunito Sans",-apple-system,"Helvetica Neue",Helvetica,Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--font);color:var(--ink);line-height:1.5;min-height:100vh;
  background:radial-gradient(130% 90% at 50% 0%,#8fc0f2 0%,#4d8ad8 34%,#1f5cae 66%,#0b3576 100%) fixed;
  padding-bottom:120px;-webkit-font-smoothing:antialiased}

/* barra de menús (blanca, 2000) con menús desplegables funcionales */
.menubar{position:sticky;top:0;z-index:100;height:24px;display:flex;align-items:center;gap:2px;
  padding:0 8px;font-size:13px;color:#1b1b1b;background:linear-gradient(#ffffff,#e9e9e9);
  border-bottom:1px solid #a9a9a9;box-shadow:0 1px 0 rgba(255,255,255,.7) inset}
.menu{position:relative;height:100%;display:flex;align-items:center}
.mtitle{font:inherit;color:#1b1b1b;background:none;border:0;cursor:default;padding:3px 9px;border-radius:4px;display:flex;align-items:center;height:20px}
.mtitle.apple{padding:3px 8px}
.menu.open .mtitle,.mtitle:hover{background:var(--aqua);color:#fff}
.menu.open .mtitle svg path,.mtitle:hover svg path{fill:#fff}
.menu .drop{position:absolute;top:100%;left:0;min-width:214px;display:none;
  background:rgba(246,248,251,.98);border:1px solid #8f9aa6;border-top:0;border-radius:0 0 7px 7px;
  box-shadow:0 12px 26px rgba(0,0,0,.3);padding:5px;z-index:200}
.menu.open .drop{display:block}
.menu .drop a,.menu .drop button{display:block;width:100%;text-align:left;font:inherit;font-size:13px;
  padding:4px 16px;border:0;background:none;color:#16181b;text-decoration:none;cursor:default;border-radius:4px;white-space:nowrap}
.menu .drop a.on::before{content:"\\2713\\00A0";margin-left:-14px}
.menu .drop a:hover,.menu .drop button:hover{background:var(--aqua);color:#fff}
.menu .drop .sep{height:1px;background:#d2d7dd;margin:5px 8px}
.spacer{margin-left:auto}
.clock{font-variant-numeric:tabular-nums;padding-right:4px}

.desk{display:flex;justify-content:center;padding:34px 16px 0}
.win{width:100%;max-width:900px;border-radius:9px 9px 7px 7px;overflow:hidden;
  box-shadow:0 26px 70px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.28);background:#f6f6f6;transition:max-width .25s ease}
.win.zoomed{max-width:1180px}
.titlebar{position:relative;height:42px;display:flex;align-items:center;border-bottom:1px solid #9a9a9a;
  background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.5) 0 1px,rgba(255,255,255,0) 1px 2px),linear-gradient(#eeeeee,#cfcfcf)}
.lights{display:flex;gap:8px;padding-left:12px}
.light{width:14px;height:14px;border-radius:50%;cursor:pointer;position:relative;border:1px solid rgba(0,0,0,.35);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.8),inset 0 -2px 3px rgba(0,0,0,.25)}
.light.red{background:radial-gradient(circle at 35% 28%,#ffb3ab,#ee6a5f 60%,#c23b32)}
.light.yel{background:radial-gradient(circle at 35% 28%,#ffe8a8,#f5bd4f 60%,#c98a1e)}
.light.grn{background:radial-gradient(circle at 35% 28%,#c3f0a6,#61c454 60%,#2f8c33)}
.light::after{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;line-height:1;color:rgba(0,0,0,.55);opacity:0;transition:opacity .12s}
.titlebar:hover .light.red::after{content:"\\00D7";opacity:1}
.titlebar:hover .light.yel::after{content:"\\2212";opacity:1}
.titlebar:hover .light.grn::after{content:"+";opacity:1}
.titlebar .title{position:absolute;left:0;right:0;text-align:center;font-weight:700;font-size:13px;color:#3a3a3a;text-shadow:0 1px 0 rgba(255,255,255,.8);pointer-events:none}

.win .body{max-height:20000px;overflow:hidden;transition:max-height .25s ease}
.win.minimized .body{max-height:0}
.toolbar{background:linear-gradient(#f0f0f0,#dcdcdc);border-bottom:1px solid #bcbcbc;padding:8px 14px}
.seg{display:inline-flex;border:1px solid #8fa7c8;border-radius:9px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.15)}
.seg a{padding:6px 14px;font-size:13px;font-weight:600;color:#1b3f6e;text-decoration:none;background:linear-gradient(#ffffff,#dfe9f6);border-right:1px solid #9fb6d4}
.seg a:last-child{border-right:0}
.seg a:hover{background:linear-gradient(#eaf2ff,#c7dcf7)}
.seg a.on{background:linear-gradient(#2f7bd8,#1f5cae);color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.3)}

.pad{padding:24px 28px 30px;background-image:repeating-linear-gradient(0deg,var(--pin1) 0 1px,var(--pin2) 1px 2px)}
h1{font-size:30px;letter-spacing:-.01em}
.hero .role{color:#5a6472;font-size:14px;margin-top:2px}
.lead{margin-top:10px;max-width:60ch;color:#2b3340}
.loading{display:flex;align-items:center;gap:10px;margin:16px 0 4px;color:#5a6472;font-size:12px}
.bar{flex:0 0 190px;height:14px;border-radius:8px;border:1px solid #7f9dc8;overflow:hidden;background:#eaf0f8}
.bar i{display:block;height:100%;background:repeating-linear-gradient(-45deg,#3b82e0 0 11px,#a8ccf2 11px 22px);background-size:31px 31px;animation:stripe .6s linear infinite}
@keyframes stripe{from{background-position:0 0}to{background-position:31px 0}}

.cards-nav{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
.navcard{display:block;background:linear-gradient(#ffffff,#eef4fb);border:1px solid #c7d4e4;border-radius:10px;padding:14px 16px;text-decoration:none;color:inherit;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.navcard:hover{background:linear-gradient(#eaf2ff,#d7e6f8)}
.navcard b{color:#13365f;font-size:15px}
.navcard span{display:block;color:#5a6472;font-size:12px;margin-top:2px}

h2.sec{font-size:19px;margin:26px 0 10px;color:#13365f;padding-bottom:5px;border-bottom:1px solid #c7d4e4;display:flex;align-items:center;gap:9px}
h2.sec::before{content:"";width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#bfe0ff,var(--aqua) 60%,var(--aqua-dk));box-shadow:inset 0 1px 1px rgba(255,255,255,.8)}
h3.block{font-size:14px;color:#1b3f6e;margin:16px 0 6px;text-transform:uppercase;letter-spacing:.06em}

table{border-collapse:separate;border-spacing:0;width:100%;border:1px solid #b9c7da;border-radius:8px;overflow:hidden;background:#fff;margin-top:10px}
td{padding:14px;vertical-align:top;border-bottom:1px solid #dfe6ef}
tr:last-child td{border-bottom:0}
tr:nth-child(odd){background:#eef4fb}
tr:nth-child(even){background:#ffffff}
.shotcell{width:188px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border-radius:6px;border:1px solid #fff;box-shadow:0 0 0 1px #9fb0c6,0 3px 8px rgba(0,0,0,.25);background:#000}
.phones{display:inline-flex;gap:5px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cname{font-weight:700;font-size:16px}
.cmeta{color:#6a7686;font-size:11px;text-transform:uppercase;letter-spacing:.07em;margin:1px 0 7px}
.cstack{margin-top:7px}

.pill{display:inline-block;font-size:12px;font-weight:600;color:#13406f;padding:2px 10px;border-radius:11px;background:linear-gradient(#ffffff,#e7f0fb 50%,#cfe2f7);border:1px solid #9cbce0;margin:2px 1px;box-shadow:inset 0 1px 0 #fff}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 12px}
.fact{background:#fff;border:1px solid #c7d4e4;border-radius:8px;padding:8px 12px;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.fact .k{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#8795a6}
.fact .v{font-weight:600;color:#1d2430}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:10px 0 8px}
.num{background:linear-gradient(#ffffff,#eaf2fc);border:1px solid #c7d4e4;border-radius:9px;text-align:center;padding:12px 8px}
.num b{display:block;font-size:24px;color:var(--aqua-dk)}
.num span{font-size:11px;color:#5a6472;line-height:1.3;display:block;margin-top:3px}
ul.list{list-style:none;margin-top:6px}
ul.list li{position:relative;padding:4px 0 4px 20px}
ul.list li::before{content:"";position:absolute;left:3px;top:10px;width:7px;height:7px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#bfe0ff,var(--aqua))}
.job b{color:#13365f}.job .r{font-weight:700}.job .t{color:#49535f}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.card{background:#fff;border:1px solid #c7d4e4;border-radius:9px;padding:14px}
.card h4{color:#13365f;margin-bottom:8px}
.card li{list-style:none;margin-bottom:8px}.card li b{color:#1d2430}.card li span{display:block;color:#5a6472;font-size:13px}
.keys{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.hob .h{background:#fff;border:1px solid #c7d4e4;border-radius:9px;padding:12px}
.hob .hk{font-weight:700;color:#13365f;margin-bottom:3px}.hob .hv{color:#5a6472;font-size:13px}

.actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:12px}
.aqua-btn{position:relative;display:inline-block;text-decoration:none;font-weight:700;font-size:14px;color:#13365f;padding:8px 20px;border-radius:16px;border:1px solid #6f9fd8;background:linear-gradient(#ffffff,#dcebfb 48%,#b9d6f4 52%,#d4e8ff);box-shadow:inset 0 1px 0 #fff,0 1px 2px rgba(0,0,0,.25)}
.aqua-btn::before{content:"";position:absolute;left:4px;right:4px;top:3px;height:42%;border-radius:12px;background:linear-gradient(rgba(255,255,255,.85),rgba(255,255,255,0))}
.aqua-btn:hover{filter:brightness(1.03)}
.aqua-btn.default{color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.35);border-color:#1b57a8;background:linear-gradient(#8fc0f2,#2f7bd8 50%,#1f5cae 52%,#2f7bd8);animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{0%,100%{box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.3),0 0 0 0 rgba(47,123,216,.55)}50%{box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.3),0 0 0 7px rgba(47,123,216,0)}}
.loc{margin-top:12px;color:#6a7686;font-size:13px}
.foot{color:#49535f;font-size:12px;line-height:1.6;margin-top:22px;border-top:1px solid #c7d4e4;padding-top:14px}
.foot a,a{color:var(--aqua-dk)}

.dock{position:fixed;bottom:8px;left:50%;transform:translateX(-50%);z-index:60;display:flex;align-items:flex-end;gap:7px;padding:7px 12px 9px;background:linear-gradient(rgba(255,255,255,.4),rgba(255,255,255,.14));border:1px solid rgba(255,255,255,.55);border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.dock-item{width:46px;height:46px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:24px;text-decoration:none;transform-origin:bottom center;transition:transform .08s ease-out;color:#fff;background:linear-gradient(#bfe0ff,var(--aqua) 55%,var(--aqua-dk));border:1px solid rgba(255,255,255,.5);box-shadow:inset 0 2px 3px rgba(255,255,255,.6),0 2px 4px rgba(0,0,0,.3);position:relative}
.dock-item::after{content:attr(data-label);position:absolute;bottom:112%;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.72);color:#fff;font-size:11px;padding:2px 8px;border-radius:5px;white-space:nowrap;opacity:0;transition:opacity .1s;pointer-events:none}
.dock-item:hover::after{opacity:1}
.dock .sep{width:1px;height:38px;background:rgba(255,255,255,.5);margin:0 3px;align-self:center}

.toast{position:fixed;bottom:76px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:rgba(0,0,0,.8);color:#fff;font-size:13px;padding:8px 16px;border-radius:9px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:640px){
  .cols,.cards-nav{grid-template-columns:1fr}
  .nums{grid-template-columns:repeat(2,1fr)}
  .hob{grid-template-columns:1fr}
  table,td{display:block;width:auto}.shotcell{width:auto}
  .menubar{gap:0;font-size:12px}.mtitle{padding:3px 6px}
}
@media (prefers-reduced-motion:reduce){*{animation:none !important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Reloj real.
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var ap=h<12?'a.\\u00A0m.':'p.\\u00A0m.',hh=((h+11)%12)+1,mm=(m<10?'0':'')+m;
    var el=document.getElementById('clock'); if(el) el.textContent=hh+':'+mm+' '+ap;
  }
  tick(); setInterval(tick,20000);

  var win=document.getElementById('win');
  function toast(msg){
    var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on');
    clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600);
  }

  // Barra de menús FUNCIONAL: abrir/cerrar, cambiar con hover, ejecutar acciones.
  var menus=[].slice.call(document.querySelectorAll('.menu[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var title=m.querySelector('.mtitle');
    title.addEventListener('click', function(e){
      e.stopPropagation();
      var was=m.classList.contains('open'); closeMenus(); if(!was) m.classList.add('open');
    });
    title.addEventListener('mouseenter', function(){
      if(menus.some(function(x){ return x.classList.contains('open'); })){ closeMenus(); m.classList.add('open'); }
    });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenus(); });

  // Acciones de los items (data-action), reales.
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){
      e.preventDefault(); closeMenus();
      var a=b.getAttribute('data-action');
      if(a==='close'){ window.location.href='/versions/'; }
      else if(a==='min'){ win.classList.toggle('minimized'); }
      else if(a==='zoom'){ win.classList.toggle('zoomed'); }
      else if(a==='selectall'){
        var r=document.createRange(); r.selectNodeContents(document.querySelector('.pad'));
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado');
      }
      else if(a==='copylink'){
        var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Enlace copiado'); },function(){ toast(link); }); }
        else toast(link);
      }
    });
  });

  // Semáforo funcional.
  var close=document.getElementById('tl-close'), mini=document.getElementById('tl-min'), zoom=document.getElementById('tl-zoom');
  if(close) close.addEventListener('click', function(){ window.location.href='/versions/'; });
  if(mini) mini.addEventListener('click', function(){ win.classList.toggle('minimized'); });
  if(zoom) zoom.addEventListener('click', function(){ win.classList.toggle('zoomed'); });

  // Return activa el botón por defecto (azul pulsante).
  document.addEventListener('keydown', function(e){
    if(e.key==='Enter'){
      var tag=(document.activeElement&&document.activeElement.tagName)||'';
      if(tag==='A'||tag==='BUTTON'||tag==='INPUT'||tag==='TEXTAREA') return;
      var def=document.querySelector('.aqua-btn.default'); if(def){ e.preventDefault(); def.click(); }
    }
  });

  // Dock con ampliación real.
  var dock=document.getElementById('dock');
  if(dock){
    var items=[].slice.call(dock.querySelectorAll('.dock-item'));
    dock.addEventListener('mousemove', function(e){
      items.forEach(function(it){
        var r=it.getBoundingClientRect(), c=r.left+r.width/2, d=Math.abs(e.clientX-c);
        var s=1+0.85*Math.exp(-(d*d)/(2*62*62));
        it.style.transform='scale('+s.toFixed(3)+')';
        it.style.marginLeft=((s-1)*6)+'px'; it.style.marginRight=((s-1)*6)+'px';
      });
    });
    dock.addEventListener('mouseleave', function(){ items.forEach(function(it){ it.style.transform='scale(1)'; it.style.marginLeft=''; it.style.marginRight=''; }); });
  }
})();
</script>`;
