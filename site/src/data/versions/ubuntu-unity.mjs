// @ts-check
/**
 * Renderizador de la versión «Ubuntu · Unity» (~2010-2016) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como un escritorio Ubuntu con la interfaz Unity: LAUNCHER
 * vertical a la izquierda en color berenjena (#2c001e) con iconos grandes de las
 * secciones y, arriba, el botón BFB (el logo «Circle of Friends» de Ubuntu) que
 * abre el Dash; el icono activo lleva su triángulo indicador (pip). BARRA DE
 * MENÚ GLOBAL arriba, oscura: a la izquierda los botones de ventana redondos al
 * estilo Ambiance y el menú global de la app (aparece al pasar el ratón sobre la
 * barra, reemplazando al título); a la derecha los indicadores (sonido, red,
 * reloj con fecha y sesión). El DASH es un overlay berenjena semitransparente
 * con una caja de búsqueda y «lentes» (las secciones) que se filtran al escribir.
 * Ventana con headerbar oscura del tema Ambiance (botones a la IZQUIERDA),
 * ARRASTRABLE por su barra de título, reloj vivo y Dash que abre/cierra.
 * Varias páginas con URL propia. GENERADA desde src/data/portfolio.mjs — no
 * editar a mano.
 *
 * Fuentes: «Unity (user interface)» (Wikipedia) y materiales de diseño de
 * Canonical. Unity debutó en 2010 en la Ubuntu Netbook Edition 10.10 y fue el
 * escritorio por defecto de Ubuntu hasta la 17.10 (2017). Rasgos propios: el
 * launcher vertical, la barra de menú global y el Dash con lentes. Paleta de
 * marca Ubuntu: berenjena (#2c001e) y naranja (#dd4814 / #e95420). Tipografía
 * «Ubuntu» (no es libre de instalar aquí: se usa como primera opción y cae a
 * system-ui / «Segoe UI» / sans).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/ubuntu-unity/';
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

/* ── Contenido por página (va dentro de la ventana) — idéntico al molde ──────── */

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

/* ── Chrome: launcher, barra global, Dash, ventana Ambiance ──────────────────── */

/** El logo «Circle of Friends» de Ubuntu (el BFB del launcher), dibujado por código. */
const CIRCLE_OF_FRIENDS = `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
  <circle cx="16" cy="16" r="15" fill="#dd4814"/>
  <g fill="#fff">
    <circle cx="27" cy="16" r="3.1"/><circle cx="10.4" cy="6.6" r="3.1"/><circle cx="10.4" cy="25.4" r="3.1"/>
  </g>
  <g fill="none" stroke="#fff" stroke-width="1.7">
    <path d="M23.9 16 H13.6"/><path d="M12 9.4 L18.6 13.4"/><path d="M12 22.6 L18.6 18.6"/>
  </g>
  <circle cx="16" cy="16" r="3.4" fill="none" stroke="#fff" stroke-width="1.7"/>
</svg>`;

/** El launcher vertical de Unity (izquierda, berenjena): BFB + secciones + accesos. */
function launcher(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const sections = NAV.map(n => {
    const on = n.path === active;
    const label = n.label.replace(/&iacute;/g, 'í');
    return `    <a class="li-item${on ? ' on' : ''}" href="${url(n.path)}" aria-label="${label}"${on ? ' aria-current="page"' : ''}>
      <span class="li-ic">${n.icon}</span><span class="li-tip">${n.label}</span>
    </a>`;
  }).join('\n');
  return `  <nav class="launcher" aria-label="Launcher de Unity">
    <button class="li-bfb" id="bfb" aria-label="Abrir el Dash" title="Buscar en tu equipo y en l&iacute;nea">
      ${CIRCLE_OF_FRIENDS}<span class="li-tip">Dash: buscar</span>
    </button>
    <div class="li-sep"></div>
${sections}
    <div class="li-spring"></div>
    <div class="li-sep"></div>
    <a class="li-item" href="/versions/" aria-label="Otras versiones"><span class="li-ic">&#127760;</span><span class="li-tip">Otras versiones</span></a>
    <a class="li-item" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span class="li-ic">&#128279;</span><span class="li-tip">LinkedIn</span></a>
    <a class="li-item" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><span class="li-ic">&#128187;</span><span class="li-tip">GitHub</span></a>
    <a class="li-item trash" href="/" aria-label="Papelera"><span class="li-ic">&#128465;&#65039;</span><span class="li-tip">Papelera</span></a>
  </nav>`;
}

/** La barra de menú global (arriba): botones de ventana Ambiance + menú global + indicadores. */
function topbar(/** @type {string} */ active, /** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ winTitle) {
  const ver = NAV.map(n => `<a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('');
  return `  <div class="topbar" id="topbar">
    <span class="winctl" aria-hidden="true">
      <button class="wb close" id="wb-close" title="Cerrar"></button>
      <button class="wb min" id="wb-min" title="Minimizar"></button>
      <button class="wb max" id="wb-max" title="Maximizar"></button>
    </span>
    <span class="appname" id="appname">${esc(winTitle)}</span>
    <span class="appmenu" aria-label="Men&uacute; global">
      <span class="am" data-menu><button class="amt">Archivo</button><div class="drop"><a href="${url('')}">Inicio</a><a href="/">Abrir ivansantander.com</a><div class="sep"></div><button data-action="close">Cerrar ventana</button></div></span>
      <span class="am" data-menu><button class="amt">Editar</button><div class="drop"><button data-action="copylink">Copiar direcci&oacute;n</button><button data-action="selectall">Seleccionar todo</button></div></span>
      <span class="am" data-menu><button class="amt">Ver</button><div class="drop">${ver}</div></span>
      <span class="am" data-menu><button class="amt">Ayuda</button><div class="drop"><a href="${url('sobre')}">Sobre esta versi&oacute;n</a><div class="sep"></div><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a></div></span>
    </span>
    <span class="clock" id="clock">00:00</span>
    <span class="indicators">
      <button class="ind" id="snd" title="Volumen" aria-label="Volumen">&#128266;</button>
      <button class="ind" title="Red" aria-label="Red">&#128246;</button>
      <button class="ind" title="Mensajer&iacute;a" aria-label="Mensajer&iacute;a">&#9993;&#65039;</button>
      <a class="ind" href="/versions/" title="Sesi&oacute;n" aria-label="Sesi&oacute;n">&#9211;</a>
    </span>
  </div>`;
}

/** El Dash: overlay berenjena con búsqueda y «lentes» (las secciones). */
function dash(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const tiles = NAV.map(n => {
    const label = n.label.replace(/&iacute;/g, 'í');
    return `      <a class="dash-tile" href="${url(n.path)}" data-label="${label.toLowerCase()}"><span class="dt-ic">${n.icon}</span><span class="dt-name">${n.label}</span></a>`;
  }).join('\n') +
  `\n      <a class="dash-tile" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" data-label="linkedin contacto"><span class="dt-ic">&#128279;</span><span class="dt-name">LinkedIn</span></a>` +
  `\n      <a class="dash-tile" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" data-label="github c&oacute;digo proyectos"><span class="dt-ic">&#128187;</span><span class="dt-name">GitHub</span></a>`;
  return `  <div class="dash" id="dash" aria-hidden="true" role="dialog" aria-label="Dash de Unity">
    <div class="dash-search">
      <span class="ds-ic">&#128269;</span>
      <input type="text" id="dash-input" placeholder="Escribe para buscar una secci&oacute;n&hellip;" aria-label="Buscar" autocomplete="off">
    </div>
    <p class="dash-lead" id="dash-lead">Lentes &middot; secciones de ${esc(p.profile.name)}</p>
    <div class="dash-grid" id="dash-grid">
${tiles}
    </div>
    <p class="dash-empty" id="dash-empty" hidden>Sin resultados. Prueba con &laquo;trabajo&raquo; o &laquo;proyectos&raquo;.</p>
    <div class="dash-lenses" aria-hidden="true">
      <span class="lens on">&#127968;</span><span class="lens">&#128269;</span><span class="lens">&#128193;</span><span class="lens">&#127925;</span><span class="lens">&#127916;</span>
    </div>
  </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ winTitle, /** @type {string} */ content) {
  return STYLE +
`${topbar(active, p, winTitle)}
${launcher(active, p)}

<div class="stage">
  <div class="win" id="win">
    <div class="headerbar" id="headerbar">
      <span class="hb-ctl" aria-hidden="true"><i class="hbb close"></i><i class="hbb min"></i><i class="hbb max"></i></span>
      <span class="hb-title"><span class="wicon">&#128193;</span>${esc(winTitle)}</span>
    </div>
    <main class="content" id="content">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;Ubuntu &middot; Unity&raquo;</b> (~2012). Unity fue la interfaz de Canonical: debut&oacute; en 2010
        (Ubuntu Netbook Edition 10.10) y fue el escritorio por defecto de Ubuntu hasta la 17.10. Lo que la hace
        reconocible: el <b>launcher vertical</b> en color berenjena a la izquierda, la <b>barra de men&uacute; global</b>
        arriba y el <b>Dash</b> (se abre con el bot&oacute;n de Ubuntu) con su caja de b&uacute;squeda y sus &laquo;lentes&raquo;. Tema
        <b>Ambiance</b> (barras oscuras, botones a la izquierda), paleta berenjena <i>#2c001e</i> y naranja <i>#dd4814</i>,
        tipograf&iacute;a Ubuntu. La ventana se puede <b>arrastrar</b> por su barra de t&iacute;tulo.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
  </div>
</div>

${dash(p)}
<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'ubuntu-unity',
  title: 'Ubuntu · Unity (~2012) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Ubuntu · Unity (~2012)`, body: chrome(p, '', `${p.profile.name} — Inicio`, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Ubuntu · Unity)`, body: chrome(p, 'trabajo', `Trabajo — ${p.profile.name}`, trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Ubuntu · Unity)`, body: chrome(p, 'sobre', `Sobre mí — ${p.profile.name}`, sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Ubuntu · Unity)`, body: chrome(p, 'proyectos', `Proyectos — ${p.profile.name}`, proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Ubuntu · Unity)`, body: chrome(p, 'contacto', `Contacto — ${p.profile.name}`, contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/ubuntu-unity/ — Ubuntu «Unity» (~2010-2016), multipágina y funcional ─
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Launcher vertical berenjena + barra de menú global + Dash con lentes + tema
   Ambiance (barras oscuras, botones a la izquierda). La fuente «Ubuntu» no es
   libre de instalar aquí: se usa como primera opción y cae a system-ui/sans. */
:root{
  --ubuntu:"Ubuntu",system-ui,"Segoe UI",Roboto,"DejaVu Sans",sans-serif;
  --aub:#2c001e; --aub2:#3c0f32; --aub3:#5e2750;
  --orange:#dd4814; --orange2:#e95420;
  --panel:#1f1a18; --panel2:#2c2420;
  --amb:#3a3a36; --amb2:#2b2b28; --amb-line:#1c1c1a;
  --text:#2a2622; --muted:#6a645c; --link:#b24d16;
  --face:#f6f5f3; --line:#d7d2ca;
  --launch:64px; --topbar:26px;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#2c001e}
body{font-family:var(--ubuntu);font-size:13px;color:var(--text);min-height:100vh;position:relative;
  padding-top:var(--topbar);padding-left:var(--launch);
  /* fondo «warty» de Ubuntu: degradado berenjena cálido */
  background:radial-gradient(120% 90% at 18% 0%,#5e2750 0%,#3c0f32 45%,#2c001e 100%);
  background-attachment:fixed}

/* ── Barra de menú global (arriba) ─────────────────────────────────────────── */
.topbar{position:fixed;top:0;left:0;right:0;height:var(--topbar);z-index:70;display:flex;align-items:center;gap:8px;
  padding:0 8px;color:#f3f0ee;font-size:12.5px;
  background:linear-gradient(180deg,#45413d,#2c2420 60%,#231d1a);
  border-bottom:1px solid #141010;box-shadow:0 1px 0 rgba(255,255,255,.05) inset}
.winctl{display:flex;align-items:center;gap:6px;padding-left:2px}
.wb{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.4);cursor:pointer;padding:0;
  background:linear-gradient(180deg,#6f6a64,#3f3a35);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
.wb.close{background:linear-gradient(180deg,#f08562,#dd4814);border-color:#a8330c}
.wb:hover{filter:brightness(1.12)}
.appname{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40vw;
  transition:opacity .15s}
.appmenu{display:flex;align-items:stretch;gap:0;opacity:0;pointer-events:none;transition:opacity .15s;
  position:absolute;left:84px}
/* Unity: al pasar el ratón por la barra, el título se cambia por el menú global */
.topbar:hover .appname{opacity:0}
.topbar:hover .appmenu{opacity:1;pointer-events:auto}
.am{position:relative;display:flex}
.am .amt{font-family:var(--ubuntu);font-size:12.5px;color:#f3f0ee;background:none;border:0;cursor:default;padding:2px 9px;line-height:1}
.am.open .amt,.am .amt:hover{background:rgba(255,255,255,.14);border-radius:3px}
.am .drop{position:absolute;top:100%;left:0;min-width:200px;display:none;z-index:200;padding:3px;
  background:#f6f5f3;border:1px solid #b8b2a8;border-radius:0 0 5px 5px;box-shadow:0 8px 22px rgba(0,0,0,.4)}
.am.open .drop{display:block}
.am .drop a,.am .drop button{display:block;width:100%;text-align:left;font-family:var(--ubuntu);font-size:12.5px;
  padding:5px 12px;border:0;background:none;color:var(--text);text-decoration:none;cursor:default;white-space:nowrap;border-radius:3px}
.am .drop a.on{font-weight:700}
.am .drop a:hover,.am .drop button:hover{background:var(--orange2);color:#fff}
.am .drop .sep{height:1px;margin:4px 6px;background:#dcd7cf}
.clock{margin-left:auto;position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:12px}
.indicators{margin-left:auto;display:flex;align-items:center;gap:1px}
.ind{background:none;border:0;cursor:default;color:#f3f0ee;font-size:13px;line-height:1;padding:3px 6px;border-radius:3px;text-decoration:none}
.ind:hover{background:rgba(255,255,255,.14)}

/* ── Launcher vertical (izquierda) ─────────────────────────────────────────── */
.launcher{position:fixed;top:var(--topbar);left:0;bottom:0;width:var(--launch);z-index:65;
  display:flex;flex-direction:column;align-items:center;gap:6px;padding:7px 0 10px;overflow:visible;
  background:linear-gradient(180deg,rgba(44,0,30,.97),rgba(30,0,20,.98));
  border-right:1px solid rgba(0,0,0,.5);box-shadow:1px 0 0 rgba(255,255,255,.04) inset}
.li-bfb{position:relative;width:46px;height:46px;border-radius:9px;cursor:pointer;border:0;
  display:flex;align-items:center;justify-content:center;
  background:linear-gradient(180deg,#45102f,#2c001e);box-shadow:0 1px 2px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.08)}
.li-bfb:hover{background:linear-gradient(180deg,#5e2750,#3c0f32)}
.li-sep{width:34px;height:1px;background:rgba(255,255,255,.12);flex:none}
.li-spring{flex:1}
.li-item{position:relative;width:46px;height:46px;border-radius:9px;display:flex;align-items:center;justify-content:center;
  text-decoration:none;flex:none;
  background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.06),0 1px 1px rgba(0,0,0,.35);transition:transform .08s}
.li-item:hover{background:linear-gradient(180deg,rgba(233,84,32,.35),rgba(221,72,20,.2));transform:scale(1.05)}
.li-ic{font-size:23px;line-height:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}
/* pip indicador del icono activo: triángulos a izquierda y derecha */
.li-item.on{background:linear-gradient(180deg,rgba(233,84,32,.5),rgba(221,72,20,.32));box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 1px 2px rgba(0,0,0,.4)}
.li-item.on::before,.li-item.on::after{content:"";position:absolute;top:50%;transform:translateY(-50%);
  width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent}
.li-item.on::before{left:-9px;border-left:6px solid #f3efe9}
.li-item.on::after{right:-9px;border-right:6px solid #f3efe9}
/* tooltip del launcher */
.li-tip{position:absolute;left:56px;top:50%;transform:translateY(-50%) translateX(-6px);
  background:rgba(32,24,20,.96);color:#fff;font-size:12px;padding:5px 11px;border-radius:5px;white-space:nowrap;
  opacity:0;pointer-events:none;transition:opacity .12s,transform .12s;z-index:90;box-shadow:0 4px 14px rgba(0,0,0,.5)}
.li-tip::before{content:"";position:absolute;left:-5px;top:50%;transform:translateY(-50%);
  border-top:5px solid transparent;border-bottom:5px solid transparent;border-right:5px solid rgba(32,24,20,.96)}
.li-item:hover .li-tip,.li-bfb:hover .li-tip{opacity:1;transform:translateY(-50%) translateX(0)}

/* ── Escenario y ventana (tema Ambiance) ───────────────────────────────────── */
.stage{min-height:calc(100vh - var(--topbar));display:flex;justify-content:center;align-items:flex-start;padding:22px 18px}
.win{width:100%;max-width:900px;background:var(--face);border:1px solid #16120f;border-radius:7px 7px 5px 5px;
  box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;position:relative;overflow:hidden}
.win.max{position:fixed;inset:calc(var(--topbar) + 8px) 8px 8px calc(var(--launch) + 8px);width:auto;max-width:none;z-index:50}

/* headerbar Ambiance: oscura, botones redondos a la IZQUIERDA */
.headerbar{height:32px;display:flex;align-items:center;gap:10px;padding:0 12px;cursor:default;user-select:none;
  background:linear-gradient(180deg,#45443f,#36352f 55%,#2c2b26);border-bottom:1px solid #16150f;
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset}
.hb-ctl{display:flex;align-items:center;gap:7px;flex:none}
.hbb{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.45);display:inline-block;
  background:linear-gradient(180deg,#6f6a64,#413c37);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
.hbb.close{background:linear-gradient(180deg,#f08562,#dd4814);border-color:#a8330c}
.hb-title{color:#f3f0ec;font-weight:700;font-size:12.5px;display:flex;align-items:center;gap:7px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wicon{font-size:13px}

/* contenido (panel blanco) */
.content{flex:1;background:#fff;padding:18px 22px 22px;min-height:380px;overflow:auto}
.content h1{font-size:20px;color:var(--aub);margin-bottom:4px;font-weight:700}
.content .role{color:var(--muted);margin-bottom:8px}
.lead{color:#3a342e;max-width:62ch;margin:6px 0 12px}
h2.h{font-size:14px;color:var(--aub);margin:20px 0 9px;padding-bottom:5px;border-bottom:2px solid var(--orange)}
.welcome{background:linear-gradient(180deg,#fbf2ee,#f6e7df);border:1px solid #efcbb8;border-radius:6px;padding:14px 16px}
.welcome h1{color:var(--aub)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.num{background:linear-gradient(180deg,#faf8f6,#f0ece8);border:1px solid var(--line);border-radius:6px;text-align:center;padding:11px 7px}
.num b{display:block;font-size:21px;color:var(--orange)}
.num span{font-size:11px;color:var(--muted);display:block;margin-top:3px;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.card{display:block;background:#fff;border:1px solid var(--line);border-radius:6px;padding:12px 14px;text-decoration:none;color:var(--text)}
.card:hover{background:#fdf4ef;border-color:#e9b596}
.card .ic{font-size:20px}
.card b{display:block;color:var(--aub);margin:4px 0 2px}
.card .d{font-size:11px;color:var(--muted)}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #eee7e1}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;border:1px solid #c7bfb6;border-radius:5px;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:15px;color:var(--aub)}
.cmeta{color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px}
.cstack{color:#2a6a2a;font-size:12px;margin-top:5px}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:linear-gradient(180deg,#faf8f6,#f0ece8);border:1px solid var(--line);border-radius:6px;padding:7px 11px}
.fact .k{font-size:10px;text-transform:uppercase;color:var(--muted);letter-spacing:.05em}
.fact .v{font-weight:700;color:var(--text)}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25B8";position:absolute;left:2px;top:4px;color:var(--orange)}
.list .r{font-weight:700;color:var(--aub)}.list .t{color:var(--muted)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:linear-gradient(180deg,#faf8f6,#f0ece8);border:1px solid var(--line);border-radius:6px;padding:12px}
.panel h4{color:var(--aub);margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:var(--text)}
.gk{color:var(--aub);margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:linear-gradient(180deg,#fff,#efeae4);border:1px solid #cfc8bf;border-radius:4px;padding:1px 9px;font-size:12px;color:var(--text)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.hob .hh{background:linear-gradient(180deg,#faf8f6,#f0ece8);border:1px solid var(--line);border-radius:6px;padding:11px}
.hob .hk{font-weight:700;color:var(--aub);margin-bottom:3px}.hob .hv{color:var(--muted);font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#fff;font-size:13px;padding:7px 18px;cursor:pointer;border-radius:5px;
  background:linear-gradient(180deg,#e95420,#cf4111);border:1px solid #a8330c;box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
.btn:hover{background:linear-gradient(180deg,#f06a3a,#dd4814)}
.btn:active{background:linear-gradient(180deg,#cf4111,#e95420)}
.loc{color:var(--muted);margin-top:8px}
a{color:var(--link)}
.foot{margin-top:20px;border-top:1px solid #eee7e1;padding-top:12px;color:var(--muted);font-size:11px;line-height:1.6}
.foot i{color:var(--aub3);font-style:normal}

/* ── Dash (overlay berenjena semitransparente) ─────────────────────────────── */
.dash{position:fixed;top:var(--topbar);left:var(--launch);right:0;bottom:0;z-index:80;display:none;flex-direction:column;
  padding:36px 44px 24px;overflow:auto;
  background:linear-gradient(180deg,rgba(60,15,50,.93),rgba(44,0,30,.95));
  backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.dash.on{display:flex}
.dash-search{display:flex;align-items:center;gap:10px;max-width:720px;width:100%;margin:0 auto;
  background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);border-radius:7px;padding:9px 14px}
.ds-ic{font-size:17px;opacity:.85}
#dash-input{flex:1;background:none;border:0;outline:none;color:#fff;font-family:var(--ubuntu);font-size:18px}
#dash-input::placeholder{color:rgba(255,255,255,.55)}
.dash-lead{max-width:720px;width:100%;margin:16px auto 10px;color:rgba(255,255,255,.72);font-size:12px;
  text-transform:uppercase;letter-spacing:.08em;border-bottom:1px solid rgba(255,255,255,.14);padding-bottom:8px}
.dash-grid{max-width:720px;width:100%;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.dash-tile{display:flex;flex-direction:column;align-items:center;gap:8px;text-decoration:none;color:#fff;
  padding:18px 10px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);text-align:center}
.dash-tile:hover{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.3)}
.dt-ic{font-size:36px;line-height:1}
.dt-name{font-size:13px}
.dash-empty{max-width:720px;width:100%;margin:18px auto;color:rgba(255,255,255,.75);font-size:14px}
.dash-lenses{display:flex;justify-content:center;gap:14px;margin-top:auto;padding-top:20px}
.lens{font-size:20px;opacity:.5;filter:grayscale(.3)}
.lens.on{opacity:1;border-bottom:2px solid var(--orange2);padding-bottom:3px}

.toast{position:fixed;bottom:22px;left:calc(50% + (var(--launch)/2));transform:translateX(-50%) translateY(10px);z-index:120;
  background:rgba(30,20,16,.92);color:#fff;font-size:12px;padding:8px 16px;border-radius:6px;opacity:0;pointer-events:none;
  transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

/* ── Responsive: en móvil el launcher pasa a barra INFERIOR horizontal ─────── */
@media (max-width:720px){
  body{padding-left:0;padding-bottom:58px}
  .launcher{top:auto;bottom:0;left:0;right:0;width:auto;height:58px;flex-direction:row;justify-content:flex-start;
    gap:6px;padding:6px 8px;overflow-x:auto;border-right:0;border-top:1px solid rgba(0,0,0,.5)}
  .launcher .li-spring{display:none}
  .li-sep{width:1px;height:34px}
  .li-item.on::before,.li-item.on::after{top:auto;left:50%;right:auto;transform:translateX(-50%)}
  .li-item.on::before{bottom:-8px;top:auto;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #f3efe9}
  .li-item.on::after{top:-8px;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:6px solid #f3efe9;border-right-width:5px}
  .li-tip{left:50%;top:auto;bottom:56px;transform:translateX(-50%) translateY(6px)}
  .li-tip::before{display:none}
  .li-item:hover .li-tip,.li-bfb:hover .li-tip{transform:translateX(-50%) translateY(0)}
  .dash{left:0;bottom:58px;padding:24px 16px}
  .toast{left:50%;bottom:66px}
  .appmenu{left:72px}
  .clock{font-size:11px}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}.li-item:hover{transform:none}}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Reloj vivo con fecha, al estilo Unity (p. ej. "mié 10 de dic, 14:30").
  var DW=['dom','lun','mar','mié','jue','vie','sáb'];
  var MO=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=(h<10?'0':'')+h,mm=(m<10?'0':'')+m;
    var s=DW[d.getDay()]+' '+d.getDate()+' de '+MO[d.getMonth()]+', '+hh+':'+mm;
    var el=document.getElementById('clock'); if(el) el.textContent=s;
  }
  tick(); setInterval(tick,20000);

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1600); }

  var win=document.getElementById('win');

  // ── Dash: abre/cierra con el BFB; búsqueda filtra las lentes (secciones) ──
  var dash=document.getElementById('dash'), bfb=document.getElementById('bfb');
  var dinput=document.getElementById('dash-input'), dgrid=document.getElementById('dash-grid');
  var dempty=document.getElementById('dash-empty'), dlead=document.getElementById('dash-lead');
  function openDash(){ if(!dash)return; dash.classList.add('on'); dash.setAttribute('aria-hidden','false');
    if(dinput){ dinput.value=''; filterDash(''); setTimeout(function(){ dinput.focus(); },30); } }
  function closeDash(){ if(!dash)return; dash.classList.remove('on'); dash.setAttribute('aria-hidden','true'); }
  function toggleDash(e){ if(e){e.stopPropagation();} if(dash.classList.contains('on')) closeDash(); else openDash(); }
  function filterDash(q){ q=(q||'').trim().toLowerCase(); var tiles=[].slice.call(dgrid.querySelectorAll('.dash-tile')); var shown=0;
    tiles.forEach(function(t){ var lab=(t.getAttribute('data-label')||'')+' '+t.textContent.toLowerCase();
      var ok=!q||lab.indexOf(q)>-1; t.style.display=ok?'':'none'; if(ok)shown++; });
    if(dempty) dempty.hidden=shown>0; if(dlead) dlead.style.display=shown>0?'':'none'; }
  if(bfb) bfb.addEventListener('click', toggleDash);
  if(dinput) dinput.addEventListener('input', function(){ filterDash(dinput.value); });
  if(dash) dash.addEventListener('click', function(e){ if(e.target===dash) closeDash(); });

  // ── Menú global (Archivo / Editar / Ver / Ayuda), FUNCIONAL ──
  var menus=[].slice.call(document.querySelectorAll('.am[data-menu]'));
  function closeMenus(){ menus.forEach(function(m){ m.classList.remove('open'); }); }
  menus.forEach(function(m){
    var t=m.querySelector('.amt');
    t.addEventListener('click', function(e){ e.stopPropagation(); var was=m.classList.contains('open'); closeMenus(); if(!was) m.classList.add('open'); });
    t.addEventListener('mouseenter', function(){ if(menus.some(function(x){ return x.classList.contains('open'); })){ closeMenus(); m.classList.add('open'); } });
  });
  document.addEventListener('click', function(){ closeMenus(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeMenus(); closeDash(); } });

  // Acciones del menú global (copiar dirección, seleccionar todo, cerrar).
  document.querySelectorAll('[data-action]').forEach(function(b){
    b.addEventListener('click', function(e){ e.preventDefault(); closeMenus();
      var a=b.getAttribute('data-action');
      if(a==='close'){ window.location.href='/versions/'; }
      else if(a==='selectall'){ var c=document.getElementById('content'); if(c){ var r=document.createRange(); r.selectNodeContents(c);
        var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Todo seleccionado'); } }
      else if(a==='copylink'){ var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link); }
    });
  });

  // ── Controles de ventana: cerrar, minimizar, maximizar ──
  var cl=document.getElementById('wb-close'), mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max');
  if(cl) cl.addEventListener('click', function(){ window.location.href='/versions/'; });
  function minimize(){ if(win) win.style.display = (win.style.display==='none') ? '' : 'none'; }
  if(mi) mi.addEventListener('click', minimize);
  if(mx) mx.addEventListener('click', function(){ if(!win)return; var m=win.classList.toggle('max');
    if(m){win.style.left='';win.style.top='';win.style.width='';win.style.position='';} });

  // Indicador de sonido: alterna mudo (cosmético).
  var snd=document.getElementById('snd');
  if(snd) snd.addEventListener('click', function(){
    var on=snd.textContent.trim()==='\\uD83D\\uDD0A';
    snd.textContent= on ? '\\uD83D\\uDD07' : '\\uD83D\\uDD0A';
  });

  // ── Ventana ARRASTRABLE por su barra de título (headerbar) ──
  var tb=document.getElementById('headerbar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px';
      win.style.width=Math.min(r.width,window.innerWidth-16)+'px';
      try{tb.setPointerCapture(e.pointerId);}catch(_){}
    });
    tb.addEventListener('pointermove', function(e){
      if(!drag)return;
      var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(0,Math.min(nx,window.innerWidth-80));
      ny=Math.max(26,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{tb.releasePointerCapture(e.pointerId);}catch(_){}} }
    tb.addEventListener('pointerup', endDrag);
    tb.addEventListener('pointercancel', endDrag);
  }
})();
</script>`;
