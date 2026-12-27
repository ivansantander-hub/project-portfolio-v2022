/**
 * El paisaje de la bajada: Santa Elena, la comuna, la avenida y el río con alumbrados.
 * Todo se dibuja con geometría y texturas hechas en código; no hay modelos externos.
 * Lo quieto va por trozos de vía (`TROZO` metros) con instancias, y solo se pinta lo cercano.
 */
import * as T from '../../vendor/three/three.module.min.js';
import { azar, mezcla, suave, tope } from './pista.js';

const TROZO = 160;
const M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), W = new T.Vector3(), C = new T.Color();

/* ── Piezas ───────────────────────────────────────────────────────────────── */
/** Une geometrías en una sola, cada una con su color. */
export function une(partes) {
  const pos = [], nor = [], col = [];
  for (const [g0, color, m] of partes) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    if (m) g.applyMatrix4(m);
    g.computeVertexNormals(); C.set(color);
    pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) col.push(C.r, C.g, C.b);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  return g;
}
export const en = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
export const caja = (x, y, z) => new T.BoxGeometry(x, y, z);
export const rollo = (r, h, n = 10, r2 = r) => new T.CylinderGeometry(r2, r, h, n);
const bola = (r, d = 1) => new T.IcosahedronGeometry(r, d), cono = (r, h, n = 7) => new T.ConeGeometry(r, h, n);

const PIEZAS = {
  pino: () => une([[rollo(0.18, 1.6, 6), '#5b3d28', en(0, 0.8, 0)], [cono(1.7, 3.2), '#2f6b45', en(0, 2.8, 0)], [cono(1.3, 2.7), '#397a4e', en(0, 4.4, 0)], [cono(0.85, 2.2), '#468a58', en(0, 5.9, 0)]]),
  arbol: () => une([[rollo(0.22, 2.6, 6, 0.16), '#6a4a31', en(0, 1.3, 0)], [bola(1.7), '#3f8a45', en(0, 3.6, 0, 0, 0, 0, 1, 0.85, 1)], [bola(1.2), '#56a050', en(1, 4.2, 0.4)], [bola(1.1), '#357a3d', en(-0.9, 4, -0.5)]]),
  guayacan: () => une([[rollo(0.2, 2.8, 6, 0.14), '#6b5240', en(0, 1.4, 0)], [bola(1.6), '#f7c325', en(0, 3.8, 0, 0, 0, 0, 1, 0.8, 1)], [bola(1.1), '#ffd84d', en(0.9, 4.4, 0.5)], [bola(1), '#e9ae12', en(-0.9, 4.1, -0.4)]]),
  flor: () => une([[new T.OctahedronGeometry(0.36), '#ffffff', en(0.1, 0.74, 0, 0.3, 0.4, 0.2)], [new T.OctahedronGeometry(0.28), '#ffffff', en(-0.28, 0.6, -0.12, 0.6)], [new T.ConeGeometry(0.4, 0.62, 5, 1, true), '#4d8a3f', en(0, 0.28, 0)]]),
  poste: () => une([[rollo(0.12, 8.2, 6, 0.08), '#8d8f94', en(0, 4.1, 0)], [caja(1.5, 0.1, 0.1), '#8d8f94', en(0.7, 8, 0)], [caja(0.7, 0.14, 0.3), '#d9dbe0', en(1.5, 7.95, 0)]]),
  posteluz: () => une([[rollo(0.15, 7.6, 6, 0.11), '#b4aca0', en(0, 3.8, 0)], [caja(1.9, 0.12, 0.12), '#a39a8d', en(0, 7.1, 0)], [caja(1.4, 0.1, 0.1), '#a39a8d', en(0, 6.6, 0)], [rollo(0.28, 0.8, 8), '#8f9aa0', en(0.3, 6, 0)]]),
  cerca: () => une([[caja(0.12, 1.1, 0.12), '#8a6a48', en(0, 0.5, 0)], [caja(0.07, 0.1, 4), '#9c7a55', en(0, 0.85, 0)], [caja(0.07, 0.1, 4), '#9c7a55', en(0, 0.45, 0)]]),
  baranda: () => une([[caja(0.12, 0.8, 0.12), '#a9afb8', en(0, 0.4, 0)], [caja(0.1, 0.3, 4.02), '#c5cbd3', en(0, 0.68, 0)]]),
  techo: () => une([[caja(1.09, 0.05, 1.12), '#ffffff', en(0, 0, 0)]]),
  tanque: () => une([[rollo(0.55, 1, 10, 0.62), '#23262b', en(0, 0.5, 0)], [rollo(0.4, 0.2, 10), '#111', en(0, 1.08, 0)]]),
  ropa: () => une([[caja(3.2, 0.02, 0.02), '#ddd', en(0, 1.6, 0)], [caja(0.6, 0.8, 0.03), '#ffffff', en(-1.1, 1.2, 0)], [caja(0.5, 0.6, 0.03), '#ff6d5a', en(-0.3, 1.3, 0)], [caja(0.6, 0.9, 0.03), '#4cb7e8', en(0.45, 1.15, 0)], [caja(0.45, 0.55, 0.03), '#ffd23f', en(1.15, 1.32, 0)]]),
  gradas: () => une(Array.from({ length: 9 }, (_, i) => [caja(0.55, 0.32, 1.7), i % 2 ? '#c9bfb0' : '#b9ae9e', en(i * 0.55, i * 0.3, 0)])),
  torre: () => une([[rollo(0.9, 1, 8), '#b8bcc2', en(0, 0.5, 0)], [rollo(0.55, 26, 8, 0.35), '#dfe3e8', en(0, 13, 0)], [caja(6, 0.5, 0.7), '#cfd4da', en(0, 26, 0)], [caja(0.5, 0.7, 3), '#5a6068', en(-2.8, 26.2, 0)], [caja(0.5, 0.7, 3), '#5a6068', en(2.8, 26.2, 0)]]),
  valla: () => une([[rollo(0.16, 5, 6), '#62676e', en(-2.4, 2.5, 0)], [rollo(0.16, 5, 6), '#62676e', en(2.4, 2.5, 0)], [caja(7.4, 4.75, 0.16), '#22252b', en(0, 5.6, -0.12)]]),
  arco: () => une([[caja(0.5, 7, 0.5), '#dfe3ea', en(-1, 3.5, 0)]]),
};

function fachada(tipo) {
  const c = document.createElement('canvas'), l = document.createElement('canvas'); c.width = c.height = l.width = l.height = 256;
  const g = c.getContext('2d'), e = l.getContext('2d'), r = azar(tipo * 77 + 5);
  g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); e.fillStyle = '#000'; e.fillRect(0, 0, 256, 256);
  if (tipo < 2) { /* ladrillo a la vista, con la viga de concreto que siempre queda esperando otro piso */
    for (let y = 0; y < 256; y += 12) for (let x = -20; x < 256; x += 26) { const k = 218 + r() * 37 | 0; g.fillStyle = `rgb(${k},${k - 6},${k - 10})`; g.fillRect(x + (y / 12 % 2) * 13, y, 24, 10); }
    g.fillStyle = '#cfcac4'; g.fillRect(0, 0, 256, 16); g.fillRect(0, 0, 12, 256); g.fillRect(244, 0, 12, 256);
  } else if (tipo === 3) { g.fillStyle = '#e8eaee'; g.fillRect(0, 0, 256, 10); }
  const vent = (x, y, w, h, on) => {
    g.fillStyle = '#efece6'; g.fillRect(x - 6, y - 6, w + 12, h + 12); g.fillStyle = '#33424f'; g.fillRect(x, y, w, h); g.fillStyle = '#5d7484'; g.fillRect(x, y, w, h * 0.38);
    g.fillStyle = '#efece6'; g.fillRect(x + w / 2 - 2, y, 4, h);
    if (on) { const q = e.createLinearGradient(0, y, 0, y + h), t = r() < 0.75 ? ['#ffd58a', '#ff9d42'] : ['#bfe6ff', '#5aa8e0']; q.addColorStop(0, t[0]); q.addColorStop(1, t[1]); e.fillStyle = q; e.fillRect(x, y, w, h); e.fillStyle = '#000'; e.fillRect(x + w / 2 - 2, y, 4, h); }
  };
  if (tipo === 0) { vent(34, 66, 62, 84, true); vent(158, 66, 62, 84, false); }
  else if (tipo === 1) { g.fillStyle = '#5a4636'; g.fillRect(34, 76, 66, 180); g.fillStyle = '#7a5f48'; g.fillRect(42, 86, 50, 74); vent(140, 72, 78, 76, true); g.fillStyle = '#8b8b8b'; for (let x = 146; x < 218; x += 12) g.fillRect(x, 72, 3, 76); }
  else if (tipo === 2) { vent(30, 60, 80, 92, true); vent(146, 60, 80, 92, true); g.fillStyle = '#ded7cc'; g.fillRect(18, 190, 220, 10); for (let x = 22; x < 236; x += 14) g.fillRect(x, 160, 4, 32); }
  else for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const on = r() < 0.55; g.fillStyle = '#42586a'; g.fillRect(14 + x * 60, 18 + y * 60, 46, 38); g.fillStyle = '#6f8ba0'; g.fillRect(14 + x * 60, 18 + y * 60, 46, 13); if (on) { e.fillStyle = r() < 0.7 ? '#ffc56e' : '#cdeaff'; e.fillRect(14 + x * 60, 18 + y * 60, 46, 38); } }
  const t = x => { const k = new T.CanvasTexture(x); k.colorSpace = T.SRGBColorSpace; k.anisotropy = 4; return k; };
  return new T.MeshLambertMaterial({ map: t(c), emissiveMap: t(l), emissive: '#ffffff', emissiveIntensity: 0 });
}
function bloque() { /* un piso de casa: los costados llevan la fachada y las tapas, un punto liso de la pared */
  const g = caja(1, 1, 1), u = g.attributes.uv; g.translate(0, 0.5, 0);
  for (let i = 8; i < 16; i++) u.setXY(i, 0.5, 0.97);
  return g;
}

function halo() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.85)'); q.addColorStop(0.4, 'rgba(255,255,255,.22)'); q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c);
}

/* ── La luz del recorrido: de la tarde a la noche ─────────────────────────── */
const HORAS = [
  /* p, cenit, medio, horizonte, niebla, sol, fuerza, cielo, suelo, ambiente, noche */
  [0, '#3f8fd0', '#8ec9ea', '#f3f0dc', '#d3e6e4', '#fff3d6', 2.7, '#cfe9ff', '#7a8a55', 1.35, 0],
  [0.24, '#3b83c9', '#a5cfe6', '#ffe6b8', '#e2dcc4', '#ffe2ae', 2.8, '#cfe2f5', '#8c7a55', 1.3, 0],
  [0.48, '#31589f', '#e79a7c', '#ffc46b', '#e8a878', '#ffb066', 2.5, '#e8b9a5', '#7d5748', 1.15, 0.25],
  [0.66, '#232b66', '#a3487f', '#ff7d58', '#8d4f76', '#ff8a63', 1.5, '#a878b0', '#4c3a55', 1.1, 0.75],
  [0.82, '#0c1238', '#2c2560', '#7a3d78', '#2c2553', '#93a6ff', 0.75, '#5b62a8', '#2c2747', 1.1, 1],
  [1, '#060a26', '#151a4a', '#40306e', '#1a1a42', '#93a6ff', 0.65, '#5a66b4', '#2b2850', 1.15, 1],
].map(h => h.map((v, i) => (typeof v === 'string' ? new T.Color(v) : v)));

export function crearMundo(escena, pista, calidad) {
  const r = azar(4), luces = [], trozos = [], N = Math.ceil((pista.largo + 260) / TROZO);
  const mat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), fach = [0, 1, 2, 3].map(fachada), geos = {}, B = bloque();
  const geo = n => (geos[n] ??= PIEZAS[n]());
  for (let i = 0; i < N; i++) { const g = new T.Group(); g.visible = false; escena.add(g); trozos.push({ g, m: {}, luz: [] }); }
  const tr = s => trozos[tope(Math.floor(s / TROZO), 0, N - 1)];
  const mete = (n, s, matriz, color = '#ffffff') => { const t = tr(s).m; (t[n] ??= []).push([matriz, new T.Color(color)]); };
  /** Una pieza en la pista: a `x` del eje, sobre el terreno, girada con la vía. */
  const planta = (n, s, x, o = {}) => {
    const h = (o.h ?? pista.terreno(s, x)) + (o.sube || 0); pista.punto(s, x, h, V); E.set(0, -pista.rumbo(s) + (o.gira || 0), 0); Q.setFromEuler(E);
    const k = o.k || 1; W.set(o.kx || k, o.ky || k, o.kz || k); mete(n, s, new T.Matrix4().compose(V.clone(), Q.clone(), W.clone()), o.color);
  };
  const luz = (s, x, h, color, t = 1) => { const p = pista.punto(s, x, h); C.set(color); tr(s).luz.push([p.x, p.y, p.z, C.r, C.g, C.b, t]); };

  /* ── Suelo y vía ── */
  const PASTO = ['#6fa04a', '#a58a68', '#7d9a58', '#5a6b62'].map(c => new T.Color(c)), ACERA = ['#7fae55', '#b9b2a6', '#c4beb2', '#8d93a5'].map(c => new T.Color(c));
  const asfalto = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d');
    g.fillStyle = '#6a6c72'; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 5200; i++) { const k = 88 + r() * 44 | 0; g.fillStyle = `rgba(${k},${k},${k + 6},.55)`; g.fillRect(r() * 256, r() * 512, 1.5 + r() * 2, 1.5 + r() * 2); }
    g.strokeStyle = 'rgba(52,53,60,.5)'; g.lineWidth = 1.5; for (let i = 0; i < 9; i++) { let x = r() * 256, y = r() * 512; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo(x += (r() - 0.5) * 26, y += r() * 22); g.stroke(); }
    g.fillStyle = '#e9e4d2'; g.fillRect(8, 0, 5, 512); g.fillRect(243, 0, 5, 512);
    g.fillStyle = '#f3b52b'; g.fillRect(125, 40, 6, 190); g.fillRect(125, 296, 6, 190);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
  })();
  const matVia = new T.MeshLambertMaterial({ map: asfalto }), matSuelo = new T.MeshLambertMaterial({ vertexColors: true });
  const LEJOS = [0, 0.02, 2.9, 3, 6, 11, 18, 27, 34, 40, 55, 88];
  for (let i = 0; i < N; i++) {
    const a = i * TROZO - (i ? 0 : 100), b = (i + 1) * TROZO, n = Math.round((b - a) / 4), via = [], uv = [], iv = [], su = [], co = [], is = [];
    for (let j = 0; j <= n; j++) {
      const s = a + j * 4, A = pista.ancho(s), w = pista.zonas(s);
      for (const x of [-A, 0, A]) { const p = pista.punto(s, x, 0.02); via.push(p.x, p.y, p.z); uv.push(x / A / 2 + 0.5, s / 14); }
      if (j < n) { const k = j * 3; for (const q of [0, 1]) iv.push(k + q, k + q + 1, k + q + 3, k + q + 1, k + q + 4, k + q + 3); }
      for (const l of [-1, 1]) LEJOS.forEach((d, q) => {
        const x = l * (A + d), h = q === 0 ? 0 : q < 3 ? 0.16 : pista.terreno(s, x), p = pista.punto(s, x, h); su.push(p.x, p.y, p.z);
        const L = q < 3 ? ACERA : PASTO; C.setRGB(0, 0, 0); for (let z = 0; z < 4; z++) { C.r += L[z].r * w[z]; C.g += L[z].g * w[z]; C.b += L[z].b * w[z]; }
        const k = q < 3 ? 1 : 0.86 + 0.26 * r(); co.push(C.r * k, C.g * k, C.b * k);
      });
      const F = LEJOS.length;
      if (j < n) for (const l of [0, 1]) for (let q = 0; q < F - 1; q++) { const k = (j * 2 + l) * F + q, m = k + F * 2; if (l) is.push(k, k + 1, m, k + 1, m + 1, m); else is.push(k, m, k + 1, k + 1, m, m + 1); }
    }
    const f = (p, idx, mt, extra) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); if (extra.uv) g.setAttribute('uv', new T.Float32BufferAttribute(extra.uv, 2)); if (extra.co) g.setAttribute('color', new T.Float32BufferAttribute(extra.co, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new T.Mesh(g, mt); m.receiveShadow = true; trozos[i].g.add(m); };
    f(via, iv, matVia, { uv }); f(su, is, matSuelo, { co });
  }

  /* ── Santa Elena: cultivos de flores, pinos y fincas ── */
  const FLORES = ['#ff5d8f', '#ffd23f', '#ffffff', '#b06be0', '#ff8a3c', '#f2385a'];
  const LADRILLO = ['#c9724a', '#b8623e', '#d58457', '#c06b48', '#a95a3a', '#d9936a'], PINTA = ['#f2c14e', '#59b3a8', '#e8734a', '#7a9fd6', '#e8e2d2', '#d96c8a', '#8fbf6a'], LATA = ['#a7adb3', '#8f979e', '#b98a6a', '#9aa7a5'];
  const casa = (s, x, pisos, o = {}) => {
    const an = o.an || 6.4, fo = o.fo || 6.6, h0 = pista.terreno(s, x), cara = (x > 0 ? -1 : 1) * Math.PI / 2, g = (o.gira || 0) + cara, alto = 2.75;
    let c = o.color || (r() < 0.68 ? LADRILLO[r() * 6 | 0] : PINTA[r() * 7 | 0]);
    planta('techo', s, x, { h: h0 - 2.12, gira: g, kx: an * 0.95, ky: 86, kz: fo, color: '#9c8a78' });
    for (let k = 0; k < pisos; k++) { if (k && r() < 0.3) c = r() < 0.6 ? LADRILLO[r() * 6 | 0] : PINTA[r() * 7 | 0]; planta('f' + (o.f ?? (k ? (r() < 0.45 ? 2 : 0) : 1)), s, x, { h: h0 + k * alto, gira: g, kx: an, ky: alto, kz: fo, color: c }); }
    planta('techo', s, x, { h: h0 + pisos * alto + 0.08, gira: g, kx: an, ky: 2.4, kz: fo, color: LATA[r() * 4 | 0] });
    if (!o.fino && r() < 0.35) planta('tanque', s, x + (r() - 0.5) * 2, { h: h0 + pisos * alto + 0.1, color: r() < 0.5 ? '#ffffff' : '#88b' });
    else if (!o.fino && r() < 0.22) planta('ropa', s, x, { h: h0 + pisos * alto + 0.1, gira: g });
  };
  for (let s = -60; s < pista.largo + 240; s += 4) {
    const z = pista.zona(s), A = pista.ancho(s), w = pista.zonas(s), i = Math.round(s / 4);
    if (z === 0) {
      for (const l of [-1, 1]) {
        planta('cerca', s, l * (A + 2.7));
        const surco = Math.floor((s + 400) / 44), cultivo = (surco * 7 + (l > 0 ? 3 : 0)) % 5 < 3;
        if (cultivo) for (let f = 0; f < 11; f++) for (let q = 0; q < 3; q++) planta('flor', s + q * 1.33, l * (A + 5 + f * 2.1), { k: 1.05 + r() * 0.5, gira: r() * 6, color: FLORES[(surco + (f >> 1) + (l > 0 ? 2 : 0)) % 6] });
        else if (r() < 0.55) planta('pino', s + r() * 3, l * (A + 5 + r() * 12), { k: 0.8 + r() * 0.7 });
        if (r() < 0.8) planta('pino', s + r() * 4, l * (A + 30 + r() * 40), { k: 1 + r() * 1.1 });
      }
      if (i % 24 === 8) casa(s, (i % 48 < 24 ? -1 : 1) * (A + 13), 1, { an: 10, fo: 7, color: '#fbf7ee', fino: 1 });
    } else if (z === 1) {
      if (i % 2 === 0) for (const l of [-1, 1]) for (let f = 0; f < 6; f++) { if (r() < (f ? 0.14 : 0.07)) { if (f < 2) planta('arbol', s, l * (A + 6 + f * 9), { k: 0.7 + r() * 0.4 }); continue; } casa(s + (r() - 0.5) * 1.2, l * (A + 6.6 + f * 9.2 + r() * 1.4), 1 + (r() * (f ? 3.2 : 2.6) | 0), { an: 6.2 + r() * 1.5, gira: (r() - 0.5) * 0.12 }); }
      if (i % 8 === 0) { const l = i % 16 ? 1 : -1; planta('posteluz', s, l * (A + 2.2)); luz(s, l * (A + 1.2), 6.4, '#ffb95e', 2.4); }
      if (i % 11 === 4) for (const l of [-1, 1]) planta('gradas', s, l * (A + 3.4), { gira: l > 0 ? 0 : Math.PI, h: 0.1 });
    } else {
      const rio = z === 3;
      if (i % 3 === 0) for (const l of rio ? [-1] : [-1, 1]) planta(r() < 0.4 ? 'guayacan' : 'arbol', s, l * (A + 2.1), { k: 0.85 + r() * 0.4 });
      if (i % 7 === 0) for (const l of [-1, 1]) { planta('poste', s, l * (A + 0.9), { gira: l > 0 ? Math.PI : 0 }); luz(s, l * (A - 0.6), 7.7, '#ffd9a0', 3); }
      if (!rio && w[0] < 0.1) for (const l of [-1, 1]) planta('baranda', s, l * (A + 3.1));
      if (rio) planta('baranda', s, A + 7.4, { h: 0.1 });
      if (i % 4 === 0) for (const l of [-1, 1]) for (const d of rio && l > 0 ? [48, 64] : [13, 29, 50]) { if (r() < 0.24) continue; const x = l * (A + d + r() * 4), n = 2 + (r() * (rio ? 6 : 4) | 0), an = 10 + r() * 3, h0 = pista.terreno(s, x) - 2; planta('f3', s, x, { h: h0, gira: Math.PI / 2 * l, kx: an, ky: n * 5.6 + 2, kz: an, color: ['#e9dfd0', '#d8a07a', '#cfd6de', '#c98362', '#f1ead9', '#aebccb'][r() * 6 | 0] }); for (let k = 2; k <= n; k += 2) if (r() < 0.5) luz(s, x - l * (an / 2 + 0.3), h0 + k * 5.4, r() < 0.7 ? '#ffc777' : '#a9d8ff', 1.4); }
    }
  }

  /* ── Alumbrados: figuras de luz sobre la vía, en los árboles y en el río ── */
  const NAV = ['#ff3b5c', '#ffd23f', '#35e07a', '#39b8ff', '#ff6bd6', '#ff9a2e'];
  const z3 = pista.largo * 0.795;
  for (let s = z3, i = 0; s < pista.meta - 24; s += 38, i++) {
    const A = pista.ancho(s) + 1, col = NAV[i % 6], c2 = NAV[(i + 2) % 6];
    for (let k = 0; k <= 46; k++) { const a = Math.PI * k / 46; luz(s, -Math.cos(a) * A, 1 + Math.sin(a) * 8.4, k % 2 ? col : c2, 1.25); luz(s, -Math.cos(a) * (A - 1), 1 + Math.sin(a) * 7.2, col, 0.8); }
    for (let p = 0; p < 6; p++) for (let k = 0; k < 9; k++) { const a = p * Math.PI / 3, b = k / 8, q = Math.sin(b * Math.PI) * 0.5; for (const l of [-1, 1]) luz(s, Math.cos(a + l * q) * b * 2.3, 11.4 + Math.sin(a + l * q) * b * 2.3, k > 6 ? '#fff' : NAV[(i + p) % 2 ? 1 : 4], 0.9); }
    planta('arco', s, -A + 1, { h: 0 }); planta('arco', s, A + 1, { h: 0 });
  }
  for (let s = z3; s < pista.largo + 200; s += 6) {
    const A = pista.ancho(s);
    for (let k = 0; k < 16; k++) { const a = k * 2.4; luz(s, -(A + 2.1) + Math.cos(a) * (1.8 - k * 0.07), 2.6 + k * 0.17, NAV[(k + (s | 0)) % 6], 0.7); }
    for (let k = 0; k < 7; k++) { luz(s + r() * 6, A + 13 + r() * 26, -4.3, NAV[r() * 6 | 0], 0.9 + r()); }
    if ((s / 6 | 0) % 7 === 0) for (let k = 0; k < 34; k++) { const a = k / 34 * Math.PI * 2, x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); luz(s, A + 26 + x * 0.42, 3 + y * 0.42, NAV[(s / 42 | 0) % 6], 1.4); }
  }
  { /* el río */
    const p = [], ix = []; let n = 0;
    for (let s = pista.largo * 0.77; s < pista.largo + 240; s += 4, n++) { const A = pista.ancho(s); for (const d of [9, 42]) { const q = pista.punto(s, A + d, -4.5); p.push(q.x, q.y, q.z); } if (n) { const k = n * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
    escena.add(new T.Mesh(g, new T.MeshPhongMaterial({ color: '#14204e', emissive: '#0b1238', specular: '#8f7bd8', shininess: 40 })));
  }

  /* ── Instancias ── */
  const caras = n => (/^f\d/.test(n) ? [B, fach[+n[1]]] : [geo(n), mat]);
  for (const t of trozos) {
    for (const n in t.m) {
      const L = t.m[n], [g, m] = caras(n), I = new T.InstancedMesh(g, m, L.length);
      L.forEach(([a, c], i) => { I.setMatrixAt(i, a); I.setColorAt(i, c); });
      I.castShadow = !/flor|cerca/.test(n); I.receiveShadow = /^f\d|techo/.test(n); I.computeBoundingSphere(); t.g.add(I);
    }
    delete t.m;
  }
  const HALO = halo(), matLuz = new T.ShaderMaterial({
    uniforms: { mapa: { value: HALO }, noche: { value: 0 }, alto: { value: 800 }, t: { value: 0 }, niebla: { value: 300 } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: 'attribute float tam;attribute vec3 color;varying vec3 c;varying float f;uniform float alto,t,niebla;void main(){vec4 m=modelViewMatrix*vec4(position,1.);c=color*(.8+.2*sin(t*5.+position.x*3.+position.z*2.));f=clamp(1.-(-m.z)/niebla,0.,1.);gl_PointSize=clamp(tam*alto/(-m.z),1.5,80.);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform sampler2D mapa;uniform float noche;varying vec3 c;varying float f;void main(){float a=texture2D(mapa,gl_PointCoord).a;gl_FragColor=vec4((c+a*a*.5)*a*noche*f,1.);}',
  });
  for (const t of trozos) if (t.luz.length) {
    const L = t.luz, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(L.flatMap(l => l.slice(0, 3)), 3)); g.setAttribute('color', new T.Float32BufferAttribute(L.flatMap(l => l.slice(3, 6)), 3)); g.setAttribute('tam', new T.Float32BufferAttribute(L.map(l => l[6] * 0.55), 1));
    t.g.add(new T.Points(g, matLuz));
  }

  /* ── Metrocable ── */
  const cabinas = [], a0 = pista.largo * 0.27, a1 = pista.largo * 0.52, torres = [];
  for (let s = a0; s <= a1; s += (a1 - a0) / 6) { const p = pista.punto(s, -10, pista.terreno(s, -10)); torres.push(new T.Vector3(p.x, p.y + 26, p.z)); planta0('torre', p, pista.rumbo(s)); }
  function planta0(n, p, g) { const m = new T.Mesh(geo(n), mat); m.position.set(p.x, p.y, p.z); m.rotation.y = -g; m.castShadow = true; escena.add(m); }
  const cable = new T.LineBasicMaterial({ color: '#30343a' }), eje = torres.slice(1).map((b, i) => [torres[i], b]);
  for (const [a, b] of eje) for (const l of [-2.8, 2.8]) { const d = new T.Vector3().subVectors(b, a), n = new T.Vector3(-d.z, 0, d.x).normalize().multiplyScalar(l), P = []; for (let k = 0; k <= 12; k++) { const f = k / 12; P.push(new T.Vector3().lerpVectors(a, b, f).add(n).setY(mezcla(a.y, b.y, f) - Math.sin(f * Math.PI) * 3)); } escena.add(new T.Line(new T.BufferGeometry().setFromPoints(P), cable)); }
  const gCab = une([[caja(1.9, 1.9, 2.3), '#e7ebef', en(0, -3, 0)], [caja(1.94, 0.8, 2.34), '#2d3a46', en(0, -2.75, 0)], [caja(1.96, 0.25, 2.36), '#2fa84f', en(0, -3.6, 0)], [caja(0.1, 2.1, 0.1), '#555', en(0, -1, 0)]]);
  for (let i = 0; i < 18; i++) { const m = new T.Mesh(gCab, mat); m.castShadow = true; escena.add(m); cabinas.push([m, i / 18]); }

  /* ── Vallas con la captura de cada proyecto ── */
  const vallas = pista.proyectos.map((p, i) => {
    const s = pista.cosas.find(c => c.tipo === 'ficha' && c.proyecto === i).s + 26, l = i % 2 ? 1 : -1, x = l * (pista.ancho(s) + 4.4), g = new T.Group(), q = pista.punto(s, x, Math.max(0, pista.terreno(s, x)));
    g.position.set(q.x, q.y, q.z); g.rotation.y = -pista.rumbo(s) - l * 0.32; const cuerpo = new T.Mesh(geo('valla'), mat); cuerpo.castShadow = true; g.add(cuerpo);
    const lienzo = document.createElement('canvas'); lienzo.width = 640; lienzo.height = 400; const t = new T.CanvasTexture(lienzo); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    const m = new T.Mesh(new T.PlaneGeometry(7, 4.375), new T.MeshBasicMaterial({ map: t, fog: true })); m.position.set(0, 5.6, 0); g.add(m); escena.add(g); g.visible = false;
    return { g, s, lienzo, t, p, i };
  });
  async function pintaVallas(color) {
    for (const v of vallas) {
      const g = v.lienzo.getContext('2d'); g.fillStyle = '#10131a'; g.fillRect(0, 0, 640, 400);
      try { const im = new Image(); im.src = v.p.img; await im.decode(); const k = Math.max(640 / im.width, 318 / im.height); g.save(); g.beginPath(); g.rect(0, 0, 640, 318); g.clip(); g.drawImage(im, 320 - im.width * k / 2, im.height > im.width ? -40 : 0, im.width * k, im.height * k); g.restore(); } catch (e) { /* sin foto queda el nombre */ }
      g.fillStyle = color(v.i); g.fillRect(0, 318, 640, 82); g.fillStyle = '#16120c'; let z = 52; do g.font = `${z}px Bungee, sans-serif`; while (g.measureText(v.p.short.toUpperCase()).width > 600 && --z > 20);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v.p.short.toUpperCase(), 320, 362); v.t.needsUpdate = true;
    }
  }

  /* ── Cielo, montañas y sol ── */
  const cielo = new T.Mesh(new T.SphereGeometry(1500, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() }, c: { value: new T.Color() }, noche: { value: 0 } },
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 d;uniform vec3 a,b,c;uniform float noche;float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.9,78.2,37.7)))*43758.5);}void main(){float y=d.y;vec3 k=mix(c,b,smoothstep(-.02,.2,y));k=mix(k,a,smoothstep(.15,.62,y));float e=step(.9972,h(d*190.))*smoothstep(.12,.4,y)*noche;gl_FragColor=vec4(k+e*.85,1.);\n#include <colorspace_fragment>\n}',
  }));
  escena.add(cielo);
  const lomas = [[1180, 250, 9, 0.62], [820, 150, 21, 0.34]].map(([R, H, sem, f]) => {
    const q = azar(sem), p = [], ix = [], n = 120, F = Array.from({ length: 5 }, () => [1 + (q() * 9 | 0), q() * 7, q()]);
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, h = H * (0.62 + 0.13 * F.reduce((s, [k, o, m]) => s + Math.sin(a * k + o) * m, 0)); p.push(Math.sin(a) * R, -420, -Math.cos(a) * R, Math.sin(a) * R, h, -Math.cos(a) * R); if (i) { const k = i * 2; ix.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix);
    const m = new T.Mesh(g, new T.MeshBasicMaterial({ fog: false, side: T.DoubleSide })); m.f = f; m.renderOrder = -1; escena.add(m);
    const L = [], K = []; for (let i = 0; i < 900; i++) { const j = q() * n | 0, a = (j + q()) / n * Math.PI * 2, h = p[j * 6 + 4]; L.push(Math.sin(a) * (R - 12), mezcla(-90, h * 0.8, q() ** 1.4), -Math.cos(a) * (R - 12)); C.set(q() < 0.75 ? '#ffc27a' : '#dfeaff'); K.push(C.r, C.g, C.b); }
    const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(L, 3)); lg.setAttribute('color', new T.Float32BufferAttribute(K, 3));
    const pt = new T.Points(lg, new T.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, fog: false, depthWrite: false })); m.add(pt); m.pt = pt; return m;
  });
  const sol = new T.Sprite(new T.SpriteMaterial({ map: HALO, fog: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); sol.scale.setScalar(620); escena.add(sol);

  const niebla = escena.fog = new T.Fog('#fff', 60, 330), hemi = new T.HemisphereLight(), dir = new T.DirectionalLight(); escena.add(hemi, dir, dir.target);
  dir.castShadow = true; dir.shadow.mapSize.setScalar(calidad.sombra); Object.assign(dir.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 1, far: 190 }); dir.shadow.bias = -0.0006; dir.shadow.normalBias = 0.06;
  const haciaSol = new T.Vector3();

  return {
    pintaVallas, HALO, dir,
    /** Pone la hora del día y enseña solo lo que está cerca de `s`. */
    mueve(s, cam, t, alto) {
      const p = tope(s / pista.meta, 0, 1); let i = 0; while (i < HORAS.length - 2 && p > HORAS[i + 1][0]) i++;
      const a = HORAS[i], b = HORAS[i + 1], f = suave(a[0], b[0], p), col = (o, k) => o.copy(a[k]).lerp(b[k], f), noche = mezcla(a[10], b[10], f);
      const u = cielo.material.uniforms; col(u.a.value, 1); col(u.b.value, 2); col(u.c.value, 3); u.noche.value = noche; col(niebla.color, 4); col(dir.color, 5); dir.intensity = mezcla(a[6], b[6], f); col(hemi.color, 7); col(hemi.groundColor, 8); hemi.intensity = mezcla(a[9], b[9], f);
      niebla.near = mezcla(50, 80, noche); niebla.far = mezcla(300, 360, noche);
      cielo.position.copy(cam.position);
      lomas.forEach(m => { m.position.set(cam.position.x, cam.position.y - 40 + p * 70, cam.position.z); m.material.color.copy(u.c.value).lerp(u.b.value, 0.5).lerp(C.set('#20304a'), m.f * 0.55 + noche * 0.32); m.pt.material.opacity = noche * 0.9; });
      haciaSol.set(-0.55, mezcla(0.85, 0.34, suave(0, 0.6, p)), -0.75).normalize(); if (noche > 0.9) haciaSol.set(0.4, 0.9, -0.3).normalize();
      sol.position.copy(cam.position).addScaledVector(V.set(-0.55, mezcla(0.42, -0.06, suave(0, 0.62, p)), -0.75).normalize(), 1100); sol.material.color.copy(dir.color); sol.material.opacity = (1 - suave(0.55, 0.75, p)) * 0.95;
      const c = pista.punto(s + 16, 0, 0, W); dir.target.position.copy(c); dir.position.copy(c).addScaledVector(haciaSol, 95);
      fach.forEach(m => { m.emissiveIntensity = noche * 0.95; }); const L = matLuz.uniforms; L.noche.value = noche; L.alto.value = alto; L.t.value = t; L.niebla.value = niebla.far * 1.15;
      trozos.forEach((q, k) => { const d = k * TROZO - s; q.g.visible = d < niebla.far + 20 && d > -TROZO - 40; });
      vallas.forEach(v => { v.g.visible = v.s > s - 20 && v.s < s + 320; });
      for (const [m, o] of cabinas) { let q = (o + t * 0.004) % 1, l = 1; q *= 2; if (q > 1) { q = 2 - q; l = -1; } const k = Math.min(q * eje.length, eje.length - 0.001), e = eje[k | 0], g = k % 1; V.subVectors(e[1], e[0]); m.rotation.y = Math.atan2(V.x, V.z); W.set(-V.z, 0, V.x).normalize().multiplyScalar(2.8 * l); m.position.lerpVectors(e[0], e[1], g).add(W); m.position.y -= Math.sin(g * Math.PI) * 3; m.visible = m.position.distanceTo(cam.position) < 420; }
    },
  };
}
