/** EL TALLER, primer cuarto (prototipo): cambiar de técnica cambia las reglas del mundo. */
import * as T from '../../vendor/three/three.module.min.js';
import { crearPartida, avanza, cambia, existe, piloto, COSAS, CAJAS, MOLDE, LAPIZ, PIXEL, PLANO, R as RA } from './cuarto.js';
import { Dibujo } from './dibujo.js';
import { crearTaller, crearPersona, crearPieza, crearCartucho, crearMolde } from './figuras.js';
import { crearSonido } from './sonido.js';

const D = document, $ = q => D.querySelector(q), tactil = matchMedia('(pointer:coarse)').matches, calma = matchMedia('(prefers-reduced-motion:reduce)').matches, mix = (a, b, t) => a + (b - a) * t, tope = (v, a, b) => Math.max(a, Math.min(b, v)), curva = t => t * t * (3 - 2 * t);
const escena = new T.Scene(), dib = new Dibujo($('#lienzo'), tactil), son = crearSonido(), taller = crearTaller(escena), yo = crearPersona(), molde = crearMolde(escena); escena.add(yo.g);
const objetos = COSAS.map(o => { const m = o.tipo === 'pieza' ? crearPieza() : crearCartucho(o.da); m.position.set(o.x, o.y + 1.3, o.z); escena.add(m); return m; });
const sombra = new T.Mesh(new T.CircleGeometry(0.42, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#4a4038' })); escena.add(sombra);

let j = crearPartida(), est = 'titulo', reloj = 0, plano2 = 0, congela = 0, foco = new T.Vector3(j.p.x, 0, j.p.z), giro = Math.PI / 2, est2 = 1, estV = 0, paso = 0, tFin = -1, bot = null, quieto = 0, maxX = -9, dichas = new Set(), pulsa = false;
const NOMBRE = { lapiz: 'Lápiz', pixel: 'Píxel', plano: 'Plano' };

/* ── Mandos ── */
const tecla = {}, dedo = { id: null, x: 0, y: 0, dx: 0, dy: 0, s: null };
const quiere = m => { if (est !== 'juega' || congela > 0) return; const antes = j.modo; if (m === antes) return; if (!j.sabe.has(m)) return; if (cambia(j, m)) tecnica(antes); else { son.toca('no'); dice('Aquí no cabes en ' + NOMBRE[m] + '. Muévete un poco.', 2.2); $('#yo-no').classList.remove('ve'); } };
const gira = d => { const L = [LAPIZ, PIXEL, PLANO].filter(m => j.sabe.has(m)); quiere(L[(L.indexOf(j.modo) + d + L.length) % L.length]); };
addEventListener('keydown', e => {
  if (!$('#caso').hidden) { if (e.key === 'Escape') cierra(); return; } if (e.metaKey || e.ctrlKey || e.altKey) return; if (/^(Arrow|Space)/.test(e.code) && est === 'juega') e.preventDefault(); if (e.repeat) return; tecla[e.code] = true;
  if (['Space', 'KeyX', 'KeyJ'].includes(e.code)) pulsa = true; const n = { Digit1: LAPIZ, Digit2: PIXEL, Digit3: PLANO, Numpad1: LAPIZ, Numpad2: PIXEL, Numpad3: PLANO }[e.code]; if (n) quiere(n); if (e.code === 'KeyE' || e.code === 'Tab') { if (est === 'juega') e.preventDefault(); gira(1); } if (e.code === 'KeyQ') gira(-1); if (e.code === 'KeyM') mudo(); if (e.code === 'KeyR' && est === 'juega') { j.p = { ...j.seguro }; j.v = { x: 0, y: 0, z: 0 }; vuelve(); } if (e.code === 'Escape' && est === 'juega') pausa(true); else if (e.code === 'Escape' && est === 'pausa') pausa(false);
});
addEventListener('keyup', e => { tecla[e.code] = false; }); addEventListener('blur', () => { for (const k in tecla) tecla[k] = false; });
$('#lienzo').addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; if (e.clientX < innerWidth * 0.5 && dedo.id == null) { Object.assign(dedo, { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }); } });
addEventListener('pointermove', e => { if (e.pointerId === dedo.id) { dedo.dx = tope((e.clientX - dedo.x) / 44, -1, 1); dedo.dy = tope((e.clientY - dedo.y) / 44, -1, 1); } });
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (e.pointerId === dedo.id) { dedo.id = null; dedo.dx = dedo.dy = 0; } if (e.pointerId === dedo.s) dedo.s = null; });
$('#salta').addEventListener('pointerdown', e => { e.preventDefault(); dedo.s = e.pointerId; pulsa = true; });
let pad = {}; const mandos = () => {
  const h = (...k) => (k.some(q => tecla[q]) ? 1 : 0); let x = h('ArrowRight', 'KeyD') - h('ArrowLeft', 'KeyA') + dedo.dx, z = h('ArrowDown', 'KeyS') - h('ArrowUp', 'KeyW') + dedo.dy, s = h('Space', 'KeyX', 'KeyJ') || dedo.s != null;
  const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (g) { if (Math.abs(g.axes[0]) > 0.2) x += g.axes[0]; if (Math.abs(g.axes[1]) > 0.2) z += g.axes[1]; const b = i => g.buttons[i] && g.buttons[i].pressed, u = i => b(i) && !pad[i]; if (u(0)) pulsa = true; s = s || b(0); if (u(5) || u(3)) gira(1); if (u(4)) gira(-1); if (b(15)) x = 1; if (b(14)) x = -1; if (b(12)) z = -1; if (b(13)) z = 1; pad = {}; g.buttons.forEach((q, i) => { pad[i] = q.pressed; }); }
  return { x: tope(x, -1, 1), z: tope(z, -1, 1), salta: !!s, pulsa };
};

/* ── Textos ── */
let hasta = 0; const dice = (t, s = 6) => { const a = $('#dice'); a.innerHTML = t; a.classList.add('ve'); hasta = reloj + s; };
/** Pistas: solo aparecen si alguien lleva rato sin avanzar en ese tramo. */
const PISTAS = [
  [9, 25, 9, () => 'Las repisas están lejos una de otra… a menos que el mundo sea plano. Prueba <b>Píxel</b> antes de saltar.'],
  [25, 34, 8, () => (j.modo === PIXEL ? 'En Píxel el libro azul lo tapa todo. En <b>Lápiz</b> tiene un lado por donde pasar.' : 'Rodea el libro azul por delante. Después, <b>Píxel</b> acerca la mesa de allá.')],
  [35, 44, 8, () => 'La pared es de cartón. En el <b>Plano</b> el cartón es solo una línea.'],
  [50, 71, 9, () => 'El cartón existe en Lápiz y lo naranja existe en el Plano. <b>Salta y cambia en el aire.</b>'],
  [71, 81, 10, () => 'Súbete a los libros del fondo y mira el mundo en <b>Píxel</b>.'],
  [81, 91, 10, () => 'Ponte en Lápiz, salta y cambia a <b>Plano</b> en el aire.'],
  [91, 99.5, 10, () => (j.piezas < 3 ? 'La última pieza está dentro de la caja. ¿De qué es la caja?' : 'Sal de la caja y busca el molde en <b>Píxel</b>.')],
];

/* ── Partida ── */
function botones() { for (const b of D.querySelectorAll('[data-t]')) { const s = j.sabe.has(b.dataset.t); b.disabled = !s; b.setAttribute('aria-pressed', b.dataset.t === j.modo); } $('#piezas').textContent = j.piezas; $('#tecnicas').classList.toggle('una', j.sabe.size < 2); D.body.dataset.t = j.modo; }
const enPantalla = () => { const v = new T.Vector3(yo.g.position.x, yo.g.position.y + 0.8, yo.g.position.z).project(dib.cam); return [v.x * 0.5 + 0.5, v.y * 0.5 + 0.5]; };
function tecnica(antes) { dib.mancha(...enPantalla()); dib.estilo = j.modo; taller.modo(j.modo); son.tecnica(j.modo); son.toca(j.modo); botones(); if (j.modo === PIXEL || antes === PIXEL) congela = calma ? 0.05 : 0.5; est2 = 0.8; }
function vuelve() { const a = j.modo; j.modo = LAPIZ; dib.mancha(...enPantalla()); dib.estilo = LAPIZ; taller.modo(LAPIZ); son.tecnica(LAPIZ); son.toca('vuelve'); if (a === PIXEL) plano2 = 0; botones(); }
function empieza() { son.arranca(); j = crearPartida(); est = 'juega'; tFin = -1; maxX = -9; quieto = 0; dichas = new Set(); objetos.forEach(o => { o.visible = true; }); molde.faltan.forEach(f => { f.m.visible = false; f.l.visible = true; }); for (let i = 0; i < 5; i++) molde.dobla(i, 0); dib.estilo = LAPIZ; taller.modo(LAPIZ); plano2 = 0; panel(null); botones(); dib.colorea(0, 0, 12); dice(tactil ? 'Arrastra a la izquierda para moverte. Salta con el botón.' : 'Muévete con las flechas y salta con espacio.', 7); }
function pausa(x) { est = x ? 'pausa' : 'juega'; son.pausa(x); panel(x ? 'pausa' : null); }
const panel = id => { for (const p of ['titulo', 'pausa', 'fin']) $('#' + p).hidden = p !== id; D.body.dataset.est = est; const f = id && $('#' + id + ' [data-foco]'); if (f) f.focus({ preventScroll: true }); else if (D.activeElement) D.activeElement.blur(); };
const mudo = () => { son.mudo(!son.mudo()); pintaMudo(); }, pintaMudo = () => { $('#mudo').textContent = son.mudo() ? 'Sonido: no' : 'Sonido: sí'; }; pintaMudo();
$('#jugar').onclick = empieza; $('#otra').onclick = empieza; $('#seguir').onclick = () => pausa(false); $('#reinicia').onclick = () => { son.pausa(false); empieza(); }; $('#mudo').onclick = mudo; $('#pausar').onclick = () => est === 'juega' && pausa(true);
D.querySelectorAll('[data-t]').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); quiere(b.dataset.t); }); b.addEventListener('click', e => { if (e.detail === 0) quiere(b.dataset.t); }); }); D.addEventListener('visibilitychange', () => { if (D.hidden && est === 'juega') pausa(true); });

function pasa(L) {
  for (const [q, a, b] of L) {
    if (q === 'salta') { est2 = 1.28; son.toca('salta'); } else if (q === 'cae') { est2 = 1 - Math.min(0.42, a * 0.022); son.toca('cae', a); } else if (q === 'techo') son.toca('techo'); else if (q === 'vuelve') vuelve();
    else if (q === 'pieza') { objetos[a].visible = false; son.toca('pieza'); dib.colorea(j.p.x, COSAS[a].z, 34); botones(); dice(j.piezas === 3 ? 'Tienes las tres piezas. Falta llevarlas al molde.' : `Pieza ${j.piezas} de 3 para el molde de Mark 1.`, 5); $('#marcador').classList.remove('ve'); void $('#marcador').offsetWidth; $('#marcador').classList.add('ve'); }
    else if (q === 'tecnica') { objetos[a].visible = false; son.toca('tecnica'); dib.colorea(j.p.x, COSAS[a].z, 34); botones(); dice(b === PIXEL ? `<b>Píxel</b>: el mundo pierde la profundidad. Lo que se ve junto, queda junto.${tactil ? '' : ' Tecla 2.'}` : `<b>Plano</b>: aquí existe lo que falta por construir, y el cartón es solo una línea.${tactil ? '' : ' Tecla 3.'}`, 9); $(`[data-t=${b}]`).classList.add('nuevo'); setTimeout(() => $(`[data-t=${b}]`).classList.remove('nuevo'), 6000); }
    else if (q === 'faltan') dice(`Al molde le ${a === 1 ? 'falta 1 pieza' : `faltan ${a} piezas`}.`, 4); else if (q === 'fin') { tFin = 0; est = 'fin'; if (j.modo !== LAPIZ) { const m = j.modo; j.p.z = MOLDE.z + 4; j.modo = LAPIZ; tecnica(m); congela = 0; } dib.colorea(MOLDE.x, MOLDE.z, 60); dib.colorea(50, -5, 120); $('#dice').classList.remove('ve'); }
  }
}
function simula(dt) {
  const antes = j.modo, m = bot ? piloto(j, bot) : mandos(); if (bot && j.modo !== antes) tecnica(antes); const s = j.suelo; pasa(avanza(j, m, dt)); if (!bot) pulsa = false; if (!s && j.suelo) paso = 0;
  if (j.p.x > maxX + 1.5) { maxX = j.p.x; quieto = 0; } else quieto += dt; for (const [i, [a, b, t, f]] of PISTAS.entries()) if (j.p.x > a && j.p.x < b && quieto > t && !dichas.has(i + j.modo)) { if (a === 9 && !j.sabe.has(PIXEL)) continue; dichas.add(i + j.modo); quieto = 0; dice(f(), 8); break; }
}

/* ── Cámara: de la perspectiva al plano, alejándose mientras se cierra el lente ── */
function camara(dt) {
  plano2 = tope(plano2 + (j.modo === PIXEL ? dt : -dt) / (calma ? 0.05 : 0.5), 0, 1); const k = curva(plano2), p = j.p, estrecha = dib.asp < 1 ? 1.85 : dib.asp < 1.4 ? 1.15 : 1;
  const ob = new T.Vector3(p.x + (j.modo === PIXEL ? 1.2 : 1.6) + j.v.x * 0.16, Math.max(p.y, j.suelo ? -99 : foco.y - 1.6), p.z); foco.x = mix(foco.x, ob.x, 1 - Math.exp(-5 * dt)); foco.y = mix(foco.y, ob.y, 1 - Math.exp(-(j.suelo ? 6 : 3) * dt)); foco.z = mix(foco.z, ob.z, 1 - Math.exp(-5 * dt));
  let alto = 13.4 * estrecha, inc = 0.4, lado = 0.13; if (est === 'titulo') { alto = 9.5 * estrecha; inc = 0.26; lado = 0.34 + Math.sin(reloj * 0.22) * 0.16; } if (tFin >= 0) { const f = curva(tope(tFin / 1.6, 0, 1)); foco.set(mix(foco.x, MOLDE.x, f), mix(foco.y, MOLDE.y, f), mix(foco.z, MOLDE.z, f)); alto = mix(alto, 11 * estrecha, f); lado = mix(lado, 0.3 + tFin * 0.1, f); inc = mix(inc, 0.5, f); }
  const fov = mix(40, 2, k), d = alto / 2 / Math.tan(fov * Math.PI / 360), a = inc * (1 - k), l = lado * (1 - k), y = foco.y + 1.7, pos = c => { c.position.set(foco.x + Math.sin(l) * Math.cos(a) * d, y + Math.sin(a) * d, foco.z + Math.cos(l) * Math.cos(a) * d); c.lookAt(foco.x, y, foco.z); };
  if (k >= 1) { const c = dib.orto; c.top = alto / 2; c.bottom = -alto / 2; c.right = alto / 2 * dib.asp; c.left = -c.right; c.updateProjectionMatrix(); pos(c); dib.cam = c; }
  else { const c = dib.persp; c.fov = fov; c.aspect = dib.asp; if (est === 'titulo' && dib.asp > 1.2) c.setViewOffset(1000, 1000 / dib.asp, -190, 0, 1000, 1000 / dib.asp); else c.clearViewOffset(); c.updateProjectionMatrix(); pos(c); dib.cam = c; }
}
function dibuja(dt) {
  const p = j.p, v = j.v, vel = Math.hypot(v.x, v.z), corre = j.suelo && vel > 0.6; estV += ((1 - est2) * 190 - estV * 15) * dt; est2 += estV * dt; const e = tope(est2, 0.55, 1.4);
  camara(dt); yo.g.position.set(p.x, p.y, dib.cam === dib.orto ? 60 : p.z); yo.k.scale.set(1 / Math.sqrt(e), e, 1 / Math.sqrt(e)); const obj = tFin >= 0 ? -2.2 : est === 'titulo' ? 0.5 : j.modo === PIXEL ? j.mira * Math.PI / 2 * 0.8 : vel > 0.4 ? Math.atan2(v.x, v.z) : giro; let g = obj - giro; g = Math.atan2(Math.sin(g), Math.cos(g)); giro += g * Math.min(1, 14 * dt); yo.g.rotation.y = giro;
  if (corre) { const a = paso; paso += vel * dt * 1.75; if (Math.floor(a / Math.PI) !== Math.floor(paso / Math.PI)) son.toca('paso'); } const s = corre ? Math.sin(paso) * 0.85 : 0, sube = !j.suelo; yo.pi.rotation.x = sube ? -0.7 : s; yo.pd.rotation.x = sube ? 0.45 : -s; yo.bi.rotation.x = sube ? -2.5 : -s; yo.bd.rotation.x = sube ? -2.5 : s; yo.bi.rotation.z = -0.16; yo.bd.rotation.z = 0.16; yo.k.position.y = corre ? Math.abs(Math.cos(paso)) * 0.07 : Math.sin(reloj * 2.4) * 0.012; yo.cab.rotation.z = corre ? Math.sin(paso) * 0.05 : 0;
  if (tFin > 1.5) { yo.bi.rotation.x = yo.bd.rotation.x = -2.7 + Math.sin(reloj * 9) * 0.2; }
  let y = -99; if (j.modo !== PIXEL) for (const b of CAJAS) if (existe(b, j.modo) && p.x > b.x0 - RA && p.x < b.x1 + RA && p.z > b.z0 - RA && p.z < b.z1 + RA && b.y1 <= p.y + 0.05 && b.y1 > y) y = b.y1; sombra.visible = y > -90; sombra.position.set(p.x, y + 0.03, p.z); sombra.scale.setScalar(tope(1.1 - (p.y - y) * 0.09, 0.45, 1.1));
  objetos.forEach((o, i) => { o.children[0].rotation.y = j.modo === PIXEL ? 0 : reloj * 1.7; o.children[1].rotation.z = reloj; o.position.y = COSAS[i].y + 1.3 + Math.sin(reloj * 2.6 + i) * 0.14; o.position.z = dib.cam === dib.orto ? 50 : COSAS[i].z; });
  if (tFin >= 0) { const a = tFin; tFin += dt; for (let i = 0; i < 3; i++) { const t = 1 + i * 0.4; if (a < t && tFin >= t) { molde.pone(i); son.toca('doblez', i); } } for (let i = 0; i < 5; i++) { const t = 2.7 + i * 0.5; if (a < t && tFin >= t) son.toca('doblez', i); molde.dobla(i, (tFin - t) / 0.55); } if (a < 5.6 && tFin >= 5.6) son.toca('fin'); if (a < 7.4 && tFin >= 7.4) { $('#ftiempo').textContent = `${j.t / 60 | 0}:${String(j.t % 60 | 0).padStart(2, '0')}`; $('#fcaidas').textContent = j.caidas; $('#fcambios').textContent = j.cambios; panel('fin'); } }
  if (hasta && reloj > hasta) { $('#dice').classList.remove('ve'); hasta = 0; } dib.avanza(dt, reloj); dib.pinta(escena);
}
let ant = 0; const cuadro = ms => { requestAnimationFrame(cuadro); const dt = Math.min((ms - ant) / 1000 || 0, 0.05); ant = ms; if (est === 'pausa') return; reloj += dt; if (congela > 0) congela -= dt; else if (est === 'juega') { const n = Math.ceil(dt * 120) || 1; for (let i = 0; i < n && est === 'juega' && congela <= 0; i++) simula(dt / n); } dibuja(dt); };

/* ── El caso, que se lee aquí mismo ── */
async function abre() { try { const c = (await fetch('/js/versions-casos.json').then(r => r.json())).casos['mark-1']; $('#ctx').innerHTML = c.h; $('#ctx').querySelectorAll('a').forEach(a => { const u = a.getAttribute('href'); a.replaceWith(u.startsWith('#sitio=') ? `${a.textContent} (${decodeURIComponent(u.slice(7))})` : a.textContent); }); $('#caso').hidden = false; $('#ccerrar').focus(); } catch (e) { dice('No se pudo cargar. Inténtalo otra vez.', 4); } }
const cierra = () => { $('#caso').hidden = true; $('#leer').focus(); }; $('#leer').onclick = abre; $('#ccerrar').onclick = cierra;

dib.prepara(); dib.estilo = LAPIZ; taller.modo(LAPIZ); dib.colorea(0, 0, 12); botones(); panel('titulo'); D.body.classList.add('listo'); requestAnimationFrame(cuadro);
/** Para las pruebas. */
window.TALLER = { get j() { return j; }, get est() { return est; }, empieza, quiere, piloto(x) { bot = x ? { i: 0 } : null; }, ir(x, y, z, sabe = [LAPIZ, PIXEL, PLANO]) { j.p = { x, y, z }; j.v = { x: 0, y: 0, z: 0 }; sabe.forEach(s => j.sabe.add(s)); foco.set(x, y, z); botones(); } };
