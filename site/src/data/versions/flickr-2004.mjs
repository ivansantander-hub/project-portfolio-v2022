// @ts-check
/**
 * «Flickr 2004» — MULTIPÁGINA. El fotostream, los sets, la nube de etiquetas y, sobre
 * todo, las notas dibujadas encima de la foto: se arrastra un recuadro y se escribe.
 * «Interestingness» se calcula aquí con lo que hace el visitante (vistas, favoritos,
 * notas, etiquetas, comentarios). Fuentes: Wikipedia (Flickr, 10 de febrero de 2004,
 * nacido de «Game Neverending») e isko.org; interestingness es de agosto de 2005.
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
const BASE = '/versions/flickr-2004/';
const J = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
const u = (/** @type {string} */ s) => (s ? `${BASE}${s}/` : BASE);

/** Archivo, proporción y etiquetas de cada foto de proyecto. @type {Record<string,[string,number,string[]]>} */
const PR = {
  'avatar-studio': ['camara.webp', 0.5625, ['IA', 'video']], kinora: ['editor.webp', 1.718, ['IA', 'video', 'estudio']], 'mini-astro': ['sitio.webp', 1.447, ['sitios estáticos', 'generador']],
  'super-8': ['la-nube.webp', 1.778, ['3D', 'animación', 'Blender']], 'mark-1': ['ensamble.webp', 1.778, ['3D', 'diseño mecánico', 'planos']], 'modo-7': ['consola.webp', 1.6, ['WebAssembly', 'juegos', 'emuladores']],
  megabyte: ['sesion.webp', 1.778, ['IA', 'terminal']], sgc: ['tablero.webp', 1.778, ['ERP', 'pymes']], english: ['camino.webp', 1.778, ['inglés', 'app']], 'eco-loop': ['laboratorios.webp', 1.778, ['IA', 'experimento']],
  'scrum-poker': ['votando.webp', 1.778, ['tiempo real', 'equipo']], 'blog-26': ['historial.webp', 1.778, ['blog', 'versiones']], plataforma: ['esquema.svg', 1.778, ['arquitectura', 'equipo']],
};

/** Todas las fotos: las de los casos y las de los proyectos, con sus notas de fábrica. */
const photos = (/** @type {Portfolio} */ p) => [
  ...p.cases.flatMap(c => c.media.images.map((im, i) => ({
    id: c.slug + (i || ''), t: c.media.images.length > 1 ? `${c.name} (${i + 1} de ${c.media.images.length})` : c.name, img: im.src, r: im.w / im.h, alt: im.alt, d: `${c.meta}. ${c.description}`, l: c.link ? [c.link.href, c.link.label] : null, s: c.slug === 'be4care' ? ['trabajo', 'be4care'] : ['trabajo'], g: c.stack,
    n: i ? [[14, 40, 60, 20, ['', im.alt, 'Otra pantalla de la misma app.'][i]]] : [[8, 12, 46, 34, `Hecho con ${c.stack.join(', ')}.`], [54, 58, 38, 28, c.meta]],
  }))),
  ...p.projects.map(x => ({ id: x.slug, t: x.short, img: `/img/casos/${x.slug}/${PR[x.slug][0]}`, r: PR[x.slug][1], alt: `${x.short}: ${x.title}`, d: `${x.title}. ${x.note}.`, l: [projectUrl(x), 'Leer el caso'], s: ['proyectos', ...(PR[x.slug][2].includes('IA') ? ['ia'] : []), ...(PR[x.slug][2].includes('3D') ? ['3d'] : [])], g: PR[x.slug][2], n: [[20, 20, 44, 32, x.title]] })),
];
const sets = (/** @type {Portfolio} */ p) => [
  ['trabajo', p.copy.casesTitle, p.copy.casesIntro], ['proyectos', p.copy.projectsTitle, p.copy.projectsIntro], ['3d', p.hobbies[0].title, `${p.hobbies[0].desc} ${p.hobbies[1].desc}`], ['ia', 'Cosas con IA', 'Los proyectos donde una máquina también opina.'], ['be4care', 'BE4CARE, pantalla a pantalla', p.cases[1].description],
];

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
*{box-sizing:border-box}body{margin:0;background:#fff;color:#333;font:12px/1.45 Arial,Helvetica,sans-serif;overflow-wrap:anywhere}
a,.a{color:#0063dc}a:hover,.a:hover{background:#0063dc;color:#fff}.a{all:unset;color:#0063dc;text-decoration:underline;cursor:pointer}
.w{width:min(800px,100%);margin:0 auto;padding:0 10px}
.hd{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;padding-top:12px}.lg{font:700 40px/1 "Arial Rounded MT Bold","Frutiger",Arial,sans-serif;letter-spacing:-2.5px;text-decoration:none;color:#0063dc}.lg:hover{background:none;color:#0063dc}.lg b{color:#ff0084}.lg small{font:italic 11px Arial;color:#999;letter-spacing:0;margin-left:5px}
.nav{border-top:1px solid #ddd;border-bottom:1px solid #ddd;margin:9px auto 16px;padding:6px 10px;display:flex;flex-wrap:wrap;gap:3px 15px}.nav a{font-weight:700;text-decoration:none}.nav a[aria-current]{color:#ff0084}
.hi{color:#999;font-size:11px;text-align:right}
h1{font:400 25px/1.15 Arial,sans-serif;color:#ff0084;margin:0 0 4px}h2{font-size:14px;margin:18px 0 6px;color:#333}
.bi{display:flex;gap:10px;align-items:center;margin-bottom:14px}.bi svg{width:48px;height:48px;flex:none}
.g{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:26px}.st{display:grid;grid-template-columns:1fr 1fr;gap:20px 18px;list-style:none;margin:0;padding:0}.st h3{font-size:14px;margin:0 0 4px}.st img{width:100%;height:auto;display:block;max-height:340px;object-fit:cover;object-position:top}.st a:hover{background:none}.st p{margin:4px 0;color:#666}.st small,.mt{color:#999;font-size:11px}
.se{list-style:none;margin:0;padding:0}.se li{margin-bottom:14px}.se a{text-decoration:none;font-weight:700}.sq{width:75px;height:75px;object-fit:cover;display:block;border:0}
.tb{display:flex;flex-wrap:wrap;gap:4px;margin:9px 0}.tb button,.b{font:700 11px Arial;color:#666;background:#eee;border:0;padding:4px 8px;cursor:pointer}.tb button:hover,.b:hover{background:#0063dc;color:#fff}.tb button.on{background:#ff0084;color:#fff}.b.o{background:#0063dc;color:#fff}
.im{position:relative;display:inline-block;max-width:100%;line-height:0;touch-action:manipulation}.im.dr{cursor:crosshair;touch-action:none;outline:3px solid #ff0084}.im img{display:block;max-width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.no{position:absolute;border:1px solid #333;box-shadow:inset 0 0 0 1px #ffffd3,0 0 0 1px #fff8;background:#ffffff14;padding:0;cursor:pointer;opacity:0;transition:opacity .2s}.im:hover .no,.im.sh .no,.no:focus{opacity:1}.no:hover,.no.v{box-shadow:inset 0 0 0 2px #ffe600}.no.me{border-color:#ff0084}
.tip{position:absolute;z-index:3;background:#ffffd3;border:1px solid #b9b97a;padding:7px 9px;font:12px/1.35 Arial;max-width:230px;width:max-content;color:#333}.tip textarea{width:200px;font:12px Arial;display:block;margin-bottom:5px}.tip small{color:#998}
.pg{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:24px}.sd h2{margin-top:0}.pn{display:flex;gap:8px;margin:0 0 16px}.pn a{text-decoration:none;font-size:11px;width:75px}.pn a:hover{background:none}.tg{list-style:none;margin:0 0 8px;padding:0}.tg button{all:unset;cursor:pointer;color:#999;margin-left:5px;padding:0 3px}
.cm{border-top:1px solid #eee;padding:9px 0;display:flex;gap:10px}.cm svg{width:36px;height:36px;flex:none}.cm p{margin:2px 0}
textarea,input[type=text]{font:12px Arial;border:1px solid #aaa;padding:5px;max-width:100%}
.cl{line-height:1.9;text-align:center;max-width:620px;margin:10px auto 22px}.cl a{text-decoration:none;margin:0 4px}
.rk{list-style:none;margin:0;padding:0}.rk li{display:grid;grid-template-columns:30px 100px minmax(0,1fr);gap:12px;align-items:center;border-top:1px solid #eee;padding:8px 0}.rk b.p{font-size:20px;color:#ff0084}.rk img{width:100px;height:67px;object-fit:cover;object-position:top}.rk i{display:block;height:8px;background:#0063dc;margin:4px 0;transition:width .4s}
#ss{position:fixed;inset:0;background:#000;z-index:60;color:#ccc;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px}#ss[hidden]{display:none}#ss img{max-width:94vw;max-height:72vh;object-fit:contain}#ss button{padding:8px 14px}
.ft{border-top:1px solid #ddd;margin-top:28px!important;padding:10px 10px 60px;color:#999;font-size:11px}
.pf dt{font-weight:700;margin-top:12px}.pf dd{margin:2px 0}
:is(a,button,input,textarea,select):focus-visible{outline:2px solid #ff0084;outline-offset:1px}
@media(max-width:680px){.g,.pg{grid-template-columns:minmax(0,1fr)}.nav a{padding:5px 0}.hi{text-align:left}.tb button,.b{padding:9px 11px}.se{display:grid;grid-template-columns:1fr 1fr;gap:10px}}
@media(max-width:420px){.st{gap:16px 12px}}
@media(prefers-reduced-motion:reduce){.no,.rk i{transition:none}}
</style>`;

const BUDDY = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#cfe3ff" d="M0 0h48v48H0z"/><circle cx="24" cy="20" r="10" fill="#e3ab84"/><path d="M13 19c0-15 22-15 22-1-6-5-14-6-22 1z" fill="#221814"/><path d="M6 48c0-22 36-22 36 0z" fill="#ff0084"/></svg>';
const NAV = [['', 'Fotos'], ['sets', 'Sets'], ['etiquetas', 'Etiquetas'], ['interesantes', 'Explorar'], ['perfil', 'Perfil']];
const shell = (/** @type {string} */ cur, /** @type {string} */ body, js = '') => `${STYLE}
<header><div class="w hd"><a class="lg" href="${BASE}" aria-label="flickr, inicio">flick<b>r</b><small>beta</small></a><div class="hi" id="hi">&iexcl;Hola, visitante!<br>Ya sabes saludar en espa&ntilde;ol.</div></div>
<nav class="w nav" aria-label="flickr">${NAV.map(([h, t]) => `<a href="${u(h)}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header>
<main class="w">${body}</main>
<footer class="w ft">Recreaci&oacute;n de Flickr en sus primeros meses, sin relaci&oacute;n con la marca. Abri&oacute; el 10 de febrero de 2004 y sali&oacute; de las herramientas de un juego en l&iacute;nea que no lleg&oacute; a publicarse: Game Neverending. Las etiquetas y los favoritos llegaron despu&eacute;s del estreno; el orden por &laquo;interestingness&raquo;, en 2005. <a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer>
<script>(${common})();${js}</script>`;

function common() {
  const w = /** @type {any} */ (window), K = 'flickr-2004-';
  const get = (/** @type {string} */ k, /** @type {any} */ d) => { try { return JSON.parse(localStorage.getItem(K + k) || '') } catch (e) { return d } };
  w.FK = { get, put: (/** @type {string} */ k, /** @type {any} */ v) => { try { localStorage.setItem(K + k, JSON.stringify(v)) } catch (e) {} }, $: (/** @type {string} */ s) => document.getElementById(s),
    el: (/** @type {string} */ t, x = '', c = '') => { const e = document.createElement(t); e.textContent = x; if (c) e.className = c; return e },
    st: (/** @type {string} */ id) => Object.assign({ v: 0, f: false, n: [], g: [], c: [] }, get('p-' + id, {})) };
  const H = [['Hola', 'español'], ['Aloha', 'hawaiano'], ['Ciao', 'italiano'], ['Namaste', 'hindi'], ['Kaixo', 'euskera'], ['Olá', 'portugués'], ['Mba’éichapa', 'guaraní'], ['Hej', 'sueco']], h = H[Math.floor(Math.random() * H.length)], e = w.FK.$('hi');
  e.textContent = '¡' + h[0] + ', visitante!'; e.append(document.createElement('br'), 'Ya sabes saludar en ' + h[1] + '.');
}

const stream = (/** @type {Portfolio} */ p) => {
  const F = photos(p), S = sets(p);
  return shell('', `<div class="bi">${BUDDY}<div><h1>Fotos de iv&aacute;n_san</h1>${esc(p.profile.roleShort)}. ${esc(p.profile.locationShort)}</div></div>
<div class="g"><div><ul class="st">${F.map(f => `<li><h3><a href="${u('foto')}#${f.id}">${esc(f.t)}</a></h3><a href="${u('foto')}#${f.id}"><img src="${esc(f.img)}" alt="${esc(f.alt)}" width="240" height="${Math.round(240 / f.r)}" loading="lazy"></a><p>${esc(f.d)}</p><small data-c="${f.id}">${f.n.length} nota${f.n.length > 1 ? 's' : ''}</small></li>`).join('')}</ul></div>
<aside aria-label="Sets"><p>${esc(p.profile.lead)}</p><h2>Sets</h2><ul class="se">${S.map(s => { const f = /** @type {any} */ (F.find(x => x.s.includes(s[0]))); return `<li><a href="${u('sets')}#${s[0]}"><img class="sq" src="${esc(f.img)}" alt="" loading="lazy">${esc(s[1])}</a><br><small class="mt">${F.filter(x => x.s.includes(s[0])).length} fotos</small></li>`; }).join('')}</ul></aside></div>`,
  `document.querySelectorAll('[data-c]').forEach(function(e){var s=FK.st(e.dataset.c);if(s.v)e.textContent+=', la viste '+s.v+(s.v>1?' veces':' vez');if(s.f)e.textContent+=', es de tus favoritas'})`);
};

const foto = (/** @type {Portfolio} */ p) => shell('foto', `<div class="pg"><div><h1 id="ti">Foto</h1><div class="tb" role="toolbar" aria-label="Acciones de la foto"><button type="button" id="bn">Agregar nota</button><button type="button" id="bf">Favorita</button><button type="button" id="bs">Ver notas</button><button type="button" id="bz">Tama&ntilde;o: mediana</button><button type="button" id="bb">Bloguear esto</button></div>
<p class="mt" id="he" role="status">Pasa el mouse (o toca la foto) para ver las notas.</p><div class="im" id="im"><img id="ph" alt=""></div><p id="de"></p>
<h2>Comentarios</h2><div id="co"></div><form id="cf"><textarea id="ct" rows="3" cols="50" maxlength="400" aria-label="Tu comentario"></textarea><br><button class="b o">Publicar</button> <span id="cs" class="mt" role="status"></span></form></div>
<aside class="sd" aria-label="Detalles"><div class="pn" id="pn"></div><h2>Etiquetas</h2><ul class="tg" id="tg"></ul><form id="tf"><input type="text" id="tt" size="14" maxlength="24" aria-label="Nueva etiqueta" placeholder="agregar etiqueta"> <button class="b">Add</button></form><h2 style="margin-top:16px">Est&aacute; en los sets</h2><div id="se"></div><h2>Informaci&oacute;n</h2><p class="mt" id="in"></p></aside></div>`, `(${photo})(${J(photos(p))},${J(sets(p).map(s => [s[0], s[1]]))},${J(BASE)})`);

/** La página de una foto: notas arrastrables, etiquetas, favorito, tamaños y comentarios. */
function photo(/** @type {any[]} */ F, /** @type {string[][]} */ S, /** @type {string} */ BASE) {
  const { $, el, st, put } = /** @type {any} */ (window).FK; let f = F[0], s = st(f.id), size = 1, tip = /** @type {any} */ (null), draw = false;
  const Z = [['cuadrada', 75], ['pequeña', 240], ['mediana', 500], ['original', 0]]; size = 2;
  const save = () => put('p-' + f.id, s), box = $('im'), img = $('ph');
  const a = (/** @type {string} */ t, /** @type {string} */ h) => { const e = el('a', t); e.href = h; if (/^http/.test(h)) { e.target = '_blank'; e.rel = 'noopener noreferrer' } return e };
  const shut = () => { if (tip) tip.remove(); tip = null; box.querySelectorAll('.v,.tmp').forEach((/** @type {any} */ e) => { e.classList.remove('v'); if (e.classList.contains('tmp')) e.remove() }) };
  function place(/** @type {number[]} */ n) { tip = el('div', '', 'tip'); tip.style.top = 'calc(' + (n[1] + n[3]) + '% + 5px)'; tip.style.left = Math.min(n[0], 45) + '%'; box.append(tip); return tip }
  function notes() {
    box.querySelectorAll('.no').forEach((/** @type {any} */ e) => e.remove());
    f.n.concat(s.n).forEach((/** @type {any[]} */ n, /** @type {number} */ i) => { const mine = i >= f.n.length, b = el('button', '', 'no' + (mine ? ' me' : '')); b.type = 'button'; b.setAttribute('aria-label', 'Nota: ' + n[4]); ['left', 'top', 'width', 'height'].forEach((k, j) => b.style[k] = n[j] + '%');
      b.onclick = (/** @type {any} */ e) => { e.stopPropagation(); const was = b.classList.contains('v'); shut(); if (was) return; b.classList.add('v'); const t = place(n); t.append(el('div', n[4]), el('small', mine ? 'nota tuya ' : 'nota de iván_san')); if (mine) { const x = el('button', 'borrar', 'a'); x.type = 'button'; x.onclick = () => { s.n.splice(i - f.n.length, 1); save(); shut(); notes(); info() }; t.append(x) } }; box.append(b) });
  }
  function resize() { const z = Z[size], w = z[1] ? Math.min(Number(z[1]), 500) : img.naturalWidth || 500; img.width = f.r < 1 && size > 1 ? Math.round(w * .62) : w; img.style.aspectRatio = size ? f.r : '1'; img.style.objectFit = 'cover'; $('bz').textContent = 'Tamaño: ' + z[0] }
  function info() { $('in').textContent = 'La has visto ' + s.v + (s.v === 1 ? ' vez. ' : ' veces. ') + (f.n.length + s.n.length) + ' notas. Cualquiera puede ver esta foto. Lo que agregas se queda en tu navegador.'; $('bf').textContent = s.f ? 'Es tu favorita' : 'Favorita'; $('bf').className = s.f ? 'on' : '' }
  function tags() { const T = $('tg'); T.textContent = ''; f.g.concat(s.g).forEach((/** @type {string} */ g, /** @type {number} */ i) => { const l = el('li'); l.append(a(g, BASE + 'etiquetas/#' + encodeURIComponent(g))); if (i >= f.g.length) { const x = el('button', '[x]'); x.type = 'button'; x.setAttribute('aria-label', 'Quitar etiqueta ' + g); x.onclick = () => { s.g.splice(i - f.g.length, 1); save(); tags() }; l.append(x) } T.append(l) }) }
  const HM = { trabajo: ['píxel_perdido', '¿Y esto corre en producción? Pregunto por un amigo.'], proyectos: ['tía_polaroid', 'Muy bonito, mijo. ¿Y se imprime?'] };
  function coms() { const C = $('co'); C.textContent = ''; const h = /** @type {any} */ (HM)[f.s[0]]; [h].concat(s.c.map((/** @type {string} */ x) => ['tú', x])).forEach((/** @type {string[]} */ c) => { const d = el('div', '', 'cm'), q = el('div'); q.append(el('b', c[0]), ' dice:', el('p', c[1])); d.append(q); C.append(d) }) }
  function go() {
    const i = Math.max(0, F.findIndex(x => x.id === location.hash.slice(1))); f = F[i]; s = st(f.id); s.v++; save(); shut(); draw = false; box.className = 'im';
    $('ti').textContent = f.t; document.title = 'flickr: ' + f.t; img.src = f.img; img.alt = f.alt; img.onload = resize; resize(); const D = $('de'); D.textContent = f.d + ' '; if (f.l) D.append(a(f.l[1], f.l[0]));
    const P = $('pn'); P.textContent = ''; [[i - 1, '« anterior'], [i + 1, 'siguiente »']].forEach(([k, t]) => { const g = F[(Number(k) + F.length) % F.length], e = a('', '#' + g.id), m = new Image(); m.src = g.img; m.alt = g.t; m.className = 'sq'; e.append(m, String(t)); P.append(e) });
    const E = $('se'); E.textContent = ''; f.s.forEach((/** @type {string} */ k) => E.append(a(/** @type {any} */ (S.find(x => x[0] === k))[1], BASE + 'sets/#' + k), el('br')));
    notes(); tags(); coms(); info();
  }
  box.onclick = (/** @type {any} */ e) => { if (!draw && e.target === img) { shut(); box.classList.toggle('sh') } };
  $('bs').onclick = () => { shut(); const on = box.classList.toggle('sh'); $('bs').textContent = on ? 'Ocultar notas' : 'Ver notas' };
  $('bf').onclick = () => { s.f = !s.f; save(); info() }; $('bz').onclick = () => { shut(); size = (size + 1) % 4; resize() };
  $('bb').onclick = () => { const h = '<a href="' + location.href + '"><img src="' + location.origin + f.img + '" alt="' + f.t + '"></a>'; $('he').textContent = 'Copiado: el HTML para pegarlo en tu blog de Blogger.'; if (navigator.clipboard) navigator.clipboard.writeText(h).catch(() => { $('he').textContent = h }) };
  const mode = (/** @type {boolean} */ on) => { draw = on; box.classList.toggle('dr', on); $('bn').className = on ? 'on' : ''; $('bn').textContent = on ? 'Cancelar nota' : 'Agregar nota'; $('he').textContent = on ? 'Arrastra un recuadro sobre la foto.' : 'Pasa el mouse (o toca la foto) para ver las notas.' };
  $('bn').onclick = () => { shut(); mode(!draw) };
  let o = /** @type {any} */ (null), t = /** @type {any} */ (null); const at = (/** @type {any} */ e) => { const r = img.getBoundingClientRect(); return [Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)), Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100))] };
  box.addEventListener('pointerdown', (/** @type {any} */ e) => { if (!draw || e.target.closest('.tip')) return; e.preventDefault(); shut(); o = at(e); t = el('div', '', 'no tmp me'); t.style.opacity = 1; box.append(t); try { box.setPointerCapture(e.pointerId) } catch (x) {} });
  let R = [0, 0, 0, 0]; const mv = (/** @type {any} */ e) => { if (!o) return; const q = at(e); R = [Math.min(o[0], q[0]), Math.min(o[1], q[1]), Math.abs(q[0] - o[0]), Math.abs(q[1] - o[1])]; ['left', 'top', 'width', 'height'].forEach((k, j) => t.style[k] = R[j] + '%') };
  box.addEventListener('pointermove', mv);
  box.addEventListener('pointerup', (/** @type {any} */ e) => { if (!o) return; mv(e); o = null; if (R[2] < 5 || R[3] < 5) { R = [Math.min(R[0], 75), Math.min(R[1], 75), 25, 25]; ['left', 'top', 'width', 'height'].forEach((k, j) => t.style[k] = R[j] + '%') }
    const q = place(R), x = el('textarea'), ok = el('button', 'Guardar', 'b o'), no = el('button', 'Cancelar', 'b'); x.rows = 3; x.maxLength = 200; x.setAttribute('aria-label', 'Texto de la nota'); ok.type = no.type = 'button'; const r = R.map(v => Math.round(v * 10) / 10);
    ok.onclick = () => { if (!x.value.trim()) { x.focus(); return } s.n.push([...r, x.value.trim()]); save(); shut(); mode(false); notes(); box.classList.add('sh'); info(); $('he').textContent = 'Nota guardada. Ya subió tu foto en Explorar.' }; no.onclick = () => { shut(); mode(false) }; q.append(x, ok, ' ', no); x.focus() });
  $('tf').onsubmit = (/** @type {any} */ e) => { e.preventDefault(); const v = $('tt').value.trim(); if (!v) { $('tt').focus(); return } if (!s.g.includes(v)) s.g.push(v); save(); $('tt').value = ''; tags() };
  $('cf').onsubmit = (/** @type {any} */ e) => { e.preventDefault(); const v = $('ct').value.trim(); if (!v) { $('cs').textContent = 'Escribe algo. «Nice shot!» también cuenta.'; $('ct').focus(); return } s.c.push(v); save(); $('ct').value = ''; $('cs').textContent = ''; coms() };
  addEventListener('hashchange', go); go();
}

const SHOW = '<div id="ss" role="dialog" aria-label="Pase de diapositivas" hidden><img id="si" alt=""><div id="sc"></div><div><button type="button" class="b" id="sp">Pausa</button> <button type="button" class="b" id="sn">Siguiente</button> <button type="button" class="b" id="sx">Cerrar</button></div></div>';
const setsPage = (/** @type {Portfolio} */ p) => { const F = photos(p); return shell('sets', `<h1>Sets de iv&aacute;n_san</h1>${sets(p).map(s => { const L = F.filter(f => f.s.includes(s[0])); return `<section id="${s[0]}"><h2>${esc(s[1])} <small class="mt">${L.length} fotos</small></h2><p>${esc(s[2])}</p><p style="display:flex;flex-wrap:wrap;gap:6px">${L.map(f => `<a href="${u('foto')}#${f.id}"><img class="sq" src="${esc(f.img)}" alt="${esc(f.t)}" loading="lazy"></a>`).join('')}</p><button type="button" class="b" data-s="${s[0]}">Ver como diapositivas</button></section>`; }).join('')}${SHOW}`, `(${slides})(${J(F.map(f => ({ s: f.s, img: f.img, t: f.t })))})`); };
function slides(/** @type {any[]} */ F) {
  const { $ } = /** @type {any} */ (window).FK; let L = /** @type {any[]} */ ([]), i = 0, t = 0, on = false, last = /** @type {any} */ (null);
  const show = () => { const f = L[i]; $('si').src = f.img; $('si').alt = f.t; $('sc').textContent = f.t + ' (' + (i + 1) + ' de ' + L.length + ')' }, next = () => { i = (i + 1) % L.length; show() };
  const play = (/** @type {boolean} */ v) => { on = v; clearInterval(t); if (v) t = setInterval(next, 2500); $('sp').textContent = v ? 'Pausa' : 'Seguir' }, close = () => { play(false); $('ss').hidden = true; if (last) last.focus() };
  document.querySelectorAll('[data-s]').forEach((/** @type {any} */ b) => b.onclick = () => { last = b; L = F.filter(f => f.s.includes(b.dataset.s)); i = 0; show(); $('ss').hidden = false; play(true); $('sp').focus() });
  $('sp').onclick = () => play(!on); $('sn').onclick = () => { if (L.length) next() }; $('sx').onclick = close; addEventListener('keydown', e => { if ($('ss').hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') next() });
}

const etiquetas = (/** @type {Portfolio} */ p) => { const F = photos(p).map(f => ({ id: f.id, t: f.t, img: f.img, g: f.g })); return shell('etiquetas', `<h1>Etiquetas</h1><p>M&aacute;s grande, m&aacute;s fotos. Las que agregues t&uacute; en una foto tambi&eacute;n entran aqu&iacute;.</p><div class="cl" id="cl"></div><h2 id="th">Toca una etiqueta</h2><ul class="st" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))" id="tr"></ul>
<h2>El resto del stack, sin foto pero con uso</h2>${p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('')}`, `(${cloud})(${J(F)},${J(u('foto'))})`); };
function cloud(/** @type {any[]} */ F, /** @type {string} */ U) {
  const { $, el, st } = /** @type {any} */ (window).FK, M = /** @type {Record<string,any[]>} */ ({}); F.forEach(f => f.g.concat(st(f.id).g).forEach((/** @type {string} */ g) => (M[g] = M[g] || []).push(f)));
  Object.keys(M).sort((a, b) => a.localeCompare(b)).forEach(g => { const a = el('a', g); a.href = '#' + encodeURIComponent(g); a.style.fontSize = 11 + M[g].length * 5 + 'px'; $('cl').append(a, ' ') });
  const go = () => { const g = decodeURIComponent(location.hash.slice(1)) || 'IA', L = M[g] || []; $('th').textContent = L.length + (L.length === 1 ? ' foto con «' : ' fotos con «') + g + '»'; const T = $('tr'); T.textContent = ''; L.forEach(f => { const l = el('li'), a = el('a'), m = new Image(); a.href = U + '#' + f.id; m.src = f.img; m.alt = f.t; m.style.height = '75px'; a.append(m, f.t); l.append(a); T.append(l) }) }; addEventListener('hashchange', go); go();
}

const interes = (/** @type {Portfolio} */ p) => { const F = photos(p).map(f => ({ id: f.id, t: f.t, img: f.img, n: f.n.length })); return shell('interesantes', `<h1>Interestingness</h1><p>Flickr nunca cont&oacute; la f&oacute;rmula completa. Aqu&iacute; s&iacute;: 1 punto por vista, 3 por nota, 4 por etiqueta tuya, 5 por comentario y 10 si es tu favorita. O sea: t&uacute; decides el orden.</p><p><button type="button" class="b o" id="re">Recalcular</button> <button type="button" class="b" id="rz">Borrar mi rastro</button> <span id="rs" class="mt" role="status"></span></p><ol class="rk" id="rk"></ol>`, `(${rank})(${J(F)},${J(u('foto'))})`); };
function rank(/** @type {any[]} */ F, /** @type {string} */ U) {
  const { $, el, st } = /** @type {any} */ (window).FK;
  const draw = () => { const L = F.map(f => { const s = st(f.id); return { f, s, p: s.v + (f.n + s.n.length) * 3 + s.g.length * 4 + s.c.length * 5 + (s.f ? 10 : 0) } }).sort((a, b) => b.p - a.p).slice(0, 12), max = L[0].p || 1, O = $('rk'); O.textContent = '';
    L.forEach((x, i) => { const l = el('li'), a = el('a'), m = new Image(), d = el('div'), t = el('a', x.f.t), b = el('i'); a.href = t.href = U + '#' + x.f.id; m.src = x.f.img; m.alt = x.f.t; a.append(m); b.style.width = x.p / max * 100 + '%'; d.append(t, b, el('small', x.p + ' puntos: ' + x.s.v + ' vistas, ' + (x.f.n + x.s.n.length) + ' notas' + (x.s.f ? ', favorita' : ''), 'mt')); l.append(el('b', String(i + 1), 'p'), a, d); O.append(l) }) };
  $('re').onclick = () => { $('rs').textContent = 'Flickr está en masaje. Ya vuelve.'; setTimeout(() => { draw(); $('rs').textContent = 'Listo, relajado y recalculado.' }, 900) };
  $('rz').onclick = () => { try { Object.keys(localStorage).filter(k => k.startsWith('flickr-2004-')).forEach(k => localStorage.removeItem(k)) } catch (e) {} draw(); $('rs').textContent = 'Borrado. Volvemos a cero, como en febrero de 2004. (' + new Date().toLocaleTimeString('es') + ')' }; draw();
}

const perfil = (/** @type {Portfolio} */ p) => shell('perfil', `<div class="bi">${BUDDY}<div><h1>Sobre iv&aacute;n_san</h1>${esc(p.profile.name)}, ${esc(p.profile.location)}</div></div><p>${esc(p.copy.aboutLead)}</p><dl class="pf">
${p.facts.map(f => `<dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join('')}<dt>${esc(p.copy.numbersTitle)}</dt><dd>${p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>')}</dd>
<dt>${esc(p.copy.experienceTitle)}</dt>${p.experience.map(j => `<dd><b>${esc(j.org)}</b>, ${esc(j.period)}<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</dd>`).join('')}
${[[p.copy.waysTitle, p.waysOfWorking], [p.copy.leadershipTitle, p.leadership], [p.copy.hobbiesTitle, p.hobbies]].map(([t, l]) => `<dt>${esc(t)}</dt>${/** @type {any[]} */ (l).map(x => `<dd><b>${esc(x.title)}</b> ${esc(x.desc)}</dd>`).join('')}`).join('')}
<dt>${esc(p.copy.contactHeading)}</dt><dd>${esc(p.copy.contactBody)} <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>, <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></dd></dl>`);

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'flickr-2004',
  title: 'Flickr 2004 — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `flickr: fotos de ${n}`, body: stream(p) }, { path: 'foto', title: `flickr: una foto de ${n}`, body: foto(p) }, { path: 'sets', title: `flickr: sets de ${n}`, body: setsPage(p) },
      { path: 'etiquetas', title: `flickr: etiquetas de ${n}`, body: etiquetas(p) }, { path: 'interesantes', title: `flickr: interestingness, ${n}`, body: interes(p) }, { path: 'perfil', title: `flickr: sobre ${n}`, body: perfil(p) },
    ];
  },
};
