/** Todo lo que se ve en el taller, hecho con formas simples fundidas en pocas mallas. */
import * as T from '../../vendor/three/three.module.min.js';
import { CAJAS, MOLDE } from './cuarto.js';

const C = new T.Color();
export const caja = (w, h, d, x = 0, y = 0, z = 0, ry = 0, rz = 0) => new T.BoxGeometry(w, h, d).rotateZ(rz).rotateY(ry).translate(x, y, z);
const tubo = (a, b, h, x = 0, y = 0, z = 0, n = 18) => new T.CylinderGeometry(a, b, h, n).translate(x, y, z), bola = (r, x = 0, y = 0, z = 0, sy = 1) => new T.SphereGeometry(r, 18, 12).scale(1, sy, 1).translate(x, y, z), cono = (r, h, x, y, z, n = 16) => new T.ConeGeometry(r, h, n).translate(x, y, z);
/** Alfa .5: las técnicas entienden que eso conserva siempre su color. No es transparencia. */
const VIVO = { transparent: true, opacity: 0.5, blending: T.NoBlending };
export function malla(partes, vivo = false) {
  const p = [], n = [], c = [];
  for (const [g0, color] of partes) { const g = g0.index ? g0.toNonIndexed() : g0; C.set(color); const P = g.attributes.position.array, N = g.attributes.normal.array; for (let i = 0; i < P.length; i++) { p.push(P[i]); n.push(N[i]); } for (let i = 0; i < P.length / 3; i++) c.push(C.r, C.g, C.b); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, ...(vivo ? VIVO : {}) })); m.castShadow = !vivo; m.receiveShadow = !vivo; return m;
}
const LOMOS = ['#c8553d', '#2f6f8f', '#e0a93b', '#4f8a5b', '#7a4f8c', '#d98a5b', '#33506b'];

function pinta(b) {
  const w = b.x1 - b.x0, d = b.z1 - b.z0, x = (b.x0 + b.x1) / 2, z = (b.z0 + b.z1) / 2, h = b.y1 - b.y0, o = [], pila = (hasta) => { let y = b.y1, i = b.i; while (y > hasta) { const g = 0.55 + (i * 37 % 5) * 0.12, s = i % 2 ? 0.12 : -0.1, y0 = Math.max(hasta, y - g); if (y === b.y1) { o.push([caja(w, y - y0, d, x, (y + y0) / 2, z), LOMOS[i % 7]]); } else o.push([caja(w - 0.2, y - y0, d - 0.3, x + s, (y + y0) / 2, z + s), LOMOS[i % 7]]); o.push([caja(w - 0.1, (y - y0) * 0.6, d - 0.1, x + 0.12, (y + y0) / 2, z), '#f4eddc']); y = y0 - 0.02; i++; } };
  if (b.pinta === 'libros') pila(b.y0);
  else if (b.pinta === 'torre') pila(-14);
  else if (b.pinta === 'borrador') o.push([caja(w, h, d, x, b.y0 + h / 2, z), '#f08aa0'], [caja(w + 0.06, h * 0.86, d * 0.5, x, b.y0 + h / 2 - 0.02, z + d * 0.2), '#3b6fb5']);
  else if (b.pinta === 'lata') { o.push([caja(w, 0.35, d, x, b.y1 - 0.175, z), '#d8b26a'], [caja(w - 0.3, 6, d - 0.3, x, b.y1 - 3.3, z), '#c9573b'], [caja(w - 0.26, 1.6, d - 0.26, x, b.y1 - 2.6, z), '#f3e6c8'], [caja(w - 0.6, 9, d - 0.6, x, b.y1 - 10, z), '#8d8f98']); }
  else if (b.pinta === 'muro') { o.push([caja(w, h, d, x, b.y0 + h / 2, z), '#2f6f8f'], [caja(w * 0.7, h - 0.3, 0.2, x, b.y0 + h / 2, b.z1), '#f4eddc'], [caja(0.08, h * 0.5, d * 0.6, b.x0 - 0.03, b.y0 + h * 0.55, z), '#e8c25a'], [caja(0.08, 0.3, d * 0.6, b.x0 - 0.03, b.y0 + 0.8, z), '#e8c25a']); }
  else if (b.pinta === 'repisa') { o.push([caja(w, 0.5, d, x, b.y1 - 0.25, z), '#d9a566']); for (const s of [b.x0 + 0.5, b.x1 - 0.5]) o.push([caja(0.35, b.y1 + 14, 0.35, s, (b.y1 - 14) / 2 - 0.4, b.z0 + 0.5), '#8a6238'], [caja(0.35, b.y1 + 14, 0.35, s, (b.y1 - 14) / 2 - 0.4, b.z1 - 0.5), '#8a6238']); }
  else if (b.pinta === 'corte') { o.push([caja(w, 0.8, d, x, b.y1 - 0.42, z), '#b98a52'], [caja(w - 0.6, 0.06, d - 0.6, x, b.y1, z), '#2f7d63']); for (let i = 1; i < w - 1; i++) o.push([caja(0.035, 0.02, d - 0.7, b.x0 + 0.3 + i, b.y1 + 0.035, z), '#7fc4a8']); for (let i = 1; i < d - 1; i++) o.push([caja(w - 0.7, 0.02, 0.035, x, b.y1 + 0.035, b.z0 + 0.3 + i), '#7fc4a8']); for (const s of [b.x0 + 0.7, b.x1 - 0.7]) for (const q of [b.z0 + 0.7, b.z1 - 0.7]) o.push([caja(0.7, 22, 0.7, s, b.y1 - 11.8, q), '#8a6238']); }
  else { o.push([caja(w, 0.8, d, x, b.y1 - 0.4, z), '#d9a566'], [caja(w - 0.5, 1.4, d - 0.5, x, b.y1 - 1.4, z), '#b98448']); for (const s of [b.x0 + 0.8, b.x1 - 0.8]) for (const q of [b.z0 + 0.8, b.z1 - 0.8]) o.push([caja(0.8, b.y1 + 13, 0.8, s, (b.y1 - 15) / 2 - 0.8, q), '#8a6238']); }
  return malla(o);
}
/** Las aristas de una caja como varillas delgadas; con `corta`, a trazos. */
function aristas(b, color, g, corta = 0) {
  const o = [], X = [b.x0, b.x1], Y = [b.y0, b.y1], Z = [b.z0, b.z1], vara = (e, a, c, f) => { const l = f[1] - f[0], n = corta ? Math.max(1, Math.round(l / corta)) : 1, s = l / n; for (let i = 0; i < n; i++) { const m = f[0] + s * (i + 0.5), k = corta ? s * 0.55 : s; o.push([e === 0 ? caja(k, g, g, m, a, c) : e === 1 ? caja(g, k, g, a, m, c) : caja(g, g, k, a, c, m), color]); } };
  for (const y of Y) for (const z of Z) vara(0, y, z, X); for (const x of X) for (const z of Z) vara(1, x, z, Y); for (const x of X) for (const y of Y) vara(2, x, y, Z); return malla(o);
}

export function crearTaller(escena) {
  const cajas = CAJAS.map(b => {
    if (b.tipo === 'firme') { const m = pinta(b); escena.add(m); return { b }; }
    if (b.tipo === 'carton') {
      const w = b.x1 - b.x0, h = b.y1 - b.y0, d = b.z1 - b.z0, x = (b.x0 + b.x1) / 2, y = (b.y0 + b.y1) / 2, z = (b.z0 + b.z1) / 2, o = [[caja(w, h, d, x, y, z), '#c99a62']];
      if (b.g && b.g > 1) o.push([caja(w + 0.02, 0.05, 0.5, x, b.y1, z), '#ead3a4'], [caja(0.05, h, 0.5, b.x0, y, z), '#ead3a4'], [caja(0.05, h, 0.5, b.x1, y, z), '#ead3a4'], [tubo(0.03, 0.03, 40, x, b.y1 + 20, b.z0 + 0.3, 5), '#6a5a48']); else if (h > 4) o.push([caja(w + 0.06, h, 0.5, x, y, z), '#ead3a4']);
      const solido = malla(o), linea = aristas(b, '#ffffff', 0.05); escena.add(solido, linea); return { b, solido, linea };
    }
    const w = b.x1 - b.x0, d = b.z1 - b.z0, x = (b.x0 + b.x1) / 2, z = (b.z0 + b.z1) / 2, o = [[caja(w, b.y1 - b.y0, d, x, (b.y0 + b.y1) / 2, z), '#f08a2c']]; for (let i = b.x0 + 0.5; i < b.x1; i += 1) o.push([caja(0.08, 0.04, d, i, b.y1 + 0.01, z), '#ffd9a8']);
    const solido = malla(o, true), linea = aristas(b, '#9a9384', 0.045, 0.5); escena.add(solido, linea); return { b, solido, linea };
  });

  /* El cuarto alrededor: solo ambiente. En píxel se esconde para que se lean las plataformas. */
  const fondo = new T.Group(), o = [], pared = '#efe3cc'; escena.add(fondo);
  o.push([caja(170, 60, 0.6, 52, 15, -34), pared], [caja(170, 0.6, 70, 52, -14.4, 0), '#c9a477'], [caja(170, 1.6, 0.9, 52, -13.4, -33.6), '#f7efdf']); for (let i = -30; i < 135; i += 5) o.push([caja(0.08, 0.05, 70, i, -14.08, 0), '#a5835a']);
  const ventana = x => { o.push([caja(17, 21, 0.5, x, 15, -33.5), '#fbf7ec'], [caja(7.4, 19, 0.6, x - 4.1, 15, -33.4), '#a9d5e8'], [caja(7.4, 19, 0.6, x + 4.1, 15, -33.4), '#a9d5e8'], [caja(19, 0.9, 2, x, 4.2, -32.8), '#fbf7ec']); }; ventana(8); ventana(64);
  /* tablero de herramientas */
  o.push([caja(22, 14, 0.5, 36, 17, -33.4), '#b98a52']); for (let i = 0; i < 6; i++) { const x = 28 + i * 3.2; if (i % 3 === 0) o.push([caja(0.7, 6, 0.4, x, 17, -32.8), '#c8553d'], [caja(2.4, 1.6, 0.8, x, 20.5, -32.7), '#8d949c']); else if (i % 3 === 1) o.push([caja(0.5, 4, 0.4, x, 19, -32.8), '#e0a93b'], [caja(0.3, 4.4, 0.3, x, 14.9, -32.8), '#a7adb3']); else o.push([new T.TorusGeometry(1.2, 0.3, 8, 24).translate(x, 19, -32.8), '#2f6f8f'], [caja(0.6, 5, 0.4, x, 15.6, -32.8), '#a7adb3']); }
  /* carteles y repisas con cajas */
  o.push([caja(9, 12, 0.3, 88, 18, -33.4), '#2f6f8f'], [caja(6, 6, 0.4, 88, 19, -33.3), '#f4eddc'], [caja(6, 0.7, 0.4, 88, 14, -33.3), '#f4eddc'], [caja(9, 12, 0.3, 99, 18, -33.4), '#e0a93b'], [cono(3, 5, 99, 18.5, -33, 4), '#c8553d']);
  o.push([caja(26, 0.7, 6, 108, 24, -31), '#d9a566']); for (let i = 0; i < 6; i++) o.push([caja(3, 2.5 + (i * 7 % 3), 3.4, 98 + i * 4, 24.4 + (2.5 + (i * 7 % 3)) / 2, -31, i * 0.3), LOMOS[i]]);
  /* lápices enormes en un vaso, la lámpara y un rollo de cinta */
  o.push([tubo(2.3, 2, 5, -5, 2.5, -6.2), '#33506b']); [['#e0a93b', -5.8, 0.12], ['#c8553d', -4.4, -0.1], ['#4f8a5b', -5, 0.02]].forEach(([c, x, k], i) => { const q = tubo(0.35, 0.35, 8, 0, 6, 0, 6); q.rotateZ(k).translate(x, 0, -6.4 + i * 0.5); o.push([q, c]); const t = cono(0.35, 1.1, 0, 10.5, 0, 6); t.rotateZ(k).translate(x, 0, -6.4 + i * 0.5); o.push([t, '#f0d3a2']); });
  o.push([tubo(3, 3.3, 0.7, 76, 6.35, -8.6), '#c8553d'], [caja(0.4, 9, 0.4, 76, 11, -8.6), '#3a3f47'], [cono(3, 3.4, 74.4, 15.5, -8.6), '#c8553d'], [bola(0.9, 74.4, 14, -8.6), '#ffe9a8']);
  o.push([new T.TorusGeometry(1.4, 0.5, 10, 28).rotateX(Math.PI / 2).translate(37.4, 3.9, -18), '#e0a93b'], [caja(7, 0.16, 1.1, 104.5, 9.52, -18.4, 0.1), '#e8c25a']);
  fondo.add(malla(o)); fondo.children[0].castShadow = false;

  escena.add(new T.HemisphereLight('#fff6e4', '#c4a988', 1.9)); const sol = new T.DirectionalLight('#fff0cf', 2.5); sol.position.set(20, 70, 46); sol.target.position.set(52, 0, -6); sol.castShadow = true; sol.shadow.mapSize.setScalar(4096); Object.assign(sol.shadow.camera, { left: -76, right: 76, top: 40, bottom: -40, near: 1, far: 190 }); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.12; escena.add(sol, sol.target);

  return { fondo, modo(m) { fondo.visible = m !== 'pixel'; for (const q of cajas) if (q.solido) { const plano = m === 'plano', c = q.b.tipo === 'carton'; q.solido.visible = c ? !plano : plano; q.linea.visible = c ? plano : m === 'lapiz'; } } };
}

/** Quien recorre el taller: polo negro, copete y ojos grandes. */
export function crearPersona() {
  const g = new T.Group(), k = new T.Group(), v = (p, x = 0, y = 0, z = 0) => { const m = malla(p, true); m.position.set(x, y, z); return m; }, piel = '#e2a87c', negro = '#24242b', azul = '#2f5fa8';
  const torso = v([[new T.CapsuleGeometry(0.27, 0.26, 6, 16).translate(0, 0.62, 0), negro], [caja(0.12, 0.13, 0.05, 0, 0.8, 0.25), '#f4f4f4']]), cab = v([[bola(0.33, 0, 0.3, 0, 1.02), piel], [bola(0.345, 0, 0.42, -0.06, 0.82), '#2b1c14'], [bola(0.2, 0.06, 0.66, 0.1, 0.8), '#2b1c14'], [bola(0.06, 0, 0.27, 0.33), '#cf8f63'], [bola(0.085, -0.12, 0.33, 0.27, 1.3), '#fff'], [bola(0.085, 0.12, 0.33, 0.27, 1.3), '#fff'], [bola(0.045, -0.12, 0.33, 0.34, 1.3), '#111'], [bola(0.045, 0.12, 0.33, 0.34, 1.3), '#111'], [caja(0.13, 0.025, 0.03, 0, 0.16, 0.31), '#8a4a34']], 0, 0.86, 0);
  const pierna = x => v([[tubo(0.11, 0.1, 0.32, 0, -0.16, 0), azul], [caja(0.2, 0.12, 0.32, 0, -0.34, 0.05), '#f4f4f4']], x, 0.4, 0), brazo = x => v([[tubo(0.08, 0.07, 0.34, 0, -0.16, 0), piel], [bola(0.09, 0, -0.36, 0), piel], [tubo(0.1, 0.1, 0.14, 0, -0.03, 0), negro]], x, 0.86, 0);
  const pi = pierna(-0.14), pd = pierna(0.14), bi = brazo(-0.33), bd = brazo(0.33); k.add(torso, cab, pi, pd, bi, bd); g.add(k); return { g, k, cab, pi, pd, bi, bd };
}
export function crearPieza() { const g = new T.Group(), m = malla([[caja(1, 1, 0.1), '#ff5a36'], [caja(0.5, 0.26, 0.1, 0, 0.6, 0), '#ff5a36'], [caja(0.8, 0.04, 0.12, 0, 0.46, 0), '#ffd9a8'], [caja(0.3, 0.3, 0.12), '#fff2dc']], true); g.add(m, malla([[new T.TorusGeometry(0.95, 0.05, 8, 32), '#ffc52e']], true)); return g; }
export function crearCartucho(t) { const g = new T.Group(); g.add(t === 'pixel' ? malla([[caja(1.1, 1.25, 0.26), '#7a4fd0'], [caja(0.8, 0.6, 0.3, 0, 0.18, 0), '#ffd23f'], [caja(0.2, 0.2, 0.32, -0.14, 0.24, 0), '#24242b'], [caja(0.2, 0.2, 0.32, 0.14, 0.1, 0), '#24242b'], [caja(0.8, 0.1, 0.3, 0, -0.42, 0), '#5a38a6']], true) : malla([[caja(1.5, 0.2, 0.14, 0, -0.6, 0), '#2f8fe0'], [caja(0.2, 1.5, 0.14, -0.65, 0.05, 0), '#2f8fe0'], [caja(0.2, 1.95, 0.14, 0, 0.08, 0, 0, 0.78), '#2f8fe0'], [caja(0.1, 0.1, 0.18, -0.2, -0.3, 0), '#fff']], true), malla([[new T.TorusGeometry(1.2, 0.05, 8, 36), '#ffc52e']], true)); return g; }

/** El molde de Mark 1: seis caras planas que se doblan hasta ser una caja. */
export function crearMolde(escena) {
  const L = 2.6, g = new T.Group(), K = '#c99a62', cara = (falta) => { const h = new T.Group(), m = malla([[caja(L - 0.06, 0.1, L - 0.06, 0, 0.05, L / 2), K], [caja(L * 0.6, 0.02, 0.06, 0, 0.11, L * 0.5), '#ead3a4']]), l = aristas({ x0: -L / 2 + 0.05, x1: L / 2 - 0.05, y0: 0.02, y1: 0.06, z0: 0.05, z1: L - 0.05 }, '#ff5a36', 0.05, 0.35); h.add(m, l); h.m = m; h.l = l; m.visible = !falta; l.visible = falta; return h; };
  const base = new T.Group(); base.add(malla([[caja(L - 0.06, 0.1, L - 0.06, 0, 0.05, 0), K]])); const C4 = [cara(1), cara(0), cara(1), cara(0)]; C4.forEach((c, i) => { const p = new T.Group(); p.rotation.y = i * Math.PI / 2; c.position.z = L / 2; p.add(c); base.add(p); }); const tapa = cara(1); tapa.position.z = L; C4[1].add(tapa); g.add(base);
  g.position.set(MOLDE.x, MOLDE.y + 0.06, MOLDE.z); escena.add(g);
  return { g, faltan: [C4[0], C4[2], tapa], pone(i) { const f = this.faltan[i]; f.m.visible = true; f.l.visible = false; }, dobla(i, k) { const e = k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k), a = -e * Math.PI / 2; if (i < 4) C4[i].rotation.x = a; else tapa.rotation.x = a; } };
}
