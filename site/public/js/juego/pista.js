/**
 * La bajada, sin gráficos: por dónde va la vía, qué hay en ella y cómo rueda un carrito.
 *
 * Todo vive en coordenadas de pista: `s` metros recorridos, `x` metros a la derecha
 * del eje, `y` metros sobre el asfalto. Así las reglas no dependen de Three.js y se
 * pueden probar sin pantalla. La pista crece con el número de proyectos.
 */
export const PASO = 4;
export const TRAMO = 145;
const SALIDA = 170, META = 300;

/** Azar con semilla: la pista es siempre la misma y se puede aprender. */
export function azar(n) {
  return () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const mezcla = (a, b, t) => a + (b - a) * t;
export const tope = (v, a, b) => Math.max(a, Math.min(b, v));
export const suave = (a, b, v) => { const t = tope((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function crearPista(proyectos) {
  const largo = SALIDA + proyectos.length * TRAMO + META, N = Math.ceil((largo + 420) / PASO) + 1, O = 30;
  const X = new Float32Array(N + O), Y = new Float32Array(N + O), Z = new Float32Array(N + O), G = new Float32Array(N + O), P = new Float32Array(N + O);
  const meta = largo - 60;
  for (let i = 0; i < N + O; i++) {
    const s = (i - O) * PASO, e = suave(60, 200, s) * (1 - suave(meta - 190, meta - 60, s));
    G[i] = e * (0.6 * Math.sin(s / 105) + 0.2 * Math.sin(s / 47 + 0.6));
    P[i] = -(0.1 + e * (0.045 * Math.sin(s / 38) + 0.035 * Math.sin(s / 83 + 2))) * (1 - 0.75 * suave(largo * 0.78, meta - 40, s));
    if (i) { const c = Math.cos(P[i]) * PASO; X[i] = X[i - 1] + Math.sin(G[i]) * c; Z[i] = Z[i - 1] - Math.cos(G[i]) * c; Y[i] = Y[i - 1] + Math.sin(P[i]) * PASO; }
  }
  const lee = (A, s) => { const f = tope(s / PASO + O, 0, N + O - 1.001), i = f | 0; return A[i] + (A[i + 1] - A[i]) * (f - i); };
  const rumbo = s => lee(G, s), pendiente = s => lee(P, s);
  /** Cuánto pesa cada zona en `s`: campo, comuna, avenida y río. Suman 1. */
  const zonas = s => {
    const p = s / largo, a = suave(0.2, 0.25, p), b = suave(0.52, 0.56, p), c = suave(0.76, 0.8, p);
    return [1 - a, a - b, b - c, c];
  };
  const zona = s => { const w = zonas(s); return w.indexOf(Math.max(...w)); };
  const ancho = s => { const w = zonas(s); return 5.2 * w[0] + 5.2 * w[1] + 6.6 * w[2] + 7.4 * w[3]; };
  /** Altura del terreno a `x` metros del eje, medida desde la vía. */
  const terreno = (s, x) => {
    const d = Math.abs(x) - ancho(s) - 3; if (d <= 0) return Math.abs(x) > ancho(s) ? 0.16 : 0;
    const w = zonas(s), lado = Math.sign(x) * Math.tanh(2 * Math.sin(s / 230 + 0.9)), m = suave(0, 6, d);
    const loma = lado * (0.2 * w[0] + 0.5 * w[1] + 0.22 * w[2]) * d;
    const campo = w[0] * m * (1.6 * Math.sin(s / 19 + x / 9) + 1.2 * Math.sin(x / 13 - s / 31));
    const cauce = x > 0 ? -5 * w[3] * suave(5, 9, d) * (1 - suave(32, 37, d)) : 0;
    return 0.1 + loma + campo + cauce;
  };
  const punto = (s, x = 0, h = 0, o = { x: 0, y: 0, z: 0 }) => {
    const g = rumbo(s); o.x = lee(X, s) + Math.cos(g) * x; o.y = lee(Y, s) + h; o.z = lee(Z, s) + Math.sin(g) * x; return o;
  };
  const curva = s => (rumbo(s + 3) - rumbo(s - 3)) / 6;

  /* ── Lo que hay en la vía ── */
  const r = azar(1989), cosas = [];
  const pon = (tipo, s, x, mas) => cosas.push({ tipo, s, x, y: 0, v: 0, id: cosas.length, ...MEDIDAS[tipo], ...mas });
  const carril = (s, k) => k * (ancho(s) - 1.5);
  const PORZONA = [['vaca', 'piedra', 'hueco', 'piedra'], ['moto', 'bus', 'hueco', 'caneca'], ['taxi', 'bus', 'cono', 'taxi'], ['cono', 'taxi', 'valla', 'moto']];
  proyectos.forEach((p, i) => {
    const s = SALIDA + i * TRAMO, k = [0, 0.75, -0.7, 0.2, -0.2, 0.8, -0.85][(i * 3) % 7], volando = i % 4 === 2;
    if (volando) pon('rampa', s - 16, carril(s - 16, k));
    pon('ficha', s, carril(s, k), { proyecto: i, y: volando ? 2.7 : 1.1 });
    /* Tres filas de obstáculos entre una ficha y la siguiente; siempre queda por dónde pasar. */
    const filas = i < 2 ? 1 : i < 9 ? 2 : 3;
    for (let f = 0; f < filas; f++) {
      const q = s + 34 + (f + 0.5) * (92 / filas) + r() * 8, L = [-0.85, 0, 0.85], libre = Math.floor(r() * 3), Zn = PORZONA[zona(q)];
      L.forEach((l, c) => { if (c === libre || r() < (i < 5 ? 0.45 : 0.25)) return; const t = Zn[Math.floor(r() * 4)]; pon(t, q + (r() - 0.5) * 9, carril(q, l) + (r() - 0.5) * 0.6, MUEVE[t] ? { v: MUEVE[t] } : {}); });
      if (r() < 0.75) for (let n = 0; n < 3; n++) pon('tinto', q - 5 + n * 5, carril(q, L[libre]), { y: 0.8 });
      if (r() < 0.3) pon('gallina', q + 14, carril(q, r() * 1.6 - 0.8));
    }
    if (i % 5 === 3) pon('rampa', s + 62, carril(s + 62, r() < 0.5 ? -0.5 : 0.5));
  });
  cosas.sort((a, b) => a.s - b.s);
  return { largo, meta, rumbo, pendiente, zonas, zona, ancho, terreno, punto, curva, cosas, proyectos };
}

/** Medio ancho, medio largo y alto de cada cosa, para saber si te das. */
const MEDIDAS = {
  vaca: { mx: 0.75, ms: 1.2, alto: 1.7 }, piedra: { mx: 0.7, ms: 0.6, alto: 0.9 }, hueco: { mx: 0.85, ms: 0.7, alto: 0.25 },
  moto: { mx: 0.45, ms: 1.1, alto: 1.7 }, bus: { mx: 1.25, ms: 4.2, alto: 3.2 }, caneca: { mx: 0.5, ms: 0.5, alto: 1.2 },
  taxi: { mx: 0.95, ms: 2, alto: 1.5 }, cono: { mx: 0.35, ms: 0.35, alto: 0.8 }, valla: { mx: 1.3, ms: 0.3, alto: 1.1 },
  rampa: { mx: 1.5, ms: 2.6, alto: 0 }, ficha: { mx: 0.9, ms: 1, alto: 2 }, tinto: { mx: 0.75, ms: 0.8, alto: 1.4 }, gallina: { mx: 0.5, ms: 1, alto: 0.7 },
};
/* La misma velocidad para todos: así una fila de tráfico conserva su hueco. */
const MUEVE = { taxi: 10, bus: 10, moto: 10 };
export const CHOCA = new Set(['vaca', 'piedra', 'hueco', 'moto', 'bus', 'caneca', 'taxi', 'cono', 'valla']);

/* ── Física ───────────────────────────────────────────────────────────────── */
export const NIVELES = [0.55, 1.25, 2.1];
const TURBO = [0.8, 1.4, 2.2];

export const crearCarro = (s = 0, x = 0) => ({
  s, x, y: 0, v: 0, vx: 0, vy: 0, aire: false, derrape: 0, carga: 0, nivel: 0, turbo: 0, golpe: 0, giro: 0, truco: 0, roce: 0,
});

/**
 * Avanza un carro `dt` segundos. `m` trae timon (-1..1) y derrapa (bool).
 * Devuelve lo que pasó, para que otros pongan sonido y efectos.
 */
export function rueda(c, m, dt, pista, extra = 0) {
  const pasa = [], k = pista.curva(c.s), A = pista.ancho(c.s) - 0.55;
  let tv = 17 + Math.max(0, -pista.pendiente(c.s)) * 112 + extra, ritmo = 0.55;
  if (c.turbo > 0) { c.turbo -= dt; tv += 13; ritmo = 2.6; }
  if (c.golpe > 0) { c.golpe -= dt; tv *= 0.5; }
  if (c.derrape && !c.aire) tv -= 1.2;
  c.v += (tv - c.v) * Math.min(1, ritmo * dt);

  const suelta = () => {
    if (!c.derrape) return; c.derrape = 0;
    if (c.nivel) { c.turbo = Math.max(c.turbo, TURBO[c.nivel - 1]); pasa.push(['turbo', c.nivel]); }
    c.carga = 0; c.nivel = 0;
  };
  if (c.aire) {
    if (m.derrapa && !c.pulso && !c.truco) { c.truco = 0.001; pasa.push(['gira']); }
    if (c.truco && c.truco < 1) c.truco = Math.min(1, c.truco + dt / 0.55);
    c.vx += (m.timon * 7 - c.vx) * Math.min(1, 2.5 * dt);
    c.vy -= 23 * dt; c.y += c.vy * dt;
    if (c.y <= 0) {
      c.y = 0; c.aire = false; pasa.push(['cae', -c.vy]);
      if (c.truco >= 1) { c.turbo = Math.max(c.turbo, 1.5); pasa.push(['truco']); } else if (c.truco > 0) { c.golpe = 0.6; c.v *= 0.7; pasa.push(['mal']); }
      c.truco = 0; c.vy = 0;
    }
  } else {
    if (m.derrapa && !c.derrape && Math.abs(m.timon) > 0.3 && c.golpe <= 0 && c.v > 12) { c.derrape = Math.sign(m.timon); pasa.push(['derrapa']); }
    if (c.derrape && (!m.derrapa || c.golpe > 0)) suelta();
    const fuerza = -c.v * c.v * k * 0.55;
    let q;
    if (c.derrape) {
      q = c.derrape * 5.2 + m.timon * 6.2 + fuerza * 0.35;
      c.carga += dt * (0.75 + 0.5 * Math.max(0, m.timon * c.derrape) + Math.min(0.6, Math.abs(k) * 60));
      const n = NIVELES.filter(l => c.carga > l).length; if (n > c.nivel) { c.nivel = n; pasa.push(['nivel', n]); }
    } else q = m.timon * 10.5 * tope(c.v / 14, 0.35, 1) + fuerza;
    c.vx += (q - c.vx) * Math.min(1, (c.derrape ? 4 : 7) * dt);
  }
  c.pulso = m.derrapa;
  c.x += c.vx * dt; c.s += c.v * dt;
  c.roce = Math.max(0, c.roce - dt * 4);
  if (Math.abs(c.x) > A) { c.x = Math.sign(c.x) * A; if (Math.abs(c.vx) > 1) { c.v -= c.v * 0.55 * dt; c.roce = 1; } c.vx *= 0.4; }
  return pasa;
}

/** Salta al salir de una rampa. */
export function salta(c) { c.aire = true; c.vy = 5.2 + c.v * 0.13; c.truco = 0; c.derrape = 0; c.carga = 0; c.nivel = 0; }

export const toca = (c, o, margen = 0) => Math.abs(o.s - c.s) < o.ms + 0.9 + margen && Math.abs(o.x - c.x) < o.mx + 0.42 + margen;
