// @ts-check
/**
 * Renderizador de la versión «NeXTSTEP» (1989) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como el escritorio de NeXTSTEP, el sistema de las estaciones
 * NeXT de Steve Jobs: menú PRINCIPAL VERTICAL flotante arriba-izquierda (no una
 * barra horizontal) con submenús que se abren a la derecha; DOCK VERTICAL a la
 * derecha con «tiles» biselados; ventanas grises con biseles «chiseled steel»,
 * barra de título centrada, botones de cerrar y miniaturizar a la derecha y
 * barra de desplazamiento a la IZQUIERDA. Tipografía Helvetica. Reloj vivo en
 * el dock. Ventana arrastrable. Varias páginas con URL propia.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «NeXTSTEP» (Wikipedia): presentado en 1988, NeXTSTEP 1.0 en 1989;
 * UI monocromática/gris, Display PostScript, Helvetica como tipografía del
 * sistema, el Dock y el menú vertical como señas de identidad. Helvetica no es
 * libre: se usa como primera opción con fallback a Arial/Helvetica Neue.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/nextstep/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio', icon: '&#8962;' },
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
          <h1>${esc(p.profile.name)}</h1>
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

/* ── Chrome: menú vertical, dock vertical, ventana NeXT ─────────────────────── */

/** Menú PRINCIPAL vertical flotante (seña de identidad de NeXTSTEP). */
function mainMenu(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const ver = NAV.map(n => `      <a class="mi${n.path === active ? ' on' : ''}" href="${url(n.path)}">${n.label}</a>`).join('\n');
  return `  <div class="nmenu" id="nmenu">
    <div class="nm-title">Portafolio</div>
    <div class="nm-item has-sub" data-sub="ver"><span>Ver</span><span class="arr">&#9654;</span>
      <div class="nm-sub" id="sub-ver">
${ver}
      </div>
    </div>
    <div class="nm-item has-sub" data-sub="edic"><span>Edici&oacute;n</span><span class="arr">&#9654;</span>
      <div class="nm-sub" id="sub-edic">
        <button class="mi" data-action="copylink">Copiar direcci&oacute;n</button>
        <button class="mi" data-action="selectall">Seleccionar todo</button>
      </div>
    </div>
    <div class="nm-item has-sub" data-sub="enl"><span>Enlaces</span><span class="arr">&#9654;</span>
      <div class="nm-sub" id="sub-enl">
        <a class="mi" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a class="mi" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a class="mi" href="/versions/">Otras versiones</a>
        <a class="mi" href="/">Sitio actual</a>
      </div>
    </div>
    <button class="nm-item solo" data-action="min">Miniaturizar</button>
    <a class="nm-item solo" href="/versions/">Salir</a>
  </div>`;
}

/** Dock vertical a la derecha, con tiles biselados. */
function dock(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const tiles = [
    { href: url(''), ic: '&#8962;', label: 'Inicio' },
    { href: url('trabajo'), ic: '&#128188;', label: 'Trabajo' },
    { href: url('proyectos'), ic: '&#129520;', label: 'Proyectos' },
    { href: url('sobre'), ic: '&#128100;', label: 'Sobre m&iacute;' },
    { href: url('contacto'), ic: '&#9993;&#65039;', label: 'Contacto' },
  ];
  return `  <div class="dock" id="dock">
${tiles.map(t => `    <a class="tile" href="${t.href}" title="${t.label}"><span class="t-ic">${t.ic}</span><span class="t-dot"></span></a>`).join('\n')}
    <div class="tile clocktile" title="Hora"><span class="clock" id="clock">00:00</span></div>
    <a class="tile nextlogo" href="/versions/" title="Otras versiones"><span class="t-ic">&#9632;</span></a>
  </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE +
`<div class="screen" id="screen">
${mainMenu(active, p)}
${dock(p)}
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <button class="tb-btn" id="wb-min" title="Miniaturizar" aria-label="Miniaturizar"><span class="g-min"></span></button>
      <span class="wtitle">${esc(winTitle)}</span>
      <button class="tb-btn" id="wb-close" title="Cerrar" aria-label="Cerrar"><span class="g-close"></span></button>
    </div>
    <div class="winbody">
      <div class="scrollgutter" aria-hidden="true"><span class="sg-up">&#9650;</span><span class="sg-track"></span><span class="sg-dn">&#9660;</span></div>
      <main class="content" id="content">
${content}
        <div class="foot">
          <p><b>Versi&oacute;n &laquo;NeXTSTEP&raquo;</b> (1989). El sistema de las estaciones NeXT de Steve Jobs: men&uacute; principal
          <b>vertical</b> (no una barra superior), <b>Dock</b> vertical a la derecha con tiles biselados, ventanas grises con biseles
          &laquo;chiseled&raquo; y la barra de desplazamiento a la <b>izquierda</b>. Tipograf&iacute;a Helvetica, Display PostScript.
          La ventana se puede <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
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
  slug: 'nextstep',
  title: 'NeXTSTEP (1989) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — NeXTSTEP (1989)`, body: chrome(p, '', `${p.profile.name}`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (NeXTSTEP)`, body: chrome(p, 'trabajo', `Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (NeXTSTEP)`, body: chrome(p, 'sobre', `Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (NeXTSTEP)`, body: chrome(p, 'proyectos', `Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (NeXTSTEP)`, body: chrome(p, 'contacto', `Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/nextstep/ — NeXTSTEP (1989) ───────────────────────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Helvetica no es libre aquí: primera opción con fallback a Helvetica Neue/Arial.
   Biseles NeXT: luz #fff arriba-izquierda, sombra #555/#000 abajo-derecha,
   con un borde negro exterior fino («chiseled steel»). */
:root{
  --sans:"Helvetica Neue",Helvetica,Arial,sans-serif;
  --gray:#a8a8a8; --face:#aaaaaa; --panel:#bdbdbd; --lit:#ffffff; --mid:#888888; --dk:#555555; --ink:#111;
  --sel:#000000;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--gray)}
body{font-family:var(--sans);font-size:13px;color:var(--ink);min-height:100vh;
  background-color:var(--gray);
  background-image:radial-gradient(rgba(0,0,0,.08) 1px,transparent 1px);background-size:4px 4px}

/* bisel reutilizable */
.bevel{border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.bevel-in{border:1px solid #000;box-shadow:inset 1px 1px 0 var(--dk),inset -1px -1px 0 var(--lit)}

.screen{min-height:100vh;position:relative;padding:40px 92px 40px 40px}

/* menú principal VERTICAL flotante */
.nmenu{position:fixed;top:16px;left:16px;z-index:40;width:150px;background:var(--face);
  border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk),2px 2px 3px rgba(0,0,0,.35)}
.nm-title{background:var(--mid);color:#fff;font-weight:700;font-size:13px;padding:4px 8px;border-bottom:1px solid #000;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.nm-item{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left;
  font-family:var(--sans);font-size:13px;color:var(--ink);background:var(--face);border:0;border-bottom:1px solid var(--mid);
  box-shadow:inset 0 1px 0 var(--lit);padding:6px 8px;cursor:default;text-decoration:none}
.nm-item:hover,.nm-item.open{background:var(--sel);color:#fff}
.nm-item .arr{font-size:9px;opacity:.7}
.nm-item.solo{color:var(--ink)}
.nm-sub{position:absolute;left:100%;top:0;min-width:160px;display:none;background:var(--face);
  border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk),2px 2px 3px rgba(0,0,0,.35)}
.nm-item.open .nm-sub{display:block}
.nm-sub .mi{display:block;width:100%;text-align:left;font-family:var(--sans);font-size:13px;color:var(--ink);
  background:var(--face);border:0;border-bottom:1px solid var(--mid);box-shadow:inset 0 1px 0 var(--lit);padding:6px 10px;cursor:default;text-decoration:none}
.nm-sub .mi:hover{background:var(--sel);color:#fff}
.nm-sub .mi.on{font-weight:700}
.nm-sub .mi.on::after{content:"\\00A0\\25C0";font-size:9px}

/* dock vertical a la derecha */
.dock{position:fixed;top:16px;right:10px;z-index:40;display:flex;flex-direction:column;gap:3px;
  background:var(--mid);padding:3px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.tile{width:58px;height:58px;display:flex;align-items:center;justify-content:center;position:relative;text-decoration:none;color:var(--ink);
  background:var(--face);border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk);cursor:default}
.tile:hover{background:#c4c4c4}
.tile:active{box-shadow:inset 1px 1px 0 var(--dk),inset -1px -1px 0 var(--lit)}
.t-ic{font-size:28px;line-height:1}
.t-dot{position:absolute;left:3px;bottom:3px;width:5px;height:5px;background:#000;border-radius:0}
.tile.clocktile{font-size:13px}
.clock{font-weight:700;letter-spacing:.02em}
.tile.nextlogo{background:#000;color:#fff}
.tile.nextlogo .t-ic{color:#fff;font-size:22px}

/* ventana NeXT */
.win{max-width:860px;margin:6px auto 0;background:var(--face);position:relative;z-index:10;
  border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk),3px 3px 6px rgba(0,0,0,.4)}
.titlebar{height:24px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2px 3px;
  background:linear-gradient(180deg,#c6c6c6,#9c9c9c);border-bottom:1px solid #000;cursor:default;user-select:none;
  box-shadow:inset 0 1px 0 var(--lit)}
.wtitle{flex:1;text-align:center;font-weight:700;font-size:13px;color:#000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tb-btn{width:18px;height:18px;flex:none;background:var(--face);cursor:pointer;display:flex;align-items:center;justify-content:center;
  border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.tb-btn:active{box-shadow:inset 1px 1px 0 var(--dk),inset -1px -1px 0 var(--lit)}
.g-min{width:8px;height:8px;border:1px solid #000;background:#cfcfcf}
.g-close{width:9px;height:9px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:4px;top:-1px;width:1px;height:11px;background:#000}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

.winbody{display:flex;background:var(--face);padding:3px}
.scrollgutter{width:17px;flex:none;display:flex;flex-direction:column;background:var(--panel);border:1px solid #000;
  box-shadow:inset 1px 1px 0 var(--dk),inset -1px -1px 0 var(--lit)}
.scrollgutter span{display:flex;align-items:center;justify-content:center;font-size:9px;color:#333}
.sg-up,.sg-dn{height:17px;background:var(--face);border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.sg-track{flex:1}

.content{flex:1;background:#fff;padding:16px 18px 20px;min-height:380px;overflow:auto;border:1px solid #000;
  box-shadow:inset 1px 1px 0 var(--dk)}
.content h1{font-size:19px;color:#000;margin-bottom:4px;letter-spacing:-.01em}
.content .role{color:#444;margin-bottom:8px}
.lead{color:#222;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:14px;color:#000;margin:18px 0 10px;padding:3px 0;border-top:2px solid #000;border-bottom:1px solid #000;font-weight:700}
.welcome{background:#ededed;padding:12px 14px;margin-bottom:6px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.welcome h1{color:#000}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.num{background:#ededed;text-align:center;padding:10px 6px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.num b{display:block;font-size:20px;color:#000}
.num span{font-size:11px;color:#555;display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.card{display:block;background:#ededed;padding:10px 12px;text-decoration:none;color:#000;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.card:active{box-shadow:inset 1px 1px 0 var(--dk),inset -1px -1px 0 var(--lit)}
.card .ic{font-size:20px}
.card b{display:block;color:#000;margin:4px 0 2px}
.card .d{font-size:11px;color:#555}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #ccc}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:14px;color:#000}
.cmeta{color:#777;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#1a6a1a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:#ededed;padding:7px 11px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.fact .k{font-size:10px;text-transform:uppercase;color:#777;letter-spacing:.05em}
.fact .v{font-weight:700;color:#000}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:#000}
.list .r{font-weight:700;color:#000}.list .t{color:#555}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:#ededed;padding:11px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.panel h4{color:#000;margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#000}
.gk{color:#000;margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:var(--face);padding:1px 8px;font-size:12px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hob .hh{background:#ededed;padding:10px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.hob .hk{font-weight:700;color:#000;margin-bottom:3px}.hob .hv{color:#555;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#000;font-size:13px;padding:5px 18px;background:var(--face);cursor:pointer;
  border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk)}
.btn:active{box-shadow:inset 1px 1px 0 var(--dk),inset -1px -1px 0 var(--lit)}
.loc{color:#777;margin-top:8px}
a{color:#000;text-decoration:underline}
.foot{margin-top:20px;border-top:1px solid #ccc;padding-top:12px;color:#666;font-size:11px;line-height:1.6}

.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:var(--face);color:#000;
  font-size:12px;padding:6px 14px;border:1px solid #000;box-shadow:inset 1px 1px 0 var(--lit),inset -1px -1px 0 var(--dk);opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:760px){
  .screen{padding:12px 12px 80px}
  .nmenu{position:static;width:auto;margin-bottom:10px;display:flex;flex-wrap:wrap}
  .nm-title{width:100%}
  .nm-item{flex:1 1 40%}
  .nm-sub{position:static;display:block;flex-basis:100%}
  .nm-item .arr{display:none}
  .dock{flex-direction:row;top:auto;bottom:0;left:0;right:0;justify-content:center;flex-wrap:wrap}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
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

  // Menú principal vertical: submenús al pasar/hacer clic.
  var items=[].slice.call(document.querySelectorAll('.nm-item.has-sub'));
  function closeAll(){ items.forEach(function(it){ it.classList.remove('open'); }); }
  items.forEach(function(it){
    it.addEventListener('click', function(e){ e.stopPropagation(); var was=it.classList.contains('open'); closeAll(); if(!was) it.classList.add('open'); });
    it.addEventListener('mouseenter', function(){ if(items.some(function(x){return x.classList.contains('open');})){ closeAll(); it.classList.add('open'); } });
  });
  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeAll(); });

  // Acciones del menú (copiar dirección, seleccionar todo, miniaturizar).
  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }
  function minimize(){ win.style.display = (win.style.display==='none') ? '' : 'none'; }
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault(); closeAll();
      var a=b.getAttribute('data-action');
      if(a==='min'){ minimize(); }
      else if(a==='selectall'){ var r=document.createRange(); r.selectNodeContents(document.getElementById('content'));
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });

  // Controles de ventana.
  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  if(mi) mi.addEventListener('click', minimize);

  // Ventana arrastrable por la barra de título.
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.tb-btn'))return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px'; win.style.width=Math.min(r.width,window.innerWidth-20)+'px';
      try{tb.setPointerCapture(e.pointerId);}catch(_){}
    });
    tb.addEventListener('pointermove', function(e){
      if(!drag)return;
      var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(-40,Math.min(nx,window.innerWidth-80)); ny=Math.max(0,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{tb.releasePointerCapture(e.pointerId);}catch(_){}} }
    tb.addEventListener('pointerup', endDrag);
    tb.addEventListener('pointercancel', endDrag);
  }

  // Tiles del dock: doble clic abre.
  [].slice.call(document.querySelectorAll('.tile[href]')).forEach(function(t){
    t.addEventListener('dblclick', function(e){ e.preventDefault(); window.location.href=t.getAttribute('href'); });
  });
})();
</script>`;
