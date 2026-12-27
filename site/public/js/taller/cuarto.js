/**
 * Las reglas del taller y sus cuartos, sin gráficos: todo se puede probar en Node.
 *
 * Una caja es `firme` (siempre está), `carton` (en el plano azul es solo una línea y se
 * atraviesa) o `plan` (todavía no existe: solo se puede pisar en el plano azul).
 * En `pixel` la profundidad desaparece: lo que se ve junto, está junto.
 * En `cine` corre el tiempo; en las demás técnicas todo lo que se mueve queda congelado.
 *   mueve(t)  → [dx, dy] de una caja que va y viene
 *   ficha     → una ficha de dominó que cae hacia la derecha al empujarla
 */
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
    ...[[31.4, 2.6, 2.2, 0], [35.1, 3.6, 1.7, 1.2], [38.8, 4, 1.45, 2.6]].map(([x, m, w, f]) => c('firme', x, x + 2.3, m, -3, 3, { pinta: 'piston', mueve: t => [0, 3 * Math.sin(t * w + f)] })),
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
    [CINE, 29.4, 0, { hasta: j => { const v = vivas(j), h = [0.4, v[3].y1, v[4].y1, v[5].y1, 6.4]; return h.every((y, i) => !i || y - h[i - 1] < 1.9); } }],
    [LAPIZ, 32.5, 0, { s: 29.5 }], [LAPIZ, 36.2, 0, { s: 33.3 }], [LAPIZ, 39.9, 0, { s: 37 }], [LAPIZ, 44, 1, { s: 40.7 }], [LAPIZ, 45.2, 1.5],
    [CINE, 50.1, -1.4, { hasta: j => j.fichas[7] && j.fichas[7].t > 2.4 }], [LAPIZ, 48.4, -1.4], [LAPIZ, 53, -1.4, { s: 49.6 }], [LAPIZ, 60.5, -1.4],
    [CINE, 64.1, -1.4, { hasta: j => angulo(j.fichas[9]) > 0.86 }], [LAPIZ, 62.6, -1.4], [LAPIZ, 66, -1.4, { s: 63.4 }], [LAPIZ, 69.1, -1.4, {}], [LAPIZ, 73, -1.4, { s: 69 }], [LAPIZ, 76, 0],
    [CINE, 79, 0, { hasta: j => Math.abs(vivas(j)[11].x0 - 82.4) < 0.5 }], [PIXEL, 84.2, 0, { s: 79.7 }], [PIXEL, 90, 0, { s: 85.8 }], [LAPIZ, 91, 0],
    [CINE, 95, 0, { hasta: j => Math.abs(vivas(j)[13].x0 - 99.2) < 0.4 }], [PLANO, 100.8, 0, { s: 95.7 }], [PLANO, 106.7, 0, { s: 102.2, a: LAPIZ }], [LAPIZ, 112.6, 0, { s: 107.7 }], [LAPIZ, 117, 0],
  ],
};
for (const s of [uno, dos]) s.cajas = s.cajas.map((b, i) => ({ ...b, i }));
export const SALAS = [uno, dos];

export const R = 0.34, ALTO = 1.5, CAIDA = 2.3;
const VEL = 7, G = 34, SALTO = 12.2, ESCALON = 0.5;

/** Ángulo de una ficha: 0 de pie, π/2 en el suelo. Empieza despacio, como las de verdad. */
export const angulo = f => { if (!f || f.t <= 0) return 0; const k = Math.min(1, f.t / CAIDA); return k ** 2.1 * Math.PI / 2; };
/** Una ficha inclinada, en columnas delgadas para poder caminarla como rampa. */
function columnas(b, a) {
  const { x, y, alto: H, grueso: w } = b, S = Math.sin(a), K = Math.cos(a), P = [[0, 0], [-w * K, w * S], [-w * K + H * S, w * S + H * K], [H * S, H * K]].map(([u, v]) => [x + u, y + v]);
  if (a < 0.02) return [{ ...b, x0: x - w, x1: x, y0: y, y1: y + H }];
  const X = P.map(p => p[0]), a0 = Math.min(...X), a1 = Math.max(...X), n = Math.ceil((a1 - a0) / 0.4), o = [];
  for (let i = 0; i < n; i++) { const u0 = a0 + (a1 - a0) * i / n, u1 = a0 + (a1 - a0) * (i + 1) / n, m = (u0 + u1) / 2; let lo = 1e9, hi = -1e9; for (let k = 0; k < 4; k++) { const [px, py] = P[k], [qx, qy] = P[(k + 1) % 4]; if ((px - m) * (qx - m) <= 0 && px !== qx) { const h = py + (qy - py) * (m - px) / (qx - px); lo = Math.min(lo, h); hi = Math.max(hi, h); } } if (hi > lo) o.push({ ...b, x0: u0, x1: u1, y0: lo, y1: hi }); }
  return o;
}
/** Dónde está ahora cada caja del cuarto. Las fichas inclinadas traen sus columnas en `partes`. */
export function vivas(j) {
  if (j.vivas) return j.vivas;
  return (j.vivas = j.sala.cajas.map(b => {
    if (b.ficha) { const p = columnas(b, angulo(j.fichas[b.i])); return { ...b, partes: p, x0: p[0].x0, x1: p[p.length - 1].x1, y0: b.y, y1: Math.max(...p.map(q => q.y1)) }; }
    if (!b.mueve) return b; const [dx, dy] = b.mueve(j.reloj); return { ...b, x0: b.x0 + dx, x1: b.x1 + dx, y0: b.y0 + dy, y1: b.y1 + dy };
  }));
}
export const existe = (b, modo) => b.tipo === 'firme' || (b.tipo === 'carton' ? modo !== PLANO : modo === PLANO);
const choca = (b, p, modo) => p.x + R > b.x0 && p.x - R < b.x1 && p.y + ALTO > b.y0 && p.y < b.y1 && (modo === PIXEL || (p.z + R > b.z0 && p.z - R < b.z1));
export const solidas = (j, modo = j.modo) => vivas(j).filter(b => existe(b, modo)).flatMap(b => b.partes || [b]);

export const crearPartida = (n = 0) => { const sala = SALAS[n]; return {
  n, sala, p: { ...sala.inicio }, v: { x: 0, y: 0, z: 0 }, modo: LAPIZ, suelo: true, apoyo: sala.cajas[0], colgado: 0, pedido: 0, saltando: false, reloj: 0, fichas: {}, vivas: null,
  sabe: new Set(sala.sabe), piezas: 0, tomadas: new Set(), seguro: { ...sala.inicio }, fin: false, mira: 1, t: 0, caidas: 0, cambios: 0,
}; };

/** Cambia de técnica. Devuelve false si ahí no cabe: dentro de algo que en la otra técnica es sólido. */
export function cambia(j, modo) {
  if (modo === j.modo || !j.sabe.has(modo)) return false;
  const p = { ...j.p };
  /* Al volver del plano 2D uno queda sobre lo que está pisando, a la profundidad de eso. */
  if (j.modo === PIXEL && j.apoyo) p.z = Math.max(j.apoyo.z0 + 0.6, Math.min(j.apoyo.z1 - 0.6, p.z));
  if (solidas(j, modo).some(b => choca(b, { ...p, y: p.y + (b.ficha ? ESCALON : 0.02) }, modo))) return false;
  j.p = p; j.modo = modo; j.cambios++; return true;
}

/** El tiempo del cuarto: solo corre en Cine. Lo que se mueve lleva encima a quien lo pisa. */
function corre(j, dt, pasa) {
  const antes = vivas(j), a = j.suelo && j.apoyo ? antes[j.apoyo.i] : null; j.reloj += dt;
  for (const i in j.fichas) { const f = j.fichas[i], t0 = f.t; if (f.vuelve) { f.t -= dt * CAIDA / 1.1; if (f.t <= 0) delete j.fichas[i]; continue; } f.t += dt; if (t0 < CAIDA && f.t >= CAIDA) pasa.push(['golpe']); if (f.t > CAIDA + 3.5 && !(j.apoyo && j.apoyo.i === +i)) { f.vuelve = 1; f.t = CAIDA; } }
  j.vivas = null; const ya = vivas(j), p = j.p;
  if (a && a.mueve) { const b = ya[a.i]; p.x += b.x0 - a.x0; p.y += b.y1 - a.y1; }
  for (const b of solidas(j)) if ((b.mueve || b.ficha) && choca(b, p, j.modo)) { if (p.y > b.y1 - 1.3) { p.y = b.y1; if (j.v.y < 0) j.v.y = 0; } else p.x = p.x < (b.x0 + b.x1) / 2 || b.ficha ? b.x0 - R - 1e-3 : b.x1 + R + 1e-3; }
}

/** Avanza `dt` segundos. `m` trae x, z (-1..1) y salta (mantenido); `m.pulsa`, si el salto acaba de oprimirse. */
export function avanza(j, m, dt) {
  const pasa = [], { v, modo, sala } = j, plano = modo === PIXEL; j.t += dt; if (modo === CINE) corre(j, dt, pasa); const p = j.p;
  let mx = m.x, mz = plano ? 0 : m.z; const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
  const k = Math.min(1, (j.suelo ? 14 : 8) * dt); v.x += (mx * VEL - v.x) * k; v.z += (mz * VEL - v.z) * k; if (plano) v.z = 0;
  if (Math.abs(mx) > 0.1) j.mira = Math.sign(mx);
  j.colgado = j.suelo ? 0.1 : j.colgado - dt; j.pedido = m.pulsa ? 0.13 : j.pedido - dt;
  if (j.pedido > 0 && j.colgado > 0) { v.y = SALTO; j.suelo = false; j.saltando = true; j.pedido = j.colgado = 0; j.apoyo = plano ? j.apoyo : null; pasa.push(['salta']); }
  if (j.saltando && !m.salta && v.y > 5) { v.y = 5; j.saltando = false; }
  v.y = Math.max(-26, v.y - G * dt * (v.y < 0 ? 1.12 : 1));
  const hay = solidas(j), libre = q => !hay.some(b => choca(b, q, modo)), frena = (b, e) => {
    if (j.suelo && b.y1 - p.y <= ESCALON && b.y1 > p.y) { const q = { ...p, y: b.y1 + 1e-4 }; if (libre(q)) { p.y = q.y; return; } }
    if (e === 'x' && b.ficha && v.x > 0) { if (modo === CINE && !j.fichas[b.i]) { j.fichas[b.i] = { t: 0.35 }; pasa.push(['empuja']); } else if (modo !== CINE && !j.fichas[b.i] && !j.topo) { j.topo = 1; pasa.push(['quieta']); } }
    const a = e + '0', z = e + '1'; p[e] = v[e] > 0 ? b[a] - R - 1e-4 : b[z] + R + 1e-4; v[e] = 0;
  };
  p.x += v.x * dt; for (const b of hay) if (choca(b, p, modo)) frena(b, 'x');
  if (!plano) { p.z += v.z * dt; for (const b of hay) if (choca(b, p, modo)) frena(b, 'z'); }
  const estaba = j.suelo, vy = v.y; p.y += v.y * dt; j.suelo = false; let sobre = null;
  for (const b of hay) if (choca(b, p, modo)) {
    if (v.y <= 0) { if (!sobre || b.y1 > sobre.y1 || (b.y1 === sobre.y1 && lejos(b, p) < lejos(sobre, p))) sobre = b; } else { p.y = b.y0 - ALTO - 1e-4; v.y = 0; pasa.push(['techo']); break; }
  }
  /* Bajando una rampa los pies siguen pegados a ella. */
  if (!sobre && estaba && vy <= 0) for (const b of hay) if (b.ficha && choca(b, { ...p, y: p.y - ESCALON }, modo) && (!sobre || b.y1 > sobre.y1)) sobre = b;
  if (sobre) { p.y = sobre.y1; v.y = 0; j.suelo = true; j.saltando = false; j.apoyo = sobre; if (!estaba && vy < -4) pasa.push(['cae', -vy]); if (sobre.tipo === 'firme' && !sobre.mueve && !sobre.ficha && p.x > sobre.x0 + 0.5 && p.x < sobre.x1 - 0.5) j.seguro = { x: p.x, y: p.y, z: Math.max(sobre.z0 + 0.6, Math.min(sobre.z1 - 0.6, p.z)) }; }
  if (p.y < -9) { j.caidas++; j.p = { ...j.seguro }; j.v = { x: 0, y: 0, z: 0 }; j.modo = LAPIZ; j.suelo = true; if (!libreEn(j)) { j.fichas = {}; j.vivas = null; } pasa.push(['vuelve']); return pasa; }
  sala.cosas.forEach((o, i) => {
    if (j.tomadas.has(i) || Math.abs(o.x - p.x) > 1 || Math.abs(o.y - p.y) > 1.5 || (!plano && Math.abs(o.z - p.z) > 1.1)) return;
    j.tomadas.add(i); if (o.tipo === 'pieza') j.piezas++; else j.sabe.add(o.da); pasa.push([o.tipo, i, o.da]);
  });
  const M = sala.molde;
  if (!j.fin && Math.abs(p.x - M.x) < M.r && p.y >= M.y - 0.1 && (plano || Math.abs(p.z - M.z) < M.r + (j.n ? 5 : 0))) { if (j.piezas === 3) { j.fin = true; pasa.push(['fin']); } else if (!j.aviso) { j.aviso = 1; pasa.push(['faltan', 3 - j.piezas]); } } else if (Math.abs(p.x - M.x) > M.r + 1) j.aviso = 0;
  return pasa;
}
const lejos = (b, p) => Math.max(b.z0 - p.z, p.z - b.z1, 0), libreEn = j => !solidas(j).some(b => choca(b, { ...j.p, y: j.p.y + 0.02 }, j.modo));

/**
 * Sigue la solución del cuarto: sirve para comprobar que se puede terminar.
 * [técnica, x, z, opciones]: `s` salta al llegar a esa x; `a` cambia de técnica en el aire;
 * `hasta` espera ahí a que algo pase.
 */
export function piloto(j, e) {
  const q = j.sala.ruta[e.i]; if (!q) return { x: 0, z: 0, salta: false };
  const [modo, x0, z, o = {}] = q, p = j.p, x = x0 ?? (e.x ??= p.x); if (x0 == null) e.x = p.x; if (!e.listo && j.suelo) { if (j.modo !== modo) cambia(j, modo); e.listo = j.modo === modo; }
  const pulsa = !!(o.s && !e.salto && j.suelo && p.x >= o.s - 0.05); if (pulsa) e.salto = true;
  if (e.salto && o.a && !j.suelo && j.modo !== o.a && j.v.y < 6) cambia(j, o.a);
  const dx = x - p.x, dz = z - p.z, junto = (Math.abs(dx) < 0.25 || (o.sobre && j.apoyo && j.apoyo.i === o.sobre)) && (modo === PIXEL || Math.abs(dz) < 0.25);
  if (e.listo && (o.hasta ? o.hasta(j) : junto && j.suelo && (!o.s || e.salto))) { e.i++; e.listo = e.salto = false; e.x = null; }
  return { x: Math.abs(dx) < 0.12 ? 0 : Math.max(-1, Math.min(1, dx * 3)), z: Math.abs(dz) < 0.12 ? 0 : Math.max(-1, Math.min(1, dz * 3)), salta: e.salto, pulsa };
}
