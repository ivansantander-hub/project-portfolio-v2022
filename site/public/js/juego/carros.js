/** Los carritos de rodillos, sus pilotos y todo lo que uno se encuentra en la vía. */
import * as T from '../../vendor/three/three.module.min.js';
import { une, en, caja, rollo } from './mundo.js';

const bola = (r, d = 1) => new T.IcosahedronGeometry(r, d), mat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const malla = p => { const m = new T.Mesh(une(p), mat); m.castShadow = true; return m; };
const G = Math.PI / 2;

const CABEZAS = {
  casco: c => [[bola(0.24, 2), c, en(0, 0.05, 0)], [caja(0.36, 0.16, 0.2), '#1b2a3a', en(0, 0.03, -0.14)], [caja(0.08, 0.1, 0.46), '#fff', en(0, 0.23, 0)]],
  bug: () => [[bola(0.27, 1), '#7ddc3a', en(0, 0.05, 0)], [bola(0.09), '#fff', en(-0.12, 0.12, -0.2)], [bola(0.09), '#fff', en(0.12, 0.12, -0.2)], [bola(0.045), '#111', en(-0.12, 0.12, -0.28)], [bola(0.045), '#111', en(0.12, 0.12, -0.28)], [rollo(0.02, 0.34, 4), '#3b7a16', en(-0.13, 0.42, 0, 0, 0, 0.35)], [rollo(0.02, 0.34, 4), '#3b7a16', en(0.13, 0.42, 0, 0, 0, -0.35)]],
  legado: () => [[caja(0.56, 0.46, 0.46), '#d8cfb4', en(0, 0.1, 0.04)], [caja(0.42, 0.3, 0.05), '#0c2b16', en(0, 0.12, -0.2)], [caja(0.24, 0.04, 0.06), '#3dff7c', en(-0.05, 0.17, -0.215)], [caja(0.3, 0.04, 0.06), '#3dff7c', en(-0.02, 0.08, -0.215)]],
  reunion: () => [[caja(0.54, 0.56, 0.14), '#ffffff', en(0, 0.12, 0)], [caja(0.56, 0.16, 0.16), '#e8453c', en(0, 0.35, 0)], ...[0, 1, 2, 3, 4, 5].map(i => [caja(0.1, 0.08, 0.16), i === 4 ? '#e8453c' : '#aeb6c2', en(-0.15 + (i % 3) * 0.15, 0.14 - (i / 3 | 0) * 0.14, 0)])],
  excel: () => [[caja(0.52, 0.52, 0.16), '#1f7a45', en(0, 0.1, 0)], [caja(0.4, 0.4, 0.18), '#fff', en(0, 0.1, 0)], [caja(0.42, 0.04, 0.19), '#1f7a45', en(0, 0.16, 0)], [caja(0.42, 0.04, 0.19), '#1f7a45', en(0, 0.03, 0)], [caja(0.04, 0.4, 0.19), '#1f7a45', en(0, 0.1, 0)]],
  viernes: () => [[bola(0.23, 2), '#e9b48c', en(0, 0.03, 0)], [caja(0.4, 0.11, 0.1), '#111', en(0, 0.07, -0.19)], [rollo(0.44, 0.05, 14), '#f0d690', en(0, 0.18, 0)], [rollo(0.24, 0.2, 12, 0.18), '#f0d690', en(0, 0.29, 0)], [rollo(0.25, 0.06, 12), '#e8453c', en(0, 0.22, 0)]],
};

/** Un carrito: tabla, cuatro balineras, eje delantero con cuerda y alguien encima. */
export function crearCarrito({ tabla = '#c98f4e', ropa = '#ffcf33', cabeza = 'casco', color = '#ff5a36' } = {}) {
  const g = new T.Group(), cuerpo = new T.Group(), eje = new T.Group(), piloto = new T.Group(), ruedas = [];
  cuerpo.add(malla([[caja(0.78, 0.07, 1.75), tabla, en(0, 0.3, 0.1)], [caja(0.8, 0.075, 0.16), color, en(0, 0.302, 0.8)], [caja(0.8, 0.075, 0.1), color, en(0, 0.302, 0.55)], [caja(0.16, 0.1, 0.9), '#8c5f33', en(0, 0.27, -1)], [caja(1.12, 0.1, 0.14), '#8c5f33', en(0, 0.22, 0.72)], [caja(0.74, 0.36, 0.06), color, en(0, 0.5, 0.94, -0.2)]]));
  eje.position.set(0, 0.2, -1.3); eje.add(malla([[caja(1.16, 0.1, 0.16), '#8c5f33'], [rollo(0.025, 0.4, 5), '#eee', en(-0.42, 0.1, 0.12, 0.9)], [rollo(0.025, 0.4, 5), '#eee', en(0.42, 0.1, 0.12, 0.9)]])); cuerpo.add(eje);
  const rod = () => { const r = malla([[rollo(0.17, 0.12, 14), '#c9d1da', en(0, 0, 0, 0, 0, G)], [rollo(0.1, 0.14, 8), '#39414b', en(0, 0, 0, 0, 0, G)], [caja(0.145, 0.28, 0.05), '#8b949f']]); ruedas.push(r); return r; };
  for (const x of [-0.62, 0.62]) { const a = rod(); a.position.set(x, -0.02, 0); eje.add(a); const b = rod(); b.position.set(x, 0.18, 0.72); cuerpo.add(b); }
  piloto.position.set(0, 0.34, 0.42);
  piloto.add(malla([
    [caja(0.42, 0.58, 0.3), ropa, en(0, 0.36, 0, 0.18)], [caja(0.4, 0.2, 0.34), '#2c3e66', en(0, 0.08, -0.04)],
    [caja(0.17, 0.17, 0.72), '#2c3e66', en(-0.15, 0.17, -0.42, 0.28)], [caja(0.17, 0.17, 0.72), '#2c3e66', en(0.15, 0.17, -0.42, 0.28)],
    [caja(0.15, 0.15, 0.6), '#34487a', en(-0.17, 0.13, -1, -0.34)], [caja(0.15, 0.15, 0.6), '#34487a', en(0.17, 0.13, -1, -0.34)],
    [caja(0.17, 0.26, 0.14), '#f4f4f4', en(-0.19, 0.08, -1.32)], [caja(0.17, 0.26, 0.14), '#f4f4f4', en(0.19, 0.08, -1.32)],
    [caja(0.12, 0.12, 0.62), ropa, en(-0.29, 0.42, -0.32, 0.5)], [caja(0.12, 0.12, 0.62), ropa, en(0.29, 0.42, -0.32, 0.5)], [bola(0.09), '#d99a6c', en(-0.27, 0.26, -0.6)], [bola(0.09), '#d99a6c', en(0.27, 0.26, -0.6)],
  ]));
  const cab = malla(CABEZAS[cabeza](color)); cab.position.set(0, 0.88, -0.03); piloto.add(cab); cuerpo.add(piloto); g.add(cuerpo);
  return { g, cuerpo, eje, piloto, cab, ruedas };
}

export function letrero(texto, color = '#fff') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 80; const g = c.getContext('2d'); g.font = '40px Bungee, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 10; g.strokeStyle = '#15121c'; g.lineJoin = 'round'; g.strokeText(texto, 256, 42); g.fillStyle = color; g.fillText(texto, 256, 42);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false, fog: false })); s.scale.set(3.6, 0.56, 1); return s;
}

const rueda2 = (x, y, z, r = 0.34) => [rollo(r, 0.24, 12), '#1b1c20', en(x, y, z, 0, 0, G)];
const FORMAS = {
  vaca: () => [[caja(0.9, 0.85, 1.7), '#f6f1e8', en(0, 1.05, 0)], [caja(0.92, 0.5, 0.6), '#2b2320', en(0.01, 1.2, 0.3)], [caja(0.92, 0.35, 0.4), '#2b2320', en(-0.01, 0.95, -0.55)], [caja(0.46, 0.46, 0.6), '#2b2320', en(0, 1.45, -1.1)], [caja(0.36, 0.26, 0.2), '#e9b3a2', en(0, 1.34, -1.45)], [caja(0.8, 0.09, 0.1), '#e8e0c8', en(0, 1.72, -1.05)], ...[[-0.3, 0.6], [0.3, 0.6], [-0.3, -0.6], [0.3, -0.6]].map(([x, z]) => [caja(0.2, 0.7, 0.2), '#efe8da', en(x, 0.35, z)])],
  piedra: () => [[bola(0.75, 1), '#8b8a86', en(0, 0.35, 0, 0.4, 0.3, 0, 1, 0.8, 0.9)], [bola(0.4, 1), '#9b9994', en(0.55, 0.2, 0.3)]],
  hueco: () => [[rollo(0.95, 0.05, 11), '#26262b', en(0, 0.03, 0, 0, 0, 0, 1, 1, 0.8)], [rollo(1.12, 0.03, 11), '#4b4b52', en(0, 0.02, 0, 0, 0, 0, 1, 1, 0.82)], [rollo(0.04, 1.5, 5), '#7a5a38', en(0.2, 0.7, 0, 0, 0, 0.2)], [caja(0.4, 0.3, 0.03), '#ff4a2e', en(0.36, 1.35, 0, 0, 0, 0.2)]],
  moto: () => [rueda2(0, 0.34, 0.62), rueda2(0, 0.34, -0.62), [caja(0.26, 0.36, 0.9), '#e23b3b', en(0, 0.72, 0)], [caja(0.7, 0.06, 0.08), '#333', en(0, 1.08, -0.42)], [caja(0.4, 0.62, 0.3), '#2f6fd0', en(0, 1.2, 0.2, -0.15)], [bola(0.22, 1), '#f1f1f1', en(0, 1.66, 0.12)], [caja(0.5, 0.46, 0.46), '#ff7a1a', en(0, 1.14, 0.72)], [caja(0.16, 0.1, 0.06), '#ff2a2a', en(0, 0.86, 0.96)]],
  bus: () => [[caja(2.4, 2.3, 8), '#f4f1e6', en(0, 1.65, 0)], [caja(2.44, 0.42, 8.04), '#1f9d55', en(0, 1.02, 0)], [caja(2.44, 0.12, 8.04), '#f3b52b', en(0, 1.32, 0)], [caja(2.45, 0.72, 7), '#22303c', en(0, 2.1, 0)], [caja(2.1, 0.8, 0.1), '#22303c', en(0, 2.05, 4)], [caja(1.5, 0.26, 0.1), '#ffb52e', en(0, 2.62, 4.01)], [caja(0.4, 0.22, 0.1), '#ff2a2a', en(-0.9, 0.85, 4.02)], [caja(0.4, 0.22, 0.1), '#ff2a2a', en(0.9, 0.85, 4.02)], ...[[-1.1, 2.6], [1.1, 2.6], [-1.1, -2.6], [1.1, -2.6]].map(([x, z]) => rueda2(x, 0.48, z, 0.48))],
  caneca: () => [[rollo(0.42, 1.1, 10, 0.5), '#2f8f63', en(0, 0.55, 0)], [rollo(0.54, 0.12, 10), '#23704c', en(0, 1.14, 0)], [bola(0.3), '#1c1c22', en(0.55, 0.22, 0.2)]],
  taxi: () => [[caja(1.75, 0.6, 3.9), '#ffcb05', en(0, 0.66, 0)], [caja(1.5, 0.58, 2), '#1f2933', en(0, 1.2, 0.15)], [caja(1.4, 0.1, 1.8), '#ffcb05', en(0, 1.5, 0.15)], [caja(0.6, 0.2, 0.22), '#fff', en(0, 1.64, 0.1)], [caja(0.36, 0.18, 0.06), '#ff2a2a', en(-0.62, 0.78, 1.96)], [caja(0.36, 0.18, 0.06), '#ff2a2a', en(0.62, 0.78, 1.96)], ...[[-0.8, 1.2], [0.8, 1.2], [-0.8, -1.2], [0.8, -1.2]].map(([x, z]) => rueda2(x, 0.34, z))],
  cono: () => [[new T.ConeGeometry(0.3, 0.85, 10), '#ff6a1f', en(0, 0.46, 0)], [rollo(0.2, 0.16, 10, 0.15), '#fff', en(0, 0.48, 0)], [caja(0.66, 0.07, 0.66), '#e35511', en(0, 0.04, 0)]],
  valla: () => [...[-1, -0.5, 0, 0.5, 1].map((x, i) => [caja(0.5, 0.34, 0.08), i % 2 ? '#fff' : '#ff5a1f', en(x, 0.9, 0)]), [caja(0.1, 1.1, 0.5), '#666', en(-1, 0.5, 0)], [caja(0.1, 1.1, 0.5), '#666', en(1, 0.5, 0)]],
  rampa: () => [0, 1, 2, 3, 4, 5].map(i => [caja(2.9, 0.09, 0.92), i % 2 ? '#e7b266' : '#c98f4e', en(0, 0.1 + i * 0.2, 2.2 - i * 0.88, 0.22)]).concat([[caja(0.18, 1.1, 0.18), '#7a5230', en(-1.3, 0.55, -2.2)], [caja(0.18, 1.1, 0.18), '#7a5230', en(1.3, 0.55, -2.2)], [caja(0.5, 0.05, 1.2), '#ff4a2e', en(-0.5, 0.75, -0.1, 0.22, 0.6)], [caja(0.5, 0.05, 1.2), '#ff4a2e', en(0.5, 0.75, -0.1, 0.22, -0.6)]]),
  tinto: () => [[rollo(0.26, 0.5, 10, 0.34), '#fff', en(0, 0, 0)], [rollo(0.3, 0.05, 10), '#3a2012', en(0, 0.235, 0)], [caja(0.14, 0.26, 0.08), '#fff', en(0.38, 0, 0)], [rollo(0.48, 0.05, 12), '#ff5a36', en(0, -0.28, 0)]],
  gallina: () => [[bola(0.3, 1), '#fff7ea', en(0, 0.35, 0, 0, 0, 0, 0.9, 0.9, 1.2)], [bola(0.16, 1), '#fff7ea', en(0, 0.7, -0.26)], [caja(0.05, 0.14, 0.14), '#e8352e', en(0, 0.86, -0.26)], [new T.ConeGeometry(0.06, 0.16, 5), '#f5a623', en(0, 0.7, -0.45, -G)], [caja(0.08, 0.34, 0.2), '#efe2c8', en(0, 0.5, 0.36, 0.5)]],
};
const geo = {};
export function crearCosa(tipo) { const m = new T.Mesh((geo[tipo] ??= une(FORMAS[tipo]())), mat); m.castShadow = true; return m; }

/** La ficha de un proyecto: un disco con su inicial, un aro y una columna de luz para verla de lejos. */
export function crearFicha(letra, color, HALO) {
  const g = new T.Group(), c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = color; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.lineWidth = 10; x.strokeStyle = '#fff'; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke(); x.fillStyle = '#fff'; x.font = '136px Bungee, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(letra, 128, 136);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const cara = new T.MeshBasicMaterial({ map: t, toneMapped: false }), canto = new T.MeshBasicMaterial({ color: '#fff' }), d = new T.Mesh(rollo(0.85, 0.16, 28), [canto, cara, cara]); d.rotation.set(G, 0, 0, 'YXZ'); g.add(d); d.geometry.rotateY(G);
  const h = new T.Sprite(new T.SpriteMaterial({ map: HALO, color, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); h.material.opacity = 0.5; h.position.z = -0.3; h.scale.setScalar(3.6); g.add(h);
  const r = new T.Mesh(new T.CylinderGeometry(0.5, 0.7, 26, 12, 1, true), new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.3, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); r.position.y = 12; g.add(r); g.disco = d; g.rayo = r; return g;
}
