// @ts-check
/**
 * «Fotolog 2004» — MULTIPÁGINA. La foto del día en grande, las anteriores a la
 * izquierda, los Friends/Favorites a la derecha y el libro de firmas abajo.
 * Reglas reales que aquí se juegan: una foto al día y 20 firmas por foto en las
 * cuentas gratis; con «Gold Camera», 200. Fuentes: Wikipedia (Fotolog, abierto en
 * 2002; cerró en 2016) y 24horas.cl («F/F», «effes»). La moda flogger llegó unos
 * años después de 2004: aquí la jerga es un guiño, no un dato.
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
const BASE = '/versions/fotolog-2004/';
const J = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');

/** Capturas reales de los proyectos, por slug. */
const PIC = {
  'avatar-studio': 'camara.webp', kinora: 'editor.webp', 'mini-astro': 'sitio.webp', 'super-8': 'la-nube.webp', 'mark-1': 'ensamble.webp',
  'modo-7': 'home.webp', megabyte: 'sesion.webp', sgc: 'tablero.webp', english: 'camino.webp', 'eco-loop': 'laboratorios.webp',
  'scrum-poker': 'votando.webp', 'blog-26': 'portada.webp', plataforma: 'esquema.svg',
};
const pic = (/** @type {string} */ s) => `/img/casos/${s}/${/** @type {any} */ (PIC)[s]}`;

/* Fotos dibujadas: el espejo del baño, el cuaderno, el bus y el papelito del contacto. */
const svg = (/** @type {string} */ s) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 375" width="500" height="375">${s}</svg>`);
const ESPEJO = svg(`<defs><radialGradient id="f"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#fffbe0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fb6b0"/><stop offset="1" stop-color="#47706f"/></linearGradient></defs>
<path fill="url(#w)" d="M0 0h500v375H0z"/><path d="M0 75h500M0 150h500M0 225h500M0 300h500M83 0v375M166 0v375M250 0v375M333 0v375M416 0v375" stroke="#ffffff55" stroke-width="3"/>
<path fill="#d9ecea" stroke="#efe6cf" stroke-width="12" d="M95 28h310v290H95z"/><path fill="#c4dbd9" d="M101 230h298v82H101z"/>
<path d="M165 312c4-68 34-86 80-86s78 18 82 86z" fill="#1d1d24"/><path d="M205 240c18 22 64 22 80 0l-6 72h-66z" fill="#e33b7a"/><path d="M228 200h36v38c-10 12-26 12-36 0z" fill="#d49a74"/><path d="M200 130c0-46 92-46 92 0v34c0 28-24 50-46 50s-46-22-46-50z" fill="#e3ab84"/>
<path d="M190 172c-10-66 14-96 58-94 44 0 66 30 54 92-4-24-12-38-22-46-26 24-56 26-74 20-8 6-14 16-16 28z" fill="#15100f"/><path d="M206 146c18 4 44 0 66-24-6 26-10 40-6 50-16-16-40-18-60-26z" fill="#241a18"/>
<path d="M308 312c26-20 38-58 28-96l-26 6c-2 28-12 60-40 84z" fill="#1d1d24"/><path d="M292 176h72v50h-72z" fill="#c9ced4" stroke="#555" stroke-width="3"/><circle cx="326" cy="202" r="17" fill="#333" stroke="#999" stroke-width="4"/><path d="M338 168h20v10h-20z" fill="#fff"/><path d="M302 216h22v18h-22z" fill="#e3ab84"/>
<circle cx="348" cy="174" r="95" fill="url(#f)"/><path d="M130 312h240v14H130z" fill="#efe6cf"/><path d="M118 280h12v32h-12zM136 270h14v42h-14z" fill="#e8734a"/>`);
const CUADERNO = svg(`<path fill="#8a5a34" d="M0 0h500v375H0z"/><path stroke="#75492a" stroke-width="5" d="M0 60h500M0 170h500M0 290h500"/><g transform="rotate(-5 250 190)"><path fill="#fdfdf3" d="M95 40h310v300H95z"/><path stroke="#9cc4e4" stroke-width="1.500" d="M95 90h310M95 120h310M95 150h310M95 180h310M95 210h310M95 240h310M95 270h310M95 300h310"/><path stroke="#e88" stroke-width="2" d="M140 40v300"/><g fill="none" stroke="#1c3c9c" stroke-width="3"><path d="M160 105h52v34h-52zM270 105h52v34h-52zM215 190h60v36h-60zM212 122h56M190 140l38 50M298 140l-34 50"/></g><g stroke="#c22" stroke-width="4" fill="none"><path d="M160 262l9 10 16-22M160 298l9 10 16-22"/></g><path stroke="#1c3c9c" stroke-width="3" d="M198 268h150M198 304h110"/></g><path d="M360 250l80 90-14 12-80-90z" fill="#f2b51d"/><path d="M346 262l14-12-24-14z" fill="#f4d7a4"/>`);
const BUS = svg(`<path fill="#f6a65a" d="M0 0h500v375H0z"/><circle cx="380" cy="120" r="46" fill="#ffe7a0"/><path fill="#5b4a78" d="M0 210l90-90 80 70 90-110 110 130 60-50 70 60v155H0z"/><path fill="#3a3a44" d="M0 300h500v75H0z"/><path stroke="#f2d23c" stroke-width="6" stroke-dasharray="34 24" d="M0 340h500"/><path d="M70 170c0-14 8-20 20-20h290c22 0 34 20 40 60l6 90H70z" fill="#d8262c"/><path d="M70 238h352v14H70z" fill="#f7e27a"/><path fill="#bfe3ef" d="M88 168h52v50H88zM150 168h52v50h-52zM212 168h52v50h-52zM274 168h52v50h-52zM340 168h42c14 0 22 22 26 50h-68z"/><g fill="#222"><circle cx="140" cy="302" r="28"/><circle cx="350" cy="302" r="28"/></g><g fill="#aaa"><circle cx="140" cy="302" r="12"/><circle cx="350" cy="302" r="12"/></g>`);
const PAPEL = svg(`<path fill="#b98d5c" d="M0 0h500v375H0z"/><g fill="#a77c4d"><circle cx="70" cy="50" r="5"/><circle cx="430" cy="90" r="6"/><circle cx="380" cy="330" r="5"/><circle cx="60" cy="300" r="6"/></g><g transform="rotate(4 250 180)"><path fill="#fff36b" d="M120 60h260v250H120z"/><path fill="none" stroke="#222" stroke-width="5" stroke-linecap="round" d="M165 130c30-26 40 26 66 0s40 26 66 0 30 10 38 0M165 180h170M165 220h120"/><path d="M250 285c-40-30-26-52-10-46 6 2 10 10 10 10s4-8 10-10c16-6 30 16-10 46z" fill="#e33b7a"/></g><circle cx="256" cy="62" r="13" fill="#d8262c"/><circle cx="252" cy="58" r="4" fill="#fff"/>`);

/** Las fotos, de la más nueva a la más vieja. `n`: firmas con las que arranca. */
const posts = (/** @type {Portfolio} */ p) => {
  const li = (/** @type {{title:string,desc:string}[]} */ x) => x.map(w => `${w.title} ${w.desc}`);
  const H = p.hobbies;
  const c = p.cases.map(k => ({ t: k.name, img: k.media.images[0].src, imgs: k.media.images.slice(1).map(i => i.src), alt: k.media.images[0].alt, x: [`${k.meta}.`, k.description, `Hecho con: ${k.stack.join(', ')}.`], l: k.link ? [k.link.href, k.link.label] : null, n: 4 }));
  return [
    { t: 'yo, el espejo y el flash', img: ESPEJO, alt: 'Dibujo: autorretrato frente al espejo del baño, con el flash tapando media foto', x: [`holaaa, soy ${p.profile.name} y este es mi flog.`, p.profile.lead, `${p.profile.roleFull}. ${p.profile.location}.`, 'pasen, firmen y effeen. los quierooo'], l: [BASE + 'perfil/', 'todo sobre mí'], n: 18 },
    c[0], c[1],
    { t: 'cuadernito de cómo trabajo', img: CUADERNO, alt: 'Dibujo: un cuaderno con diagramas y dos chulos rojos', x: li(p.waysOfWorking), l: null, n: 5 },
    c[2],
    { t: 'domingo de render', img: pic('super-8'), alt: 'Una nube animada en 3D, del proyecto Super 8', x: [H[0].title + '. ' + H[0].desc, 'el render se demoró más que el almuerzo.'], l: [projectUrl({ slug: 'super-8' }), 'ver Super 8'], n: 6 },
    c[3],
    { t: 'en el bus, camino a...', img: BUS, alt: 'Dibujo: un bus rojo con las montañas de Medellín detrás', x: p.experience.map(j => `${j.period}: ${j.org}. ${j.roles.map(r => r.title.replace(/\.$/, '')).join(' / ')}.`), l: [BASE + 'perfil/', 'la historia completa'], n: 5 },
    { t: 'piecita nueva', img: pic('mark-1'), alt: 'Ensamble mecánico del proyecto Mark-1', x: [H[1].title + '. ' + H[1].desc, H[2].title + '. ' + H[2].desc], l: [projectUrl({ slug: 'mark-1' }), 'ver Mark-1'], n: 4 },
    c[4],
    { t: 'escríbanmeee', img: PAPEL, alt: 'Dibujo: una nota amarilla clavada en un corcho', x: [p.copy.contactHeading, p.copy.contactBody], l: [p.links.linkedin, 'mi LinkedIn'], l2: [p.links.github, 'mi GitHub'], n: 3 },
  ];
};

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
*{box-sizing:border-box}body{margin:0;background:#fff;color:#333;font:11px/1.45 Verdana,Geneva,Tahoma,sans-serif;overflow-wrap:anywhere}
a{color:#06c}a:hover{color:#f60}img{border:0}
.w{width:min(860px,100%);margin:0 auto;padding:0 8px}
.top{background:#eee;border-bottom:1px solid #ccc}.top .w{display:flex;justify-content:space-between;gap:8px;padding:5px 8px;flex-wrap:wrap}
.hd{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 8px}
.lg{display:flex;align-items:center;gap:7px;color:#000;text-decoration:none;font:700 25px/1 "Trebuchet MS",Verdana,sans-serif;letter-spacing:-1px}.lg i{width:22px;height:22px;border:6px solid #000;display:block}.lg small{font-size:14px;color:#888;letter-spacing:0}
nav a{padding:3px 7px;text-decoration:none;border-left:1px solid #ccc}nav a:first-child{border:0}nav a[aria-current]{color:#000;font-weight:700}
h1{font:400 22px/1.2 Georgia,"Times New Roman",serif;margin:0 0 2px;color:#111}
.g{display:grid;grid-template-columns:104px minmax(0,1fr) 172px;gap:18px;padding:12px 8px 24px}
h2{font-size:11px;margin:0 0 7px;padding-bottom:3px;border-bottom:1px solid #ccc;color:#000}
.pv{display:flex;flex-direction:column;gap:9px}.pv button{all:unset;cursor:pointer;text-align:center;font-size:9px;color:#777;display:block;width:96px}.pv img{width:92px;height:69px;object-fit:cover;border:2px solid #fff;outline:1px solid #bbb;display:block;margin:0 auto 2px}.pv button:hover img,.pv button:focus-visible img,.pv [aria-current=true] img{outline:2px solid #f60}
.ph{border:1px solid #bbb;padding:7px;background:#fff;display:block;width:100%;cursor:pointer;position:relative;font:inherit}.ph img{display:block;width:100%;max-height:430px;object-fit:contain;background:#f4f4f4}
.ph.fl:after{content:"";position:absolute;inset:0;background:#fff;animation:f .6s forwards}@keyframes f{to{opacity:0}}
.mo{display:flex;gap:6px;margin-top:6px}.mo img{height:150px;width:auto;border:1px solid #bbb;padding:3px}
.dt{color:#888}.tx p{margin:0 0 7px;font-size:12px}.pg{display:flex;justify-content:space-between;margin:7px 0 12px}
.b{font:11px Verdana,sans-serif;background:#eee;border:1px solid #999;padding:3px 8px;cursor:pointer;color:#000}.b:hover{background:#ffe9d6}.b.o{background:#f60;color:#fff;border-color:#c40;font-weight:700}
.lk{all:unset;cursor:pointer;color:#06c;text-decoration:underline}.lk:focus-visible,.b:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #f60}
.gb{margin-top:18px}.gb ol{list-style:none;margin:0;padding:0}.gb li{padding:7px 0;border-bottom:1px dotted #bbb}.gb b{color:#06c}.gb time{color:#999;font-size:9px}.gb li.me{background:#fff7ee}
.gb form{background:#f3f3f3;border:1px solid #ccc;padding:9px;margin-top:10px}.gb input,.gb textarea{font:12px Verdana,sans-serif;border:1px solid #999;padding:4px;width:100%;margin:2px 0 7px;display:block}
.bar{height:7px;background:#e4e4e4;margin:4px 0 8px}.bar i{display:block;height:100%;background:#7ab800}.bar.full i{background:#d22}.full2{color:#c00;font-weight:700}
.ff{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 14px;padding:0;list-style:none;font-size:9px;text-align:center}.ff a{text-decoration:none;display:block}.ff img,.ff svg{width:78px;height:58px;object-fit:cover;border:1px solid #bbb;display:block;margin:0 auto 1px}
.note{border:1px solid #f4b183;background:#fff7ee;padding:8px;margin:0 0 14px}.gold{border-color:#c9a21a;background:#fff8d8}
.ft{border-top:1px solid #ccc;color:#777;padding:10px 8px 60px;font-size:10px}
.cal{width:100%;border-collapse:collapse;table-layout:fixed}.cal td,.cal th{border:1px solid #ddd;height:78px;vertical-align:top;padding:3px;font-size:9px;color:#999}.cal th{height:auto;background:#eee;color:#333}.cal img{width:100%;height:50px;object-fit:cover;display:block}
.pf{display:grid;grid-template-columns:200px minmax(0,1fr);gap:20px;padding:12px 8px 24px}.pf dt{font-weight:700;color:#000;margin-top:9px}.pf dd{margin:2px 0 0}.pf img{width:100%;border:1px solid #bbb;padding:5px}
@media(max-width:700px){.g{grid-template-columns:minmax(0,1fr)}.g>:nth-child(2){order:-1}.pv{flex-direction:row;overflow-x:auto;padding-bottom:6px}.ff{grid-template-columns:repeat(4,1fr)}.ff img,.ff svg{width:100%}.pf{grid-template-columns:minmax(0,1fr)}.pf img{max-width:260px}.b,.lk,nav a{padding:7px}.cal td{height:52px}.cal img{height:32px}}
@media(prefers-reduced-motion:reduce){.ph.fl:after{animation:none;display:none}}
</style>`;

const shell = (/** @type {string} */ cur, /** @type {string} */ body) => `${STYLE}
<div class="top"><div class="w"><span>est&aacute;s como: <b>visitante_04</b></span><span><a href="/versions/">otras versiones</a> | <a href="/">ivansantander.com</a></span></div></div>
<header class="w hd"><a class="lg" href="${BASE}"><i></i>fotolog<small>/ivan_san</small></a>
<nav aria-label="Fotolog">${[['', 'foto de hoy'], ['archivo', 'archivo'], ['perfil', 'sobre mí']].map(([h, t]) => `<a href="${BASE}${h ? h + '/' : ''}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header>
${body}
<footer class="w ft">Recreaci&oacute;n de Fotolog hacia 2004, sin relaci&oacute;n con la marca. Fotolog abri&oacute; en 2002, tuvo sus mayores comunidades en Chile, Argentina y Brasil, y cerr&oacute; en febrero de 2016. Las cuentas gratis sub&iacute;an una foto al d&iacute;a y recib&iacute;an hasta 20 firmas. Quienes firman son personajes inventados; la jerga flogger es de unos a&ntilde;os despu&eacute;s. <a href="/versions/">Todas las versiones</a></footer>`;

/** Cliente de la portada: cambia de foto, firma, efea y presume cámara dorada. */
function client(/** @type {any} */ D) {
  const $ = (/** @type {string} */ s) => /** @type {any} */ (document.getElementById(s));
  const K = 'fotolog-2004-';
  const get = (/** @type {string} */ k, /** @type {any} */ d) => { try { return JSON.parse(localStorage.getItem(K + k) || '') } catch (e) { return d } };
  const put = (/** @type {string} */ k, /** @type {any} */ v) => { try { localStorage.setItem(K + k, JSON.stringify(v)) } catch (e) {} };
  let i = 0, gold = get('gold', false), ff = get('ff', false); const mine = get('firmas', {});
  const el = (/** @type {string} */ t, /** @type {string} */ x, c = '') => { const e = document.createElement(t); e.textContent = x; if (c) e.className = c; return e };
  function firmas() {
    const P = D.posts[i], L = $('gl'), base = [];
    for (let k = 0; k < P.n; k++) base.push(D.pool[(i * 5 + k) % D.pool.length]);
    const m = mine[i] || [], tot = base.length + m.length, max = gold ? 200 : 20; L.textContent = '';
    base.concat(m).forEach((/** @type {any} */ f, /** @type {number} */ k) => { const li = el('li', '', k >= base.length ? 'me' : ''), t = el('time', ' ' + (f[2] || (8 + k % 12) + ':' + String(k * 17 % 60).padStart(2, '0'))); li.append(el('b', f[0]), t, el('br', ''), f[1]); L.append(li) });
    $('gn').textContent = tot + ' de ' + max + ' firmas'; $('gb').firstChild.style.width = Math.min(100, tot / max * 100) + '%'; $('gb').className = 'bar' + (tot >= max ? ' full' : '');
    $('gf').hidden = tot >= max; $('gx').hidden = tot < max;
  }
  function show(/** @type {number} */ n, /** @type {boolean} */ move) {
    i = (n + D.posts.length) % D.posts.length; const P = D.posts[i];
    $('im').src = P.img; $('im').alt = P.alt; $('ti').textContent = P.t; $('dt').textContent = P.d;
    const T = $('tx'); T.textContent = ''; P.x.forEach((/** @type {string} */ x) => T.append(el('p', x)));
    [P.l, P.l2].forEach(l => { if (!l) return; const a = /** @type {any} */ (el('a', l[1])), q = el('p', ''); a.href = l[0]; if (/^http/.test(l[0])) { a.target = '_blank'; a.rel = 'noopener noreferrer' } q.append(a); T.append(q) });
    const M = $('mo'); M.textContent = ''; (P.imgs || []).forEach((/** @type {string} */ s) => { const g = new Image(); g.src = s; g.alt = 'Otra pantalla de ' + P.t; M.append(g) });
    document.querySelectorAll('.pv button').forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    firmas(); if (move) { history.replaceState(null, '', '#f' + i); $('ti').scrollIntoView({ block: 'nearest' }) }
  }
  document.querySelectorAll('.pv button').forEach((b, k) => b.addEventListener('click', () => show(k, true)));
  $('nx').onclick = () => show(i - 1, true); $('pr').onclick = () => show(i + 1, true);
  let ac = /** @type {any} */ (null);
  $('ph').onclick = () => { const b = $('ph'); b.classList.remove('fl'); void b.offsetWidth; b.classList.add('fl');
    try { ac = ac || new AudioContext(); [0, .09].forEach(t => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = 1700 - t * 9000; g.gain.setValueAtTime(.06, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t + .05); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + .06) }) } catch (e) {} };
  $('gf').addEventListener('submit', (/** @type {any} */ e) => { e.preventDefault(); const x = $('gt').value.trim(), n = $('gu').value.trim() || 'visitante_04'; if (!x) { $('gt').focus(); $('gs').textContent = 'firma en blanco no vale, escribe algo :P'; return }
    (mine[i] = mine[i] || []).push([n.slice(0, 30), x.slice(0, 300), 'ahora mismo']); put('firmas', mine); $('gt').value = ''; $('gs').textContent = 'grax x firmar!!'; firmas() });
  const paint = () => { $('fb').textContent = ff ? 'ya me effeaste. ¿desefear?' : 'effeame y te effeo'; $('fv').hidden = !ff; $('gd').textContent = gold ? 'devolver la cámara' : 'regalarme una Gold Camera'; $('gm').textContent = gold ? 'Ivan_san ahora es GOLD: 200 firmas por foto. No costó nada, es una recreación.' : 'Las cuentas gratis reciben 20 firmas por foto. Las gold, 200.' };
  $('fb').onclick = () => { ff = !ff; put('ff', ff); paint() }; $('gd').onclick = () => { gold = !gold; put('gold', gold); paint(); firmas() };
  let tm = 0; $('up').onclick = () => { clearInterval(tm); const t = () => { const a = new Date(), b = new Date(a); b.setHours(24, 0, 0, 0); const s = Math.floor((+b - +a) / 1000); $('um').textContent = 'La foto de hoy ya está arriba. Una por día, esas son las reglas. La próxima, en ' + Math.floor(s / 3600) + 'h ' + Math.floor(s / 60) % 60 + 'm ' + s % 60 + 's.' }; t(); tm = setInterval(t, 1000) };
  document.addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(/** @type {any} */ (e.target).tagName)) return; if (e.key === 'ArrowLeft') show(i + 1, true); if (e.key === 'ArrowRight') show(i - 1, true) });
  paint(); show(Number((location.hash.match(/^#f(\d+)/) || [])[1] || 0), false);
}

const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const day = (/** @type {number} */ i) => new Date(Date.UTC(2004, 7, 27 - i * 2));
const fecha = (/** @type {number} */ i) => `${DIA[day(i).getUTCDay()]} ${day(i).getUTCDate()} de agosto de 2004`;
const POOL = [
  ['laura_sinfiltro', 'primeraaa!! dsps leo, ahora firmo'], ['el_modem_56k', 'la foto me cargó en 4 minutos. valió la pena.'], ['pixelada', 'q linda foto!! pasate x mi flog, subí una del gato'], ['_tatan_', 'effeado. ahora effeame tú, no te hagas'],
  ['srta_semicolon', 'todo muy lindo pero falta un ;'], ['mirella.exe', 'siempre firmo, nunca me firman. igual te kiero'], ['chocolito_ok', 'jajaja q buena, saludos desde el café internet, me quedan 3 min'], ['doña_impresora', 'PC LOAD LETTER. digo, bonita foto'],
  ['gato_en_teclado', 'ñññññññññ'], ['kvn_', 'pasooo a dejar mi firma xq mañana me quitan el compu'], ['la_del_flequillo', 'ese flash no perdona ajaja besooo'], ['msn_zumbido', 'conéctate q te mandé 14 zumbidos'],
  ['bolsita_de_te', 'firma n° algo. ya perdí la cuenta'], ['cybercafe_el_rayo', 'cabina 6 libre. la foto, un 10'], ['nubecita', 'te firmo de vuelta, como prometí :)'], ['primo_del_primo', 'soy el primo. dice mi tía q comas'], ['ruido_blanco', 'cuidado con las 20 firmas q ya casi se llena'],
  ['cinta_vhs', 'rebobiné hasta tu primera foto. ahí quedé'], ['tamagotchi_rip', 'me morí pero firmo igual'],
];

const home = (/** @type {Portfolio} */ p) => {
  const P = posts(p).map((x, i) => ({ ...x, d: fecha(i) }));
  return shell('', `<main class="w g">
<section aria-label="Fotos anteriores"><h2>fotos anteriores</h2><div class="pv">${P.map((x, i) => `<button type="button"><img src="${esc(x.img)}" alt="" loading="lazy">${day(i).getUTCDate()}/08/04<br>${esc(x.t)}</button>`).join('')}</div></section>
<section aria-label="Foto del día"><h1 id="ti">${esc(P[0].t)}</h1><div class="dt" id="dt">${fecha(0)}</div>
<div class="pg"><button type="button" class="lk" id="pr">&laquo; anterior</button><button type="button" class="lk" id="nx">siguiente &raquo;</button></div>
<button type="button" class="ph" id="ph" aria-label="Disparar el flash"><img id="im" src="${esc(P[0].img)}" alt="${esc(P[0].alt)}"></button><div class="mo" id="mo"></div>
<div class="tx" id="tx" style="margin-top:10px">${P[0].x.map(x => `<p>${esc(x)}</p>`).join('')}</div>
<div class="gb"><h2>libro de firmas &middot; <span id="gn"></span></h2><div class="bar" id="gb"><i></i></div><ol id="gl"></ol>
<form id="gf"><label>tu nick<input id="gu" value="visitante_04" maxlength="30"></label><label>tu firma<textarea id="gt" rows="3" maxlength="300" placeholder="pasaba a firmar..."></textarea></label><button class="b o">firmar</button> <span id="gs" role="status"></span></form>
<p id="gx" class="full2" hidden>Libro lleno: 20 firmas y ni una m&aacute;s. Si alguien le regala la Gold Camera (a la derecha), se abre otra vez.</p></div></section>
<aside aria-label="Amigos y opciones"><div class="note"><b>ivan_san</b><br>${esc(p.profile.roleShort)}<br>${esc(p.profile.locationShort)}<p><button type="button" class="b o" id="fb"></button></p><button type="button" class="b" id="up">subir foto</button><p id="um" role="status" style="margin:6px 0 0"></p></div>
<div class="note gold"><b>Gold Camera</b><p id="gm" style="margin:4px 0"></p><button type="button" class="b" id="gd"></button></div>
<h2>Friends / Favorites</h2><ul class="ff"><li id="fv" hidden><svg viewBox="0 0 78 58" role="img" aria-label="Tu avatar"><path fill="#f60" d="M0 0h78v58H0z"/><circle cx="39" cy="22" r="11" fill="#fff"/><path d="M17 58c0-30 44-30 44 0z" fill="#fff"/></svg>visitante_04</li>${p.projects.map(x => `<li><a href="${projectUrl(x)}" title="${esc(x.title)}"><img src="${pic(x.slug)}" alt="${esc(x.title)}" loading="lazy">${esc(x.short.toLowerCase().replace(/ /g, '_'))}</a></li>`).join('')}</ul></aside>
</main><script>(${client})(${J({ posts: P, pool: POOL })})</script>`);
};

const archivo = (/** @type {Portfolio} */ p) => {
  const P = posts(p), by = new Map(P.map((x, i) => [day(i).getUTCDate(), i]));
  const first = new Date(Date.UTC(2004, 7, 1)).getUTCDay();
  const cells = Array.from({ length: 35 }, (_, k) => { const d = k - first + 1, i = by.get(d); return d < 1 || d > 31 ? '<td></td>' : `<td>${d}${i === undefined ? '' : `<a href="${BASE}#f${i}"><img src="${esc(P[i].img)}" alt="${esc(P[i].t)}" loading="lazy"></a>`}</td>`; });
  return shell('archivo', `<main class="w" style="padding:12px 8px 24px"><h1>agosto de 2004</h1><p>Una foto cada dos d&iacute;as: el m&oacute;dem no daba para m&aacute;s. Toca una para abrirla.</p>
<table class="cal"><tr>${DIA.map(d => `<th scope="col">${d.slice(0, 3)}</th>`).join('')}</tr>${[0, 1, 2, 3, 4].map(r => `<tr>${cells.slice(r * 7, r * 7 + 7).join('')}</tr>`).join('')}</table></main>`);
};

const perfil = (/** @type {Portfolio} */ p) => shell('perfil', `<main class="w pf"><div><img src="${esc(ESPEJO)}" alt="Dibujo: autorretrato con flash frente al espejo"><p><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><br><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p></div>
<div><h1>ivan_san, para los que preguntan</h1><dl>
<dt>nombre</dt><dd>${esc(p.profile.name)}</dd><dt>qu&eacute; hago</dt><dd>${esc(p.copy.aboutLead)}</dd>
${p.facts.map(f => `<dt>${esc(f.k.toLowerCase())}</dt><dd>${esc(f.v)}</dd>`).join('')}
<dt>en n&uacute;meros</dt><dd>${p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>')}</dd>
<dt>d&oacute;nde he estado</dt><dd>${p.experience.map(j => `<p><b>${esc(j.org)}</b> (${esc(j.period)})<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</p>`).join('')}</dd>
<dt>c&oacute;mo lidero</dt><dd>${p.leadership.map(l => `${esc(l.title)} ${esc(l.desc)}`).join('<br>')}</dd>
<dt>lo que uso</dt><dd>${p.stackGroups.map(g => `<b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}`).join('<br>')}</dd>
<dt>me gusta</dt><dd>${p.hobbies.map(h => esc(h.title)).join(', ')} y que me firmen</dd></dl></div></main>`);

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'fotolog-2004',
  title: 'Fotolog 2004 — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `ivan_san en Fotolog — ${n}`, body: home(p) },
      { path: 'archivo', title: `Archivo de ivan_san — ${n}`, body: archivo(p) },
      { path: 'perfil', title: `Sobre ivan_san — ${n}`, body: perfil(p) },
    ];
  },
};
