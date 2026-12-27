// @ts-check
/**
 * «Space Jam 1996» — MULTIPÁGINA. El lenguaje del sitio promocional de 1996:
 * fondo negro con estrellas repetidas, un logo al centro y planetas de caricatura
 * a su alrededor como menú; adentro, una franja de «frames» arriba y texto rojo.
 * Todo está redibujado en SVG: no hay imágenes ni personajes de la película.
 *
 * Fuente: el sitio original, que sigue en línea en spacejam.com/1996.
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/spacejam-1996/';
const url = (/** @type {string} */ path) => (path ? `${BASE}${path}/` : BASE);
const js = (/** @type {unknown} */ o) => JSON.stringify(o).replace(/</g, '\\u003c');
const run = (/** @type {Function} */ f, /** @type {unknown} */ d) => `<script>(${f})(${js(d)})</script>`;

/** Estrellas de un píxel en una baldosa que se repite, con la costura a la vista. */
const STARS = (() => {
  let s = '', a = 7;
  const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 74; i++) s += `<path d="M${Math.floor(r() * 180)} ${Math.floor(r() * 180)}h${r() > 0.88 ? 2 : 1}v1h-1z" fill="${['#fff', '#aab', '#667', '#fc9', '#9cf'][Math.floor(r() * 5)]}"/>`;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" shape-rendering="crispEdges">${s}</svg>`)}")`;
})();

const STYLE = `<style>
body{background:#000 ${STARS};color:#ff4a4a;font:16px/1.35 "Times New Roman",Times,serif;margin:0;overflow-x:hidden;overflow-wrap:break-word}
a{color:#ff8a7a}main{display:block}
.lab{font:900 15px/1 Impact,"Arial Black",Haettenschweiler,sans-serif;letter-spacing:.5px;text-transform:uppercase;paint-order:stroke;stroke:#000;stroke-width:4px}
button{font:700 14px Arial,Helvetica,sans-serif;background:#c00;color:#ff0;border:3px outset #f66;padding:6px 12px;cursor:pointer}button:active{border-style:inset}
.fr{display:flex;height:70px;border-bottom:4px ridge #999;background:#000}.fr a.k{flex:0 0 100px;border-right:4px ridge #999;display:grid;place-items:center}.fr a.k svg{width:60px;height:60px}
.fr p{flex:1;margin:0;display:grid;place-items:center;text-align:center;font:italic 900 20px/1.1 Impact,"Arial Black",sans-serif;color:#ff0;letter-spacing:1px}
.in{max-width:600px;margin:0 auto;padding:18px 14px 70px;text-align:center}.in h1{font:900 38px/1 Impact,"Arial Black",sans-serif;color:#3f3;text-shadow:3px 3px 0 #064,0 0 1px #000;text-transform:uppercase;margin:8px 0 16px;letter-spacing:1px}
.in h2{color:#ff0;margin:22px 0 4px}.in p{margin:8px 0}.in img{border:3px ridge #c33;max-width:100%}b{color:#fc3}
.nav{margin-top:26px;font-size:14px;line-height:1.9}footer{font-size:13px;text-align:center;color:#c66;padding:0 14px 26px}
[hidden]{display:none!important}
@media (max-width:560px){.fr a.k{flex-basis:76px}.fr p{font-size:16px}.in h1{font-size:30px}}
</style>`;

/** Planetas propios: cuerpo, luz dura y un detalle. */
const orb = (/** @type {string} */ c, /** @type {string} */ d, /** @type {string} */ x) => `<circle cx="50" cy="50" r="30" fill="${c}"/><path d="M50 20a30 30 0 0 1 0 60 38 38 0 0 0 0-60z" fill="${d}"/>${x}<ellipse cx="38" cy="36" rx="7" ry="4" fill="#fff" opacity=".7" transform="rotate(-35 38 36)"/>`;
/** @type {{path:string,es:string,c:string,g:string}[]} */
const P = [
  { path: 'contacto', es: 'Cohete mensajero', c: '#3f3', g: '<path d="M6 60 40 36l40 4 16 12-18 12-46 4z" fill="#d22"/><path d="M40 36l12-16 10 18z" fill="#f66"/><path d="M34 66l-8 16 26-15z" fill="#a11"/><ellipse cx="70" cy="48" rx="12" ry="6" fill="#7df"/><path d="M6 60l-6-8 16 2zM8 62l-8 10 18-7z" fill="#fc0"/>' },
  { path: 'central', es: 'Radio Órbita', c: '#f6f', g: orb('#7a3cff', '#4a16b8', '<path d="M20 46h60v8H20z" fill="#fc0"/><path d="M46 8h8v14h-8z" fill="#ccc"/><circle cx="50" cy="7" r="5" fill="#f33"/>') },
  { path: 'casos', es: 'Planeta Casos', c: '#ff0', g: orb('#f08020', '#b04a00', '<path d="M22 40c18 8 38 8 56 0M20 52c18 9 42 9 60 0M25 65c16 7 34 7 50 0" fill="none" stroke="#ffd27a" stroke-width="5"/><path d="M46 20l4-14 4 14z" fill="#fff"/><path d="M50 6h12v7H50z" fill="#28f"/>') },
  { path: 'proyectos', es: 'Asteroides', c: '#fa0', g: '<path d="M22 34l22-14 24 6 14 22-8 26-26 8-24-12-6-20z" fill="#a98763"/><path d="M68 26l14 22-8 26-26 8c24-14 28-34 20-56z" fill="#6d5238"/><circle cx="42" cy="42" r="7" fill="#6d5238"/><circle cx="54" cy="62" r="5" fill="#543c26"/><circle cx="34" cy="60" r="3.500" fill="#543c26"/>' },
  { path: 'alineacion', es: 'Álbum de láminas', c: '#ff0', g: orb('#e22', '#900', '<ellipse cx="50" cy="52" rx="46" ry="11" fill="none" stroke="#3fd" stroke-width="5" transform="rotate(-14 50 52)"/><path d="M24 40a30 30 0 0 1 52-4L50 46z" fill="#e22"/>') },
  { path: 'salto', es: 'Puerto de salida', c: '#6cf', g: orb('#1a9fd8', '#0a5f94', '<path d="M34 78l10-26h12l10 26M38 68h24" fill="none" stroke="#eee" stroke-width="4"/><path d="M50 50V28M40 38l10-12 10 12" fill="none" stroke="#ff0" stroke-width="5"/>') },
  { path: 'junior', es: 'Taller de crayones', c: '#f9c', g: orb('#ff7ab8', '#c03a80', '<circle cx="40" cy="48" r="5" fill="#000"/><circle cx="60" cy="48" r="5" fill="#000"/><path d="M36 60c8 10 20 10 28 0" fill="none" stroke="#000" stroke-width="4"/>') },
  { path: 'detras', es: 'Bajo el capó', c: '#3f3', g: orb('#2fae4a', '#17702a', '<path d="M50 18a32 32 0 0 1 0 64z" fill="#111"/><path d="M56 34l10 6-10 6zM58 54h16v4H58z" fill="#ff0"/>') },
];
const planet = (/** @type {string} */ g) => `<svg viewBox="0 0 100 100" aria-hidden="true">${g}</svg>`;
const NAV = `<nav class="nav" aria-label="Galaxia">[ <a href="${BASE}">Volver a la galaxia</a> | ${P.map(x => `<a href="${url(x.path)}">${x.es}</a>`).join(' | ')} ]</nav>`;
const FOOT = `<footer>Recreaci&oacute;n del sitio de Space Jam (1996), sin relaci&oacute;n con la pel&iacute;cula ni con Warner Bros. Los planetas se dibujaron de nuevo. El <a href="https://www.spacejam.com/1996/" target="_blank" rel="noopener noreferrer">sitio original</a> sigue en l&iacute;nea.<br><a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer>`;

const frame = (/** @type {number} */ i, /** @type {string} */ ad, /** @type {string} */ b) => `${STYLE}<div class="fr"><a class="k" href="${BASE}" aria-label="Volver a la galaxia">${planet(P[i].g)}</a><p>${ad}</p></div><main class="in"><h1>${P[i].es}</h1>${b}${NAV}</main>${FOOT}`;

const home = (/** @type {Portfolio} */ p) => `${STYLE}<style>
#g{position:relative;width:min(560px,100vw);height:560px;margin:14px auto 0}
#g a.p{position:absolute;left:50%;top:50%;width:104px;margin:-46px 0 0 -52px;text-align:center;text-decoration:none;display:block}
#g a.p svg{width:70px;height:70px;display:block;margin:0 auto -8px}#g a.p:hover svg,#g a.p:focus-visible svg{transform:scale(1.2)}
#g .lab{display:block;-webkit-text-stroke:0;text-shadow:2px 2px 0 #000,-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000}
#lg{position:absolute;left:50%;top:50%;width:272px;margin:-90px 0 0 -136px;padding:0;border:0;background:none}#lg svg{width:100%;display:block}
.ct{text-align:center;margin:6px 10px 14px}.ct small{display:block;margin-top:8px;color:#c66}
@media (max-width:560px){#g{height:520px}#lg{width:176px;margin:-58px 0 0 -88px}#g a.p{width:84px;margin-left:-42px}#g a.p svg{width:58px;height:58px}#g .lab{font-size:12px}}
</style><main><div id="g"><h1 style="margin:0"><button id="lg" aria-label="Space Jam: tócame"><svg viewBox="0 0 272 180" aria-hidden="true"><defs><linearGradient id="fu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff0"/><stop offset=".55" stop-color="#f80"/><stop offset="1" stop-color="#d00"/></linearGradient></defs>
<ellipse cx="136" cy="92" rx="128" ry="42" fill="none" stroke="#28f" stroke-width="9" transform="rotate(-9 136 92)"/><g font-family="Impact,Arial Black,sans-serif" text-anchor="middle" stroke="#fff" stroke-width="7" paint-order="stroke" fill="url(#fu)"><text x="136" y="82" font-size="66" transform="rotate(-6 136 82)">SPACE</text><text x="140" y="146" font-size="74" transform="rotate(-6 140 146)">JAM</text></g><path d="M9 108c14 28 70 30 118 22" fill="none" stroke="#5af" stroke-width="9"/></svg></button></h1>
<nav aria-label="Planetas">${P.map((x, i) => `<a class="p" href="${url(x.path)}" data-i="${i}">${planet(x.g)}<span class="lab" style="color:${x.c}">${x.es}</span></a>`).join('')}</nav></div>
<div class="ct"><button id="st" aria-pressed="false">Detener las &oacute;rbitas</button> <button id="wp">Velocidad warp</button>
<p>${esc(p.profile.name)}. ${esc(p.profile.roleFull)}.<br>${esc(p.profile.lead)}</p><p id="ms" role="status"></p>
<small>Este sitio se ve mejor con Netscape Navigator 3.0, 256 colores y paciencia. <a href="#g" id="nf">&iquest;Tu navegador no soporta frames?</a></small></div></main>${FOOT}
<!-- Si llegaste hasta el código fuente, ya eres de la tripulación. -->
${run(function () {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), A = [].slice.call(document.querySelectorAll('#g a.p')), slow = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let t = -1.9, v = slow ? 0 : 0.00006, hits = 0, last = 0;
  const put = () => { const w = $('g').clientWidth, rx = w / 2 - (w < 480 ? 44 : 56), ry = $('g').clientHeight / 2 - 58; A.forEach((/** @type {any} */ a, i) => { const k = t + i * Math.PI * 2 / A.length, m = i % 2 ? 1 : 0.93; a.style.transform = 'translate(' + Math.round(Math.cos(k) * rx * m) + 'px,' + Math.round(Math.sin(k) * ry * m) + 'px)'; }); };
  const loop = (/** @type {number} */ n) => { t += v * Math.min(60, n - last); last = n; put(); requestAnimationFrame(loop); };
  put(); requestAnimationFrame(loop); addEventListener('resize', put);
  $('g').addEventListener('pointerover', (/** @type {any} */ e) => { if (e.target.closest('a.p') && v && v < 0.001) { $('g').dataset.v = v; v = 0.000001; } });
  $('g').addEventListener('pointerout', () => { if (v === 0.000001) v = 0.00006; });
  const lab = () => { $('st').textContent = v ? 'Detener las órbitas' : 'Echar a andar las órbitas'; $('st').setAttribute('aria-pressed', String(!v)); };
  $('st').onclick = () => { v = v ? 0 : 0.00006; lab(); }; lab();
  $('wp').onclick = () => { v = 0.004; $('ms').textContent = '¡Agárrate!'; setTimeout(() => { v = slow ? 0 : 0.00006; lab(); $('ms').textContent = 'Listo. Los planetas quedaron mareados.'; }, 1800); };
  $('nf').onclick = () => { $('ms').textContent = 'Tranquilo: esta galaxia trae versión sin frames. Es esta misma, pero con más fe.'; };
  $('lg').onclick = () => { hits++; const X = window.AudioContext; if (X) { const x = new X(), o = x.createOscillator(), g = x.createGain(), n = x.currentTime; o.type = 'square'; [0, 4, 7, 12, 7, 12].forEach((s, i) => o.frequency.setValueAtTime(330 * Math.pow(2, (s + hits % 5) / 12), n + i * 0.09)); g.gain.setValueAtTime(0.05, n); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.7); o.connect(g).connect(x.destination); o.start(); o.stop(n + 0.7); } $('ms').textContent = ['', 'Come on and slam!', 'And welcome to the jam!', 'El logo no lleva a ninguna parte. En 1996 el logo era solo el logo.', 'Bueno, ya: ve a un planeta.'][Math.min(hits, 4)]; };
}, null)}`;

const casos = (/** @type {Portfolio} */ p) => frame(2, '&iexcl;5 lunas! &iexcl;1 planeta! &iexcl;0 capturas de mentira!', `<style>#or{position:relative;width:300px;height:300px;margin:0 auto}#or>svg{position:absolute;inset:70px;width:160px;height:160px}#or button{position:absolute;width:92px;padding:4px;margin:-16px 0 0 -46px;font-size:12px}#or button[aria-pressed=true]{background:#ff0;color:#c00}
#cs article{border:4px ridge #c60;background:#100;padding:12px;margin:14px 0}.pic{display:flex;gap:8px;justify-content:center}.pic img{height:230px;object-fit:cover;object-position:top}.pic.one img{width:min(400px,100%)}</style>
<p>${esc(p.copy.casesIntro)} Aluniza en la que quieras.</p><div id="or">${planet(P[2].g)}${p.cases.map((c, i) => { const a = -Math.PI / 2 + i * Math.PI * 2 / p.cases.length; return `<button data-c="${i}" aria-pressed="${!i}" style="left:${Math.round(150 + Math.cos(a) * 104)}px;top:${Math.round(150 + Math.sin(a) * 122)}px">${esc(c.name)}</button>`; }).join('')}</div>
<div id="cs">${p.cases.map((c, i) => `<article${i ? ' hidden' : ''}><h2>${esc(c.name)}</h2><p><b>${esc(c.meta)}</b></p><div class="pic${c.media.images.length > 1 ? '' : ' one'}">${c.media.images.map(m => `<img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy">`).join('')}</div><p>${esc(c.description)}</p><p>Combustible: ${esc(c.stack.join(', '))}</p>${c.link ? `<p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a></p>` : ''}</article>`).join('')}</div>
${run(function () { const B = document.querySelectorAll('#or button'), C = document.querySelectorAll('#cs article'); B.forEach((b, i) => b.addEventListener('click', () => { B.forEach((x, j) => { x.setAttribute('aria-pressed', String(i === j)); /** @type {any} */ (C[j]).hidden = i !== j; }); C[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); })); }, null)}`);

const proyectos = (/** @type {Portfolio} */ p) => frame(3, 'Alerta: cintur&oacute;n de asteroides', `<style>#ca{display:block;width:100%;height:auto;border:4px ridge #999;background:#000;touch-action:manipulation;cursor:crosshair}#ls{list-style:none;padding:0;text-align:left}#ls li{border-bottom:1px dotted #933;padding:7px 2px}#ls li.no a{color:#844}</style>
<p>Cada roca lleva un proyecto adentro. Dispara (clic o toque) para abrirla. Tambi&eacute;n puedes leer la lista, que es m&aacute;s seguro.</p>
<canvas id="ca" width="560" height="340" role="img" aria-label="Campo de asteroides; la lista de abajo tiene los mismos proyectos"></canvas><p id="ms" role="status">Rocas abiertas: 0 de ${p.projects.length}</p><p><button id="au">Piloto autom&aacute;tico: disparar una</button> <button id="re">Volver a llenar el cielo</button></p>
<ul id="ls">${p.projects.map(r => `<li class="no"><a href="${projectUrl(r)}">${esc(r.short)}</a>: ${esc(r.title)}. <small>${esc(r.note)}</small></li>`).join('')}</ul>
${run(function (/** @type {string[]} */ N) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), c = $('ca'), g = c.getContext('2d'), L = document.querySelectorAll('#ls li'), slow = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let R = /** @type {any[]} */ ([]), D = /** @type {any[]} */ ([]), beam = /** @type {any} */ (null), ac = /** @type {any} */ (null);
  const fill = () => { D = []; R = N.map((n, i) => ({ n, i, x: 50 + (i * 97) % 470, y: 40 + (i * 61) % 240, a: i, r: 17 + i % 4 * 4, vx: (i % 2 ? 1 : -1) * (0.25 + i % 5 * 0.1), vy: (i % 3 - 1) * 0.22, k: [0, 1, 2, 3, 4, 5, 6, 7].map(j => 0.78 + ((i * 7 + j * 5) % 5) / 12) })); L.forEach(l => { l.className = 'no'; }); say(); };
  const say = (/** @type {string=} */ x) => { $('ms').textContent = (x || '') + 'Rocas abiertas: ' + (N.length - R.length) + ' de ' + N.length + (R.length ? '' : '. Cielo despejado: ya conoces todo lo que construye por fuera.'); };
  const boom = (/** @type {any} */ r) => { R.splice(R.indexOf(r), 1); D.push({ n: r.n, x: r.x, y: r.y, t: 0 }); beam = { x: r.x, y: r.y, t: 6 }; L[r.i].className = ''; say('¡' + r.n + '! '); const X = window.AudioContext; if (X) { ac = ac || new X(); const o = ac.createOscillator(), q = ac.createGain(), t = ac.currentTime; o.type = 'sawtooth'; o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.25); q.gain.setValueAtTime(0.06, t); q.gain.exponentialRampToValueAtTime(0.0001, t + 0.28); o.connect(q).connect(ac.destination); o.start(); o.stop(t + 0.3); } };
  const draw = () => {
    g.clearRect(0, 0, 560, 340); g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) g.fillRect((i * 137) % 560, (i * 79) % 340, 1, 1);
    R.forEach(r => { r.x = (r.x + r.vx + 600) % 600; r.y = (r.y + r.vy + 340) % 340; r.a += 0.008; g.save(); g.translate(r.x, r.y); g.rotate(r.a); g.beginPath(); r.k.forEach((/** @type {number} */ k, /** @type {number} */ j) => g.lineTo(Math.cos(j * Math.PI / 4) * r.r * k, Math.sin(j * Math.PI / 4) * r.r * k)); g.closePath(); g.fillStyle = ['#a98763', '#8a7a9a', '#7a9a8a'][r.i % 3]; g.fill(); g.strokeStyle = '#fc6'; g.stroke(); g.fillStyle = '#0005'; g.beginPath(); g.arc(r.r * 0.25, 2, r.r * 0.28, 0, 7); g.fill(); g.restore(); });
    g.textAlign = 'center'; g.font = '900 17px Impact,Arial Black,sans-serif'; D.forEach(d => { d.t++; const f = Math.min(1, d.t / 20); g.strokeStyle = '#f80'; if (f < 1) { g.beginPath(); g.arc(d.x, d.y, f * 46, 0, 7); g.stroke(); } g.globalAlpha = Math.max(0, 1 - d.t / 150); g.fillStyle = '#ff0'; g.fillText(d.n, Math.max(60, Math.min(500, d.x)), Math.max(18, d.y - f * 12)); g.globalAlpha = 1; }); D = D.filter(d => d.t < 150);
    if (beam) { g.strokeStyle = '#3f3'; g.lineWidth = 3; g.beginPath(); g.moveTo(280, 340); g.lineTo(beam.x, beam.y); g.stroke(); g.lineWidth = 1; if (--beam.t < 0) beam = null; }
    g.fillStyle = '#d22'; g.beginPath(); g.moveTo(262, 340); g.lineTo(280, 314); g.lineTo(298, 340); g.fill();
  };
  c.addEventListener('pointerdown', (/** @type {any} */ e) => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) * 560 / b.width, y = (e.clientY - b.top) * 340 / b.height, r = R.find(q => Math.hypot(q.x - x, q.y - y) < q.r + 12); beam = { x, y, t: 6 }; if (r) boom(r); else say('Fallaste. En el espacio nadie se burla. '); });
  $('au').onclick = () => { if (R.length) boom(R[0]); else say('No queda nada a qué dispararle. '); }; $('re').onclick = fill; fill();
  const loop = () => { draw(); if (slow) setTimeout(loop, 400); else requestAnimationFrame(loop); }; loop();
}, p.projects.map(r => r.short))}`);

const alineacion = (/** @type {Portfolio} */ p) => frame(4, 'Colecci&oacute;n completa. Sin chicle.', `<style>#cd{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}.cr{width:172px;height:250px;perspective:700px;background:none;border:0;padding:0}.cr>span{position:relative;display:block;width:100%;height:100%;transition:transform .5s;transform-style:preserve-3d}.cr[aria-pressed=true]>span{transform:rotateY(180deg)}
.cr i,.cr u{position:absolute;inset:0;backface-visibility:hidden;border:5px ridge #fc0;padding:8px;font-style:normal;text-decoration:none;display:flex;flex-direction:column;justify-content:center;gap:8px;overflow:auto}.cr i{background:linear-gradient(#22a,#a0a 60%,#f60);color:#fff}.cr i b{font:900 24px/1 Impact,sans-serif;color:#ff0;text-shadow:2px 2px 0 #000}.cr u{background:#fffbe0;color:#200;transform:rotateY(180deg);font:12px/1.3 Arial,sans-serif;text-align:left;justify-content:flex-start}.cr u b{color:#a00}.cr svg{width:70px;height:70px;margin:0 auto}
@media (prefers-reduced-motion:reduce){.cr>span{transition:none}}</style>
<p>Las l&aacute;minas de la temporada, de la m&aacute;s nueva a la m&aacute;s vieja. T&oacute;calas para ver el respaldo.</p><div id="cd">${p.experience.map((j, i) => `<button class="cr" aria-pressed="false"><span><i>${planet(P[(i * 3 + 1) % P.length].g)}<b>${esc(j.org)}</b>${esc(j.period)}<small>N.&ordm; ${i + 1} de ${p.experience.length}</small></i><u>${j.roles.map(r => `<span><b>${esc(r.title)}</b> ${esc(r.desc)}</span>`).join('')}</u></span></button>`).join('')}</div>
<p><button id="tr">Cambiar repetidas</button></p><p id="ms" role="status"></p><h2>${esc(p.copy.stackTitle)}: la tripulaci&oacute;n</h2>${p.stackGroups.map(g => `<p><b>${esc(g.label)}</b><br>${esc(g.items.join(' * '))}</p>`).join('')}
<h2>Tablero de vuelo</h2><p>${p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>')}</p>
${run(function () { const C = document.querySelectorAll('.cr'), box = /** @type {any} */ (document.getElementById('cd')); C.forEach(c => c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')))); /** @type {any} */ (document.getElementById('tr')).onclick = () => { box.append(box.firstElementChild); /** @type {any} */ (document.getElementById('ms')).textContent = 'Nadie tiene repetidas de estas, así que solo barajamos.'; }; }, null)}`);

const detras = (/** @type {Portfolio} */ p) => frame(7, 'Secretos de producci&oacute;n', `<style>.sc{border:3px solid #ddd;background:repeating-linear-gradient(135deg,#eee 0 18px,#111 18px 36px) top/100% 22px no-repeat #111;padding:32px 14px 14px;margin:14px 0;color:#eee;text-align:left}.sc h2{margin:0 0 6px}</style>
<p>C&oacute;mo se filma esto: ${p.waysOfWorking.length} escenas de m&eacute;todo y ${p.leadership.length} de equipo.</p><div class="sc" aria-live="polite"><h2 id="h">Escena</h2><p id="d"></p><p><small id="n"></small></p></div>
<p><button id="pv">&lt;&lt; Rebobinar</button> <button id="nx">&iexcl;Acci&oacute;n! &gt;&gt;</button></p>
${run(function (/** @type {any[]} */ S) { const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)); let i = 0; const go = (/** @type {number} */ k) => { i = (i + k + S.length) % S.length; $('h').textContent = S[i].title; $('d').textContent = S[i].desc; $('n').textContent = 'Escena ' + (i + 1) + ' de ' + S.length + ' · ' + S[i].g + ' · toma ' + (1 + Math.floor(Math.random() * 9)); }; $('pv').onclick = () => go(-1); $('nx').onclick = () => go(1); go(0); }, [...p.waysOfWorking.map(w => ({ ...w, g: p.copy.waysTitle })), ...p.leadership.map(w => ({ ...w, g: p.copy.leadershipTitle }))])}
<noscript>${[...p.waysOfWorking, ...p.leadership].map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('')}</noscript>`);

const junior = (/** @type {Portfolio} */ p) => frame(6, 'Para la tripulaci&oacute;n menor de 99 a&ntilde;os', `<style>#pt{width:min(420px,100%);background:#fff;border:6px ridge #f9c;display:block;margin:0 auto}#pt [data-z]{cursor:pointer;stroke:#000;stroke-width:3;stroke-linejoin:round}.pal{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0}.pal button{width:38px;height:38px;padding:0}.pal button[aria-pressed=true]{outline:3px solid #fff}</style>
<p>Escoge un crayón y pinta la nave. Luego la imprimes y la pegas en la nevera.</p><div class="pal" role="group" aria-label="Crayones">${[['#e22', 'rojo'], ['#f90', 'naranja'], ['#fe3', 'amarillo'], ['#3b3', 'verde'], ['#3bf', 'celeste'], ['#53d', 'morado'], ['#f7b', 'rosado'], ['#864', 'café'], ['#fff', 'borrador']].map(([c, n], i) => `<button data-k="${c}" aria-label="${n}" aria-pressed="${!i}" style="background:${c}"></button>`).join('')}</div>
<svg id="pt" viewBox="0 0 400 300" role="group" aria-label="Dibujo para colorear">
${[['cielo', '<path d="M0 0h400v300H0z"/>'], ['luna', '<circle cx="330" cy="66" r="42"/>'], ['cráter', '<circle cx="318" cy="56" r="11"/>'], ['fuego', '<path d="M92 176l-70-26 26 34-40 12 44 10-20 34 68-28z"/>'], ['aleta de arriba', '<path d="M118 146l-24-62 82 50z"/>'], ['aleta de abajo', '<path d="M118 216l-24 58 82-46z"/>'], ['casco', '<path d="M86 180c40-64 170-74 266 0-96 74-226 64-266 0z"/>'], ['nariz', '<path d="M292 146c22 8 42 18 60 34-18 16-38 28-60 36 12-24 12-48 0-70z"/>'], ['ventana', '<circle cx="222" cy="176" r="27"/>'], ['ventanilla', '<circle cx="152" cy="180" r="15"/>']].map(([n, s]) => s.replace('/>', ` data-z tabindex="0" role="button" aria-label="${n}" fill="#fff"/>`)).join('')}</svg>
<p><button id="pr">Imprimir</button> <button id="cl">Hoja nueva</button></p><p id="ms" role="status"></p>
<h2>${esc(p.copy.hobbiesTitle)}</h2>${p.hobbies.map(h => `<p><b>${esc(h.title)}.</b> ${esc(h.desc)}</p>`).join('')}
${run(function () {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), Z = [].slice.call(document.querySelectorAll('[data-z]')), K = [].slice.call(document.querySelectorAll('[data-k]')); let k = '#e22', st = /** @type {string[]} */ ([]);
  try { st = JSON.parse(localStorage.getItem('spacejam-1996-dibujo') || '[]'); } catch (e) { /* hoja nueva */ }
  Z.forEach((/** @type {any} */ z, i) => { if (st[i]) z.setAttribute('fill', st[i]); const go = () => { z.setAttribute('fill', k); try { localStorage.setItem('spacejam-1996-dibujo', JSON.stringify(Z.map((/** @type {any} */ q) => q.getAttribute('fill')))); } catch (e) { /* sin guardar */ } const n = Z.filter((/** @type {any} */ q) => q.getAttribute('fill') !== '#fff').length; $('ms').textContent = n === Z.length ? '¡Nave completa! Aprobada para despegar.' : 'Pintaste: ' + z.getAttribute('aria-label') + '. Van ' + n + ' de ' + Z.length + '.'; }; z.onclick = go; z.onkeydown = (/** @type {any} */ e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
  K.forEach((/** @type {any} */ b) => { b.onclick = () => { k = b.dataset.k; K.forEach((/** @type {any} */ x) => x.setAttribute('aria-pressed', String(x === b))); }; });
  $('cl').onclick = () => { Z.forEach((/** @type {any} */ z) => z.setAttribute('fill', '#fff')); try { localStorage.removeItem('spacejam-1996-dibujo'); } catch (e) { /* nada */ } $('ms').textContent = 'Hoja en blanco. El miedo también.'; }; $('pr').onclick = () => print();
}, null)}`);

const central = (/** @type {Portfolio} */ p) => frame(1, 'Descargas. Sonidos. Cosas que titilan.', `<style>#sv{position:fixed;inset:0;width:100%;height:100%;background:#000;z-index:2000;cursor:none}.bx{border:4px ridge #a6f;background:#103;padding:12px;margin:12px 0}.bar{height:16px;border:2px inset #999;background:#222;margin:8px 0}.bar i{display:block;height:100%;width:0;background:#3f3}</style>
<p>${esc(p.copy.aboutLead)}</p><div class="bx"><h2>Salvapantallas</h2><p>Hiperespacio con palabras del portafolio. 312 KB, unos 3 minutos con m&oacute;dem de 14.4.</p><div class="bar" role="progressbar" aria-label="Descarga" aria-valuemin="0" aria-valuemax="100"><i id="b"></i></div><p id="ms" role="status">Listo para bajar.</p><button id="dl">Bajar</button> <button id="ss">Probar sin bajar</button></div>
<div class="bx"><h2>Sonidos .WAV</h2><p>Hechos aqu&iacute; mismo, con osciladores.</p><button data-s="0">Despegue</button> <button data-s="1">Rebote</button> <button data-s="2">Alien&iacute;gena amable</button></div>
<div class="bx"><h2>Datos de la misi&oacute;n</h2>${p.facts.map(f => `<p><b>${esc(f.k)}:</b> ${esc(f.v)}</p>`).join('')}</div><canvas id="sv" hidden></canvas>
${run(function (/** @type {string[]} */ W) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)); let n = 0, tm = /** @type {any} */ (0), on = false, t0 = 0;
  $('dl').onclick = () => { clearInterval(tm); n = 0; tm = setInterval(() => { n += 4; $('b').style.width = Math.min(n, 100) + '%'; $('ms').textContent = n < 99 ? 'Bajando... ' + n + '%. Que nadie levante el teléfono.' : 'Alguien levantó el teléfono en el ' + (97 + Math.round(Math.random() * 2)) + '%. Usa «Probar sin bajar»: es el futuro.'; if (n >= 100) clearInterval(tm); }, 110); };
  const c = $('sv'), stop = () => { if (on && Date.now() - t0 > 500) { on = false; c.hidden = true; } };
  $('ss').onclick = () => { on = true; t0 = Date.now(); c.hidden = false; c.width = innerWidth; c.height = innerHeight; const g = c.getContext('2d'), S = Array.from({ length: 160 }, (_, i) => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(), w: i < 14 ? W[i % W.length] : '' })); const f = () => { if (!on) return; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); S.forEach(s => { s.z -= 0.006; if (s.z <= 0.02) { s.z = 1; s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; } const x = c.width / 2 + s.x / s.z * c.width / 3, y = c.height / 2 + s.y / s.z * c.height / 3, r = (1 - s.z) * 4; g.fillStyle = s.w ? '#fd3' : '#fff'; if (s.w) { g.font = '900 ' + Math.round(8 + (1 - s.z) * 40) + 'px Impact,sans-serif'; g.fillText(s.w, x, y); } else g.fillRect(x, y, r, r); }); requestAnimationFrame(f); }; f(); };
  ['pointermove', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, stop));
  document.querySelectorAll('[data-s]').forEach((b, k) => b.addEventListener('click', () => { const X = window.AudioContext; if (!X) return; const x = new X(), t = x.currentTime, o = x.createOscillator(), g = x.createGain(); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2); if (k === 0) { o.type = 'sawtooth'; o.frequency.setValueAtTime(40, t); o.frequency.exponentialRampToValueAtTime(700, t + 1.1); } else if (k === 1) { [0, 0.3, 0.52, 0.68, 0.8].forEach(d => { o.frequency.setValueAtTime(190, t + d); o.frequency.exponentialRampToValueAtTime(70, t + d + 0.1); }); } else { for (let i = 0; i < 12; i++) o.frequency.setValueAtTime(400 + Math.sin(i * 2.1) * 260, t + i * 0.09); } o.connect(g).connect(x.destination); o.start(); o.stop(t + 1.25); }));
}, [p.profile.name, ...p.stackGroups[0].items, ...p.projects.slice(0, 7).map(r => r.short)])}`);

const salto = (/** @type {Portfolio} */ p) => frame(5, 'Est&aacute;s a punto de salir de esta galaxia', `<p>Desde aqu&iacute; se salta a otros sitios de la red. Abr&oacute;chate.</p>
<h2>Galaxias habitadas</h2><p><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>, donde est&aacute; el c&oacute;digo<br>${p.cases.filter(c => c.link).map(c => c.link && `<a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a>`).join('<br>')}</p>
<h2>Saltos dentro de casa</h2><p><a href="/">El sitio principal</a><br><a href="/trabajo/">Todo el trabajo</a><br><a href="/versions/">El museo de versiones</a></p>
<p><button id="az">Salto a ciegas</button></p><p id="ms" role="status"></p>
${run(function (/** @type {string[][]} */ U) { /** @type {any} */ (document.getElementById('az')).onclick = () => { const u = U[Math.floor(Math.random() * U.length)]; /** @type {any} */ (document.getElementById('ms')).textContent = 'Coordenadas: ' + u[0] + '. 3, 2, 1...'; setTimeout(() => { location.href = u[1]; }, 1300); }; }, p.projects.map(r => [r.short, projectUrl(r)]))}`);

const contacto = (/** @type {Portfolio} */ p) => frame(0, 'Transmisi&oacute;n entrante', `<p>${esc(p.copy.contactHeading)} ${esc(p.copy.contactBody)}</p><p>Puerto base: ${esc(p.profile.location)}.</p>
<h2>Canales abiertos</h2><p><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> (responde un humano)<br><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a> (responde el c&oacute;digo)</p>
<h2>Kit de prensa</h2><p>Para copiar y pegar en el peri&oacute;dico del colegio:</p><p id="kit" style="border:3px ridge #999;padding:10px;background:#200;color:#fdd;text-align:left">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}, desde ${esc(p.profile.locationShort)}. ${esc(p.profile.lead)}</p><p><button id="cp">Copiar el bolet&iacute;n</button></p><p id="ms" role="status"></p>
${run(function () { const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)); $('cp').onclick = () => { const ok = () => { $('ms').textContent = 'Copiado. Cita la fuente, reportero.'; }; const no = () => { const r = document.createRange(); r.selectNodeContents($('kit')); const s = /** @type {any} */ (getSelection()); s.removeAllRanges(); s.addRange(r); $('ms').textContent = 'Te lo dejé seleccionado: Ctrl+C y listo.'; }; navigator.clipboard ? navigator.clipboard.writeText($('kit').textContent).then(ok, no) : no(); }; }, null)}`);

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'spacejam-1996',
  title: 'Space Jam (1996) — Iván Santander',
  pages(p) {
    const f = { contacto, central, casos, proyectos, alineacion, salto, junior, detras };
    return [{ path: '', title: `Space Jam — ${p.profile.name}`, body: home(p) },
      ...P.map(x => ({ path: x.path, title: `${x.es} — ${p.profile.name}`, body: f[/** @type {keyof typeof f} */ (x.path)](p) }))];
  },
};
