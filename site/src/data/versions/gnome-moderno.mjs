// @ts-check
/**
 * Renderizador de la versión «GNOME moderno» (GNOME Shell, GNOME 40+) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como el escritorio de GNOME Shell actual con libadwaita:
 * una ÚNICA barra superior negra y fina con «Actividades» a la izquierda, el
 * reloj con la fecha CENTRADO (abre un panel de calendario/notificaciones) y, a
 * la derecha, el menú de sistema agrupado (red, sonido, batería, encendido). Al
 * pulsar «Actividades» (o la esquina activa) se abre la VISTA DE ACTIVIDADES
 * (overview): caja de búsqueda arriba, los espacios de trabajo a la derecha y el
 * dash (muelle de favoritos con las secciones) abajo al centro; abre y cierra, y
 * la búsqueda filtra las secciones. La ventana es Adwaita/libadwaita: HEADERBAR
 * integrada (controles y título en una sola barra, botón de cerrar redondo a la
 * derecha, sin barra de menús clásica), esquinas redondeadas, sombras suaves,
 * modo claro limpio (#fafafa / blanco) con acento azul GNOME (#3584e4) y botones
 * pastilla. Ventana arrastrable por la headerbar, reloj vivo. Varias páginas con
 * URL propia. GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «GNOME Shell» (Wikipedia). GNOME 40 (marzo de 2021) estrenó el
 * overview horizontal con el dash abajo, los espacios de trabajo en fila, las
 * esquinas redondeadas y el estilo «pastilla» de los elementos activos de la
 * barra superior; libadwaita unificó las ventanas en torno a la headerbar. Época
 * ~2021–actual. Tipografía del sistema: Cantarell (no siempre está → fallback a
 * system-ui / Inter / sans-serif).
 *
 * ── Qué lo distingue de la versión GNOME 2 ──────────────────────────────────
 * GNOME 2 (~2004, Clearlooks) tiene DOS paneles (arriba y abajo), los TRES menús
 * «Aplicaciones / Lugares / Sistema» repartidos en el panel superior, ventanas
 * Metacity con barra de título gris SEPARADA de la barra de herramientas, y el
 * Nautilus «espacial» con barra de ruta por pastillas. GNOME moderno es lo
 * contrario: UNA sola barra superior negra con «Actividades» + reloj central +
 * menú de sistema agrupado; una VISTA DE ACTIVIDADES (overview) con dash,
 * búsqueda y espacios de trabajo que abre y cierra (no existía en GNOME 2); y
 * ventanas libadwaita/Adwaita con la HEADERBAR integrada (título y controles en
 * una sola barra, cierre redondo), esquinas muy redondeadas, modo claro
 * #fafafa con acento azul #3584e4 y botones pastilla, en vez del gris Clearlooks.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/gnome-moderno/';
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

/* ── Contenido por página (va dentro de la ventana Adwaita) — idéntico al molde ─ */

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
          <a class="btn suggested" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a>
          <a class="btn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome: barra superior, vista de Actividades (overview) y ventana Adwaita ── */

/** Dash del overview: las secciones como «apps» favoritas, más versiones y enlaces. */
function dash(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const favs = NAV.map(n =>
    `      <a class="dapp" data-label="${esc(n.label.replace(/&[a-z]+;/g, ''))} ${esc(n.path)}" href="${url(n.path)}" title="${n.label}"><span class="di">${n.icon}</span><span class="dl">${n.label}</span></a>`).join('\n');
  return `    <div class="dash" id="dash">
${favs}
      <span class="dsep"></span>
      <a class="dapp" data-label="versiones todas" href="/versions/" title="Todas las versiones"><span class="di">&#127760;</span><span class="dl">Versiones</span></a>
      <a class="dapp" data-label="sitio actual web" href="/" title="Sitio actual"><span class="di">&#128187;</span><span class="dl">Sitio</span></a>
      <a class="dapp" data-label="linkedin" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" title="LinkedIn"><span class="di">&#128279;</span><span class="dl">LinkedIn</span></a>
      <a class="dapp" data-label="github" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" title="GitHub"><span class="di">&#9000;&#65039;</span><span class="dl">GitHub</span></a>
    </div>`;
}

/** Vista de Actividades (overview): búsqueda arriba, espacios de trabajo a la derecha, dash abajo. */
function overview(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active) {
  return `<div class="overview" id="overview" aria-hidden="true">
  <div class="ov-top">
    <div class="ov-search"><span class="ov-mag">&#128269;</span><input id="ov-input" type="text" placeholder="Escribe para buscar&hellip;" aria-label="Buscar" autocomplete="off"></div>
  </div>
  <div class="ov-mid">
    <div class="ov-stage">
      <div class="ws-view">
        <div class="ws-window" id="ws-window">
          <div class="ws-bar"></div>
          <div class="ws-body"><span class="ws-icon">&#128193;</span><span class="ws-name">Portafolio</span></div>
        </div>
      </div>
    </div>
    <div class="ws-strip" id="ws-strip" role="group" aria-label="Espacios de trabajo">
      <button class="wsp active" data-ws="1" title="Espacio 1" aria-label="Espacio 1"><span class="wsp-mini">&#128193;</span></button>
      <button class="wsp" data-ws="2" title="Espacio 2" aria-label="Espacio 2"></button>
      <button class="wsp" data-ws="3" title="Espacio 3" aria-label="Espacio 3"></button>
    </div>
  </div>
  <p class="ov-empty" id="ov-empty" hidden>Sin resultados</p>
${dash(p)}
</div>`;
}

/** Panel del reloj: calendario + notificaciones (se despliega bajo el reloj central). */
function clockPanel() {
  return `<div class="clockpanel" id="clockpanel" aria-hidden="true">
  <div class="cp-cols">
    <div class="cp-notes">
      <div class="cp-h">Notificaciones</div>
      <div class="cp-note"><b>Portafolio</b><span>Est&aacute;s viendo la versi&oacute;n GNOME moderno.</span></div>
      <div class="cp-note"><b>Consejo</b><span>Pulsa &laquo;Actividades&raquo; para abrir la vista.</span></div>
    </div>
    <div class="cp-cal">
      <div class="cp-date" id="cp-date">&mdash;</div>
      <div class="cp-grid" id="cp-grid" aria-hidden="true"></div>
    </div>
  </div>
</div>`;
}

/** Menú de sistema (red, sonido, batería, encendido) agrupado a la derecha. */
function systemMenu() {
  return `<div class="sysmenu" id="sysmenu" aria-hidden="true">
  <div class="sm-sliders">
    <div class="sm-slider"><span class="sm-ic">&#128266;</span><div class="sm-track"><span style="width:72%"></span></div></div>
    <div class="sm-slider"><span class="sm-ic">&#9728;&#65039;</span><div class="sm-track"><span style="width:60%"></span></div></div>
  </div>
  <div class="sm-tiles">
    <button class="sm-tile" id="sm-net"><span class="sm-ic">&#128246;</span><span class="sm-lb">Conectado</span></button>
    <button class="sm-tile" id="sm-snd"><span class="sm-ic">&#128266;</span><span class="sm-lb">Sonido</span></button>
    <div class="sm-tile sm-batt"><span class="sm-ic">&#128267;</span><span class="sm-lb">100&nbsp;%</span></div>
    <a class="sm-tile sm-power" href="/versions/" title="Apagar / salir"><span class="sm-ic">&#9211;</span><span class="sm-lb">Apagar</span></a>
  </div>
</div>`;
}

function topbar(/** @type {string} */ active) {
  return `<header class="topbar">
  <button class="activities" id="activities" aria-label="Actividades">Actividades</button>
  <button class="clockbtn" id="clockbtn" aria-label="Reloj, calendario y notificaciones"><span class="tb-clock" id="clock">00:00</span></button>
  <button class="sysbtn" id="sysbtn" aria-label="Men&uacute; del sistema">
    <span class="si">&#128246;</span><span class="si">&#128266;</span><span class="si">&#128267;</span>
  </button>
</header>
<div class="hotcorner" id="hotcorner" title="Actividades" aria-hidden="true"></div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  const subtitle = active === '' ? 'Inicio' : (NAV.find(n => n.path === active)?.label || esc(active));
  return STYLE + WALL +
`${topbar(active)}

<main class="stage">
  <section class="win" id="win">
    <div class="headerbar" id="headerbar">
      <div class="hb-start">
        <span class="hb-icon">&#128193;</span>
        <span class="hb-titles"><span class="hb-title">${esc(winTitle)}</span><span class="hb-sub">${subtitle}</span></span>
      </div>
      <div class="hb-end">
        <button class="hbtn" id="hb-min" title="Minimizar" aria-label="Minimizar"><span class="g-min"></span></button>
        <button class="hbtn" id="hb-max" title="Maximizar" aria-label="Maximizar"><span class="g-max"></span></button>
        <button class="hbtn close" id="hb-close" title="Cerrar" aria-label="Cerrar"><span class="g-close"></span></button>
      </div>
    </div>
    <div class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;GNOME moderno&raquo;</b> (GNOME Shell, GNOME&nbsp;40+, ~2021&ndash;actual). Una sola barra superior negra con
        <b>Actividades</b>, el reloj central y el men&uacute; de sistema; la <b>vista de Actividades</b> (overview) con dash, b&uacute;squeda y
        espacios de trabajo; y ventanas <b>libadwaita</b> con la headerbar integrada, esquinas redondeadas y acento azul GNOME. La ventana se
        puede <b>arrastrar</b> por su headerbar. Fuente: Cantarell.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </div>
  </section>
</main>

${overview(p, active)}
${clockPanel()}
${systemMenu()}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'gnome-moderno',
  title: 'GNOME moderno (GNOME Shell) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — GNOME moderno (GNOME Shell)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (GNOME moderno)`, body: chrome(p, 'trabajo', `${p.profile.name} — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (GNOME moderno)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (GNOME moderno)`, body: chrome(p, 'proyectos', `${p.profile.name} — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (GNOME moderno)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Fondo, estilo y script ──────────────────────────────────────────────────── */

const WALL = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gnsky" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#241a46"/><stop offset="0.5" stop-color="#3a4a8a"/><stop offset="1" stop-color="#2a6a8f"/>
    </linearGradient>
    <radialGradient id="gnglow" cx="0.3" cy="0.25" r="0.9">
      <stop offset="0" stop-color="#8ab4ff" stop-opacity="0.55"/><stop offset="1" stop-color="#8ab4ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#gnsky)"/>
  <rect width="1600" height="1000" fill="url(#gnglow)"/>
  <g fill="none" stroke="#bcd0ff" stroke-opacity="0.18">
    <path d="M-50,720 C 420,560 980,860 1680,600" stroke-width="2"/>
    <path d="M-50,800 C 500,680 1050,940 1680,700" stroke-width="1.5"/>
  </g>
</svg>
</div>`;

const STYLE = `<style>
/* ── /versions/gnome-moderno/ — GNOME Shell (GNOME 40+, ~2021–actual) ──────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Barra superior negra única (Actividades + reloj central + menú de sistema),
   vista de Actividades (overview) con dash/búsqueda/espacios de trabajo, y
   ventanas libadwaita con headerbar integrada, esquinas redondeadas y acento
   azul GNOME (#3584e4). Cantarell no siempre está: fallback a system-ui/Inter. */
:root{
  --font:"Cantarell",system-ui,"Inter",sans-serif;
  --accent:#3584e4; --accent-lo:#1c71d8; --accent-hi:#62a0ea;
  --win:#ffffff; --app:#fafafa; --card:#ffffff;
  --line:#e0e0de; --line-lo:#d0d0ce; --ink:#1d1d1d; --muted:#5e5c64; --dim:#77767b;
  --bar:#1e1e1e; --bar-ink:#eeeeee; --radius:14px;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#2a3566}
body{font-family:var(--font);font-size:14px;color:var(--ink);min-height:100vh;position:relative;padding-top:32px}
.wall{position:fixed;inset:0;z-index:-1;overflow:hidden}
.wall svg{position:absolute;inset:0;width:100%;height:100%;display:block}

/* ── Barra superior negra única ──────────────────────────────────────────────── */
.topbar{position:fixed;top:0;left:0;right:0;height:32px;z-index:80;display:flex;align-items:center;
  justify-content:space-between;padding:0 6px;background:var(--bar);color:var(--bar-ink);
  font-size:13.5px;box-shadow:0 1px 4px rgba(0,0,0,.3)}
.topbar button{font-family:var(--font);color:var(--bar-ink);background:none;border:0;cursor:pointer}
.activities{height:24px;padding:0 12px;border-radius:999px;font-size:13.5px;font-weight:500;line-height:24px}
.activities:hover{background:rgba(255,255,255,.12)}
.activities.on{background:rgba(255,255,255,.22)}
.clockbtn{position:absolute;left:50%;top:3px;transform:translateX(-50%);height:26px;padding:0 14px;border-radius:999px;font-weight:600}
.clockbtn:hover{background:rgba(255,255,255,.12)}
.clockbtn.on{background:rgba(255,255,255,.22)}
.tb-clock{font-size:13.5px;letter-spacing:.01em}
.sysbtn{height:24px;display:flex;align-items:center;gap:7px;padding:0 10px;border-radius:999px}
.sysbtn:hover{background:rgba(255,255,255,.12)}
.sysbtn.on{background:rgba(255,255,255,.22)}
.sysbtn .si{font-size:12.5px;line-height:1;filter:grayscale(1) brightness(1.7)}
.hotcorner{position:fixed;top:0;left:0;width:20px;height:20px;z-index:81}

/* ── Escenario y ventana libadwaita ─────────────────────────────────────────── */
.stage{display:flex;justify-content:center;align-items:flex-start;padding:28px 16px 40px}
.win{width:100%;max-width:940px;background:var(--win);border-radius:var(--radius);overflow:hidden;position:relative;
  box-shadow:0 0 0 1px rgba(0,0,0,.08),0 18px 52px rgba(0,0,0,.42);transition:max-width .18s}
.win.max{position:fixed;inset:40px 10px 10px;width:auto;max-width:none;z-index:70;border-radius:var(--radius)}

/* headerbar integrada (título + controles en una sola barra, sin barra de menús) */
.headerbar{height:46px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 8px 0 14px;
  cursor:default;user-select:none;background:var(--app);border-bottom:1px solid var(--line)}
.hb-start{display:flex;align-items:center;gap:10px;min-width:0}
.hb-icon{font-size:17px;flex:none}
.hb-titles{display:flex;flex-direction:column;line-height:1.15;min-width:0}
.hb-title{font-size:14px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hb-sub{font-size:11px;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hb-end{display:flex;align-items:center;gap:8px;flex:none}
.hbtn{width:26px;height:26px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:#dcdcdc;color:#2a2a2a}
.hbtn:hover{background:#cfcfcf}
.hbtn:active{background:#c2c2c2}
.hbtn.close:hover{background:#e01b24;color:#fff}
.hbtn.close:hover .g-close::before,.hbtn.close:hover .g-close::after{background:#fff}
.g-min{width:9px;height:2px;background:#2a2a2a;border-radius:1px;margin-top:8px}
.g-max{width:9px;height:9px;border:1.6px solid #2a2a2a;border-radius:2px}
.g-close{width:11px;height:11px;position:relative}
.g-close::before,.g-close::after{content:"";position:absolute;left:5px;top:0;width:1.8px;height:12px;background:#2a2a2a;border-radius:1px}
.g-close::before{transform:rotate(45deg)}.g-close::after{transform:rotate(-45deg)}

/* contenido */
.content{background:var(--win);padding:22px 26px 26px;min-height:420px}
.content h1{font-size:23px;font-weight:800;color:var(--ink);margin-bottom:4px;letter-spacing:-.01em}
.content .role{color:var(--muted);margin-bottom:8px}
.lead{color:#3a383e;max-width:64ch;margin:6px 0 14px}
h2.h{font-size:16px;font-weight:700;color:var(--ink);margin:24px 0 12px;padding-bottom:5px;border-bottom:1px solid var(--line)}
.welcome{background:#f2f6fd;border:1px solid #d6e3f7;border-radius:12px;padding:16px 18px}
.welcome h1{color:var(--accent-lo)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.num{background:var(--app);border:1px solid var(--line);border-radius:12px;text-align:center;padding:14px 8px}
.num b{display:block;font-size:24px;font-weight:800;color:var(--accent-lo)}
.num span{font-size:11px;color:var(--muted);display:block;margin-top:4px;line-height:1.35}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.card{display:block;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;text-decoration:none;color:inherit;transition:border-color .15s,background .15s}
.card:hover{border-color:var(--accent-hi);background:#f6faff}
.card .ic{font-size:22px}
.card b{display:block;color:var(--accent-lo);margin:5px 0 2px}
.card .d{font-size:12px;color:var(--muted)}

.case{display:flex;gap:16px;padding:14px 0;border-bottom:1px solid var(--line)}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 174px;text-align:center}
.shot{width:164px;height:122px;object-fit:cover;object-position:top center;border:1px solid var(--line-lo);border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.14);background:#000}
.phones{display:inline-flex;gap:5px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:50px;height:102px;border-radius:12px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:16px;color:var(--ink)}
.cmeta{color:var(--dim);font-size:11px;text-transform:uppercase;letter-spacing:.05em;margin:2px 0 7px}
.cstack{color:#1a7a44;font-size:12.5px;margin-top:6px}

.facts{display:flex;flex-wrap:wrap;gap:9px;margin:8px 0 4px}
.fact{background:var(--app);border:1px solid var(--line);border-radius:999px;padding:7px 14px}
.fact .k{font-size:10px;text-transform:uppercase;color:var(--dim);letter-spacing:.06em}
.fact .v{font-weight:700;color:var(--ink)}
ul.list{list-style:none}
ul.list li{position:relative;padding:5px 0 5px 18px}
ul.list li::before{content:"";position:absolute;left:1px;top:11px;width:6px;height:6px;border-radius:50%;background:var(--accent)}
.list .r{font-weight:700;color:var(--ink)}.list .t{color:var(--muted)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{background:var(--app);border:1px solid var(--line);border-radius:12px;padding:14px}
.panel h4{color:var(--accent-lo);margin-bottom:7px}
.panel li{list-style:none;margin-bottom:8px}.panel li b{color:var(--ink)}
.gk{color:var(--ink);margin:8px 0 3px}
.keys{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.key{background:var(--app);border:1px solid var(--line);border-radius:999px;padding:2px 11px;font-size:12.5px;color:var(--ink)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.hob .hh{background:var(--app);border:1px solid var(--line);border-radius:12px;padding:13px}
.hob .hk{font-weight:700;color:var(--accent-lo);margin-bottom:4px}.hob .hv{color:var(--muted);font-size:12.5px}

.actions{display:flex;gap:11px;flex-wrap:wrap;margin:14px 0}
.btn{display:inline-block;text-decoration:none;color:var(--ink);font-size:13.5px;font-weight:600;padding:9px 20px;border-radius:999px;
  background:#ececec;border:0;transition:background .15s}
.btn:hover{background:#e0e0e0}
.btn.suggested{background:var(--accent);color:#fff}
.btn.suggested:hover{background:var(--accent-lo)}
.loc{color:var(--dim);margin-top:10px}
a{color:var(--accent-lo)}
.foot{margin-top:24px;border-top:1px solid var(--line);padding-top:14px;color:var(--muted);font-size:11.5px;line-height:1.65}

/* ── Vista de Actividades (overview) ────────────────────────────────────────── */
.overview{position:fixed;inset:32px 0 0;z-index:75;display:none;flex-direction:column;
  background:rgba(24,28,44,.78);backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px)}
.overview.on{display:flex}
.ov-top{display:flex;justify-content:center;padding:22px 16px 6px}
.ov-search{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.18);
  border-radius:999px;padding:9px 18px;min-width:min(420px,86vw)}
.ov-mag{font-size:14px;opacity:.85;filter:grayscale(1) brightness(2)}
.ov-search input{flex:1;background:none;border:0;outline:0;color:#fff;font-family:var(--font);font-size:14.5px}
.ov-search input::placeholder{color:rgba(255,255,255,.65)}
.ov-mid{flex:1;display:flex;align-items:center;justify-content:center;gap:22px;padding:10px 24px;min-height:0}
.ov-stage{flex:1;max-width:620px;display:flex;align-items:center;justify-content:center}
.ws-view{width:100%;aspect-ratio:16/10;max-height:46vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);
  border-radius:16px;display:flex;align-items:center;justify-content:center;padding:26px}
.ws-window{width:72%;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.4)}
.ws-bar{height:22px;background:var(--app);border-bottom:1px solid var(--line)}
.ws-body{height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--muted)}
.ws-icon{font-size:30px}
.ws-name{font-size:12px}
.ws-strip{display:flex;flex-direction:column;gap:10px;flex:none}
.wsp{width:92px;height:58px;border-radius:10px;border:1px solid rgba(255,255,255,.18);cursor:pointer;
  background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;padding:0;color:rgba(255,255,255,.6)}
.wsp .wsp-mini{font-size:20px}
.wsp:hover{border-color:rgba(255,255,255,.4)}
.wsp.active{border-color:#fff;box-shadow:0 0 0 2px rgba(255,255,255,.5);background:rgba(255,255,255,.14)}
.ov-empty{text-align:center;color:rgba(255,255,255,.75);padding:6px 0}
.dash{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;margin:0 auto 26px;padding:12px 16px;
  background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.16);border-radius:20px;max-width:92vw}
.dash .dapp{display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none;color:#fff;
  width:72px;padding:6px 4px;border-radius:14px;transition:background .15s}
.dash .dapp:hover{background:rgba(255,255,255,.16)}
.dash .dapp.hide{display:none}
.dash .di{font-size:28px;line-height:1}
.dash .dl{font-size:10.5px;text-align:center;line-height:1.2;max-width:68px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dash .dsep{width:1px;align-self:stretch;margin:4px 2px;background:rgba(255,255,255,.22)}
.dash .dsep.hide{display:none}

/* ── Panel del reloj (calendario + notificaciones) ──────────────────────────── */
.clockpanel{position:fixed;top:36px;left:50%;transform:translateX(-50%) translateY(-8px);z-index:90;width:min(560px,94vw);
  display:none;opacity:0;transition:opacity .16s,transform .16s;
  background:rgba(36,36,40,.96);color:#eee;border:1px solid rgba(255,255,255,.12);border-radius:16px;
  box-shadow:0 20px 60px rgba(0,0,0,.5);backdrop-filter:blur(18px)}
.clockpanel.on{display:block;opacity:1;transform:translateX(-50%) translateY(0)}
.cp-cols{display:flex;gap:10px;padding:16px}
.cp-notes{flex:1}
.cp-h{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#b7b7bd;margin-bottom:10px}
.cp-note{background:rgba(255,255,255,.07);border-radius:12px;padding:10px 12px;margin-bottom:9px}
.cp-note b{display:block;font-size:13px}.cp-note span{font-size:12px;color:#c3c3c9}
.cp-cal{width:210px;flex:none;background:rgba(255,255,255,.05);border-radius:12px;padding:12px}
.cp-date{font-size:13px;font-weight:700;margin-bottom:8px;text-align:center}
.cp-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.cp-grid span{text-align:center;font-size:11px;padding:4px 0;border-radius:6px;color:#c3c3c9}
.cp-grid span.dow{color:#8f8f97;font-size:9.5px}
.cp-grid span.today{background:var(--accent);color:#fff;font-weight:700}

/* ── Menú de sistema ────────────────────────────────────────────────────────── */
.sysmenu{position:fixed;top:36px;right:8px;z-index:90;width:min(320px,92vw);display:none;opacity:0;
  transform:translateY(-8px);transition:opacity .16s,transform .16s;
  background:rgba(36,36,40,.96);color:#eee;border:1px solid rgba(255,255,255,.12);border-radius:16px;
  box-shadow:0 20px 60px rgba(0,0,0,.5);backdrop-filter:blur(18px);padding:14px}
.sysmenu.on{display:block;opacity:1;transform:translateY(0)}
.sm-sliders{display:flex;flex-direction:column;gap:11px;margin-bottom:12px}
.sm-slider{display:flex;align-items:center;gap:10px}
.sm-slider .sm-ic{font-size:14px;filter:grayscale(1) brightness(2)}
.sm-track{flex:1;height:6px;border-radius:999px;background:rgba(255,255,255,.18);overflow:hidden}
.sm-track span{display:block;height:100%;background:var(--accent)}
.sm-tiles{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.sm-tile{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.08);border:0;border-radius:999px;
  padding:10px 14px;color:#eee;font-family:var(--font);font-size:12.5px;cursor:pointer;text-decoration:none}
.sm-tile:hover{background:rgba(255,255,255,.16)}
.sm-tile .sm-ic{font-size:13px;filter:grayscale(1) brightness(2)}
.sm-tile.sm-power{background:var(--accent)}
.sm-tile.sm-power:hover{background:var(--accent-lo)}
.sm-tile.sm-batt{cursor:default}

.toast{position:fixed;top:44px;left:50%;transform:translateX(-50%) translateY(-10px);z-index:120;
  background:rgba(24,24,28,.94);color:#fff;font-size:12.5px;padding:8px 16px;border-radius:999px;opacity:0;pointer-events:none;
  transition:opacity .2s,transform .2s;backdrop-filter:blur(6px)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:760px){
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .ov-mid{flex-direction:column;gap:14px}
  .ws-strip{flex-direction:row}
  .wsp{width:64px;height:40px}
  .cp-cols{flex-direction:column}.cp-cal{width:auto}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

`;

const SCRIPT = `<script>
(function(){
  var DW=['dom','lun','mar','mié','jue','vie','sáb'];
  var DWL=['D','L','M','X','J','V','S'];
  var MO=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=(h<10?'0':'')+h,mm=(m<10?'0':'')+m;
    var el=document.getElementById('clock'); if(el) el.textContent=DW[d.getDay()]+' '+hh+':'+mm;
  }
  tick(); setInterval(tick,20000);

  // Calendario del panel del reloj (mes actual, hoy resaltado).
  (function cal(){
    var dEl=document.getElementById('cp-date'), g=document.getElementById('cp-grid'); if(!g) return;
    var d=new Date(), y=d.getFullYear(), mo=d.getMonth(), today=d.getDate();
    if(dEl) dEl.textContent=d.getDate()+' de '+MO[mo]+' de '+y;
    var first=new Date(y,mo,1).getDay(), days=new Date(y,mo+1,0).getDate(), html='';
    for(var i=0;i<7;i++) html+='<span class="dow">'+DWL[i]+'</span>';
    for(var b=0;b<first;b++) html+='<span></span>';
    for(var n=1;n<=days;n++) html+='<span'+(n===today?' class="today"':'')+'>'+n+'</span>';
    g.innerHTML=html;
  })();

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1500); }

  var win=document.getElementById('win');
  var ov=document.getElementById('overview');
  var act=document.getElementById('activities');
  var cp=document.getElementById('clockpanel'), cb=document.getElementById('clockbtn');
  var sm=document.getElementById('sysmenu'), sb=document.getElementById('sysbtn');
  var hot=document.getElementById('hotcorner');

  function closeAll(except){
    if(except!=='ov'&&ov){ ov.classList.remove('on'); if(act)act.classList.remove('on'); }
    if(except!=='cp'&&cp){ cp.classList.remove('on'); if(cb)cb.classList.remove('on'); }
    if(except!=='sm'&&sm){ sm.classList.remove('on'); if(sb)sb.classList.remove('on'); }
  }

  // Actividades: abre/cierra el overview.
  function toggleOverview(){
    if(!ov) return; var on=!ov.classList.contains('on'); closeAll('ov');
    ov.classList.toggle('on',on); if(act)act.classList.toggle('on',on);
    if(on){ var inp=document.getElementById('ov-input'); if(inp){ inp.value=''; filterDash(''); setTimeout(function(){ inp.focus(); },30); } }
  }
  if(act) act.addEventListener('click', function(e){ e.stopPropagation(); toggleOverview(); });
  if(hot) hot.addEventListener('mouseenter', function(){ if(ov && !ov.classList.contains('on')) toggleOverview(); });

  // Reloj central: despliega el panel de calendario/notificaciones.
  if(cb) cb.addEventListener('click', function(e){ e.stopPropagation();
    var on=!cp.classList.contains('on'); closeAll('cp'); cp.classList.toggle('on',on); cb.classList.toggle('on',on); });
  if(cp) cp.addEventListener('click', function(e){ e.stopPropagation(); });

  // Menú de sistema.
  if(sb) sb.addEventListener('click', function(e){ e.stopPropagation();
    var on=!sm.classList.contains('on'); closeAll('sm'); sm.classList.toggle('on',on); sb.classList.toggle('on',on); });
  if(sm) sm.addEventListener('click', function(e){ e.stopPropagation(); });
  var net=document.getElementById('sm-net'); if(net) net.addEventListener('click', function(){ toast('Red: conectado'); });
  var snd=document.getElementById('sm-snd'); if(snd) snd.addEventListener('click', function(){
    var m=snd.querySelector('.sm-lb'); if(!m) return; var mute=m.textContent==='Silencio'; m.textContent=mute?'Sonido':'Silencio'; });

  // La búsqueda del overview filtra las secciones del dash.
  function filterDash(q){
    q=(q||'').trim().toLowerCase();
    var apps=[].slice.call(document.querySelectorAll('.dash .dapp'));
    var shown=0;
    apps.forEach(function(a){
      var lb=(a.getAttribute('data-label')||'')+' '+(a.querySelector('.dl')?a.querySelector('.dl').textContent:'');
      var ok=!q || lb.toLowerCase().indexOf(q)>=0; a.classList.toggle('hide',!ok); if(ok) shown++;
    });
    document.querySelectorAll('.dash .dsep').forEach(function(s){ s.classList.toggle('hide', !!q); });
    var em=document.getElementById('ov-empty'); if(em) em.hidden=(shown>0);
  }
  var inp=document.getElementById('ov-input');
  if(inp){ inp.addEventListener('input', function(){ filterDash(inp.value); });
    inp.addEventListener('keydown', function(e){ if(e.key==='Enter'){ var first=document.querySelector('.dash .dapp:not(.hide)'); if(first) first.click(); } }); }

  // Espacios de trabajo (cosmético, funcional al clic).
  [].slice.call(document.querySelectorAll('.wsp')).forEach(function(w){
    w.addEventListener('click', function(){
      document.querySelectorAll('.wsp').forEach(function(x){ x.classList.remove('active'); });
      w.classList.add('active'); toast('Espacio de trabajo '+w.getAttribute('data-ws'));
    });
  });

  // Clic fuera / Escape cierra todo lo abierto.
  document.addEventListener('click', function(){ closeAll(); });
  if(ov) ov.addEventListener('click', function(e){ if(e.target===ov){ closeAll(); } });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeAll(); });

  // Controles de la ventana (headerbar): minimizar, maximizar, cerrar.
  var cl=document.getElementById('hb-close'), mi=document.getElementById('hb-min'), mx=document.getElementById('hb-max');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  if(mi) mi.addEventListener('click', function(){ if(win) win.style.display=(win.style.display==='none')?'':'none'; });
  if(mx) mx.addEventListener('click', function(){ if(!win)return; var m=win.classList.toggle('max');
    if(m){win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin='';} });

  // Ventana ARRASTRABLE por la headerbar.
  var hb=document.getElementById('headerbar');
  if(hb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    hb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.hbtn'))return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px';
      win.style.width=Math.min(r.width,window.innerWidth-20)+'px';
      try{hb.setPointerCapture(e.pointerId);}catch(_){}
    });
    hb.addEventListener('pointermove', function(e){
      if(!drag)return; var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(-40,Math.min(nx,window.innerWidth-80)); ny=Math.max(32,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{hb.releasePointerCapture(e.pointerId);}catch(_){}} }
    hb.addEventListener('pointerup', endDrag); hb.addEventListener('pointercancel', endDrag);
  }
})();
</script>`;
