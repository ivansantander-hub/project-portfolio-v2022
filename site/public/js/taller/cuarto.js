/**
 * El primer cuarto del taller y sus reglas, sin gráficos: se puede probar en Node.
 *
 * Una caja es `firme` (siempre está), `carton` (en el plano azul es solo una línea y se
 * atraviesa) o `plan` (todavía no existe: solo se puede pisar en el plano azul).
 * En `pixel` la profundidad desaparece: lo que se ve junto, está junto.
 */
export const LAPIZ = 'lapiz', PIXEL = 'pixel', PLANO = 'plano';
const c = (tipo, x0, x1, y, z0, z1, mas = {}) => ({ tipo, x0, x1, y1: y, y0: mas.y0 ?? (tipo === 'firme' ? -14 : y - (mas.g || 0.5)), z0, z1, ...mas });

export const CAJAS = [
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
  c('carton', 56.4, 59, 4.1, -18, -14, { g: 1.8, pinta: 'carton' }),
  c('plan', 61.2, 63.8, 4.8, -18, -14),
  c('carton', 66, 68.6, 5.5, -18, -14, { g: 1.8, pinta: 'carton' }),
  c('firme', 70.8, 80, 6, -20, -6, { pinta: 'mesa' }),
  /* Las tres juntas: aplastar para llegar, saltar en cartón y caer en plano. */
  c('firme', 77.8, 80, 7.5, -20, -17, { y0: 6, pinta: 'libros' }),
  c('carton', 82, 84.4, 8.8, 0, 4.4, { g: 1.8, pinta: 'carton' }),
  c('plan', 86.6, 89.2, 9.8, 0.4, 4.2),
  c('firme', 91.2, 98.6, 10.2, -2, 6, { pinta: 'repisa' }),
  c('carton', 93.2, 93.5, 13.6, 0, 4, { y0: 10.2, pinta: 'carton' }), c('carton', 96.7, 97, 13.6, 0, 4, { y0: 10.2, pinta: 'carton' }),
  c('carton', 93.2, 97, 13.6, 0, 0.3, { y0: 10.2, pinta: 'carton' }), c('carton', 93.2, 97, 13.6, 3.7, 4, { y0: 10.2, pinta: 'carton' }),
  c('carton', 93.2, 97, 13.9, 0, 4, { g: 0.3, pinta: 'carton' }),
  c('firme', 100.6, 113, 9.4, -20, -8, { pinta: 'corte' }),
].map((b, i) => ({ ...b, i }));

export const COSAS = [
  { tipo: 'tecnica', da: PIXEL, x: 7.8, y: 1.5, z: -5 },
  { tipo: 'pieza', x: 18.1, y: 1.8, z: 5.2 },
  { tipo: 'tecnica', da: PLANO, x: 38, y: 3.4, z: -15.5 },
  { tipo: 'pieza', x: 52.7, y: 3.4, z: -16 },
  { tipo: 'pieza', x: 95.1, y: 10.2, z: 2 },
];
export const MOLDE = { x: 107.5, y: 9.4, z: -14, r: 3.2 };
export const INICIO = { x: -5, y: 0, z: 0 };

export const R = 0.34, ALTO = 1.5;
const VEL = 7, G = 34, SALTO = 12.2;

export const existe = (b, modo) => b.tipo === 'firme' || (b.tipo === 'carton' ? modo !== PLANO : modo === PLANO);
const choca = (b, p, modo) => p.x + R > b.x0 && p.x - R < b.x1 && p.y + ALTO > b.y0 && p.y < b.y1 && (modo === PIXEL || (p.z + R > b.z0 && p.z - R < b.z1));

export const crearPartida = () => ({
  p: { ...INICIO }, v: { x: 0, y: 0, z: 0 }, modo: LAPIZ, suelo: true, apoyo: CAJAS[0], colgado: 0, pedido: 0, saltando: false,
  sabe: new Set([LAPIZ]), piezas: 0, tomadas: new Set(), seguro: { ...INICIO }, fin: false, mira: 1, t: 0, caidas: 0, cambios: 0,
});

/** Cambia de técnica. Devuelve false si ahí no cabe: dentro de algo que en la otra técnica es sólido. */
export function cambia(j, modo) {
  if (modo === j.modo || !j.sabe.has(modo)) return false;
  const p = { ...j.p };
  /* Al volver del plano 2D uno queda sobre lo que está pisando, a la profundidad de eso. */
  if (j.modo === PIXEL && j.apoyo) p.z = Math.max(j.apoyo.z0 + 0.6, Math.min(j.apoyo.z1 - 0.6, p.z));
  if (CAJAS.some(b => existe(b, modo) && choca(b, { ...p, y: p.y + 0.02 }, modo))) return false;
  j.p = p; j.modo = modo; j.cambios++; return true;
}

/** Avanza `dt` segundos. `m` trae x, z (-1..1) y salta (mantenido); `m.pulsa`, si el salto acaba de oprimirse. */
export function avanza(j, m, dt) {
  const pasa = [], { p, v, modo } = j, plano = modo === PIXEL; j.t += dt;
  let mx = m.x, mz = plano ? 0 : m.z; const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
  const k = Math.min(1, (j.suelo ? 14 : 8) * dt); v.x += (mx * VEL - v.x) * k; v.z += (mz * VEL - v.z) * k; if (plano) v.z = 0;
  if (Math.abs(mx) > 0.1) j.mira = Math.sign(mx);
  j.colgado = j.suelo ? 0.1 : j.colgado - dt; j.pedido = m.pulsa ? 0.13 : j.pedido - dt;
  if (j.pedido > 0 && j.colgado > 0) { v.y = SALTO; j.suelo = false; j.saltando = true; j.pedido = j.colgado = 0; j.apoyo = plano ? j.apoyo : null; pasa.push(['salta']); }
  if (j.saltando && !m.salta && v.y > 5) { v.y = 5; j.saltando = false; }
  v.y = Math.max(-26, v.y - G * dt * (v.y < 0 ? 1.12 : 1));
  const hay = CAJAS.filter(b => existe(b, modo));
  p.x += v.x * dt; for (const b of hay) if (choca(b, p, modo)) { p.x = v.x > 0 ? b.x0 - R - 1e-4 : b.x1 + R + 1e-4; v.x = 0; }
  if (!plano) { p.z += v.z * dt; for (const b of hay) if (choca(b, p, modo)) { p.z = v.z > 0 ? b.z0 - R - 1e-4 : b.z1 + R + 1e-4; v.z = 0; } }
  const estaba = j.suelo, vy = v.y; p.y += v.y * dt; j.suelo = false;
  let sobre = null;
  for (const b of hay) if (choca(b, p, modo)) {
    if (v.y <= 0) { if (!sobre || b.y1 > sobre.y1 || (b.y1 === sobre.y1 && lejos(b, p) < lejos(sobre, p))) sobre = b; } else { p.y = b.y0 - ALTO - 1e-4; v.y = 0; pasa.push(['techo']); break; }
  }
  if (sobre) { p.y = sobre.y1; v.y = 0; j.suelo = true; j.saltando = false; j.apoyo = sobre; if (!estaba && vy < -4) pasa.push(['cae', -vy]); if (sobre.tipo === 'firme' && p.x > sobre.x0 + 0.5 && p.x < sobre.x1 - 0.5) j.seguro = { x: p.x, y: p.y, z: Math.max(sobre.z0 + 0.6, Math.min(sobre.z1 - 0.6, p.z)) }; }
  if (p.y < -9) { j.caidas++; j.p = { ...j.seguro }; j.v = { x: 0, y: 0, z: 0 }; j.modo = LAPIZ; j.suelo = true; pasa.push(['vuelve']); return pasa; }
  COSAS.forEach((o, i) => {
    if (j.tomadas.has(i) || Math.abs(o.x - p.x) > 1 || Math.abs(o.y - p.y) > 1.5 || (!plano && Math.abs(o.z - p.z) > 1.1)) return;
    j.tomadas.add(i); if (o.tipo === 'pieza') j.piezas++; else j.sabe.add(o.da); pasa.push([o.tipo, i, o.da]);
  });
  if (!j.fin && Math.abs(p.x - MOLDE.x) < MOLDE.r && p.y >= MOLDE.y - 0.1 && (plano || Math.abs(p.z - MOLDE.z) < MOLDE.r)) { if (j.piezas === 3) { j.fin = true; pasa.push(['fin']); } else if (!j.aviso) { j.aviso = 1; pasa.push(['faltan', 3 - j.piezas]); } } else if (Math.abs(p.x - MOLDE.x) > MOLDE.r + 1) j.aviso = 0;
  return pasa;
}
const lejos = (b, p) => Math.max(b.z0 - p.z, p.z - b.z1, 0);

/**
 * Una solución completa, paso a paso: sirve para comprobar que el cuarto se puede terminar.
 * [técnica, x, z, opciones]: `s` salta al llegar a esa x; `a` cambia de técnica en el aire.
 */
export const RUTA = [
  [LAPIZ, 5.4, -5], [LAPIZ, 7.8, -5, { s: 5.4 }], [LAPIZ, 9, -5],
  [PIXEL, 13.2, 0, { s: 9.2 }], [PIXEL, 18.1, 0, { s: 14.4 }], [PIXEL, 22.8, 0, { s: 19 }], [PIXEL, 27.6, 0, { s: 23.8 }],
  [LAPIZ, 27.6, 4.6], [LAPIZ, 32.4, 4.6], [PIXEL, 37, 0, { s: 32.8 }], [LAPIZ, 38, -15.5],
  [PLANO, 52.7, -16], [LAPIZ, 57.7, -16, { s: 54 }], [LAPIZ, 62.5, -16, { s: 58.8, a: PLANO }], [PLANO, 67.3, -16, { s: 63.6, a: LAPIZ }], [LAPIZ, 72, -16, { s: 68.4 }],
  [LAPIZ, 77, -18.5], [LAPIZ, 78.9, -18.5, { s: 77 }], [PIXEL, 83.2, 0, { s: 79.8 }], [LAPIZ, 83.2, 2.2], [LAPIZ, 87.9, 2.2, { s: 84.2, a: PLANO }], [PLANO, 92, 2.2, { s: 89 }],
  [PLANO, 95.1, 2], [PLANO, 98, 2], [PIXEL, 102, 0, { s: 98.4 }], [PIXEL, 107.5, 0],
];
export function piloto(j, e) {
  const q = RUTA[e.i]; if (!q) return { x: 0, z: 0, salta: false };
  const [modo, x, z, o = {}] = q, p = j.p; if (!e.listo && j.suelo) { if (j.modo !== modo) cambia(j, modo); e.listo = j.modo === modo; e.sale = p.x; }
  const pulsa = !!(o.s && !e.salto && j.suelo && p.x >= o.s - 0.05); if (pulsa) e.salto = true;
  if (e.salto && o.a && !j.suelo && j.modo !== o.a && j.v.y < 6) cambia(j, o.a);
  const dx = x - p.x, dz = z - p.z, junto = Math.abs(dx) < 0.25 && (modo === PIXEL || Math.abs(dz) < 0.25);
  if (junto && j.suelo && (!o.s || e.salto)) { e.i++; e.listo = e.salto = false; }
  return { x: Math.abs(dx) < 0.12 ? 0 : Math.max(-1, Math.min(1, dx * 3)), z: Math.abs(dz) < 0.12 ? 0 : Math.max(-1, Math.min(1, dz * 3)), salta: e.salto, pulsa };
}
