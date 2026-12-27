// @ts-check
/**
 * «Metroflog 2006» — MULTIPÁGINA. El fotolog latino recargado: fondo personalizable,
 * música, contador de visitas, votos y firmas con carita. La gracia era cambiarle los
 * colores a todo, así que las plantillas y el editor repintan el flog de verdad y se
 * quedan. Fuentes: LOS40 México (abrió en 2006, fondos y música, cerró el 10 de julio
 * de 2015) y Wikipedia. No hay capturas verificadas de 2006 a la mano: la distribución
 * es una reconstrucción del género, no un calco.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
const BASE = '/versions/metroflog-2006/';
const J = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
const u = (/** @type {string} */ s) => (s ? `${BASE}${s}/` : BASE);
const PIC = /** @type {Record<string,string>} */ ({ 'avatar-studio': 'chernobil.webp', kinora: 'medios.webp', 'mini-astro': 'terminal.webp', 'super-8': 'domino.webp', 'mark-1': 'caja-3d.webp', 'modo-7': 'home.webp', megabyte: 'identidad.webp', sgc: 'mesas.webp', english: 'ejercicio.webp', 'eco-loop': 'portada.webp', 'scrum-poker': 'resultado.webp', 'blog-26': 'articulo.webp', plataforma: 'esquema.svg' });

/** Plantillas: fondo, texto, caja, título, enlace, patrón, letra, brillo y melodía. */
const TPL = {
  emo: ['Emo de cuarto oscuro', '#120010', '#f3d6e6', '#26081f', '#ff2d8e', '#ff7ab8', 'rayas', 'Verdana', 1, 0],
  flogger: ['Flogger de centro comercial', '#ffe600', '#1a1a1a', '#ffffff', '#ff0090', '#0066ff', 'cuadros', 'Trebuchet MS', 1, 1],
  regue: ['Reguetón y cadena', '#0b0b0b', '#f5e6b0', '#1d1a10', '#d4a017', '#ffd34d', 'puntos', 'Impact', 1, 2],
  rockero: ['Rockero de garaje', '#3a0000', '#eeeeee', '#111111', '#e00000', '#ff8a5c', 'rayas', 'Courier New', 0, 3],
  fresa: ['Fresa con brillitos', '#ffc4e1', '#7a1050', '#fff3f9', '#ff5fae', '#b8007a', 'corazones', 'Comic Sans MS', 1, 4],
  serio: ['Me contrataron, bórralo todo', '#e9edf2', '#222222', '#ffffff', '#3a5f8a', '#1f4f8f', 'liso', 'Arial', 0, 5],
};

const FACES = [['feliz', '<path d="M6 12c2 4 6 4 8 0" fill="none" stroke="#630" stroke-width="1.500"/>'], ['lengua', '<path d="M6 12h8" stroke="#630" stroke-width="1.500"/><path d="M9 12h4v3c0 2-4 2-4 0z" fill="#e33"/>'], ['guiño', '<path d="M6 12c2 3 6 3 8 0" fill="none" stroke="#630" stroke-width="1.500"/><path d="M11 8h4" stroke="#630" stroke-width="1.500"/>'], ['triste', '<path d="M6 14c2-3 6-3 8 0" fill="none" stroke="#630" stroke-width="1.500"/><path d="M6 9v5" stroke="#39f" stroke-width="2"/>'], ['corazón', '<path d="M10 15C4 11 5 6 8 7c1 0 2 2 2 2s1-2 2-2c3-1 4 4-2 8z" fill="#e33"/>']];
const face = (/** @type {number} */ i) => `<svg class="fc" viewBox="0 0 20 20" role="img" aria-label="carita ${FACES[i][0]}"><circle cx="10" cy="10" r="9" fill="${i === 4 ? '#ffd1e3' : '#ffd93b'}" stroke="#b80"/>${i === 4 ? '' : `<circle cx="7" cy="8" r="1.300" fill="#630"/>${i === 2 ? '' : '<circle cx="13" cy="8" r="1.300" fill="#630"/>'}`}${FACES[i][1]}</svg>`;

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. Los colores son variables: las cambia el visitante. */
:root{--bg:#120010;--tx:#f3d6e6;--bx:#26081f;--ti:#ff2d8e;--li:#ff7ab8;--fo:Verdana;--pa:none}
*{box-sizing:border-box}body{margin:0;background:var(--bg) var(--pa);color:var(--tx);font:12px/1.5 var(--fo),Verdana,sans-serif;overflow-wrap:anywhere;transition:background-color .4s}a,.a{color:var(--li)}.a{all:unset;color:var(--li);text-decoration:underline;cursor:pointer}
.mb{background:linear-gradient(#6b8fd6,#2c4f9e);color:#fff;font-family:Verdana,sans-serif}.mb>div,.w{width:min(940px,100%);margin:0 auto;padding:0 8px}.mb>div{display:flex;align-items:center;gap:6px 14px;padding-top:5px;padding-bottom:5px;flex-wrap:wrap}.mb a{color:#fff;font-size:11px}.lg{font:italic 900 22px/1 "Trebuchet MS",Verdana,sans-serif!important;text-decoration:none;letter-spacing:-1px;margin-right:auto}.lg b{color:#ffd84a}
.bn{text-align:center;padding:16px 8px 12px}.bn h1{font:400 clamp(22px,6vw,42px)/1.1 var(--fo),Verdana,sans-serif;margin:0;color:var(--ti);text-shadow:0 0 6px var(--ti),2px 2px 0 #0005}.gl h1{animation:gl 1.200s infinite alternate}@keyframes gl{to{text-shadow:0 0 16px var(--li),2px 2px 0 #0005}}.mq{overflow:hidden;white-space:nowrap}.mq span{display:inline-block;padding-left:100%;animation:mq 22s linear infinite}@keyframes mq{to{transform:translateX(-100%)}}
.g{display:grid;grid-template-columns:196px minmax(0,1fr) 176px;gap:12px;align-items:start}.bo{background:var(--bx);border:2px solid var(--ti);margin-bottom:12px}.bo>h2,.bo>h3{margin:0;background:var(--ti);color:var(--bx);font-size:12px;padding:3px 8px}.in{padding:8px}
.ph{text-align:center}.ph .big{display:block;width:100%;height:auto;max-height:440px;object-fit:contain;background:#0003;border:4px double var(--ti)}.ph h2{font-size:18px;margin:8px 0 2px;color:var(--ti)}
.vt{display:flex;justify-content:center;gap:2px;flex-wrap:wrap;margin:6px 0}.vt button{width:27px;height:27px;border:1px solid var(--ti);background:var(--bx);color:var(--tx);cursor:pointer;font:700 11px Verdana;padding:0}.vt button.on,.vt button:hover{background:var(--ti);color:var(--bx)}
.th{display:grid;grid-template-columns:1fr 1fr;gap:6px}.th button{all:unset;cursor:pointer;text-align:center;font-size:9px;line-height:1.2}.th img{width:100%;height:58px;object-fit:cover;border:2px solid transparent;outline:1px solid var(--ti);display:block;margin-bottom:2px}.th [aria-current=true] img,.th button:hover img{border-color:var(--li)}
.b{font:700 11px Verdana,sans-serif;background:var(--ti);color:var(--bx);border:2px outset var(--ti);padding:4px 9px;cursor:pointer}.fc{width:20px;height:20px;vertical-align:-5px}
.fi{border-top:1px dashed var(--ti);padding:8px 0;text-align:left}.fi b{color:var(--li)}.fi small{opacity:.7}.fi p{margin:2px 0}
input[type=text],textarea,select{font:12px Verdana;border:1px solid var(--ti);background:#fff;color:#111;padding:4px;width:100%;margin:3px 0 7px}.fs{border:0;padding:0;margin:0 0 6px;display:flex;gap:4px;flex-wrap:wrap}.fs label{cursor:pointer;padding:3px;border:2px solid transparent}.fs input{position:absolute;opacity:0}.fs label:has(:checked){border-color:var(--ti)}.fs label:has(:focus-visible){outline:2px solid var(--li)}
.cn{font:700 17px "Courier New",monospace;background:#000;color:#3f6;padding:2px 6px;letter-spacing:3px;display:inline-block}
.eq{display:flex;gap:2px;align-items:flex-end;height:22px;margin:5px 0}.eq i{width:9px;height:3px;background:var(--li)}
.pl{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.pl button{all:unset;cursor:pointer;border:3px solid transparent;outline:1px solid #000}.pl button[aria-pressed=true]{border-color:#3f6}.pl i{display:block;font-style:normal;height:92px;padding:9px;font-size:12px}.pl i b{display:block;padding:3px;margin-bottom:6px}.pl span{display:block;background:#fff;color:#000;padding:5px;font:700 11px Verdana}
.cl{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px}.cl label{overflow-wrap:normal;display:flex;gap:7px;align-items:center}.cl input[type=color]{width:40px;height:30px;padding:0;border:1px solid #000;flex:none}
.shot{max-width:100%;height:auto;border:3px double var(--ti)}.phones .shot{width:30%;margin-right:4px}.rk{display:grid;grid-template-columns:46px minmax(0,1fr);gap:9px;border-top:1px dashed var(--ti);padding:11px 0}.rk>b{font-size:26px;color:var(--ti);line-height:1}
.sp{position:fixed;pointer-events:none;z-index:8;animation:sp .9s forwards}@keyframes sp{to{transform:translateY(34px) rotate(140deg) scale(.1);opacity:0}}
.ft{font:10px/1.5 Verdana,sans-serif;padding:12px 8px 60px;text-align:center}
:is(a,button,input,textarea,select):focus-visible{outline:2px solid var(--li);outline-offset:1px}
@media(max-width:760px){.g{grid-template-columns:minmax(0,1fr)}.g>:nth-child(2){order:-1}.th{grid-template-columns:repeat(4,1fr)}.vt button{width:31px;height:36px}.b{padding:9px 12px}.mb a{padding:4px 0}}
@media(prefers-reduced-motion:reduce){.gl h1,.mq span{animation:none;padding:0}.mq{white-space:normal}body{transition:none}.sp{display:none}}
</style>`;

const NAV = [['', 'Mi flog'], ['top', 'Top de la semana'], ['perfil', 'Perfil'], ['plantillas', 'Plantillas']];
const shell = (/** @type {Portfolio} */ p, /** @type {string} */ cur, /** @type {string} */ body, js = '') => `${STYLE}
<header><div class="mb"><div><a class="lg" href="${BASE}">metro<b>flog</b></a><nav aria-label="Metroflog" style="display:flex;gap:12px;flex-wrap:wrap">${NAV.map(([h, t]) => `<a href="${u(h)}"${h === cur ? ' aria-current="page" style="font-weight:700"' : ''}>${t}</a>`).join('')}</nav><a href="/versions/">Versiones</a><a href="/">Salir</a></div></div>
<div class="bn" id="bn"><h1 id="hn">~*- iVaN_sAn -*~</h1><div class="mq"><span>bienvenid@s al flog de ${esc(p.profile.name)} &nbsp;&bull;&nbsp; ${esc(p.profile.roleShort)} &nbsp;&bull;&nbsp; ${esc(p.profile.locationShort)} &nbsp;&bull;&nbsp; firmen que yo devuelvo todas &nbsp;&bull;&nbsp; prohibido robar fotos</span></div></div></header>
<main class="w">${body}</main>
<footer class="ft">Recreaci&oacute;n de Metroflog hacia 2006, sin relaci&oacute;n con la marca. Abri&oacute; en 2006 y cerr&oacute; en julio de 2015. Quienes firman son inventados. Tus colores, votos y firmas se quedan en tu navegador. <a href="/versions/">Todas las versiones</a></footer>
<script>window.MF=(${common})(${J(TPL)});${js}</script>`;

/** Plantilla activa, brillos del cursor y el conversor de nicks. */
function common(/** @type {Record<string,any[]>} */ T) {
  const get = (/** @type {string} */ k, /** @type {any} */ d) => { try { const v = JSON.parse(localStorage.getItem('metroflog-2006-' + k) || 'null'); return v === null ? d : v } catch (e) { return d } }, put = (/** @type {string} */ k, /** @type {any} */ v) => { try { localStorage.setItem('metroflog-2006-' + k, JSON.stringify(v)) } catch (e) {} };
  const S = document.documentElement.style, svg = (/** @type {number} */ w, /** @type {number} */ h, /** @type {string} */ x) => 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' + x + '</svg>') + '")';
  const PA = /** @type {Record<string,(c:string)=>string>} */ ({ liso: () => 'none', rayas: c => svg(24, 24, '<path d="M0 24L24 0M-6 6L6-6M18 30L30 18" stroke="' + c + '" stroke-width="6" opacity=".25"/>'), cuadros: c => svg(40, 40, '<path d="M0 0h20v20H0zM20 20h20v20H20z" fill="' + c + '" opacity=".28"/>'), puntos: c => svg(26, 26, '<circle cx="13" cy="13" r="3.500" fill="' + c + '" opacity=".4"/>'), corazones: c => svg(44, 44, '<path d="M22 32C8 23 10 10 17 12c3 0 5 4 5 4s2-4 5-4c7-2 9 11-5 20z" fill="' + c + '" opacity=".35"/>') });
  let now = get('tpl', T.emo);
  function apply(/** @type {any[]} */ t) { now = t; ['--bg', '--tx', '--bx', '--ti', '--li'].forEach((k, i) => S.setProperty(k, t[i + 1])); S.setProperty('--pa', (PA[t[6]] || PA.liso)(t[4])); S.setProperty('--fo', '"' + t[7] + '"'); /** @type {any} */ (document.getElementById('bn')).classList.toggle('gl', !!t[8]) } apply(now);
  const alt = (/** @type {string} */ s) => { let i = 0; return '~*- ' + [...s.replace(/[~*\-]+/g, '').trim()].map(c => /\p{L}/u.test(c) ? (i++ % 2 ? c.toUpperCase() : c.toLowerCase()) : c === ' ' ? '_' : c).join('') + ' -*~' };
  let last = 0; addEventListener('pointermove', e => { const n = Date.now(); if (!now[8] || n - last < 70 || e.pointerType === 'touch') return; last = n; const d = document.createElement('span'); d.className = 'sp'; d.textContent = '✦'; d.style.cssText = 'left:' + (e.clientX + 6) + 'px;top:' + (e.clientY + 4) + 'px;color:' + now[5]; document.body.append(d); setTimeout(() => d.remove(), 900) });
  return { get, put, apply, alt, T, now: () => now, $: (/** @type {string} */ s) => document.getElementById(s), el: (/** @type {string} */ t, x = '', c = '') => { const e = document.createElement(t); e.textContent = x; if (c) e.className = c; return e } };
}

const NOTE = ['posando como si no supiera que había cámara.', 'subida desde el café internet, me quedan 4 min', 'la cargué tres veces porque se iba la luz', 'sin photoshop. bueno, un poquito.', 'comenten o les borro la firma (mentira, los quiero)'];
const FAN = [['~*_LuNiTa_*~', 'ola k lindo flogg!! pasa x el miio y me firmas', 4], ['xX_Robotina_Xx', 'primera firma oficial. guarden este momento.', 0], ['EL_PRIMO_DE_TODOS', 'mi primo si es famoso jaja saludos desde la tienda', 1], ['~ViRuS.eXe~', 'yo no hice nada. ya venía así.', 2], ['sin_saldo_07', 'te respondo cuando recargue', 3], ['doña_glitter', 'le falta brillo mijo, póngale más brillo', 4], ['chico_cibercafe', 'el de la cabina 3 lleva media hora viendo esta foto. soy yo', 1], ['~NuBe_TrIsTe~', 'nadie me entiende, solo este flog', 3]];

const home = (/** @type {Portfolio} */ p) => {
  const P = p.projects.map((x, i) => ({ id: x.slug, t: x.short, x: `${x.title}.`, n: x.note, img: `/img/casos/${x.slug}/${PIC[x.slug]}`, l: projectUrl(x), c: NOTE[i % NOTE.length] }));
  return shell(p, '', `<div class="g"><section aria-label="Datos"><div class="bo"><h3>m&aacute;s fotos</h3><div class="in th" id="th">${P.map((x, i) => `<button type="button" data-i="${i}"><img src="${esc(x.img)}" alt="" loading="lazy">${esc(x.t)}</button>`).join('')}</div></div></section>
<section aria-label="Foto"><div class="bo ph"><div class="in"><img class="big" id="im" src="${esc(P[0].img)}" alt=""><h2 id="ti">${esc(P[0].t)}</h2><p id="tx"></p><p><i id="cx"></i></p><p><a id="lk" href="${P[0].l}">Ver el proyecto completo</a></p><b>&iquest;Cu&aacute;nto le das a esta foto?</b><div class="vt" id="vt">${Array.from({ length: 10 }, (_, i) => `<button type="button" aria-label="Votar ${i + 1}">${i + 1}</button>`).join('')}</div><div id="vm" role="status"></div></div></div>
<div class="bo"><h3>firmas (<span id="fn">0</span>)</h3><div class="in"><form id="ff"><label>Tu nick <input type="text" id="n1" maxlength="40" value="visitante"></label><button type="button" class="b" id="n2">hacerlo ~*bOnItO*~</button><label style="display:block;margin-top:7px">Tu firma <textarea id="n3" rows="3" maxlength="300"></textarea></label><fieldset class="fs" aria-label="Carita">${FACES.map((f, i) => `<label><input type="radio" name="fc" value="${i}"${i ? '' : ' checked'} aria-label="carita ${f[0]}">${face(i)}</label>`).join('')}</fieldset><button class="b">FIRMAR</button> <span id="fs2" role="status"></span></form><div id="fl"></div></div></div></section>
<aside aria-label="Extras"><div class="bo"><h3>visitas</h3><div class="in" style="text-align:center"><span class="cn" id="vc">000000</span><p id="vv" style="margin:5px 0"></p><button type="button" class="a" id="vr">F5, F5, F5</button></div></div>
<div class="bo"><h3>mi m&uacute;sica</h3><div class="in"><span id="mn"></span><div class="eq" id="eq" aria-hidden="true">${'<i></i>'.repeat(12)}</div><button type="button" class="b" id="mp">Tocar</button> <button type="button" class="b" id="mx" aria-label="Siguiente canci&oacute;n">&raquo;</button></div></div>
<div class="bo"><h3>sobre m&iacute;</h3><div class="in"><p style="margin-top:0">${esc(p.profile.lead)}</p><a href="${u('perfil')}">leer todo</a></div></div><div class="bo"><h3>c&aacute;mbiale la cara</h3><div class="in">Este flog se deja: <a href="${u('plantillas')}">colores y plantillas</a></div></div></aside></div>`, `(${flog})(${J(P)},${J(FAN)},${J(FACES.map((_, i) => face(i)))})`);
};
/** La foto grande, los votos, las firmas, el contador que infla y el tocadiscos. */
function flog(/** @type {any[]} */ P, /** @type {any[]} */ FAN, /** @type {string[]} */ FC) {
  const { get, put, $, el, alt, now } = /** @type {any} */ (window).MF; let i = 0; const V = get('votos', {}), F = get('firmas', {});
  function show() {
    const x = P[i]; $('im').src = x.img; $('im').alt = x.t + ': ' + x.x; $('ti').textContent = x.t; $('tx').textContent = x.x + ' ' + x.n + '.'; $('cx').textContent = x.c; $('lk').href = x.l; document.querySelectorAll('#th button').forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    const v = V[x.id] || 0, tot = [9, 10, 8, 10].concat(v || []); document.querySelectorAll('#vt button').forEach((b, k) => { b.className = k < v ? 'on' : ''; b.setAttribute('aria-pressed', String(k + 1 === v)) }); $('vm').textContent = 'Promedio ' + (tot.reduce((a, b) => a + b) / tot.length).toFixed(1).replace('.', ',') + ' con ' + tot.length + ' votos (' + (v ? 'cuatro inventados y el tuyo' : 'los cuatro son inventados') + ').' + (v && v < 5 ? ' Ya vi quién eres.' : '');
    const L = $('fl'), A = [0, 1, 2].map(k => FAN[(i * 3 + k) % FAN.length]), m = F[x.id] || []; L.textContent = ''; m.slice().reverse().concat(A).forEach((/** @type {any[]} */ f) => { const d = el('div', '', 'fi'), t = el('p', f[1] + ' '); t.insertAdjacentHTML('beforeend', FC[f[2]] || FC[0]); d.append(el('b', f[0]), ' ', el('small', f[3] || 'hace un ratico'), t); L.append(d) }); $('fn').textContent = A.length + m.length;
  }
  document.querySelectorAll('#th button').forEach((/** @type {any} */ b) => b.onclick = () => { i = Number(b.dataset.i); show(); $('im').scrollIntoView({ block: 'nearest' }) });
  document.querySelectorAll('#vt button').forEach((/** @type {any} */ b, /** @type {number} */ k) => b.onclick = () => { V[P[i].id] = V[P[i].id] === k + 1 ? 0 : k + 1; put('votos', V); show() });
  $('n1').value = get('nick', 'visitante'); $('n1').oninput = () => put('nick', $('n1').value); $('n2').onclick = () => { const v = $('n1').value; $('n1').value = /^~\*-/.test(v) ? v.replace(/[~*\-]+/g, '').trim().toLowerCase().replace(/_/g, ' ') : alt((v || 'visitante').slice(0, 30)); $('n2').textContent = /^~\*-/.test(v) ? 'hacerlo ~*bOnItO*~' : 'volver a nombre normal'; put('nick', $('n1').value) };
  $('ff').onsubmit = (/** @type {any} */ e) => { e.preventDefault(); const t = $('n3').value.trim(); if (!t) { $('fs2').textContent = 'Firma vacía no suma. Aunque sea un «paso a saludar».'; $('n3').focus(); return } const k = P[i].id; (F[k] = F[k] || []).push([$('n1').value.trim() || 'anónim@', t, Number(/** @type {any} */ (document.querySelector('[name=fc]:checked')).value), 'ahorita']); put('firmas', F); $('n3').value = ''; $('fs2').textContent = '¡Firmado! Ahora te debo una.'; show() };
  let v = get('visitas', 0) + 1, by = 0; const vis = () => { put('visitas', v); $('vc').textContent = String(v).padStart(6, '0'); $('vv').textContent = by ? 'Todas tuyas. ' + by + ' a punta de F5.' : 'Todas tuyas, sin trampa.' }; vis(); $('vr').onclick = () => { v += 3; by += 3; vis() };
  /* Música: seis tonadas de doce pasos. */
  const M = [['Lágrima digital', 110, 'sawtooth', [0, 3, 7, 3, 8, 7, 3, 0, 5, 8, 7, 3], 190], ['Electro del pasillo', 131, 'square', [0, 0, 12, 0, 10, 0, 7, 10, 0, 0, 12, 15], 130], ['Dembow de bolsillo', 98, 'square', [0, -99, -99, 0, -99, 3, 0, -99, 5, -99, 3, -99], 145], ['Garaje sin permiso', 82, 'sawtooth', [0, 0, 7, 0, 0, 10, 0, 0, 5, 6, 7, 3], 125], ['Chicle de fresa', 262, 'triangle', [0, 4, 7, 12, 11, 7, 9, 5, 7, 4, 2, -99], 170], ['Música de sala de espera', 196, 'sine', [0, 4, 7, 11, 9, 7, 4, 7, 5, 9, 7, 4], 300]]; let s = now()[9] || 0, on = false, n = 0, h = 0, ac = /** @type {any} */ (null); const bars = /** @type {any[]} */ ([...$('eq').children]);
  const beat = () => { const m = /** @type {any[]} */ (M[s]), k = m[3][n++ % 12]; bars.forEach((b, j) => b.style.height = k < -50 ? '4px' : 4 + Math.abs(Math.sin(n * 1.700 + j)) * 18 + 'px'); if (k < -50) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = m[2]; o.frequency.value = m[1] * Math.pow(2, k / 12); g.gain.setValueAtTime(m[2] === 'sine' || m[2] === 'triangle' ? .13 : .05, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + m[4] / 1000 * 1.400); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + m[4] / 1000 * 1.500) };
  const play = (/** @type {boolean} */ x) => { clearInterval(h); on = x; if (on) { try { ac = ac || new AudioContext(); ac.resume(); beat(); h = setInterval(beat, Number(M[s][4])) } catch (e) { on = false } } else bars.forEach(b => b.style.height = '3px'); $('mp').textContent = on ? 'Callar' : 'Tocar'; $('mn').textContent = (s + 1) + '/6 ' + M[s][0] };
  $('mp').onclick = () => play(!on); $('mx').onclick = () => { s = (s + 1) % 6; n = 0; play(true) }; play(false); show();
}

const top = (/** @type {Portfolio} */ p) => shell(p, 'top', `<div class="bo"><h2>top de la semana: ${esc(p.copy.casesTitle.toLowerCase())}</h2><div class="in"><p>${esc(p.copy.casesIntro)} El orden lo cambias t&uacute;, a punta de votos.</p><div id="tl">${p.cases.map(c => `<article class="rk" data-k="${c.slug}"><b></b><div><h3 style="margin:0">${esc(c.name)}</h3><p>${esc(c.meta)}. ${esc(c.description)}</p>${shotImg(c.media)}<p><b>Hecho con:</b> ${esc(c.stack.join(', '))}${c.link ? `. <a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a>` : ''}</p><button type="button" class="b">+1 para ${esc(c.name)}</button> <span role="status"></span></div></article>`).join('')}</div></div></div>`, `(${rank})()`);
function rank() {
  const { get, put, $ } = /** @type {any} */ (window).MF, V = get('top', {}), L = /** @type {any[]} */ ([...document.querySelectorAll('.rk')]);
  const draw = () => { const O = L.slice().sort((a, b) => (V[b.dataset.k] || 0) - (V[a.dataset.k] || 0)); O.forEach((r, i) => { r.querySelector('b').textContent = '#' + (i + 1); r.querySelector('span[role]').textContent = (V[r.dataset.k] || 0) + ' votos tuyos'; if ($('tl').children[i] !== r) $('tl').insertBefore(r, $('tl').children[i]) }) }; L.forEach(r => r.querySelector('button').onclick = () => { const b = document.activeElement; V[r.dataset.k] = (V[r.dataset.k] || 0) + 1; put('top', V); draw(); if (b && /** @type {any} */ (b).focus) /** @type {any} */ (b).focus() }); draw();
}

const perfil = (/** @type {Portfolio} */ p) => { const box = (/** @type {string} */ t, /** @type {string} */ h) => `<div class="bo"><h2>${esc(t)}</h2><div class="in">${h}</div></div>`, tn = (/** @type {any[]} */ l) => l.map(x => `<p><b>${esc(x.title)}</b> ${esc(x.desc)}</p>`).join(''); return shell(p, 'perfil', box('ficha', `${[['nombre', p.profile.name], ['ocupación', p.profile.roleFull], ['ciudad', p.profile.location], ...p.facts.map(f => [f.k.toLowerCase(), f.v])].map(([a, b]) => `<b>${esc(a)}:</b> ${esc(b)}<br>`).join('')}<p>${esc(p.copy.aboutLead)}</p>`) + box(p.copy.experienceTitle, p.experience.map(j => `<p><b>${esc(j.org)}</b> (${esc(j.period)})<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</p>`).join('')) + box(p.copy.waysTitle, tn(p.waysOfWorking)) + box(p.copy.leadershipTitle, tn(p.leadership)) + box('me gusta', tn(p.hobbies)) + box('uso', p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('')) + box('en números', p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}<br>`).join('')) + box('agrégame', `<p>${esc(p.copy.contactBody)}</p><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> | <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`)); };

const plantillas = (/** @type {Portfolio} */ p) => shell(p, 'plantillas', `<div class="bo"><h2>plantillas</h2><div class="in pl" id="pl">${Object.entries(TPL).map(([k, t]) => `<button type="button" data-k="${k}"><i style="background:${t[1]};color:${t[2]};font-family:'${t[7]}'"><b style="background:${t[4]};color:${t[3]}">T&iacute;tulo</b><span style="background:${t[3]};color:${t[2]};font-family:inherit;font-weight:400">texto y <u style="color:${t[5]}">enlace</u></span></i><span>${esc(t[0])}</span></button>`).join('')}</div></div>
<div class="bo"><h2>h&aacute;gala usted mismo</h2><div class="in"><div class="cl">${[['Fondo', 1], ['Texto', 2], ['Cajas', 3], ['Títulos y bordes', 4], ['Enlaces', 5]].map(([t, i]) => `<label><input type="color" data-c="${i}">${t}</label>`).join('')}<label>Dibujo <select id="s1">${['liso', 'rayas', 'cuadros', 'puntos', 'corazones'].map(x => `<option>${x}</option>`).join('')}</select></label><label>Letra <select id="s2">${['Verdana', 'Trebuchet MS', 'Comic Sans MS', 'Impact', 'Courier New', 'Arial'].map(x => `<option>${x}</option>`).join('')}</select></label><label><input type="checkbox" id="s3"> Brillitos</label></div><p><button type="button" class="b" id="s4">Al azar (bajo tu riesgo)</button> <span id="s5" role="status"></span></p></div></div><p><a href="${BASE}">Ver c&oacute;mo qued&oacute; el flog</a></p>`, `(${editor})()`);
function editor() {
  const M = /** @type {any} */ (window).MF, $ = M.$; const lum = (/** @type {string} */ h) => { const v = [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4) }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] };
  function sync() { const t = M.now(); document.querySelectorAll('[data-c]').forEach((/** @type {any} */ i) => i.value = t[i.dataset.c]); $('s1').value = t[6]; $('s2').value = t[7]; $('s3').checked = !!t[8]; document.querySelectorAll('#pl button').forEach((/** @type {any} */ b) => b.setAttribute('aria-pressed', String(M.T[b.dataset.k][0] === t[0]))); const a = lum(t[2]), b = lum(t[3]), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05); $('s5').textContent = 'Contraste del texto: ' + r.toFixed(1) + '. ' + (r < 3 ? 'No se lee nada. Muy 2006.' : r < 4.5 ? 'Se lee entrecerrando los ojos.' : 'Hasta se lee.') }
  const set = (/** @type {any[]} */ t) => { M.apply(t); M.put('tpl', t); sync() }, mod = (/** @type {number} */ i, /** @type {any} */ v) => { const t = M.now().slice(); t[0] = 'mía'; t[i] = v; set(t) };
  document.querySelectorAll('#pl button').forEach((/** @type {any} */ b) => b.onclick = () => set(M.T[b.dataset.k].slice())); document.querySelectorAll('[data-c]').forEach((/** @type {any} */ i) => i.oninput = () => mod(Number(i.dataset.c), i.value)); $('s1').onchange = () => mod(6, $('s1').value); $('s2').onchange = () => mod(7, $('s2').value); $('s3').onchange = () => mod(8, $('s3').checked ? 1 : 0);
  const R = () => '#' + Math.floor(Math.random() * 16777216).toString(16).padStart(6, '0'), pick = (/** @type {any} */ s) => s.options[Math.floor(Math.random() * s.options.length)].value; $('s4').onclick = () => set(['azar', R(), R(), R(), R(), R(), pick($('s1')), pick($('s2')), 1, Math.floor(Math.random() * 6)]); sync();
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'metroflog-2006',
  title: 'Metroflog 2006 — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `~*- iVaN_sAn -*~ en Metroflog, ${n}`, body: home(p) }, { path: 'top', title: `Top de la semana, ${n}`, body: top(p) },
      { path: 'perfil', title: `Perfil de ${n} en Metroflog`, body: perfil(p) }, { path: 'plantillas', title: `Plantillas del flog de ${n}`, body: plantillas(p) },
    ];
  },
};
