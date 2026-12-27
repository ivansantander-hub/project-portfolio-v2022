// @ts-check
/**
 * «Buscador de preguntas, 1998» — MULTIPÁGINA. Homenaje a los buscadores a los que
 * se les hablaba con frases completas, como Ask Jeeves. El mayordomo está
 * redibujado en SVG. Contesta de verdad
 * con los datos, y ofrece preguntas parecidas con un desplegable adentro.
 *
 * Fuentes: Wikipedia («Ask.com»: fundado en 1996 en Berkeley) y Mental Floss.
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/askjeeves-1998/';
const url = (/** @type {string} */ path) => (path ? `${BASE}${path}/` : BASE);
const js = (/** @type {unknown} */ o) => JSON.stringify(o).replace(/</g, '\\u003c');
const run = (/** @type {Function} */ f, /** @type {unknown} */ d) => `<script>(${f})(${js(d)})</script>`;

const STYLE = `<style>
body{margin:0;background:#fff;color:#000;font:14px/1.4 Arial,Helvetica,sans-serif;overflow-wrap:break-word}a{color:#00c}
.w{max-width:760px;margin:0 auto;padding:10px 12px}.top{display:flex;gap:16px;align-items:flex-end}.top>div{flex:1;min-width:0}#bu{border:0;background:none;padding:0;cursor:pointer;flex:none}#bu svg{width:170px;height:240px;display:block}
.logo{font:700 38px/1.05 Georgia,serif;color:#000;margin:0 0 8px;letter-spacing:-1px;text-decoration:none;display:block}.logo b{color:#c8102e}
h1{font:700 17px/1.2 Arial,Helvetica,sans-serif;margin:6px 0}h2{font-size:15px;background:#1d2b22;color:#fff;margin:18px 0 8px;padding:5px 10px}
.ask{background:#ffe9a8;border:2px solid #a5121f;padding:12px;display:flex;gap:8px;flex-wrap:wrap}.ask input{flex:1 1 220px;min-width:0;font:16px Arial,sans-serif;padding:5px;border:2px inset #ddd}
button,select{font:14px Arial,Helvetica,sans-serif}.go{background:#a5121f;color:#fff;border:2px outset #e88;font-weight:700;padding:4px 12px;cursor:pointer}.go:active{border-style:inset}
.say{border:2px solid #1d2b22;border-radius:14px;background:#fffdf0;padding:10px 14px;margin:0 0 10px;position:relative;min-height:38px}.say:after{content:"";position:absolute;left:-13px;bottom:22px;border:7px solid transparent;border-right-color:#1d2b22;border-left:0}
.r{display:flex;gap:10px;align-items:center;padding:7px 4px;border-bottom:1px dotted #999}.r span{flex:1;min-width:0}.r select{max-width:100%}.ans{padding:4px 0}.ans img{max-width:230px;height:170px;object-fit:cover;object-position:top;border:1px solid #000;margin:6px 6px 0 0}.ans.ph img{width:86px}
.li button.l{background:none;border:0;color:#00c;text-decoration:underline;padding:4px 0;text-align:left;cursor:pointer}ul.li{list-style:none;padding:0}ul.li li{padding:3px 0 3px 22px;position:relative}ul.li li:before{content:"?";position:absolute;left:4px;top:5px;color:#a5121f;font:700 17px "Times New Roman",serif}
nav{font-size:13px;margin:8px 0}footer{border-top:1px solid #999;margin-top:20px;font-size:12px;padding-top:8px}.arm{transform-origin:118px 150px;transition:transform .35s}.bow .hd{transform:translateY(10px) rotate(5deg)}.hd{transform-origin:85px 120px;transition:transform .35s}
@media (max-width:560px){#bu svg{width:96px;height:136px}.logo{font-size:27px}.top{gap:8px;align-items:flex-start}.r .go{padding:9px 12px}.r{flex-wrap:wrap}.r select{padding:6px}}
@media (prefers-reduced-motion:reduce){.hd,.arm{transition:none}}
</style>`;

/** El mayordomo: frac, corbata, calva con peinado de lado y guante en el pecho. */
const BUTLER = `<button id="bu" aria-label="Jeeves, el mayordomo: tócalo y saluda"><svg viewBox="0 0 170 240" aria-hidden="true"><g stroke="#1d2b22" stroke-width="2.5" stroke-linejoin="round">
<path d="M22 240l6-70c4-26 24-34 58-34s54 8 58 34l6 70z" fill="#22242c"/><path d="M58 137l28 70 28-70z" fill="#fff"/><path d="M58 137l-8 20 36 50zM114 137l8 20-36 50z" fill="#3a3d49"/><path d="M80 142h12l5 40-11 14-11-14z" fill="#b01e2e"/><path d="M86 206v34"/><circle cx="92" cy="218" r="2"/>
<g class="hd"><path d="M44 78c0-30 18-40 42-40s42 10 42 40-14 62-42 62-42-32-42-62z" fill="#f3c9a5"/><path d="M46 80c-9-3-9 16 1 17M126 80c9-3 9 16-1 17" fill="#f3c9a5"/><path d="M44 84c-8-34 10-50 20-50-10 12-12 26-14 44zM128 84c8-34-10-50-20-50 10 12 12 26 14 44z" fill="#5a4632"/><path d="M62 36c12-10 36-10 50 2-18-6-36-4-50-2z" fill="#5a4632"/><path d="M60 72c6-5 14-5 18-1M94 71c4-4 12-4 18 1" fill="none"/><circle cx="70" cy="86" r="4" fill="#1d2b22"/><circle cx="102" cy="86" r="4" fill="#1d2b22"/><path d="M62 77l15 2M110 77l-15 2"/><path d="M86 86c-10 14-6 18 2 18" fill="none"/><path d="M70 114c8 10 24 10 32 0-10-3-22-3-32 0z" fill="#fff"/></g>
<g class="arm"><path d="M128 168c14 0 22 8 20 22l-26 14-8-14z" fill="#22242c"/><circle cx="118" cy="198" r="9" fill="#f3c9a5"/><path d="M100 196h30l4 34h-30z" fill="#fff"/></g></g></svg></button>`;

const NAV = `<nav aria-label="Jeeves"><a href="${BASE}">Pregunta</a> | <a href="${url('mirilla')}">El ojo de la puerta</a> | <a href="${url('acerca')}">Qui&eacute;n es Iv&aacute;n</a> | <a href="/versions/">Todas las versiones</a></nav>`;
const FOOT = `<footer>Recreaci&oacute;n de Ask Jeeves en 1998, sin relaci&oacute;n con la marca. Los datos salen del portafolio y no hay ning&uacute;n modelo de lenguaje detr&aacute;s: solo palabras clave y buena memoria, como entonces. <a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer>`;
const form = (/** @type {string} */ v = '') => `<form class="ask" id="f" action="${url('respuesta')}"><input name="q" id="q" value="${esc(v)}" aria-label="Escribe tu pregunta" autocomplete="off" placeholder="&iquest;Iv&aacute;n sabe Python?"><button class="go">Preguntar</button></form>`;

const ASKED = ['¿Quién es Iván Santander?', '¿Dónde trabaja ahora?', '¿Qué hizo en Newo?', '¿Sabe usar Kubernetes?', '¿Qué es mini-astro?', '¿Qué hace cuando no trabaja?', '¿Cómo toma decisiones?', '¿Cómo lo contacto?', '¿Cuánto es 1998 + 28?', '¿Qué hora es en Medellín?', '¿Cuál es el sentido de la vida?', '¿Tiene experiencia en salud?', '¿Sabe COBOL?', '¿Quién es Google?'];

const home = (/** @type {Portfolio} */ p) => `${STYLE}<main class="w"><div class="top">${BUTLER}<div><a class="logo" href="${BASE}">Ask <b>Jeeves</b></a><p class="say" id="sy" role="status">Buenas. Aqu&iacute; vive ${esc(p.profile.name)}. &iquest;A qui&eacute;n se le ofrece?</p><h1>Escribe una pregunta completa y pulsa &laquo;Preguntar&raquo;</h1>${form()}</div></div>${NAV}
<h2>Preguntas que me han hecho hoy</h2><ul class="li">${ASKED.slice(0, 8).map(a => `<li><a href="${url('respuesta')}?q=${encodeURIComponent(a)}">${esc(a)}</a></li>`).join('')}</ul>
<p><button class="go" id="su">Pregunte usted por m&iacute;</button></p></main><div class="w">${FOOT}</div>
${run(function (/** @type {string[]} */ A) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)); let n = 0;
  const bow = () => { $('bu').classList.add('bow'); setTimeout(() => $('bu').classList.remove('bow'), 700); };
  $('bu').onclick = () => { bow(); $('sy').textContent = ['A sus órdenes.', 'Estas llaves abren todo menos el salón comunal.', 'La gorra es del uniforme. El estilo es mío.', 'He atendido peores preguntas. Ayer me pidieron «sexo mp3 gratis».', 'Si me sigue tocando, tendré que pedir vacaciones.'][n++ % 5]; };
  $('su').onclick = () => { const a = A[Math.floor(Math.random() * A.length)]; $('q').value = a; bow(); $('sy').textContent = 'Permítame sugerir esta. Solo falta pulsar «Preguntar».'; $('q').focus(); };
  $('f').onsubmit = (/** @type {Event} */ e) => { if (!$('q').value.trim()) { e.preventDefault(); bow(); $('sy').textContent = 'El silencio es elegante, pero no puedo buscarlo. Escriba una pregunta.'; $('q').focus(); } };
}, ASKED)}`;

const respuesta = (/** @type {Portfolio} */ p) => `${STYLE}<main class="w"><div class="top">${BUTLER}<div><a class="logo" href="${BASE}">Ask <b>Jeeves</b></a><h1>Usted pregunt&oacute;: <span id="uq"></span></h1><div class="say" id="sy" aria-live="polite"></div></div></div>${form()}${NAV}
<h2>Tambi&eacute;n s&eacute; responder estas. Escoja y pulse Preguntar</h2><div id="rs"></div>
<h2>Otros buscadores dicen</h2><p id="ot"></p><p><button class="go" id="ok">S&iacute;, eso era</button> <button class="go" id="no">No, eso no era</button> <span id="fb" role="status"></span></p></main><div class="w">${FOOT}</div>
${run(function (/** @type {any} */ P) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), flat = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const el = (/** @type {string} */ t, /** @type {any=} */ o, .../** @type {any[]} */ k) => { const e = Object.assign(document.createElement(t), o || {}); e.append(...k); return e; };
  const A = (/** @type {string} */ h, /** @type {string} */ t) => el('a', { href: h, textContent: t, target: h[0] === '/' ? '' : '_blank', rel: 'noopener noreferrer' }), para = (/** @type {any[]} */ ...k) => el('p', {}, ...k), stack = P.stackGroups.flatMap((/** @type {any} */ g) => g.items);
  const has = (/** @type {string} */ q, /** @type {string} */ w) => { const f = flat(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return new RegExp('(^|[^a-z0-9])' + f + '($|[^a-z0-9])').test(q); };
  const jobText = (/** @type {any} */ j) => { const d = [para(el('b', { textContent: j.org }), ' (' + j.period + ')')]; j.roles.forEach((/** @type {any} */ r) => d.push(para(r.title + ' ' + r.desc))); return d; };
  const caseText = (/** @type {any} */ c) => { const d = el('div', { className: 'ans' + (c.media.images.length > 1 ? ' ph' : '') }, para(el('b', { textContent: c.name }), ', ' + c.meta + '. ' + c.description)); c.media.images.forEach((/** @type {any} */ m) => d.append(el('img', { src: m.src, alt: m.alt }))); d.append(para('Con ' + c.stack.join(', ') + '. ', c.link ? A(c.link.href, c.link.label) : '')); return [d]; };
  const list = (/** @type {any[]} */ x) => x.map(w => para(el('b', { textContent: w.title }), ' ' + w.desc));
  /** Devuelve [respuesta, buscadores] o null. */
  const know = (/** @type {string} */ raw) => {
    const q = flat(raw), m = q.replace(/,/g, '.').replace(/ por /g, '*').replace(/ mas /g, '+').replace(/ menos /g, '-').match(/(-?\d+(?:\.\d+)?)\s*([+\-*x/])\s*(-?\d+(?:\.\d+)?)/);
    if (m) { const a = +m[1], b = +m[3], r = m[2] === '+' ? a + b : m[2] === '-' ? a - b : m[2] === '/' ? a / b : a * b; return [para(isFinite(r) ? 'Son ' + Math.round(r * 1e6) / 1e6 + '. Lo hice con ábaco.' : 'Dividir por cero no es de buena educación.')]; }
    if (/que hora|hora es/.test(q)) return [para('En Medellín son las ' + new Date().toLocaleTimeString('es-CO', { timeZone: 'America/Bogota', hour: 'numeric', minute: '2-digit' }) + '. Iván trabaja en remoto desde allá.')];
    const pr = P.projects.find((/** @type {any} */ r) => has(q, r.short) || has(q, r.slug) || has(q, r.slug.replace(/-/g, ' '))); if (pr) return [para(el('b', { textContent: pr.short }), ': ' + pr.title + '. ' + pr.note + '.'), para('El caso completo está ', A('/trabajo/' + pr.slug + '/', 'aquí'), '.')];
    const jb = P.experience.find((/** @type {any} */ j) => j.org.split(' / ').some((/** @type {string} */ o) => has(q, o))), cs = P.cases.find((/** @type {any} */ c) => has(q, c.name)); if (jb || cs) return [...(jb ? jobText(jb) : []), ...(cs ? caseText(cs) : [])];
    const st = stack.filter((/** @type {string} */ s) => has(q, s) || (s === 'Next.js' && has(q, 'next')) || (s === 'Node.js' && has(q, 'node')) || (s === 'PostgreSQL' && has(q, 'postgres'))); if (st.length) return [para('Claro que sí. ' + st.join(' y ') + ' ' + (st.length > 1 ? 'están' : 'está') + ' en su caja de herramientas.'), ...P.stackGroups.filter((/** @type {any} */ g) => g.items.some((/** @type {string} */ i) => st.indexOf(i) >= 0)).map((/** @type {any} */ g) => para(el('b', { textContent: g.label + ': ' }), g.items.join(', ')))];
    const cu = P.cases.filter((/** @type {any} */ c) => c.stack.some((/** @type {string} */ s) => has(q, s))); if (cu.length) return [para('Aparece en estos casos: ' + cu.map((/** @type {any} */ c) => c.name + ' (' + c.meta + ')').join(', ') + '.'), ...cu.slice(0, 1).flatMap(caseText)];
    if (/contact|hablar|escrib|correo|email|telefono|linkedin|contrat/.test(q)) return [para(P.copy.contactBody), para(A(P.links.linkedin, 'LinkedIn'), ' o ', A(P.links.github, 'GitHub'), '. El teléfono no lo doy: soy discreto.')];
    if (/salud|fintech|saas|sector|clinic|pacient|medic|pagos/.test(q)) return [para('Sus sectores: ' + P.facts[2].v + '.'), ...P.experience.filter((/** @type {any} */ j) => j.roles.some((/** @type {any} */ r) => /salud|pagos/.test(r.desc))).flatMap(jobText)];
    if (/hobb|pasatiempo|no trabaja|tiempo libre|fuera del|divierte|gusta/.test(q)) return list(P.hobbies);
    if (/lider|equipo|jefe|manda/.test(q)) return list(P.leadership); if (/como trabaja|decision|decide|metodo|forma de trabajar|migr/.test(q)) return list(P.waysOfWorking);
    if (/ahora|actual|donde trabaja/.test(q)) return jobText(P.experience[0]); if (/donde (vive|esta|queda)|ciudad|pais|ubica|remoto/.test(q)) return [para(P.profile.location + '.')];
    if (/trayectoria|experiencia|carrera|empleo|trabajos|donde ha/.test(q)) return P.experience.flatMap(jobText); if (/caso|trabajo|empresa|pantalla/.test(q)) return P.cases.flatMap(caseText);
    if (/proyecto|construy|hace por fuera|propio/.test(q)) return [para(P.copy.projectsIntro), ...P.projects.map((/** @type {any} */ r) => para(A('/trabajo/' + r.slug + '/', r.short), ': ' + r.title))];
    if (/stack|tecnolog|herramient|lenguaje|program/.test(q)) return P.stackGroups.map((/** @type {any} */ g) => para(el('b', { textContent: g.label + ': ' }), g.items.join(', ')));
    if (/cuant|numero|cifra|visitas|vistas|desde cuando|anos/.test(q) && !/edad|anos tiene/.test(q)) return P.numbers.map((/** @type {any} */ n) => para(el('b', { textContent: n.value }), ' ' + n.label));
    if (/edad|anos tiene|soltero|novia|gana|sueldo|salario/.test(q)) return [para('Un mayordomo sabe esas cosas. Un buen mayordomo no las dice.')]; if (/google/.test(q)) return [para('Un muchacho nuevo que no saluda ni deja nombre. No creo que dure.')];
    if (/sentido de la vida|42/.test(q)) return [para('42. Es el apartamento del fondo; timbre dos veces.')]; if (/anselmo|mayordomo|quien eres|robot|inteligencia/.test(q)) return [para('Soy un mayordomo de palabras clave. No pienso: ordeno, planto cara de saber y casi siempre acierto.')]; if (/clima|llueve|lluvia/.test(q)) return [para('Lleve sombrilla. No lo sé, pero nunca he visto que sobre.')];
    if (/cobol|java|php|ruby|rust|cobol|c\+\+|perl|flash/.test(q)) return [para('Esa no la veo en su lista. Le puedo mostrar las que sí: ' + stack.slice(0, 8).join(', ') + '...')];
    if (/quien|ivan|santander|biograf/.test(q)) return [para(el('b', { textContent: P.profile.name }), ', ' + P.profile.roleFull + ' en ' + P.profile.locationShort + '. ' + P.profile.lead)];
    return null;
  };
  const show = (/** @type {string} */ q) => {
    $('uq').textContent = q || '(nada todavía)'; $('q').value = q; const a = q && know(q); $('sy').replaceChildren(...(a || [para(q ? 'Me temo que esa no me la sé, y prefiero decirlo a inventar. Pruebe con una de las de abajo.' : 'Escriba una pregunta en la caja amarilla, por favor.')]));
    const b = $('bu'); b.classList.add('bow'); setTimeout(() => b.classList.remove('bow'), 700); $('fb').textContent = '';
    $('ot').textContent = q ? 'Infoseek: 3.481.022 páginas con la palabra «' + (q.split(/\s+/).pop() || '').replace(/[?¿]/g, '') + '». Lycos: un perro negro que no contesta. WebCrawler: sigue gateando.' : 'Los demás buscadores tampoco leen el pensamiento.';
  };
  const go = (/** @type {string} */ q) => { history.pushState(null, '', '?q=' + encodeURIComponent(q)); show(q); scrollTo(0, 0); };
  /** @type {[string,string[],string][]} */
  const T = [['¿Qué es', P.projects.map((/** @type {any} */ r) => r.short), '?'], ['¿Qué hizo Iván en', P.experience.map((/** @type {any} */ j) => j.org), '?'], ['¿Sabe usar', stack, '?'], ['Muéstreme el caso', P.cases.map((/** @type {any} */ c) => c.name), ''], ['¿Cómo', ['trabaja', 'lidera un equipo', 'se divierte'], '?'], ['¿Dónde', ['trabaja ahora', 'vive', 'ha hecho carrera'], '?']];
  T.forEach(([a, o, z]) => { const s = el('select', {}, ...o.map(x => el('option', { textContent: x }))); s.setAttribute('aria-label', a + '...'); const f = () => a + ' ' + s.value + z; s.onchange = () => { $('q').value = f(); }; $('rs').append(el('div', { className: 'r' }, el('button', { className: 'go', textContent: 'Preguntar', onclick: () => go(f()) }), el('span', {}, a + ' ', s, ' ' + z))); });
  $('f').onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); go($('q').value.trim()); }; addEventListener('popstate', () => show(new URLSearchParams(location.search).get('q') || ''));
  $('ok').onclick = () => { $('fb').textContent = 'Con mucho gusto. Anotado en la minuta.'; }; $('no').onclick = () => { $('fb').textContent = 'Mil disculpas. Despediré al diccionario.'; }; let n = 0; $('bu').onclick = () => { $('fb').textContent = ''; $('sy').replaceChildren(para(['¿Otra pregunta?', 'Aquí sigo, hasta las seis.', 'Puede usar los desplegables: para eso los engrasé.'][n++ % 3])); };
  show((new URLSearchParams(location.search).get('q') || '').slice(0, 140));
}, { profile: p.profile, stackGroups: p.stackGroups, projects: p.projects, experience: p.experience, cases: p.cases, copy: p.copy, links: p.links, facts: p.facts, hobbies: p.hobbies, leadership: p.leadership, waysOfWorking: p.waysOfWorking, numbers: p.numbers })}`;

const mirilla = () => `${STYLE}<style>.kh{background:#5a3214;border:6px ridge #8a5a2a;padding:20px 10px;text-align:center}.kh svg{width:min(420px,100%);height:auto}.kh foreignObject div{color:#fff;font:700 13px/1.25 Arial,sans-serif;display:grid;place-items:center;height:100%;text-align:center}</style><main class="w"><a class="logo" href="${BASE}">Ask <b>Jeeves</b></a><h1>Mira por el ojo de la puerta</h1><p>Lo que otras visitas (inventadas) le preguntan a Jeeves en este momento. Es de mala educaci&oacute;n. Por eso es divertido.</p>
<div class="kh"><svg viewBox="0 0 300 230" role="img" aria-label="Ojo de cerradura"><path d="M150 8a92 92 0 0 1 60 162l22 52H68l22-52A92 92 0 0 1 150 8z" fill="#0b1a3a" stroke="#d9b84a" stroke-width="8"/><foreignObject x="76" y="36" width="148" height="120"><div id="k" aria-live="off"></div></foreignObject></svg></div>
<p><button class="go" id="ps" aria-pressed="false">Taparse un ojo (pausa)</button> <button class="go" id="nx">Siguiente chismoso</button> <a id="as" href="${url('respuesta')}">Preguntar eso mismo</a></p>${NAV}</main><div class="w">${FOOT}</div>
${run(function (/** @type {string[]} */ A) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), X = A.concat(['¿Cómo le pongo música de fondo a mi página?', '¿Se puede revisar el correo desde el celular? (jajaja)', '¿Cuánto pesa Internet?', '¿Iván sabe TypeScript o solo lo finge?']); let i = Math.floor(Math.random() * X.length), on = !matchMedia('(prefers-reduced-motion:reduce)').matches;
  const go = () => { i = (i + 1) % X.length; $('k').textContent = X[i]; $('as').href = '/versions/askjeeves-1998/respuesta/?q=' + encodeURIComponent(X[i]); }, lab = () => { $('ps').textContent = on ? 'Taparse un ojo (pausa)' : 'Destaparse el ojo'; $('ps').setAttribute('aria-pressed', String(!on)); }; go(); lab(); setInterval(() => { if (on) go(); }, 3200); $('nx').onclick = go; $('ps').onclick = () => { on = !on; lab(); };
}, ASKED)}`;

const acerca = (/** @type {Portfolio} */ p) => `${STYLE}<main class="w"><a class="logo" href="${BASE}">Ask <b>Jeeves</b></a><h1>El se&ntilde;or de la casa: ${esc(p.profile.name)}</h1><p>${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p>${form()}${NAV}
<h2>Lo que m&aacute;s preguntan en la puerta</h2>${[['¿Dónde está?', esc(p.profile.location)], ['¿En números?', p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>')], ['¿Dónde ha trabajado?', p.experience.map(j => `<a href="${url('respuesta')}?q=${encodeURIComponent(`¿Qué hizo Iván en ${j.org}?`)}">${esc(j.org)}</a> (${esc(j.period)})`).join('<br>')], ['¿Qué construye por fuera?', p.projects.map(r => `<a href="${projectUrl(r)}">${esc(r.short)}</a>`).join(', ')], ['¿Qué casos hay?', p.cases.map(c => `<a href="${url('respuesta')}?q=${encodeURIComponent(`Muéstreme el caso ${c.name}`)}">${esc(c.name)}</a>, ${esc(c.meta)}`).join('<br>')], ['¿Cómo trabaja y cómo lidera?', [...p.waysOfWorking, ...p.leadership].map(w => `<b>${esc(w.title)}</b> ${esc(w.desc)}`).join('<br>')], ['¿Cómo le hablo?', `<a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> o <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`]].map(([a, b]) => `<details><summary><b>${esc(a)}</b></summary><p>${b}</p></details>`).join('')}</main><div class="w">${FOOT}</div>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'askjeeves-1998',
  title: 'Ask Jeeves (1998) — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `Ask Jeeves — ${n}`, body: home(p) },
      { path: 'respuesta', title: `Jeeves contesta — ${n}`, body: respuesta(p) },
      { path: 'mirilla', title: `Por el ojo de la puerta — ${n}`, body: mirilla() },
      { path: 'acerca', title: `Jeeves: quién es ${n}`, body: acerca(p) },
    ];
  },
};
