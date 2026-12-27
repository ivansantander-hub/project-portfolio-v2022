// @ts-check
/**
 * «Correo web, 1997» — Homenaje al correo gratis de los noventa y a su cuota de 2 MB
 * (Hotmail). No hay formulario de clave, ni de mentira. Dos páginas: la entrada y el buzón, que funciona:
 * leer, responder, redactar, mover, borrar y vaciar la papelera. Está casi lleno a
 * propósito: hay casos del portafolio esperando a que liberes espacio.
 *
 * Fuentes: Wikipedia («Hotmail»: servicio de 1996, límite gratuito de 2 MB, compra
 * por Microsoft en diciembre de 1997).
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/hotmail-1997/';
const BOX = `${BASE}bandeja/`;
const js = (/** @type {unknown} */ o) => JSON.stringify(o).replace(/</g, '\\u003c');
const run = (/** @type {Function} */ f, /** @type {unknown} */ d) => `<script>(${f})(${js(d)})</script>`;
const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;

/** Un sobre que echa humo, apenas. */
const LOGO = `<svg class="lg" viewBox="0 0 270 70" role="img" aria-label="HoTMaiL"><path d="M4 8h262v54H4z" fill="#003399"/><g font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="38" fill="#fff"><text x="16" y="49" textLength="238" lengthAdjust="spacingAndGlyphs"><tspan fill="#ff9900">H</tspan>o<tspan fill="#ff9900">TM</tspan>ai<tspan fill="#ff9900">L</tspan></text></g></svg>`;

const STYLE = `<style>
body{margin:0;background:#fff;color:#000;font:13px/1.35 Arial,Helvetica,sans-serif;overflow-wrap:break-word}
a{color:#0000cc}h1{font-size:17px;margin:0}.lg{width:250px;height:auto;display:block}
.hd{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:6px 10px;flex-wrap:wrap}
.ad{width:468px;max-width:100%;height:60px;border:1px solid #000;background:#ff9900;color:#000;font:700 19px/1.1 "Comic Sans MS","Comic Neue",cursive;cursor:pointer;padding:4px}
button,select,input,textarea{font:13px Arial,Helvetica,sans-serif}button{background:#d4d0c8;border:2px outset #eee;padding:3px 9px;cursor:pointer}button:active{border-style:inset}
.w{display:flex;align-items:flex-start}.nv{width:112px;flex:none;background:#003399;padding:6px 0 60px}.nv button{display:block;width:100%;border:0;border-bottom:1px solid #6688cc;background:none;color:#fff;font-weight:700;text-align:left;padding:8px 10px}.nv button:hover{background:#2255bb}.nv button[aria-current=true]{background:#ffcc66;color:#003399}.nv a{color:#fe9;display:block;padding:10px;font-size:11px}
main{flex:1;min-width:0;padding:0 12px 20px}.tt{background:#99b3e6;padding:6px 8px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px}
table{width:100%;border-collapse:collapse}th{background:#003399;color:#fff;text-align:left;padding:4px 6px}th button{background:none;border:0;color:#fff;font-weight:700;padding:0;text-decoration:underline}td{padding:5px 6px;border-bottom:1px solid #ccd;background:#f3f6ff}tr.un td{background:#ffffcc;font-weight:700}td.k,th.k{text-align:right;white-space:nowrap}
.lk{background:none;border:0;color:#0000cc;text-decoration:underline;padding:2px 0;text-align:left;font-weight:inherit}
.tb{margin:8px 0;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.ms{background:#ffffcc;border:1px solid #cc9;padding:6px 8px;margin:0 0 8px}.ms:empty{display:none}
.q{display:inline-block;width:120px;height:11px;border:1px solid #000;background:#fff;vertical-align:middle}.q i{display:block;height:100%;background:#0a0}.q i.hi{background:#d00}
.rd{border:1px solid #99b3e6;padding:12px;font:15px/1.45 "Times New Roman",Times,serif;min-height:120px}.rd.tx{white-space:pre-wrap;font:14px "Courier New",monospace}.hh td{background:#e6edff;border:0;padding:2px 6px}.hh td:first-child{width:70px;font-weight:700}
.pics{display:flex;gap:8px;flex-wrap:wrap}.pics img{height:190px;max-width:100%;object-fit:cover;object-position:top;border:1px solid #000}.pics.one img{width:340px}
label.f{display:block;margin:6px 0}label.f span{display:inline-block;width:74px;font-weight:700}input[type=text],textarea{border:2px inset #ddd;padding:3px;max-width:100%;box-sizing:border-box}textarea{width:100%;height:190px;font:14px "Courier New",monospace}
footer{font-size:11px;color:#333;border-top:1px solid #99b3e6;padding:8px 10px;text-align:center}[hidden]{display:none!important}
body.t1 .nv{background:#7a1f5c}body.t1 .tt{background:#e6a8d0}body.t2 .nv{background:#0a5a3a}body.t2 .tt{background:#a5d6b8}
@media (max-width:640px){.w{display:block}.nv{width:auto;display:flex;flex-wrap:wrap;padding:0}.nv button{width:auto;flex:1 0 24%;border:1px solid #6688cc;padding:10px 4px;text-align:center;font-size:12px}.nv a{padding:8px}main{padding:8px}.lg{width:200px}.dt{display:none}td{padding:8px 5px}input[type=checkbox]{width:20px;height:20px}label.f span{display:block}label.f input{width:100%}}
</style>`;

const FOOT = `<footer>Recreaci&oacute;n de Hotmail en 1997, sin relaci&oacute;n con la marca. Naci&oacute; en 1996 con 2 MB gratis y termin&oacute; en Microsoft en diciembre de 1997. Nada de lo que escribas sale de tu navegador.<br><a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer>`;

/** El buzón: los correos de Iván salen de los datos; el resto son personajes. */
function mails(/** @type {Portfolio} */ p) {
  const me = p.profile.name;
  const cases = p.cases.map((c, i) => ({
    id: c.slug, w: me, s: `Caso: ${c.name} (${c.meta})`, d: `Dec ${12 + i}`, kb: [214, 188, 236, 262, 205][i % 5], q: i > 2 ? 1 : 0,
    b: `<p><b>${esc(c.name)}</b>. ${esc(c.description)}</p><div class="pics${c.media.images.length > 1 ? '' : ' one'}">${c.media.images.map(m => `<img src="${esc(m.src)}" alt="${esc(m.alt)}">`).join('')}</div><p>Hecho con: ${esc(c.stack.join(', '))}.${c.link ? ` Enlace: ${ext(c.link.href, c.link.label)}` : ''}</p>`,
  }));
  const li = (/** @type {{title:string,desc:string}[]} */ x) => `<ul>${x.map(y => `<li><b>${esc(y.title)}</b> ${esc(y.desc)}</li>`).join('')}</ul>`;
  return [
    { id: 'staff', w: 'El equipo de Hotmail', s: 'Bienvenido a Hotmail', d: 'Dec 20', kb: 3, b: `<p>Tu buz&oacute;n gratuito est&aacute; listo y ya est&aacute; casi lleno. As&iacute; era: <b>2 MB</b> para toda la vida.</p><p>Hay dos correos con casos de ${esc(me)} esperando en la puerta porque no caben. Borra algo pesado, vac&iacute;a la papelera y entran solos.</p><p>Mira el tama&ntilde;o de cada mensaje en la columna de la derecha. Una pista: los gatos.</p>` },
    { id: 'hola', w: me, s: 'Hola, soy yo', d: 'Dec 19', kb: 4, b: `<p>Soy ${esc(me)}, ${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p><ul>${p.facts.map(f => `<li><b>${esc(f.k)}:</b> ${esc(f.v)}</li>`).join('')}${p.numbers.map(n => `<li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('')}</ul><p>${esc(p.copy.contactHeading)} ${esc(p.copy.contactBody)} ${ext(p.links.linkedin, 'LinkedIn')} o ${ext(p.links.github, 'GitHub')}.</p>` },
    { id: 'gatos', w: 'Don Arnulfo (Sistemas)', s: 'Fw: Fw: gatos_bailando.avi', d: 'Dec 18', kb: 890, b: '<p>MIREN ESTO!!!! se demora 45 minutos en bajar pero vale la pena.</p><p><i>[gatos_bailando.avi, 890K. Tres gatos, once segundos, sin sonido.]</i></p>' },
    { id: 'cadena', w: 'Prima Yolanda', s: 'NO ROMPAS LA CADENA!!!', d: 'Dec 18', kb: 41, b: '<p>Un ingeniero de Venezuela NO reenvi&oacute; este mensaje y se le da&ntilde;&oacute; la impresora. Otro lo reenvi&oacute; a 10 personas y le apareci&oacute; el driver.</p><p>Resp&oacute;ndelo y ver&aacute;s que funciona. Es CIENCIA.</p>' },
    ...cases,
    { id: 'proy', w: me, s: `Lo que construyo por fuera (${p.projects.length} cosas)`, d: 'Dec 11', kb: 22, b: `<p>${esc(p.copy.projectsIntro)}</p><ul>${p.projects.map(r => `<li><a href="${projectUrl(r)}">${esc(r.short)}</a>: ${esc(r.title)}. <small>${esc(r.note)}</small></li>`).join('')}</ul>` },
    { id: 'tray', w: me, s: 'Por d&oacute;nde he pasado', d: 'Dec 10', kb: 12, b: p.experience.map(j => `<p><b>${esc(j.org)}</b> (${esc(j.period)})<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</p>`).join('') },
    { id: 'modo', w: me, s: `${p.copy.waysTitle} (y ${p.copy.leadershipTitle.toLowerCase()})`, d: 'Dec 9', kb: 9, b: `${li(p.waysOfWorking)}<p><b>${esc(p.copy.leadershipTitle)}:</b></p>${li(p.leadership)}` },
    { id: 'stack', w: me, s: 'Mis herramientas y mis hobbies', d: 'Dec 8', kb: 7, b: `${p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('')}<p><b>${esc(p.copy.hobbiesTitle)}:</b></p>${li(p.hobbies)}` },
    { id: 'y2k', w: 'El Efecto 2000', s: 'Nos vemos pronto', d: 'Jan 1, 00', kb: 5, b: '<p>Hola. Todav&iacute;a falta, pero ya voy organizando mis cosas.</p><p>Si guardas la fecha con dos d&iacute;gitos, eres de los m&iacute;os.</p>' },
    { id: 'rico', w: 'Pr&iacute;ncipe de Atl&aacute;ntida', s: 'Propuesta CONFIDENCIAL y submarina', d: 'Dec 7', kb: 17, b: '<p>Estimado amigo: tengo 40 millones de caracolas en una cuenta congelada (est&aacute; en el fondo del mar). Necesito a alguien de confianza que las seque.</p>' },
  ];
}

const front = (/** @type {Portfolio} */ p) => `${STYLE}<style>.fr{max-width:620px;margin:0 auto;padding:16px 12px}.bx{border:2px solid #003399;margin:14px 0}.bx h2{background:#003399;color:#ff0;font-size:14px;margin:0;padding:5px 8px}.bx div{padding:12px}</style>
<div class="fr" style="padding-bottom:0">${LOGO}</div><main class="fr" style="padding-top:0"><h1>El correo gratis de la Web</h1><p>El correo que cabe en cualquier computador con Internet: el de la universidad, el del caf&eacute; o el del pap&aacute; de tu amigo.</p>
<div class="bx"><h2>Entrar al buz&oacute;n</h2><div><form action="${BOX}"><button>Entrar como visitante</button></form><p>Aqu&iacute; no se escribe ninguna clave: es una recreaci&oacute;n. Si una p&aacute;gina con este aspecto te la pide, desconf&iacute;a.</p></div></div>
<div class="bx"><h2>&iquest;Qu&eacute; hay en el buz&oacute;n?</h2><div><p>Correos de <b>${esc(p.profile.name)}</b> (${esc(p.profile.roleShort)}) con ${p.cases.length} casos, ${p.projects.length} proyectos propios y su trayectoria. Tambi&eacute;n una prima, un pr&iacute;ncipe y unos gatos que ocupan casi la mitad del espacio.</p><button id="h">&iquest;De d&oacute;nde sale el nombre?</button> <span id="n" role="status"></span></div></div></main>${FOOT}
${run(function () { const n = /** @type {any} */ (document.getElementById('n')); /** @type {any} */ (document.getElementById('h')).onclick = () => { n.innerHTML = 'Mira las mayúsculas: <b>H</b>o<b>TM</b>ai<b>L</b>. HTML, el idioma de las páginas, escondido en el nombre.'; }; }, null)}`;

const box = (/** @type {Portfolio} */ p) => `${STYLE}<div class="hd">${LOGO}<button class="ad" id="ad">&iexcl;ERES EL VISITANTE N.&ordm; 1.000.000! Haz clic AQU&Iacute;</button></div>
<div class="w"><nav class="nv" aria-label="Hotmail">${[['in', 'Entrada'], ['co', 'Escribir'], ['ad', 'Libreta'], ['fo', 'Carpetas'], ['op', 'Opciones'], ['he', 'Ayuda']].map(([k, t]) => `<button data-v="${k}">${t}</button>`).join('')}<button id="out">Salir</button><a href="/versions/">Todas las versiones</a></nav>
<main><div class="tt"><h1 id="h">Entrada</h1><span>visitante@hotmail</span><span><span class="q"><i id="qb"></i></span> <span id="qt"></span></span></div><p class="ms" id="ms" role="status"></p><div id="v"></div></main></div>${FOOT}
${run(function (/** @type {any} */ D) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), MAX = 2048, KEY = 'hotmail-1997-buzon', V = $('v');
  const el = (/** @type {string} */ t, /** @type {any=} */ o, .../** @type {any[]} */ k) => { const e = Object.assign(document.createElement(t), o || {}); e.append(...k); return e; };
  const text = (/** @type {string} */ h) => el('i', { innerHTML: h }).textContent;
  const btn = (/** @type {string} */ t, /** @type {()=>void} */ f, /** @type {string=} */ c) => el('button', { type: 'button', textContent: t, className: c || '', onclick: f });
  const say = (/** @type {string} */ t) => { $('ms').textContent = t; };
  /** @type {any} */ let S = null;
  try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { /* buzón nuevo */ }
  if (!S || !S.m) S = { m: D.map((/** @type {any} */ x) => ({ id: x.id, f: x.q ? '' : 'Entrada', u: 1 })), fo: ['Entrada', 'Enviados', 'Borradores', 'Papelera', 'Para leer después'], ab: ['Prima Yolanda', 'Don Arnulfo (Sistemas)', 'Príncipe de Atlántida', 'El Efecto 2000', 'Iván Santander'], sig: '', th: 0, qt: true };
  const base = Object.fromEntries(D.map((/** @type {any} */ x) => [x.id, x]));
  const full = (/** @type {any} */ m) => base[m.id] ? { ...base[m.id], w: text(base[m.id].w), s: text(base[m.id].s), ...m } : m;
  const used = () => S.m.reduce((/** @type {number} */ n, /** @type {any} */ m) => n + (m.f ? full(m).kb : 0), 260);
  let folder = 'Entrada', sort = '', view = 'in', sel = /** @type {Set<string>} */ (new Set());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin guardar */ } gauge(); };
  const gauge = () => { const u = used(), k = Math.min(100, Math.round(u / MAX * 100)); $('qb').style.width = k + '%'; $('qb').className = k > 85 ? 'hi' : ''; $('qt').textContent = u + 'K de ' + MAX + 'K (' + k + '%)'; document.body.className = 't' + S.th; };
  const beep = () => { const X = window.AudioContext; if (!X) return; const x = new X(), o = x.createOscillator(), g = x.createGain(), t = x.currentTime; o.frequency.setValueAtTime(880, t); o.frequency.setValueAtTime(1175, t + 0.12); g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); o.connect(g).connect(x.destination); o.start(); o.stop(t + 0.4); };
  const deliver = () => { const got = /** @type {string[]} */ ([]); S.m.forEach((/** @type {any} */ m) => { if (!m.f && used() + full(m).kb <= MAX) { m.f = 'Entrada'; got.push(full(m).s); } }); if (got.length) { beep(); say('Al fin cupo: llegó «' + got.join('» y «') + '».'); } save(); };
  const put = (/** @type {any} */ m) => { if (used() + m.kb > MAX) { say('No cabe: el buzón está lleno. Borra algo y vacía la Papelera.'); return false; } S.m.unshift(m); save(); return true; };
  const incoming = (/** @type {string} */ w, /** @type {string} */ s, /** @type {string} */ t, /** @type {number=} */ kb) => { setTimeout(() => { if (put({ id: 'r' + Date.now(), f: 'Entrada', u: 1, w, s, d: 'Dec 21', kb: kb || 2, t })) { beep(); say('Correo nuevo de ' + w + '.'); if (view === 'in') list(); } }, 1800); };
  const answer = (/** @type {string} */ to, /** @type {string} */ s) => {
    const r = /** @type {Record<string,[string,number?]>} */ ({ 'Prima Yolanda': ['VISTE???? ya se me arregló el módem. Ahora te mando otras tres cadenas.\n\n(Reenviado a 10 personas. Y a ti, otra vez.)', 41], 'Don Arnulfo (Sistemas)': ['Recibido. ¿Ya probaste apagando y prendiendo?', 2], 'Príncipe de Atlántida': ['¡Bendito seas! Solo falta un pequeño trámite: una toalla.', 3], 'El Efecto 2000': ['Me llegó tu correo con fecha del 1 de enero de 1900. Vamos bien.', 2], 'El equipo de Hotmail': ['Gracias por escribir. Su mensaje es muy importante y pesa 1K.', 1], 'Iván Santander': ['Respuesta automática: este buzón es de mentira, pero Iván sí existe.\nEn LinkedIn responde de verdad: linkedin.com/in/ivan-santander', 2] })[to];
    if (r) incoming(to, 'RE: ' + s, r[0], r[1]); else incoming('El cartero automático', 'Devuelto: destinatario desconocido', 'No encontramos a:\n<' + to + '>\n\nEsa persona no existe en este correo. Prueba con alguien de la Libreta.');
  };
  const pick = (/** @type {string[]} */ o, /** @type {string} */ lab) => { const s = el('select'); s.setAttribute('aria-label', lab); o.forEach(x => s.append(el('option', { textContent: x, value: x }))); return s; };
  const move = (/** @type {string[]} */ ids, /** @type {string} */ f) => { ids.forEach(i => { const m = S.m.find((/** @type {any} */ x) => x.id === i); if (m) m.f = f; }); sel.clear(); save(); };
  const kill = (/** @type {string[]} */ ids) => { if (folder === 'Papelera') { S.m = S.m.filter((/** @type {any} */ m) => ids.indexOf(m.id) < 0); sel.clear(); say('Borrado para siempre: ' + ids.length + '.'); } else { move(ids, 'Papelera'); say(ids.length + ' a la Papelera. Ojo: ahí todavía ocupan espacio.'); } deliver(); };
  const head = (/** @type {string} */ v, /** @type {string} */ t) => { view = v; $('h').textContent = t; V.textContent = ''; document.querySelectorAll('.nv [data-v]').forEach(b => b.setAttribute('aria-current', String(/** @type {any} */ (b).dataset.v === v))); };
  function list() {
    head('in', folder); const w = S.m.filter((/** @type {any} */ m) => !m.f).length;
    if (w && !$('ms').textContent) say('Hay ' + w + ' correo' + (w > 1 ? 's' : '') + ' esperando afuera porque no cabe' + (w > 1 ? 'n' : '') + ' en tus 2 MB.');
    const M = S.m.filter((/** @type {any} */ m) => m.f === folder).map(full); if (sort) M.sort((/** @type {any} */ a, /** @type {any} */ b) => sort === 'kb' ? b.kb - a.kb : String(a[sort]).localeCompare(b[sort]));
    const to = pick(S.fo.filter((/** @type {string} */ f) => f !== folder), 'Carpeta de destino'), need = (/** @type {(i:string[])=>void} */ f) => () => { if (sel.size) f([...sel]); else say('Primero marca algún mensaje en la casilla de la izquierda.'); };
    const tb = el('div', { className: 'tb' }, btn('Borrar', need(i => { kill(i); list(); })), btn('Mover a:', need(i => { const f = to.value; move(i, f); say('Quedó en «' + f + '».'); list(); })), to);
    to.onchange = () => say(sel.size ? 'Listo para mover a «' + to.value + '». Pulsa «Mover a».' : 'Destino: «' + to.value + '». Marca los mensajes que quieras llevar.');
    if (folder === 'Papelera') tb.append(btn('Vaciar papelera', () => { const n = S.m.length; S.m = S.m.filter((/** @type {any} */ m) => m.f !== 'Papelera'); say(n === S.m.length ? 'Ya estaba vacía.' : 'Papelera vacía. Qué alivio.'); deliver(); list(); }));
    const t = el('table'), all = el('input', { type: 'checkbox' }); all.setAttribute('aria-label', 'Marcar todos'); all.onchange = () => { M.forEach((/** @type {any} */ m) => all.checked ? sel.add(m.id) : sel.delete(m.id)); t.querySelectorAll('td input').forEach((/** @type {any} */ c) => { c.checked = all.checked; }); };
    const h = (/** @type {string} */ k, /** @type {string} */ x, c = '') => el('th', { className: c }, btn(x, () => { sort = sort === k ? '' : k; list(); }));
    t.append(el('tr', {}, el('th', {}, all), h('w', folder === 'Enviados' ? 'Para' : 'De'), h('s', 'Asunto'), h('d', 'Fecha', 'dt'), h('kb', 'Peso', 'k')));
    M.forEach((/** @type {any} */ m) => { const c = el('input', { type: 'checkbox', checked: sel.has(m.id) }); c.setAttribute('aria-label', 'Marcar ' + m.s); c.onchange = () => { if (c.checked) sel.add(m.id); else sel.delete(m.id); }; t.append(el('tr', { className: m.u ? 'un' : '' }, el('td', {}, c), el('td', { textContent: m.w }), el('td', {}, btn(m.s, () => m.f === 'Borradores' ? compose(m) : read(m.id), 'lk')), el('td', { className: 'dt', textContent: m.d }), el('td', { className: 'k', textContent: m.kb + 'K' }))); });
    V.append(tb, M.length ? t : el('p', { textContent: folder === 'Papelera' ? 'La papelera está limpia.' : 'No hay mensajes en esta carpeta.' })); gauge();
  }
  function read(/** @type {string} */ id) {
    say(''); const L = S.m.filter((/** @type {any} */ m) => m.f === folder), i = L.findIndex((/** @type {any} */ m) => m.id === id), m0 = L[i], m = full(m0); m0.u = 0; save(); head('in', 'Leer mensaje'); scrollTo(0, 0);
    const hh = el('table', { className: 'hh' }), row = (/** @type {string} */ a, /** @type {string} */ b) => hh.append(el('tr', {}, el('td', { textContent: a }), el('td', { textContent: b }))); row('De:', m.w); row('Asunto:', m.s); row('Fecha:', m.d + ', 1997'); let fh = false;
    const b = el('div', { className: 'rd' + (m.b ? '' : ' tx') }); if (m.b) b.innerHTML = m.b; else b.textContent = m.t;
    const go = (/** @type {number} */ k) => () => { const n = L[i + k]; if (n) read(n.id); else say(k > 0 ? 'Ese era el último.' : 'Ese era el primero.'); };
    const quote = () => S.qt ? '\n\n>' + (m.b ? text(m.b) : m.t).replace(/\s*\n\s*/g, '\n>').slice(0, 300) : '';
    V.append(el('div', { className: 'tb' }, btn('Responder', () => compose({ w: m.w, s: 'RE: ' + m.s, t: quote() })), btn('Reenviar', () => compose({ w: '', s: 'Fw: ' + m.s, t: quote() })), btn('Borrar', () => { kill([id]); const n = L[i + 1]; if (n) read(n.id); else list(); }), btn('<< Anterior', go(-1)), btn('Siguiente >>', go(1)), btn('Cabecera completa', () => { if (!fh) { row('Received:', 'from localhost by olleta-42.hotmail with HTTP; ' + m.d + ' 1997'); row('X-Mailer:', 'Un navegador con ' + navigator.hardwareConcurrency + ' núcleos. En 1997 era uno.'); fh = true; } else say('Eso ya es todo lo que trae la cabecera.'); }), btn('Cerrar', list)), hh, b);
  }
  function compose(/** @type {any=} */ m) {
    m = m || {}; head('co', 'Escribir'); say(''); const to = el('input', { type: 'text', size: 40, value: m.w || '' }), s = el('input', { type: 'text', size: 40, value: m.s || '', maxLength: 90 }), t = el('textarea', { value: m.t || '' }), ab = pick(['(escoge de tu libreta)'].concat(S.ab), 'Libreta de direcciones'); t.setAttribute('aria-label', 'Mensaje'); to.setAttribute('list', 'abl');
    ab.onchange = () => { if (ab.selectedIndex) to.value = ab.value; say('Para: ' + (to.value || 'nadie todavía')); };
    const drop = () => { if (m.id) S.m = S.m.filter((/** @type {any} */ x) => x.id !== m.id); }, mk = (/** @type {string} */ f, x = '') => ({ id: 'm' + Date.now(), f, u: 0, w: to.value.trim() || '(sin destinatario)', s: s.value.trim() || '(sin asunto)', d: 'Dec 21', kb: Math.max(1, Math.ceil(t.value.length / 1024)), t: t.value + x });
    const send = () => { if (!to.value.trim()) { say('¿Para quién? Escoge a alguien de la libreta o inventa un nombre.'); to.focus(); return; } const x = mk('Enviados', (S.sig ? '\n\n' + S.sig : '') + '\n\n______________________________________________________\nEste correo salió de Hotmail. El tuyo también podría, y sin pagar.'); drop(); if (put(x)) { answer(x.w, x.s); view = 'in'; V.textContent = ''; $('h').textContent = 'Mensaje enviado'; say('Enviado a ' + x.w + '. Le pegamos nuestra propaganda al final, como a todos.'); V.append(el('p', {}, btn('OK', () => { folder = 'Entrada'; list(); }), ' ', btn('Ver lo que se envió', () => { folder = 'Enviados'; read(x.id); }))); } };
    V.append(el('div', { className: 'tb' }, btn('Enviar', send), btn('Guardar borrador', () => { const x = mk('Borradores'); drop(); if (put(x)) { folder = 'Borradores'; list(); say('Guardado en Borradores.'); } }), btn('Cancelar', () => { list(); say('Carta al canasto.'); })), el('label', { className: 'f' }, el('span', { textContent: 'Para:' }), to, ' ', ab), el('label', { className: 'f' }, el('span', { textContent: 'Asunto:' }), s), t);
  }
  function folders() {
    head('fo', 'Carpetas'); const t = el('table'); t.append(el('tr', {}, el('th', { textContent: 'Carpeta' }), el('th', { className: 'k', textContent: 'Mensajes' }), el('th', { className: 'k', textContent: 'Peso' }), el('th', { textContent: '' })));
    S.fo.forEach((/** @type {string} */ f, /** @type {number} */ i) => { const M = S.m.filter((/** @type {any} */ m) => m.f === f).map(full); t.append(el('tr', {}, el('td', {}, btn(f, () => { folder = f; sel.clear(); say(''); list(); }, 'lk')), el('td', { className: 'k', textContent: M.length }), el('td', { className: 'k', textContent: M.reduce((/** @type {number} */ n, /** @type {any} */ m) => n + m.kb, 0) + 'K' }), el('td', {}, i > 3 ? btn('Borrar carpeta', () => { move(M.map((/** @type {any} */ m) => m.id), 'Entrada'); S.fo = S.fo.filter((/** @type {string} */ x) => x !== f); if (folder === f) folder = 'Entrada'; save(); folders(); say('Carpeta borrada. Lo que tenía volvió a Entrada.'); }) : ''))); });
    const n = el('input', { type: 'text', size: 22, maxLength: 24 }); n.setAttribute('aria-label', 'Nombre de la carpeta'); const f = el('form', { className: 'tb' }, n, el('button', { textContent: 'Crear' })); f.onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); const v = n.value.trim(); if (!v || S.fo.indexOf(v) >= 0) { say(v ? 'Ya tienes una carpeta con ese nombre.' : 'Ponle un nombre. «Varios» siempre funciona.'); return; } S.fo.push(v); save(); folders(); say('Carpeta «' + v + '» creada.'); };
    V.append(t, f, el('p', { textContent: 'El resto del espacio (260K) lo ocupa la decoración del buzón.' }));
  }
  function addr() {
    head('ad', 'Libreta'); const t = el('table'); t.append(el('tr', {}, el('th', { textContent: 'Apodo' }), el('th', { textContent: '' })));
    S.ab.forEach((/** @type {string} */ a) => t.append(el('tr', {}, el('td', {}, btn(a, () => compose({ w: a }), 'lk')), el('td', { className: 'k' }, btn('Quitar', () => { S.ab = S.ab.filter((/** @type {string} */ x) => x !== a); save(); addr(); say(a + ' ya no está en tu libreta. Se va a enterar.'); }))))); const n = el('input', { type: 'text', size: 22, maxLength: 30 }); n.setAttribute('aria-label', 'Apodo nuevo'); const f = el('form', { className: 'tb' }, n, el('button', { textContent: 'Crear' })); f.onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); const v = n.value.trim(); if (!v) { say('Falta el apodo. Uno que no te avergüence en 25 años.'); return; } S.ab.push(v); save(); addr(); say(v + ' quedó en la libreta.'); }; V.append(t, f);
  }
  function options() {
    head('op', 'Opciones'); const s = el('input', { type: 'text', size: 40, value: S.sig, maxLength: 120, oninput: () => { S.sig = s.value; save(); say('Firma guardada: ' + (S.sig || 'ninguna')); } }), q = el('input', { type: 'checkbox', checked: S.qt, onchange: () => { S.qt = q.checked; save(); } }), c = pick(['Canela', 'Uva', 'Pizarrón'], 'Color'); c.selectedIndex = S.th; c.onchange = () => { S.th = c.selectedIndex; save(); };
    V.append(el('label', { className: 'f' }, el('span', { textContent: 'Firma' }), s), el('label', { className: 'f' }, el('span', { textContent: 'Color' }), c), el('label', { className: 'f' }, q, ' Citar el mensaje original al responder'), el('p', {}, btn('Dejar el buzón como el primer día', () => { try { localStorage.removeItem(KEY); } catch (e) { /* nada */ } location.reload(); })));
  }
  const help = () => { head('he', 'Ayuda'); V.append(el('div', { className: 'rd', innerHTML: '<p><b>¿Por qué no me llegan dos correos?</b> Porque no caben. Ordena por <i>Peso</i>, borra lo más pesado y vacía la <i>Papelera</i> desde <i>Carpetas</i>.</p><p><b>¿A quién le puedo escribir?</b> A todos los de la <i>Libreta</i>. Todos contestan.</p><p><b>¿Se rompe la cadena si no la reenvío?</b> Sí.</p>' })); };
  document.querySelectorAll('.nv [data-v]').forEach(b => { /** @type {any} */ (b).onclick = () => { say(''); const v = /** @type {any} */ (b).dataset.v; if (v === 'in') { folder = 'Entrada'; sel.clear(); list(); } else ({ co: () => compose(), ad: addr, fo: folders, op: options, he: help })[/** @type {'co'} */ (v)](); }; });
  $('out').onclick = () => { location.href = '/versions/hotmail-1997/'; }; let ads = 0; const AD = ['¡FELICITACIONES! Ganaste otro anuncio.', '¡BAJA DE PESO! Borra los gatos (890K)', '¿Módem lento? ¡Compra otro módem lento!', '¡ERES EL VISITANTE N.º 1.000.001!']; $('ad').onclick = () => { $('ad').textContent = AD[ads++ % AD.length]; };
  gauge(); list();
}, mails(p))}`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'hotmail-1997',
  title: 'Hotmail (1997) — Iván Santander',
  pages(p) {
    return [
      { path: '', title: `Hotmail, correo gratis — ${p.profile.name}`, body: front(p) },
      { path: 'bandeja', title: `Hotmail: entrada — ${p.profile.name}`, body: box(p) },
    ];
  },
};
