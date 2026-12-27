// @ts-check
/**
 * «Enciclopedia wiki, 2001» — Homenaje a la primera Wikipedia, cuando corría en
 * UseModWiki: página blanca, enlaces CamelCase y un «?» en lo que nadie ha escrito.
 * El sello redondo de texto está rehecho en SVG. Es
 * un wiki de verdad en tu navegador: se edita, guarda historial con diferencias y
 * alimenta los cambios recientes.
 *
 * Fuentes: Wikipedia («UseModWiki», «History of Wikipedia»: primera edición
 * conservada, 15 de enero de 2001) y capturas de 2001 en Wikimedia Commons.
 */
import { esc, plainUrl, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/wikipedia-2001/';
const js = (/** @type {unknown} */ o) => JSON.stringify(o).replace(/</g, '\\u003c');

const STYLE = `<style>
body{background:#fff;color:#000;font:16px/1.25 "Times New Roman",Times,serif;margin:8px;overflow-wrap:break-word}a{color:#00f}a:visited{color:#551a8b}h1{font-size:32px;margin:4px 0 14px}h1 a{color:#00f}.sm{font-size:11px;margin:0 0 2px}
.lg{float:right;width:112px;height:112px;margin:0 0 4px 12px}hr{margin:8px 0;clear:none}h2{font-size:22px;margin:14px 0 6px}ul{margin:8px 0}.in{margin:8px 0 8px 38px}
textarea{width:100%;box-sizing:border-box;height:340px;font:14px "Courier New",monospace}input,button{font:14px "Times New Roman",Times,serif}button{padding:2px 8px}
.o{background:#ffffaf}.n{background:#cfffcf}.o,.n{font:13px "Courier New",monospace;padding:3px 6px;margin:2px 0;white-space:pre-wrap}#v img{max-width:min(320px,100%);height:210px;object-fit:cover;object-position:top}.pv{border:1px solid #000;padding:0 10px}footer{font-size:12px;margin-top:22px;border-top:1px solid #aaa;padding-top:6px}
@media (max-width:560px){.lg{width:74px;height:74px}h1{font-size:26px}a{line-height:1.55}button{padding:8px 12px}.in{margin-left:14px}.sm{font-size:14px}}
</style>`;

const camel = (/** @type {string} */ s) => { const w = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^A-Za-z0-9]+/).filter(Boolean); const j = w.map(x => x[0].toUpperCase() + x.slice(1).toLowerCase()).join(''); return w.length > 1 ? j : j.slice(0, -1) + j.slice(-1).toUpperCase(); };

/** Con prefijo ya es CamelCase: no hace falta torcer la última letra. */
const plain = (/** @type {string} */ s) => { const c = camel(s); return c[0] + c.slice(1, -1) + (/[^a-zA-Z0-9]/.test(s) ? c.slice(-1) : c.slice(-1).toLowerCase()); };

/** El fondo inicial: artículos en marcado UseMod, armados con los datos. */
function articles(/** @type {Portfolio} */ p) {
  /** @type {Record<string,string>} */
  const A = {};
  const jn = (/** @type {string} */ o) => `${camel(o)}`, cn = (/** @type {{name:string}} */ c) => `Caso${plain(c.name)}`, pn = (/** @type {{short:string}} */ r) => `Proyecto${plain(r.short)}`;
  const bl = (/** @type {{title:string,desc:string}[]} */ x) => x.map(w => `* '''${w.title}''' ${w.desc}`).join('\n');
  A.PortadA = `'''WikiPedia''' es una enciclopedia libre que escribe cualquiera. De momento sabe mucho de una sola persona, IvanSantander, y casi nada del resto del universo. Se aceptan refuerzos.

== Lo que ya hay ==
* '''La persona:''' IvanSantander, TrayectoriA, EnNumeros, FueraDelTrabajo, ComoContactarlo
* '''El oficio:''' TrabajoEnEmpresa, ProyectosPropios, ComoTrabaja, ComoLidera, CajaDeHerramientas
* '''Los lugares:''' ${p.experience.map(j => jn(j.org)).join(', ')}
* '''Todo lo demás:''' MedellinColombia, EnsayoClinico, HistoriaDelTinto, LaTostadora, MonstruoDeEspagueti, ElSentidoDeLaVida

== Antes de tocar algo ==
Lee QueEsUnWiki y ComoSeEdita. El desorden se hace en el PatioDePruebas. Las peleas, en GuerraDeEdiciones. Si falta un tema, va en TemasPedidos.

----
De dónde sale esto: AcercaDeEstaVersion.`;
  A.IvanSantander = `'''${p.profile.name}''' es ${p.profile.roleFull} en ${jn(p.experience[0].org)}. Vive en MedellinColombia y trabaja en remoto.

${p.profile.lead}

== Resumen ==
${p.facts.map(f => `* '''${f.k}:''' ${f.v}`).join('\n')}

== Véase también ==
TrayectoriA, TrabajoEnEmpresa, ProyectosPropios, ComoTrabaja, ComoLidera, CajaDeHerramientas, FueraDelTrabajo, ComoContactarlo`;
  A.TrabajoEnEmpresa = `${p.copy.casesIntro}\n\n${p.cases.map(c => `* ${cn(c)}: ${c.meta}`).join('\n')}\n\nVolver a IvanSantander.`;
  p.cases.forEach(c => { A[cn(c)] = `'''${c.name}''' (${c.meta}). ${c.description}\n\n${c.media.images.map(m => m.src).join(' ')}\n\nHecho con ${c.stack.join(', ')}. Ver CajaDeHerramientas.${c.link ? `\n\nEnlace externo: [${plainUrl(c.link.href)} ${c.link.label}]` : ''}\n\nOtros casos: ${p.cases.filter(x => x !== c).map(cn).join(', ')}`; });
  A.ProyectosPropios = `${p.copy.projectsIntro}\n\n${p.projects.map(r => `* ${pn(r)}: ${r.title}`).join('\n')}`;
  p.projects.forEach((r, i) => { A[pn(r)] = `'''${r.short}''': ${r.title}.\n\n${r.note}.\n\nEl caso completo: [${projectUrl(r)} ${r.short}]\n\n''Este artículo es un esbozo. Puedes ampliarlo.''\n\nSiguiente en la repisa: ${pn(p.projects[(i + 1) % p.projects.length])}. Todos: ProyectosPropios.`; });
  A.TrayectoriA = `Los lugares por donde ha pasado IvanSantander, del más reciente al más antiguo.\n\n${p.experience.map(j => `* ${jn(j.org)} (${j.period})`).join('\n')}`;
  p.experience.forEach((j, i) => { const n = p.experience[i + 1], c = p.cases.find(x => camel(x.name) === jn(j.org)); A[jn(j.org)] = `'''${j.org}'''. Allí trabajó IvanSantander: ${j.period}.\n\n${j.roles.map(r => `* '''${r.title}''' ${r.desc}`).join('\n')}${c ? `\n\nTambién hay un artículo del producto: ${cn(c)}.` : ''}\n\n${n ? `Antes de eso: ${jn(n.org)}.` : 'Antes de eso, la enciclopedia no tiene registros.'} Ver TrayectoriA.`; });
  A.ComoTrabaja = `${bl(p.waysOfWorking)}\n\nVer también ComoLidera.`;
  A.ComoLidera = `${bl(p.leadership)}\n\nVer también ComoTrabaja.`;
  A.CajaDeHerramientas = p.stackGroups.map(g => `== ${g.label} ==\n${g.items.join(', ')}`).join('\n\n');
  A.FueraDelTrabajo = `${bl(p.hobbies)}\n\nAlgunos de esos ratos terminaron en ProyectosPropios.`;
  A.EnNumeros = p.numbers.map(n => `* '''${n.value}''' ${n.label}`).join('\n');
  A.ComoContactarlo = `${p.copy.contactHeading} ${p.copy.contactBody}\n\n* [${plainUrl(p.links.linkedin)} LinkedIn]\n* [${plainUrl(p.links.github)} GitHub]`;
  A.MedellinColombia = 'Ciudad donde vive IvanSantander. Para el resto del artículo hace falta alguien con tiempo y con ganas de discutir sobre el clima. ¿Tú?\n\nVer HistoriaDelTinto.';
  A.EnsayoClinico = 'Estudio que prueba un tratamiento en personas con un plan escrito, datos bien tomados y mucha paciencia. Las herramientas de CasoLearup acompañan a los equipos que los hacen.';
  A.HistoriaDelTinto = "En Colombia, el '''tinto''' es café negro y no vino. Este dato ha salvado más de un almuerzo de negocios.\n\nTodavía no existe el aviso de «cita requerida», así que hay que creernos.";
  A.LaTostadora = 'Electrodoméstico. Unidad de medida informal: si un programa corre en una tostadora, está bien hecho. Ver ProyectoModo7.';
  A.WikiPedia = 'Una enciclopedia que escribe cualquiera, incluido tú. Empezó en enero de 2001 y esta copia tiene pocas páginas, casi todas sobre IvanSantander. Ayuda a corregir ese sesgo: TemasPedidos.';
  A.QueEsUnWiki = 'Un sitio que cualquiera puede cambiar. No se rompe porque todo queda en el historial. Sí, suena a mala idea. No, no lo es.';
  A.ComoSeEdita = "Pulsa «Cambiar esta página» al final.\n\n* Dos comillas simples para ''cursiva'', tres para '''negrita'''.\n* Asterisco al comienzo para listas.\n* == Título == para los títulos.\n* Junta dos palabras con mayúscula y se vuelve un enlace. Si nadie ha escrito esa página sale un signo de pregunta: púlsalo y créala.\n\nPractica en la PatioDePruebas.";
  A.PatioDePruebas = 'Aquí se puede hacer cualquier desorden.\n\nLa última persona que pasó dejó esto: asdfasdf';
  A.TemasPedidos = 'Temas que alguien debería escribir:\n\n* ElBotonDeCancelar\n* PorQueNoHayTilde en los enlaces\n* CosasQueSeArreglanReiniciando';
  A.GuerraDeEdiciones = "Cuando dos personas cambian la misma página una y otra vez.\n\nEjemplo en curso: '''la pizza con piña es buena'''.\n\n''Aviso: el usuario PinaNunca vigila este artículo.''";
  A.AcercaDeEstaVersion = "Recreación de la Wikipedia de 2001, que corría en un programa llamado UseModWiki. La primera edición que se conserva de ella es del 15 de enero de 2001. Sin relación con la Fundación Wikimedia.\n\nLos cambios que hagas se guardan solo en tu navegador. Los demás editores son inventados.\n\n* [/versions/ Todas las versiones]\n* [/ ivansantander.com]";
  return A;
}

/** Marcado UseMod a HTML. Corre en el build (portada) y en el navegador. Escapa primero, siempre. */
function wiki(/** @type {string} */ src, /** @type {(n:string)=>boolean} */ has) {
  const e = (/** @type {string} */ s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'), hold = /** @type {string[]} */ ([]), keep = (/** @type {string} */ h) => '\u0001' + (hold.push(h) - 1) + '\u0002', ok = (/** @type {string} */ u) => /^(https?:\/\/|\/(?!\/))[^\s"'<>]*$/.test(u);
  const inl = (/** @type {string} */ s) => e(s).replace(/\[(\S+) ([^\]]+)\]/g, (m, u, t) => ok(u) ? keep('<a href="' + u + '"' + (!/^http/.test(u) ? '' : ' target="_blank" rel="noopener noreferrer"') + '>[' + t + ']</a>') : m).replace(/(^|\s)(\/img\/portafolio\/[\w-]+\.webp)/g, (m, a, u) => a + keep('<img src="' + u + '" alt="Pantalla del caso">')).replace(/https?:\/\/[^\s<>&"']+/g, u => keep('<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + '</a>')).replace(/\b[A-Z][a-z0-9]+(?:[A-Z][a-z0-9]*)+\b/g, n => keep(has(n) ? '<a href="?' + n + '">' + n + '</a>' : n + '<a href="?action=edit&amp;id=' + n + '" aria-label="Crear ' + n + '">?</a>')).replace(/'''(.+?)'''/g, '<b>$1</b>').replace(/''(.+?)''/g, '<i>$1</i>');
  let out = '', ul = false; src.split(/\n/).forEach(l => { const li = /^\*\s*(.*)/.exec(l); if (li && !ul) { out += '<ul>'; ul = true; } if (!li && ul) { out += '</ul>'; ul = false; } const h = /^==\s*(.+?)\s*==\s*$/.exec(l); if (li) out += '<li>' + inl(li[1]) + '</li>'; else if (h) out += '<h2>' + inl(h[1]) + '</h2>'; else if (/^----/.test(l)) out += '<hr>'; else if (l[0] === ':') out += '<div class="in">' + inl(l.slice(1).trim()) + '</div>'; else if (l.trim()) out += '<p>' + inl(l) + '</p>'; }); if (ul) out += '</ul>';
  return out.replace(/\u0001(\d+)\u0002/g, (_, i) => hold[+i]);
}

/** El sello de la casa: un pocillo de tinto lleno de letras. */
const LOGO = `<svg class="lg" viewBox="0 0 112 112" role="img" aria-label="Wikipedia: una esfera hecha de texto"><defs><radialGradient id="wg" cx=".38" cy=".32"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#ddd"/><stop offset="1" stop-color="#888"/></radialGradient><clipPath id="wc"><circle cx="56" cy="56" r="52"/></clipPath></defs><circle cx="56" cy="56" r="53" fill="url(#wg)" stroke="#555"/><g clip-path="url(#wc)" font-family="Times New Roman,serif" fill="#222">${['quien escribe una enciclopedia', 'entre todos descubre que nadie', 'sabe todo, pero que alguien, en', 'WIKIPEDIA', 'alguna parte, sí sabe eso que', 'falta, y que a las tres de la', 'mañana se levanta a corregirlo'].map((l, i) => `<path id="wl${i}" d="M4 ${20 + i * 13}Q56 ${12 + i * 13 + (i - 3) * 5} 108 ${20 + i * 13}" fill="none"/><text font-size="${i === 3 ? 17 : 8.5}" font-weight="${i === 3 ? 700 : 400}"><textPath href="#wl${i}" startOffset="50%" text-anchor="middle">${l}</textPath></text>`).join('')}</g></svg>`;

function client(/** @type {Record<string,string>} */ SEED) {
  const wiki = /** @type {any} */ (window).WK, $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), KEY = 'wikipedia-2001-wiki', V = $('v'), Q = location.search.slice(1), U = new URLSearchParams(location.search), act = U.get('action') || '', id = (act || U.has('search') ? U.get('id') || '' : decodeURIComponent(Q)).replace(/[^\w]/g, '') || 'PortadA';
  const el = (/** @type {string} */ t, /** @type {any=} */ o, .../** @type {any[]} */ k) => { const e = Object.assign(document.createElement(t), o || {}); e.append(...k); return e; }, A = (/** @type {string} */ h, /** @type {string} */ t) => el('a', { href: h, textContent: t });
  /** @type {any} */ let S = null; try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { /* wiki nuevo */ }
  if (!S || !S.h) S = { h: {}, who: 'visitante', big: false };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { return false; } };
  const W = ['LectorDePaso', 'SeñoraDeLasComas', 'BotNumeroUno', 'PinaNunca'], names = Object.keys(SEED);
  const seedDate = (/** @type {string} */ n) => new Date(2001, 0, 16 + names.indexOf(n) % 28, 9 + names.indexOf(n) % 9, (names.indexOf(n) * 17) % 60).getTime();
  const hist = (/** @type {string} */ n) => (S.h[n] || []).concat(SEED[n] ? [{ t: SEED[n], w: W[names.indexOf(n) % 3], d: seedDate(n), s: 'primera versión' }] : []);
  const has = (/** @type {string} */ n) => hist(n).length > 0, when = (/** @type {number} */ d) => new Date(d).toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short' });
  const user = (/** @type {string} */ w) => w === S.who ? A('?action=prefs', w) : el('span', { textContent: w });
  const title = (/** @type {any[]} */ ...k) => { $('t').replaceChildren(...k); document.title = $('t').textContent + ' — Iván Santander'; };
  const commit = (/** @type {string} */ n, /** @type {string} */ t, /** @type {string} */ s, /** @type {string} */ w) => { (S.h[n] = S.h[n] || []).unshift({ t, s, w, d: Date.now() }); S.h[n].length = Math.min(S.h[n].length, 12); return save(); };
  const diff = (/** @type {string} */ a, /** @type {string} */ b) => { const x = a.split('\n'), y = b.split('\n'), d = el('div'), o = x.filter(l => y.indexOf(l) < 0), n = y.filter(l => x.indexOf(l) < 0); if (o.length) d.append(el('p', { textContent: 'Salió:' }), ...o.map(l => el('div', { className: 'o', textContent: l || ' ' }))); if (n.length) d.append(el('p', { textContent: 'Entró:' }), ...n.map(l => el('div', { className: 'n', textContent: l || ' ' }))); if (!o.length && !n.length) d.append(el('p', { textContent: 'No hay diferencias. Alguien guardó por guardar.' })); return d; };
  const foot = (/** @type {any[]} */ ...k) => $('ft').replaceChildren(...k); if (S.big) V.style.fontSize = '20px';
  if (U.has('search')) {
    const q = (U.get('search') || '').trim(), f = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), all = [...new Set(names.concat(Object.keys(S.h)))].sort(), r = all.filter(n => f(n + ' ' + hist(n)[0].t).indexOf(f(q)) >= 0); title('Buscar: ' + (q || 'todo')); V.replaceChildren(el('p', {}, ...r.flatMap(n => [A('?' + n, n), el('br')])), el('p', { textContent: r.length + ' páginas.' })); if (!r.length) V.append(el('p', {}, 'Nadie ha escrito de eso. ', A('?action=edit&id=TemasPedidos', 'Pídelo'), ' o escríbelo tú.')); $('sq').value = q; foot();
  } else if (act === 'rc' || id === 'RecentChanges') {
    title('Cambios recientes'); const L = [...new Set(names.concat(Object.keys(S.h)))].map(n => ({ n, r: hist(n)[0], k: hist(n).length })).sort((a, b) => b.r.d - a.r.d); let day = '', ul = el('ul'); V.replaceChildren(el('p', { textContent: 'Cambios recientes. Los tuyos salen arriba con la fecha de hoy, unos 25 años después que los demás.' }));
    L.slice(0, 45).forEach(x => { const d = new Date(x.r.d).toLocaleDateString('es-CO', { dateStyle: 'long' }); if (d !== day) { day = d; ul = el('ul'); V.append(el('b', { textContent: d }), ul); } ul.append(el('li', {}, A('?action=diff&id=' + x.n, '(dif)'), ' ', A('?' + x.n, x.n), ' ' + new Date(x.r.d).toLocaleTimeString('es-CO', { timeStyle: 'short' }) + ' ', x.k > 1 ? A('?action=history&id=' + x.n, '(' + x.k + ' cambios)') : '', ' ', el('b', { textContent: x.r.s ? '[' + x.r.s + ']' : '' }), ' . . . . . ', user(x.r.w))); }); foot();
  } else if (act === 'prefs' || id === 'Preferences') {
    title('Ajustes'); const n = el('input', { value: S.who, size: 24, maxLength: 24 }), b = el('input', { type: 'checkbox', checked: S.big }), m = el('p'); n.setAttribute('aria-label', 'Nombre'); m.setAttribute('role', 'status'); const f = el('form', {}, el('p', {}, 'Nombre: ', n), el('p', {}, el('label', {}, b, ' Letra grande')), el('button', { textContent: 'Guardar' })); f.onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); S.who = n.value.replace(/[^\wáéíóúñÁÉÍÓÚÑ]/g, '') || 'visitante'; S.big = b.checked; V.style.fontSize = S.big ? '20px' : ''; m.textContent = save() ? 'Guardado. Hola, ' + S.who + '.' : 'Tu navegador no dejó guardar.'; }; b.onchange = () => { V.style.fontSize = b.checked ? '20px' : ''; m.textContent = 'Así se vería. Falta guardar.'; };
    V.replaceChildren(f, m, el('p', {}, el('button', { textContent: 'Olvidar todas mis ediciones', onclick: () => { const c = Object.keys(S.h).length; S.h = {}; save(); m.textContent = c ? 'Listo: ' + c + ' página(s) volvieron a enero de 2001.' : 'No habías editado nada. Es muy buen momento para empezar.'; } }))); foot();
  } else if (act === 'edit') {
    title('Cambiando ' + id); const cur = has(id) ? hist(id)[0].t : 'Escribe aquí la página nueva.', t = el('textarea', { value: cur, spellcheck: false }), s = el('input', { size: 40, maxLength: 80 }), pv = el('div'), m = el('p'); t.setAttribute('aria-label', 'Texto de ' + id); s.setAttribute('aria-label', 'Resumen'); m.setAttribute('role', 'status');
    s.oninput = () => { m.textContent = 'Resumen: ' + s.value; };
    const f = el('form', {}, t, el('p', {}, 'Resumen: ', s), el('p', {}, el('button', { textContent: 'Guardar' }), ' ', el('button', { type: 'button', textContent: 'Ver antes', onclick: () => { pv.className = 'pv'; pv.innerHTML = '<h2>Así quedaría</h2>' + wiki(t.value, has); } }), ' ', el('button', { type: 'button', textContent: 'Insertar firma', onclick: () => { t.value += '\n-- ' + S.who; m.textContent = 'Firmado como ' + S.who + '. El nombre se cambia en Ajustes.'; } })), m);
    f.onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); if (t.value === cur) { m.textContent = 'No cambiaste nada. Ni una coma. Mueve algo y vuelve a guardar.'; return; } if (!commit(id, t.value, s.value.trim(), S.who)) { m.textContent = 'Tu navegador no dejó guardar.'; return; } if (id === 'GuerraDeEdiciones') { try { sessionStorage.setItem('wikipedia-2001-guerra', '1'); } catch (x) { /* paz */ } } location.href = '?' + id; }; V.replaceChildren(f, pv, el('p', {}, A('?' + (has(id) ? id : 'PortadA'), has(id) ? 'Volver sin guardar' : 'Volver a PortadA'), ' | ', A('?HowDoesOneEditaPage', 'Ayuda de edición'))); foot();
  } else if (act === 'history' || act === 'diff') {
    const H = hist(id), i = Math.min(+(U.get('r') || 0), H.length - 1); title((act === 'diff' ? 'Diferencias en ' : 'Historia de '), A('?' + id, id));
    if (!H.length) V.replaceChildren(el('p', {}, 'Esa página no existe todavía. ', A('?action=edit&id=' + id, 'Créala'))); else if (act === 'diff') V.replaceChildren(el('p', { textContent: 'Revisión ' + (H.length - i) + ', ' + when(H[i].d) + ', por ' + H[i].w + (H[i].s ? '. ' + H[i].s : '') }), H[i + 1] ? diff(H[i + 1].t, H[i].t) : el('p', { textContent: 'Es la primera revisión: todo es nuevo.' }), el('hr'), el('div', { innerHTML: wiki(H[i].t, has) }));
    else V.replaceChildren(...H.map((r, k) => el('p', {}, 'Versión ' + (H.length - k) + ' . . . ', A('?action=diff&id=' + id + '&r=' + k, k ? 'Ver' : '(actual)'), ' ' + when(r.d) + ' por ', user(r.w), r.s ? ' [' + r.s + '] ' : ' ', k ? el('button', { textContent: 'Restaurar', onclick: () => { commit(id, r.t, 'vuelve a la revisión ' + (H.length - k), S.who); location.reload(); } }) : ''))); foot(A('?' + id, 'Volver a la página'));
  } else {
    const H = hist(id); title(A('?search=' + id, id)); $('t').firstChild.title = 'Buscar páginas que enlazan aquí';
    if (H.length) { if (id !== 'PortadA' || S.h.PortadA) V.innerHTML = wiki(H[0].t, has); foot(A('?action=edit&id=' + id, 'Cambiar esta página'), ' | ', A('?action=history&id=' + id, 'Ver versiones anteriores'), el('br'), 'Último cambio: ' + when(H[0].d) + ' por ', user(H[0].w), ' ', A('?action=diff&id=' + id, '(dif)')); } else { V.replaceChildren(el('p', { textContent: 'Escribe aquí la página nueva.' }), el('p', { textContent: 'Nadie ha escrito «' + id + '». En esta época eso era lo normal, y también la invitación.' })); foot(A('?action=edit&id=' + id, 'Cambiar esta página')); }
    let war = ''; try { war = sessionStorage.getItem('wikipedia-2001-guerra') || ''; sessionStorage.removeItem('wikipedia-2001-guerra'); } catch (e) { /* paz */ }
    if (id === 'GuerraDeEdiciones' && war) setTimeout(() => { commit(id, SEED[id].replace('es buena', 'es un ERROR') + '\n\nNo insistas. -- PinaNunca', 'revertido. otra vez.', 'PinaNunca'); V.prepend(el('p', { className: 'o', textContent: 'Mientras leías, PinaNunca revirtió tu cambio. ' }, A('?GuerraDeEdiciones', 'Recargar'), ' o ', A('?action=edit&id=GuerraDeEdiciones', 'contraatacar'), '.')); }, 2500);
  }
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'wikipedia-2001',
  title: 'Wikipedia (2001) — Iván Santander',
  render(p) {
    const A = articles(p);
    return `${STYLE}${LOGO}<main><h1 id="t"><a href="?search=PortadA">PortadA</a></h1>
<nav class="sm" aria-label="Wiki"><a href="?PortadA">Portada</a> | <a href="?action=rc">Cambios recientes</a> | <a href="?action=prefs">Ajustes</a></nav><hr>
<div id="v">${wiki(A.PortadA, n => n in A)}</div></main>
<hr style="clear:both"><nav aria-label="Pie del wiki"><a href="?PortadA">Portada</a> | <a href="?action=rc">Cambios recientes</a> | <a href="?action=prefs">Ajustes</a></nav>
<div id="ft"></div><form action="${BASE}"><label>Buscar: <input name="search" id="sq" size="20"></label> <button>Ir</button></form>
<footer>Recreaci&oacute;n de la Wikipedia de 2001, sin relaci&oacute;n con la Fundaci&oacute;n Wikimedia. Contenido de ${esc(p.profile.name)}. <a href="?AcercaDeEstaVersion">Acerca de</a> | <a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer>
<script>window.WK=${wiki};(${client})(${js(A)})</script>`;
  },
};
