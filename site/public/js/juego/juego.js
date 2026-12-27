/**
 * RODILLOS: de Santa Elena al río en carrito de rodillos.
 * Une la pista (reglas), el mundo (paisaje), los carros y el sonido, y lleva la partida.
 */
import * as T from '../../vendor/three/three.module.min.js';
import { crearPista, crearCarro, rueda, salta, toca, tope, mezcla, suave, CHOCA, NIVELES } from './pista.js';
import { crearMundo } from './mundo.js';
import { crearCarrito, crearCosa, crearFicha, letrero } from './carros.js';
import { crearSonido } from './sonido.js';

const D = document, $ = q => D.querySelector(q), PROY = JSON.parse($('#datos').textContent), calma = matchMedia('(prefers-reduced-motion:reduce)').matches, tactil = matchMedia('(pointer:coarse)').matches;
const COLORES = ['#ff3f5e', '#ff9a1f', '#19b36b', '#1f8fff', '#c44be8', '#f2b705'], colorDe = i => COLORES[i % 6];
const RIVALES = [
  { n: 'La Reunión', cabeza: 'reunion', color: '#e8453c', ropa: '#4a5568', base: -1.7 }, { n: 'Viernes 5 p. m.', cabeza: 'viernes', color: '#ff7ab8', ropa: '#29b6c9', base: -0.5 },
  { n: 'El Excel', cabeza: 'excel', color: '#1f7a45', ropa: '#dfe8e2', base: 0.5 }, { n: 'Don Legado', cabeza: 'legado', color: '#8a7f63', ropa: '#6b5b45', base: 1.5 }, { n: 'El Bug', cabeza: 'bug', color: '#58b51f', ropa: '#23461a', base: 2.2 },
];
const hora = t => `${t / 60 | 0}:${(t % 60).toFixed(2).padStart(5, '0')}`, guarda = (k, v) => { try { localStorage.setItem('rodillos-' + k, JSON.stringify(v)); } catch (e) { /* sin memoria se juega igual */ } }, lee = k => { try { return JSON.parse(localStorage.getItem('rodillos-' + k)); } catch (e) { return null; } };

/* ── Los proyectos: se leen aquí mismo, se hayan recogido o no ──────────────── */
let casos, foco;
const panel = $('#caso');
function album(cogidos) {
  return PROY.map((p, i) => `<li><button type="button" data-caso="${p.slug}" class="${!cogidos || cogidos.has(i) ? '' : 'no'}" style="--c:${colorDe(i)}"><img src="${p.img}" alt="" loading="lazy"><b>${p.short}</b><small>${cogidos && !cogidos.has(i) ? 'Se te pasó. Léelo igual' : p.title}</small></button></li>`).join('');
}
async function abreCaso(k) {
  try { casos ??= await fetch('/js/versions-casos.json').then(r => r.json()); } catch (e) { return aviso('No se pudo cargar. Inténtalo otra vez.'); }
  const c = casos.casos[k]; if (!c) return; if (panel.hidden) foco = D.activeElement;
  $('#ctx').innerHTML = c.h; panel.hidden = false; $('#ctx').scrollTop = 0; $('#ccerrar').focus();
}
const cierraCaso = () => { panel.hidden = true; $('#ctx').textContent = ''; if (foco) foco.focus(); };
$('#ccerrar').onclick = cierraCaso; panel.onclick = e => { if (e.target === panel) cierraCaso(); };
D.addEventListener('click', e => {
  const b = e.target.closest('[data-caso]'); if (b) { abreCaso(b.dataset.caso); return; }
  const a = e.target.closest('#ctx a'); if (!a) return; e.preventDefault(); const h = a.getAttribute('href');
  if (h.startsWith('#caso-')) abreCaso(h.slice(6)); else if (h.startsWith('#sitio=')) { const u = decodeURIComponent(h.slice(7)); if (navigator.clipboard) navigator.clipboard.writeText(u).then(() => aviso('Dirección copiada: ' + u), () => aviso(u)); else aviso(u); } else cierraCaso();
});
let tAviso; function aviso(t) { const a = $('#aviso'); a.textContent = t; a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => { a.hidden = true; }, 3600); }
const muestra = id => { for (const p of ['titulo', 'pausa', 'fin', 'album']) $('#' + p).hidden = p !== id; D.body.dataset.panel = id || ''; const f = id && $('#' + id + ' [data-foco]'); if (f) f.focus({ preventScroll: true }); };
$('#albumli').innerHTML = album();
let volver = 'titulo'; D.querySelectorAll('[data-album]').forEach(b => { b.onclick = () => { volver = D.body.dataset.panel; muestra('album'); }; }); $('#alcerrar').onclick = () => muestra(volver);

/* ── Escena ───────────────────────────────────────────────────────────────── */
let R; try { R = new T.WebGLRenderer({ canvas: $('#lienzo'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { $('#jugar').hidden = true; $('#sin').hidden = false; }
if (R) D.fonts.load('40px Bungee').catch(() => {}).then(partida);

function partida() {
  const pista = crearPista(PROY), escena = new T.Scene(), cam = new T.PerspectiveCamera(62, 1, 0.2, 1900), son = crearSonido();
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.14; R.shadowMap.enabled = !tactil; R.shadowMap.type = T.PCFShadowMap;
  let ratio = Math.min(devicePixelRatio || 1, tactil ? 1.6 : 2); const mundo = crearMundo(escena, pista, { sombra: tactil ? 1024 : 2048 });
  let alto = 800; const mide = () => { const w = innerWidth, h = innerHeight; R.setPixelRatio(ratio); R.setSize(w, h, false); alto = h * ratio; cam.aspect = w / h; }; addEventListener('resize', mide); mide();
  mundo.pintaVallas(colorDe);

  /* Lo que está en la vía */
  const V = new T.Vector3(), pone = (o, s, x, y) => { pista.punto(s, x, y, o.position); o.rotation.set(0, -pista.rumbo(s), 0, 'YXZ'); o.rotation.x = pista.pendiente(s); };
  const cosas = pista.cosas.map(c => { const o = c.tipo === 'ficha' ? crearFicha(PROY[c.proyecto].short[0].toUpperCase(), colorDe(c.proyecto), mundo.HALO) : crearCosa(c.tipo); o.visible = false; escena.add(o); return { ...c, o, s0: c.s, x0: c.x }; });
  const yoM = crearCarrito(); escena.add(yoM.g); const faro = new T.PointLight('#ffdca8', 0, 26, 1.3); faro.position.set(0, 3.2, 0.6); yoM.g.add(faro);
  const rivales = RIVALES.map(r => { const m = crearCarrito({ ...r, tabla: '#a9743c' }), l = letrero(r.n, '#fff'); l.position.y = 2.1; m.g.add(l); escena.add(m.g); const p = D.createElement('i'); p.style.background = r.color; $('#ruta').append(p); return { ...r, m, l, p }; });
  const marca = D.createElement('i'); marca.className = 'yo'; $('#ruta').append(marca);
  const fanM = crearCarrito(), fanMat = new T.MeshBasicMaterial({ color: '#bfe8ff', transparent: true, opacity: 0.28, depthWrite: false }); fanM.g.traverse(o => { if (o.isMesh) { o.material = fanMat; o.castShadow = false; } }); fanM.g.visible = false; escena.add(fanM.g);
  { /* pórtico de meta */
    const g = new T.Group(), A = pista.ancho(pista.meta), c = D.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d'); for (let i = 0; i < 32; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#fff' : '#15121c'; x.fillRect(i * 32, j * 32, 32, 32); } x.fillStyle = '#ff5a36'; x.fillRect(312, 0, 400, 128); x.fillStyle = '#fff'; x.font = '92px Bungee'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('EL RÍO', 512, 70);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const b = new T.Mesh(new T.BoxGeometry(A * 2 + 2, 2.1, 0.3), new T.MeshBasicMaterial({ map: t })); b.position.y = 7; g.add(b); for (const l of [-1, 1]) { const p = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 8, 10), new T.MeshLambertMaterial({ color: '#ff5a36' })); p.position.set(l * (A + 0.8), 4, 0); g.add(p); } pone(g, pista.meta, 0, 0); escena.add(g);
  }

  /* Chispas y polvo */
  const NP = 360, part = { p: new Float32Array(NP * 3), c: new Float32Array(NP * 3), a: new Float32Array(NP), v: [], i: 0 }; for (let i = 0; i < NP; i++) part.v.push({ x: 0, y: 0, z: 0, t: 0, d: 1, g: 0 });
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(part.p, 3)); pg.setAttribute('color', new T.BufferAttribute(part.c, 3)); pg.setAttribute('tam', new T.BufferAttribute(part.a, 1));
  const pm = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { alto: { value: 800 }, mapa: { value: mundo.HALO } }, vertexShader: 'attribute float tam;attribute vec3 color;varying vec3 c;uniform float alto;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(tam*alto/(-m.z),0.,90.);gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform sampler2D mapa;varying vec3 c;void main(){float a=texture2D(mapa,gl_PointCoord).a;gl_FragColor=vec4(c+a*a*.35,a*.95);}' });
  const pts = new T.Points(pg, pm); pts.frustumCulled = false; escena.add(pts); const Cc = new T.Color();
  const chispa = (o, dx, dy, dz, color, n, f, tam, d, g = 9) => { for (let k = 0; k < n; k++) { const i = part.i = (part.i + 1) % NP, q = part.v[i]; V.set(dx, dy, dz).applyMatrix4(o.matrixWorld); part.p.set([V.x, V.y, V.z], i * 3); Cc.set(color); part.c.set([Cc.r, Cc.g, Cc.b], i * 3); part.a[i] = tam; Object.assign(q, { x: (Math.random() - 0.5) * f, y: Math.random() * f * 0.7, z: (Math.random() - 0.5) * f, t: d, d, g, s: tam }); } };
  const mueveChispas = dt => { for (let i = 0; i < NP; i++) { const q = part.v[i]; if (q.t <= 0) { part.a[i] = 0; continue; } q.t -= dt; q.y -= q.g * dt; part.p[i * 3] += q.x * dt; part.p[i * 3 + 1] += q.y * dt; part.p[i * 3 + 2] += q.z * dt; part.a[i] = q.s * Math.max(0, q.t / q.d); } for (const k of ['position', 'color', 'tam']) pg.attributes[k].needsUpdate = true; };

  /* ── Mandos ── */
  const tecla = {}, dedo = { t: 0, id: null, x: 0, d: false }, IZQ = ['ArrowLeft', 'KeyA'], DER = ['ArrowRight', 'KeyD'], DRR = ['Space', 'ShiftLeft', 'ShiftRight', 'ArrowDown', 'KeyS'];
  const hay = L => L.some(k => tecla[k]); let timon = 0;
  addEventListener('keydown', e => {
    if (!panel.hidden) { if (e.key === 'Escape') cierraCaso(); return; } if (e.metaKey || e.ctrlKey) return;
    if (/^(Arrow|Space)/.test(e.code) && (est === 'corre' || est === 'cuenta')) e.preventDefault();
    if (!e.repeat && DRR.includes(e.code)) empuja(); tecla[e.code] = true;
    if (e.repeat) return; if (e.code === 'Escape' || e.code === 'KeyP') { if (D.body.dataset.panel === 'album') muestra(volver); else pausa(); } if (e.code === 'KeyR' && /corre|fin|pausa/.test(est)) empieza(); if (e.code === 'KeyM') cambiaMudo();
  });
  addEventListener('keyup', e => { tecla[e.code] = false; }); addEventListener('blur', () => { for (const k in tecla) tecla[k] = false; });
  const L = $('#lienzo');
  L.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || dedo.id != null) return; dedo.id = e.pointerId; dedo.x = e.clientX; dedo.t = 0; $('#ayudat').hidden = true; });
  addEventListener('pointermove', e => { if (e.pointerId === dedo.id) { const d = e.clientX - dedo.x; dedo.t = tope(d / 46, -1, 1); if (Math.abs(d) > 60) dedo.x = e.clientX - Math.sign(d) * 60; } });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (e.pointerId === dedo.id) { dedo.id = null; dedo.t = 0; } });
  const bd = $('#derrapa'); bd.addEventListener('pointerdown', e => { e.preventDefault(); dedo.d = true; empuja(); }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) bd.addEventListener(k, () => { dedo.d = false; }); bd.addEventListener('contextmenu', e => e.preventDefault());
  const mandos = dt => { let m = (hay(DER) ? 1 : 0) - (hay(IZQ) ? 1 : 0) + dedo.t, d = hay(DRR) || dedo.d; const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (g) { if (Math.abs(g.axes[0]) > 0.15) m += g.axes[0]; d ||= g.buttons.some((b, i) => i < 8 && b.pressed); } timon += (tope(m, -1, 1) - timon) * Math.min(1, 11 * dt); return { timon, derrapa: d }; };

  /* ── Partida ── */
  let est = 'titulo', antes = '', yo, t = 0, reloj = 0, cuenta = 0, cogidos, tintos, puntos, racha, sacude = 0, invul = 0, lugar = 6, graba, impulso, orden, choques, piloto = null, tFin = 0, camX = 0, camY = 0, fov = 62, congela = 0, record = lee('record'), fantasma = lee('fantasma'), avisoDerrape = 0;
  const HUD = { lugar: $('#lugar'), t: $('#tiempo'), n: $('#nproy'), v: $('#vel'), msg: $('#msg'), carga: $('#carga') };
  $('#de').textContent = '/' + (RIVALES.length + 1); $('#tproy').textContent = '/' + PROY.length;
  const pintaRecord = () => { $('#record').textContent = record ? `Tu mejor bajada: ${hora(record)}` : ''; }; pintaRecord();

  function limpia() {
    yo = crearCarro(5, -1.1); t = 0; cogidos = new Set(); tintos = 0; puntos = 0; racha = 0; graba = []; choques = 0; invul = 0; lugar = 6; orden = []; piloto = null; timon = 0;
    rivales.forEach((r, i) => { r.c = crearCarro(5 + (i + 1) * 3.4, i % 2 ? -1.6 : 1.9); r.ob = r.c.x; r.fin = 0; }); cosas.forEach(c => { c.s = c.s0; c.x = c.x0; c.ido = false; c.vuela = 0; c.pelo = false; c.gx = 0; }); HUD.n.textContent = 0; $('#ficha').classList.remove('ve');
  }
  function empieza() { son.arranca(); limpia(); est = 'cuenta'; cuenta = 3.6; impulso = 0; muestra(null); D.body.dataset.juego = 'si'; D.activeElement && D.activeElement.blur(); $('#ayudat').hidden = !tactil; }
  function empuja() { if (est === 'cuenta') impulso = cuenta; }
  function pausa() { if (est === 'corre' || est === 'cuenta') { antes = est; est = 'pausa'; son.pausa(true); muestra('pausa'); } else if (est === 'pausa') { est = antes; son.pausa(false); muestra(null); } }
  function sale() { son.pausa(false); est = 'titulo'; limpia(); D.body.dataset.juego = ''; muestra('titulo'); }
  const cambiaMudo = () => { son.mudo(!son.mudo()); pintaMudo(); }, pintaMudo = () => { const m = son.mudo(); $('#mudo').textContent = m ? 'Sonido: no' : 'Sonido: sí'; $('#mudo').setAttribute('aria-pressed', !m); };
  pintaMudo(); $('#mudo').onclick = cambiaMudo; $('#jugar').onclick = empieza; $('#seguir').onclick = pausa; $('#otra').onclick = empieza; $('#reinicia').onclick = empieza; $('#pausar').onclick = pausa; D.querySelectorAll('[data-sale]').forEach(b => { b.onclick = sale; });
  D.addEventListener('visibilitychange', () => { if (D.hidden && est !== 'pausa') pausa(); });
  let tMsg; const dice = (x, c = '') => { HUD.msg.textContent = x; HUD.msg.className = c; void HUD.msg.offsetWidth; HUD.msg.classList.add('ve'); clearTimeout(tMsg); tMsg = setTimeout(() => HUD.msg.classList.remove('ve'), 1100); };

  function coge(c) {
    c.ido = true; cogidos.add(c.proyecto); puntos += 500; const p = PROY[c.proyecto]; son.toca('ficha'); HUD.n.textContent = cogidos.size; chispa(c.o, 0, 0, 0, colorDe(c.proyecto), 34, 11, 0.5, 0.8, 5);
    const f = $('#ficha'); f.style.setProperty('--c', colorDe(c.proyecto)); f.querySelector('img').src = p.img; f.querySelector('b').textContent = p.short; f.querySelector('span').textContent = p.title; f.classList.remove('ve'); void f.offsetWidth; f.classList.add('ve');
  }
  function choca(c, tipo) {
    choques++; racha = 0; invul = 1.6; yo.golpe = 0.75; yo.giro = 1; yo.v *= tipo === 'hueco' || tipo === 'cono' ? 0.55 : 0.3; yo.derrape = 0; yo.carga = 0; yo.nivel = 0; yo.turbo = 0; sacude = 1; congela = calma ? 0 : 0.06; son.toca('choque');
    if (c.mx < 1) { c.vuela = 0.001; c.gx = Math.sign(c.x - yo.x || 1); } else { const l = Math.sign(yo.x - c.x || 1), A = pista.ancho(yo.s) - 0.55, f = c.mx + 0.75; yo.x = Math.abs(c.x + l * f) < A ? c.x + l * f : c.x - l * f; } chispa(yoM.g, 0, 0.4, -1, '#ffd9a0', 26, 10, 0.4, 0.7);
    dice({ vaca: '¡La vaca!', bus: '¡El bus!', hueco: '¡Un hueco!', taxi: '¡El taxi!', moto: '¡La moto!', piedra: '¡Piedra!' }[tipo] || '¡Ay!', 'mal');
  }

  function piensa(r, dt) { /* los rivales miran 34 m adelante y escogen el carril más limpio */
    r.pi = (r.pi || 0) - dt; const c = r.c, A = pista.ancho(c.s) - 1.1;
    if (r.pi <= 0) { r.pi = 0.22 + Math.random() * 0.2; let mejor = 1e9; for (const k of [-1, -0.5, 0, 0.5, 1]) { const x = k * A; let q = Math.abs(x - c.x) * 0.5 + Math.random() * 0.8; for (const o of cosas) { const d = o.s - c.s; if (d < -3 || o.ido) continue; if (d > 34) break; if (CHOCA.has(o.tipo) && Math.abs(o.x - x) < o.mx + 0.9) q += 30 - d * 0.5; else if (o.tipo === 'rampa' && Math.abs(o.x - x) < 1.2) q -= 1.5; } if (q < mejor) { mejor = q; r.ob = x; } } }
    const dif = c.s - yo.s, libre = 1 - suave(pista.meta * 0.86, pista.meta, yo.s) * 0.6, ex = r.base + tope(-dif * 0.075, -6, 5) * libre;
    const m = { timon: tope((r.ob - c.x) * 0.55 + pista.curva(c.s) * c.v * c.v * 0.052 - c.vx * 0.03, -1, 1), derrapa: false }; rueda(c, m, dt, pista, ex);
    if (!c.aire) for (const o of cosas) { const d = o.s - c.s; if (d < -6) continue; if (d > 6) break; if (o.tipo === 'rampa' && toca(c, o, -0.6) && d < 0) salta(c); else if (CHOCA.has(o.tipo) && !o.ido && toca(c, o, -0.35) && !(c.golpe > 0)) { c.golpe = 0.8; c.v *= 0.6; c.giro = 1; } }
    const dx = c.x - yo.x, ds = c.s - yo.s; if (est === 'corre' && Math.abs(dx) < 1.15 && Math.abs(ds) < 2.3 && Math.abs(c.y - yo.y) < 1) { const s = Math.sign(dx || 1); c.vx += s * 26 * dt + s * 1.5; yo.vx -= s * 26 * dt + s * 1.5; if (ds < 0) yo.v += 2 * dt; if (!r.tk) { r.tk = 0.5; sacude = Math.max(sacude, 0.35); son.toca('cae'); chispa(yoM.g, s * 0.6, 0.3, 0, '#ffe28a', 8, 6, 0.25, 0.4); } } r.tk = Math.max(0, (r.tk || 0) - dt) || 0;
  }

  function paso(dt) {
    const mov = c => { if (c.v) { const d = c.s - yo.s; if (d < 80 && d > -60) c.s += c.v * dt; } };
    if (est === 'cuenta') {
      const a = Math.ceil(cuenta); cuenta -= dt; const b = Math.ceil(cuenta); if (b !== a && b > 0 && b < 4) { dice(String(b), 'num'); son.toca('cuenta', b); }
      if (cuenta <= 0) { est = 'corre'; dice('¡YA!', 'num'); son.toca('cuenta', 0); yo.v = 13; rivales.forEach(r => { r.c.v = 13 + Math.random() * 2; }); if (impulso && impulso < 0.6) { yo.turbo = 1.6; yo.v = 19; setTimeout(() => dice('¡Qué empujón!', 'bien'), 500); son.toca('turbo', 2); } }
      return;
    }
    cosas.forEach(mov); cosas.sort((a, b) => a.s - b.s); /* los que ruedan adelantan a otras cosas, y las búsquedas cortan por distancia */
    const m = est === 'fin' ? { timon: tope(-yo.x * 0.4, -1, 1), derrapa: false } : piloto ? piloto(yo, cosas, pista) : mandos(dt);
    if (est === 'corre') t += dt; const s0 = yo.s;
    for (const [q, n] of rueda(yo, m, dt, pista, est === 'fin' ? -60 : 0)) {
      if (q === 'nivel') { son.toca('nivel', n); if (n > 1) sacude = Math.max(sacude, 0.12); } else if (q === 'turbo') { son.toca('turbo', n); puntos += n * 60; dice(['¡Turbo!', '¡Superturbo!', '¡MEGATURBO!'][n - 1], 'bien'); }
      else if (q === 'cae') { son.toca('cae'); sacude = Math.max(sacude, Math.min(0.5, n * 0.05)); chispa(yoM.g, 0, 0.1, 0, '#cbb99a', 16, 7, 0.55, 0.5, 3); } else if (q === 'truco') { son.toca('truco'); puntos += 300; dice('¡Trompo! +300', 'bien'); } else if (q === 'mal') { sacude = 0.6; dice('Caíste mal', 'mal'); }
    }
    if (est === 'fin') { yo.v = Math.max(yo.v, 0); if (yo.s > pista.largo + 30) yo.v = 0; } invul = Math.max(0, invul - dt); yo.giro = Math.max(0, yo.giro - dt * 1.5);
    for (const c of cosas) {
      const d = c.s - yo.s; if (d < -12) continue; if (d > 14) break; if (c.ido) continue;
      if (c.tipo === 'rampa') { if (!yo.aire && s0 < c.s + 1.4 && yo.s >= c.s + 1.4 && Math.abs(c.x - yo.x) < c.mx + 0.35) { salta(yo); son.toca('salto'); dice(tactil ? 'Toca DERRAPA para el trompo' : 'Espacio en el aire: trompo'); } continue; }
      if (c.tipo === 'ficha') { if (Math.abs(d) < 2 && Math.abs(c.x - yo.x) < c.mx + 1.05 && Math.abs(c.y - 0.7 - yo.y) < 2.1) coge(c); else if (d < -4 && !c.pasada) c.pasada = true; continue; }
      if (c.tipo === 'tinto') { if (toca(yo, c) && yo.y < 1.8) { c.ido = true; tintos++; puntos += 50; yo.turbo = Math.max(yo.turbo, 0.32); yo.v += 0.6; son.toca('tinto'); chispa(c.o, 0, 0, 0, '#ffb070', 8, 5, 0.3, 0.45); } continue; }
      if (c.tipo === 'gallina') { if (!c.vuela && Math.abs(d) < 9 && Math.abs(c.x - yo.x) < 3) { c.vuela = 0.001; c.gx = Math.sign(c.x - yo.x || 1); son.toca('gallina'); } continue; }
      if (CHOCA.has(c.tipo) && est === 'corre') {
        if (!invul && toca(yo, c, -0.12) && yo.y < c.alto - 0.35) choca(c, c.tipo);
        else if (!c.pelo && !invul && d < -c.ms && c.alto > 0.5) { c.pelo = true; const g = Math.abs(c.x - yo.x) - c.mx - 0.4; if (g < 0.75 && yo.y < 1) { racha++; const p = 100 * racha; puntos += p; yo.turbo = Math.max(yo.turbo, 0.35); son.toca('pelo'); dice(racha > 1 ? `¡Por un pelo! x${racha}` : '¡Por un pelo!', 'pelo'); if (/bus|taxi/.test(c.tipo)) son.toca('pita'); } }
      }
    }
    rivales.forEach(r => { if (r.c.s < pista.largo + 60) piensa(r, dt); if (!r.fin && r.c.s >= pista.meta) { r.fin = t || 1; if (est === 'corre') orden.push(r.n); } });
    if (est === 'corre') { const n = 1 + rivales.filter(r => r.c.s > yo.s).length; if (n !== lugar) { if (n < lugar && t > 3) { const p = rivales.filter(r => r.c.s < yo.s).sort((a, b) => b.c.s - a.c.s)[0]; if (p) dice(`Pasaste a ${p.n}`, 'bien'); } lugar = n; } if (graba.length / 2 <= t * 4) graba.push(+yo.s.toFixed(1), +yo.x.toFixed(2)); if (yo.s >= pista.meta) termina(); }
  }

  function termina() {
    lugar = 1 + rivales.filter(r => r.fin).length; est = 'fin'; tFin = 0; son.toca('meta'); const nuevo = !record || t < record; if (nuevo && !piloto) { guarda('record', record = +t.toFixed(2)); guarda('fantasma', fantasma = graba); pintaRecord(); }
    $('#fluga').textContent = `${lugar}.º`; $('#ffrase').textContent = lugar === 1 ? 'Les ganaste a todos. Hasta al Bug.' : lugar === 2 ? 'Casi. El primero todavía se está riendo.' : lugar < 5 ? 'Buena bajada. Derrapa en las curvas para sacar turbo.' : 'Llegaste, que no es poco. Derrapa y suelta para sacar turbo.';
    $('#ftiempo').textContent = hora(t) + (nuevo ? ' · récord' : ''); $('#fpuntos').textContent = puntos.toLocaleString('es-CO'); $('#ftintos').textContent = tintos; $('#fchoques').textContent = choques; $('#fproy').textContent = `${cogidos.size} de ${PROY.length}`; $('#finli').innerHTML = album(cogidos);
    setTimeout(() => { if (est === 'fin') { muestra('fin'); D.body.dataset.juego = ''; } }, piloto ? 0 : 2300);
  }

  /* ── Dibujo ── */
  const vista = (M, c, m, dt, i = 0) => {
    pone(M.g, c.s, c.x, c.y); const des = c.derrape * 0.42 + c.vx * 0.022; M.cuerpo.rotation.set(c.aire ? 0.12 : Math.sin(t * 47 + i) * 0.006 * Math.min(1, c.v / 20), -des - (c.giro ? suave(0, 1, c.giro) * Math.PI * 4 : 0) - (c.truco ? c.truco * Math.PI * 2 : 0), c.vx * -0.012);
    M.cuerpo.position.y = c.aire ? 0 : Math.abs(Math.sin(c.s * 1.7 + i)) * 0.018; M.eje.rotation.y = -tope(c.vx * 0.06, -0.5, 0.5); M.piloto.rotation.z = mezcla(M.piloto.rotation.z, tope(-c.vx * 0.055 - c.derrape * 0.2, -0.5, 0.5), Math.min(1, 9 * dt)); M.cab.rotation.y = -c.vx * 0.03; for (const r of M.ruedas) r.rotation.x -= c.v * dt * 4;
  };
  function dibuja(dt) {
    vista(yoM, yo, 0, dt); yoM.g.updateMatrixWorld(); rivales.forEach((r, i) => { vista(r.m, r.c, 0, dt, i * 9 + 3); r.l.visible = est !== 'titulo' && r.c.s > yo.s - 2 && r.c.s < yo.s + 90; r.m.g.visible = Math.abs(r.c.s - yo.s) < 330; r.c.giro = Math.max(0, r.c.giro - dt); r.l.scale.set(3.6, 0.56, 1).multiplyScalar(tope((r.c.s - yo.s) / 26, 0.55, 1.6)); });
    fanM.g.visible = false; if (fantasma && est === 'corre') { const k = t * 4, i = (k | 0) * 2; if (i + 3 < fantasma.length) { const f = k % 1, s = mezcla(fantasma[i], fantasma[i + 2], f); fanM.g.visible = Math.abs(s - yo.s) > 3; pone(fanM.g, s, mezcla(fantasma[i + 1], fantasma[i + 3], f), 0); } }
    for (const c of cosas) {
      const d = c.s - yo.s, v = d > -14 && d < 300 && !(c.ido && !c.vuela); c.o.visible = v; if (!v) continue; if (c.tipo === 'ficha') { c.o.scale.setScalar(tope(1 + d / 90, 1.2, 2.2)); c.o.rayo.material.opacity = 0.32 * suave(8, 60, d); }
      if (c.vuela) { c.vuela += dt; const k = c.vuela, g = c.tipo === 'gallina'; if (k > 1.4) { c.ido = true; c.vuela = 0; continue; } if (!g) c.ido = true; pone(c.o, c.s + k * (g ? 8 : 16), c.x + c.gx * k * (g ? 9 : 8), c.y + k * (g ? 7 - k * 2 : 9 - k * 9)); c.o.rotation.z = g ? Math.sin(k * 40) * 0.5 : k * 9; continue; }
      pone(c.o, c.s, c.x, c.tipo === 'ficha' ? c.y + Math.sin(reloj * 2.6 + c.id) * 0.14 : c.tipo === 'tinto' ? c.y + Math.sin(reloj * 4 + c.s) * 0.1 : 0);
      if (c.tipo === 'ficha') c.o.disco.rotation.y = Math.sin(reloj * 1.8 + c.id) * 0.65; else if (c.tipo === 'tinto') c.o.rotation.y += reloj * 2.4; else if (c.tipo === 'vaca') c.o.rotation.y += 1.3; else if (c.tipo === 'gallina') c.o.position.y += Math.abs(Math.sin(reloj * 6 + c.id)) * 0.08;
    }
    const m = yoM.g; if (est !== 'titulo') {
      if (yo.derrape && !yo.aire) { const n = yo.nivel, col = ['#d9d2c4', '#4cc3ff', '#ff9a1f', '#ff4fd8'][n]; for (const l of [-0.6, 0.6]) chispa(m, l, 0.08, 0.85, col, n ? 2 : 1, n ? 5 + n * 1.5 : 2, n ? 0.2 + n * 0.05 : 0.45, n ? 0.38 : 0.5, n ? 9 : -1); }
      if (yo.turbo > 0 && est !== 'fin') for (const l of [-0.35, 0.35]) chispa(m, l, 0.25, 1.1, Math.random() < 0.5 ? '#ffb02e' : '#ff5a1f', 1, 2.4, 0.5, 0.3, -2); if (yo.roce > 0.5) chispa(m, Math.sign(yo.x) * 0.65, 0.2, 0, '#ffe28a', 2, 7, 0.2, 0.35);
    }
    mueveChispas(dt);

    /* Cámara */
    const vert = cam.aspect < 1 ? 1 + (1 - cam.aspect) * 0.55 : 1; let objF = (60 + (calma ? 0 : tope(yo.v - 18, 0, 26) * 0.62 + (yo.turbo > 0 ? 6 : 0))) * vert;
    if (est === 'titulo') { const a = Math.sin(reloj * 0.13) * 0.5 + 0.75; pista.punto(yo.s, 0, 0, V); const g = pista.rumbo(yo.s); cam.position.set(V.x + Math.sin(a) * 6.6, V.y + 2.5 + Math.sin(reloj * 0.3) * 0.3, V.z + Math.cos(a) * 6.6); pista.punto(yo.s, yo.x, cam.aspect > 1 ? 0.9 : 1.9, V); cam.lookAt(V); if (cam.aspect > 1) cam.rotateY(0.3); objF = 50 * vert; }
    else {
      const fin = est === 'fin' ? suave(0, 3, tFin) : 0, atras = mezcla(6.7 + tope(yo.v - 20, 0, 20) * 0.045, 9, fin), h = mezcla(2.95, 3.6, fin); camX = mezcla(camX, yo.x * 0.8, Math.min(1, 7 * dt)); camY = mezcla(camY, yo.y * 0.55, Math.min(1, 6 * dt));
      const a = fin * 2.4; pista.punto(yo.s - atras * Math.cos(a), camX + Math.sin(a) * atras * 0.6, h + camY, cam.position); pista.punto(yo.s + mezcla(9, 0, fin), yo.x * 0.7 + yo.vx * 0.1, 1.05 + camY * 0.8, V); const k = calma ? 0 : sacude * 0.28 + (yo.turbo > 0 ? 0.03 : 0); cam.position.x += (Math.random() - 0.5) * k; cam.position.y += (Math.random() - 0.5) * k; cam.lookAt(V); if (!calma) cam.rotateZ(-yo.vx * 0.0055 - yo.derrape * 0.035);
    }
    sacude = Math.max(0, sacude - dt * 2.4); fov = mezcla(fov, Math.min(objF, 98), Math.min(1, 5 * dt)); cam.fov = fov; cam.updateProjectionMatrix(); pm.uniforms.alto.value = alto; mundo.mueve(yo.s, cam, reloj, alto); faro.intensity = suave(0.5, 0.8, yo.s / pista.meta) * 34;

    /* Tablero */
    if (est !== 'titulo') {
      HUD.lugar.textContent = lugar; HUD.t.textContent = hora(t); HUD.v.textContent = Math.round(yo.v * 2.5); HUD.carga.style.setProperty('--k', yo.derrape ? tope(yo.carga / NIVELES[2], 0, 1) : 0); HUD.carga.dataset.n = yo.nivel; marca.style.left = tope(yo.s / pista.meta, 0, 1) * 100 + '%'; rivales.forEach(r => { r.p.style.left = tope(r.c.s / pista.meta, 0, 1) * 100 + '%'; }); $('#raya').style.opacity = calma ? 0 : yo.turbo > 0 ? 0.75 : tope((yo.v - 30) / 22, 0, 0.35);
    }
    son.rueda(yo.v, yo, est === 'corre' || est === 'fin'); R.render(escena, cam);
  }

  /* ── Bucle, con calidad que se ajusta al equipo ── */
  let ant = 0, lento = 0, cuadros = 0;
  const avanza = dt => { const n = Math.ceil(dt * 60 - 1e-6) || 1; for (let i = 0; i < n; i++) if (est !== 'pausa' && est !== 'titulo') paso(dt / n); };
  function cuadro(ms) {
    requestAnimationFrame(cuadro); const real = (ms - ant) / 1000 || 0; ant = ms; const dt = Math.min(real, 0.05); if (est === 'pausa') return; reloj += dt; if (est === 'fin') tFin += dt; if (congela > 0) congela -= dt; else avanza(dt); dibuja(dt);
    if (real < 0.2) { cuadros++; lento += real; } if (cuadros >= 70) { if (lento / cuadros > 0.0235) { if (ratio > 1) { ratio = Math.max(1, ratio * 0.75); mide(); } else if (R.shadowMap.enabled) { R.shadowMap.enabled = false; escena.traverse(o => { if (o.material) [].concat(o.material).forEach(q => { q.needsUpdate = true; }); }); } else if (ratio > 0.7) { ratio = 0.7; mide(); } } cuadros = lento = 0; }
  }
  limpia(); muestra('titulo'); dibuja(0.016); D.body.classList.add('listo'); requestAnimationFrame(cuadro);

  /** Para las pruebas: jugar sin manos y sin esperar. */
  window.RODILLOS = { cosas, get estado() { return { est, s: yo.s, x: yo.x, v: yo.v, t, lugar, cogidos: cogidos.size, choques, puntos, meta: pista.meta }; }, empieza, pista, ir(s) { yo.s = s; rivales.forEach((r, i) => { r.c.s = s + 9 + i * 6; }); }, solo(seg, p) { piloto = p || piloto; for (let i = 0; i < seg * 60; i++) { if (est === 'fin') break; paso(1 / 60); } dibuja(1 / 60); }, info: () => R.info.render };
}
