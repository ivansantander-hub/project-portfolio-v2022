// @ts-check
/**
 * «Subastas en línea, 1997» — MULTIPÁGINA. Homenaje a los remates de los noventa
 * (AuctionWeb, que en septiembre de 1997 pasó a llamarse eBay). El logotipo
 * está redibujado en SVG. Hay puja máxima
 * automática, reloj de verdad, rivales ficticios y comentarios de reputación. Se
 * subastan los casos y los proyectos.
 *
 * Fuentes: cronología de ebayinc.com y Wikipedia («eBay»).
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/ebay-1997/';
const url = (/** @type {string} */ path) => (path ? `${BASE}${path}/` : BASE);
const js = (/** @type {unknown} */ o) => JSON.stringify(o).replace(/</g, '\\u003c');
const run = (/** @type {Function} */ f, /** @type {unknown} */ d) => `<script>(${f})(${js(d)})</script>`;

const STYLE = `<style>
body{background:#fff;color:#000;font:15px/1.3 "Times New Roman",Times,serif;margin:8px;overflow-wrap:break-word}a{color:#00f}a:visited{color:#639}
main,.hd,footer{max-width:760px;margin:0 auto}h1{font-size:24px;margin:10px 0}h2{font:700 15px Arial,Helvetica,sans-serif;background:#666699;color:#fff;margin:16px 0 6px;padding:4px 8px}
.hd{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.hd svg{width:170px;height:62px;flex:none}.hd nav{font:12px/1.9 Arial,Helvetica,sans-serif;flex:1;min-width:240px;background:#cccccc;border:1px solid #808080;padding:3px 8px}.hd nav b{color:#900}
table{border-collapse:collapse;width:100%}th{font:700 12px Arial,sans-serif;background:#cccccc;text-align:left;padding:4px 6px;border-bottom:2px solid #808080}td{padding:5px 6px;vertical-align:top;border-bottom:1px solid #ddd}tr:nth-child(even) td{background:#efefef}.n{text-align:right;white-space:nowrap}
button,input,select{font:14px Arial,Helvetica,sans-serif}button{background:#d4d0c8;border:2px outset #eee;padding:4px 10px;cursor:pointer}button:active{border-style:inset}input[type=text]{border:2px inset #ddd;padding:3px}
.red{color:#c00;font-weight:700}.sm{font:12px Arial,sans-serif}.ms{border:2px solid #090;background:#efe;padding:6px 10px;margin:8px 0}.ms:empty{display:none}.ms.no{border-color:#c00;background:#fee}
.two{display:grid;grid-template-columns:230px 1fr;gap:18px}.ic{width:16px;height:16px;vertical-align:-3px}.pic{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0}.pic img{height:260px;max-width:100%;object-fit:cover;object-position:top;border:1px solid #000}.pic.one img{width:min(440px,100%)}
.kv td:first-child{background:#ddd;font-weight:700;width:120px}.kv td{border:1px solid #fff;background:#efefef}footer{border-top:1px solid #996;margin-top:22px;padding-top:8px;font:12px/1.4 Arial,sans-serif}[hidden]{display:none!important}
@media (max-width:620px){.two{grid-template-columns:1fr}.hd nav{line-height:2.3}td,th{padding:6px 4px}.sk{display:none}a{line-height:1.6}button{padding:8px 12px}}
</style>`;

const LOGO = `<a href="${BASE}" aria-label="eBay, portada"><svg viewBox="0 0 170 62" aria-hidden="true"><g font-family="Arial,Helvetica,sans-serif" font-weight="700" style="mix-blend-mode:multiply"><text x="4" y="46" font-size="56" fill="#e53238">e</text><text x="32" y="50" font-size="60" fill="#0064d2">B</text><text x="72" y="46" font-size="56" fill="#f5af02">a</text><text x="102" y="46" font-size="56" fill="#86b817">y</text></g></svg></a>`;
const head = `<div class="hd">${LOGO}<nav aria-label="eBay"><a href="${BASE}">Inicio</a> | <a href="${url('listado')}">Remates</a> | <a href="${url('listado')}?v=mias">Mis pujas</a> | <a href="${url('vendedor')}">Vendedor</a> | <a href="${url('vendedor')}#feedback">Comentarios</a> | <a href="${url('cafe')}">The eBay Cafe</a> | <a href="/versions/">Todas las versiones</a><br>Plata de mentiras en tu bolsillo: <b id="mo">$500.00</b></nav></div>`;
const FOOT = `<footer>Recreaci&oacute;n de eBay en 1997, sin relaci&oacute;n con la marca. Empez&oacute; en 1995 como AuctionWeb y cambi&oacute; de nombre en septiembre de 1997. Los precios, los pujadores y sus comentarios son inventados; no se vende nada. Tus pujas se quedan en tu navegador.<br><a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer>`;

/** Estrella de reputación (la amarilla llega con 10 puntos) y gafas de recién llegado. */
const star = `<svg class="ic" viewBox="0 0 16 16" role="img" aria-label="estrella amarilla"><path d="M8 1l2 5h5l-4 3.500 1.500 5.500L8 11.500 3.500 15 5 9.500 1 6h5z" fill="#fc0" stroke="#960"/></svg>`;
const shades = `<svg class="ic" viewBox="0 0 16 16" role="img" aria-label="gafas de recién llegado"><path d="M0 5h16v2h-1c0 3-1 4-3 4s-3-1-3-4H7c0 3-1 4-3 4S1 10 1 7H0z"/></svg>`;

/** Descripciones de vendedor de 1997; los datos vienen del portafolio. */
const PITCH = ['L@@K!!! ', 'RARO!! ', 'NUEVO EN SU CAJA: ', 'Vintage, ', 'SIN RESERVA!! ', '1 dueño: '];
const lots = (/** @type {Portfolio} */ p) => [
  ...p.cases.map(c => ({ id: c.slug, t: `${c.name}, ${c.meta}`, c: 'casos', d: c.description, w: c.stack, im: c.media.images, u: c.link ? c.link.href : '', ul: c.link ? c.link.label : '' })),
  ...p.projects.map(r => ({ id: r.slug, t: r.title === r.short ? r.title : `${r.short}. ${r.title}`, c: 'propios', d: r.note + '.', w: /** @type {string[]} */ ([]), im: /** @type {import('../portfolio.types.d.ts').MediaImage[]} */ ([]), u: projectUrl(r), ul: 'Ver el proyecto completo' })),
].map((l, i) => ({ ...l, t: (i % 3 ? '' : PITCH[(i / 3) % PITCH.length]) + l.t, no: 4117203 + i * 7919, sp: [1, 5, 9.99, 0.25, 12][i % 5] }));

/** Motor de subastas: vive en el navegador y se comparte entre páginas. */
function engine(/** @type {any[]} */ L) {
  const W = /** @type {any} */ (window), KEY = 'ebay-1997-subastas', BOTS = [['tornillo_feliz', 34], ['abuela_modem', 112], ['lord_floppy', 17], ['pixel_perdido', 8], ['coleccionista_z', 61], ['robotina97', 3]];
  /** @type {any} */ let S = null; try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { /* mercado nuevo */ }
  const open = (/** @type {any} */ l, /** @type {number} */ i, /** @type {number} */ mins) => ({ e: Date.now() + mins * 6e4, p: l.sp, b: '', m: 0, h: /** @type {any[]} */ ([]), i });
  if (!S || !S.l) { S = { l: {}, won: [], cash: 500 }; L.forEach((l, i) => { S.l[l.id] = open(l, i, 1.4 + (i * 2.7) % 24); }); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin guardar */ } }, inc = (/** @type {number} */ x) => x < 5 ? 0.25 : x < 25 ? 0.5 : x < 100 ? 1 : 2.5, min = (/** @type {any} */ a) => a.b ? a.p + inc(a.p) : a.p;
  const bid = (/** @type {string} */ id, /** @type {string} */ who, /** @type {number} */ max) => {
    const a = S.l[id]; if (max < min(a) && a.b !== who) return 'baja'; if (a.b === who) { a.m = Math.max(a.m, max); save(); return 'sube'; }
    if (!a.b) { a.b = who; a.m = max; a.h.unshift([who, a.p, Date.now()]); } else if (max > a.m) { a.p = Math.min(max, a.m + inc(a.m)); a.b = who; a.m = max; a.h.unshift([who, a.p, Date.now()]); } else { a.h.unshift([who, max, Date.now()]); a.p = Math.min(a.m, max + inc(max)); a.h.unshift([a.b, a.p, Date.now()]); save(); return 'superada'; }
    save(); return 'gana';
  };
  const bot = (/** @type {string} */ id) => { const a = S.l[id], c = BOTS.filter(b => b[0] !== a.b), b = c[Math.floor(Math.random() * c.length)]; if (a.p < 90) bid(id, String(b[0]), Math.round((min(a) + Math.random() * 6) * 100) / 100); };
  if (!S.go) { S.go = 1; L.forEach((l, i) => { for (let k = 0; k < i % 4; k++) bot(l.id); }); }
  const ev = /** @type {Function[]} */ ([]);
  const tick = () => {
    const n = Date.now(); let note = '';
    L.forEach((l, i) => { const a = S.l[l.id] || (S.l[l.id] = open(l, i, 6)), left = a.e - n; if (left <= 0) { if (a.b === 'visitante') { S.won.unshift({ id: l.id, p: a.p, t: n }); S.cash = Math.max(0, Math.round((S.cash - a.p) * 100) / 100); note = '¡Ganaste «' + l.t + '» por $' + a.p.toFixed(2) + '! Está en «Mis pujas».'; } S.l[l.id] = open(l, i, 4 + Math.random() * 20); } else if (left < 9000 && a.b === 'visitante' && !a.s) { a.s = 1; if (Math.random() < 0.45) { bid(l.id, 'francotirador_00', a.p + 9); note = 'francotirador_00 entró en el último segundo por «' + l.t + '». Eso ya tenía nombre: sniping.'; } } });
    if (Math.random() < 0.16) bot(L[Math.floor(Math.random() * L.length)].id); save(); const mo = document.getElementById('mo'); if (mo) mo.textContent = '$' + S.cash.toFixed(2); ev.forEach(f => f(note));
  };
  setInterval(tick, 1000); const left = (/** @type {number} */ e) => { const s = Math.max(0, Math.round((e - Date.now()) / 1000)); return s > 59 ? Math.floor(s / 60) + ' min ' + s % 60 + ' s' : s + ' s'; };
  W.EB = { S, L, bid, min, left, save, on: (/** @type {Function} */ f) => ev.push(f), $: (/** @type {string} */ s) => document.getElementById(s), money: (/** @type {number} */ x) => '$' + x.toFixed(2), rate: Object.fromEntries(BOTS) }; tick();
}
const small = (/** @type {Portfolio} */ p) => lots(p).map(l => ({ id: l.id, t: l.t, c: l.c, sp: l.sp, no: l.no, u: l.u }));
const page = (/** @type {Portfolio} */ p, /** @type {string} */ b, /** @type {Function} */ f, /** @type {unknown=} */ d) => `${STYLE}${head}<main>${b}</main>${FOOT}${run(engine, small(p))}${run(f, d ?? null)}`;

const home = (/** @type {Portfolio} */ p) => page(p, `<h1>Se va, se va... &iexcl;se fue!</h1>
<p>Hoy se remata el trabajo de <b>${esc(p.profile.name)}</b>, ${esc(p.profile.roleFull)}. Puja con plata de mentiras contra gente que tampoco existe. Si ganas, te llevas el caso.</p><p class="ms" id="ms" role="status" hidden></p>
<div class="two"><div><h2>Bodega</h2><p><a href="${url('listado')}?c=casos">${esc(p.copy.casesTitle)}</a> (${p.cases.length})<br><a href="${url('listado')}?c=propios">${esc(p.copy.projectsTitle)}</a> (${p.projects.length})<br><a href="${url('vendedor')}#stack">Herramientas</a> (${p.stackGroups.reduce((n, g) => n + g.items.length, 0)})<br><a href="${url('vendedor')}#pasatiempos">Hobbies</a> (${p.hobbies.length})<br><a href="${url('cafe')}">Chisme</a> (sin contar)</p>
<h2>Buscar</h2><form action="${url('listado')}"><input type="text" name="q" size="16" aria-label="Buscar en los títulos" placeholder="salud, IA, 3D"> <button>buscar</button></form>
<h2>&iquest;C&oacute;mo funciona?</h2><p>Escribes tu m&aacute;ximo en secreto. eBay puja por ti, de a poquito, solo lo necesario para ir ganando. <button id="ej">Ver un ejemplo</button></p><p id="ex" class="sm" role="status"></p></div>
<div><h2>Los que est&aacute;n por caer</h2><p class="sm">Lo que se cierra primero. El reloj corre de verdad.</p><table><thead><tr><th>Lote</th><th class="n">Va en</th><th class="n sk">Pujas</th><th class="n">Cierra en</th></tr></thead><tbody id="g"></tbody></table><h2>En n&uacute;meros</h2><p id="st"></p></div></div>`, function () {
  const E = /** @type {any} */ (window).EB, $ = E.$; let k = 0;
  const draw = (/** @type {string} */ note) => { const T = E.L.slice().sort((/** @type {any} */ a, /** @type {any} */ b) => E.S.l[a.id].e - E.S.l[b.id].e).slice(0, 7), g = $('g'); g.textContent = ''; T.forEach((/** @type {any} */ l) => { const a = E.S.l[l.id], r = document.createElement('tr'), x = document.createElement('a'); x.href = '/versions/ebay-1997/articulo/?i=' + l.id; x.textContent = l.t; const c = [x, E.money(a.p), a.h.length || '-', E.left(a.e)]; c.forEach((v, i) => { const d = document.createElement('td'); d.append(v); if (i) d.className = 'n' + (i === 2 ? ' sk' : '') + (i === 3 && a.e - Date.now() < 6e4 ? ' red' : ''); r.append(d); }); g.append(r); }); const n = E.L.reduce((/** @type {number} */ s, /** @type {any} */ l) => s + E.S.l[l.id].h.length, 0); $('st').textContent = E.L.length + ' artículos en venta ahora mismo, en 2 categorías, con ' + n + ' pujas.'; if (note) { $('ms').hidden = false; $('ms').textContent = note; } };
  E.on(draw); draw('');
  $('ej').onclick = () => { const s = ['abuela_modem va ganando en $5. Tú dices «hasta $20».', 'eBay sube a $5.50 en tu nombre. Nadie sabe que llegarías a 20.', 'lord_floppy pone $12. eBay contesta $12.50 por ti y él se va a llorar.', 'Se cierra. Pagas $12.50, no 20. Fin.']; $('ex').textContent = (k % 4 + 1) + '. ' + s[k++ % 4]; };
});

const listado = (/** @type {Portfolio} */ p) => page(p, `<h1>Remates</h1><form id="f"><input type="text" id="q" size="22" aria-label="Buscar"> <select id="c" aria-label="Categoría"><option value="">Todas las categor&iacute;as</option><option value="casos">${esc(p.copy.casesTitle)}</option><option value="propios">${esc(p.copy.projectsTitle)}</option></select> <button>buscar</button></form>
<p class="sm" id="tb">${[['', 'Todos'], ['pronto', 'Los que se acaban'], ['caras', 'Los más caros'], ['mias', 'Mis pujas']].map(([v, t]) => `<button data-v="${v}" aria-pressed="false">${t}</button>`).join(' ')}</p><p class="ms" id="ms" role="status"></p><p class="sm" id="cp"></p>
<table><thead><tr><th class="sk">Lote</th><th>Qu&eacute; es</th><th class="n">Va en</th><th class="n sk">Pujas</th><th class="n">Cierra en</th></tr></thead><tbody id="g"></tbody></table><div id="w"></div>`, function () {
  const E = /** @type {any} */ (window).EB, $ = E.$, U = new URLSearchParams(location.search), flat = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); let v = U.get('v') || ''; $('q').value = U.get('q') || ''; $('c').value = U.get('c') || '';
  const B = document.querySelectorAll('[data-v]');
  const link = (/** @type {any} */ l) => { const x = document.createElement('a'); x.href = '/versions/ebay-1997/articulo/?i=' + l.id; x.textContent = l.t; return x; };
  const draw = (/** @type {string} */ note) => {
    if (typeof note === 'string' && note) $('ms').textContent = note; B.forEach((/** @type {any} */ b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
    let T = E.L.filter((/** @type {any} */ l) => (!$('c').value || l.c === $('c').value) && flat(l.t).indexOf(flat($('q').value.trim())) >= 0 && (v !== 'mias' || E.S.l[l.id].h.some((/** @type {any} */ h) => h[0] === 'visitante')));
    if (v === 'pronto') T = T.slice().sort((/** @type {any} */ a, /** @type {any} */ b) => E.S.l[a.id].e - E.S.l[b.id].e); if (v === 'caras') T = T.slice().sort((/** @type {any} */ a, /** @type {any} */ b) => E.S.l[b.id].p - E.S.l[a.id].p);
    const cp = T.length + ' artículos, ' + $('c').selectedOptions[0].textContent + '. Orden: ' + ({ pronto: 'los que se cierran primero', caras: 'del más caro al más barato', mias: 'solo donde pujaste' }[/** @type {'mias'} */ (v)] || 'como llegaron a la bodega') + '.'; if ($('cp').textContent !== cp) $('cp').textContent = cp;
    const g = $('g'); g.textContent = ''; T.forEach((/** @type {any} */ l) => { const a = E.S.l[l.id], r = document.createElement('tr'); [String(l.no), link(l), E.money(a.p), a.h.length || '-', E.left(a.e)].forEach((c, i) => { const d = document.createElement('td'); d.append(c); d.className = i === 1 ? '' : 'n' + (i === 0 || i === 3 ? ' sk' : '') + (i === 4 && a.e - Date.now() < 6e4 ? ' red' : ''); if (i === 1 && a.b === 'visitante') { const s = document.createElement('span'); s.className = 'red'; s.textContent = ' (vas ganando)'; d.append(s); } r.append(d); }); g.append(r); });
    if (!T.length) { const r = document.createElement('tr'), d = document.createElement('td'); d.colSpan = 5; d.textContent = v === 'mias' ? 'Todavía no has pujado por nada. Anímate, la plata es de mentiras.' : 'Nada por aquí. Ni en el mercado de las pulgas se consigue.'; r.append(d); g.append(r); }
    const w = $('w'); w.textContent = ''; if (v === 'mias' && E.S.won.length) { const h = document.createElement('h2'); h.textContent = 'Lo que has ganado'; w.append(h); E.S.won.forEach((/** @type {any} */ o) => { const l = E.L.find((/** @type {any} */ x) => x.id === o.id); if (!l) return; const q = document.createElement('p'), a = document.createElement('a'); a.href = l.u || '/versions/ebay-1997/articulo/?i=' + l.id; a.textContent = 'Reclamar el premio'; q.append(l.t + ', ' + E.money(o.p) + '. ', a); w.append(q); }); }
  };
  E.on(draw); draw(''); B.forEach((/** @type {any} */ b) => { b.onclick = () => { v = b.dataset.v; draw(''); }; }); $('q').oninput = $('c').onchange = () => draw(''); $('f').onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); draw(($('q').value.trim() ? 'Búsqueda: «' + $('q').value.trim() + '».' : 'Mostrando todo.')); };
});

const articulo = (/** @type {Portfolio} */ p) => page(p, `<h1 id="tt">${esc(lots(p)[0].t)}</h1><p class="sm">Lote <span id="no">${lots(p)[0].no}</span></p>
<p class="ms" id="ms" role="status"></p><table class="kv"><tbody>
<tr><td>Va en</td><td><b id="pr"></b></td></tr><tr><td>Pujas</td><td><span id="nb"></span> <button id="bh" aria-expanded="false">ver qui&eacute;nes</button></td></tr><tr><td>Le quedan</td><td id="tl"></td></tr><tr><td>Vende</td><td><a href="${url('vendedor')}">ivansantander</a> (<a href="${url('vendedor')}#feedback">comentarios</a>) ${star}</td></tr><tr><td>Va ganando</td><td id="hb"></td></tr><tr><td>Queda en</td><td>${esc(p.profile.locationShort)}</td></tr><tr><td>Se paga con</td><td>Giro postal, cheque o un buen caf&eacute;</td></tr></tbody></table><div id="hs" hidden></div>
<h2>Lo que dice el vendedor</h2>${lots(p).map((l, i) => `<div data-i="${l.id}"${i ? ' hidden' : ''}>${l.im.length ? `<div class="pic${l.im.length > 1 ? '' : ' one'}">${l.im.map(m => `<img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy">`).join('')}</div>` : ''}<p>${esc(l.d)}</p>${l.w.length ? `<p>Materiales: ${esc(l.w.join(', '))}.</p>` : ''}<p>Estado: bien cuidado. No acepto devoluciones, acepto <i>pull requests</i>. ${l.u ? `<a href="${esc(l.u)}"${l.u[0] === '/' ? '' : ' target="_blank" rel="noopener noreferrer"'}>${esc(l.ul)}</a>` : ''}</p></div>`).join('')}
<h2>Pujar</h2><form id="f"><p>Tu puja m&aacute;xima: $ <input type="text" id="mx" size="8" inputmode="decimal" aria-label="Tu puja máxima"> <button id="go">revisar puja</button></p><p class="sm">Puja m&iacute;nima: <b id="mi"></b>. Entraste como <b>visitante</b> ${shades}. eBay puja por ti hasta tu m&aacute;ximo.</p></form>
<p><button id="nx">Siguiente art&iacute;culo &gt;&gt;</button> <button id="aq">Preguntarle al vendedor</button></p><p id="an" role="status"></p>`, function () {
  const E = /** @type {any} */ (window).EB, $ = E.$; let id = new URLSearchParams(location.search).get('i') || '', stage = 0, qn = 0; if (!E.S.l[id]) id = E.L[0].id;
  const msg = (/** @type {string} */ t, no = false) => { $('ms').textContent = t; $('ms').className = 'ms' + (no ? ' no' : ''); };
  let was = '';
  const draw = (/** @type {string} */ note) => {
    const a = E.S.l[id], l = E.L.find((/** @type {any} */ x) => x.id === id); if ($('no').textContent !== String(l.no)) { $('tt').textContent = l.t; $('no').textContent = l.no; } document.querySelectorAll('[data-i]').forEach((/** @type {any} */ x) => { x.hidden = x.dataset.i !== id; });
    $('pr').textContent = E.money(a.p) + (a.b ? '' : ' (nadie ha pujado)'); $('nb').textContent = a.h.length; $('tl').textContent = E.left(a.e); $('tl').className = a.e - Date.now() < 6e4 ? 'red' : ''; $('hb').textContent = a.b ? a.b + (a.b === 'visitante' ? ' (¡eres tú!)' : ' (' + (E.rate[a.b] || 1) + ')') : 'nadie todavía'; $('mi').textContent = E.money(E.min(a));
    if (was === 'visitante' && a.b && a.b !== 'visitante') msg('Te superaron: ' + a.b + ' va ganando. ¿Vas a dejar eso así?', true); was = a.b; if (typeof note === 'string' && note) msg(note, /francotirador/.test(note));
    if (!$('hs').hidden) { const t = document.createElement('table'); a.h.forEach((/** @type {any} */ h) => { const r = document.createElement('tr'); [h[0], E.money(h[1]), new Date(h[2]).toLocaleTimeString('es-CO')].forEach(x => { const d = document.createElement('td'); d.textContent = x; r.append(d); }); t.append(r); }); $('hs').replaceChildren(a.h.length ? t : 'Nadie ha pujado. Eres libre de empezar.'); }
  };
  E.on(draw); draw('');
  $('bh').onclick = () => { $('hs').hidden = !$('hs').hidden; $('bh').setAttribute('aria-expanded', String(!$('hs').hidden)); draw(''); };
  const reset = () => { stage = 0; $('go').textContent = 'revisar puja'; }; $('mx').oninput = () => { reset(); const x = parseFloat($('mx').value.replace(',', '.')); $('mi').textContent = E.money(E.min(E.S.l[id])); if (!isNaN(x) && x > 200) msg('$' + x + '... ¿seguro que no se te fue un cero?', true); };
  $('f').onsubmit = (/** @type {Event} */ e) => {
    e.preventDefault(); const x = Math.round(parseFloat($('mx').value.replace(',', '.')) * 100) / 100, a = E.S.l[id];
    if (isNaN(x)) { msg('Escribe un número, así: ' + (E.min(a) + 3).toFixed(2), true); $('mx').focus(); return; } if (x > E.S.cash) { msg('No te alcanza: te quedan ' + E.money(E.S.cash) + ' de mentiras.', true); return; } if (x < E.min(a) && a.b !== 'visitante') { msg('Muy poquito. Lo mínimo es ' + E.money(E.min(a)) + '.', true); return; }
    if (!stage) { stage = 1; $('go').textContent = 'pujar ya'; msg('Revisa: tu máximo es ' + E.money(x) + '. Una puja es un contrato. Pulsa «pujar ya».'); return; } reset(); const r = E.bid(id, 'visitante', x); $('mx').value = ''; draw('');
    msg({ gana: '¡Vas ganando! Quédate a mirar el reloj: hay gente que espera al último segundo.', superada: 'Te superaron de inmediato: el otro tenía un máximo más alto. Sube.', sube: 'Ya ibas ganando. Subimos tu máximo en secreto.', baja: 'Se te adelantaron mientras pensabas. Sube un poco.' }[/** @type {'gana'} */ (r)], r === 'superada' || r === 'baja');
  };
  $('nx').onclick = () => { const i = E.L.findIndex((/** @type {any} */ l) => l.id === id); id = E.L[(i + 1) % E.L.length].id; was = ''; reset(); msg(''); history.replaceState(null, '', '?i=' + id); draw(''); scrollTo(0, 0); };
  $('aq').onclick = () => { $('an').textContent = ['P: ¿Funciona? R: En mi máquina sí. Pruébalo en la tuya.', 'P: ¿Trae manual? R: Trae decisiones por escrito, que es mejor.', 'P: ¿Lo deja en la mitad? R: La migración es por partes; el precio no.', 'P: ¿Se puede hablar con el vendedor? R: Sí, por LinkedIn. El enlace está en su página.'][qn++ % 4]; };
});

const vendedor = (/** @type {Portfolio} */ p) => page(p, `<h1>El vendedor: ivansantander ${star}</h1><p>${esc(p.profile.name)}, ${esc(p.profile.roleFull)}. ${esc(p.profile.location)}. ${esc(p.profile.lead)}</p><p>${p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>')}</p>
<h2>${esc(p.copy.experienceTitle)} (due&ntilde;os anteriores)</h2><table><thead><tr><th>D&oacute;nde</th><th>Cu&aacute;ndo</th><th>Qu&eacute;</th></tr></thead><tbody>${p.experience.map(j => `<tr><td><b>${esc(j.org)}</b></td><td>${esc(j.period)}</td><td>${j.roles.map(r => `<b>${esc(r.title)}</b> ${esc(r.desc)}`).join('<br>')}</td></tr>`).join('')}</tbody></table>
<h2>Condiciones de venta</h2><ol>${[...p.waysOfWorking, ...p.leadership].map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ol>
<h2 id="stack">${esc(p.copy.stackTitle)}</h2><p>${p.stackGroups.map(g => `<b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}`).join('<br>')}</p><h2 id="pasatiempos">${esc(p.copy.hobbiesTitle)}</h2><p>${p.hobbies.map(h => `<b>${esc(h.title)}.</b> ${esc(h.desc)}`).join('<br>')}</p>
<h2>${esc(p.copy.contactTitle)}</h2><p>${esc(p.copy.contactBody)} <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> | <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
<h2 id="feedback">Lo que dicen de &eacute;l</h2><p class="sm">Comentarios de personajes inventados. Los de personas de verdad est&aacute;n en LinkedIn.</p><table><tbody id="fb">${[['abuela_modem', 112, 'Bien', 'A+++++ RAPIDO!!! El paquete lleg&oacute; antes que la p&aacute;gina.'], ['tornillo_feliz', 34, 'Bien', 'Bien empacado. Inclu&iacute;a el plan de vuelta atr&aacute;s.'], ['lord_floppy', 17, 'Regular', 'No cupo en mi disquete. Culpa m&iacute;a.'], ['robotina97', 3, 'Bien', 'BIP. RECOMENDADO. BIP.'], ['pixel_perdido', 8, 'Queja', 'Quer&iacute;a que se quejara el vendedor, pero contest&oacute; con dos opciones y sus costos.']].map(([u, n, k, t]) => `<tr><td><b>${u}</b> (${n})</td><td style="color:${k === 'Bien' ? '#080' : k === 'Regular' ? '#555' : '#c00'}">${k}</td><td>${t}</td></tr>`).join('')}</tbody></table>
<form id="f"><p><select id="k" aria-label="Tipo de comentario"><option>Bien</option><option>Regular</option><option>Queja</option></select> <input type="text" id="t" maxlength="80" size="38" aria-label="Tu comentario" placeholder="80 letras, sin emojis: no existen"> <button>dejar comentario</button></p></form><p class="ms" id="ms" role="status"></p>`, function () {
  const E = /** @type {any} */ (window).EB, $ = E.$; let F = /** @type {any[]} */ ([]); try { F = JSON.parse(localStorage.getItem('ebay-1997-feedback') || '[]'); } catch (e) { /* nada */ }
  const add = (/** @type {any} */ f) => { const r = document.createElement('tr'); ['visitante (0)', f[0], f[1]].forEach(x => { const d = document.createElement('td'); d.textContent = x; r.append(d); }); $('fb').prepend(r); }; F.forEach(add);
  $('k').onchange = () => { $('ms').textContent = $('k').value === 'Queja' ? 'Una queja es para siempre. Bueno, hasta que borres los datos del navegador.' : 'Tipo: ' + $('k').value + '.'; };
  $('f').onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); if (!E.S.won.length) { $('ms').textContent = 'Solo comenta quien ha ganado algo. Ve a los Remates, gana una subasta y vuelve.'; return; } const t = $('t').value.trim(); if (!t) { $('ms').textContent = 'Escribe algo. «A+++» es un clásico.'; return; } const f = [$('k').value, t]; F.push(f); try { localStorage.setItem('ebay-1997-feedback', JSON.stringify(F)); } catch (x) { /* sin guardar */ } add(f); $('t').value = ''; $('ms').textContent = 'Publicado en la primera fila (de tu navegador).'; };
});

const cafe = (/** @type {Portfolio} */ p) => page(p, `<h1>The eBay Cafe</h1><p>El tablero donde los pujadores toman tinto y comentan. Los mensajes nuevos van arriba.</p><form id="f"><p><input type="text" id="t" size="40" maxlength="160" aria-label="Tu mensaje" placeholder="&iquest;Alguien sabe qui&eacute;n es francotirador_00?"> <button>Decirlo</button> <button type="button" id="r">Seguir escuchando</button></p></form><div id="b" aria-live="polite"></div>`, function (/** @type {string[]} */ N) {
  const $ = /** @type {any} */ (window).EB.$, W = ['tornillo_feliz', 'coleccionista_z', 'robotina97', 'francotirador_00', 'abuela_modem', 'lord_floppy', 'tornillo_feliz', 'pixel_perdido', 'coleccionista_z'], T = ['Vengo por ' + N[0] + ' y salgo con un tostador. Siempre igual.', '¿Alguien más colecciona sistemas en producción? Yo tengo dos sin documentar.', 'BIP. TINTO SERVIDO. BIP.', 'Yo no hice nada. Solo pujé cuando faltaban 4 segundos.', 'Mi nieto dice que ' + N[1] + ' se lee en una tarde.', 'Se me fue la conexión y perdí ' + N[2] + ' por 25 centavos. No quiero hablar de eso.', '¿El vendedor contesta? Sí, y por escrito.', 'Cambio una estrella amarilla por dos disquetes.', 'Pregunta seria: ¿' + N[3] + ' cabe en mi sala?'];
  let i = 0; const add = (/** @type {string} */ w, /** @type {string} */ t) => { const d = document.createElement('p'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = w; s.className = 'sm'; s.textContent = ' ' + new Date().toLocaleTimeString('es-CO') + ' '; d.append(b, s, document.createElement('br'), t); $('b').prepend(d); while ($('b').children.length > 14) $('b').lastChild.remove(); };
  const bot = () => { add(W[i % W.length], T[i % T.length]); i++; }; bot(); bot(); bot(); $('r').onclick = bot;
  $('f').onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); const t = $('t').value.trim(); if (!t) { add('robotina97', 'BIP. MENSAJE VACÍO DETECTADO. TE ENTIENDO. BIP.'); return; } add('visitante', t); $('t').value = ''; setTimeout(() => { add(/franco|sniper/i.test(t) ? 'francotirador_00' : ['abuela_modem', 'lord_floppy', 'pixel_perdido'][Math.floor(Math.random() * 3)], /franco|sniper/i.test(t) ? 'Buenas. Escuché mi nombre con 4 segundos de anticipación.' : /iv[aá]n|vendedor/i.test(t) ? 'El vendedor es buena gente. Está en «Vendedor», con toda su historia.' : /\?/.test(t) ? 'Buena pregunta. Le voy a decir a mi módem.' : 'Totalmente de acuerdo. ¿Ya viste lo que se cierra en un minuto?'); }, 1200); };
}, p.projects.slice(0, 4).map(r => r.short));

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'ebay-1997',
  title: 'eBay (1997) — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `eBay: remates en línea — ${n}`, body: home(p) },
      { path: 'articulo', title: `eBay: lote — ${n}`, body: articulo(p) },
      { path: 'listado', title: `eBay: remates — ${n}`, body: listado(p) },
      { path: 'vendedor', title: `eBay: el vendedor — ${n}`, body: vendedor(p) },
      { path: 'cafe', title: `The eBay Cafe — ${n}`, body: cafe(p) },
    ];
  },
};
