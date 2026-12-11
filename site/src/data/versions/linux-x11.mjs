// @ts-check
/**
 * Renderizador de la versión «Linux · X11 clásico» (~1996) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como un escritorio Linux temprano: el aire de las primeras
 * distros (Slackware 1993, Debian 1993) corriendo X11 con un gestor de ventanas
 * FVWM al estilo Motif. Root window (escritorio) con la clásica TRAMA gris de X
 * (dither/weave de 2–3px gris sobre gris); ventanas Motif con borde grueso
 * biselado CUADRADO (nada redondeado), barra de título con botón de menú de
 * ventana a la izquierda y minimizar/maximizar a la derecha como recuadros; una
 * XTERM como ventana principal del home (fondo negro, texto verde fósforo, cursor
 * de bloque y una salida tipo neofetch con un pingüino en ASCII y los datos del
 * perfil); ROOT MENU de FVWM que aparece al pulsar el escritorio o el botón
 * «Menú»; secciones en ventanas Motif con su contenido; reloj (xclock) en la
 * barra inferior. La ventana se arrastra por su barra de título. Varias páginas
 * con URL propia. GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «FVWM» y «X Window System» (Wikipedia): FVWM (F Virtual Window
 * Manager, 1993) da a las ventanas un marco 3D biselado y un menú de root; el
 * root window de X aparece por defecto con una trama gris («weave»/stipple).
 * Compatibilidad MWM (Motif): marcos gruesos biselados cuadrados, gris Motif
 * (#b0b0b0 / #9a9a9a). Tipografías de los 90: DejaVu Sans Mono / Courier para la
 * xterm; Helvetica dura para las barras de título Motif (no libre → fallback).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/linux-x11/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio', cmd: 'xterm', icon: '&#9632;' },
  { path: 'trabajo', label: 'Trabajo', cmd: './trabajo', icon: '&#128188;' },
  { path: 'sobre', label: 'Sobre m&iacute;', cmd: 'cat sobre.txt', icon: '&#128100;' },
  { path: 'proyectos', label: 'Proyectos', cmd: 'ls proyectos/', icon: '&#129520;' },
  { path: 'contacto', label: 'Contacto', cmd: 'mail contacto', icon: '&#9993;' },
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

/** Home = una XTERM con salida tipo neofetch (pingüino ASCII + datos) y comandos. */
function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const name = esc(p.profile.name);
  const nums = p.numbers.map(n => `<span class="nf-l">${esc(n.label)}</span>: <b>${esc(n.value)}</b>`);
  const cmds = NAV.filter(n => n.path !== '').map(n =>
    `          <a class="cmd" href="${url(n.path)}"><span class="ci">$</span> <span class="cc">${n.cmd}</span><span class="cd"># ${n.label}</span></a>`).join('\n');
  return `        <div class="xt-out">
          <pre class="neofetch" aria-hidden="true"><span class="tux">        a8888b.
       d888888b.
       8P"YP"Y88
       8|o||o|88
       8'    .88
       8\\.___.88
       88888888-.
      d88P"  "Y88b
     d88P      Y88b
    d88(        )88b
    Y88b.      .d88P
     "Y88b.__.d88P"</span><span class="nf">${name}@linux
<span class="nf-r">-----------------------------</span>
<span class="nf-l">OS</span>: Slackware / Debian GNU/Linux
<span class="nf-l">WM</span>: FVWM (compat. Motif/MWM)
<span class="nf-l">DE</span>: X11 (X Window System)
<span class="nf-l">Shell</span>: bash
<span class="nf-l">Rol</span>: ${esc(p.profile.roleFull)}
<span class="nf-l">Uptime</span>: desde 2019
<span class="nf-l">Host</span>: ${esc(p.profile.location)}
<span class="nf-l">Sectores</span>: salud, fintech, SaaS
${nums.map(x => `<span class="nf-i">${x}</span>`).join('\n')}</span></pre>
        </div>
        <p class="pline"><span class="prompt">ivan@linux:~$</span> whoami</p>
        <p class="pout">${esc(p.profile.lead)}</p>
        <p class="pline"><span class="prompt">ivan@linux:~$</span> ls --help&nbsp;&nbsp;<span class="dim"># navega escribiendo (o pulsa) un comando</span></p>
        <div class="cmds">
${cmds}
          <a class="cmd" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="ci">$</span> <span class="cc">firefox linkedin</span><span class="cd"># escr&iacute;beme</span></a>
          <a class="cmd" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="ci">$</span> <span class="cc">firefox github</span><span class="cd"># c&oacute;digo</span></a>
        </div>
        <p class="pline"><span class="prompt">ivan@linux:~$</span> <span class="cursor" aria-hidden="true"></span></p>`;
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

/* ── Chrome: ventana Motif, root menu de FVWM, barra inferior con xclock ─────── */

/** Root menu de FVWM — aparece al pulsar el escritorio o el botón «Menú». */
function rootMenu(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active) {
  const secs = NAV.map(n => `      <a class="rm-item${n.path === active ? ' on' : ''}" href="${url(n.path)}"><span class="rm-ic">${n.icon}</span>${n.label}</a>`).join('\n');
  return `  <div class="rootmenu" id="rootmenu" role="menu" aria-hidden="true">
    <div class="rm-title">FVWM &mdash; Root Menu</div>
${secs}
    <div class="rm-sep"></div>
    <a class="rm-item" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="rm-ic">&#128279;</span>LinkedIn&hellip;</a>
    <a class="rm-item" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="rm-ic">&#128187;</span>GitHub&hellip;</a>
    <a class="rm-item" href="/versions/"><span class="rm-ic">&#127760;</span>Otras versiones&hellip;</a>
    <div class="rm-sep"></div>
    <button class="rm-item" data-action="copylink"><span class="rm-ic">&#9986;</span>Copiar direcci&oacute;n</button>
    <a class="rm-item" href="/"><span class="rm-ic">&#128187;</span>ivansantander.com</a>
    <div class="rm-sep"></div>
    <a class="rm-item rm-exit" href="/versions/"><span class="rm-ic">&#9211;</span>Exit FVWM&hellip;</a>
  </div>`;
}

function chrome(
  /** @type {import('../portfolio.types.d.ts').Portfolio} */ p,
  /** @type {string} */ active,
  /** @type {string} */ winTitle,
  /** @type {string} */ content,
  /** @type {boolean} */ isTerm,
) {
  const bodyClass = isTerm ? 'xterm' : 'viewer';
  const foot = `        <div class="foot">
          <p><b>Versi&oacute;n &laquo;Linux &middot; X11 cl&aacute;sico&raquo;</b> (~1996). El aire de las primeras distros
          (<b>Slackware</b> 1993, <b>Debian</b> 1993) con <b>X11</b> y el gestor de ventanas <b>FVWM</b> en modo Motif: root window con
          la trama gris de X, ventanas con marco grueso biselado cuadrado, una <b>xterm</b> de inicio y el <b>root menu</b> que aparece
          al pulsar el escritorio. Arrastra la ventana por su barra de t&iacute;tulo.</p>
          <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
        </div>`;
  return STYLE +
`<div class="root" id="root">
${rootMenu(p, active)}
  <div class="win" id="win">
    <div class="titlebar" id="titlebar">
      <button class="wmenu" id="wmenu" title="Men&uacute; de ventana" aria-label="Men&uacute; de ventana"><span class="wm-bar"></span></button>
      <span class="wtitle">${esc(winTitle)}</span>
      <span class="wbtns">
        <button class="wb" id="wb-min" title="Minimizar" aria-label="Minimizar"><span class="g-min"></span></button>
        <button class="wb" id="wb-max" title="Maximizar" aria-label="Maximizar"><span class="g-max"></span></button>
      </span>
    </div>
    <div class="winbody">
      <div class="scrollbar" aria-hidden="true"><span class="sb-up">&#9650;</span><span class="sb-thumb"></span><span class="sb-dn">&#9660;</span></div>
      <main class="content ${bodyClass}" id="content">
${content}
${foot}
      </main>
    </div>
    <span class="rz rz-br" aria-hidden="true"></span>
  </div>

  <div class="winmenu" id="winmenu" role="menu" aria-hidden="true">
    <button class="wm-item" data-action="restore">Restaurar</button>
    <button class="wm-item" data-action="min">Minimizar</button>
    <button class="wm-item" data-action="max">Maximizar</button>
    <div class="wm-sep"></div>
    <a class="wm-item" href="/versions/">Cerrar</a>
  </div>
</div>

<div class="panelbar">
  <button class="menubtn" id="menubtn">${FVWMLOGO}<i>Men&uacute;</i></button>
  <div class="tasks"><button class="taskwin" id="taskwin">${esc(winTitle)}</button></div>
  <div class="xclock" id="xclock" title="xclock"><span class="xc-time" id="clock">00:00</span></div>
</div>

<div class="toast" id="toast" aria-live="polite"></div>
${SCRIPT}`;
}

const FVWMLOGO = `<svg class="fvwm-ic" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="0" y="0" width="16" height="16" fill="#9a9a9a"/><rect x="1" y="1" width="14" height="3" fill="#2d4f8a"/><rect x="2" y="6" width="5" height="3" fill="#000"/><rect x="9" y="6" width="5" height="3" fill="#000"/><rect x="2" y="11" width="12" height="3" fill="#000"/></svg>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'linux-x11',
  title: 'Linux · X11 clásico (1996) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Linux · X11 (1996)`, body: chrome(p, '', `xterm — ${p.profile.nameNoAccent}`, homeMain(p), true) },
      { path: 'trabajo', title: `Trabajo — ${name} (Linux X11)`, body: chrome(p, 'trabajo', `xterm — ./trabajo`, trabajoMain(p), false) },
      { path: 'sobre', title: `Sobre mí — ${name} (Linux X11)`, body: chrome(p, 'sobre', `xterm — cat sobre.txt`, sobreMain(p), false) },
      { path: 'proyectos', title: `Proyectos — ${name} (Linux X11)`, body: chrome(p, 'proyectos', `xterm — ls proyectos/`, proyectosMain(p), false) },
      { path: 'contacto', title: `Contacto — ${name} (Linux X11)`, body: chrome(p, 'contacto', `xterm — mail contacto`, contactoMain(p), false) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/linux-x11/ — Linux · X11 clásico (~1996), multipágina y funcional
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Root window con la trama gris de X (dither/weave). Marcos Motif gruesos y
   CUADRADOS: luz arriba-izquierda (#dcdcdc/#eee), sombra abajo-derecha
   (#707070/#4a4a4a). Gris Motif #b0b0b0 / #9a9a9a. xterm negra con fósforo verde.
   Helvetica (barras Motif) y DejaVu Sans Mono (xterm) no son libres aquí: se usan
   como primera opción con fallback. */
:root{
  --mono:"DejaVu Sans Mono","Liberation Mono","Courier New",monospace;
  --sans:"Helvetica Neue",Helvetica,Arial,"Nimbus Sans",sans-serif;
  --mface:#b0b0b0; --mface2:#9a9a9a; --mlit:#e4e4e4; --mhl:#cdcdcd; --msh:#737373; --mdk:#4a4a4a;
  --mink:#1a1a1a; --mtitle:#8f8f8f; --paper:#f5f3ea; --sel:#00338f;
  --term-bg:#0a0a0a; --term-fg:#33ff5e; --term-dim:#cfcfcf; --term-amber:#ffcf6b;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#808080}
body{font-family:var(--sans);font-size:13px;color:var(--mink);min-height:100vh;position:relative;padding-bottom:30px;
  -webkit-font-smoothing:none;image-rendering:pixelated;
  background-color:#808080;
  background-image:repeating-conic-gradient(#8c8c8c 0% 25%,#747474 0% 50%);
  background-size:3px 3px}

/* biseles Motif reutilizables (cuadrados, gruesos) */
.m-out{border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);
  box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.m-in{border:2px solid;border-color:var(--msh) var(--mlit) var(--mlit) var(--msh);
  box-shadow:inset 1px 1px 0 var(--mdk),inset -1px -1px 0 #fff}

.root{min-height:calc(100vh - 30px);padding:18px;position:relative;display:flex;justify-content:center;align-items:flex-start}

/* ventana Motif */
.win{width:100%;max-width:900px;margin-top:6px;background:var(--mface);position:relative;z-index:2;
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);
  box-shadow:inset 2px 2px 0 #fff,inset -2px -2px 0 var(--msh),0 0 0 1px #2a2a2a,4px 4px 0 rgba(0,0,0,.35);
  padding:3px;display:flex;flex-direction:column}
.win.max{position:fixed;inset:10px 10px 40px;width:auto;max-width:none;margin:0;z-index:50}

/* barra de título Motif (grueso relieve, cuadrado) */
.titlebar{height:26px;display:flex;align-items:center;gap:4px;padding:0 2px;margin-bottom:3px;
  background:linear-gradient(180deg,#bdbdbd,#9d9d9d);user-select:none;cursor:default;
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);
  box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.wtitle{flex:1;font-family:var(--sans);font-weight:700;font-size:13px;color:#000;text-align:center;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.01em}
.wmenu,.wb{width:20px;height:20px;flex:none;background:var(--mface);cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.wmenu:active,.wb:active{border-color:var(--mdk) var(--mlit) var(--mlit) var(--mdk);box-shadow:inset 1px 1px 0 var(--msh)}
.wm-bar{width:11px;height:3px;background:#000}
.g-min{width:5px;height:5px;background:#000;align-self:flex-end;margin:0 0 3px 0}
.g-max{width:12px;height:10px;border:2px solid #000;border-top-width:3px}

/* cuerpo: scrollbar (xterm va a la izquierda en X) + contenido */
.winbody{display:flex;gap:2px;flex:1;min-height:0}
.scrollbar{width:17px;flex:none;display:flex;flex-direction:column;background:var(--mface2);
  border:2px solid;border-color:var(--msh) var(--mlit) var(--mlit) var(--msh)}
.scrollbar span{display:flex;align-items:center;justify-content:center;font-size:8px;color:#222}
.sb-up,.sb-dn{height:17px;flex:none;background:var(--mface);border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit)}
.sb-thumb{flex:none;height:60px;margin:2px 1px;background:var(--mface);border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}

.content{flex:1;min-width:0;overflow:auto;
  border:2px solid;border-color:var(--msh) var(--mlit) var(--mlit) var(--msh)}

/* ── xterm (home) ── */
.content.xterm{background:var(--term-bg);color:var(--term-dim);font-family:var(--mono);font-size:13px;
  line-height:1.45;padding:12px 14px 16px;min-height:420px}
.xt-out{margin-bottom:6px}
.neofetch{display:flex;gap:16px;font-family:var(--mono);font-size:12px;line-height:1.25;white-space:pre;overflow-x:auto}
.neofetch .tux{color:#8fa6ff;text-shadow:0 0 2px rgba(130,150,255,.4)}
.neofetch .nf{color:var(--term-dim)}
.neofetch .nf-r{color:var(--term-fg)}
.neofetch .nf-l{color:var(--term-amber);font-weight:700}
.neofetch .nf b{color:#fff}
.neofetch .nf-i{color:#9fe8b0}
.pline{color:var(--term-fg);margin:8px 0 2px}
.prompt{color:var(--term-fg);font-weight:700}
.pout{color:var(--term-dim);margin:0 0 4px;max-width:70ch}
.dim{color:#7a7a7a}
.cmds{display:flex;flex-direction:column;gap:2px;margin:4px 0 6px}
.cmd{display:flex;gap:8px;align-items:baseline;text-decoration:none;padding:2px 6px;color:var(--term-dim)}
.cmd:hover{background:#17311d;outline:1px dotted #2b6b3a}
.cmd .ci{color:var(--term-fg)}
.cmd .cc{color:#9fe8b0;font-weight:700;min-width:15ch}
.cmd .cd{color:#7f8c82}
.cmd:hover .cc{color:#c9ffd6;text-decoration:underline}
.cursor{display:inline-block;width:9px;height:15px;background:var(--term-fg);vertical-align:-2px;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.content.xterm .foot{margin-top:18px;border-top:1px solid #2a2a2a;padding-top:10px;color:#8a8a8a;font-size:11px;line-height:1.6}
.content.xterm .foot b{color:#cfcfcf}
.content.xterm a{color:var(--term-fg)}

/* ── viewer (secciones): ventana Motif con "papel" claro ── */
.content.viewer{background:var(--paper);padding:16px 18px 20px;min-height:420px;color:var(--mink)}
.viewer h1{font-family:var(--sans);font-size:18px;color:#000;margin-bottom:4px}
.viewer .lead{color:#333;max-width:62ch;margin:6px 0 12px}
.viewer h2.h{font-family:var(--sans);font-size:13px;color:#000;font-weight:700;margin:18px 0 10px;padding:4px 8px;
  background:linear-gradient(180deg,#bdbdbd,#9d9d9d);
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.num{background:var(--mface);text-align:center;padding:10px 6px;
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.num b{display:block;font-family:var(--mono);font-size:19px;color:#000}
.num span{font-size:11px;color:#333;display:block;margin-top:3px;line-height:1.3}

.case{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #c7c3b6}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;background:#000;
  border:2px solid;border-color:var(--msh) var(--mlit) var(--mlit) var(--msh)}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cbody{min-width:0}
.cname{font-weight:700;font-size:14px;color:#000}
.cmeta{color:#5a5a5a;font-size:11px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 6px;font-family:var(--mono)}
.cstack{color:#1a6a1a;font-size:12px;margin-top:5px;font-family:var(--mono)}

.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.fact{background:var(--mface);padding:7px 11px;border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.fact .k{font-size:10px;text-transform:uppercase;color:#5a5a5a;letter-spacing:.05em;font-family:var(--mono)}
.fact .v{font-weight:700;color:#000}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 18px}
ul.list li::before{content:"\\25AA";position:absolute;left:2px;top:4px;color:#2d4f8a}
.list .r{font-weight:700;color:#000}.list .t{color:#555}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.panel{background:var(--mface);padding:11px;border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.panel h4{color:#000;margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#000}
.gk{color:#000;margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.key{background:var(--mface);padding:1px 8px;font-size:12px;font-family:var(--mono);
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hob .hh{background:var(--mface);padding:10px;border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.hob .hk{font-weight:700;color:#000;margin-bottom:3px}.hob .hv{color:#444;font-size:12px}

.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#000;font-size:13px;font-family:var(--sans);padding:5px 18px;background:var(--mface);cursor:pointer;
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.btn:active{border-color:var(--mdk) var(--mlit) var(--mlit) var(--mdk);box-shadow:inset 1px 1px 0 var(--msh)}
.loc{color:#5a5a5a;margin-top:8px;font-family:var(--mono)}
.viewer a{color:#00338f}
.viewer .foot{margin-top:20px;border-top:1px solid #c7c3b6;padding-top:12px;color:#5a5a5a;font-size:11px;line-height:1.6}
.viewer .foot b{color:#222}

/* esquina de redimensionado Motif (decorativa) */
.rz{position:absolute;width:14px;height:14px}
.rz-br{right:0;bottom:0;border-right:3px solid var(--mdk);border-bottom:3px solid var(--mdk);box-shadow:inset 2px 2px 0 var(--mlit)}

/* ── root menu de FVWM ── */
.rootmenu,.winmenu{position:absolute;z-index:200;min-width:210px;display:none;background:var(--mface);padding:2px;
  border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);
  box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh),4px 4px 0 rgba(0,0,0,.4)}
.rootmenu.on,.winmenu.on{display:block}
.rm-title{background:linear-gradient(180deg,#9a9a9a,#808080);color:#fff;font-weight:700;font-size:12px;font-family:var(--sans);
  padding:4px 10px;margin-bottom:2px;border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit)}
.rm-item,.wm-item{display:flex;align-items:center;gap:10px;width:100%;text-align:left;text-decoration:none;cursor:default;
  font-family:var(--sans);font-size:13px;color:var(--mink);background:none;border:1px solid transparent;padding:5px 12px 5px 8px;white-space:nowrap}
.rm-item:hover,.wm-item:hover{background:var(--sel);color:#fff;border-color:transparent}
.rm-item.on{font-weight:700}
.rm-item.on::after{content:"\\00A0\\25C0";font-size:9px;opacity:.7}
.rm-ic{width:18px;text-align:center;font-size:14px;flex:none}
.rm-exit{color:#7a1a1a}.rm-exit:hover{background:#7a1a1a;color:#fff}
.rm-sep,.wm-sep{height:2px;margin:3px 4px;border-top:1px solid var(--msh);border-bottom:1px solid #fff}
.winmenu{left:5px;top:34px}

/* ── barra inferior (FvwmButtons + xclock) ── */
.panelbar{position:fixed;left:0;right:0;bottom:0;height:30px;z-index:60;display:flex;align-items:center;gap:5px;padding:2px 4px;
  background:var(--mface);border-top:2px solid var(--mlit);box-shadow:inset 0 2px 0 #fff,inset 0 -1px 0 var(--msh)}
.menubtn{display:flex;align-items:center;gap:6px;cursor:pointer;color:#000;font-weight:700;font-size:13px;font-family:var(--sans);height:24px;padding:0 10px;
  background:var(--mface);border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 var(--msh)}
.menubtn.on{border-color:var(--mdk) var(--mlit) var(--mlit) var(--mdk);box-shadow:inset 1px 1px 0 var(--msh)}
.menubtn i{font-style:normal}
.fvwm-ic{flex:none;image-rendering:pixelated}
.tasks{flex:1;display:flex;align-items:center;padding:0 4px}
.taskwin{display:flex;align-items:center;height:24px;padding:0 12px;max-width:280px;cursor:pointer;
  overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#000;font-size:12px;font-family:var(--mono);background:var(--mface);
  border:2px solid;border-color:var(--mdk) var(--mlit) var(--mlit) var(--mdk);box-shadow:inset 1px 1px 0 var(--msh)}
.xclock{display:flex;align-items:center;height:24px;padding:0 12px;
  border:2px solid;border-color:var(--msh) var(--mlit) var(--mlit) var(--msh);background:#1b2b1b}
.xc-time{font-family:var(--mono);font-size:13px;font-weight:700;color:#7dff8f;letter-spacing:.04em}

.toast{position:fixed;bottom:40px;left:50%;transform:translateX(-50%) translateY(10px);z-index:120;background:#1b2b1b;color:#7dff8f;
  font-family:var(--mono);font-size:12px;padding:6px 14px;border:2px solid;border-color:var(--mlit) var(--mdk) var(--mdk) var(--mlit);
  opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (max-width:760px){
  .root{padding:8px}
  .neofetch{flex-direction:column;gap:4px}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cards,.cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .cmd .cc{min-width:0}
  .rootmenu,.winmenu{min-width:72vw;max-width:92vw}
  .taskwin{max-width:40vw}
}
@media (prefers-reduced-motion:reduce){
  *{transition:none!important}
  .cursor{animation:none}
}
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
  var root=document.getElementById('root');
  var rm=document.getElementById('rootmenu');
  var wm=document.getElementById('winmenu');
  var mb=document.getElementById('menubtn');

  function toast(msg){ var t=document.getElementById('toast'); if(!t) return;
    t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1700); }

  function closeMenus(){ if(rm){rm.classList.remove('on');rm.setAttribute('aria-hidden','true');} if(wm){wm.classList.remove('on');wm.setAttribute('aria-hidden','true');} if(mb)mb.classList.remove('on'); }

  // Root menu de FVWM: aparece donde se pulsa el escritorio, o con el botón Menú.
  function openRoot(x,y){
    if(!rm) return;
    closeMenus();
    rm.classList.add('on'); rm.setAttribute('aria-hidden','false');
    var rr=root.getBoundingClientRect(), mw=rm.offsetWidth, mh=rm.offsetHeight;
    var lx=x-rr.left, ly=y-rr.top;
    lx=Math.max(4,Math.min(lx,rr.width-mw-4));
    ly=Math.max(4,Math.min(ly,rr.height-mh-4));
    rm.style.left=lx+'px'; rm.style.top=ly+'px';
  }
  if(root){
    root.addEventListener('pointerdown', function(e){
      if(e.target===root){ e.preventDefault(); openRoot(e.clientX,e.clientY); }
    });
    // Clic derecho sobre el escritorio también abre el root menu (como en FVWM).
    root.addEventListener('contextmenu', function(e){
      if(e.target===root || e.target===win){ e.preventDefault(); openRoot(e.clientX,e.clientY); }
    });
  }
  if(mb){
    mb.addEventListener('click', function(e){
      e.stopPropagation();
      var open=rm && rm.classList.contains('on');
      closeMenus();
      if(!open){ var r=mb.getBoundingClientRect(), rr=root.getBoundingClientRect();
        rm.classList.add('on'); rm.setAttribute('aria-hidden','false'); mb.classList.add('on');
        rm.style.left=Math.max(4,r.left-rr.left)+'px';
        rm.style.top=(r.top-rr.top-rm.offsetHeight-4)+'px';
      }
    });
  }

  document.addEventListener('click', function(e){ if(!e.target.closest('.rootmenu,.winmenu,#menubtn,#wmenu')) closeMenus(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenus(); });

  // Acciones (copiar dirección).
  [].slice.call(document.querySelectorAll('[data-action]')).forEach(function(b){
    b.addEventListener('click', function(e){
      var a=b.getAttribute('data-action');
      if(a==='copylink'){ e.preventDefault(); closeMenus();
        var link=window.location.href;
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Direcci\\u00F3n copiada'); },function(){ toast(link); }); }
        else toast(link);
      } else if(a==='min'){ e.preventDefault(); closeMenus(); minimize(); }
      else if(a==='max'){ e.preventDefault(); closeMenus(); maximize(); }
      else if(a==='restore'){ e.preventDefault(); closeMenus(); win.classList.remove('max'); win.style.display=''; }
    });
  });

  // Menú de ventana (botón cuadrado a la izquierda de la barra).
  var wmenu=document.getElementById('wmenu');
  if(wmenu){
    wmenu.addEventListener('click', function(e){
      e.stopPropagation();
      var open=wm && wm.classList.contains('on');
      closeMenus();
      if(!open && wm){ wm.classList.add('on'); wm.setAttribute('aria-hidden','false'); }
    });
  }

  // Botones de ventana.
  function minimize(){ win.style.display = (win.style.display==='none') ? '' : 'none'; }
  function maximize(){ var mx=win.classList.toggle('max'); if(mx){ win.style.left='';win.style.top='';win.style.width='';win.style.position='';win.style.margin=''; } }
  var mi=document.getElementById('wb-min'), mx=document.getElementById('wb-max'), tw=document.getElementById('taskwin');
  if(mi) mi.addEventListener('click', minimize);
  if(mx) mx.addEventListener('click', maximize);
  if(tw) tw.addEventListener('click', minimize);

  // Ventana ARRASTRABLE por la barra de título.
  var tb=document.getElementById('titlebar');
  if(tb && win){
    var drag=false,sx=0,sy=0,ox=0,oy=0;
    tb.addEventListener('pointerdown', function(e){
      if(e.target.closest('.wb')||e.target.closest('#wmenu')) return;
      drag=true; sx=e.clientX; sy=e.clientY;
      var r=win.getBoundingClientRect(); ox=r.left; oy=r.top;
      win.classList.remove('max');
      win.style.position='fixed'; win.style.margin='0'; win.style.left=ox+'px'; win.style.top=oy+'px';
      win.style.width=Math.min(r.width,window.innerWidth-20)+'px';
      try{tb.setPointerCapture(e.pointerId);}catch(_){}
    });
    tb.addEventListener('pointermove', function(e){
      if(!drag) return;
      var nx=ox+(e.clientX-sx), ny=oy+(e.clientY-sy);
      nx=Math.max(-40,Math.min(nx,window.innerWidth-80));
      ny=Math.max(0,Math.min(ny,window.innerHeight-60));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    });
    function endDrag(e){ if(drag){drag=false; try{tb.releasePointerCapture(e.pointerId);}catch(_){}} }
    tb.addEventListener('pointerup', endDrag);
    tb.addEventListener('pointercancel', endDrag);
  }
})();
</script>`;
