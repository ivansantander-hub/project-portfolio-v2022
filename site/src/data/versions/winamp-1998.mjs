// @ts-check
/**
 * Winamp 2 (8 sep 1998): ventana pequeña de metal azulado, ecualizador y lista que se acoplan, visualizador
 * y pieles. Cada caso y proyecto es una pista chiptune compuesta aquí mismo (semilla = slug) y
 * sintetizada con WebAudio. Todo está dibujado con CSS, SVG y una letra de 5x5: no hay archivos de la
 * skin original. Fuente de fechas: en.wikipedia.org/wiki/Winamp.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
const ul = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('')}</ul>`;

/** Todas las pistas: [semilla, título, género, html del libreto]. */
function tracks(/** @type {Portfolio} */ p) {
  const me = p.profile.name;
  /** @type {[string,string,string,string][]} */
  const t = [['demo', `${me} - Demo`, 'Presentación', `<h2>${esc(me)}</h2><p><b>${esc(p.profile.roleFull)}</b></p><p>${esc(p.profile.lead)}</p><ul>${p.facts.map(f => `<li><b>${esc(f.k)}:</b> ${esc(f.v)}</li>`).join('')}</ul><p>Cada pista de la lista es un caso, un proyecto o una parte de mi historia. Doble clic y suena.</p>`]];
  for (const c of p.cases) t.push([c.slug, `${c.name} - ${c.meta}`, p.copy.casesTitle, `<h2>${esc(c.name)}</h2><p><b>${esc(c.meta)}</b></p>${shotImg(c.media)}<p>${esc(c.description)}</p><p><i>${esc(c.stack.join(' / '))}</i></p>${c.link ? `<p>${ext(c.link.href, c.link.label)}</p>` : ''}`]);
  for (const r of p.projects) t.push([r.slug, `${me} - ${r.short}`, p.copy.projectsTitle, `<h2>${esc(r.short)}</h2><p><b>${esc(r.title)}</b></p><p>${esc(r.note)}</p><p><a href="${projectUrl(r)}">Leer el caso completo</a></p>`]);
  t.push(['trayectoria', `${me} - ${p.copy.experienceTitle} (Extended Mix)`, 'Historia', `<h2>${esc(p.copy.experienceTitle)}</h2>${p.experience.map(j => `<h3>${esc(j.org)} <small>${esc(j.period)}</small></h3><ul>${j.roles.map(r => `<li><b>${esc(r.title)}</b> ${esc(r.desc)}</li>`).join('')}</ul>`).join('')}`]);
  t.push(['como-trabajo', `${me} - ${p.copy.waysTitle}`, 'Método', `<h2>${esc(p.copy.waysTitle)}</h2>${ul(p.waysOfWorking)}<h2>${esc(p.copy.leadershipTitle)}</h2>${ul(p.leadership)}`]);
  t.push(['stack', `${me} - ${p.copy.stackTitle} (Instrumental)`, 'Instrumental', `<h2>${esc(p.copy.stackTitle)}</h2>${p.stackGroups.map(g => `<p><b>${esc(g.label)}</b><br>${esc(g.items.join(', '))}</p>`).join('')}`]);
  t.push(['fuera', `${me} - ${p.copy.hobbiesTitle} (B-Side)`, 'Lado B', `<h2>${esc(p.copy.hobbiesTitle)}</h2>${ul(p.hobbies)}`]);
  t.push(['contacto', `${me} - ${p.copy.contactHeading}`, 'Bonus track', `<h2>${esc(p.copy.contactHeading)}</h2><p>${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')} / ${ext(p.links.github, 'GitHub')}</p><p>${esc(p.profile.location)}</p>`]);
  return t.map(([s, n, g, h]) => ({ s, n, g, h }));
}

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
:root{--fsb:44px}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#008080;font:11px Tahoma,Verdana,Arial,sans-serif;color:#000;overflow-x:hidden}
.wa{--m1:#4a4a68;--m2:#232338;--hi:#8a8aa8;--lo:#0b0b14;--led:#00f000;--lcd:#000;--ln:#c8a951;--tt:#e6e6f0;--b1:#d8dce4;--b2:#9aa2b0;--bt:#20242e;--plb:#000;--plf:#00f000;--plc:#fff;--pls:#0000c6}
.wa.s1{--m1:#c9ccd2;--m2:#8e949f;--hi:#fff;--lo:#50545c;--led:#6fd3ff;--lcd:#0c2338;--ln:#46608a;--tt:#0c2338;--b1:#fff;--b2:#b9c0cc;--bt:#1b2c44;--plb:#0c2338;--plf:#6fd3ff;--pls:#2f6ba0}
.wa.s2{--m1:#7a4a24;--m2:#3c200d;--hi:#c99058;--lo:#1a0c03;--led:#ffb000;--lcd:#1d1000;--ln:#e6c07a;--tt:#ffe9bd;--b1:#e9cf9d;--b2:#a37a43;--bt:#3c200d;--plb:#1d1000;--plf:#ffb000;--plc:#fff3d0;--pls:#6b3f10}
.wa.s3{--m1:#6b2f6e;--m2:#2c0f33;--hi:#c58bc9;--lo:#12041a;--led:#ffb3e6;--lcd:#1b0722;--ln:#7ee0c8;--tt:#fff;--b1:#c9f2e6;--b2:#5fae9b;--bt:#1b2f2a;--plb:#1b0722;--plf:#ffb3e6;--plc:#fff;--pls:#8a3f8f}
.wa.s4{--m1:#ff8ad0;--m2:#9b2fae;--hi:#ffd6f0;--lo:#3d0b4c;--led:#fff;--lcd:#2a0838;--ln:#ffe14d;--tt:#fff;--b1:#fff;--b2:#ffc1e6;--bt:#7a1690;--plb:#2a0838;--plf:#ff9fdc;--plc:#ffe14d;--pls:#7a1690}
.w{position:absolute;touch-action:none}.w[hidden]{display:none}
.z{zoom:var(--z,1.5);position:relative;width:275px;height:116px;background:linear-gradient(135deg,var(--m1),var(--m2));border:1px solid;border-color:var(--hi) var(--lo) var(--lo) var(--hi);border-radius:1px;user-select:none;-webkit-user-select:none}
.z>*{position:absolute}.z:before{content:"";position:absolute;inset:14px 3px 3px;border:1px solid;border-color:var(--lo) var(--hi) var(--hi) var(--lo);opacity:.55;pointer-events:none}
.tb{left:0;right:0;top:0;height:13px;cursor:move;display:flex;align-items:center;gap:5px;padding:0 32px 0 18px}
.tb:before,.tb:after{content:"";flex:1;height:5px;border-top:1px solid var(--ln);border-bottom:1px solid var(--ln)}
.tb svg{height:5px}.tb svg path{fill:var(--tt)}
.z button{padding:0;margin:0;border:1px solid;border-color:#fff #333 #333 #fff;background:linear-gradient(var(--b1),var(--b2));display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:0;color:var(--bt);min-width:0}
.z button:active,.z button.on{border-color:#333 #fff #fff #333}
.z button:not(#logo) svg path{fill:currentColor}.z button svg{height:5px;display:block}
.z .t{width:9px;height:9px;top:2px;border-color:var(--hi) var(--lo) var(--lo) var(--hi);background:var(--m1);color:var(--tt)}.z .t svg{height:5px}
.lcd{background:var(--lcd);border:1px solid;border-color:var(--lo) var(--hi) var(--hi) var(--lo)}
.lb{color:var(--led)}.lb svg{height:5px;display:block}.lb svg path{fill:currentColor}.lb.off{opacity:.3}
.tg:before{content:"";width:3px;height:3px;background:#2a4a2a;margin-right:3px}.tg.on:before{background:#0f0;box-shadow:0 0 2px #0f0}
input[type=range]{-webkit-appearance:none;appearance:none;margin:0;background:none;cursor:pointer;height:11px;display:block}
input[type=range]::-webkit-slider-runnable-track{height:5px;background:var(--tk,var(--lcd));border:1px solid var(--lo);border-radius:2px}
input[type=range]::-moz-range-track{height:4px;background:var(--tk,var(--lcd));border:1px solid var(--lo)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:10px;margin-top:-3.5px;background:linear-gradient(90deg,var(--b2),var(--b1) 45%,var(--bt) 48%,var(--b1) 52%,var(--b2));border:1px solid var(--lo)}
input[type=range]::-moz-range-thumb{width:12px;height:9px;border-radius:0;background:var(--b1);border:1px solid var(--lo)}
#pos::-webkit-slider-runnable-track{height:9px;border-radius:0}#pos::-webkit-slider-thumb{width:28px;height:8px;margin-top:-.5px}
.eq input{writing-mode:vertical-lr;direction:rtl;width:12px;height:62px;top:37px;--tk:linear-gradient(#e23b1c,#e6c81e 45%,#2fb52f)}
.eq input::-webkit-slider-runnable-track{width:5px;height:auto}.eq input::-webkit-slider-thumb{width:10px;height:9px;margin:0 0 0 -3.5px;background:linear-gradient(var(--b2),var(--b1) 45%,var(--bt) 48%,var(--b1) 52%,var(--b2))}
.pl{height:auto!important;padding:15px 8px 24px 9px}.pl .tb{height:13px}
#list{position:static;list-style:none;margin:0;padding:2px 3px;height:168px;overflow:auto;background:var(--plb);color:var(--plf);font:8.500px/12px Arial,sans-serif;border:1px solid var(--lo);touch-action:pan-y;scrollbar-color:var(--b2) var(--m2);scrollbar-width:thin}
#list li{display:flex;gap:6px;cursor:pointer}#list span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#list li.sel{background:var(--pls)}#list li.cur{color:var(--plc)}
.pb{bottom:5px;width:24px;height:14px}
#tot{right:9px;bottom:9px}
.mb{width:275px;height:auto!important;padding:15px 8px 9px 9px}
#page{position:static;height:var(--mh,262px);overflow:auto;background:#fff;color:#111;font:9.500px/1.45 Verdana,Arial,sans-serif;padding:6px 9px;border:1px solid var(--lo);user-select:text;-webkit-user-select:text;touch-action:pan-y}
#page h2{font-size:13px;margin:4px 0}#page h3{font-size:10px;margin:8px 0 2px}#page p{margin:4px 0}#page ul{margin:4px 0;padding-left:14px}#page img{max-width:100%;height:auto;border:1px solid #888}#page .phones{display:flex;gap:4px}#page .phones img{width:31%}
.sk{height:auto!important;padding:16px 8px 8px 9px;width:170px}.sk ul{position:static;list-style:none;margin:0 0 5px;padding:0;background:var(--plb)}.sk ul button{width:100%;background:none;border:0;color:var(--plf);font:9px Arial;justify-content:flex-start;padding:3px 5px}.sk ul button.on{background:var(--pls);color:var(--plc)}
.sk p{position:static;margin:0;font:8px/1.4 Arial;color:var(--tt)}
.ic{position:absolute;right:26px;width:84px;background:none;border:0;color:#fff;font:11px Tahoma,Arial;text-align:center;cursor:pointer;text-decoration:none;padding:4px}.ic svg{width:34px;height:34px;display:block;margin:0 auto 3px}.ic:focus-visible{outline:1px dotted #fff}
.bar{position:fixed;left:0;right:0;bottom:0;height:30px;background:#c0c0c0;border-top:1px solid #fff;display:flex;gap:4px;align-items:center;padding:2px 4px;z-index:900}
.bar button,.bar a{font:11px Tahoma,Arial;color:#000;text-decoration:none;background:#c0c0c0;border:1px solid;border-color:#fff #404040 #404040 #fff;box-shadow:inset -1px -1px #808080;height:24px;padding:0 9px;display:flex;align-items:center;cursor:pointer;white-space:nowrap}
.bar button.on{border-color:#404040 #fff #fff #404040;box-shadow:none;background:#dcdcdc;font-weight:700}.bar i{flex:1}
#ab{position:absolute;z-index:800;left:50%;top:90px;width:340px;max-width:94vw;transform:translateX(-50%);background:#c0c0c0;border:2px outset #fff;padding:3px}#ab h2{margin:0;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font:700 11px Tahoma,Arial;padding:4px 6px}#ab div{padding:10px;line-height:1.5}#ab button{padding:4px 18px}
#bicho{position:fixed;bottom:30px;left:-420px;width:170px;z-index:850;pointer-events:none}#bicho.go{animation:paseo 9s linear}#bicho.go .pa{animation:pata .35s infinite alternate}#bicho .pa{transform-origin:50% 0;transform-box:fill-box}
#bicho b{position:absolute;left:96px;top:-34px;background:#ffffe1;border:1px solid #000;padding:4px 7px;font:11px Tahoma,Arial;white-space:nowrap}
@keyframes paseo{to{left:100vw}}@keyframes pata{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (max-width:760px){.wa{--z:1.3}.ic{display:none}body{padding-bottom:44px}.bar a.o{display:none}.bar button,.bar a{padding:0 6px}#bicho b{left:0}}
@media (prefers-reduced-motion:reduce){#bicho.go{animation:none;left:20px}#bicho.go .pa{animation:none}}
</style>`;

const b = (/** @type {string} */ id, /** @type {string} */ label, /** @type {string} */ px, /** @type {[number,number,number,number]} */ [x, y, w, h], cls = '') =>
  `<button type="button" id="${id}" aria-label="${label}" title="${label}" class="${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${px[0] === '<' ? px : `<i data-px="${px}"></i>`}</button>`;
const g = (/** @type {string} */ d, w = 10) => `<svg viewBox="0 0 ${w} 8" style="height:8px"><path d="${d}"/></svg>`;
const win = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ cls, /** @type {string} */ body, close = true) =>
  `<section class="w" id="${id}" aria-label="${title}"><div class="z ${cls}"><div class="tb"><i data-px="${title}"></i></div>${close ? `<button type="button" class="t" data-hide="${id}" aria-label="Cerrar ${title}" style="right:3px"><i data-px="x"></i></button>` : ''}${body}</div></section>`;

const HZ = ['60', '170', '310', '600', '1K', '3K', '6K', '12K', '14K', '16K'];
const SKINS = ['Base', 'Páramo', 'Cafetera', 'Mora', 'Chicle'];
const bolt = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M20 1L5 18h9l-4 13L27 13h-10z" fill="#ff9d1a" stroke="#7a3a00" stroke-width="1.500" stroke-linejoin="round"/><path d="M18 6l-8 10h6" fill="none" stroke="#ffe38a" stroke-width="1.500"/></svg>';

function render(/** @type {Portfolio} */ p) {
  const T = tracks(p);
  return `${STYLE}
<main class="wa" id="wa">
<h1 class="vh">${esc(p.profile.name)}, en Winamp</h1>
${win('main', 'WINAMP', '', `
${b('opt', 'Menú: elegir skin', '-', [6, 2, 9, 9], 't')}${b('min', 'Minimizar', '_', [244, 2, 9, 9], 't')}${b('shade', 'Modo persiana', '=', [254, 2, 9, 9], 't')}${b('close', 'Cerrar el reproductor', 'x', [264, 2, 9, 9], 't')}
<div class="lcd" style="left:173px;top:21px;width:93px;height:44px"></div>
<div class="lb" style="left:258px;top:25px;display:grid;gap:2px"><button type="button" id="cO" aria-label="O: opciones, abre los skins" style="all:unset;cursor:pointer"><i data-px="O"></i></button><button type="button" id="cI" aria-label="I: información de la pista" style="all:unset;cursor:pointer"><i data-px="I"></i></button><button type="button" id="cD" aria-label="D: tamaño doble" style="all:unset;cursor:pointer"><i data-px="D"></i></button><button type="button" id="cV" aria-label="V: cambiar visualizador" style="all:unset;cursor:pointer"><i data-px="V"></i></button></div>
<button type="button" id="time" aria-label="Tiempo: transcurrido o restante" style="all:unset;position:absolute;left:178px;top:24px;cursor:pointer"><canvas id="led" width="150" height="30" style="width:75px;height:15px;display:block"></canvas></button>
<button type="button" id="vis" aria-label="Visualizador: espectro, osciloscopio o apagado" style="all:unset;position:absolute;left:178px;top:43px;cursor:pointer"><canvas id="cv" width="76" height="18" style="width:76px;height:18px;display:block;image-rendering:pixelated"></canvas></button>
<div class="lcd" style="left:9px;top:22px;width:158px;height:13px"></div><canvas id="mq" width="153" height="7" style="left:12px;top:26px;width:153px;height:7px;image-rendering:pixelated"></canvas>
<div class="lcd" style="left:9px;top:40px;width:20px;height:11px"></div><span class="lb" style="left:11px;top:43px"><i data-px="128"></i></span><span class="lb" style="left:32px;top:43px;color:var(--tt)"><i data-px="KBPS"></i></span>
<div class="lcd" style="left:55px;top:40px;width:15px;height:11px"></div><span class="lb" style="left:57px;top:43px"><i data-px="44"></i></span><span class="lb" style="left:73px;top:43px;color:var(--tt)"><i data-px="KHZ"></i></span>
<span class="lb off" id="mono" style="left:109px;top:43px"><i data-px="MONO"></i></span><span class="lb off" id="ste" style="left:135px;top:43px"><i data-px="STEREO"></i></span>
<input type="range" id="vol" aria-label="Volumen" min="0" max="100" value="70" style="left:8px;top:57px;width:67px;--tk:linear-gradient(90deg,#2fb52f,#e6c81e 60%,#e23b1c)">
<input type="range" id="bal" aria-label="Balance" min="-100" max="100" value="0" style="left:78px;top:57px;width:38px;--tk:#2fb52f">
${b('tEq', 'Mostrar u ocultar el ecualizador', 'EQ', [120, 57, 23, 12], 'tg on')}${b('tPl', 'Mostrar u ocultar la lista', 'PL', [144, 57, 23, 12], 'tg on')}
<input type="range" id="pos" aria-label="Posición en la pista" min="0" max="1000" value="0" style="left:16px;top:72px;width:248px">
${b('prev', 'Anterior (Z)', g('M1 0h2v8H1zM9 0v8L3 4z'), [16, 88, 23, 18])}${b('play', 'Reproducir (X)', g('M2 0l7 4-7 4z'), [39, 88, 23, 18])}${b('pause', 'Pausa (C)', g('M1 0h3v8H1zM6 0h3v8H6z'), [62, 88, 23, 18])}${b('stop', 'Parar (V)', g('M1 0h8v8H1z'), [85, 88, 23, 18])}${b('next', 'Siguiente (B)', g('M1 0l6 4-6 4zM7 0h2v8H7z'), [108, 88, 22, 18])}
${b('eject', 'Abrir: una pista al azar', g('M5 0l4 5H1zM1 6h8v2H1z'), [136, 89, 22, 16])}
${b('shuf', 'Aleatorio', 'SHUFFLE', [164, 89, 47, 15], 'tg')}${b('rep', 'Repetir', 'REP', [212, 89, 29, 15], 'tg on')}
<button type="button" id="logo" aria-label="Acerca de este reproductor" style="all:unset;position:absolute;left:250px;top:89px;width:15px;height:16px;cursor:pointer">${bolt.replace('<svg', '<svg style="width:15px;height:15px"')}</button>`, false)}
${win('eq', 'WINAMP EQUALIZER', 'eq', `
${b('eqOn', 'Activar el ecualizador', 'ON', [14, 18, 26, 12], 'tg on')}${b('eqAuto', 'Ajuste automático por pista', 'AUTO', [40, 18, 32, 12], 'tg')}
<canvas id="gr" class="lcd" width="113" height="19" style="left:86px;top:17px;width:113px;height:19px;padding:0"></canvas>
${b('pre', 'Ajustes predefinidos', 'PRESETS', [217, 18, 44, 12])}
<input type="range" data-eq="p" aria-label="Preamplificador" min="-12" max="12" value="0" style="left:21px"><span class="lb" style="left:14px;top:103px;color:var(--tt)"><i data-px="PREAMP"></i></span>
<span class="lb" style="left:45px;top:38px;color:var(--tt)"><i data-px="+12DB"></i></span><span class="lb" style="left:45px;top:65px;color:var(--tt)"><i data-px="+0DB"></i></span><span class="lb" style="left:45px;top:93px;color:var(--tt)"><i data-px="-12DB"></i></span>
${HZ.map((h, i) => `<input type="range" data-eq="${i}" aria-label="${h} Hz" min="-12" max="12" value="0" style="left:${78 + 18 * i}px"><span class="lb" style="left:${78 + 18 * i}px;top:103px;color:var(--tt)"><i data-px="${h}"></i></span>`).join('')}`)}
${win('pl', 'WINAMP PLAYLIST', 'pl', `<ol id="list" aria-label="Lista de reproducción"></ol>
${[['add', 'ADD', 'Añadir otra vez las pistas quitadas'], ['rem', 'REM', 'Quitar la pista seleccionada'], ['sel', 'SEL', 'Seleccionar todo o nada'], ['misc', 'MISC', 'Ordenar: por título, al revés, al azar u original']].map(([i, t, l], n) => `<button type="button" class="pb" id="${i}" aria-label="${l}" title="${l}" style="left:${10 + n * 27}px"><i data-px="${t}"></i></button>`).join('')}
<span class="lb" id="tot"></span>`)}
${win('mb', 'MINIBROWSER', 'mb', '<div id="page" tabindex="0" aria-live="polite"></div>')}
${win('sk', 'SKINS', 'sk', `<ul>${SKINS.map((s, i) => `<li><button type="button" data-skin="${i}"${i ? '' : ' class="on"'}>${s}</button></li>`).join('')}</ul><p>Las cinco están pintadas aquí. La tuya se queda guardada para la próxima.</p>`)}
<button type="button" class="ic" id="icW" style="top:20px">${bolt}Winamp</button>
<button type="button" class="ic" id="icM" style="top:96px"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 3h14l6 6v20H6z" fill="#fff" stroke="#000"/><path d="M13 12v10M13 12l8-2v10" fill="none" stroke="#000080" stroke-width="2"/><circle cx="11" cy="22" r="3" fill="#000080"/><circle cx="19" cy="20" r="3" fill="#000080"/></svg>DEMO.MP3</button>
<a class="ic" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" style="top:172px"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8h9l3 3h14v16H3z" fill="#ffe97f" stroke="#000"/></svg>GitHub</a>
<div id="ab" role="dialog" aria-labelledby="abt" hidden><h2 id="abt">Acerca de Winamp</h2><div><p>En 1998 la música vivía en ventanitas que se pegaban unas a otras y cambiaban de piel. <a href="https://en.wikipedia.org/wiki/Winamp" target="_blank" rel="noopener noreferrer">Winamp 2.0</a> salió el 8 de septiembre de ese año, con una llama por mascota y una frase que todos nos sabíamos.</p><p>La música es original: tres voces de consola y un ruido, compuestas a partir del nombre de cada proyecto. Prueba también las teclas Z X C V B.</p><p>Recreación de época, sin relación con la marca. <a href="/versions/">Todas las versiones</a>, <a href="/">ivansantander.com</a>.</p><button type="button" id="abx">Azotarle la cola a la llama</button></div></div>
<div id="bicho" aria-hidden="true"><b>Winamp: it really whips the llama's ass!</b><svg viewBox="0 0 170 130"><g fill="#cfae7e"><path class="pa" d="M42 84h10v42H40z"/><path class="pa" d="M92 84h10v42H90z"/></g><path d="M22 66c4-14 20-18 40-17 20 0 34 2 44-4 6-10 6-26 8-36l-3-9 7 6 4-7 3 9c12 0 20 6 24 12 0 6-6 8-14 8-4 10-4 26-8 40-4 16-14 22-30 23-26 2-54 3-66-5-8-5-10-12-9-20z" fill="#f1e2c4" stroke="#a5855a" stroke-width="2"/><path d="M22 66c-8 0-12 8-8 16" fill="none" stroke="#f1e2c4" stroke-width="9" stroke-linecap="round"/><path d="M36 62c6 6 12 0 18 5s12-3 18 3 12-3 18 2" fill="none" stroke="#d8bf92" stroke-width="3"/><g fill="#e4cfa6"><path class="pa" d="M54 86h10v42H52z"/><path class="pa" d="M104 82h10v44H102z"/></g><circle cx="131" cy="17" r="2.500" fill="#1b0f05"/><path d="M143 23c3 0 5-1 6-3" stroke="#6b4a24" stroke-width="2" fill="none"/></svg></div>
<p class="vh" id="say" aria-live="polite"></p>
</main>
<nav class="bar" aria-label="Barra de tareas"><button type="button" id="task" class="on">Winamp</button><button type="button" id="tMb">Minibrowser</button><i></i><a class="o" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="/versions/">Versiones</a><a href="/">Inicio</a></nav>
<script>(function(){
var ALL=${JSON.stringify(T).replace(/</g, '\\u003c')},HZ=[60,170,310,600,1000,3000,6000,12000,14000,16000];
function VW(){return document.documentElement.clientWidth}
var D=document,$=function(i){return D.getElementById(i)},wa=$('wa');
/* Letra de 5x5: cada carácter son cinco filas en base 32. */
var F={A:'ciuii',B:'sisis',C:'eggge',D:'siiis',E:'ugsgu',F:'ugsgg',G:'egmie',H:'iiuii',I:'e444e',J:'222ic',K:'ikoki',L:'ggggu',M:'hrlhh',N:'iqmii',O:'ciiic',P:'sisgg',Q:'ciime',R:'siski',S:'egc2s',T:'v4444',U:'iiiic',V:'hhha4',W:'hhlrh',X:'ha4ah',Y:'ha444',Z:'u248u',0:'ciiic',1:'4c44e',2:'s2cgu',3:'s2c2s',4:'iiu22',5:'ugs2s',6:'egsic',7:'u2444',8:'cicic',9:'cie2s','.':'00008',':':'08080','-':'00e00','(':'48884',')':'42224','/':'22488',"'":'44000',',':'00048','+':'04e40','*':'a4v4a',_:'0000v','%':'h248h','?':'ci404','!':'44404',x:'ha4ah','=':'0v0v0'};
function rows(t,f){t=t.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');for(var i=0;i<t.length;i++){var g=F[t[i]]||F[t[i].toUpperCase()];if(g)for(var r=0;r<5;r++){var v=parseInt(g[r],32);for(var c=0;c<5;c++)if(v&(16>>c))f(i*5+c,r)}}return t.length*5}
function px(t){var d='',n=rows(t,function(x,y){d+='M'+x+' '+y+'h1v1h-1z'});return '<svg viewBox="0 0 '+n+' 5" width="'+n+'" height="5" aria-hidden="true"><path d="'+d+'"/></svg>'}
D.querySelectorAll('[data-px]').forEach(function(e){e.style.lineHeight=0;e.innerHTML=px(e.dataset.px)});
function get(k){try{return localStorage.getItem('winamp-1998-'+k)}catch(e){}}function put(k,v){try{localStorage.setItem('winamp-1998-'+k,v)}catch(e){}}

/* --- Composición: la misma semilla da siempre la misma canción --- */
var SC=[[0,2,4,7,9],[0,3,5,7,10],[0,2,3,7,8],[0,2,4,6,7,9],[0,2,3,5,7,9,10]],PR=[[0,5,3,4],[0,3,4,0],[0,4,5,3],[0,6,5,4],[0,2,3,4],[5,3,0,4]];
function song(s){var h=2166136261,i;for(i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
function R(){h=Math.imul(h^(h>>>15),2246822519);h^=h>>>13;return((h>>>0)%10007)/10007}
R();R();var o={bpm:104+Math.floor(R()*62),root:45+Math.floor(R()*9),sc:SC[Math.floor(R()*SC.length)],pr:PR[Math.floor(R()*PR.length)],w:['square','sawtooth','square'][Math.floor(R()*3)],bars:12+4*Math.floor(R()*3),A:[],B:[],b:[],k:[],eq:[]};
function mel(d){var a=[],n=Math.floor(R()*5);for(var i=0;i<32;i++){n=Math.max(0,Math.min(9,n+Math.floor(R()*5)-2));a.push(R()<(i%4?d:.92)?n:-1)}return a}
o.A=mel(.45);o.B=mel(.68);for(i=0;i<8;i++){o.b.push(R()<(i%2?.6:.97)?(R()<.3?1:0):-1);o.k.push(i%4===0?1:R()<.35?3:i%4===2?2:3)}
for(i=0;i<10;i++)o.eq.push(Math.round(Math.sin(i*.7+R()*6)*6));
o.st=60/o.bpm/4;o.n=o.bars*16;o.len=o.n*o.st;return o}
ALL.forEach(function(t,i){t.i=i;t.o=song(t.s)});
function hz(o,deg,oct){var n=o.sc.length;return 440*Math.pow(2,(o.root+o.sc[((deg%n)+n)%n]+12*(Math.floor(deg/n)+oct)-69)/12)}

/* --- Audio --- */
var AC,pre,filt=[],vol,pan,an,nz,tm,step=0,nextT=0,st='stop',cur=ALL[0],list=ALL.slice(),sel=[0],live=[],start=0;
function audio(){if(AC)return AC.resume();var A=window.AudioContext||window.webkitAudioContext;AC=new A();pre=AC.createGain();var last=pre;HZ.forEach(function(f){var b=AC.createBiquadFilter();b.type='peaking';b.frequency.value=f;b.Q.value=1.1;last.connect(b);last=b;filt.push(b)});
vol=AC.createGain();pan=AC.createStereoPanner?AC.createStereoPanner():AC.createGain();an=AC.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.72;last.connect(vol);last.connect(an);vol.connect(pan);pan.connect(AC.destination);
nz=AC.createBuffer(1,8000,AC.sampleRate);var d=nz.getChannelData(0);for(var i=0;i<8000;i++)d[i]=Math.random()*2-1;mix()}
function mix(){if(!AC)return;vol.gain.value=Math.pow($('vol').value/100,1.6)*.8;if(pan.pan)pan.pan.value=$('bal').value/100;var on=$('eqOn').classList.contains('on');E.forEach(function(e){var v=on?+e.value:0;if(e.dataset.eq==='p')pre.gain.value=Math.pow(10,v/20);else filt[e.dataset.eq].gain.value=v})}
function note(f,t,d,g,w){var o=AC.createOscillator(),a=AC.createGain();o.type=w;o.frequency.value=f;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(pre);o.start(t);o.stop(t+d+.02);live.push(o);if(live.length>60)live.splice(0,30)}
function hit(t,d,g,hp){var s=AC.createBufferSource(),a=AC.createGain(),f=AC.createBiquadFilter();s.buffer=nz;f.type='highpass';f.frequency.value=hp;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(a);a.connect(pre);s.start(t);s.stop(t+d);live.push(s)}
function kick(t){var o=AC.createOscillator(),a=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.1);a.gain.setValueAtTime(.42,t);a.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(a);a.connect(pre);o.start(t);o.stop(t+.18);live.push(o)}
function sched(){var o=cur.o;while(nextT<AC.currentTime+.18){if(step>=o.n){end();return}
var bar=Math.floor(step/16),c=o.pr[bar%4],s=step%16,part=(bar%8<4?o.A:o.B)[(step%32)],e=o.b[s>>1];
if(bar>=2&&part>=0)note(hz(o,part+c,2),nextT,o.st*1.9,.085,o.w);
if(s%2===0&&e>=0)note(hz(o,c,e),nextT,o.st*1.9,.24,'triangle');
note(hz(o,c+[0,2,4,2][s%4],3),nextT,o.st*.8,.026,'square');
if(bar>=1&&s%2===0){var k=o.k[s>>1];if(k===1)kick(nextT);else if(k===2)hit(nextT,.13,.17,1200);else hit(nextT,.035,.06,7000)}
step++;nextT+=o.st}}
function hush(){clearInterval(tm);live.forEach(function(x){try{x.stop()}catch(e){}});live=[]}
function at(){return Math.max(0,Math.min(cur.o.len,st==='play'?step*cur.o.st-Math.max(0,nextT-AC.currentTime):step*cur.o.st))}
function play(){audio();hush();if(st!=='pause'&&step>=cur.o.n)step=0;nextT=AC.currentTime+.06;st='play';tm=setInterval(sched,40);sched();ui()}
function pause(){if(st==='play'){step=Math.floor(at()/cur.o.st);hush();st='pause';ui();say('Pausa')}else if(st==='pause')play();else say('No hay nada sonando')}
function stop(){hush();st='stop';step=0;ui();say('Parado')}
function load(t,go){cur=t;step=0;if($('eqAuto').classList.contains('on'))setEq(t.o.eq);show();if(go)play();else{hush();st='stop';ui()}}
function end(){if(!move(1,$('rep').classList.contains('on')))stop()}
function move(d,wrap){if(!list.length)return false;var i=list.indexOf(cur);if($('shuf').classList.contains('on')&&list.length>1){var j;do{j=Math.floor(Math.random()*list.length)}while(j===i);i=j}else{i+=d;if(i<0||i>=list.length){if(!wrap)return false;i=(i+list.length)%list.length}}sel=[i];load(list[i],st==='play');return true}

/* --- Pantalla --- */
var msg='',mt=0,off=0,rem=false,vm=0,peaks=[],E=[].slice.call(D.querySelectorAll('[data-eq]'));
function say(t){msg=t;mt=Date.now()+1600;$('say').textContent=t}
function mmss(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function css(v){return getComputedStyle(wa).getPropertyValue(v).trim()}
function show(){$('page').innerHTML=cur.h;$('page').scrollTop=0;off=0;paintList()}
function ui(){$('mono').classList.toggle('off',true);$('ste').classList.toggle('off',st!=='play');$('task').textContent=(st==='play'?(list.indexOf(cur)+1)+'. '+cur.n.slice(0,26)+' - ':'')+'Winamp';paintList();$('say').textContent=st==='play'?'Suena '+cur.n:''}
function paintList(){var L=$('list'),y=L.scrollTop;L.textContent='';list.forEach(function(t,i){var l=D.createElement('li'),a=D.createElement('span'),b=D.createElement('time');a.textContent=(i+1)+'. '+t.n;b.textContent=mmss(t.o.len);l.append(a,b);l.className=(sel.indexOf(i)>=0?'sel ':'')+(t===cur?'cur':'');l.title=t.g;
l.addEventListener('click',function(){if(sel.length===1&&sel[0]===i&&Date.now()-start<450)load(t,true);else{sel=[i];paintList()}start=Date.now()});L.appendChild(l)});L.scrollTop=y;
$('tot').innerHTML=px(mmss(sel.reduce(function(n,i){return n+(list[i]?list[i].o.len:0)},0))+'/'+mmss(list.reduce(function(n,t){return n+t.o.len},0)))}
var SEG=[119,36,93,109,46,107,123,37,127,111];
function led(){var c=$('led').getContext('2d'),col=css('--led');c.clearRect(0,0,150,30);
c.fillStyle=col;c.beginPath();if(st==='play'){c.moveTo(2,8);c.lineTo(10,14);c.lineTo(2,20)}else if(st==='pause'){c.rect(1,8,3,12);c.rect(7,8,3,12)}else c.rect(1,9,9,9);c.fill();
if(st==='stop')return;if(st==='pause'&&Date.now()%1000>600)return;
var s=Math.floor(rem?cur.o.len-at():at()),d=[Math.floor(s/600),Math.floor(s/60)%10,Math.floor(s%60/10),s%10],X=[36,60,92,116];if(rem)c.fillRect(24,13,8,3);
d.forEach(function(n,i){var x=X[i],m=SEG[n];[[x+2,1,12,3],[x,3,3,10],[x+13,3,3,10],[x+2,13,12,3],[x,16,3,10],[x+13,16,3,10],[x+2,25,12,3]].forEach(function(r,k){if(m&(1<<k)){c.globalAlpha=1}else c.globalAlpha=.1;c.fillRect.apply(c,r)})});c.globalAlpha=1}
var fd=new Uint8Array(256);
function vis(){var c=$('cv').getContext('2d'),i;c.clearRect(0,0,76,18);if(vm===2)return;
c.fillStyle='#223';for(i=0;i<76;i+=2)for(var y=1;y<18;y+=2)c.fillRect(i,y,1,1);if(!an)return;
if(vm===1){an.getByteTimeDomainData(fd);c.fillStyle=css('--led');for(i=0;i<76;i++){var v=st==='play'?fd[i*3]:128;c.fillRect(i,Math.max(0,Math.min(17,9+(v-128)/7)),1,1)}return}
an.getByteFrequencyData(fd);for(i=0;i<19;i++){var h=st==='play'?Math.min(17,fd[Math.floor(Math.pow(i/19,1.7)*110)+1]/14):0;peaks[i]=Math.max(h,(peaks[i]||0)-.25);for(y=0;y<h;y++){c.fillStyle='hsl('+Math.max(0,112-y*7)+',90%,'+(42+y)+'%)';c.fillRect(i*4,17-y,3,1)}if(peaks[i]>.5){c.fillStyle='#ccd';c.fillRect(i*4,17-Math.round(peaks[i]),3,1)}}}
function mq(){var c=$('mq').getContext('2d'),t=Date.now()<mt?msg:(list.indexOf(cur)+1)+'. '+cur.n+' ('+mmss(cur.o.len)+')',w=t.length*5,o=0;if(w>153){t+='  ***  ';w=t.length*5;t+=t;o=Date.now()<mt?0:Math.floor(off)}c.clearRect(0,0,153,7);c.fillStyle=css('--led');rows(t,function(x,y){c.fillRect(x-o,y+1,1,1)});if(!calm)off=(off+.35)%w}
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,seek=false;
function graph(){var c=$('gr').getContext('2d');c.clearRect(0,0,113,19);c.fillStyle=css('--led');for(var x=0;x<109;x++){var k=x/109*9,i=Math.floor(k),f=(1-Math.cos((k-i)*Math.PI))/2,v=+E[i+1].value*(1-f)+ +E[Math.min(10,i+2)].value*f;c.fillStyle='hsl('+(90-v*7)+',90%,55%)';c.fillRect(x+2,9-v*.65,1,1.500)}}
function setEq(a){E.forEach(function(e){if(e.dataset.eq!=='p')e.value=a[e.dataset.eq]});graph();mix()}
(function loop(){requestAnimationFrame(loop);led();vis();mq();if(!seek)$('pos').value=st==='stop'?0:at()/cur.o.len*1000})();

/* --- Ventanas: arrastre, imán y grupo acoplado --- */
var W=['main','eq','pl','mb','sk'].map($),zi=10,big=false;
function hide(id,h){$(id).hidden=h;if(id==='eq')$('tEq').classList.toggle('on',!h);if(id==='pl')$('tPl').classList.toggle('on',!h);if(id==='mb')$('tMb').classList.toggle('on',!h);if(!h)$(id).style.zIndex=++zi}
function rc(e){return{x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight}}
function touch(a,b){a=rc(a);b=rc(b);return a.x<=b.x+b.w+2&&b.x<=a.x+a.w+2&&a.y<=b.y+b.h+2&&b.y<=a.y+a.h+2}
function lay(){var m=VW()<=760,z=m?Math.min(1.5,(VW()-8)/275):VW()<1250?1.35:1.5;if(big)z=m?z*.8:z*1.3;wa.style.setProperty('--z',z);
var x=m?4:Math.max(16,(VW()-120-275*z*2)/2),y=m?4:Math.max(12,Math.min(60,(innerHeight-430*z)/2)),cw=275*z,ch=116*z,vis=function(i){return!$(i).hidden};
function at2(i,a,b){$(i).style.left=Math.round(a)+'px';$(i).style.top=Math.round(b)+'px'}
at2('main',x,y);y+=$('main').offsetHeight;if(vis('eq')){at2('eq',x,y);y+=ch}if(vis('pl')){at2('pl',x,y);y+=$('pl').offsetHeight}
if(m){at2('mb',x,y);y+=$('mb').offsetHeight;at2('sk',50,120)}else{at2('mb',x+cw,$('main').offsetTop);wa.style.setProperty('--mh',Math.max(200,(y-$('main').offsetTop)/z-26)+'px');at2('sk',x+cw*.55,$('main').offsetTop+40)}
wa.style.minHeight=y+60+'px';wa.style.position='relative'}
W.forEach(function(w){var h=w.querySelector('.tb'),s;w.addEventListener('pointerdown',function(){w.style.zIndex=++zi});
h.addEventListener('pointerdown',function(e){var g=[w];if(w.id==='main'){for(var ch=true;ch;){ch=false;W.forEach(function(o){if(!o.hidden&&g.indexOf(o)<0&&g.some(function(q){return touch(q,o)})){g.push(o);ch=true}})}}
s={x:e.clientX,y:e.clientY,g:g.map(function(q){return[q,q.offsetLeft,q.offsetTop]})};try{h.setPointerCapture(e.pointerId)}catch(_){}});
h.addEventListener('pointermove',function(e){if(!s)return;var dx=e.clientX-s.x,dy=e.clientY-s.y,me=s.g[0],r=rc(w),nx=me[1]+dx,ny=me[2]+dy,in_=s.g.map(function(q){return q[0]});
W.forEach(function(o){if(o.hidden||in_.indexOf(o)>=0)return;var q=rc(o);[[q.x+q.w,0],[q.x-r.w,0],[q.x,1],[q.x+q.w-r.w,1]].forEach(function(c){if(Math.abs(nx-c[0])<14&&ny<q.y+q.h+14&&q.y<ny+r.h+14)nx=c[0]});[q.y+q.h,q.y-r.h,q.y].forEach(function(c){if(Math.abs(ny-c)<14&&nx<q.x+q.w+14&&q.x<nx+r.w+14)ny=c})});
nx=Math.max(-r.w+60,Math.min(VW()-60,nx));ny=Math.max(0,ny);dx=nx-me[1];dy=ny-me[2];s.g.forEach(function(q){q[0].style.left=q[1]+dx+'px';q[0].style.top=q[2]+dy+'px'})});
h.addEventListener('pointerup',function(){s=null});h.addEventListener('pointercancel',function(){s=null})});
var was=[];function mini(){was=W.filter(function(w){return!w.hidden}).map(function(w){return w.id});was.forEach(function(i){hide(i,true)});$('task').classList.remove('on')}
function back(){if(!was.length)was=['main','eq','pl','mb'];was.forEach(function(i){hide(i,false)});$('task').classList.add('on');lay()}
function on(i,f){$(i).addEventListener('click',f)}
on('min',mini);on('close',function(){stop();mini();was=['main','eq','pl','mb']});on('task',function(){$('main').hidden?back():mini()});on('icW',function(){if($('main').hidden)back();else{$('main').style.zIndex=++zi;say('Ya estoy abierto')}});on('icM',function(){if($('main').hidden)back();load(ALL[0],true)});
D.querySelectorAll('[data-hide]').forEach(function(x){x.addEventListener('click',function(){hide(x.dataset.hide,true)})});
on('tEq',function(){hide('eq',!$('eq').hidden);lay()});on('tPl',function(){hide('pl',!$('pl').hidden);lay()});on('tMb',function(){if(VW()<=760){hide('mb',false);$('mb').scrollIntoView();return}hide('mb',!$('mb').hidden)});on('cI',function(){hide('mb',false);say(cur.g)});
function skins(){hide('sk',!$('sk').hidden)}on('opt',skins);on('cO',skins);
on('shade',function(){var z=$('main').querySelector('.z'),s=z.classList.toggle('sh');z.style.height=s?'14px':'';z.style.overflow=s?'hidden':'';lay()});
on('cD',function(){big=!big;lay();say(big?'Tamaño doble':'Tamaño normal')});
on('time',function(){rem=!rem;say(rem?'Tiempo restante':'Tiempo transcurrido')});
function v(){vm=(vm+1)%3;say(['Analizador de espectro','Osciloscopio','Visualizador apagado'][vm])}on('vis',v);on('cV',v);
on('prev',function(){move(-1,true)});on('next',function(){move(1,true)});on('play',play);on('pause',pause);on('stop',stop);on('eject',function(){load(ALL[Math.floor(Math.random()*ALL.length)],true)});
['shuf','rep','eqOn','eqAuto'].forEach(function(i){on(i,function(){var o=$(i).classList.toggle('on');if(i==='eqAuto'&&o)setEq(cur.o.eq);mix();say({shuf:'Aleatorio',rep:'Repetir',eqOn:'Ecualizador',eqAuto:'Ajuste automático'}[i]+(o?' encendido':' apagado'))})});
var PS=[['Plano',[0,0,0,0,0,0,0,0,0,0]],['Rock',[6,4,-3,-5,-2,3,6,7,7,7]],['Techno',[5,4,0,-3,-3,0,5,6,6,5]],['Parlante de computador',[3,7,3,-2,-1,1,3,6,8,9]],['Buseta',[12,11,8,3,0,-2,-3,2,6,8]],['Teléfono fijo',[-12,-12,-6,3,8,6,-6,-12,-12,-12]]],pi=0;
on('pre',function(){pi=(pi+1)%PS.length;setEq(PS[pi][1]);say('Preset: '+PS[pi][0])});
E.forEach(function(e){e.addEventListener('input',function(){graph();mix();say('EQ: '+(e.dataset.eq==='p'?'preamp':HZ[e.dataset.eq]+'Hz')+' '+(e.value>0?'+':'')+e.value+' dB')})});
$('vol').addEventListener('input',function(){mix();say('Volumen: '+this.value+'%')});$('bal').addEventListener('input',function(){if(Math.abs(this.value)<9)this.value=0;mix();var x=+this.value;say('Balance: '+(x?Math.abs(x)+'% '+(x<0?'izquierda':'derecha'):'centro'))});
$('pos').addEventListener('input',function(){seek=true;say('Ir a: '+mmss(this.value/1000*cur.o.len)+'/'+mmss(cur.o.len))});$('pos').addEventListener('change',function(){seek=false;var p=st;step=Math.floor(this.value/1000*(cur.o.n-1));if(p==='play')play();else if(p==='stop'){audio();st='pause';ui()}});
on('add',function(){var n=ALL.filter(function(t){return list.indexOf(t)<0});list=list.concat(n);sel=[];paintList();say(n.length?n.length+' pistas de vuelta':'Ya están todas')});
on('rem',function(){var n=sel.length;list=list.filter(function(t,i){return sel.indexOf(i)<0});sel=[];paintList();say(n?'Quitadas: '+n:'Primero elige una pista')});
on('sel',function(){sel=sel.length===list.length?[]:list.map(function(t,i){return i});paintList()});
var so=0;on('misc',function(){so=(so+1)%4;if(so===1)list.sort(function(a,b){return a.n.localeCompare(b.n)});if(so===2)list.reverse();if(so===3)list.sort(function(){return Math.random()-.5});if(so===0)list.sort(function(a,b){return a.i-b.i});sel=[];paintList();say('Orden: '+['original','por título','al revés','al azar'][so])});
function skin(n){wa.className='wa s'+n;D.querySelectorAll('[data-skin]').forEach(function(x){x.classList.toggle('on',x.dataset.skin==n)});put('skin',n);graph()}
D.querySelectorAll('[data-skin]').forEach(function(x){x.addEventListener('click',function(){skin(x.dataset.skin);say(x.textContent)})});
on('logo',function(){$('ab').hidden=!$('ab').hidden});
on('abx',function(){$('ab').hidden=true;audio();var b=$('bicho');b.classList.remove('go');void b.offsetWidth;b.classList.add('go');[0,.14,.28,.5,.62].forEach(function(t,i){var o=AC.createOscillator(),a=AC.createGain(),n=AC.currentTime+t;o.type='sine';o.frequency.setValueAtTime(900+i*90,n);o.frequency.exponentialRampToValueAtTime(1900+i*60,n+.09);a.gain.setValueAtTime(.12,n);a.gain.exponentialRampToValueAtTime(.001,n+.12);o.connect(a);a.connect(vol);o.start(n);o.stop(n+.13)})});
$('bicho').addEventListener('animationend',function(e){if(e.target===this)this.classList.remove('go')});
addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey||/INPUT/.test(e.target.tagName)&&e.target.type!=='range')return;var f={z:function(){move(-1,true)},x:play,c:pause,v:stop,b:function(){move(1,true)}}[e.key.toLowerCase()];if(f)f()});
$('sk').hidden=true;$('tMb').classList.add('on');skin(+get('skin')||0);show();ui();lay();var rw=VW();addEventListener('resize',function(){if(rw!==VW()){rw=VW();lay()}});
})();</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'winamp-1998', title: 'Winamp (1998) — Iván Santander', render };
