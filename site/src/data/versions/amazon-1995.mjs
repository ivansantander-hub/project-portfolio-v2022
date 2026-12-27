// @ts-check
/**
 * «Librería en línea, 1995» — MULTIPÁGINA. Homenaje a la primera Amazon: una tienda
 * de libros hecha casi solo de texto. El logotipo de la A con el río está redibujado en SVG. Cada caso y proyecto es un
 * libro: se busca, se reseña, se echa a la canasta y se «paga».
 *
 * Fuentes: versionmuseum.com/history-of/amazon-website (cómo eran esas tiendas) y
 * Wikipedia («Amazon»: abrió al público en julio de 1995).
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/amazon-1995/';
const url = (/** @type {string} */ path) => (path ? `${BASE}${path}/` : BASE);
const js = (/** @type {unknown} */ o) => JSON.stringify(o).replace(/</g, '\\u003c');
const run = (/** @type {Function} */ f, /** @type {unknown} */ d) => `<script>(${f})(${js(d)})</script>`;

const STYLE = `<style>
body{background:#d6d6d6;color:#000;font:16px/1.25 "Times New Roman",Times,serif;margin:8px;overflow-wrap:break-word}
main,footer{max-width:640px}a{color:#06408a}a:visited{color:#551a8b}
.top{display:flex;gap:18px;align-items:flex-start}.top svg{width:182px;height:150px;flex:none}
.top div{flex:1;text-align:center}h1{font-size:30px;line-height:1.05;margin:14px 0 10px}.top h1{color:#24596e}.spb{border:2px solid #24596e;background:#fff;padding:4px 14px 12px;margin:10px 0}
.inner h1{font-size:26px;margin:10px 0}
h2{font:700 23px/1.1 "Times New Roman",Times,serif;color:#24596e;margin:14px 0 0}h3{margin:16px 0 4px}
.in{margin:0 0 0 40px}.in p{margin:3px 0 8px}
.bar{font-size:15px;margin:0 0 8px;line-height:1.6}
.bk{margin:0 0 12px}.bk small{font-size:14px}
.cov{display:flex;gap:6px;float:right;margin:0 0 10px 14px}.cov img{width:210px;height:150px;object-fit:cover;object-position:top;border:1px solid #000}.cov.ph img{width:76px}
.pr b{color:#900}.st{letter-spacing:1px;font-weight:700}
button,input,select,textarea{font:15px "Times New Roman",Times,serif}input[type=text],textarea{background:#fff;border:2px inset #ddd;padding:3px}
button{background:#d4d0c8;border:2px outset #eee;padding:3px 10px;cursor:pointer}button:active{border-style:inset}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #888;padding:4px 6px;text-align:left;vertical-align:top}td input[type=number]{width:54px}
.note{background:#ffffe0;border:1px solid #000;padding:6px 10px;margin:10px 0}.note:empty{display:none}
[hidden]{display:none!important}label{display:inline-block;margin:3px 0}
@media (max-width:560px){.top{display:block;text-align:center}.top svg{width:170px;height:140px}h1{margin:8px 0 16px}.in{margin-left:14px}.cov{float:none;margin:6px 0}.bar a,.in a{line-height:1.7}button{padding:8px 12px}}
</style>`;

const LOGO = `<svg viewBox="0 0 182 150" role="img" aria-label="Amazon.com"><defs><linearGradient id="agua" x2="0" y2="1"><stop offset="0" stop-color="#7fb6c9"/><stop offset="1" stop-color="#24596e"/></linearGradient></defs><path d="M8 6h166v112H8z" fill="url(#agua)"/><path d="M8 34c30-8 50 8 82 0s52-10 84-2M8 60c30-8 50 8 82 0s52-10 84-2M8 86c30-8 50 8 82 0s52-10 84-2" fill="none" stroke="#fff" stroke-width="3" opacity=".28"/><path d="M91 14l44 98h-26l-7-17H80l-7 17H47z" fill="#fff"/><path d="M91 46c-10 12 10 18 0 30s6 22-8 42h22c10-20-8-26 2-40s-12-18-4-32z" fill="#24596e"/><text x="91" y="143" text-anchor="middle" font-family="Times New Roman,serif" font-weight="700" font-size="24" textLength="150" lengthAdjust="spacingAndGlyphs">amazon.com</text></svg>`;

const FOOT = `<hr><footer><small>Recreaci&oacute;n de Amazon.com como abri&oacute; en julio de 1995, sin relaci&oacute;n con la marca. Los lectores que rese&ntilde;an son inventados; los libros existen, pero como proyectos. La canasta se guarda solo en tu navegador.<br>
<a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></small></footer>`;

const bar = `<nav class="bar" aria-label="Tienda">[ <a href="${BASE}">Inicio</a> | <a href="${url('catalogo')}">Cat&aacute;logo</a> | <a href="${url('eyes')}">Eyes</a> | <a href="${url('autor')}">El autor</a> | <a href="${url('canasta')}">Canasta</a> <span data-n></span>]</nav>`;
const count = `<script>(function(){try{var c=JSON.parse(localStorage.getItem('amazon-1995-cart')||'{}'),n=Object.keys(c).length;document.querySelector('[data-n]').textContent=n?'('+n+') ':''}catch(e){}})()</script>`;
const page = (/** @type {string} */ h, /** @type {string} */ b) => `${STYLE}<main class="inner">${bar}<h1>${h}</h1>${b}</main>${FOOT}${count}`;

/** Lectores inventados: opinan del «libro», nunca en nombre de una persona real. @type {Record<string,[string,number,string][]>} */
const REVIEWS = {
  learup: [['Doña Gladys, de Envigado', 5, 'Lo abrí para entender qué es un ensayo clínico y terminé organizando la libreta de vacunas de toda la cuadra.'], ['Un reactivo anónimo', 4, 'Por fin alguien que me sigue la pista.']],
  be4care: [['El Dr. Paz Ciente', 5, 'Tres pantallas y ninguna me regañó. Se lo receté a mi mamá.']],
  'qr-access': [['Portero de discoteca retirado', 4, 'El final es predecible: escanea y entra. Pero qué ritmo.']],
  irocket: [['Comandante Laika II', 5, 'Esperaba cohetes. Encontré un panel de control. Me sirvió igual.']],
  be4tech: [['Un <hero> sin imagen', 3, 'Mucha presencia. Poco drama. Lo leí de una sola bajada.']],
  'avatar-studio': [['Muñeco de ventrílocuo', 5, 'Ahora entiendo quién va a quitarme el trabajo. Muy bien escrito.']],
  kinora: [['Una IA muy educada', 5, 'Yo propongo cinco estrellas. Falta que usted las apruebe.']],
  'mini-astro': [['Un div huérfano', 5, 'Es corto, no trae nada de más y carga rapidísimo. Como debe ser un libro.']],
  'super-8': [['Cubo por defecto', 4, 'En la primera página me borran. Entiendo que es tradición.']],
  'mark-1': [['Tornillo M4', 5, 'Quedé perfectamente ajustado al relato.']],
  'modo-7': [['Marine de pasillo', 5, 'Lo corrí en la tostadora. También funciona.']],
  megabyte: [['Cursor que titila', 4, '_']],
  sgc: [['Tía Nubia, contadora', 5, 'Todo cuadra. TODO. Lloré en el capítulo del IVA.']],
  english: [['The book is on the table', 5, 'Good book. It is on the table. I am happy.']],
  'eco-loop': [['A', 5, '¿Tú qué opinas, B?'], ['B', 5, 'Lo mismo que tú, A. ¿Tú qué opinas?']],
  'scrum-poker': [['Un 13 que quería ser 8', 4, 'Discutimos este libro dos horas y al final lo partimos en tres.']],
  'blog-26': [['Commit «arreglo final»', 4, 'Tercera edición corregida. La de verdad. La última.']],
  plataforma: [['Formulario nº 418', 5, 'Yo antes era una pantalla escrita a mano. Cambié. Tú también puedes.']],
};

const books = (/** @type {Portfolio} */ p) => [
  ...p.cases.map(c => ({ id: c.slug, t: c.name, s: c.meta, d: c.description, k: p.copy.casesTitle, w: c.stack, im: c.media, u: c.link ? c.link.href : '', ul: c.link ? c.link.label : '' })),
  ...p.projects.map(r => ({ id: r.slug, t: r.short, s: r.title, d: r.note + '.', k: p.copy.projectsTitle, w: /** @type {string[]} */ ([]), im: null, u: projectUrl(r), ul: 'Leer el libro completo' })),
].map((b, i) => ({ ...b, list: 6 + (i * 5) % 9, our: 5 + (i * 5) % 9 }));

function home(/** @type {Portfolio} */ p) {
  const bs = books(p);
  return `${STYLE}<main><div class="top">${LOGO}<div><h1>&iexcl;Bienvenido a Amazon.com Books!</h1><p>${bs.length} t&iacute;tulos de <b>${esc(p.profile.name)}</b>, a precio de tinto. Abierto las 24 horas, si nadie necesita el tel&eacute;fono.</p></div></div>
${bar}<div class="spb"><h2>El libro de hoy, <span id="day">hoy</span></h2><p><a href="${url('catalogo')}" id="sl"><span id="spot">${esc(bs[0].t)}, ${esc(bs[0].s)}</span></a></p><button id="mv">Que el librero escoja otro</button></div>
<h2>Los estantes</h2><ul><li><a href="${url('catalogo')}?q=${encodeURIComponent(p.copy.casesTitle)}">Escritos en equipo</a> (${p.cases.length})</li><li><a href="${url('catalogo')}?q=${encodeURIComponent(p.copy.projectsTitle)}">Escritos por fuera del trabajo</a> (${p.projects.length})</li><li><a href="${url('catalogo')}">Todo el cat&aacute;logo</a>, con rese&ntilde;as de lectores imaginarios pero muy le&iacute;dos</li></ul>
<h2>Eyes &amp; Editors</h2><p>Un empleado que no parpadea. Dile un tema (Python, salud, 3D) y revisa todos los libros por ti. <a href="${url('eyes')}">Hablar con don Ojeda</a></p>
<h2>El autor</h2><p>${esc(p.profile.roleFull)}. ${esc(p.profile.lead)} <a href="${url('autor')}">Leer la solapa</a></p>
<p>Comprar no pide cuenta, ni clave, ni plata: <a href="${url('canasta')}">ver mi canasta</a>.</p></main>${FOOT}
${run(function (/** @type {any[]} */ B) {
    const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s));
    const d = new Date(); let i = Math.floor(d.getTime() / 864e5) % B.length;
    $('day').textContent = d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long' });
    const go = () => { const b = B[i]; $('spot').textContent = b[1] + ', ' + b[2]; $('sl').href = '/versions/amazon-1995/catalogo/#' + b[0]; };
    go(); $('mv').onclick = () => { i = (i + 1) % B.length; go(); };
  }, bs.map(b => [b.id, b.t, b.s]))}`;
}

function catalogo(/** @type {Portfolio} */ p) {
  const bs = books(p);
  const stars = (/** @type {number} */ n) => `<span class="st" role="img" aria-label="${n} de 5 estrellas">${'*'.repeat(n)}</span>`;
  return page('Cat&aacute;logo', `<form id="f"><label>Buscar por t&iacute;tulo, tema o palabra: <input type="text" id="q" name="q" size="28" autocomplete="off"></label> <button>Buscar</button></form>
<p id="n" aria-live="polite">${bs.length} t&iacute;tulos.</p>
<div id="L">${bs.map(b => `<div class="bk" data-b="${b.id}"><a href="#${b.id}"><b>${esc(b.t)}</b></a> ~ <small>Sale ma&ntilde;ana, en bote</small><br><small>${esc(b.s)} / tapa blanda / Nuestro precio: ${b.our} tintos</small></div>`).join('')}</div>
${bs.map(b => `<article id="${b.id}" class="ficha" hidden><h2>${esc(b.t)}</h2>
${b.im ? `<div class="cov${b.im.images.length > 1 ? ' ph' : ''}">${b.im.images.map(im => `<img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`).join('')}</div>` : ''}
<p><i>${esc(b.s)}</i><br>por <a href="${url('autor')}">${esc(p.profile.name)}</a></p>
<p class="pr">Precio de lista: ${b.list} tintos<br><b>Nuestro precio: ${b.our} tintos</b><br>Te ahorras: 1 tinto (${Math.round(100 / b.list)}%)</p>
<p><b>Tapa blanda</b>. Tema: <a href="?q=${encodeURIComponent(b.k)}">${esc(b.k)}</a>${b.w.map(w => `, <a href="?q=${encodeURIComponent(w)}">${esc(w)}</a>`).join('')}</p>
<p>${esc(b.d)}</p>
<p><button data-add="${b.id}">Echar a la canasta</button> ${b.u ? `<a href="${esc(b.u)}"${b.u[0] === '/' ? '' : ' target="_blank" rel="noopener noreferrer"'}>${esc(b.ul)}</a>` : ''}</p><p class="note" role="status"></p>
<h3>Lo que dicen los lectores</h3>
<div class="rv">${(REVIEWS[b.id] || []).map(([n, s, t]) => `<p><b>${esc(n)}</b> ${stars(s)}<br>${esc(t)}</p>`).join('')}</div>
<form data-rv="${b.id}"><label>Tu nombre: <input type="text" name="n" value="Un lector de Internet" size="22" maxlength="40"></label> <label>Nota: <select name="s">${[5, 4, 3, 2, 1].map(n => `<option>${n}</option>`).join('')}</select></label><br><label>Comentario:<br><input type="text" name="t" size="42" maxlength="240" placeholder="Lo le&iacute; de un tir&oacute;n..."></label> <button>Publicar rese&ntilde;a</button></form>
<p><a href="#" data-back>&lt;&lt; Volver al cat&aacute;logo</a></p></article>`).join('\n')}
${run(function () {
    const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), A = /** @type {(s:string,r?:any)=>any[]} */ ((s, r) => [].slice.call((r || document).querySelectorAll(s)));
    const get = (/** @type {string} */ k, /** @type {any} */ d) => { try { return JSON.parse(localStorage.getItem('amazon-1995-' + k) || '') || d; } catch (e) { return d; } };
    const set = (/** @type {string} */ k, /** @type {any} */ v) => { try { localStorage.setItem('amazon-1995-' + k, JSON.stringify(v)); } catch (e) { /* sin guardar */ } };
    const flat = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const list = () => {
      const v = flat($('q').value.trim()); let c = 0;
      A('.bk').forEach(b => { const ok = !v || flat($(b.dataset.b).textContent).indexOf(v) >= 0; b.hidden = !ok; if (ok) c++; });
      $('n').textContent = c ? c + (c === 1 ? ' título' : ' títulos') + (v ? ' con «' + $('q').value.trim() + '».' : '.') : 'Nada con esas palabras. Lo encargaríamos a la editorial, pero la editorial también es Iván.';
    };
    const show = () => {
      const h = location.hash.slice(1), on = !!h && !!$(h) && $(h).className === 'ficha';
      A('.ficha').forEach(a => { a.hidden = a.id !== h; }); $('L').hidden = $('n').hidden = on;
      if (on) scrollTo(0, 0);
    };
    const paint = (/** @type {any} */ box, /** @type {any} */ r) => { const p = document.createElement('p'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = r.n; s.className = 'st'; s.textContent = ' ' + '*'.repeat(r.s); p.append(b, s, document.createElement('br'), r.t); box.append(p); };
    const R = get('reviews', {});
    A('[data-rv]').forEach(f => {
      const id = f.dataset.rv, box = f.parentElement.querySelector('.rv'); (R[id] || []).forEach((/** @type {any} */ r) => paint(box, r));
      f.onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); const t = f.t.value.trim(), o = f.parentElement.querySelector('.note'); if (!t) { o.textContent = 'La reseña quedó en blanco. Muy conceptual, pero escribe algo.'; f.t.focus(); return; } const r = { n: f.n.value.trim() || 'Anónimo', s: +f.s.value, t }; (R[id] = R[id] || []).push(r); set('reviews', R); paint(box, r); f.t.value = ''; o.textContent = 'Gracias. Tu reseña quedó publicada en esta tienda (y solo en tu navegador).'; };
      f.s.onchange = () => { f.parentElement.querySelector('.note').textContent = ['', 'Una estrella. El autor promete refactorizar.', 'Dos. Podría ser peor, podría ser un PDF escaneado.', 'Tres. Diplomático.', 'Cuatro. ¿Qué faltó?', 'Cinco. Tienes buen gusto.'][+f.s.value]; };
    });
    A('[data-add]').forEach(b => { b.onclick = () => {
      const c = get('cart', {}), id = b.dataset.add; c[id] = (c[id] || 0) + 1; set('cart', c);
      const o = b.closest('article').querySelector('.note'); o.textContent = 'Van ' + c[id] + ' en la canasta. '; const a = document.createElement('a'); a.href = '/versions/amazon-1995/canasta/'; a.textContent = 'Ver la canasta'; o.append(a);
      /** @type {any} */ (document.querySelector('[data-n]')).textContent = '(' + Object.keys(c).length + ') ';
    }; });
    A('[data-back]').forEach(a => { a.onclick = (/** @type {Event} */ e) => { e.preventDefault(); history.pushState(null, '', location.pathname); show(); list(); }; });
    $('q').value = new URLSearchParams(location.search).get('q') || ''; $('q').oninput = () => { if (location.hash) history.replaceState(null, '', location.pathname); show(); list(); };
    $('f').onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); history.replaceState(null, '', location.pathname + (($('q').value && '?q=' + encodeURIComponent($('q').value)) || '')); show(); list(); };
    addEventListener('hashchange', show); addEventListener('popstate', show); list(); show();
  }, null)}`);
}

const canasta = (/** @type {Portfolio} */ p) => page('Tu canasta', `<div id="c"></div><p class="note" id="m" role="status"></p>
<form id="pay" hidden><h2>Pagar</h2><p>Paso <b id="paso">1</b> de 2. No pedimos tarjeta: en 1995 a mucha gente le daba miedo escribirla en Internet, y ten&iacute;an raz&oacute;n.</p>
<p>Pagar con:<br><label><input type="radio" name="w" value="tinto" checked> Tintos (caf&eacute; negro, no tinta)</label><br><label><input type="radio" name="w" value="fax"> Fax con el n&uacute;mero escrito a mano</label><br><label><input type="radio" name="w" value="trueque"> Trueque: un CD-ROM de una enciclopedia</label></p>
<p><label><input type="checkbox" id="gift"> Envolver para regalo</label></p><p><button id="ok">Hacer el pedido</button></p></form><div id="fin" aria-live="polite"></div>
${run(function (/** @type {any[]} */ B) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s));
  let c = /** @type {Record<string,number>} */ ({}); try { c = JSON.parse(localStorage.getItem('amazon-1995-cart') || '{}'); } catch (e) { /* vacía */ }
  const save = () => { try { localStorage.setItem('amazon-1995-cart', JSON.stringify(c)); } catch (e) { /* sin guardar */ } /** @type {any} */ (document.querySelector('[data-n]')).textContent = Object.keys(c).length ? '(' + Object.keys(c).length + ') ' : ''; };
  const el = (/** @type {string} */ t, /** @type {string} */ x) => { const e = document.createElement(t); e.textContent = x || ''; return e; };
  const ring = () => { const A = window.AudioContext; if (!A) return; const x = new A(), t = x.currentTime; [1, 2.76, 5.4].forEach((k, i) => { const o = x.createOscillator(), g = x.createGain(); o.frequency.value = 1180 * k; g.gain.setValueAtTime(0.16 / (i + 1), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4 / (i + 1)); o.connect(g).connect(x.destination); o.start(t); o.stop(t + 1.5); }); };
  const total = () => B.reduce((n, b) => n + (c[b.id] || 0) * b.our, 0);
  const tell = () => { const t = total(), neg = Object.values(c).some(v => v < 0); $('tot').textContent = t + (Math.abs(t) === 1 ? ' tinto' : ' tintos'); $('m').textContent = neg ? 'Pediste una cantidad negativa y la tienda la aceptó: te abonamos los tintos y quedamos esperando que nos mandes el libro. Cuentan que Amazon, al comienzo, tenía justo ese error.' : ''; };
  const draw = () => {
    const box = $('c'), ids = B.filter(b => c[b.id] !== undefined); box.textContent = ''; $('pay').hidden = !ids.length; $('m').textContent = '';
    if (!ids.length) { const q = el('p', 'La canasta está vacía. Puedes escoger en el '), a = el('a', 'catálogo'); /** @type {any} */ (a).href = '/versions/amazon-1995/catalogo/'; const b = el('button', 'o que el librero escoja tres por ti'); b.onclick = () => { for (let i = 0; i < 3; i++) c[B[Math.floor(Math.random() * B.length)].id] = 1; save(); draw(); }; q.append(a, ' ', b); box.append(q); return; }
    const t = el('table', ''); const h = el('tr', ''); ['Libro', 'Cantidad', 'Precio', ''].forEach(x => h.append(el('th', x))); t.append(h);
    ids.forEach(b => { const r = el('tr', ''), d = el('td', ''), a = /** @type {any} */ (el('a', b.t)), i = document.createElement('input'), k = el('td', ''), z = el('td', ''), x = el('button', 'Quitar'), pr = el('td', b.our * c[b.id] + ''); a.href = '/versions/amazon-1995/catalogo/#' + b.id; d.append(a); i.type = 'number'; i.value = c[b.id] + ''; i.min = '-9'; i.max = '99'; i.setAttribute('aria-label', 'Cantidad de ' + b.t); i.oninput = () => { c[b.id] = Math.max(-9, Math.min(99, parseInt(i.value, 10) || 0)); pr.textContent = b.our * c[b.id] + ''; save(); tell(); }; x.onclick = () => { delete c[b.id]; save(); draw(); }; k.append(i); z.append(x); r.append(d, k, pr, z); t.append(r); });
    const p = el('p', 'Total: '), s = el('b', ''); s.id = 'tot'; p.append(s); box.append(t, p); tell();
  };
  $('pay').onchange = (/** @type {any} */ e) => { if (e.target.name === 'w') $('m').textContent = { tinto: 'Los tintos se reciben en vaso pequeño y sin azúcar.', fax: 'El fax queda en la otra oficina. Alguien irá a mirar.', trueque: 'Aceptado, si trae el disco 2.' }[/** @type {'tinto'} */ (e.target.value)]; else $('m').textContent = e.target.checked ? 'Se envuelve con papel periódico del 95, sección clasificados.' : 'Sin envolver.'; };
  $('pay').onsubmit = (/** @type {Event} */ e) => {
    e.preventDefault(); if ($('paso').textContent === '1') { $('paso').textContent = '2'; $('ok').textContent = 'Sí, pedir de verdad'; $('m').textContent = 'Último paso: son ' + $('tot').textContent + '. ¿Seguro?'; return; }
    ring(); const ids = B.filter(b => c[b.id]); const f = $('fin'); f.textContent = ''; f.append(el('h2', 'Gracias por tu pedido'), el('p', 'Sonó la campana de la oficina. Cuentan que en Amazon al principio sonaba con cada venta, hasta que hubo tantas que la apagaron.'), el('p', 'Lo que no te dijimos es que estos libros son gratis y ya llegaron:'));
    const u = el('ul', ''); ids.forEach(b => { const l = el('li', ''), a = /** @type {any} */ (el('a', b.t)); a.href = b.u || '/versions/amazon-1995/catalogo/#' + b.id; l.append(a, ' - ' + b.s); u.append(l); }); f.append(u);
    const q = el('p', 'Y si quieres hablar con el autor: '), a = /** @type {any} */ (el('a', 'escríbele por LinkedIn')); a.href = '/versions/amazon-1995/autor/#contacto'; q.append(a, '.'); f.append(q);
    c = {}; save(); draw(); $('paso').textContent = '1'; $('ok').textContent = 'Hacer el pedido'; f.scrollIntoView();
  };
  draw();
}, books(p).map(b => ({ id: b.id, t: b.t, s: b.s, our: b.our, u: b.u })))}`);

const eyes = (/** @type {Portfolio} */ p) => page('Eyes &amp; Editors', `<p>Don Ojeda es el empleado m&aacute;s atento. Le dices qu&eacute; te interesa y lee el cat&aacute;logo completo sin cansarse, porque no tiene p&aacute;rpados.</p>
<svg viewBox="0 0 200 60" width="200" height="60" aria-hidden="true"><g fill="#fff" stroke="#000" stroke-width="2"><ellipse cx="55" cy="30" rx="45" ry="24"/><ellipse cx="145" cy="30" rx="45" ry="24"/></g><circle class="pu" cx="55" cy="30" r="11"/><circle class="pu" cx="145" cy="30" r="11"/></svg>
<form id="f"><label>Av&iacute;same de: <input type="text" id="q" size="24" list="t" autocomplete="off" placeholder="Python, salud, 3D..."></label><datalist id="t">${p.stackGroups.flatMap(g => g.items).map(x => `<option>${esc(x)}</option>`).join('')}</datalist> <button>Que me avise</button></form>
<div id="o" aria-live="polite"><p>Todav&iacute;a no hay avisos.</p></div>
<h2>${esc(p.copy.stackTitle)}</h2><p>Los temas que m&aacute;s repite el autor. Toca uno y don Ojeda lo busca:</p>
${p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${g.items.map(x => `<a href="#o" data-t="${esc(x)}">${esc(x)}</a>`).join(', ')}</p>`).join('')}
${run(function (/** @type {any[]} */ B) {
  const $ = /** @type {(s:string)=>any} */ (s => document.getElementById(s)), flat = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let W = /** @type {string[]} */ ([]); try { W = JSON.parse(localStorage.getItem('amazon-1995-eyes') || '[]'); } catch (e) { /* nada */ }
  const draw = () => {
    const o = $('o'); o.textContent = '';
    if (!W.length) { o.innerHTML = '<p>Todavía no hay avisos.</p>'; return; }
    W.forEach((w, i) => { const hit = B.filter(b => flat(b[2]).indexOf(flat(w)) >= 0), h = document.createElement('p'), b = document.createElement('b'), x = document.createElement('button'); b.textContent = 'Aviso: «' + w + '». '; h.append(b, hit.length ? 'Don Ojeda encontró ' : 'Nada en los libros, pero don Ojeda sigue despierto. '); hit.forEach((r, j) => { const a = document.createElement('a'); a.href = r[3]; a.textContent = r[1]; h.append(j ? ', ' : '', a); }); x.textContent = 'Ya no me avises'; x.onclick = () => { W.splice(i, 1); save(); }; h.append(' ', x); o.append(h); });
  };
  const save = () => { try { localStorage.setItem('amazon-1995-eyes', JSON.stringify(W)); } catch (e) { /* sin guardar */ } draw(); };
  const add = (/** @type {string} */ w) => { w = w.trim().slice(0, 40); if (!w) { $('o').innerHTML = '<p>Don Ojeda te mira. Tú miras a don Ojeda. Falta escribir un tema.</p>'; $('q').focus(); return; } W = [w].concat(W.filter(x => flat(x) !== flat(w))).slice(0, 8); save(); };
  $('f').onsubmit = (/** @type {Event} */ e) => { e.preventDefault(); add($('q').value); $('q').value = ''; };
  document.querySelectorAll('[data-t]').forEach(a => { /** @type {any} */ (a).onclick = () => add(/** @type {any} */ (a).dataset.t); });
  addEventListener('pointermove', e => { document.querySelectorAll('.pu').forEach((c, i) => { const r = /** @type {any} */ (c.parentElement).getBoundingClientRect(), dx = e.clientX - r.left - (i ? 145 : 55), dy = e.clientY - r.top - 30, k = Math.hypot(dx, dy) || 1; c.setAttribute('transform', 'translate(' + dx / k * 14 + ' ' + dy / k * 9 + ')'); }); });
  draw();
}, [
  ...books(p).map(b => [b.id, b.t, `${b.t} ${b.s} ${b.d} ${b.w.join(' ')}`, `${url('catalogo')}#${b.id}`]),
  ...p.experience.map(j => ['', `${j.org} (trayectoria)`, j.roles.map(r => r.title + r.desc).join(' '), `${url('autor')}#trayectoria`]),
  ...p.stackGroups.map(g => ['', `Stack: ${g.label}`, g.items.join(' '), `${url('autor')}#stack`]),
  ...p.hobbies.map(h => ['', h.title, h.title + h.desc, `${url('autor')}#fuera`]),
])}`);

const autor = (/** @type {Portfolio} */ p) => page('La solapa: el autor', `<p><b>${esc(p.profile.name)}</b> (${esc(p.profile.location)}). ${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p>
<ul>${p.numbers.map(n => `<li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('')}</ul>
<h2 id="trayectoria">Ediciones anteriores</h2><div class="in">${p.experience.map(j => `<p><b>${esc(j.org)}</b>, <i>${esc(j.period)}</i><br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</p>`).join('')}</div>
<h2>${esc(p.copy.waysTitle)}: tabla de contenido</h2><ol class="toc">${[...p.waysOfWorking, ...p.leadership].map((w, i) => `<li><details><summary>${esc(w.title)} . . . . ${7 + i * 12}</summary>${esc(w.desc)}</details></li>`).join('')}</ol>
<h2 id="stack">&Iacute;ndice de temas</h2><div class="in">${p.stackGroups.map(g => `<p><b>${esc(g.label)}</b>: ${esc(g.items.join(', '))}</p>`).join('')}</div>
<h2 id="fuera">Cuando no escribe</h2><ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}.</b> ${esc(h.desc)}</li>`).join('')}</ul>
<h2 id="contacto">${esc(p.copy.contactHeading)}</h2><p class="in">${esc(p.copy.contactBody)} <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> | <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>`);

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'amazon-1995',
  title: 'Amazon.com (1995) — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `Amazon.com Books — ${n}`, body: home(p) },
      { path: 'catalogo', title: `Amazon.com: catálogo — ${n}`, body: catalogo(p) },
      { path: 'eyes', title: `Amazon.com: Eyes — ${n}`, body: eyes(p) },
      { path: 'autor', title: `Amazon.com: el autor — ${n}`, body: autor(p) },
      { path: 'canasta', title: `Amazon.com: tu canasta — ${n}`, body: canasta(p) },
    ];
  },
};
