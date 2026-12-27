/** Todo lo que se ve en el taller, hecho con formas simples fundidas en pocas mallas. */
import * as T from '../../vendor/three/three.module.min.js';
import { vivas } from './cuarto.js';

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
  else if (b.pinta === 'regla') { o.push([caja(w, h, d, x, (b.y0 + b.y1) / 2, z), '#e8c25a']); for (let i = 0; i * 0.3 < w - 0.2; i++) o.push([caja(0.04, 0.02, i % 5 ? 0.35 : 0.8, b.x0 + 0.15 + i * 0.3, b.y1 + 0.01, b.z1 - (i % 5 ? 0.18 : 0.4)), '#5a4320']); }
  else if (b.pinta === 'vagon') { o.push([caja(w, 0.34, d, x, b.y1 - 0.17, z), '#c8553d'], [caja(w - 0.4, 0.3, d - 0.4, x, b.y1 - 0.45, z), '#7a2f22'], [caja(w + 0.5, 0.12, 0.3, x, b.y1 - 0.5, z), '#3a3f47']); for (const u of [-1, 1]) for (const q of [-1, 1]) o.push([new T.CylinderGeometry(0.42, 0.42, 0.2, 18).rotateX(Math.PI / 2).translate(x + u * (w / 2 - 0.6), b.y1 - 0.75, z + q * (d / 2 - 0.1)), '#3a3f47'], [new T.CylinderGeometry(0.16, 0.16, 0.24, 12).rotateX(Math.PI / 2).translate(x + u * (w / 2 - 0.6), b.y1 - 0.75, z + q * (d / 2 - 0.1)), '#e0a93b']); }
  else if (b.pinta === 'piston') { o.push([caja(w, 0.4, d, x, b.y1 - 0.2, z), '#e0a93b'], [caja(w - 0.5, 14, d - 0.8, x, b.y1 - 7.4, z), '#2f6f8f']); for (let i = 0; i < 8; i++) o.push([caja(w - 0.44, 0.35, d - 0.74, x, b.y1 - 1.4 - i * 1.6, z), '#f4eddc']); }
  else if (b.pinta === 'plato') { o.push([caja(w, 0.22, d, x, b.y1 - 0.11, z), '#e0b04a'], [caja(w - 0.4, 0.2, d - 0.4, x, b.y1 - 0.3, z), '#a87a28'], [tubo(0.28, 0.28, 16, x, b.y1 - 8.3, z), '#8d949c'], [bola(0.5, x, b.y1 - 0.6, z, 0.6), '#8d949c']); for (const u of [b.x0 + 0.06, b.x1 - 0.06]) o.push([caja(0.12, 0.05, d, u, b.y1 + 0.02, z), '#fff2c8']); }
  else if (b.pinta === 'puerta') { o.push([caja(w, h, d, x, (b.y0 + b.y1) / 2, z), '#33506b'], [caja(w + 0.1, 0.3, d, x, b.y0 + 0.5, z), '#e0a93b'], [caja(w + 0.1, 0.3, d, x, b.y1 - 0.5, z), '#e0a93b'], [caja(w + 0.2, 1.2, 1.2, x, b.y0 + 2.5, z), '#e0a93b'], [caja(w + 0.26, 0.5, 0.24, x, b.y0 + 2.4, z), '#24242b']); }
  else if (b.pinta === 'ascensor') { o.push([caja(w, h, d, x, (b.y0 + b.y1) / 2, z), '#4f8a5b'], [caja(w * 0.5, 0.03, d * 0.5, x, b.y1 + 0.01, z), '#d9f2dc'], [tubo(0.2, 0.2, 14, x, b.y0 - 7, z), '#8d949c']); }
  else if (b.caja) { const K = b.tipo === 'firme' ? ['#8d949c', '#5c636c'] : ['#c99a62', '#ead3a4']; o.push([caja(w, h, d, x, (b.y0 + b.y1) / 2, z), K[0]], [caja(w + 0.04, 0.12, d + 0.04, x, b.y0 + 0.12, z), K[1]], [caja(w + 0.04, 0.12, d + 0.04, x, b.y1 - 0.12, z), K[1]]); }
  else if (b.pinta === 'corte') { o.push([caja(w, 0.8, d, x, b.y1 - 0.42, z), '#b98a52'], [caja(w - 0.6, 0.06, d - 0.6, x, b.y1, z), '#2f7d63']); for (let i = 1; i < w - 1; i++) o.push([caja(0.035, 0.02, d - 0.7, b.x0 + 0.3 + i, b.y1 + 0.035, z), '#7fc4a8']); for (let i = 1; i < d - 1; i++) o.push([caja(w - 0.7, 0.02, 0.035, x, b.y1 + 0.035, b.z0 + 0.3 + i), '#7fc4a8']); for (const s of [b.x0 + 0.7, b.x1 - 0.7]) for (const q of [b.z0 + 0.7, b.z1 - 0.7]) o.push([caja(0.7, 22, 0.7, s, b.y1 - 11.8, q), '#8a6238']); }
  else { o.push([caja(w, 0.8, d, x, b.y1 - 0.4, z), '#d9a566'], [caja(w - 0.5, 1.4, d - 0.5, x, b.y1 - 1.4, z), '#b98448']); for (const s of [b.x0 + 0.8, b.x1 - 0.8]) for (const q of [b.z0 + 0.8, b.z1 - 0.8]) o.push([caja(0.8, b.y1 + 13, 0.8, s, (b.y1 - 15) / 2 - 0.8, q), '#8a6238']); }
  return malla(o);
}
/** Las aristas de una caja como varillas delgadas; con `corta`, a trazos. */
function aristas(b, color, g, corta = 0) {
  const o = [], X = [b.x0, b.x1], Y = [b.y0, b.y1], Z = [b.z0, b.z1], vara = (e, a, c, f) => { const l = f[1] - f[0], n = corta ? Math.max(1, Math.round(l / corta)) : 1, s = l / n; for (let i = 0; i < n; i++) { const m = f[0] + s * (i + 0.5), k = corta ? s * 0.55 : s; o.push([e === 0 ? caja(k, g, g, m, a, c) : e === 1 ? caja(g, k, g, a, m, c) : caja(g, g, k, a, c, m), color]); } };
  for (const y of Y) for (const z of Z) vara(0, y, z, X); for (const x of X) for (const z of Z) vara(1, x, z, Y); for (const x of X) for (const y of Y) vara(2, x, y, Z); return malla(o);
}

/** Un rótulo de papel con texto que cambia. */
function rotulo(w, h) {
  const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); const g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide, ...VIVO })); let ya = null;
  m.pon = (x, fondo = '#fffdf6', tinta = '#2b2a2c') => { m.ultimo = [x, fondo]; if (m.azul) { tinta = '#ffffff'; fondo = fondo === '#9fe0ae' ? '#1d7a52' : fondo === '#fffdf6' ? '#0d2c5e' : '#a8540f'; } const k = x + fondo; if (k === ya) return; ya = k; g.fillStyle = fondo; g.fillRect(0, 0, 256, c.height); g.strokeStyle = tinta; g.lineWidth = 12; g.strokeRect(6, 6, 244, c.height - 12); g.fillStyle = tinta; g.font = `${c.height * 0.74}px Mano, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(x, 128, c.height * 0.54); t.needsUpdate = true; }; /** En el plano azul el papel claro se come los números: se escribe al revés, blanco sobre oscuro. */
  m.plano = si => { m.azul = si; if (m.ultimo) m.pon(...m.ultimo); }; return m;
}
function ficha(b, conPuntos = 3) {
  const w = b.grueso, h = b.alto, d = b.z1 - b.z0, o = [[caja(w, h, d, -w / 2, h / 2, 0), '#f6f0e0'], [caja(w + 0.04, 0.12, d * 0.86, -w / 2, h / 2, 0), '#24242b']], r = Math.min(h, d * 2) * 0.05; const P = [[[0, 0]], [[-1, 1], [1, -1]], [[-1, 1], [0, 0], [1, -1]], [[-1, 1], [1, 1], [-1, -1], [1, -1]], [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]]];
  [[P[conPuntos % 5], 0.75], [P[(conPuntos + 2) % 5], 0.25]].forEach(([L, k]) => L.forEach(([u, v]) => { for (const s of [0.015, -w - 0.015]) o.push([new T.CylinderGeometry(r * 1.5, r * 1.5, 0.05, 14).rotateZ(Math.PI / 2).translate(s, h * (k + v * 0.12), u * d * 0.24), '#24242b']); })); return malla(o);
}

/** Una caja del cuarto con todo lo que muestra según la técnica, lista para moverse. */
function cuerpo(b) {
  const g = new T.Group(), q = { b, g };
  if (b.ficha) { const m = ficha(b); m.position.z = (b.z0 + b.z1) / 2; g.add(m); g.position.set(b.x, b.y, 0); }
  else if (b.tipo === 'firme') g.add(pinta(b));
  else if (b.tipo === 'carton') {
    if (b.caja) { q.solido = pinta(b); } else {
      const w = b.x1 - b.x0, h = b.y1 - b.y0, d = b.z1 - b.z0, x = (b.x0 + b.x1) / 2, y = (b.y0 + b.y1) / 2, z = (b.z0 + b.z1) / 2, o = [[caja(w, h, d, x, y, z), '#c99a62']];
      if (b.g && b.g > 1) o.push([caja(w + 0.02, 0.05, 0.5, x, b.y1, z), '#ead3a4'], [caja(0.05, h, 0.5, b.x0, y, z), '#ead3a4'], [caja(0.05, h, 0.5, b.x1, y, z), '#ead3a4'], [tubo(0.03, 0.03, 40, x, b.y1 + 20, b.z0 + 0.3, 5), '#6a5a48']); else if (h > 4) o.push([caja(w + 0.06, h, 0.5, x, y, z), '#ead3a4']);
      q.solido = malla(o);
    }
    q.linea = aristas(b, '#ffffff', 0.05); g.add(q.solido, q.linea);
  } else {
    const w = b.x1 - b.x0, d = b.z1 - b.z0, x = (b.x0 + b.x1) / 2, z = (b.z0 + b.z1) / 2, o = [[caja(w, b.y1 - b.y0, d, x, (b.y0 + b.y1) / 2, z), '#f08a2c']]; if (!b.caja) for (let i = b.x0 + 0.5; i < b.x1; i += 1) o.push([caja(0.08, 0.04, d, i, b.y1 + 0.01, z), '#ffd9a8']);
    q.solido = malla(o, true); q.linea = aristas(b, '#9a9384', 0.045, 0.5); g.add(q.solido, q.linea);
  }
  if (b.caja) { const r = rotulo(0.8, 0.8); r.pon(String(b.peso), b.tipo === 'plan' ? '#ffd9a8' : '#fffdf6'); r.position.set((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, b.z1 + 0.04); g.add(r); q.n = r; }
  if (b.plato) { q.r = rotulo(1.5, 0.95); q.r.position.set((b.x0 + b.x1) / 2, b.y1 - 0.75, b.z1 + 0.06); g.add(q.r); }
  if (b.copia && !b.pegada) { const m = b.ficha ? aristas({ x0: -b.grueso, x1: 0, y0: 0, y1: b.alto, z0: b.z0, z1: b.z1 }, '#ff5a36', 0.07, 0.45) : aristas(b, '#ff5a36', 0.07, 0.45); m.material.transparent = true; Object.assign(m.material, VIVO); g.add(m); }
  if (b.pegada) { const m = b.ficha ? aristas({ x0: -b.grueso, x1: 0, y0: 0, y1: b.alto, z0: b.z0, z1: b.z1 }, '#2f8fe0', 0.06) : aristas(b, '#2f8fe0', 0.06); Object.assign(m.material, VIVO); g.add(m); }
  return q;
}

/** Lo que rodea cada cuarto: solo ambiente. En píxel se esconde para que se lean las plataformas. */
const DECORADO = {
  'mark-1'(o) {
    const pared = '#efe3cc';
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

  },
  /* Un estudio de cine casero: telón, reflectores, rollos y tiras de película colgando. */
  'super-8'(o) {
    muros(o, 70, '#e8d6c0', '#a8794f'); for (let i = 0; i < 26; i++) o.push([tubo(1.5, 1.5, 44, -14 + i * 2.6, 10, -31.4 - (i % 2) * 0.7, 10), i % 2 ? '#a83c32' : '#c04a3c']); o.push([caja(70, 3.4, 1, 18.6, 31, -30), '#8c2f28']);
    for (const x of [62, 90, 150]) { o.push([caja(0.4, 22, 0.4, x, -4, -25), '#3a3f47'], [tubo(1.9, 1.2, 2.6, 0, 0, 0).rotateX(1.2).translate(x, 8.4, -24), '#3a3f47'], [tubo(1.7, 1.7, 0.3, 0, 0, 0).rotateX(1.2).translate(x, 8, -22.6), '#ffe9a8']); }
    const rollo = (x, y, z, r, c) => { o.push([new T.TorusGeometry(r, 0.22, 8, 30).translate(x, y, z), c], [new T.CylinderGeometry(r * 0.94, r * 0.94, 0.3, 26).rotateX(Math.PI / 2).translate(x, y, z - 0.1), '#4a3b33'], [new T.CylinderGeometry(r * 0.3, r * 0.3, 0.6, 16).rotateX(Math.PI / 2).translate(x, y, z), c]); }; rollo(72, 19, -32, 4, '#8d949c'); rollo(81, 15, -32, 3, '#c8553d'); rollo(83, 22.5, -32, 2.4, '#e0a93b'); rollo(-5.6, 1.9, -5.4, 1.8, '#8d949c'); rollo(62.6, 7.6, -5.6, 1.2, '#e0a93b');
    for (let t = 0; t < 6; t++) for (let i = 0; i < 9; i++) o.push([caja(1.7, 1.9, 0.08, 94 + t * 3 + Math.sin(i * 0.5 + t) * 0.35, 26 - i * 2, -31 + (t % 2)), '#33302e'], [caja(1.2, 1.35, 0.1, 94 + t * 3 + Math.sin(i * 0.5 + t) * 0.35, 26 - i * 2, -30.96 + (t % 2)), i % 3 ? '#f4e6c4' : '#a9d5e8']);
    o.push([caja(5, 3.4, 0.4, 47, 8.4, -6.2, 0.2), '#24242b'], [caja(5, 0.7, 0.5, 46.9, 10.4, -6.1, 0.2, 0.16), '#f4eddc']);
  },
  /* La oficina de los libros: archivadores, talonarios, la ventanilla y el papel de sumadora. */
  'sgc'(o) {
    muros(o, 45, '#e3ead9', '#9a7b57'); for (let i = 0; i < 13; i++) { const x = -20 + i * 6.4, h = 12 + (i * 5 % 4) * 3; o.push([caja(5.8, h, 4, x, -14 + h / 2, -30), i % 3 ? '#7f9a86' : '#5f7f78']); for (let k = 0; k < h / 3 - 0.5; k++) o.push([caja(5, 2.5, 0.3, x, -12.3 + k * 3, -27.9), '#a3b8a5'], [caja(1.4, 0.35, 0.3, x, -12.1 + k * 3, -27.6), '#e0a93b']); }
    for (const x of [8, 46, 84]) o.push([caja(16, 12, 0.4, x, 17, -33.4), '#fffdf2'], [caja(16, 1.6, 0.5, x, 22.2, -33.3), '#4f8a5b'], [caja(0.12, 10, 0.5, x, 16, -33.3), '#c8553d']); for (const x of [8, 46, 84]) for (let i = 0; i < 6; i++) o.push([caja(5 + (i * 3 % 3), 0.35, 0.5, x - 4, 19.6 - i * 1.5, -33.2), '#8d949c'], [caja(3 + (i * 2 % 3), 0.35, 0.5, x + 4, 19.6 - i * 1.5, -33.2), '#8d949c']);
    for (let i = 0; i < 30; i++) o.push([caja(2.6, 1.1, 0.06, 65 + Math.sin(i * 0.35) * 1.6, 28 - i * 1, -28 + Math.cos(i * 0.35)), '#fffdf2']); o.push([caja(3.4, 0.9, 2.6, -5.6, 0.45, -2.4, 0.3), '#3a3f47'], [caja(2.4, 0.2, 1.6, -5.6, 1, -2.2, 0.3), '#a9d5e8'], [tubo(0.5, 0.7, 1.6, -7.4, 0.8, 1.8), '#7a4f8c']);
  },
  /* El cuarto de las consolas: pósters, cartuchos en la repisa, cables y un televisor de tubo. */
  'modo-7'(o) {
    muros(o, 30, '#d9d3ea', '#7d6a8f'); o.push([caja(96, 0.8, 5, 30, 20, -31), '#8a6238']); for (let i = 0; i < 26; i++) o.push([caja(2.4, 3.2, 1, -14 + i * 3.4, 22, -31, (i % 5 - 2) * 0.06), LOMOS[i % 7]], [caja(1.7, 1.5, 1.1, -14 + i * 3.4, 22.4, -30.9, (i % 5 - 2) * 0.06), '#f4eddc']);
    [['#7a4fd0', 0], ['#2f6f8f', 28], ['#c8553d', 78]].forEach(([c, x]) => { o.push([caja(11, 14, 0.4, x, 9, -33.4), c]); const P = ['00100100', '01111110', '11011011', '11111111', '01011010', '01000010']; P.forEach((f, y) => [...f].forEach((v, k) => { if (+v) o.push([caja(1, 1, 0.5, x - 3.5 + k, 12 - y, -33.2), '#fff2dc']); })); });
    for (let i = 0; i < 40; i++) o.push([bola(0.34, 6 + i * 0.9, -13 + Math.sin(i * 0.5) * 0.3, -22 + Math.sin(i * 0.33) * 5), '#33302e']); o.push([caja(3.6, 0.9, 2.2, -5.4, 0.45, -2.2, 0.25), '#4a4a55'], [tubo(0.12, 0.12, 1.3, -5.4, 1.4, -2.2), '#24242b'], [bola(0.42, -5.4, 2.2, -2.2), '#c8553d']);
  },
  /* La sala de edición: pantallas, luces de aro, claquetas y una línea de tiempo en la pared. */
  'avatar-studio'(o) {
    muros(o, 45, '#dbe6ea', '#8b8f96'); for (const [x, y, w] of [[4, 16, 15], [27, 18, 20], [52, 16, 15]]) o.push([caja(w, w * 0.58, 0.7, x, y, -32.6), '#24242b'], [caja(w - 0.8, w * 0.58 - 0.8, 0.8, x, y, -32.5), '#3d6f94']);
    ['#c8553d', '#e0a93b', '#4f8a5b', '#7a4f8c'].forEach((c, k) => { for (let i = 0; i < 9; i++) if ((i * 7 + k * 3) % 5) o.push([caja(5.4 - (i + k) % 3, 1.5, 0.4, 62 + i * 6.2 + k, 24 - k * 2, -33.2), c]); }); o.push([caja(0.3, 10, 0.5, 86, 21, -32.9), '#ff5a36']);
    for (const x of [-7, 98]) o.push([new T.TorusGeometry(2.2, 0.32, 10, 32).translate(x, x > 0 ? 18.4 : 6, x > 0 ? -7 : -4.4), '#fff7dc'], [caja(0.25, 6, 0.25, x, x > 0 ? 13.4 : 1.2, x > 0 ? -7 : -4.4), '#3a3f47']); o.push([caja(4, 2.8, 0.35, 46, 10.1, -4.6, 0.2), '#24242b'], [caja(4, 0.6, 0.45, 46, 11.8, -4.5, 0.2, 0.15), '#f4eddc']);
  },
};
function muros(o, x, pared, piso) { o.push([caja(180, 60, 0.6, x, 15, -34), pared], [caja(180, 0.6, 70, x, -14.4, 0), piso], [caja(180, 1.6, 0.9, x, -13.4, -33.6), '#f7efdf']); const C2 = new T.Color(piso).multiplyScalar(0.72); for (let i = -85; i < 85; i += 5) o.push([caja(0.08, 0.05, 70, x + i, -14.08, 0), C2.getStyle()]); }

export function crearTaller(escena, j) {
  const { sala } = j, todo = new T.Group(); escena.add(todo); const cajas = sala.cajas.map(b => { const q = cuerpo(b); todo.add(q.g); return q; }), fondo = new T.Group(), o = []; DECORADO[sala.id](o); const F = malla(o); F.castShadow = false; fondo.add(F); todo.add(fondo);
  const botones = (sala.botones || []).map(b => { const g = new T.Group(), m = malla([[tubo(0.62, 0.68, 0.22, 0, 0.11, 0), '#ff5a36']], true); g.add(malla([[tubo(0.95, 1.05, 0.1, 0, 0.05, 0), '#3a3f47']]), m); g.position.set(b.x, b.y, b.z); g.m = m; todo.add(g); return g; });
  todo.add(new T.HemisphereLight('#fff6e4', '#c4a988', 1.9)); const sol = new T.DirectionalLight('#fff0cf', 2.5), C0 = sala.centro; sol.position.set(C0 - 32, 70, 46); sol.target.position.set(C0, 0, -6); sol.castShadow = true; sol.shadow.mapSize.setScalar(4096); const L = sala.id === 'super-8' ? 90 : 76; Object.assign(sol.shadow.camera, { left: -L, right: L, top: 40, bottom: -40, near: 1, far: 190 }); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.12; todo.add(sol, sol.target);
  let modo = 'lapiz', peg = null; const viste = q => { for (const r of [q.r, q.n]) if (r) r.plano(modo === 'plano'); if (!q.solido) return; const plano = modo === 'plano', c = q.b.tipo === 'carton'; q.solido.visible = c ? !plano : plano; q.linea.visible = c ? plano : modo !== 'pixel' && !plano; };
  return {
    fondo, modo(m) { modo = m; fondo.visible = m !== 'pixel'; cajas.forEach(viste); if (peg) viste(peg); },
    /** Lleva cada cosa a donde está ahora. Devuelve si algo se movió, para rehacer las sombras. */
    mueve(j) {
      let cambio = false; if ((peg && peg.b) !== j.pegada) { if (peg) todo.remove(peg.g); peg = j.pegada ? cuerpo(j.pegada) : null; if (peg) { todo.add(peg.g); viste(peg); } cambio = true; }
      const V = vivas(j); (peg ? [...cajas, peg] : cajas).forEach((q, i) => { const b = q.b, v = V[i]; if (b.ficha) { const f = j.fichas[b.i], k = f && f.t > 0 ? Math.min(1, f.t / 2.3) ** 2.1 * Math.PI / 2 : 0; if (q.g.rotation.z !== -k) { q.g.rotation.z = -k; cambio = true; } } else if (b.mueve || b.caja || b.plato || b.puerta || b.sube) { const x = v.x0 - b.x0, y = v.y0 - b.y0, z = v.z0 - b.z0; if (q.g.position.x !== x || q.g.position.y !== y || q.g.position.z !== z) { q.g.position.set(x, y, z); cambio = true; } } if (q.r) { const [a, c] = j.pesos[b.plato[0]], n = b.plato[1] === 'a' ? a : c; q.r.pon(String(n), a === c && a ? '#9fe0ae' : '#fffdf6'); } });
      botones.forEach((g, k) => { g.m.position.y = j.bot[k] ? -0.13 : 0; }); return cambio;
    },
    quita() { escena.remove(todo); todo.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); sol.shadow.dispose(); },
  };
}

/** Quien recorre el taller: polo negro, copete y ojos grandes. */
/** Con `eco` sale en azul pálido: el recuerdo de lo que ya hiciste. */
export function crearPersona(eco = false) {
  const piel = '#e2a87c', negro = '#24242b', azul = '#2f5fa8', g = new T.Group(), k = new T.Group(), v = (p, x = 0, y = 0, z = 0) => { const m = malla(eco ? p.map(([q, c]) => [q, c === '#111' || c === '#fff' ? c : c === piel ? '#bfe0f5' : '#6fb1de']) : p, true); m.position.set(x, y, z); return m; };
  const torso = v([[new T.CapsuleGeometry(0.27, 0.26, 6, 16).translate(0, 0.62, 0), negro], [caja(0.12, 0.13, 0.05, 0, 0.8, 0.25), '#f4f4f4']]), cab = v([[bola(0.33, 0, 0.3, 0, 1.02), piel], [bola(0.345, 0, 0.42, -0.06, 0.82), '#2b1c14'], [bola(0.2, 0.06, 0.66, 0.1, 0.8), '#2b1c14'], [bola(0.06, 0, 0.27, 0.33), '#cf8f63'], [bola(0.085, -0.12, 0.33, 0.27, 1.3), '#fff'], [bola(0.085, 0.12, 0.33, 0.27, 1.3), '#fff'], [bola(0.045, -0.12, 0.33, 0.34, 1.3), '#111'], [bola(0.045, 0.12, 0.33, 0.34, 1.3), '#111'], [caja(0.13, 0.025, 0.03, 0, 0.16, 0.31), '#8a4a34']], 0, 0.86, 0);
  const pierna = x => v([[tubo(0.11, 0.1, 0.32, 0, -0.16, 0), azul], [caja(0.2, 0.12, 0.32, 0, -0.34, 0.05), '#f4f4f4']], x, 0.4, 0), brazo = x => v([[tubo(0.08, 0.07, 0.34, 0, -0.16, 0), piel], [bola(0.09, 0, -0.36, 0), piel], [tubo(0.1, 0.1, 0.14, 0, -0.03, 0), negro]], x, 0.86, 0);
  const pi = pierna(-0.14), pd = pierna(0.14), bi = brazo(-0.33), bd = brazo(0.33); k.add(torso, cab, pi, pd, bi, bd); g.add(k); return { g, k, cab, pi, pd, bi, bd };
}
/** Lo que se busca en cada cuarto. */
const PIEZA = {
  'mark-1': () => [[caja(1, 1, 0.1), '#ff5a36'], [caja(0.5, 0.26, 0.1, 0, 0.6, 0), '#ff5a36'], [caja(0.8, 0.04, 0.12, 0, 0.46, 0), '#ffd9a8'], [caja(0.3, 0.3, 0.12), '#fff2dc']],
  'super-8': () => [[caja(0.72, 1.3, 0.24), '#fff6df'], [caja(0.62, 0.06, 0.28), '#24242b'], ...[[-0.18, 0.46], [0, 0.32], [0.18, 0.18], [-0.16, -0.18], [0.16, -0.18], [-0.16, -0.46], [0.16, -0.46]].map(([x, y]) => [bola(0.075, x, y, 0, 1), '#ff5a36'])],
  'sgc': () => [[new T.CylinderGeometry(0.62, 0.62, 0.16, 28).rotateX(Math.PI / 2), '#ffc52e'], [new T.TorusGeometry(0.5, 0.05, 8, 28), '#c98a12'], [caja(0.12, 0.62, 0.22), '#a86f08'], [caja(0.4, 0.1, 0.22, 0, 0.17, 0), '#a86f08'], [caja(0.4, 0.1, 0.22, 0, -0.17, 0), '#a86f08']],
  'modo-7': () => [[caja(1.05, 1.1, 0.24), '#4a4a55'], [caja(0.76, 0.56, 0.28, 0, 0.14, 0), '#ff5a36'], [caja(0.18, 0.18, 0.3, -0.12, 0.2, 0), '#fff'], [caja(0.18, 0.18, 0.3, 0.12, 0.06, 0), '#fff'], [caja(0.7, 0.14, 0.2, 0, -0.6, 0), '#ffc52e']],
  'avatar-studio': () => [[caja(1.3, 0.96, 0.12), '#24242b'], [caja(1, 0.6, 0.16), '#ffc52e'], ...[-0.5, -0.17, 0.17, 0.5].flatMap(x => [[caja(0.14, 0.09, 0.16, x, 0.39, 0), '#fff'], [caja(0.14, 0.09, 0.16, x, -0.39, 0), '#fff']]), [new T.ConeGeometry(0.2, 0.34, 3).rotateZ(-Math.PI / 2).translate(0.03, 0, 0.08), '#ff5a36']],
};
const aro = (r, c) => malla([[new T.TorusGeometry(r, 0.05, 8, 36), c]], true);
export const piezaSuelta = id => malla(PIEZA[id](), true);
export function crearPieza(id) { const g = new T.Group(); g.add(piezaSuelta(id), aro(0.98, '#ffc52e')); return g; }
const TECNICA = {
  pixel: () => [[caja(1.1, 1.25, 0.26), '#7a4fd0'], [caja(0.8, 0.6, 0.3, 0, 0.18, 0), '#ffd23f'], [caja(0.2, 0.2, 0.32, -0.14, 0.24, 0), '#24242b'], [caja(0.2, 0.2, 0.32, 0.14, 0.1, 0), '#24242b'], [caja(0.8, 0.1, 0.3, 0, -0.42, 0), '#5a38a6']],
  plano: () => [[caja(1.5, 0.2, 0.14, 0, -0.6, 0), '#2f8fe0'], [caja(0.2, 1.5, 0.14, -0.65, 0.05, 0), '#2f8fe0'], [caja(0.2, 1.95, 0.14, 0, 0.08, 0, 0, 0.78), '#2f8fe0'], [caja(0.1, 0.1, 0.18, -0.2, -0.3, 0), '#fff']],
  cine: () => [[new T.TorusGeometry(0.62, 0.12, 8, 28), '#e0a93b'], [new T.CylinderGeometry(0.6, 0.6, 0.12, 26).rotateX(Math.PI / 2), '#5a4a40'], ...[0, 1, 2, 3, 4].map(i => [new T.CylinderGeometry(0.13, 0.13, 0.18, 12).rotateX(Math.PI / 2).translate(Math.cos(i * 1.257) * 0.36, Math.sin(i * 1.257) * 0.36, 0), '#fff2dc'])],
  estado: () => [[caja(1.1, 1.1, 0.18), '#2f5fa8'], [caja(0.62, 0.4, 0.22, 0, 0.34, 0), '#c9d1da'], [caja(0.14, 0.28, 0.24, 0.12, 0.34, 0), '#2f5fa8'], [caja(0.78, 0.44, 0.22, 0, -0.26, 0), '#fff']],
  corte: () => [[caja(0.16, 1.5, 0.12, 0.02, 0.24, 0, 0, 0.42), '#c9d1da'], [caja(0.16, 1.5, 0.12, -0.02, 0.24, 0, 0, -0.42), '#aab4bf'], [new T.TorusGeometry(0.24, 0.08, 8, 20).translate(-0.36, -0.6, 0), '#ff5a36'], [new T.TorusGeometry(0.24, 0.08, 8, 20).translate(0.36, -0.6, 0), '#ff5a36']],
};
export function crearCartucho(t) { const g = new T.Group(); g.add(malla(TECNICA[t](), true), aro(1.2, '#ffc52e')); return g; }
/** La banderita del punto guardado. */
export const crearBandera = () => malla([[tubo(0.04, 0.04, 1.7, 0, 0.85, 0, 6), '#3a3f47'], [caja(0.7, 0.42, 0.05, 0.36, 1.46, 0), '#2f8fe0']], true);

/** El molde de Mark 1: seis caras planas que se doblan hasta ser una caja. */
function crearMolde(escena, MOLDE) {
  const L = 2.6, g = new T.Group(), K = '#c99a62', cara = (falta) => { const h = new T.Group(), m = malla([[caja(L - 0.06, 0.1, L - 0.06, 0, 0.05, L / 2), K], [caja(L * 0.6, 0.02, 0.06, 0, 0.11, L * 0.5), '#ead3a4']]), l = aristas({ x0: -L / 2 + 0.05, x1: L / 2 - 0.05, y0: 0.02, y1: 0.06, z0: 0.05, z1: L - 0.05 }, '#ff5a36', 0.05, 0.35); h.add(m, l); h.m = m; h.l = l; m.visible = !falta; l.visible = falta; return h; };
  const base = new T.Group(); base.add(malla([[caja(L - 0.06, 0.1, L - 0.06, 0, 0.05, 0), K]])); const C4 = [cara(1), cara(0), cara(1), cara(0)]; C4.forEach((c, i) => { const p = new T.Group(); p.rotation.y = i * Math.PI / 2; c.position.z = L / 2; p.add(c); base.add(p); }); const tapa = cara(1); tapa.position.z = L; C4[1].add(tapa); g.add(base);
  g.position.set(MOLDE.x, MOLDE.y + 0.06, MOLDE.z); escena.add(g);
  return { g, faltan: [C4[0], C4[2], tapa], pone(i) { const f = this.faltan[i]; f.m.visible = true; f.l.visible = false; }, dobla(i, k) { const e = k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k), a = -e * Math.PI / 2; if (i < 4) C4[i].rotation.x = a; else tapa.rotation.x = a; } };
}

/* ── Finales: cada cuarto arma algo con las tres piezas ───────────────────── */
const sube = k => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k)), cruza = (a, t, x) => a < x && t >= x;
/** Una pantalla con la imagen real del proyecto. Se prende de 0 a 1. */
function pantalla(w, h, src) { const g = new T.Group(), n = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: '#17171c', side: T.DoubleSide, ...VIVO })), m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ side: T.DoubleSide, ...VIVO })); m.position.z = 0.04; new T.TextureLoader().load(src, t => { t.colorSpace = T.SRGBColorSpace; m.material.map = t; const k = (t.image.width / t.image.height) / (w / h); if (k > 1) { t.repeat.x = 1 / k; t.offset.x = (1 - 1 / k) / 2; } else { t.repeat.y = k; t.offset.y = 1 - k; } m.material.needsUpdate = true; }); m.visible = false; g.add(n, m); g.luz = k => { m.visible = k > 0; m.scale.set(1, Math.max(0.01, Math.min(1, k)), 1); }; return g; }
const FINAL = {
  'mark-1'(g, M) {
    const m = crearMolde(g, M);
    return { dura: 7.4, foco: () => [M.x, M.y, M.z, 11], reinicia() { m.faltan.forEach(f => { f.m.visible = false; f.l.visible = true; }); for (let i = 0; i < 5; i++) m.dobla(i, 0); }, anima(t, a, son) { for (let i = 0; i < 3; i++) if (cruza(a, t, 1 + i * 0.4)) { m.pone(i); son('doblez', i); } for (let i = 0; i < 5; i++) { const x = 2.7 + i * 0.5; if (cruza(a, t, x)) son('doblez', i); m.dobla(i, (t - x) / 0.55); } if (cruza(a, t, 5.6)) son('fin'); } };
  },
  /* Las tres fichas completan la fila; la última prende el proyector. */
  'super-8'(g, M) {
    const N = 9, X = i => 121 + i * 2.35, F = [], falta = [2, 4, 6], b = { grueso: 0.55, alto: 3.9, z0: -1, z1: 1 }; for (let i = 0; i < N; i++) { const p = new T.Group(), m = ficha(b, i), l = aristas({ x0: -0.55, x1: 0, y0: 0, y1: 3.9, z0: -1, z1: 1 }, '#ff5a36', 0.05, 0.35); p.add(m, l); p.position.set(X(i), M.y, 0); p.m = m; p.l = l; g.add(p); F.push(p); }
    const p = malla([[caja(3.6, 2.4, 1.8, 146, M.y + 3, 0), '#3a3f47'], [caja(3, 0.4, 1.4, 146, M.y + 1.6, 0), '#8d949c'], [caja(0.5, 1.6, 0.5, 145, M.y + 0.8, 0), '#8d949c'], [caja(0.5, 1.6, 0.5, 147, M.y + 0.8, 0), '#8d949c'], [new T.TorusGeometry(1.3, 0.2, 8, 26).translate(145, M.y + 5.4, 0), '#e0a93b'], [new T.TorusGeometry(1.3, 0.2, 8, 26).translate(147.6, M.y + 5.4, 0), '#e0a93b'], [caja(0.9, 0.9, 1.6, 146, M.y + 3, -1.4), '#e0a93b'], [caja(0.3, 1.8, 0.3, 143.6, M.y + 2.6, 0, 0, 0.4), '#c8553d']]); g.add(p);
    const P = pantalla(17, 9.6, '/img/casos/super-8/la-nube.webp'); P.position.set(134, M.y + 9, -14); g.add(P, malla([[caja(17.8, 10.4, 0.3, 134, M.y + 9, -14.25), '#f7efdf'], [caja(0.5, 26, 0.5, 126, M.y - 4, -14.6), '#8a6238'], [caja(0.5, 26, 0.5, 142, M.y - 4, -14.6), '#8a6238']]));
    const t0 = i => 3.1 + i * 0.27, prende = t0(N) + 0.35;
    return { dura: prende + 3.6, modo: 'cine', foco: (t, angosto) => { const k = sube((t - 3) / (N * 0.27)), q = sube((t - prende - 0.2) / 1.2); return [M.x + 6 + k * 14 - q * (angosto ? 1 : 6), M.y + k * 0.5 + q * 5.4, -q * 9, 12 + k * 1.5 + q * 5]; }, reinicia() { F.forEach((f, i) => { const x = falta.includes(i); f.m.visible = !x; f.l.visible = x; f.rotation.z = 0; }); P.luz(0); }, anima(t, a, son) { falta.forEach((i, k) => { if (cruza(a, t, 0.9 + k * 0.45)) { F[i].m.visible = true; F[i].l.visible = false; son('ficha', k); } }); F.forEach((f, i) => { if (cruza(a, t, t0(i + 1))) son('ficha', i); f.rotation.z = -(Math.min(1, Math.max(0, (t - t0(i)) / 0.5)) ** 2) * (i < N - 1 ? 1.13 : 1.02); }); if (cruza(a, t, prende)) { son('prende'); } P.luz((t - prende) * 5); if (cruza(a, t, prende + 0.7)) son('fin'); } };
  },
  /* Tres monedas en el platillo y la cuenta cuadra. */
  'sgc'(g, M) {
    const G = new T.Group(); G.position.set(M.x + 4, M.y, M.z - 1); g.add(G); G.add(malla([[tubo(1.6, 2, 0.5, 0, 0.25, 0), '#8a6238'], [tubo(0.22, 0.3, 6.4, 0, 3.6, 0), '#e0b04a'], [bola(0.5, 0, 6.9, 0), '#e0b04a']])); const V = new T.Group(); V.position.y = 6.3; V.add(malla([[caja(8.4, 0.28, 0.3), '#e0b04a']])); G.add(V);
    const plat = () => { const p = malla([[tubo(1.5, 1.1, 0.35, 0, -3, 0), '#e0b04a'], [caja(0.05, 3, 0.05, -1.1, -1.5, 0, 0, -0.38), '#8d949c'], [caja(0.05, 3, 0.05, 1.1, -1.5, 0, 0, 0.38), '#8d949c']]); G.add(p); return p; }, A = plat(), B = plat(); B.add(malla([[caja(1.6, 0.5, 1.2, 0, -2.5, 0), '#4f8a5b'], [caja(1.5, 0.4, 1.1, 0.04, -2.5, 0.08), '#fffdf2'], [caja(1.6, 0.5, 1.2, 0, -2.02, 0, 0.2), '#c8553d']]));
    const Mo = [0, 1, 2].map(() => { const m = piezaSuelta('sgc'); m.rotation.x = Math.PI / 2; G.add(m); return m; }), P = pantalla(14, 7.9, '/img/casos/sgc/tablero.webp'); P.position.set(4.5, 6.2, -5.4); G.add(P, malla([[caja(14.8, 8.7, 0.3, 4.5, 6.2, -5.65), '#24242b'], [caja(5, 1.4, 0.5, 4.5, 1.4, -5.8), '#3a3f47']])); let inc = 0.3;
    const r = rotulo(3.4, 1.05); r.position.set(0, 8.3, 0); G.add(r);
    return { dura: 6.6, foco: (t, angosto) => { const q = sube((t - 3.8) / 1.4); return [M.x + 4 + q * (angosto ? 5 : 3), M.y + 2.4 + q * 1.2, M.z - 1, 13.5 + q * 1.5]; }, reinicia() { inc = 0.3; Mo.forEach(m => { m.visible = false; }); P.luz(0); r.visible = false; this.anima(0, 0, () => {}); }, anima(t, a, son) { const n = [1, 1.6, 2.2].filter(x => t > x + 0.35).length, meta = [0.3, 0.2, 0.1, 0][n]; inc += (meta - inc) * 0.09; V.rotation.z = -inc + (n === 3 ? Math.sin(t * 7) * 0.05 * Math.exp(-(t - 2.6) * 1.6) : 0); const s = Math.sin(V.rotation.z) * 4, c = Math.cos(V.rotation.z) * 4; A.position.set(-c, 6.3 - s, 0); B.position.set(c, 6.3 + s, 0); Mo.forEach((m, i) => { const x = 1 + i * 0.6, k = Math.max(0, Math.min(1, (t - x) / 0.35)); m.visible = t > x; m.position.set(A.position.x + (i - 1) * 0.35, A.position.y - 2.7 + i * 0.17 + (1 - k * k) * 6, (i - 1) * 0.15); if (cruza(a, t, x + 0.35)) son('ficha', i + 2); }); if (cruza(a, t, 3.4)) { r.visible = true; r.pon('CUADRA', '#9fe0ae'); son('abre'); } P.luz((t - 3.9) * 4); if (cruza(a, t, 3.9)) son('prende'); if (cruza(a, t, 4.6)) son('fin'); } };
  },
  /* El cartucho entra en la consola y el televisor despierta. */
  'modo-7'(g, M) {
    const G = new T.Group(); G.position.set(M.x + 4.5, M.y, M.z - 2.6); g.add(G); G.add(malla([[caja(6.4, 1.1, 4, 0, 0.55, 2.4), '#d8d4e4'], [caja(6.42, 0.3, 4.02, 0, 0.5, 2.4), '#7a4fd0'], [caja(2.4, 0.2, 0.7, 0, 1.12, 2.2), '#33302e'], [caja(0.9, 0.16, 0.5, -2.2, 1.16, 3.4), '#c8553d'], [caja(0.9, 0.16, 0.5, 2.2, 1.16, 3.4), '#8d949c'], [caja(12.4, 8.6, 3.4, 0, 5.4, -3), '#6a5a4a'], [caja(11, 7.4, 0.4, -0.3, 5.5, -1.3), '#24242b'], [caja(12, 1.1, 3, 0, 0.55, -3), '#8a6238'], [caja(0.12, 4, 0.12, -2, 11, -3, 0, 0.5), '#8d949c'], [caja(0.12, 4, 0.12, 2, 11, -3, 0, -0.5), '#8d949c']]));
    const P = pantalla(9.8, 6.2, '/img/casos/modo-7/consola.webp'); P.position.set(-0.3, 5.5, -1.04); G.add(P); const K = new T.Group(); G.add(K); const parte = [[caja(2.2, 0.7, 0.42, 0, 0.35, 0), '#4a4a55'], [caja(2.2, 0.8, 0.42, 0, 1.1, 0), '#4a4a55'], [caja(2.2, 0.7, 0.42, 0, 1.85, 0), '#4a4a55']].map(([q, c], i) => { const m = malla([[q, c], [caja(1.6, 0.5, 0.46, 0, 0.36 + i * 0.75, 0), ['#ffc52e', '#ff5a36', '#7a4fd0'][i]]], true); K.add(m); return m; });
    return { dura: 6.6, foco: t => { const q = sube((t - 3.2) / 1.2); return [M.x + 4.5, M.y + 1.4 + q * 2, M.z - 1.6, 11.5 + q * 1.4]; }, reinicia() { parte.forEach(p => { p.visible = false; }); K.position.set(0, 3, 2.2); P.luz(0); }, anima(t, a, son) { parte.forEach((p, i) => { const x = 0.9 + i * 0.4, k = sube((t - x) / 0.35); p.visible = t > x; p.position.x = (1 - k) * (i % 2 ? 6 : -6); if (cruza(a, t, x + 0.33)) son('doblez', i); }); const k = Math.max(0, Math.min(1, (t - 2.6) / 0.35)); K.position.y = 3 - k * k * 2.35; if (cruza(a, t, 2.95)) son('golpe'); if (cruza(a, t, 3.5)) son('prende'); P.luz((t - 3.5) * 3 - (t > 3.7 && t < 3.86 ? 0.5 : 0)); if (cruza(a, t, 4.4)) son('fin'); } };
  },
  /* Tres clips en la línea de tiempo y el video sale en el celular. */
  'avatar-studio'(g, M) {
    const G = new T.Group(); G.position.set(M.x + 5.8, M.y, M.z - 2.6); g.add(G); G.add(malla([[caja(10.4, 0.3, 3, -1.4, 0.15, 3.4), '#24242b'], [caja(10, 0.1, 2.5, -1.4, 0.34, 3.4), '#3d4450'], [caja(5, 9.2, 0.6, 3.2, 5.2, -2.4), '#24242b'], [caja(2.4, 0.7, 2, 3.2, 0.35, -2.2), '#8d949c']])); const L = ['semaforo', 'chernobil', 'tarjeta', 'camara'].map((n, i) => { const p = pantalla(4.4, 8.2, `/img/casos/avatar-studio/${n}.webp`); p.position.set(3.2, 5.3, -2.06 + i * 0.05); G.add(p); return p; });
    const clip = [0, 1, 2].map(i => { const m = malla([[caja(3, 0.34, 1.9), ['#ff5a36', '#ffc52e', '#7a4fd0'][i]], [caja(1.2, 0.4, 1.1), '#fff2dc']], true); G.add(m); return m; }), cab2 = malla([[caja(0.12, 1.5, 2.9), '#ffffff'], [cono(0.3, 0.5, 0, 0.9, 0, 4), '#ffffff']], true); G.add(cab2);
    return { dura: 7.4, foco: (t, angosto) => { const q = sube((t - 3) / 1.4); return [M.x + 4.2 + q * (angosto ? 5 : 3), M.y + 1.4 + q * 2, M.z - 1, 12.5]; }, reinicia() { clip.forEach(p => { p.visible = false; }); L.forEach(p => p.luz(0)); L.forEach((p, i) => { p.visible = !i; }); cab2.position.set(-6.2, 1, 3.4); }, anima(t, a, son) { clip.forEach((p, i) => { const x = 0.9 + i * 0.45, k = Math.max(0, Math.min(1, (t - x) / 0.3)); p.visible = t > x; p.position.set(-4.6 + i * 3.2, 0.55 + (1 - k * k) * 5, 3.4); if (cruza(a, t, x + 0.3)) son('pega'); }); const k = Math.max(0, Math.min(1, (t - 2.7) / 3.6)); cab2.position.x = -6.2 + k * 9.6; L.forEach((p, i) => { const x = 3 + i * 0.85; if (cruza(a, t, x)) son(i ? 'corta' : 'prende'); if (t > x) p.visible = true; p.luz((t - x) * 6); }); if (cruza(a, t, 5.7)) son('fin'); } };
  },
};
export function crearFinal(escena, sala) { const g = new T.Group(); escena.add(g); const f = FINAL[sala.id](g, sala.molde); f.reinicia(); f.quita = () => escena.remove(g); return f; }
