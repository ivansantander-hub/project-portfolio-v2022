// @ts-check
/**
 * Renderizador de la versión «Windows XP» (Luna / Bliss, 2001) — MULTIPÁGINA.
 *
 * El portafolio como un escritorio de Windows XP: fondo Bliss (colina verde,
 * cielo azul), ventana Luna (barra de título azul con degradado y esquinas
 * redondeadas, controles minimizar/maximizar azules y cierre ROJO), panel
 * lateral azul estilo Explorer, barra de tareas con botón Inicio verde y menú
 * Inicio FUNCIONAL de dos columnas, reloj real. Varias páginas reales con URL
 * propia. Aquí SÍ hay imágenes (usa `case.media`).
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Windows XP visual styles» (Luna), «Bliss (photograph)», «Tahoma»
 * (Wikipedia). Luna: RTM 24-ago-2001, público 25-oct-2001. Barra de título en
 * Trebuchet MS; el resto en Tahoma. Bliss: Charles O'Rear, Sonoma/Napa,
 * California, enero de 1996.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/windows-xp/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio', icon: '&#127968;' },
  { path: 'trabajo', label: 'Trabajo', icon: '&#128188;' },
  { path: 'sobre', label: 'Sobre mí', icon: '&#128100;' },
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

/* ── Contenido (panel derecho) por página ──────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <div class="welcome">
          <h1>Bienvenido a la p&aacute;gina de ${esc(p.profile.name)}</h1>
          <p class="role">${esc(p.profile.roleFull)}</p>
          <p>${esc(p.profile.lead)}</p>
        </div>
        <h2 class="xh">En n&uacute;meros</h2>
        <div class="nums">
${p.numbers.map(n => `          <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
        </div>
        <h2 class="xh">Explora</h2>
        <div class="xp-cards">
          <a class="xcard" href="${url('trabajo')}"><span class="ic">&#128188;</span><b>Trabajo en empresa</b><span class="d">${esc(p.cases.length)} casos con pantallas reales</span></a>
          <a class="xcard" href="${url('sobre')}"><span class="ic">&#128100;</span><b>Sobre m&iacute;</b><span class="d">Trayectoria, forma de trabajar y stack</span></a>
          <a class="xcard" href="${url('proyectos')}"><span class="ic">&#129520;</span><b>Proyectos propios</b><span class="d">${esc(p.projects.length)} cosas que construyo por fuera</span></a>
          <a class="xcard" href="${url('contacto')}"><span class="ic">&#9993;</span><b>Contacto</b><span class="d">Hablemos de arquitectura y producto</span></a>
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
        <h2 class="xh">${esc(p.copy.numbersTitle)}</h2>
        <div class="nums">
${p.numbers.map(n => `          <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
        </div>
        <h2 class="xh">${esc(p.copy.experienceTitle)}</h2>
        <ul class="list">
${p.experience.map(j => `          <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
        </ul>
        <h2 class="xh">C&oacute;mo trabajo y lidero</h2>
        <div class="cols">
          <div class="xpanel"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul></div>
          <div class="xpanel"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul></div>
        </div>
        <h2 class="xh">${esc(p.copy.stackTitle)}</h2>
${p.stackGroups.map(g => `        <p class="gk"><b>${esc(g.label)}:</b></p>
        <div class="keys">${g.items.map(x => `<span class="key">${esc(x)}</span>`).join('')}</div>`).join('\n')}
        <h2 class="xh">${esc(p.copy.hobbiesTitle)}</h2>
        <div class="hob">
${p.hobbies.map(h => `          <div class="h"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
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
          <a class="xbtn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a>
          <a class="xbtn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome (igual en todas las páginas) ───────────────────────────────────── */

const FLAG = `<svg class="flag" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><g transform="skewY(-8)"><rect x="1" y="2" width="6" height="5.4" rx="1" fill="#f65314"/><rect x="8" y="2" width="6" height="5.4" rx="1" fill="#7cbb00"/><rect x="1" y="8" width="6" height="5.4" rx="1" fill="#00a1f1"/><rect x="8" y="8" width="6" height="5.4" rx="1" fill="#ffbb00"/></g></svg>`;

function taskpane(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const links = NAV.map(n => `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}><span class="ic">${n.icon}</span>${n.label}</a>`).join('\n');
  return `    <aside class="pane">
    <div class="xpane"><div class="ph">Secciones</div><div class="pb nav">
${links}
    </div></div>
    <div class="xpane"><div class="ph">Otros sitios</div><div class="pb nav">
      <a href="/versions/"><span class="ic">&#127760;</span>Todas las versiones</a>
      <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128279;</span>LinkedIn</a>
      <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128187;</span>GitHub</a>
      <a href="/"><span class="ic">&#127760;</span>ivansantander.com</a>
    </div></div>
    <div class="xpane"><div class="ph">Detalles</div><div class="pb det">
      <p><b>${esc(p.profile.name)}</b></p>
      <p>${esc(p.profile.roleShort)}</p>
      <p>${esc(p.profile.locationShort)}</p>
    </div></div>
    </aside>`;
}

function startMenu(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const left = NAV.map(n => `        <a href="${url(n.path)}"><span class="ic">${n.icon}</span>${n.label}</a>`).join('\n');
  return `<div class="startmenu" id="startmenu" aria-hidden="true">
    <div class="sm-head"><span class="avatar">&#128100;</span><span class="sm-user">${esc(p.profile.name)}</span></div>
    <div class="sm-cols">
      <div class="sm-left">
${left}
        <div class="sm-sep"></div>
        <a href="/versions/"><span class="ic">&#127760;</span>Todas las versiones</a>
      </div>
      <div class="sm-right">
        <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128279;</span>LinkedIn</a>
        <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="ic">&#128187;</span>GitHub</a>
        <a href="/"><span class="ic">&#127760;</span>Sitio actual</a>
        <div class="sm-sep light"></div>
        <a href="${url('sobre')}"><span class="ic">&#128295;</span>Panel de control</a>
      </div>
    </div>
    <div class="sm-foot"><a href="/" class="sm-off"><span class="ic">&#9211;</span>Apagar</a></div>
  </div>`;
}

/** Barra de menús de la ventana (Archivo, Edición, Ver…), FUNCIONAL. */
function menubar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const ver = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `    <div class="xmenubar" id="xmenubar">
      <div class="xmenu" data-menu><button class="mt">Archivo</button><div class="drop"><a href="${url('')}">Inicio</a><a href="/">Abrir sitio actual</a><div class="sep"></div><button data-action="close">Cerrar</button></div></div>
      <div class="xmenu" data-menu><button class="mt">Edici&oacute;n</button><div class="drop"><button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button></div></div>
      <div class="xmenu" data-menu><button class="mt">Ver</button><div class="drop">${ver}</div></div>
      <div class="xmenu" data-menu><button class="mt">Favoritos</button><div class="drop"><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><div class="sep"></div><a href="/versions/">Todas las versiones</a><a href="/">Sitio actual</a></div></div>
      <div class="xmenu" data-menu><button class="mt">Herramientas</button><div class="drop"><button data-action="min">Minimizar ventana</button><button data-action="max">Maximizar ventana</button><div class="sep"></div><a href="${url('sobre')}">Panel de control (Sobre m&iacute;)</a></div></div>
      <div class="xmenu" data-menu><button class="mt">Ayuda</button><div class="drop"><a href="${url('sobre')}">Sobre esta versi&oacute;n</a><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a></div></div>
    </div>`;
}

/* Bliss: el fondo icónico de Windows XP, dibujado por código.
   Cielo con degradado, cúmulos difusos y la colina ondulada con volumen. */
const BLISS = `<div class="bliss" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2d6bbf"/>
      <stop offset="0.35" stop-color="#4a8ed6"/>
      <stop offset="0.68" stop-color="#8ec3e9"/>
      <stop offset="0.86" stop-color="#cfe7f5"/>
      <stop offset="1" stop-color="#eaf4fb"/>
    </linearGradient>
    <linearGradient id="hill" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="#a6d45a"/>
      <stop offset="0.28" stop-color="#7cb63f"/>
      <stop offset="0.62" stop-color="#4f8f25"/>
      <stop offset="1" stop-color="#2f6012"/>
    </linearGradient>
    <linearGradient id="crest" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7ef9c" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#d7ef9c" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fffdf2" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#fffdf2" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="11"/>
    </filter>
    <filter id="softer" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="20"/>
    </filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#sky)"/>
  <ellipse cx="560" cy="300" rx="520" ry="320" fill="url(#sun)"/>
  <!-- nubes: cúmulos difusos, bajos y horizontales -->
  <g fill="#ffffff" filter="url(#softer)" opacity="0.5">
    <ellipse cx="300" cy="250" rx="230" ry="46"/>
    <ellipse cx="1180" cy="190" rx="300" ry="52"/>
    <ellipse cx="820" cy="430" rx="260" ry="40"/>
  </g>
  <g fill="#ffffff" filter="url(#soft)">
    <g opacity="0.9"><ellipse cx="250" cy="235" rx="120" ry="40"/><ellipse cx="340" cy="220" rx="95" ry="52"/><ellipse cx="420" cy="245" rx="110" ry="36"/><ellipse cx="180" cy="250" rx="80" ry="30"/></g>
    <g opacity="0.82"><ellipse cx="1120" cy="175" rx="150" ry="44"/><ellipse cx="1240" cy="160" rx="110" ry="56"/><ellipse cx="1340" cy="185" rx="120" ry="38"/></g>
    <g opacity="0.7"><ellipse cx="760" cy="420" rx="120" ry="30"/><ellipse cx="860" cy="408" rx="95" ry="40"/><ellipse cx="940" cy="425" rx="90" ry="26"/></g>
    <g opacity="0.6"><ellipse cx="1430" cy="340" rx="120" ry="30"/><ellipse cx="1520" cy="330" rx="90" ry="38"/></g>
  </g>
  <!-- colina Bliss: cumbre amplia al centro-izquierda, bajando a la derecha -->
  <path d="M0,742 C 230,678 430,560 720,560 C 1010,560 1240,672 1600,712 L1600,1000 L0,1000 Z" fill="url(#hill)"/>
  <path d="M0,742 C 230,678 430,560 720,560 C 1010,560 1240,672 1600,712 L1600,740 C 1240,702 1010,592 720,592 C 430,592 230,708 0,772 Z" fill="url(#crest)"/>
</svg>
</div>`;

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE + BLISS +
`<div class="desktop">
  <div class="win" id="win">
    <div class="titlebar">
      <span class="wtitle"><span class="wicon">&#128187;</span>${esc(winTitle)}</span>
      <span class="wbtns">
        <button class="wb min" id="wb-min" title="Minimizar">_</button>
        <button class="wb max" id="wb-max" title="Maximizar">&#9633;</button>
        <button class="wb close" id="wb-close" title="Cerrar">&#10005;</button>
      </span>
    </div>
${menubar(active, p)}
    <div class="winbody">
${taskpane(active, p)}
      <main class="content">
${content}
        <div class="foot">
          <p><b>Versi&oacute;n &laquo;Windows XP&raquo;</b> (estilo Luna, 2001). Un sitio multip&aacute;gina, como en 2001.
          Luna fue el estilo visual por defecto de Windows XP (al p&uacute;blico el 25 de octubre de 2001): esquinas
          redondeadas, bot&oacute;n Inicio verde y bot&oacute;n de cierre rojo; los cr&iacute;ticos lo apodaron &laquo;Fisher-Price&raquo;.
          El fondo es <i>Bliss</i>, la foto de Charles O'Rear tomada en el condado de Sonoma (California) en enero de
          1996. Tipograf&iacute;a Tahoma; la barra de t&iacute;tulo, Trebuchet MS.</p>
          <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
        </div>
      </main>
    </div>
  </div>
</div>

<div class="taskbar">
  <button class="startbtn" id="startbtn">${FLAG}<i>inicio</i></button>
  <div class="tasks"><button class="taskwin active" id="taskwin"><span class="wicon">&#128187;</span>${esc(winTitle)}</button></div>
  <div class="tray"><span class="clock" id="clock">12:00</span></div>
</div>

${startMenu(p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'windows-xp',
  title: 'Windows XP (Luna, 2001) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Windows XP (Luna, 2001)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Windows XP)`, body: chrome(p, 'trabajo', `${p.profile.name} — Trabajo`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Windows XP)`, body: chrome(p, 'sobre', `${p.profile.name} — Sobre mí`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Windows XP)`, body: chrome(p, 'proyectos', `${p.profile.name} — Proyectos`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Windows XP)`, body: chrome(p, 'contacto', `${p.profile.name} — Contacto`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/windows-xp/ — Windows XP «Luna» (2001), multipágina ───────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Tahoma no es libre: se usa como primera opción y cae a Verdana/sans. */
:root{
  --tahoma:Tahoma,"Segoe UI",Verdana,Geneva,sans-serif;
  --title:"Trebuchet MS",Tahoma,sans-serif;
  --luna1:#0a60e8; --luna2:#3f93ff; --luna-dk:#0b3fb0; --green:#39a52b; --green-dk:#2a7d1e;
  --paneblue:#4a84e4;
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--tahoma);font-size:13px;color:#15181c;min-height:100vh;position:relative;padding-bottom:62px;
  background:#5b9bd5;}
/* Bliss: cielo, nubes y colina, en un SVG fijo que cubre la pantalla */
.bliss{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.bliss svg{position:absolute;inset:0;width:100%;height:100%;display:block}

.desktop{display:flex;justify-content:center;padding:28px 14px 0}
.win{width:100%;max-width:940px;border:1px solid var(--luna-dk);border-top:0;border-radius:8px 8px 0 0;
  background:#ece9d8;box-shadow:0 18px 50px rgba(0,0,0,.45);overflow:hidden;transition:max-width .2s}
.win.max{max-width:1280px}
.titlebar{height:30px;display:flex;align-items:center;justify-content:space-between;padding:0 4px 0 7px;
  background:linear-gradient(180deg,#3f93ff 0%,#0a60e8 9%,#0a60e8 52%,#0954d6 53%,#0b63ef 90%,#0a53c9 100%);
  border-radius:7px 7px 0 0}
.wtitle{color:#fff;font-family:var(--title);font-weight:700;font-size:13px;text-shadow:1px 1px 2px rgba(0,0,0,.45);display:flex;align-items:center;gap:6px}
.wicon{font-size:14px}
.wbtns{display:flex;gap:2px}
.wb{width:22px;height:21px;border:1px solid rgba(255,255,255,.75);border-radius:4px;color:#fff;font-size:12px;cursor:pointer;
  font-family:var(--tahoma);line-height:1;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(#5fa0ff,#1663e4 52%,#0a4fc0)}
.wb.close{background:linear-gradient(#f28b7d,#e0493b 52%,#c5301f);border-color:#fff}
.wb:hover{filter:brightness(1.1)}
.xmenubar{display:flex;align-items:stretch;background:#ece9d8;border-bottom:1px solid #aca899;position:relative;z-index:30;padding:1px 4px}
.xmenu{position:relative}
.xmenu .mt{font-family:var(--tahoma);font-size:12px;background:none;border:1px solid transparent;cursor:default;padding:3px 9px;color:#15181c}
.xmenu.open .mt,.xmenu .mt:hover{background:#316ac5;color:#fff;border-color:#2a5bb5}
.xmenu .drop{position:absolute;top:100%;left:0;min-width:200px;display:none;background:#fff;border:1px solid #808080;box-shadow:2px 2px 6px rgba(0,0,0,.3);padding:2px 0;z-index:200}
.xmenu.open .drop{display:block}
.xmenu .drop a,.xmenu .drop button{display:block;width:100%;text-align:left;font-family:var(--tahoma);font-size:12px;padding:4px 22px;border:0;background:none;color:#15181c;text-decoration:none;cursor:default;white-space:nowrap}
.xmenu .drop a.on::before{content:"\\2022\\00A0";margin-left:-12px}
.xmenu .drop a:hover,.xmenu .drop button:hover{background:#316ac5;color:#fff}
.xmenu .drop .sep{height:1px;background:#d7d2c4;margin:3px 6px}
.toast{position:fixed;bottom:42px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:rgba(0,0,0,.82);color:#fff;font-size:12px;padding:7px 15px;border-radius:5px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

.winbody{display:flex;background:#fff;min-height:420px}
.pane{width:210px;flex:0 0 210px;padding:10px;display:flex;flex-direction:column;gap:12px;
  background:linear-gradient(180deg,#7aa1e8,#5a84dd 30%,#6d9ae6 60%,#88aeea)}
.xpane{background:#fff;border-radius:4px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.ph{background:linear-gradient(180deg,#5b94e6,#3a74d6);color:#fff;font-weight:700;padding:5px 10px;font-size:12px;text-shadow:0 1px 1px rgba(0,0,0,.3)}
.pb{padding:8px 10px}
.pb.nav a{display:flex;align-items:center;gap:7px;color:#1a4fa0;text-decoration:none;padding:3px 0;font-size:12px}
.pb.nav a:hover{color:#e8600a;text-decoration:underline}
.pb.nav a.on{font-weight:700;color:#0b3fb0}
.pb.nav .ic{font-size:14px}
.pb.det p{font-size:12px;margin:2px 0;color:#223}
.pb.det b{color:#0b3fb0}

.content{flex:1;padding:18px 22px 24px;min-width:0}
.content h1{font-family:var(--title);font-size:22px;color:#0a3d91;font-weight:700;margin-bottom:4px}
.content .role{color:#5a6472;margin-bottom:8px}
.lead{color:#2b3340;max-width:62ch;margin:6px 0 12px}
h2.xh{font-family:var(--title);font-size:15px;color:#0a3d91;margin:20px 0 8px;padding-bottom:4px;border-bottom:2px solid #e8a200}
.welcome{background:linear-gradient(#eef4ff,#dfeaff);border:1px solid #b9ccea;border-radius:6px;padding:14px 16px}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.num{background:#f3f7fd;border:1px solid #c9d9ef;border-radius:5px;text-align:center;padding:12px 8px}
.num b{display:block;font-size:22px;color:#0a60e8;font-family:var(--title)}
.num span{font-size:11px;color:#5a6472;display:block;margin-top:3px;line-height:1.3}
.xp-cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.xcard{display:block;background:#fff;border:1px solid #c9d9ef;border-radius:5px;padding:12px 14px;text-decoration:none;color:inherit}
.xcard:hover{background:#eef4ff;border-color:#8fb3e8}
.xcard .ic{font-size:20px}
.xcard b{display:block;color:#0a3d91;margin:4px 0 2px}
.xcard .d{font-size:11px;color:#5a6472}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #e3e9f0}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border:1px solid #8aa;box-shadow:0 1px 3px rgba(0,0,0,.3);background:#000}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:15px;color:#0a3d91}
.cmeta{color:#6a7686;font-size:11px;text-transform:uppercase;letter-spacing:.05em;margin:1px 0 6px}
.cstack{color:#2a6a2a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:#f3f7fd;border:1px solid #c9d9ef;border-radius:5px;padding:7px 11px}
.fact .k{font-size:10px;text-transform:uppercase;color:#8795a6;letter-spacing:.06em}
.fact .v{font-weight:700;color:#15181c}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:#39a52b}
.list .r{font-weight:700;color:#0a3d91}.list .t{color:#49535f}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.xpanel{background:#f3f7fd;border:1px solid #c9d9ef;border-radius:5px;padding:12px}
.xpanel h4{color:#0a3d91;margin-bottom:6px}
.xpanel li{list-style:none;margin-bottom:7px}.xpanel li b{color:#15181c}
.gk{color:#0a3d91;margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:linear-gradient(#fdfdfd,#e3e3d8);border:1px solid #aca899;border-radius:3px;padding:1px 8px;font-size:12px;color:#15181c}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.hob .h{background:#f3f7fd;border:1px solid #c9d9ef;border-radius:5px;padding:11px}
.hob .hk{font-weight:700;color:#0a3d91;margin-bottom:3px}.hob .hv{color:#5a6472;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.xbtn{display:inline-block;text-decoration:none;color:#15181c;font-size:13px;padding:5px 16px;border:1px solid #003c74;border-radius:3px;
  background:linear-gradient(#fdfefe,#e3eefc 46%,#cfe0f7);box-shadow:inset 0 1px 0 #fff}
.xbtn:hover{background:linear-gradient(#fdfefe,#e3f0ff 46%,#bcd6f5);border-color:#0a60e8}
.loc{color:#6a7686;margin-top:8px}
a{color:#1a4fa0}
.foot{margin-top:20px;border-top:1px solid #d7deea;padding-top:12px;color:#49535f;font-size:11px;line-height:1.6}

/* barra de tareas */
.taskbar{position:fixed;left:0;right:0;bottom:0;height:30px;z-index:60;display:flex;align-items:stretch;
  background:linear-gradient(180deg,#3f93ff 0%,#1868e8 8%,#2176f0 42%,#1868e8 88%,#0b52cf 100%);
  border-top:1px solid #4aa3ff;box-shadow:0 -1px 3px rgba(0,0,0,.3)}
.startbtn{display:flex;align-items:center;gap:6px;border:0;cursor:pointer;color:#fff;font-style:italic;font-weight:700;font-size:15px;
  font-family:var(--title);padding:0 20px 2px 12px;margin-right:6px;border-radius:0 11px 11px 0;text-shadow:1px 1px 1px rgba(0,0,0,.4);
  background:linear-gradient(180deg,#6cc44a 0%,#4faa2e 12%,#3d9a22 50%,#2f8619 52%,#43a028 90%,#2f7d17 100%)}
.startbtn.on{filter:brightness(.92)}
.flag{margin-bottom:2px}
.tasks{display:flex;align-items:center;gap:4px;flex:1;padding:3px 6px}
.taskwin{display:flex;align-items:center;gap:6px;color:#fff;font-size:12px;border:1px solid rgba(255,255,255,.35);border-radius:3px;
  padding:3px 10px;cursor:pointer;max-width:220px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
  background:linear-gradient(#3f8ef0,#1a6ae6)}
.taskwin.active{background:linear-gradient(#1a5bc8,#1766e2);box-shadow:inset 0 1px 3px rgba(0,0,0,.4)}
.tray{display:flex;align-items:center;padding:0 12px;color:#fff;font-size:12px;
  background:linear-gradient(180deg,#2f8ef5,#1575ec 40%,#0e63dd);border-left:1px solid #5aa6ff;box-shadow:inset 1px 0 0 rgba(0,0,0,.15)}

/* menú inicio */
.startmenu{position:fixed;left:4px;bottom:30px;z-index:70;width:380px;display:none;border:1px solid #0b3fb0;border-radius:8px 8px 0 0;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.5)}
.startmenu.on{display:block}
.sm-head{background:linear-gradient(180deg,#1868e8,#0a4fc0);color:#fff;padding:10px 14px;display:flex;align-items:center;gap:10px;border-bottom:2px solid #e8a200}
.sm-head .avatar{font-size:26px;background:linear-gradient(#f3a847,#d47f1e);border:2px solid #fff;border-radius:6px;padding:1px 4px}
.sm-user{font-family:var(--title);font-weight:700;font-size:16px;text-shadow:1px 1px 2px rgba(0,0,0,.4)}
.sm-cols{display:flex}
.sm-left{flex:1;background:#fff;padding:7px}
.sm-right{width:150px;background:linear-gradient(180deg,#d3e5fb,#c2dbf8);padding:7px}
.sm-left a,.sm-right a{display:flex;align-items:center;gap:9px;padding:5px 8px;text-decoration:none;color:#15181c;font-size:12px;border-radius:3px}
.sm-left a:hover,.sm-right a:hover{background:#2f6fe0;color:#fff}
.sm-right a{color:#0b3a7a}
.sm-left .ic,.sm-right .ic{font-size:16px}
.sm-sep{height:1px;background:#c9d2de;margin:5px 4px}
.sm-sep.light{background:#9fbbe6}
.sm-foot{background:linear-gradient(180deg,#1868e8,#0a4fc0);padding:6px 10px;display:flex;justify-content:flex-end}
.sm-off{display:flex;align-items:center;gap:7px;color:#fff;text-decoration:none;font-size:12px;padding:3px 8px;border-radius:3px}
.sm-off:hover{background:rgba(255,255,255,.18)}

@media (max-width:720px){
  .winbody{flex-direction:column}
  .pane{width:auto;flex:none;flex-direction:row;flex-wrap:wrap}
  .xpane{flex:1 1 180px}
  .nums{grid-template-columns:repeat(2,1fr)}
  .xp-cards,.cols,.hob{grid-template-columns:1fr}
  .startmenu{width:94vw}
  .case{flex-direction:column}.shotcell{flex:none}
}
</style>

`;

const SCRIPT = `<script>
(function(){
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var ap=h<12?'a. m.':'p. m.',hh=((h+11)%12)+1,mm=(m<10?'0':'')+m;
    var el=document.getElementById('clock'); if(el) el.textContent=hh+':'+mm+' '+ap;
  }
  tick(); setInterval(tick,20000);

  var win=document.getElementById('win');
  var sm=document.getElementById('startmenu');
  var sb=document.getElementById('startbtn');

  // Menú Inicio funcional.
  function toggleStart(e){ e.stopPropagation(); var open=sm.classList.toggle('on'); sb.classList.toggle('on',open); }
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
  if(mx) mx.addEventListener('click', function(){ win.classList.toggle('max'); });

  // Barra de menús de la ventana FUNCIONAL (Archivo, Edición, Ver…).
  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }
  var menus=[].slice.call(document.querySelectorAll('.xmenu[data-menu]'));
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
      else if(a==='min'){ minimize(); }
      else if(a==='max'){ win.classList.toggle('max'); }
      else if(a==='selectall'){ var r=document.createRange(); r.selectNodeContents(document.querySelector('.content'));
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });
})();
</script>`;
