// @ts-check
/**
 * «reddit 2005» — MULTIPÁGINA. La portada temprana, calcada de la captura de 2005 que
 * conserva Wikipedia (File:Reddit screenshot 2005.png): Verdana diminuta, barra celeste
 * con hot/new/top/stats, aviso amarillo y la lista numerada con flechas. Votar reordena.
 * Fuentes: Wikipedia (Reddit y Timeline of Reddit): abrió en junio de 2005 con usuarios
 * inventados por sus fundadores para no verse vacío; los comentarios llegaron en
 * diciembre de 2005 y los subreddits, en 2008 (por eso aquí no hay).
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
const BASE = '/versions/reddit-2005/';
const J = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
const u = (/** @type {string} */ s) => (s ? `${BASE}${s}/` : BASE);
const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}"${/^http/.test(h) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(t)}</a>`;

/** Usuarios inventados. En 2005 los fundadores hicieron lo mismo. */
const US = ['lisp_o_nada', 'gato_recursivo', 'macro_de_madrugada', 'señora_del_punto_y_coma', 'cafe_sin_java', 'usuario_falso_7', 'primera_vez_aqui', 'karma_de_segunda'];

/** Los enlaces. `k`: hilo de comentarios [usuario, html, respuestas]. El dato real siempre lo da «ivan». */
function posts(/** @type {Portfolio} */ p) {
  const q = (/** @type {number} */ i, /** @type {string} */ t, /** @type {any[]} */ r = []) => [US[i % 8], esc(t), r], A = (/** @type {string} */ h, /** @type {any[]} */ r = []) => ['ivan', h, r];
  const list = (/** @type {any[]} */ l) => l.map(x => `<b>${esc(x.title)}</b> ${esc(x.desc)}`);
  const W = list(p.waysOfWorking), L = list(p.leadership);
  /** @type {any[]} */
  const O = [];
  const add = (/** @type {string} */ id, /** @type {string} */ t, /** @type {string} */ d, /** @type {string} */ l, /** @type {any[]} */ k) => O.push({ id, t, d, l, k });
  add('yo', `${p.profile.name}: ${p.profile.statement}`, 'ivansantander.com', '#todo', [q(0, '¿Y este quién es?', [A(`${esc(p.profile.lead)}<br>${esc(p.profile.location)}.`, [q(3, 'Gracias por usar tildes.')])]), q(2, 'Datos o no pasó.', [A(p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>'), [q(1, 'Pasó.')])])]);
  p.cases.forEach((c, i) => add(c.slug, `${c.name}: ${c.meta[0].toLowerCase() + c.meta.slice(1)}`, c.link ? c.link.label.replace('LinkedIn de BE4TECH', 'linkedin.com') : 'trabajo', c.link ? c.link.href : u('comentarios') + '#' + c.slug, [q(i + 1, ['Resumen para los que no abrimos el enlace, por favor.', '¿Alguien lo explica sin decir «sinergia»?', 'Pregunta seria: ¿esto qué hace?'][i % 3], [A(esc(c.description), [q(i + 3, ['Mejor explicado que en mi trabajo.', 'Ah, ya. Voto arriba.', 'Yo venía a pelear y me convencieron.'][i % 3])])]), q(i + 5, 'Foto o no existe.', [A(shotImg(c.media))]), q(i + 2, '¿Con qué está hecho? Si dicen Lisp me levanto y aplaudo.', [A(`${esc(c.stack.join(', '))}.`, [['lisp_o_nada', 'Me quedo sentado.', []]])])]));
  add('trayectoria', `De developer a TPO: ${p.experience.length} empresas en orden`, 'self', '', p.experience.map((j, i) => [US[(i + 4) % 8], ['¿Y ahora dónde está?', '¿Antes?', '¿Y antes de antes?', 'Sigue bajando...', '¿Cómo empezó todo?'][i] || '¿Y antes?', [A(`<b>${esc(j.org)}</b>, ${esc(j.period)}<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}`)]]));
  p.projects.forEach((x, i) => add(x.slug, `${x.title}`, x.short.toLowerCase().replace(/ /g, '-'), projectUrl(x), [q(i, ['¿Lo hizo solo o esto es de una multinacional?', '¿Quién está detrás de esto?', 'Exijo créditos.', '¿Fin de semana o fin de año?'][i % 4], [A(`${esc(x.note)}. ${ext(projectUrl(x), 'Aquí está el caso completo')}.`, i % 2 ? [] : [q(i + 3, ['Lo guardo para leerlo nunca.', 'Lo leí completo. Soy de esos.', 'Se cayó mi productividad de hoy.'][i % 3])])])]));
  add('trabajo', '¿Reescribirlo todo desde cero? Un método menos emocionante y que sí funciona', 'self', '', [q(5, 'Yo digo que lo reescribamos este fin de semana.', [A(W[0], [q(5, 'O sea, primero mirar qué hay. Qué aburrido. Qué sensato.')])]), q(2, '¿Y quién decide?', [A(W[1])]), q(1, '¿Y se apaga el viejo?', [A(W[2])]), q(6, 'En seis meses nadie va a recordar por qué hicimos esto.', [A(W[3])])]);
  add('lidero', 'Ask: ¿cómo se lidera un equipo sin convertirse en una reunión?', 'self', '', L.map((x, i) => q(i + 2, ['¿Quién atiende los bugs mientras tanto?', '¿Y lo que ya se prometió?', '¿Por dónde se empieza?', '¿Y qué no se delega?'][i] || '¿Y?', [A(x)])));
  add('stack', 'La lista completa de herramientas, sin empezar una guerra de editores', 'self', '', p.stackGroups.map((g, i) => q(i, `¿${g.label}?`, [A(esc(g.items.join(', ')))])));
  add('hobbies', 'Qué hago cuando cierro el editor (abro otro editor)', 'self', '', list(p.hobbies).map((h, i) => q(i + 4, ['Eso no es descansar.', 'Eso tampoco.', 'Me rindo.'][i] || '...', [A(h)])));
  add('contacto', p.copy.contactHeading, 'linkedin.com', p.links.linkedin, [q(6, '¿Por dónde le escribo?', [A(`${esc(p.copy.contactBody)} ${ext(p.links.linkedin, 'LinkedIn')} o ${ext(p.links.github, 'GitHub')}.`)])]);
  return O.map((o, i) => ({ ...o, h: (i * 7 + 3) % 29 + 1, s: 8 + (i * 37 + 11) % 61 + (i < 6 ? 50 - i * 6 : 0), by: US[(i * 3 + 1) % 8], n: count(o.k) }));
}
/** @type {(k:any[])=>number} */
const count = k => k.reduce((n, c) => n + 1 + count(c[2]), 0);

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
*{box-sizing:border-box}body{margin:0;background:#fff;color:#000;font:11px/1.4 Verdana,Arial,Helvetica,sans-serif;overflow-wrap:anywhere}a,.a{color:#369}.a{all:unset;color:#369;cursor:pointer}a{text-decoration:none}a:hover,.a:hover{text-decoration:underline}
.tp{text-align:right;color:#777;padding:4px 8px}.hd{display:flex;align-items:flex-end;gap:0;padding:0 8px 0 4px}.lg{display:flex;align-items:flex-end;flex:none;font:700 24px/1 Verdana,sans-serif;letter-spacing:-1.500px;color:#000;margin-right:6px}.lg:hover{text-decoration:none}.lg svg{width:44px;height:44px;margin-right:3px}
.tb{background:#cee3f8;flex:1;display:flex;gap:2px;height:21px;margin-bottom:1px}.tb a{background:#e6f0fb;color:#369;padding:3px 10px;font-weight:700}.tb a[aria-current]{background:#5f99cf;color:#fff}.sr{display:flex;gap:4px;margin-left:8px}.sr input,input[type=text],textarea{font:11px Verdana,sans-serif;border:1px solid #888;padding:2px 4px;max-width:100%}.b{font:11px Verdana,sans-serif;background:#eee;border:1px solid #888;padding:2px 8px;cursor:pointer;color:#000}
.nf{background:#ff9;padding:4px 8px;margin:4px 0 0;font-weight:700;color:#444}
.g{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:14px;padding-right:8px}ol.ls{list-style:none;margin:8px 0;padding:0}.ls li{display:grid;grid-template-columns:34px 16px minmax(0,1fr);gap:5px;padding:4px 0;background:#fff}.ls .r{text-align:right;color:#c6c6c6;font-size:13px}
.ar{display:flex;flex-direction:column;gap:2px}.ar button{all:unset;cursor:pointer;line-height:0;padding:1px}.ar svg{width:13px;height:12px;fill:#ccc}.ar .up.on svg{fill:#ff4500}.ar .dn.on svg{fill:#55f}.ar button:hover svg{fill:#888}
.t{font-size:13px;color:#22f}.t:visited{color:#551a8b}.do{color:#888;font-size:9px}.mt{color:#888;font-size:10px;margin-top:2px}.mt .a,.mt a{margin-left:4px}.mt .mo{background:#eee;padding:0 4px;font-size:9px;color:#666}
.bx{border:1px solid #5f99cf;margin-top:6px}.bx h2{background:#5f99cf;color:#fff;margin:0;padding:3px;text-align:center;font-size:11px}.bx div{padding:7px}.bx p{margin:0 0 6px}.bx input{width:100%}
.c{margin:9px 0 0;padding-left:0}.c .c{margin-left:18px;border-left:1px dotted #ccc;padding-left:8px}.c .h{display:flex;gap:6px;align-items:center;color:#888;font-size:10px}.c .h b{color:#369}.c .h b.op{background:#0055df;color:#fff;padding:0 3px}.c .x{font-size:12px;margin:2px 0 2px 21px;max-width:660px}.c.k>.x,.c.k>.c,.c.k>.rp,.c.k .ar{display:none}.rp{margin-left:21px}.c .ar{flex-direction:row;gap:3px}.c.me>.x{background:#fff7e0}
.shot{max-width:min(100%,380px);height:auto;border:1px solid #ccc}.phones .shot{width:30%;max-width:120px;margin-right:5px}
table{border-collapse:collapse;margin:8px 0}td,th{padding:3px 12px 3px 0;text-align:left}.pad{padding:6px 14px}.pad h1,h1.q{font-size:15px;margin:9px 0}.pad p{max-width:620px;font-size:12px}
.ft{border-top:1px solid #cee3f8;margin-top:18px;padding:9px 14px 60px;color:#888;font-size:10px}
:is(a,button,input,textarea):focus-visible{outline:2px solid #ff4500;outline-offset:1px}
@media(max-width:700px){.hd{flex-wrap:wrap;padding-right:4px}.tb{order:3;flex-basis:100%;height:auto;margin-top:4px}.tb a{padding:8px 13px}.sr{margin:0 0 0 auto}.sr input{width:120px}.g{grid-template-columns:minmax(0,1fr);padding:0 8px}.ls li{grid-template-columns:18px 26px minmax(0,1fr);padding:7px 0}.ls .r{font-size:10px}.ar svg{width:20px;height:18px}.mt .a,.mt a{padding:5px 2px;display:inline-block}.c .c{margin-left:5px}.t{font-size:14px}.sr .b{padding:6px}}
</style>`;

/* El marciano, redibujado a mano: antena, orejas y ojos naranja. */
const ALIEN = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 13l3-10 8 2" fill="none" stroke="#222" stroke-width="1.500"/><circle cx="35" cy="5.500" r="2.800" fill="#fff" stroke="#222"/><circle cx="8" cy="18" r="4" fill="#fff" stroke="#222"/><circle cx="36" cy="18" r="4" fill="#fff" stroke="#222"/><path d="M14 31c-4 3-4 11 0 12h16c4-1 4-9 0-12z" fill="#fff" stroke="#222"/><path d="M12 34c-4 1-5 5-3 7M32 34c4 1 5 5 3 7" fill="none" stroke="#222"/><ellipse cx="22" cy="22" rx="15" ry="10.500" fill="#fff" stroke="#222"/><circle cx="16.500" cy="20" r="2.700" fill="#ff4500"/><circle cx="27.500" cy="20" r="2.700" fill="#ff4500"/><path d="M15 26c4 3 10 3 14 0" fill="none" stroke="#222" stroke-width="1.300"/></svg>';
const UP = '<svg viewBox="0 0 13 12" aria-hidden="true"><path d="M6.500 0L13 7H9v5H4V7H0z"/></svg>', DN = '<svg viewBox="0 0 13 12" aria-hidden="true"><path d="M6.500 12L0 5h4V0h5v5h4z"/></svg>';

const shell = (/** @type {string} */ cur, /** @type {string} */ body, js = '') => `${STYLE}
<header><div class="tp">hola, <b>visitante</b> (<span id="ka">0</span>) | <a href="${u('enviar')}">submit</a> | <a href="${u('faq')}">faq</a> | <a href="/versions/">otras versiones</a> | <a href="/">salir</a></div>
<div class="hd"><a class="lg" href="${BASE}" aria-label="reddit, portada">${ALIEN}reddit</a><nav class="tb" aria-label="reddit">${['hot', 'new', 'top'].map(t => `<a href="${cur ? BASE : ''}#${t}" data-t="${t}">${t}</a>`).join('')}<a href="${u('stats')}"${cur === 'stats' ? ' aria-current="page"' : ''}>stats</a></nav><form class="sr" action="${BASE}" role="search"><input type="text" name="q" id="q" aria-label="Buscar" size="17"><button class="b">search</button></form></div></header>
${body}
<footer class="ft">Recreaci&oacute;n de reddit en 2005, sin relaci&oacute;n con la marca. Abri&oacute; en junio de 2005; los comentarios llegaron en diciembre de ese a&ntilde;o. Los puntos y todos los usuarios, menos &laquo;ivan&raquo; y t&uacute;, son inventados. Tus votos se quedan en tu navegador. <a href="/versions/">Todas las versiones</a></footer>
<script>window.RD=(${common})(${J([UP, DN])});${js}</script>`;

function common(/** @type {string[]} */ AR) {
  const get = (/** @type {string} */ k, /** @type {any} */ d) => { try { const v = JSON.parse(localStorage.getItem('reddit-2005-' + k) || 'null'); return v === null ? d : v } catch (e) { return d } }, put = (/** @type {string} */ k, /** @type {any} */ v) => { try { localStorage.setItem('reddit-2005-' + k, JSON.stringify(v)) } catch (e) {} };
  const $ = (/** @type {string} */ s) => /** @type {any} */ (document.getElementById(s)), V = get('v', {}), el = (/** @type {string} */ t, x = '', c = '') => { const e = /** @type {any} */ (document.createElement(t)); e.textContent = x; if (c) e.className = c; if (t === 'button') e.type = 'button'; return e };
  const karma = () => { $('ka').textContent = String(Object.keys(V).filter(k => V[k]).length + get('sub', []).length) }; karma();
  /** Las dos flechas: devuelven el voto a `f`. */
  function arrows(/** @type {string} */ id, /** @type {()=>void} */ f) { const d = el('div', '', 'ar'); [1, -1].forEach((n, i) => { const b = el('button', '', (i ? 'dn' : 'up') + (V[id] === n ? ' on' : '')); b.innerHTML = AR[i]; b.setAttribute('aria-label', i ? 'Votar abajo' : 'Votar arriba'); b.setAttribute('aria-pressed', String(V[id] === n)); b.onclick = () => { V[id] = V[id] === n ? 0 : n; put('v', V); karma(); d.querySelectorAll('button').forEach((/** @type {any} */ x, /** @type {number} */ j) => { const on = V[id] === (j ? -1 : 1); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)) }); f() }; d.append(b) }); return d }
  $('q').oninput = () => { $('q').style.background = $('q').value ? '#ffe' : '' };
  return { get, put, $, el, arrows, V, sub: () => get('sub', []).map((/** @type {string[]} */ s, /** @type {number} */ i) => ({ id: 'tuyo' + i, t: s[0], d: 'self', l: '', k: s[1] ? [['visitante', s[1], []]] : [], h: 0, s: 1, by: 'visitante', n: s[1] ? 1 : 0, mine: 1 })) };
}

const home = (/** @type {Portfolio} */ p) => { const P = posts(p).map(({ k, ...x }) => x); return shell('', `<div class="nf" id="nf">reddit es una fuente de lo nuevo y popular en internet. aprende lo que te gusta: vota y mira c&oacute;mo se mueve.</div>
<main class="g"><div><h1 class="q" style="position:absolute;clip-path:inset(50%)">${esc(p.profile.name)} en reddit</h1><ol class="ls" id="ls"></ol><p class="pad"><button type="button" class="a" id="hd" hidden></button></p></div>
<aside><div class="bx"><h2>tu cuenta</h2><div><p>usuario: <b>visitante</b></p><p id="kt">Vota y gana karma. No sirve para nada, pero se siente bien.</p><a href="${u('enviar')}"><b>enviar un enlace</b></a></div></div><div class="bx"><h2>este sitio trata de</h2><div><p><b>${esc(p.profile.name)}</b></p><p>${esc(p.profile.roleFull)}</p><p>${esc(p.profile.location)}</p><a href="${u('comentarios')}#contacto">contacto</a></div></div></aside></main>`, `(${front})(${J(P)},${J(u('comentarios'))})`); };
function front(/** @type {any[]} */ P, /** @type {string} */ C) {
  const { get, put, $, el, arrows, V, sub } = /** @type {any} */ (window).RD; const q = (new URLSearchParams(location.search).get('q') || '').trim(), k = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); $('q').value = q; P = sub().concat(P); let H = get('hide', []), first = true;
  const pts = (/** @type {any} */ x) => x.s + (V[x.id] || 0) * (x.mine ? 1 : 12), OR = /** @type {Record<string,(x:any)=>number>} */ ({ hot: x => pts(x) / Math.pow(x.h + 2, .55), new: x => -x.h, top: pts });
  const row = (/** @type {any} */ x) => { const l = el('li'); l.dataset.id = x.id; const b = el('div'), t = el('a', x.t, 't'), m = el('div', '', 'mt'), s = el('span'), cm = el('a', x.n ? x.n + ' comentarios' : 'comentar'), more = el('button', 'more', 'a mo'), ex = el('span'); t.href = x.l || C + '#' + x.id; if (/^http/.test(x.l)) { t.target = '_blank'; t.rel = 'noopener noreferrer' } cm.href = C + '#' + x.id; ex.hidden = true; const hi = el('button', 'hide', 'a'), sv = el('button', get('save', []).includes(x.id) ? 'unsave' : 'save', 'a'); hi.onclick = () => { H.push(x.id); put('hide', H); draw() }; sv.onclick = () => { const S = get('save', []), i = S.indexOf(x.id); i < 0 ? S.push(x.id) : S.splice(i, 1); put('save', S); sv.textContent = i < 0 ? 'unsave' : 'save'; s.textContent = i < 0 ? 'guardado para leerlo «después». ' : txt() }; ex.append(sv, hi); more.onclick = () => { ex.hidden = !ex.hidden; more.textContent = ex.hidden ? 'more' : 'less' };
    const txt = () => pts(x) + ' points posted ' + (x.h ? x.h + ' hour' + (x.h > 1 ? 's' : '') + ' ago' : 'just now') + ' by ' + x.by; s.textContent = txt(); m.append(s, cm, ' ', more, ex); b.append(t, ' ', el('span', '(' + x.d + ')', 'do'), m); l.append(el('span', '', 'r'), arrows(x.id, () => { s.textContent = txt(); draw() }), b); return l };
  const R = new Map(P.map(x => [x.id, row(x)]));
  function draw() {
    const m = /** @type {any} */ (location.hash.slice(1)), t = OR[m] ? m : 'hot', L = P.filter(x => !H.includes(x.id) && (!q || k(x.t + ' ' + x.d + ' ' + x.by).includes(k(q)))).sort((a, b) => OR[t](b) - OR[t](a)), O = $('ls'), old = new Map(); [...O.children].forEach(c => old.set(c, c.getBoundingClientRect().top)); document.querySelectorAll('[data-t]').forEach((/** @type {any} */ a) => a.dataset.t === t ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    O.replaceChildren(...L.map((x, i) => { const r = R.get(x.id); r.querySelector('.r').textContent = i + 1 + '.'; return r })); if (!L.length) O.append(el('li', 'nada por aquí. prueba con «salud» o «juegos».'));
    if (!first && !matchMedia('(prefers-reduced-motion:reduce)').matches) [...O.children].forEach(c => { const d = (old.has(c) ? old.get(c) : c.getBoundingClientRect().top) - c.getBoundingClientRect().top; if (d) c.animate([{ transform: 'translateY(' + d + 'px)', background: '#ffd' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }) }); first = false;
    $('hd').hidden = !H.length; $('hd').textContent = 'mostrar los ' + H.length + ' que escondiste'; if (q) $('nf').textContent = L.length + ' resultados para «' + q + '»';
  }
  $('hd').onclick = () => { H = []; put('hide', H); draw() }; addEventListener('hashchange', draw); draw();
}

const comentarios = (/** @type {Portfolio} */ p) => shell('comentarios', `<main class="pad" style="padding-left:8px"><ol class="ls" style="margin-bottom:0"><li><span></span><span id="ar"></span><div><h1 class="q" style="margin:0"><a class="t" id="ti">Comentarios</a> <span class="do" id="do"></span></h1><div class="mt" id="mt"></div></div></li></ol><p class="pad" style="padding-top:0"><button type="button" class="a" id="ca">[-] plegar todo</button> &nbsp; <a id="nx" href="#yo">siguiente hilo &raquo;</a></p><div class="pad" style="padding-top:0"><form id="cf"><textarea id="ct" rows="4" cols="56" maxlength="600" aria-label="Tu comentario"></textarea><br><button class="b">comment</button> <span id="cs" role="status"></span></form><div id="cl"></div></div></main>`, `(${thread})(${J(posts(p))})`);
function thread(/** @type {any[]} */ P) {
  const { get, put, $, el, arrows, V, sub } = /** @type {any} */ (window).RD; P = P.concat(sub()); let x = P[0];
  const mine = () => get('c-' + x.id, []), at = (/** @type {string} */ to, /** @type {string} */ t) => { put('c-' + x.id, mine().concat([[to, t]])); draw() };
  function node(/** @type {any[]} */ c, /** @type {string} */ id, real = true) {
    const d = el('div', '', 'c' + (real ? '' : ' me')), h = el('div', '', 'h'), t = el('button', '[-]', 'a'), b = el('b', c[0], c[0] === 'ivan' ? 'op' : ''), s = el('span'), base = real ? 1 + (id.length * 7 + id.charCodeAt(id.length - 1) * 3) % 23 : 1, pts = () => { s.textContent = base + (V[id] || 0) + ' points' }, B = el('div', '', 'x'), r = el('div', '', 'rp'), rb = el('button', 'reply', 'a');
    if (real) B.innerHTML = c[1]; else B.textContent = c[1]; pts(); t.setAttribute('aria-label', 'Plegar comentario de ' + c[0]); t.onclick = () => { const k = d.classList.toggle('k'); t.textContent = k ? '[+]' : '[-]'; t.setAttribute('aria-expanded', String(!k)) }; h.append(arrows(id, pts), b, s, t);
    rb.onclick = () => { if (r.querySelector('form')) { r.querySelector('form').remove(); return } const f = el('form'), a = el('textarea'), o = el('button', 'save', 'b'); a.rows = 3; a.cols = 40; a.maxLength = 600; a.setAttribute('aria-label', 'Tu respuesta a ' + c[0]); o.type = 'submit'; f.append(a, el('br'), o); f.onsubmit = (/** @type {any} */ e) => { e.preventDefault(); if (a.value.trim()) at(id, a.value.trim()); else a.focus() }; r.append(f); a.focus() }; r.append(rb);
    d.append(h, B, r); (c[2] || []).forEach((/** @type {any[]} */ y, /** @type {number} */ i) => d.append(node(y, id + '.' + i))); mine().forEach((/** @type {string[]} */ y, /** @type {number} */ i) => { if (y[0] === id) d.append(node(['visitante', y[1], []], 'm' + x.id + i, false)) }); return d;
  }
  function draw() { const L = $('cl'); L.textContent = ''; mine().forEach((/** @type {string[]} */ y, /** @type {number} */ i) => { if (!y[0]) L.append(node(['visitante', y[1], []], 'm' + x.id + i, false)) }); x.k.forEach((/** @type {any[]} */ c, /** @type {number} */ i) => L.append(node(c, x.id + i, !x.mine))); $('ca').textContent = '[-] plegar todo'; $('mt').textContent = x.s + (V[x.id] || 0) * (x.mine ? 1 : 12) + ' points posted by ' + x.by + ', ' + (x.n + mine().length) + ' comentarios' }
  function open() { const i = Math.max(0, P.findIndex(y => y.id === location.hash.slice(1))); x = P[i]; document.title = 'reddit: ' + x.t; $('ti').textContent = x.t; if (x.l) { $('ti').href = x.l; if (/^http/.test(x.l)) { $('ti').target = '_blank'; $('ti').rel = 'noopener noreferrer' } else $('ti').removeAttribute('target') } else $('ti').removeAttribute('href'); $('ti').style.pointerEvents = x.l ? '' : 'none'; $('ti').href = x.l || '#' + x.id; $('do').textContent = '(' + x.d + ')'; $('ar').replaceChildren(arrows(x.id, draw)); $('nx').href = '#' + P[(i + 1) % P.length].id; draw() }
  $('ca').onclick = () => { const k = $('ca').textContent.startsWith('[-]'); document.querySelectorAll('#cl>.c').forEach((/** @type {any} */ c) => { c.classList.toggle('k', k); c.querySelector('.h>.a').textContent = k ? '[+]' : '[-]' }); $('ca').textContent = k ? '[+] desplegar todo' : '[-] plegar todo' };
  $('cf').onsubmit = (/** @type {any} */ e) => { e.preventDefault(); const t = $('ct').value.trim(); if (!t) { $('cs').textContent = 'falta el comentario. «primero» no cuenta, eso es de otro sitio.'; $('ct').focus(); return } $('ct').value = ''; $('cs').textContent = ''; at('', t) }; addEventListener('hashchange', () => { open(); scrollTo(0, 0) }); open();
}

const enviar = () => shell('enviar', `<main class="pad"><h1>enviar a reddit</h1><p>En 2005 no hab&iacute;a subreddits: todo ca&iacute;a en la misma lista. Lo tuyo tambi&eacute;n, solo en tu navegador.</p><form id="sf"><p><label>title<br><input type="text" id="s1" size="60" maxlength="160"></label></p><p><label>primer comentario (opcional)<br><textarea id="s2" rows="4" cols="60" maxlength="600"></textarea></label></p><button class="b">submit</button> <button type="button" class="b" id="s3">sugerir un t&iacute;tulo</button> <span id="s4" role="status"></span></form></main>`, `(${submit})(${J(BASE)})`);
function submit(/** @type {string} */ B) { const { get, put, $, el } = /** @type {any} */ (window).RD; const T = ['Encontré un error en internet y lo arreglé', 'Por qué dejé de usar tabuladores (y volví)', 'Mi abuela aprendió Lisp y ahora no nos habla', 'Foto de un servidor muy feliz', 'Ask: ¿ya es hora de almorzar?']; let i = 0; $('s3').onclick = () => { $('s1').value = T[i++ % T.length]; $('s1').focus() }; $('sf').onsubmit = (/** @type {any} */ e) => { e.preventDefault(); const t = $('s1').value.trim(); if (!t) { $('s4').textContent = 'el título es lo único que todos van a leer. ponle uno.'; $('s1').focus(); return } put('sub', [[t, $('s2').value.trim()]].concat(get('sub', []))); $('s1').value = $('s2').value = ''; const a = el('a', 'publicado. míralo en new, solito, con 1 punto.'); a.href = B + '#new'; $('s4').replaceChildren(a) } }

const stats = (/** @type {Portfolio} */ p) => { const P = posts(p); return shell('stats', `<main class="pad"><h1>stats</h1><table><tr><th scope="col">usuario</th><th scope="col">enlaces</th><th scope="col">&iquest;existe?</th></tr>${US.map(x => `<tr><td>${esc(x)}</td><td>${P.filter(y => y.by === x).length}</td><td>no</td></tr>`).join('')}<tr><td><b>ivan</b></td><td>${P.length} hilos respondidos</td><td>s&iacute;, en ${esc(p.profile.locationShort)}</td></tr><tr><td><b>visitante</b></td><td id="s5">0</td><td>eso esperamos</td></tr></table>
<p>Cuando reddit abri&oacute; estaba tan vac&iacute;o que sus fundadores crearon cientos de usuarios falsos para que pareciera movido. Esta tabla es un homenaje.</p><h2 style="font-size:15px">y los n&uacute;meros de verdad</h2><ul>${p.numbers.map(n => `<li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('')}</ul></main>`, `RD.$('s5').textContent=RD.get('sub',[]).length+' enviados, '+Object.keys(RD.V).filter(function(k){return RD.V[k]}).length+' votos'`); };
const faq = (/** @type {Portfolio} */ p) => shell('faq', `<main class="pad"><h1>faq</h1>${[['¿Qué es esto?', `El portafolio de ${p.profile.name} dentro de la portada de reddit de 2005.`], ['¿Cómo se usa?', 'Flecha arriba a lo que te sirva, flecha abajo a lo que no. La lista se reordena. Los comentarios tienen el detalle de cada cosa.'], ['¿Por qué mi voto vale tanto?', 'Porque aquí eres la única persona real que vota. Cuenta por doce.'], ['¿Y los subreddits?', 'Llegaron en 2008. Aquí todavía estamos todos en la misma sala.'], ['¿En qué está hecho?', 'El original empezó en Common Lisp y ese mismo año pasó a Python. Este es HTML, CSS y JavaScript sin librerías.'], ['¿Dónde encuentro a Iván?', '']].map(([a, b]) => `<p><b>${esc(a)}</b><br>${b ? esc(b) : `${ext(p.links.linkedin, 'LinkedIn')} y ${ext(p.links.github, 'GitHub')}.`}</p>`).join('')}</main>`);

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'reddit-2005',
  title: 'reddit 2005 — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `reddit: what's new online, ${n}`, body: home(p) }, { path: 'comentarios', title: `reddit: comentarios, ${n}`, body: comentarios(p) },
      { path: 'enviar', title: 'reddit: submit', body: enviar() }, { path: 'stats', title: `reddit: stats, ${n}`, body: stats(p) }, { path: 'faq', title: `reddit: faq, ${n}`, body: faq(p) },
    ];
  },
};
