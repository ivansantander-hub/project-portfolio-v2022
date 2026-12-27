/**
 * Los cuartos: qué cajas hay, qué se recoge y una solución de cada uno (`ruta`), que las pruebas recorren.
 * Lo que significa cada propiedad está en `cuarto.js`.
 */
import { angulo, vivas } from './cuarto.js';

export const LAPIZ = 'lapiz', PIXEL = 'pixel', PLANO = 'plano', CINE = 'cine';
const c = (tipo, x0, x1, y, z0, z1, mas = {}) => ({ tipo, x0, x1, y1: y, y0: mas.y0 ?? (tipo === 'firme' ? -14 : y - (mas.g || 0.5)), z0, z1, ...mas });
const vaiven = (a, b, periodo, fase = 0) => t => [a + (b - a) * (0.5 - 0.5 * Math.cos((t / periodo + fase) * Math.PI * 2)), 0];

/* ── Cuarto 1 · Mark 1 ────────────────────────────────────────────────────── */
const uno = {
  id: 'mark-1', centro: 52, sabe: [LAPIZ], inicio: { x: -5, y: 0, z: 0 }, molde: { x: 107.5, y: 9.4, z: -14, r: 3.2 },
  cajas: [
    c('firme', -9, 10, 0, -9, 7, { pinta: 'mesa' }),
    c('firme', 1.6, 4, 0.95, -3, 1.5, { y0: 0, pinta: 'borrador' }),
    c('firme', 6.2, 9.4, 1.5, -7.5, -2.5, { y0: 0, pinta: 'libros' }),
    /* Tres repisas que solo son escalera cuando el mundo es plano. */
    c('firme', 12, 14.6, 0.8, -20, -16, { pinta: 'torre' }),
    c('firme', 17, 19.2, 1.8, 3.5, 7, { pinta: 'lata' }),
    c('firme', 21.6, 24, 2.6, -15, -11, { pinta: 'torre' }),
    /* El muro se rodea en 3D y el vacío se cruza en 2D: hay que alternar. */
    c('firme', 26, 33, 3, -6, 6, { pinta: 'repisa' }),
    c('firme', 29.6, 30.7, 8.6, -6, 2.4, { y0: 3, pinta: 'muro' }),
    c('firme', 35.5, 44, 3.4, -20, -12, { pinta: 'mesa' }),
    c('carton', 41, 41.7, 9, -20, -12, { y0: 3.4, pinta: 'carton' }),
    c('plan', 44, 51.2, 3.4, -17.5, -14.5),
    c('firme', 51.2, 54.2, 3.4, -20, -12, { pinta: 'repisa' }),
    /* Existe, no existe, existe: el cambio se hace en el aire. */
    c('carton', 56.4, 59, 4.1, -18, -14, { g: 1.8 }),
    c('plan', 61.2, 63.8, 4.8, -18, -14),
    c('carton', 66, 68.6, 5.5, -18, -14, { g: 1.8 }),
    c('firme', 70.8, 80, 6, -20, -6, { pinta: 'mesa' }),
    /* Las tres juntas: aplastar para llegar, saltar en cartón y caer en plano. */
    c('firme', 77.8, 80, 7.5, -20, -17, { y0: 6, pinta: 'libros' }),
    c('carton', 82, 84.4, 8.8, 0, 4.4, { g: 1.8 }),
    c('plan', 86.6, 89.2, 9.8, 0.4, 4.2),
    c('firme', 91.2, 98.6, 10.2, -2, 6, { pinta: 'repisa' }),
    c('carton', 93.2, 93.5, 13.6, 0, 4, { y0: 10.2 }), c('carton', 96.7, 97, 13.6, 0, 4, { y0: 10.2 }),
    c('carton', 93.2, 97, 13.6, 0, 0.3, { y0: 10.2 }), c('carton', 93.2, 97, 13.6, 3.7, 4, { y0: 10.2 }),
    c('carton', 93.2, 97, 13.9, 0, 4, { g: 0.3 }),
    c('firme', 100.6, 113, 9.4, -20, -8, { pinta: 'corte' }),
  ],
  cosas: [
    { tipo: 'tecnica', da: PIXEL, x: 7.8, y: 1.5, z: -5 },
    { tipo: 'pieza', x: 18.1, y: 1.8, z: 5.2 },
    { tipo: 'tecnica', da: PLANO, x: 38, y: 3.4, z: -15.5 },
    { tipo: 'pieza', x: 52.7, y: 3.4, z: -16 },
    { tipo: 'pieza', x: 95.1, y: 10.2, z: 2 },
  ],
  ruta: [
    [LAPIZ, 5.4, -5], [LAPIZ, 7.8, -5, { s: 5.4 }], [LAPIZ, 9, -5],
    [PIXEL, 13.2, 0, { s: 9.2 }], [PIXEL, 18.1, 0, { s: 14.4 }], [PIXEL, 22.8, 0, { s: 19 }], [PIXEL, 27.6, 0, { s: 23.8 }],
    [LAPIZ, 27.6, 4.6], [LAPIZ, 32.4, 4.6], [PIXEL, 37, 0, { s: 32.8 }], [LAPIZ, 38, -15.5],
    [PLANO, 52.7, -16], [LAPIZ, 57.7, -16, { s: 54 }], [LAPIZ, 62.5, -16, { s: 58.8, a: PLANO }], [PLANO, 67.3, -16, { s: 63.6, a: LAPIZ }], [LAPIZ, 72, -16, { s: 68.4 }],
    [LAPIZ, 77, -18.5], [LAPIZ, 78.9, -18.5, { s: 77 }], [PIXEL, 83.2, 0, { s: 79.8 }], [LAPIZ, 83.2, 2.2], [LAPIZ, 87.9, 2.2, { s: 84.2, a: PLANO }], [PLANO, 92, 2.2, { s: 89 }],
    [PLANO, 95.1, 2], [PLANO, 98, 2], [PIXEL, 102, 0, { s: 98.4 }], [PIXEL, 107.5, 0],
  ],
};

/* ── Cuarto 2 · Super 8 ───────────────────────────────────────────────────── */
const dos = {
  id: 'super-8', centro: 70, sabe: [LAPIZ, PIXEL, PLANO], inicio: { x: -4, y: 0, z: 0 }, molde: { x: 117.4, y: 12.6, z: 0, r: 2.6 },
  cajas: [
    c('firme', -9, 10, 0, -7, 6, { pinta: 'mesa' }),
    /* Está lejos y quieto: hay que poner a correr el tiempo y dejar que llegue. */
    c('firme', -1.7, 1.7, 0.1, -2, 2, { y0: -0.8, pinta: 'vagon', mueve: vaiven(21.5, 13, 7) }),
    c('firme', 24.5, 30, 0.4, -6, 6, { pinta: 'repisa' }),
    /* Tres pistones que nunca paran: se congelan cuando hacen escalera. */
    ...[31.4, 35.1, 38.8].map((x, i) => c('firme', x, x + 2.3, [1.9, 3.4, 4.9][i], -3, 3, { pinta: 'piston', mueve: t => [0, 2.2 * Math.sin(t * 1.5 + i * 0.2)] })),
    c('firme', 42.6, 52, 6.4, -7, 5, { pinta: 'mesa' }),
    { tipo: 'firme', ficha: true, x: 51.4, y: 6.4, alto: 7.6, grueso: 0.9, z0: -3.4, z1: 0.6 },
    c('firme', 58.2, 66, 6.4, -7, 5, { pinta: 'mesa' }),
    /* Si cae del todo no sirve: hay que pararla a mitad de camino. */
    { tipo: 'firme', ficha: true, x: 65.4, y: 6.4, alto: 6, grueso: 0.9, z0: -3.4, z1: 0.6 },
    c('firme', 71.6, 80, 11.6, -6, 6, { pinta: 'repisa' }),
    /* Un vagón que pasa lejísimos: se para en su sitio y se aplasta el mundo. */
    c('firme', -1.8, 1.8, 12.2, -23, -19, { y0: 11.3, pinta: 'vagon', mueve: vaiven(96, 77, 9, 0.02) }),
    c('firme', 88.6, 96, 12.4, -6, 4, { pinta: 'repisa' }),
    c('plan', -1.6, 1.6, 12.6, -2.2, 2.2, { mueve: vaiven(108.5, 98, 7) }),
    c('carton', 105.4, 108, 12.8, -2.5, 2.5, { g: 1.8 }),
    c('firme', 110.4, 152, 12.6, -9, 6, { pinta: 'mesa' }),
  ],
  cosas: [
    { tipo: 'tecnica', da: CINE, x: 5.6, y: 0, z: 0 },
    { tipo: 'pieza', x: 45.2, y: 6.4, z: 1.5 },
    { tipo: 'pieza', x: 76, y: 11.6, z: 0 },
    { tipo: 'pieza', x: 112.6, y: 12.6, z: 0 },
  ],
  ruta: [
    [LAPIZ, 5.6, 0], [CINE, 9.2, 0, { hasta: j => vivas(j)[1].x0 < 11.9 }], [CINE, 13, 0, { s: 9.4, sobre: 1 }], [CINE, null, 0, { hasta: j => vivas(j)[1].x1 > 22.9 }], [LAPIZ, 26, 0, { s: 21.9 }],
    [CINE, 29.4, 0, { hasta: j => { const v = vivas(j), h = [0.4, v[3].y1, v[4].y1, v[5].y1, 6.4]; return h.every((y, i) => !i || y - h[i - 1] < 1.97); } }],
    [LAPIZ, 32.5, 0, { s: 29.5 }], [LAPIZ, 36.2, 0, { s: 33.3 }], [LAPIZ, 39.9, 0, { s: 37 }], [LAPIZ, 44, 1, { s: 40.7 }], [LAPIZ, 45.2, 1.5],
    [CINE, 50.1, -1.4, { hasta: j => j.fichas[7] && j.fichas[7].t > 2.4 }], [LAPIZ, 48.4, -1.4], [LAPIZ, 53, -1.4, { s: 49.6 }], [LAPIZ, 60.5, -1.4],
    [CINE, 64.1, -1.4, { hasta: j => angulo(j.fichas[9]) > 0.86 }], [LAPIZ, 62.6, -1.4], [LAPIZ, 66, -1.4, { s: 63.4 }], [LAPIZ, 69.1, -1.4, {}], [LAPIZ, 73, -1.4, { s: 69 }], [LAPIZ, 76, 0],
    [CINE, 79, 0, { hasta: j => Math.abs(vivas(j)[11].x0 - 82.4) < 0.5 }], [PIXEL, 84.2, 0, { s: 79.7 }], [PIXEL, 90, 0, { s: 85.8 }], [LAPIZ, 91, 0],
    [CINE, 95, 0, { hasta: j => Math.abs(vivas(j)[13].x0 - 99.2) < 0.4 }], [PLANO, 100.8, 0, { s: 95.7 }], [PLANO, 106.7, 0, { s: 102.2, a: LAPIZ }], [LAPIZ, 112.6, 0, { s: 107.7 }], [LAPIZ, 117, 0],
  ],
};

/* ── Cuarto 3 · Talonaria: nada se abre si no cuadra ──────────────────────── */
const pesa = (tipo, peso, x, y, z, mas = {}) => ({ tipo, caja: true, empuja: true, peso, x0: x - 0.65, x1: x + 0.65, y0: y, y1: y + 1.3, z0: z - 0.65, z1: z + 0.65, ...mas });
const plato = (k, lado, x0, x1, y, z0 = -2.5, z1 = 2.5) => c('firme', x0, x1, y, z0, z1, { y0: y - 0.4, pinta: 'plato', plato: [k, lado] });
const puerta = (x, y, abre, mas = {}) => c('firme', x, x + 0.6, y + 5, -4, 4, { y0: y, pinta: 'puerta', puerta: abre, ...mas });
const tres = {
  id: 'sgc', centro: 45, sabe: [LAPIZ, PIXEL, PLANO, CINE], vivo: true, inicio: { x: -5, y: 0, z: 0 }, molde: { x: 87, y: 6.6, z: 0, r: 2.4 },
  /* [plato a, plato b]: pesa más → baja. `d` va de -1,9 a 1,9. */
  balanzas: 5,
  cajas: [
    c('firme', -9, 8, 0, -4, 4, { pinta: 'mesa' }),
    /* 1. Un contrapeso te sube al otro lado. */
    pesa('firme', 3, 3, 0, 0),
    plato(0, 'a', 8.1, 11.5, 0), c('firme', 11.8, 14.4, 0.4, -2.5, 2.5, { pinta: 'torre' }), plato(0, 'b', 14.8, 18.4, 0),
    c('firme', 19.2, 25.8, 3, -4, 4, { pinta: 'mesa' }),
    /* 2. Tres a un lado: hay que juntar tres del otro. */
    pesa('firme', 1, 21.6, 3, -1.3), pesa('carton', 2, 22.8, 3, 1.3),
    plato(1, 'a', 26, 29.5, 1.1), c('firme', 29.7, 31.3, 3, -4, 4, { pinta: 'torre' }), plato(1, 'b', 31.5, 35, 3), pesa('firme', 3, 33.2, 3, -1.5, { empuja: false }),
    c('firme', 35.2, 56, 3, -4, 4, { pinta: 'mesa' }), puerta(39, 3, j => cuadra(j, 1), { queda: true }),
    /* 3. Falta uno. Uno eres tú. */
    plato(2, 'a', 44, 47, 3, -8, -4.3), pesa('firme', 2, 45.5, 3, -6.6, { empuja: false }), plato(2, 'b', 49, 52, 3, -8, -4.3), pesa('firme', 1, 51.1, 3, -7.2, { empuja: false }), puerta(54, 3, j => cuadra(j, 2), { queda: true }),
    /* 4. Un peso que solo existe en el Plano: cambiar de técnica es un ascensor. */
    plato(3, 'a', 57.4, 60.4, 3, -9, -5), pesa('plan', 5, 58.9, 3, -7, { empuja: false }), plato(3, 'b', 56.3, 60, 3),
    c('firme', 60.6, 70, 6.6, -4, 4, { pinta: 'repisa' }),
    /* 5. La cuenta solo cuadra en el Plano. */
    pesa('firme', 1, 63.6, 6.6, -1.3), pesa('plan', 3, 65, 6.6, 1.3), plato(4, 'b', 70.2, 73.4, 4.7), plato(4, 'a', 70.2, 73.4, 6.6, -9, -5), pesa('firme', 4, 71.8, 6.6, -7, { empuja: false }),
    c('firme', 73.7, 97, 6.6, -6, 4, { pinta: 'mesa' }), puerta(77, 6.6, j => cuadra(j, 4), { queda: true }),
  ],
  cosas: [{ tipo: 'pieza', x: 36.8, y: 3, z: 0 }, { tipo: 'pieza', x: 62, y: 6.6, z: 2.6 }, { tipo: 'pieza', x: 80, y: 6.6, z: 0 }],
  ruta: [
    [LAPIZ, 8.2, 0, { hasta: j => j.pesos[0][0] > 2 }], [LAPIZ, 7.3, 0], [LAPIZ, 13, 0, { s: 8.05 }], [LAPIZ, 16.8, 0, { s: 14.1 }], [LAPIZ, 17.9, 0], [LAPIZ, 20, 0, { s: 17.9 }],
    [LAPIZ, 20.2, -1.3], [LAPIZ, 26, -1.3, { hasta: j => j.pesos[1][0] > 0 }], [LAPIZ, 24.8, -1.3], [LAPIZ, 24.8, 0], [LAPIZ, 20.6, 0], [LAPIZ, 20.6, 1.3], [LAPIZ, 26, 1.3, { hasta: j => j.pesos[1][0] > 2 }], [LAPIZ, 25, 1.3], [LAPIZ, 25, 0], [LAPIZ, 30.5, 0, { s: 25.4 }], [LAPIZ, 33.8, 0], [LAPIZ, 36.8, 0, { s: 33.8 }], [LAPIZ, 42, 0],
    [LAPIZ, 49.6, -3], [LAPIZ, 49.6, -5.4, { s: 49, hasta: j => Object.values(j.abiertas).filter(v => v > 0.9).length > 1 }], [LAPIZ, 49.6, -3, { s: 49 }], [LAPIZ, 55.4, 0],
    [LAPIZ, 58.8, 0, { s: 0 }], [PLANO, 59.4, 0, { hasta: j => j.p.y > 4.7 }], [PLANO, 62, 2.6, { s: 59.3 }],
    [LAPIZ, 62, -1.3], [LAPIZ, 70.2, -1.3, { hasta: j => j.pesos[4][1] > 0 }], [LAPIZ, 69, -1.3], [LAPIZ, 69, 0], [LAPIZ, 63, 0], [PLANO, 63, 1.3], [PLANO, 70.2, 1.3, { hasta: j => j.pesos[4][1] > 3 }], [PLANO, 69.2, 1.3], [PLANO, 69.2, 0], [PLANO, 74.6, 0, { s: 69.5 }], [PLANO, 80, 0], [LAPIZ, 86, 0],
  ],
};
const cuadra = (j, k) => { const [a, b] = j.pesos[k]; return a > 0 && a === b && Math.abs(j.bal[k]) < 0.12; };

/* ── Cuarto 4 · Modo 7: guardar, cargar y quedarse acompañado ─────────────── */
const cuatro = {
  id: 'modo-7', centro: 30, sabe: [LAPIZ, PIXEL, PLANO, CINE], vivo: true, inicio: { x: -5, y: 0, z: 0 }, molde: { x: 61, y: 11.4, z: -15, r: 2.4 },
  botones: [{ x: 6.5, y: 0, z: 0 }, { x: 25, y: 3.4, z: -2.6 }, { x: 38, y: 8, z: -7.6 }, { x: 41.6, y: 8, z: 1.6 }],
  cajas: [
    c('firme', -9, 20, 0, -4, 4, { pinta: 'mesa' }), puerta(13, 0, j => j.bot[0]),
    /* 2. Tu eco también es un escalón. */
    c('firme', 20, 30, 3.4, -4, 4, { pinta: 'mesa' }),
    /* 3. El ascensor sube mientras alguien pisa el botón. */
    c('firme', 30.2, 33.6, 3.4, -2, 2, { y0: 3, pinta: 'ascensor', sube: [1, 4.6] }),
    c('firme', 34, 47, 8, -4, 4, { pinta: 'repisa' }),
    /* 4. Un piso que solo existe en el Plano: al eco eso no le importa. */
    c('plan', 36.4, 39.6, 8, -9.4, -4.2), puerta(43.6, 8, j => j.bot[2] && j.bot[3], { queda: true }),
    /* 5. Lejos, arriba y en Píxel. */
    c('firme', 49.4, 52.4, 8, -20, -16, { pinta: 'torre' }),
    c('firme', 52.8, 72, 11.4, -21, -9, { pinta: 'mesa' }),
  ],
  cosas: [{ tipo: 'tecnica', da: 'estado', x: 0.5, y: 0, z: 0 }, { tipo: 'pieza', x: 16.6, y: 0, z: 0 }, { tipo: 'pieza', x: 36, y: 8, z: 1.5 }, { tipo: 'pieza', x: 55, y: 11.4, z: -15 }],
  ruta: [
    [LAPIZ, 0.5, 0], [LAPIZ, 3, 0, { u: 1 }], [LAPIZ, 6.5, 0, { u: 1 }], [LAPIZ, 10.8, 0, { hasta: j => j.abiertas[1] > 0.95 }], [LAPIZ, 16.6, 0],
    [LAPIZ, 17, 0, { u: 1 }], [LAPIZ, 19.3, 0, { u: 1 }], [LAPIZ, 17.2, 0, { hasta: j => j.eco && j.eco.p.x > 18.6 }], [LAPIZ, 19.3, 0, { s: 17.7 }], [LAPIZ, 21, 0, { s: 0 }],
    [LAPIZ, 28, 0, { u: 1 }], [LAPIZ, 28, 0, { espera: 1.2 }], [LAPIZ, 25, -2.6, { u: 1 }], [LAPIZ, 31.8, 0, { hasta: j => j.p.y > 7.9 }], [LAPIZ, 36, 1.5],
    [PLANO, 38, -2.6, { u: 1 }], [PLANO, 38, -7.6, { u: 1 }], [LAPIZ, 41.6, 1.6, { hasta: j => j.abiertas[6] > 0.95 }], [LAPIZ, 45.6, 0],
    [PIXEL, 46.4, 0, { u: 1 }], [PIXEL, 52, 0, { s: 46.5, u: 1 }], [PIXEL, 46.4, 0, { hasta: j => j.eco && j.eco.p.x > 51.4 }], [PIXEL, 50, 0, { s: 46.5 }], [PIXEL, 52, 0, { s: 50.2 }], [PIXEL, 53.6, 0, { s: 0 }], [LAPIZ, 55, -15], [LAPIZ, 60, -15],
  ],
};

/* ── Cuarto 5 · Avatar Studio: cortar y pegar pedazos del mundo ───────────── */
const cinco = {
  id: 'avatar-studio', centro: 45, sabe: [LAPIZ, PIXEL, PLANO, CINE], vivo: true, inicio: { x: -5, y: 0, z: 0 }, molde: { x: 92, y: 12.6, z: 0, r: 2.4 },
  cajas: [
    c('firme', -9, 12, 0, -5, 5, { pinta: 'mesa' }),
    c('firme', 3, 5.2, 1.4, -1.6, 1.6, { y0: 0, pinta: 'libros', copia: true }),
    /* 1. Un escalón pegado donde hacía falta. */
    c('firme', 12, 24, 3.4, -5, 5, { pinta: 'mesa' }),
    c('firme', 16, 21.4, 3.7, -2, 2, { y0: 3.4, pinta: 'regla', copia: true }),
    /* 2. Una regla pegada es un puente. */
    c('firme', 31.4, 42, 3.4, -5, 5, { pinta: 'repisa' }),
    /* 3. Un ascensor de Cine: la copia también se mueve. */
    c('firme', 34, 37, 3.6, -5, -2, { y0: 3.4, pinta: 'ascensor', copia: true, mueve: t => [0, 2.3 - 2.3 * Math.cos(t * 1.1)] }),
    c('firme', 42, 56, 8.6, -5, 5, { pinta: 'mesa' }),
    /* 4. Un puente que no existe, copiado y pegado. */
    c('plan', 47, 52.4, 8.9, -9.4, -5.2, { y0: 8.6, copia: true }),
    c('firme', 63.2, 74, 8.6, -5, 5, { pinta: 'repisa' }),
    /* 5. Una ficha de dominó de otro cuarto. */
    { tipo: 'firme', ficha: true, copia: true, x: 70.4, y: 8.6, alto: 5.4, grueso: 0.9, z0: -4.8, z1: -1.6 },
    c('firme', 80.2, 104, 12.6, -8, 6, { pinta: 'mesa' }),
  ],
  cosas: [{ tipo: 'tecnica', da: 'corte', x: 0, y: 0, z: 0 }, { tipo: 'pieza', x: 40, y: 3.4, z: 2 }, { tipo: 'pieza', x: 65, y: 8.6, z: 0 }, { tipo: 'pieza', x: 83, y: 12.6, z: 0 }],
  ruta: [
    [LAPIZ, 0, 0], [LAPIZ, 4.1, 0, { s: 1.6, u: 1 }], [LAPIZ, 8.6, 0, { u: 1 }], [LAPIZ, 10.6, 0, { s: 8.6 }], [LAPIZ, 13.4, 0, { s: 10.6 }],
    [LAPIZ, 18.6, 0, { u: 1 }], [LAPIZ, 23.4, 0, { u: 1 }], [LAPIZ, 28.8, 0], [LAPIZ, 33, 0, { s: 29 }], [LAPIZ, 35.5, -0.6], [LAPIZ, 35.5, -3.4, { u: 1 }], [LAPIZ, 37.6, 0], [LAPIZ, 37.9, 2, { u: 1 }],
    [LAPIZ, 40, 2, { s: 0 }], [CINE, 40, 2, { hasta: j => j.p.y > 7.4 }], [LAPIZ, 43.4, 0, { s: 40.2 }],
    [PLANO, 49.6, -3.6], [PLANO, 49.6, -7, { u: 1 }], [PLANO, 49.6, -3], [PLANO, 55.4, 0, { u: 1 }], [PLANO, 60.8, 0], [PLANO, 65, 0, { s: 61 }],
    [CINE, 69.1, -3, { hasta: j => { const f = j.fichas[9]; return f && f.t > 2.4; } }], [LAPIZ, 67.6, -3], [LAPIZ, 71.4, -3, { s: 68.4, u: 1 }], [LAPIZ, 71.4, 1.6], [LAPIZ, 71, 1.6, { u: 1 }],
    [CINE, 73, 1.6, { hasta: j => angulo(j.fichas[11]) > 0.86 }], [LAPIZ, 70.4, 1.6], [LAPIZ, 74, 1.6, { s: 70.8 }], [LAPIZ, 77, 1.6], [LAPIZ, 82, 1.6, { s: 76.9 }], [LAPIZ, 83, 0], [LAPIZ, 91.6, 0],
  ],
};

for (const s of [uno, dos, tres, cuatro, cinco]) s.cajas = s.cajas.map((b, i) => ({ ...b, i }));
export const SALAS = [uno, dos, tres, cuatro, cinco];
