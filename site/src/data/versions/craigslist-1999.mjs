// @ts-check
/**
 * «Clasificados, 1999» — MULTIPÁGINA. Homenaje a los avisos de solo texto como los
 * de craigslist: enlaces, cero imágenes y cero publicidad. Los avisos son propios. Se navega por ciudades y
 * categorías, se responde, se marca, se nomina y se publica un aviso propio.
 *
 * Fuentes: craigslist.org/about/mission_and_history y Wikipedia («Craigslist»:
 * empresa en 1999, otras ciudades desde 2000).
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/craigslist-1999/';
const url = (/** @type {string} */ path) => (path ? `${BASE}${path}/` : BASE);
const js = (/** @type {unknown} */ o) => JSON.stringify(o).replace(/</g, '\\u003c');
const run = (/** @type {Function} */ f, /** @type {unknown} */ d) => `<script>(${f})(${js(d)})</script>`;

const STYLE = `<style>
body{margin:0;background:#fff;color:#000;font:15px/1.35 "Times New Roman",Times,serif;overflow-wrap:break-word}a{color:#0000cc}a:visited{color:#551a8b}
.pg{max-width:860px;margin:0 auto;padding:8px}.bar{background:#cccccc;padding:4px 8px;font-size:15px}h1{font-size:24px;margin:10px 0}h2{font-size:17px;background:#cccccc;margin:0 0 4px;padding:2px 6px;text-align:center}h2 a{text-decoration:none}
button,input,select,textarea{font:15px "Times New Roman",Times,serif;max-width:100%;box-sizing:border-box}button{padding:2px 9px;cursor:pointer}textarea{width:100%;height:150px}
.ps{margin:3px 0}.ps small{color:#555}.bx{border:1px solid #999;padding:6px 10px;margin:10px 0}.pic{display:flex;gap:6px;flex-wrap:wrap}.pic img{height:230px;max-width:100%;object-fit:cover;object-position:top}.ms{color:#060}.fl button{background:none;border:0;color:#0000cc;text-decoration:underline;padding:2px 4px}
footer{border-top:1px solid #999;margin-top:20px;padding-top:6px;font-size:13px}[hidden]{display:none!important}@keyframes sh{0%,100%{transform:none}20%{transform:translate(-6px,3px)}40%{transform:translate(7px,-3px)}60%{transform:translate(-5px,-2px)}80%{transform:translate(4px,3px)}}.sh{animation:sh .25s 5}
@media (max-width:600px){a{line-height:1.7}button{padding:8px 12px}.fl button{padding:8px 6px}}@media (prefers-reduced-motion:reduce){.sh{animation:none;outline:6px dashed #c00}}
</style>`;
const FOOT = `<footer>Recreaci&oacute;n de craigslist en 1999, sin relaci&oacute;n con la marca. Ese a&ntilde;o se volvi&oacute; empresa y hasta 2000 fue solo de San Francisco. Las personas que publican son inventadas, menos Iv&aacute;n. Tus anuncios y respuestas no salen de tu navegador.<br><a href="/versions/">todas las versiones</a> | <a href="/">ivansantander.com</a></footer>`;
const head = (/** @type {string} */ h) => `${STYLE}<div class="pg"><nav class="bar" aria-label="craigslist"><a href="${BASE}">craigslist</a> &gt; <a href="${url('anuncios')}" id="cy">medell&iacute;n</a> &gt; ${h} <span style="float:right">[ <a href="${url('publicar')}">publicar</a> ]</span></nav>`;

const CITY = ['medellín', 'bogotá', 'san francisco', 'internet'];
/** @type {Record<string,[string,string]>} */
const CATS = { com: ['comunidad', ''], eve: ['actividades', 'com'], per: ['cosas perdidas', 'com'], mis: ['encuentros fallidos', 'com'], ser: ['servicios (casos)', ''], ven: ['gratis (proyectos)', ''], cam: ['trueques', 'ven'], emp: ['empleos (trayectoria)', ''], hoj: ['hojas de vida', 'emp'], cha: ['foro de quejas', 'com'] };

/** Los anuncios: los de Iván salen de los datos; los demás son personajes. */
function posts(/** @type {Portfolio} */ p) {
  const me = p.profile.name;
  /** @type {{c:string,u:number,t:string,b:string,w:string}[]} */
  const L = [
    { c: 'hoj', u: -1, w: me, t: `${p.profile.roleFull} (remoto)`, b: `<p>${esc(p.profile.lead)}</p><p>${p.facts.map(f => `${esc(f.k)}: ${esc(f.v)}`).join('<br>')}</p><p>${p.numbers.map(n => `* ${esc(n.value)} ${esc(n.label)}`).join('<br>')}</p><p>${esc(p.copy.contactBody)}</p>` },
    { c: 'hoj', u: -1, w: me, t: 'Mis herramientas, en buen estado', b: p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('') },
    { c: 'hoj', u: -1, w: me, t: 'Cómo trabajo, para que no haya sorpresas', b: p.waysOfWorking.map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('') },
    { c: 'hoj', u: -1, w: me, t: 'Cómo lidero (sin gritar)', b: p.leadership.map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('') },
    ...p.cases.map(c => ({ c: 'ser', u: -1, w: me, t: `${c.name}: ${c.meta} [pic]`, b: `<p>${esc(c.description)}</p><div class="pic">${c.media.images.map(m => `<img src="${esc(m.src)}" alt="${esc(m.alt)}">`).join('')}</div><p>hecho con ${esc(c.stack.join(', '))}</p>${c.link ? `<p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a></p>` : ''}` })),
    ...p.projects.map(r => ({ c: 'ven', u: -1, w: me, t: `${r.short}: ${r.title} - $0`, b: `<p>${esc(r.title)}.</p><p>${esc(r.note)}.</p><p>Gratis para mirar. Hay que venir por &eacute;l: <a href="${projectUrl(r)}">${esc(r.short)}</a></p>` })),
    ...p.experience.map(j => ({ c: 'emp', u: -1, w: me, t: `${j.org} (${j.period})`, b: `<p>Puesto ya ocupado, por m&iacute;. Lo que hice:</p>${j.roles.map(r => `<p><b>${esc(r.title)}</b> ${esc(r.desc)}</p>`).join('')}` })),
    ...p.hobbies.map(h => ({ c: 'eve', u: -1, w: me, t: `Busco con quién hablar de ${h.title[0].toLowerCase()}${h.title.slice(1)}`, b: `<p>${esc(h.desc)}</p>` })),
    { c: 'mis', u: 0, w: 'punto y coma', t: 'Tú: función. Yo: el paréntesis que faltaba', b: '<p>Nos vimos en la l&iacute;nea 214. El compilador no dejaba de gritar. Si lees esto, ci&eacute;rrame.</p>' },
    { c: 'mis', u: 1, w: 'el del TransMilenio', t: 'Cargabas un monitor de 17 pulgadas', b: '<p>Yo te di la silla. El monitor se sent&oacute;. &iquest;Caf&eacute;?</p>' },
    { c: 'mis', u: 2, w: 'garaje 3', t: 'Me ofreciste acciones, yo quería una pizza', b: '<p>Startup sin nombre, a&ntilde;o 99. He pensado mucho en esa pizza.</p>' },
    { c: 'mis', u: 3, w: 'el 404', t: 'Te busqué y no estabas', b: '<p>Llegu&eacute; a tu p&aacute;gina y solo estaba yo.</p>' },
    { c: 'per', u: 0, w: 'doña Mariela', t: 'Perdí un disquete AZUL en el metro', b: '<p>Tiene la tesis de mi hijo y un virus. Me devuelve la tesis y se queda con el virus.</p>' },
    { c: 'per', u: 1, w: 'un gerente', t: 'Se busca: la documentación', b: '<p>Vista por &uacute;ltima vez en 1996. Responde al nombre de &laquo;final_v2&raquo;.</p>' },
    { c: 'per', u: 2, w: 'dot com', t: 'Perdí el plan de negocios', b: '<p>Creo que nunca lo tuve. Igual ofrezco recompensa (acciones).</p>' },
    { c: 'per', u: 3, w: 'módem 56K', t: 'Encontré un tono de marcado', b: '<p>Es agudo, luego grave, luego como un gato en una licuadora. &iquest;De qui&eacute;n es?</p>' },
    { c: 'cha', u: 0, w: 'piso 14', t: '¿Sintieron el temblor?', b: '<p>Se me movi&oacute; el tinto.</p><p><button data-q>yo tambi&eacute;n lo sent&iacute;</button></p>' },
    { c: 'cha', u: 1, w: 'anónimo', t: 'Mi vecino imprime en matriz de puntos a las 3 a.m.', b: '<p>Skriiiii skriiii. Lleva cuatro noches. Creo que ya va por la <i>m</i>.</p>' },
    { c: 'cha', u: 2, w: 'niebla', t: '¿Sintieron el temblor?', b: '<p>&iquest;O fue el Nasdaq?</p><p><button data-q>yo tambi&eacute;n lo sent&iacute;</button></p>' },
    { c: 'cha', u: 3, w: 'TODO MAYÚSCULAS', t: 'POR QUÉ TODOS CREEN QUE ESTOY BRAVO', b: '<p>ES QUE SE ME DA&Ntilde;&Oacute; LA TECLA.</p>' },
    { c: 'cam', u: 0, w: 'Hernando', t: 'Cambio teclado sin Ñ por uno con Ñ', b: '<p>Soy de apellido Mu&ntilde;oz. Urge.</p>' },
    { c: 'cam', u: 1, w: 'el primo', t: 'Cambio CD con 1.000 programas por un amigo', b: '<p>998 son la misma calculadora.</p>' },
    { c: 'cam', u: 2, w: 'futon guy', t: 'Futón, casi nuevo, a cambio de no volver a verlo', b: '<p>Hay que venir con cami&oacute;n y sin preguntas.</p>' },
    { c: 'cam', u: 3, w: 'webmaster', t: 'Cambio mi GIF de «en construcción»', b: '<p>Ya termin&eacute;. No s&eacute; qu&eacute; hacer con mi vida.</p>' },
  ];
  return L.map((x, i) => ({ ...x, id: 'p' + (100412 + i * 37), d: `${['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'][((i * 3) % 28) % 7]} ${1 + (i * 3) % 28} nov` }));
}

/** Ayudas compartidas por las páginas: ciudad, anuncios propios y dibujo. */
function kit(/** @type {any} */ D) {
  const W = /** @type {any} */ (window), g = (/** @type {string} */ k, /** @type {any} */ d) => { try { return JSON.parse(localStorage.getItem('craigslist-1999-' + k) || 'null') || d; } catch (e) { return d; } }, s = (/** @type {string} */ k, /** @type {any} */ v) => { try { localStorage.setItem('craigslist-1999-' + k, JSON.stringify(v)); } catch (e) { /* sin guardar */ } };
  const mine = () => g('mios', []), city = () => +g('ciudad', 0) || 0, all = () => mine().concat(D.P), $ = /** @type {(s:string)=>any} */ (x => document.getElementById(x));
  const el = (/** @type {string} */ t, /** @type {any=} */ o, .../** @type {any[]} */ k) => { const e = Object.assign(document.createElement(t), o || {}); e.append(...k); return e; };
  const row = (/** @type {any} */ x) => el('p', { className: 'ps' }, x.d + ' - ', el('a', { href: '/versions/craigslist-1999/anuncios/?p=' + x.id, textContent: x.t }), el('small', { textContent: ' (' + (x.u < 0 ? 'remoto' : D.C[x.u]) + ') ' }), el('i', { textContent: '<<' + D.K[x.c][0] }));
  W.CL = { g, s, mine, city, all, $, el, row, D, here: (/** @type {any} */ x) => x.u < 0 || x.u === city() }; const c = $('cy'); if (c) c.textContent = D.C[city()];
}
const boot = (/** @type {Portfolio} */ p, /** @type {Function} */ f) => run(kit, { P: posts(p), C: CITY, K: CATS }) + run(f, null);

function home(/** @type {Portfolio} */ p) {
  const P = posts(p), n = (/** @type {string} */ c) => P.filter(x => x.c === c && (x.u < 0 || x.u === 0)).length;
  const col = (/** @type {string} */ k, /** @type {string[]} */ subs) => `<div><h2><a href="${url('anuncios')}?c=${k}">${esc(CATS[k][0])}</a></h2>${subs.map(s => `<a href="${url('anuncios')}?c=${s}">${esc(CATS[s][0])}</a> <small data-n="${s}">(${n(s)})</small><br>`).join('')}</div>`;
  return `${STYLE}<style>.hm{display:grid;grid-template-columns:170px 1fr 150px;gap:14px}.sd{background:#eeeeee;padding:8px;text-align:center}.sd h1{font-size:26px;margin:4px 0 14px;color:#551a8b}.cs{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-content:start}.ci button{display:block;background:none;border:0;color:#0000cc;text-decoration:underline;padding:3px 0}.ci button[aria-pressed=true]{color:#000;font-weight:700;text-decoration:none}@media (max-width:600px){.hm{grid-template-columns:1fr}.ci button{display:inline-block;padding:8px}.cs{grid-template-columns:1fr 1fr}}</style>
<div class="pg"><div class="hm"><div class="sd"><h1>craigslist</h1><p><a href="${url('publicar')}">publicar un anuncio</a></p><p><a href="${url('mejores')}">lo mejor de craigslist</a></p><form action="${url('anuncios')}"><input name="q" size="14" aria-label="buscar en craigslist" placeholder="buscar"> <select name="c" id="sc" aria-label="Categoría"><option value="">todo</option>${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${esc(v[0])}</option>`).join('')}</select> <button>&gt;</button></form><p id="hs"><small></small></p><p><button id="az">un anuncio al azar</button></p><p style="font-size:13px">sin banners.<br>sin fotos en la portada.<br>sin apuro.</p></div>
<main><p class="bar"><b id="cn">medell&iacute;n</b>: lo que hay hoy de <b>${esc(p.profile.name)}</b> y sus vecinos</p><div class="cs">${col('hoj', ['hoj', 'emp'])}${col('ser', ['ser'])}${col('ven', ['ven', 'cam'])}${col('com', ['eve', 'per', 'mis', 'cha'])}</div><h2 style="margin-top:14px">reci&eacute;n puestos</h2><div id="nw">${P.slice(0, 6).map(x => `<p class="ps">${x.d} - <a href="${url('anuncios')}?p=${x.id}">${esc(x.t)}</a></p>`).join('')}</div></main>
<div class="ci"><h2>ciudades</h2>${CITY.map((c, i) => `<button data-u="${i}" aria-pressed="${!i}">${c}</button>`).join('')}<p><small id="cm" role="status"></small></p></div></div>${FOOT}</div>
${boot(p, function () {
    const L = /** @type {any} */ (window).CL, B = document.querySelectorAll('[data-u]');
    const draw = () => { const u = L.city(); L.$('cn').textContent = L.D.C[u]; B.forEach((b, i) => b.setAttribute('aria-pressed', String(i === u))); document.querySelectorAll('[data-n]').forEach((/** @type {any} */ s) => { s.textContent = '(' + L.all().filter((/** @type {any} */ x) => x.c === s.dataset.n && L.here(x)).length + ')'; }); const A = L.all().filter(L.here), v = A.filter((/** @type {any} */ x) => x.u >= 0), w = A.filter((/** @type {any} */ x) => x.u < 0), o = /** @type {any[]} */ ([]); for (let i = 0; i < 4; i++) o.push(v[i], w[(i * 7) % w.length]); L.$('nw').replaceChildren(...o.filter(Boolean).map(L.row)); };
    B.forEach((/** @type {any} */ b) => { b.onclick = () => { L.s('ciudad', +b.dataset.u); draw(); L.$('cm').textContent = ['Clima: aguacero a las 3.', 'Lleva saco. Y otro saco.', 'Aquí empezó otra lista, más famosa.', 'No hay parqueadero.'][+b.dataset.u]; }; });
    L.$('az').onclick = () => { const A = L.all(); location.href = '/versions/craigslist-1999/anuncios/?p=' + A[Math.floor(Math.random() * A.length)].id; }; L.$('sc').onchange = () => { L.$('hs').textContent = 'Buscar solo en: ' + L.$('sc').selectedOptions[0].textContent; }; draw();
  })}`;
}

const anuncios = (/** @type {Portfolio} */ p) => `${head('<span id="ct">todo</span>')}<main><h1 id="h">anuncios</h1><form id="f"><input id="q" size="24" aria-label="buscar"> <select id="c" aria-label="Categoría"><option value="">todo</option>${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${esc(v[0])}</option>`).join('')}</select> <button>buscar</button></form><div id="v">${posts(p).filter(x => x.u < 0).map(x => `<p class="ps">${x.d} - <a href="?p=${x.id}">${esc(x.t)}</a></p>`).join('')}</div></main>${FOOT}</div>
${boot(p, function () {
  const L = /** @type {any} */ (window).CL, el = L.el, $ = L.$, U = new URLSearchParams(location.search), id = U.get('p'), flat = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), K = L.D.K, V = $('v');
  $('q').value = U.get('q') || ''; $('c').value = U.get('c') || ''; const txt = (/** @type {any} */ x) => { if (x.tx) return x.t + ' ' + x.tx; const d = el('div', { innerHTML: x.b }); return x.t + ' ' + d.textContent; };
  const list = () => { const c = $('c').value, q = flat($('q').value.trim()), R = L.all().filter((/** @type {any} */ x) => L.here(x) && (!c || x.c === c || K[x.c][1] === c) && (!q || flat(txt(x)).indexOf(q) >= 0)); $('h').textContent = c ? K[c][0] : 'todos los anuncios'; $('ct').textContent = c ? K[c][0] : 'todo'; V.replaceChildren(...R.map(L.row), el('p', {}, el('small', { textContent: R.length + ' anuncio(s) en ' + L.D.C[L.city()] + '. ' }), R.length ? '' : el('a', { href: '/versions/craigslist-1999/publicar/', textContent: 'Publica el primero.' }))); };
  $('q').oninput = $('c').onchange = list; $('f').onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); list(); };
  const x = id && L.all().find((/** @type {any} */ y) => y.id === id); if (!x) { list(); return; }
  $('f').hidden = true; $('h').textContent = x.t; $('ct').replaceChildren(el('a', { href: '?c=' + x.c, textContent: K[x.c][0] })); document.title = x.t + ' — craigslist'; const me = x.w === 'Iván Santander', own = !!x.tx, m = el('p', { className: 'ms' }); m.setAttribute('role', 'status');
  const b = own ? el('div', {}, ...x.tx.split('\n').map((/** @type {string} */ t) => el('p', { textContent: t }))) : el('div', { innerHTML: x.b }); b.querySelectorAll('[data-q]').forEach((/** @type {any} */ q) => { q.onclick = () => { document.body.classList.remove('sh'); void document.body.offsetWidth; document.body.classList.add('sh'); m.textContent = 'Confirmado. 4,2 en la escala de tintos derramados.'; }; });
  const rp = el('form', { className: 'bx', hidden: true }), ta = el('textarea'); ta.setAttribute('aria-label', 'Tu respuesta'); rp.append(el('p', { textContent: 'Para: anon-' + x.id.replace(/\D/g, '') + '@craigslist (dirección anónima)' }), ta, el('p', {}, el('button', { textContent: 'enviar' })));
  rp.onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); if (!ta.value.trim()) { m.textContent = 'Respondiste con un silencio. Escribe algo.'; ta.focus(); return; } rp.hidden = true; m.textContent = 'Enviado...'; setTimeout(() => { if (me) m.replaceChildren('Este anuncio es de alguien real, así que la respuesta va por donde sí la lee: ', el('a', { href: L.D.li, textContent: 'LinkedIn', target: '_blank', rel: 'noopener noreferrer' }), '.'); else if (own) m.textContent = 'Te respondiste a ti mismo. ¿Todo bien?'; else m.textContent = x.w + ' contestó: «' + ['¿Sigue disponible? Ah, no, ese soy yo.', 'Solo efectivo. Y solo martes.', 'Eres la única persona que ha escrito. Gracias.', 'Ya lo vendí, pero me caíste bien.'][ta.value.length % 4] + '»'; }, 900); };
  const fl = (/** @type {string} */ t, /** @type {()=>void} */ f) => el('button', { type: 'button', textContent: t, onclick: f });
  const acts = el('p', { className: 'fl' }, 'marcar como: ', fl('mal categorizado', () => { m.textContent = 'Gracias. Según tú no iba en «' + K[x.c][0] + '». La comunidad lo está pensando.'; }), fl('spam', () => { m.textContent = me ? 'Marcado. Duele, pero se respeta.' : 'Marcado. Con otras 14 personas igual de bravas, se cae.'; }), fl('para la vitrina', () => { const o = L.g('best', []); if (o.indexOf(x.id) < 0) { o.unshift(x.id); L.s('best', o); } m.replaceChildren('Nominado a ', el('a', { href: '/versions/craigslist-1999/mejores/', textContent: 'lo mejor de craigslist' }), '.'); }));
  V.replaceChildren(el('p', {}, el('small', { textContent: 'Fecha: ' + x.d + ' | De: ' + x.w + ' | Lugar: ' + (x.u < 0 ? 'remoto, desde Medellín' : L.D.C[x.u]) })), el('hr'), b, el('p', {}, el('small', { textContent: 'está bien que otros sitios contacten al autor: ' + (me ? 'sí, con buenas ideas' : 'NO') })), el('hr'), m, el('p', {}, el('button', { type: 'button', textContent: 'responder a este anuncio', onclick: () => { rp.hidden = !rp.hidden; if (!rp.hidden) ta.focus(); } }), ' ', own ? el('button', { type: 'button', textContent: 'borrar mi anuncio', onclick: () => { L.s('mios', L.mine().filter((/** @type {any} */ y) => y.id !== x.id)); location.href = '?c=' + x.c; } }) : ''), rp, acts, el('p', {}, el('a', { href: '?c=' + x.c, textContent: '<< volver a ' + K[x.c][0] })));
}).replace('"K":{', `"li":${js(p.links.linkedin)},"K":{`)}`;

const mejores = (/** @type {Portfolio} */ p) => `${head('para la vitrina')}<main><h1>lo mejor de craigslist</h1><p>Los anuncios que alguien no quiso que se perdieran. Los nominas t&uacute;, desde cualquier anuncio.</p><p><button data-o="0" aria-pressed="true">nominados</button> <button data-o="1" aria-pressed="false">los cl&aacute;sicos de la casa</button></p><div id="v"></div></main>${FOOT}</div>
${boot(p, function () {
  const L = /** @type {any} */ (window).CL, el = L.el, V = L.$('v'), B = document.querySelectorAll('[data-o]'); const pre = (/** @type {any} */ x) => { const d = el('div', { innerHTML: x.b || '' }); return x.tx || d.textContent; };
  const draw = (/** @type {number} */ o) => { B.forEach((b, i) => b.setAttribute('aria-pressed', String(i === o))); const ids = L.g('best', []), R = o ? L.D.P.filter((/** @type {any} */ x) => x.u >= 0) : L.all().filter((/** @type {any} */ x) => ids.indexOf(x.id) >= 0); V.replaceChildren(...R.map((/** @type {any} */ x) => el('div', { className: 'bx' }, L.row(x), el('p', { textContent: pre(x).slice(0, 180) }), o ? '' : el('button', { textContent: 'quitar', onclick: () => { L.s('best', L.g('best', []).filter((/** @type {string} */ i) => i !== x.id)); draw(0); } })))); if (!R.length) V.append(el('p', {}, 'Nadie ha nominado nada. Abre ', el('a', { href: '/versions/craigslist-1999/anuncios/?c=mis', textContent: 'los encuentros fallidos' }), ' y pulsa «para la vitrina» en el que te haga reír.')); };
  B.forEach((b, i) => { /** @type {any} */ (b).onclick = () => draw(i); }); draw(L.g('best', []).length ? 0 : 1);
})}`;

const publicar = (/** @type {Portfolio} */ p) => `${head('publicar')}<main><h1>publicar un anuncio</h1><p>Paso <b id="n">1</b> de 3. Es gratis. El texto es solo texto; las fotos, imag&iacute;natelas.</p><form id="f"><p>&iquest;D&oacute;nde va? <select id="c" aria-label="Categoría">${['mis', 'cam', 'per', 'eve', 'cha', 'hoj'].map(k => `<option value="${k}">${esc(CATS[k][0])}</option>`).join('')}</select> en <select id="u" aria-label="Ciudad">${CITY.map((c, i) => `<option value="${i}">${c}</option>`).join('')}</select></p><p>T&iacute;tulo:<br><input id="t" size="46" maxlength="70" aria-label="Título"></p><p>Anuncio:<br><textarea id="b" maxlength="1200" aria-label="Anuncio"></textarea></p><p><button>continuar</button> <button type="button" id="id">no se me ocurre nada</button></p></form><div id="pv" class="bx" hidden></div><p class="ms" id="m" role="status"></p><h2>tus anuncios</h2><div id="mi"></div></main>${FOOT}</div>
${boot(p, function () {
  const L = /** @type {any} */ (window).CL, $ = L.$, el = L.el; let k = 0; const mine = () => $('mi').replaceChildren(...(L.mine().length ? L.mine().map(L.row) : [el('p', { textContent: 'Todavía ninguno.' })])); mine(); $('u').value = L.city();
  const I = [['mis', 'Me sonreíste desde un banner', 'Decía «clic aquí». Hice clic. Desde entonces nada es igual.'], ['cam', 'Cambio 40 pestañas abiertas por una siesta', 'Todas son importantes. No recuerdo ninguna.'], ['per', 'Perdí la paciencia', 'Fue en una reunión que pudo ser un correo. Es pequeña.']];
  $('id').onclick = () => { const i = I[k++ % I.length]; $('c').value = i[0]; $('t').value = i[1]; $('b').value = i[2]; $('m').textContent = 'Te prestamos este. Cámbiale algo y es tuyo.'; }; $('c').onchange = $('u').onchange = () => { $('m').textContent = 'Va en «' + $('c').selectedOptions[0].textContent + '», ' + $('u').selectedOptions[0].textContent + '.'; };
  $('f').onsubmit = (/** @type {Event} */ e) => {
    e.preventDefault(); const t = $('t').value.trim(), b = $('b').value.trim(); if (!t || !b) { $('m').textContent = 'Falta ' + (t ? 'el anuncio' : 'el título') + '.'; (t ? $('b') : $('t')).focus(); return; } $('n').textContent = '2'; $('f').hidden = true; $('m').textContent = ''; const P = $('pv'); P.hidden = false;
    P.replaceChildren(el('b', { textContent: t }), ...b.split('\n').map((/** @type {string} */ x) => el('p', { textContent: x })), el('button', { textContent: 'editar', onclick: () => { P.hidden = true; $('f').hidden = false; $('n').textContent = '1'; } }), ' ', el('button', { textContent: 'se ve bien', onclick: () => { $('n').textContent = '3'; P.replaceChildren(el('p', { textContent: 'De: robot@craigslist. Asunto: CONFIRMA TU ANUNCIO. Para que un humano lo apruebe, y ese humano eres tú:' }), el('button', { textContent: 'publicar de verdad', onclick: () => { const x = { id: 'm' + Date.now(), c: $('c').value, u: +$('u').value, t, tx: b, w: 'tú', d: new Date().toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' }) }; L.s('mios', [x].concat(L.mine())); L.s('ciudad', x.u); mine(); P.hidden = true; $('f').hidden = false; $('t').value = $('b').value = ''; $('n').textContent = '1'; $('m').replaceChildren('Publicado: ', el('a', { href: '/versions/craigslist-1999/anuncios/?p=' + x.id, textContent: t }), '. Ya sale en la portada de ' + L.D.C[x.u] + '.'); } })); } }));
  };
})}`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'craigslist-1999',
  title: 'craigslist (1999) — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `craigslist: ${n}`, body: home(p) },
      { path: 'anuncios', title: `craigslist: anuncios — ${n}`, body: anuncios(p) },
      { path: 'mejores', title: `lo mejor de craigslist — ${n}`, body: mejores(p) },
      { path: 'publicar', title: `craigslist: publicar — ${n}`, body: publicar(p) },
    ];
  },
};
