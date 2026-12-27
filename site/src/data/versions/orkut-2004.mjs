// @ts-check
/**
 * «orkut 2004» — MULTIPÁGINA. La red de Google que abrió en enero de 2004 y cerró
 * el 30 de septiembre de 2014. Tres columnas: foto y medidores, perfil por filas, y
 * las rejillas de amigos y comunidades. Aquí se viene a dejar scraps, hacerse fan,
 * calificar de 1 a 3 (confiable, genial, sexy) y unirse a comunidades absurdas.
 * Fuentes: Wikipedia (Orkut), HowStuffWorks. El rediseño redondeado es de 2007: no va.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
const BASE = '/versions/orkut-2004/';
const J = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
const u = (/** @type {string} */ s) => (s ? `${BASE}${s}/` : BASE);

/** Muñequitos planos: color de fondo, pelo y ropa salen de un número. */
const COL = ['#8fb3de', '#e9a5c5', '#b9d48a', '#f0c36d', '#c3a7dd', '#8fd0c6', '#e79a7c', '#a9b2bf'];
const face = (/** @type {number} */ n, /** @type {string} */ t) => `<svg class="av" viewBox="0 0 60 60" role="img" aria-label="${esc(t)}"><path fill="${COL[n % 8]}" d="M0 0h60v60H0z"/><path fill="${COL[(n + 3) % 8]}" stroke="#0003" d="M8 60c0-24 44-24 44 0z"/><circle cx="30" cy="25" r="13" fill="${['#f0c9a0', '#c98d5f', '#8d5a3a', '#f6d9bd'][n % 4]}"/><path fill="${['#2a1c14', '#7a4a1e', '#111', '#c9a13b', '#a33'][n % 5]}" d="${['M16 26c0-20 28-20 28 0-4-8-24-8-28 0z', 'M15 34c-4-32 34-32 30 0l-4-14c-8 4-16 2-22 0z', 'M18 20c4-14 22-12 25 2-8 2-18-6-25-2z'][n % 3]}"/><path d="M25 26v1M35 26v1" stroke="#222" stroke-width="2.500" stroke-linecap="round"/><path d="M25 31c3 3 7 3 10 0" stroke="#222" fill="none"/></svg>`;

const ICON = {
  fan: '<path fill="#ffcf33" stroke="#b98a00" d="M8 1l2 5 5 .4-4 3.300 1.300 5L8 12l-4.300 2.700L5 9.700 1 6.400 6 6z"/>',
  conf: '<circle cx="8" cy="8" r="7" fill="#ffe14d" stroke="#a80"/><path d="M5.500 6v1M10.500 6v1M4.500 9.500c2 3 5 3 7 0" stroke="#333" fill="none" stroke-width="1.300"/>',
  cool: '<path fill="#cfeefc" stroke="#3a8fc0" d="M2 5l6-3 6 3v7l-6 3-6-3z"/><path fill="none" stroke="#3a8fc0" d="M2 5l6 3 6-3M8 8v7"/>',
  sexy: '<path fill="#e8307a" stroke="#93104a" d="M8 14C1 9 1 2 5 2c2 0 3 2 3 2s1-2 3-2c4 0 4 7-3 12z"/>',
};
const ic = (/** @type {string} */ k) => `<svg class="ic" viewBox="0 0 16 16" aria-hidden="true">${/** @type {any} */ (ICON)[k]}</svg>`;

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
*{box-sizing:border-box}body{margin:0;background:#d4dded;color:#000;font:12px/1.4 Verdana,Arial,sans-serif;overflow-wrap:anywhere}
a,.a{color:#0047c2}a:hover,.a:hover{color:#ed2590}
.hd{background:#fff;border-bottom:1px solid #a4b7d8}.hd>div,.w{width:min(960px,100%);margin:0 auto;padding:0 10px}
.r1{display:flex;align-items:center;justify-content:space-between;padding-top:6px!important;padding-bottom:6px!important;gap:10px;flex-wrap:wrap}
.lg{font:700 32px/1 "Trebuchet MS","Lucida Grande",Verdana,sans-serif;color:#ed2590;text-decoration:none;letter-spacing:-1.5px}.lg small{font-size:10px;color:#666;letter-spacing:0;font-weight:400;margin-left:5px}
.nv{background:#6d84b4}.nv nav{width:min(960px,100%);margin:0 auto;display:flex;flex-wrap:wrap}.nv a{color:#fff;text-decoration:none;padding:6px 13px;font-weight:700;border-right:1px solid #8ea3cc}.nv a:hover,.nv a[aria-current]{background:#bfd0ea;color:#000}
.g{display:grid;grid-template-columns:172px minmax(0,1fr) 262px;gap:10px;padding-top:10px;align-items:start}.g.two{grid-template-columns:172px minmax(0,1fr)}
.p{background:#fff;border:1px solid #a4b7d8;margin-bottom:10px}.p>h2,.p>h1{margin:0;padding:6px 9px;background:#bfd0ea;font-size:12px;border-bottom:1px solid #a4b7d8;display:flex;justify-content:space-between;gap:8px}.p>h1{font-size:15px;background:#e8eefa}.p h2 a{font-weight:400}.bd{padding:9px}
.me{width:100%;display:block;border:1px solid #a4b7d8}.sm{list-style:none;margin:8px 0 0;padding:0}.sm a,.sm button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:4px 5px;color:#0047c2;border-top:1px dotted #a4b7d8}.sm a:hover,.sm button:hover{background:#fde6f1}
.ic{width:15px;height:15px;vertical-align:-3px}.rt{margin:7px 0 0;border:0;padding:0}.rt legend{padding:0;width:100%;color:#555}.rt button{background:none;border:0;padding:2px;cursor:pointer;opacity:.25}.rt button.on{opacity:1}.rt b{float:right;font-weight:400;color:#555}
.q{background:#fffbd8;border:1px solid #e6d98a;padding:9px;margin-bottom:10px;font-size:11px}
.row{display:grid;grid-template-columns:120px minmax(0,1fr);border-bottom:1px solid #fff}.row dt{text-align:right;padding:5px 9px;color:#666;margin:0}.row dd{margin:0;padding:5px 9px}.row:nth-child(odd){background:#e8eefa}.row:nth-child(even){background:#f5f8fd}dl{margin:0}
.t3{display:grid;grid-template-columns:repeat(3,1fr);gap:9px 6px;list-style:none;margin:0;padding:9px;text-align:center;font-size:10px}.t3 .av,.t3 .cm{width:62px;height:62px;border:1px solid #a4b7d8;display:block;margin:0 auto 2px}.t3 a{text-decoration:none}
.b{font:11px Verdana,sans-serif;background:#e8eefa;border:1px solid #6d84b4;padding:3px 9px;cursor:pointer;color:#000}.b:hover{background:#fde6f1;border-color:#ed2590}.b.on{background:#ed2590;color:#fff;border-color:#b0105f}
:is(a,button,input,textarea,summary):focus-visible{outline:2px solid #ed2590;outline-offset:1px}
.s{display:grid;grid-template-columns:56px minmax(0,1fr);gap:10px;padding:9px;border-bottom:1px solid #d4dded}.s:nth-child(even){background:#f5f8fd}.s .av{width:54px;height:54px;border:1px solid #a4b7d8}.s p{margin:3px 0 0}.s time{float:right;color:#777;font-size:10px}.s.mine{background:#fde6f1}
textarea,input[type=text]{width:100%;font:12px Verdana,sans-serif;border:1px solid #6d84b4;padding:5px;display:block;margin:4px 0 7px}
.c{border-bottom:1px solid #d4dded;padding:11px 9px;display:grid;grid-template-columns:92px minmax(0,1fr);gap:11px}.c .cm{width:90px;height:90px;border:1px solid #a4b7d8}.c h3{margin:0 0 3px;font-size:13px}.c p{margin:4px 0}.c details{background:#e8eefa;margin-top:5px;padding:5px 8px}.c summary{cursor:pointer;color:#0047c2}.c .shot{max-width:min(100%,300px);height:auto;border:1px solid #a4b7d8}.phones .shot{width:31%;max-width:90px;margin-right:4px}.mt{color:#666;font-size:11px}
.pl button{display:block;width:100%;text-align:left;margin:4px 0;position:relative;overflow:hidden;background:#fff;border:1px solid #a4b7d8;padding:6px;cursor:pointer;font:11px Verdana,sans-serif}.pl i{position:absolute;inset:0 auto 0 0;background:#f9c3dc;width:0;transition:width .4s}.pl span{position:relative}
.ft{color:#445;font-size:10px;padding:6px 10px 60px;text-align:center}
#don{position:fixed;inset:0;background:#fff;z-index:50;padding:14vh 20px;text-align:center;font-size:14px}#don[hidden]{display:none}#don svg{width:150px}
@media(max-width:760px){.g,.g.two{grid-template-columns:minmax(0,1fr)}.lf .bd{display:grid;grid-template-columns:120px 1fr;gap:10px}.row{grid-template-columns:92px minmax(0,1fr)}.nv a{padding:9px 8px;font-size:11px}.c{grid-template-columns:64px minmax(0,1fr)}.c .cm{width:62px;height:62px}.b{padding:8px 11px}.sm a,.sm button{padding:8px 5px}.rt button{padding:5px}}
@media(prefers-reduced-motion:reduce){.pl i{transition:none}}
</style>`;

const LINKS = [['', 'Inicio'], ['amigos', 'Amigos'], ['comunidades', 'Comunidades'], ['scraps', 'Scraps'], ['testimonios', 'Testimonios']];

const shell = (/** @type {string} */ cur, /** @type {string} */ body, js = '') => `${STYLE}
<header class="hd"><div class="r1"><a class="lg" href="${BASE}">orkut<small>beta</small></a><span>visitante &nbsp;|&nbsp; <a href="/">ivansantander.com</a> &nbsp;|&nbsp; <a href="/versions/">Salir</a></span></div>
<div class="nv" style="width:100%;padding:0"><nav aria-label="orkut">${LINKS.map(([h, t]) => `<a href="${u(h)}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div></header>
${body}
<footer class="ft">Recreaci&oacute;n de orkut en 2004, sin relaci&oacute;n con la marca. Abri&oacute; en enero de 2004 con invitaciones y cerr&oacute; el 30 de septiembre de 2014. Amigos, scraps y testimonios son de personajes inventados. <a href="/versions/">Todas las versiones</a></footer>
<div id="don" role="alertdialog" aria-labelledby="dt" hidden><svg viewBox="0 0 100 70" aria-hidden="true"><path fill="#d9a066" stroke="#8a5a2b" stroke-width="2" d="M50 6c26 0 44 12 44 28S76 64 50 64 6 50 6 34 24 6 50 6zm0 20c-9 0-15 3-15 8s6 8 15 8 15-3 15-8-6-8-15-8z"/><path fill="#ed2590" d="M50 6c26 0 42 11 42 24-6 8-12-2-20 6-6 6-4-8-22-10-17 1-15 12-22 9-8-4-14 4-20-5C8 17 24 6 50 6z"/><path d="M24 20l6 3M40 13l5 3M62 14l-3 5M76 22l-6 1M84 29l-5-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg><h2 id="dt">Servidor malo, malo. Te quedas sin dona.</h2><p>As&iacute; rega&ntilde;aba orkut a su servidor cuando se ca&iacute;a. Pasaba seguido.</p><button type="button" class="b on" id="dn">Darle la dona y seguir</button></div>
<script>(${common})();${js}</script>`;

/** Lo común: guardar en el navegador y el servidor sin dona. */
function common() {
  const w = /** @type {any} */ (window);
  w.OK = {
    $: (/** @type {string} */ s) => document.getElementById(s),
    get: (/** @type {string} */ k, /** @type {any} */ d) => { try { const v = JSON.parse(localStorage.getItem('orkut-2004-' + k) || 'null'); return v === null ? d : v } catch (e) { return d } },
    put: (/** @type {string} */ k, /** @type {any} */ v) => { try { localStorage.setItem('orkut-2004-' + k, JSON.stringify(v)) } catch (e) {} },
    el: (/** @type {string} */ t, x = '', c = '') => { const e = document.createElement(t); e.textContent = x; if (c) e.className = c; return e },
    don: () => { const d = /** @type {any} */ (document.getElementById('don')); d.hidden = false; /** @type {any} */ (document.getElementById('dn')).focus() },
  };
  /** @type {any} */ (document.getElementById('dn')).onclick = () => { /** @type {any} */ (document.getElementById('don')).hidden = true };
}

/** Columna izquierda: foto, menú y los tres medidores que mueve el visitante. */
const left = (/** @type {Portfolio} */ p) => `<aside class="lf" aria-label="Perfil"><div class="p"><div class="bd"><div>${face(12, 'Retrato dibujado de Iván').replace('class="av"', 'class="me"')}</div><div><b>${esc(p.profile.name)}</b><br><span class="mt">${esc(p.profile.locationShort)}</span>
<ul class="sm"><li><a href="${BASE}">perfil</a></li><li><a href="${u('scraps')}">scraps</a></li><li><a href="${u('testimonios')}">testimonios</a></li><li><button type="button" id="fan"></button></li></ul>
${[['conf', 'confiable'], ['cool', 'genial'], ['sexy', 'sexy (el código)']].map(([k, t]) => `<fieldset class="rt" data-k="${k}"><legend>${t} <b></b></legend>${[1, 2, 3].map(n => `<button type="button" aria-label="${t}: ${n} de 3">${ic(k)}</button>`).join('')}</fieldset>`).join('')}
<p class="mt" id="rn" role="status"></p></div></div></div></aside>`;
function rate() {
  const { get, put, $ } = /** @type {any} */ (window).OK; const v = get('voto', {}); let fan = get('fan', false);
  const base = /** @type {any} */ ({ conf: [3, 3, 2, 3], cool: [3, 2, 3, 2], sexy: [2, 3, 1, 2] });
  function paint() {
    document.querySelectorAll('.rt').forEach((/** @type {any} */ f) => { const k = f.dataset.k, a = v[k] ? base[k].concat(v[k]) : base[k]; f.querySelector('b').textContent = Math.round(a.reduce((/** @type {number} */ s, /** @type {number} */ x) => s + x, 0) / a.length / 3 * 100) + '%'; f.querySelectorAll('button').forEach((/** @type {any} */ b, /** @type {number} */ i) => { b.className = i < (v[k] || 0) ? 'on' : ''; b.setAttribute('aria-pressed', String(i < (v[k] || 0))) }) });
    $('fan').textContent = fan ? 'ya eres su fan (dejar de serlo)' : 'hacerme fan'; $('rn').textContent = 'Votan ' + (4 + (Object.keys(v).length ? 1 : 0)) + ': cuatro amigos inventados' + (Object.keys(v).length ? ' y tú.' : '. Faltas tú.');
  }
  document.querySelectorAll('.rt').forEach((/** @type {any} */ f) => f.querySelectorAll('button').forEach((/** @type {any} */ b, /** @type {number} */ i) => b.onclick = () => { v[f.dataset.k] = v[f.dataset.k] === i + 1 ? i : i + 1; put('voto', v); paint() }));
  $('fan').onclick = () => { fan = !fan; put('fan', fan); paint() }; paint();
}

const AM = [
  ['Servidor Viejo', 'Lleva años prendido. No lo mires fuerte.'], ['Doña Migración', 'Siempre dice que ya casi termina.'], ['Excel Con Macros', 'Maneja media empresa y nadie lo sabe.'],
  ['Bug De Las 5', 'Solo aparece los viernes.'], ['Rubí Backup', 'Nadie la llama hasta que la necesita.'], ['Don Café', 'Primer amigo de cualquier despliegue.'],
  ['Pepa Ping', 'Responde rápido, pero solo eso.'], ['Tostadora 2000', 'Entró a orkut por error y se quedó.'], ['Señor Modem', 'Canta al conectarse.'],
];

/* Emblemas de comunidad: un garabato por tema. */
const EM = [
  '<path d="M8 14h44v32H8z" fill="#fff" stroke="#333" stroke-width="2"/><path d="M8 22h44M14 14v8M24 14v8M34 14v8M44 14v8" stroke="#333" stroke-width="2"/>',
  '<path d="M10 12h40v28H10z" fill="#222"/><path d="M14 16h32v20H14z" fill="#5fd08a"/><path d="M22 26l6 6 12-12" stroke="#fff" stroke-width="4" fill="none"/><path d="M24 40h12v6h8v4H16v-4h8z" fill="#222"/>',
  '<path d="M14 8h32v44H14z" fill="#8792a2" stroke="#333" stroke-width="2"/><path d="M14 22h32M14 36h32" stroke="#333" stroke-width="2"/><circle cx="21" cy="15" r="2.500" fill="#7f3"/><circle cx="21" cy="29" r="2.500" fill="#f33"/><circle cx="21" cy="43" r="2.500" fill="#7f3"/><path d="M52 14c5 4 5 12 0 16" fill="none" stroke="#ed2590" stroke-width="3"/>',
  '<path d="M6 40h48" stroke="#333" stroke-width="3"/><path d="M8 24h20v16H8z" fill="#c96" stroke="#333"/><path d="M34 14h18v26H34z" fill="#6cf" stroke="#333"/><path d="M20 12c8-6 16-4 20 2" fill="none" stroke="#ed2590" stroke-width="3"/>',
  '<path d="M12 10h36v40H12z" fill="#111"/><path d="M17 18h20M17 25h26M17 32h14M17 39h22" stroke="#6f6" stroke-width="3"/>',
  '<path d="M30 6l22 12v24L30 54 8 42V18z" fill="#ffb74d" stroke="#333" stroke-width="2"/><path d="M8 18l22 12 22-12M30 30v24" fill="none" stroke="#333" stroke-width="2"/>',
  '<path d="M10 16h40v30H10z" fill="#1b8a4a" stroke="#0a4a24" stroke-width="2"/><path d="M22 24h14v14H22z" fill="#222"/><path d="M14 20h4M14 26h4M14 32h4M42 20h4M42 26h4M42 40h4" stroke="#fd6" stroke-width="3"/>',
];
const cm = (/** @type {number} */ i) => `<svg class="cm" viewBox="0 0 60 60" aria-hidden="true"><path fill="${COL[(i * 3 + 1) % 8]}" d="M0 0h60v60H0z"/>${EM[i]}</svg>`;

/** Las comunidades: el chiste arriba y el contenido real en los temas del foro. */
const comus = (/** @type {Portfolio} */ p) => [
  ['Odio las reuniones que eran un correo', 'Para quien ha dicho «quedo atento» y no quedó atento.', p.copy.waysTitle, p.waysOfWorking.map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('')],
  ['Funciona en mi máquina', 'Prohibido entrar con pruebas. Si aquí corre, corre.', p.copy.casesTitle, p.cases.map(c => `<p><b>${esc(c.name)}</b>, ${esc(c.meta)}. ${esc(c.description)} <span class="mt">${esc(c.stack.join(', '))}</span>${c.link ? ` <a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a>` : ''}<br>${shotImg(c.media)}</p>`).join('')],
  ['Le hablo bonito al servidor', '«Tú puedes, mi rey, uno más». Y arranca.', p.copy.stackTitle, p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('')],
  ['Me mudé de empresa y olvidé una taza', 'Todas las oficinas tienen una taza mía. Devuélvanlas.', p.copy.experienceTitle, p.experience.map(j => `<p><b>${esc(j.org)}</b> (${esc(j.period)})<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</p>`).join('')],
  ['Leo los logs por gusto', 'Hay quien lee novelas.', p.copy.leadershipTitle, p.leadership.map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('')],
  [`Tengo ${p.projects.length} proyectos y un solo domingo`, 'Cada lunes juro que no empiezo otro.', p.copy.projectsTitle, `<p>${esc(p.copy.projectsIntro)}</p>` + p.projects.map(x => `<p><a href="${projectUrl(x)}">${esc(x.short)}</a>: ${esc(x.title)}. <span class="mt">${esc(x.note)}</span></p>`).join('')],
  ['Mi Raspberry Pi tiene más vida social que yo', 'Ella sí contesta los pings.', p.copy.hobbiesTitle, p.hobbies.map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('')],
].map(([n, d, t, h], i) => ({ n: n.replace('13', String(p.projects.length)), d, t, h, i }));

const perfil = (/** @type {Portfolio} */ p) => {
  const row = (/** @type {string} */ k, /** @type {string} */ v) => `<div class="row"><dt>${k}:</dt><dd>${v}</dd></div>`;
  const C = comus(p);
  return shell('', `<main class="w g">${left(p)}<div>
<div class="q"><b>Tu fortuna de hoy:</b> <span id="fo">Un despliegue tranquilo llegar&aacute; antes del viernes.</span> <button type="button" class="b" id="fo2">otra</button></div>
<div class="p"><h1>${esc(p.profile.name)}</h1><dl>
${row('trabajo', esc(p.facts[0].v))}${row('ciudad', esc(p.profile.location))}${row('sectores', esc(p.facts[2].v))}
${row('qui&eacute;n soy', esc(p.profile.lead))}
${row('pasiones', p.hobbies.map(h => esc(h.title)).join('<br>'))}
${row('en n&uacute;meros', p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>'))}
${row('trayectoria', p.experience.map(j => `${esc(j.org)} <span class="mt">${esc(j.period)}</span>`).join('<br>'))}
${row('d&oacute;nde m&aacute;s', `<a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>, <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`)}
</dl></div>
<div class="p"><h2>&uacute;ltimo testimonio <a href="${u('testimonios')}">ver todos</a></h2><div class="s">${face(4, 'Rubí Backup')}<div><b>Rub&iacute; Backup</b><p>&laquo;Fue el &uacute;nico que pregunt&oacute; por m&iacute; antes de que todo se da&ntilde;ara. ${esc(p.waysOfWorking[2].desc)}&raquo;</p></div></div></div></div>
<div><div class="p"><h2>amigos (${AM.length}) <a href="${u('amigos')}">ver todos</a></h2><ul class="t3">${AM.map((a, i) => `<li><a href="${u('amigos')}#a${i}">${face(i, a[0])}${a[0]}</a></li>`).join('')}</ul></div>
<div class="p"><h2>comunidades (${C.length}) <a href="${u('comunidades')}">ver todas</a></h2><ul class="t3">${C.map(c => `<li><a href="${u('comunidades')}#c${c.i}">${cm(c.i)}${esc(c.n)}</a></li>`).join('')}</ul></div></div></main>`,
  `(${rate})();(${fortune})()`);
};
function fortune() {
  const F = ['Un despliegue tranquilo llegará antes del viernes.', 'Alguien leerá tu documentación. Entera.', 'El bug que buscas está en el archivo que ya revisaste.', 'Hoy te aceptarán un cambio sin comentarios. Desconfía.', 'Tu número de la suerte es el 503.', 'Pronto recibirás un scrap de alguien que solo quiere que le firmes de vuelta.'];
  let i = 0; const { $, don } = /** @type {any} */ (window).OK; $('fo2').onclick = () => { i++; if (i === F.length) { i = -1; don(); return } $('fo').textContent = F[i] };
}

const amigos = (/** @type {Portfolio} */ p) => shell('amigos', `<main class="w g two">${left(p)}<div class="p"><h1>Amigos de ${esc(p.profile.name)}</h1><div class="bd"><input type="text" id="bq" aria-label="Buscar amigos" placeholder="buscar entre ${AM.length} amigos"></div><div id="al">
${AM.map((a, i) => `<div class="s" id="a${i}">${face(i, a[0])}<div><b>${a[0]}</b><p>${a[1]}</p><p><button type="button" class="b" data-w="${i}">Mandarle un saludo</button> <span class="mt" role="status"></span></p></div></div>`).join('')}</div></div></main>`, `(${rate})();(${friends})()`);
function friends() {
  const R = ['...', '¡Ya casi! Me faltan dos tablas.', '#REF!', 'El viernes hablamos. A las 5:01.', '¿Me probaste este mes? Pruébame.', 'Con leche o sin leche, igual te mantengo despierto.', 'pong', '¡Tostado! Perdón. ¡Hola!', 'pshhhh kkkrrr ding ding ding'];
  document.querySelectorAll('[data-w]').forEach((/** @type {any} */ b) => b.onclick = () => { b.nextElementSibling.textContent = 'Responde: ' + R[b.dataset.w]; b.textContent = 'Saludar otra vez' + (b.textContent.length > 20 ? '.' : '') });
  const q = /** @type {any} */ (window).OK.$('bq'); q.oninput = () => document.querySelectorAll('#al .s').forEach((/** @type {any} */ s) => s.hidden = s.style.display = s.textContent.toLowerCase().includes(q.value.trim().toLowerCase()) ? '' : 'none');
}

const comunidades = (/** @type {Portfolio} */ p) => shell('comunidades', `<main class="w g two">${left(p)}<div><div class="p"><h1>Comunidades de ${esc(p.profile.name)}</h1>
${comus(p).map(c => `<section class="c" id="c${c.i}">${cm(c.i)}<div><h3>${esc(c.n)}</h3><p>${c.d}</p><p><button type="button" class="b" data-j="${c.i}">Unirme</button> <span class="mt" role="status"></span></p><details><summary>Tema fijado: ${esc(c.t)}</summary>${c.h}</details></div></section>`).join('')}</div>
<div class="p pl"><h2>encuesta: &iquest;por qu&eacute; te uniste a una comunidad y nunca escribiste?</h2><div class="bd">${['Solo quería el dibujito en mi perfil', 'Me uní dormido', 'Estoy leyendo desde 2004', 'Escribí una vez y nadie respondió'].map(x => `<button type="button"><i></i><span>${x}</span></button>`).join('')}<span class="mt" id="pn" role="status"></span></div></div></div></main>`, `(${rate})();(${groups})()`);
function groups() {
  const { get, put, $ } = /** @type {any} */ (window).OK; const m = get('com', {}); let v = get('enc', -1); const B = [9, 4, 6, 3];
  const J = () => document.querySelectorAll('[data-j]').forEach((/** @type {any} */ b) => { const on = m[b.dataset.j]; b.textContent = on ? 'Salirme' : 'Unirme'; b.classList.toggle('on', !!on); b.nextElementSibling.textContent = on ? 'Ya eres parte. Nadie espera que participes.' : '' });
  document.querySelectorAll('[data-j]').forEach((/** @type {any} */ b) => b.onclick = () => { m[b.dataset.j] = !m[b.dataset.j]; put('com', m); J() });
  const bs = [...document.querySelectorAll('.pl button')], P = () => { const a = B.map((x, i) => x + (i === v ? 1 : 0)), t = a.reduce((x, y) => x + y); bs.forEach((/** @type {any} */ b, i) => { b.querySelector('i').style.width = v < 0 ? '0' : a[i] / t * 100 + '%'; b.setAttribute('aria-pressed', String(i === v)) }); $('pn').textContent = v < 0 ? 'Vota para ver los resultados.' : t + ' votos, 22 de ellos de gente inventada.' };
  bs.forEach((/** @type {any} */ b, i) => b.onclick = () => { v = v === i ? -1 : i; put('enc', v); P() }); J(); P();
}

const SC = [
  ['Señor Modem', 8, 'pshhhh kkkrrr ding. Disculpa, así saludo yo.', 'hoy, 7:12'], ['Tostadora 2000', 7, 'vi que visitaste mi perfil y no dejaste scrap. dolió.', 'ayer'], ['Bug De Las 5', 3, 'nos vemos el viernes :)', 'ayer'], ['Pepa Ping', 6, 'ping', 'lunes'], ['Pepa Ping', 6, '¿ping?', 'lunes'], ['Don Café', 5, 'pasaba a dejar un scrap porque tú me dejaste uno. Quedamos a mano.', 'domingo'],
];
const scraps = (/** @type {Portfolio} */ p) => shell('scraps', `<main class="w g two">${left(p)}<div class="p"><h1>Scraps de ${esc(p.profile.name)} (<span id="sn">${SC.length}</span>)</h1>
<form class="bd" id="sf"><label for="st">Deja un scrap. Lo ve todo el mundo: en 2004 a nadie le importaba.</label><textarea id="st" rows="3" maxlength="400"></textarea><button class="b on">publicar scrap</button> <button type="button" class="b" id="sg">adornarlo</button> <span id="ss" role="status" class="mt"></span></form>
<div id="sl">${SC.map(s => `<div class="s">${face(/** @type {number} */ (s[1]), String(s[0]))}<div><time>${s[3]}</time><b>${s[0]}</b><p>${s[2]}</p></div></div>`).join('')}</div>
<div class="bd">&iquest;Algo serio? ${esc(p.copy.contactBody)} <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> | <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></div></div></main>`, `(${rate})();(${wall})(${J([face(7, 'Tostadora 2000'), face(18, 'Tú')])})`);
function wall(/** @type {string[]} */ A) {
  const { get, put, $, el, don } = /** @type {any} */ (window).OK; const m = get('scraps', []), n0 = Number($('sn').textContent); let extra = 0;
  const add = (/** @type {string} */ who, /** @type {string} */ x, mine = true) => { const d = el('div', '', 's' + (mine ? ' mine' : '')); d.innerHTML = A[mine ? 1 : 0]; const c = el('div'); c.append(el('time', 'ahora'), el('b', who), el('p', x)); d.append(c); $('sl').prepend(d); $('sn').textContent = n0 + document.querySelectorAll('#sl .mine').length + extra };
  m.forEach((/** @type {string} */ x) => add('Tú', x));
  $('sf').onsubmit = (/** @type {any} */ e) => { e.preventDefault(); const x = $('st').value.trim(); if (!x) { $('ss').textContent = 'Un scrap vacío es solo un silencio. Escribe algo.'; $('st').focus(); return } m.push(x); put('scraps', m); add('Tú', x); $('st').value = ''; $('ss').textContent = 'Publicado en tu navegador.'; if (m.length % 4 === 0) { don(); return } setTimeout(() => { extra++; add('Tostadora 2000', ['¡me saltó el pan de la emoción! te dejo scrap de vuelta', 'lindo scrap. ¿me agregas?', 'esto lo leyó toda la cocina'][m.length % 3], false) }, 1500) };
  $('sg').onclick = () => { const t = $('st'); t.value = '`·.¸¸.·´ ' + (t.value.trim() || 'pasé a saludar').replace(/^[`·.¸´ ]+|[`·.¸´ ]+$/g, '') + ' `·.¸¸.·´'; t.focus(); $('ss').textContent = 'Ahora sí parece un scrap.' };
}

const testimonios = (/** @type {Portfolio} */ p) => {
  const W = p.waysOfWorking, L = p.leadership;
  const T = [['Servidor Viejo', 0, `Yo pensé que venía a apagarme. Primero hizo la lista de todo lo que dependía de mí. «${W[0].desc}» Lloré por el ventilador.`], ['Doña Migración', 1, `Con otros me tocaba todo de un jalón. Con él fue por partes: ${W[2].desc.toLowerCase()} Por fin duermo.`], ['Excel Con Macros', 2, `Me trajo dos opciones y ninguna era «reescribir todo». ${W[1].desc}`], ['Bug De Las 5', 3, `Lo detesto. ${L[0].desc} Así no hay quién sorprenda a nadie.`], ['Don Café', 5, `Lo escribe todo: ${W[3].desc.toLowerCase()} A mí solo me escribió «sin azúcar».`]];
  return shell('testimonios', `<main class="w g two">${left(p)}<div class="p"><h1>Testimonios</h1><p class="bd" style="margin:0">En orkut los escrib&iacute;an los amigos y uno los aprobaba. Estos los firman cosas inventadas; lo que cuentan del m&eacute;todo de trabajo s&iacute; es de Iv&aacute;n.</p>
${T.map(t => `<div class="s">${face(/** @type {number} */ (t[1]), String(t[0]))}<div><b>${t[0]}</b><p>${esc(t[2])}</p></div></div>`).join('')}
<form class="bd" id="tf"><b>Tu testimonio</b> (queda pendiente de aprobaci&oacute;n, como debe ser)<textarea id="tt" rows="3" maxlength="400" aria-label="Tu testimonio"></textarea><button class="b on">enviar</button> <span class="mt" id="ts" role="status"></span></form><div id="tp"></div></div></main>`, `(${rate})();(${testi})()`);
};
function testi() {
  const { get, put, $, el } = /** @type {any} */ (window).OK; let t = get('testi', null);
  const draw = () => { const b = $('tp'); b.textContent = ''; if (!t) return; const d = el('div', '', 'bd'); d.style.background = '#fde6f1'; const ok = el('button', t.ok ? 'quitar' : 'aprobarlo yo mismo', 'b'); ok.type = 'button'; ok.onclick = () => { if (t.ok) t = null; else t.ok = true; put('testi', t); draw() }; d.append(el('b', t.ok ? 'Tú (aprobado por ti, qué confianza)' : 'Tú (pendiente)'), el('p', t.x), ok); b.append(d) };
  $('tf').onsubmit = (/** @type {any} */ e) => { e.preventDefault(); const x = $('tt').value.trim(); if (!x) { $('ts').textContent = 'No se puede testificar en blanco.'; $('tt').focus(); return } t = { x, ok: false }; put('testi', t); $('tt').value = ''; $('ts').textContent = 'Enviado a... tu propio navegador.'; draw() }; draw();
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'orkut-2004',
  title: 'orkut 2004 — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `orkut - ${n}`, body: perfil(p) }, { path: 'amigos', title: `orkut - amigos de ${n}`, body: amigos(p) },
      { path: 'comunidades', title: `orkut - comunidades de ${n}`, body: comunidades(p) }, { path: 'scraps', title: `orkut - scraps de ${n}`, body: scraps(p) },
      { path: 'testimonios', title: `orkut - testimonios de ${n}`, body: testimonios(p) },
    ];
  },
};
