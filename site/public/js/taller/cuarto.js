/**
 * Las reglas del taller y sus cuartos, sin gráficos: todo se puede probar en Node.
 *
 * Una caja es `firme` (siempre está), `carton` (en el plano azul es solo una línea y se
 * atraviesa) o `plan` (todavía no existe: solo se puede pisar en el plano azul).
 * En `pixel` la profundidad desaparece: lo que se ve junto, está junto.
 * En `cine` corre el tiempo; en las demás técnicas todo lo que se mueve queda congelado.
 *   mueve(t)  → [dx, dy] de una caja que va y viene
 *   ficha     → una ficha de dominó que cae hacia la derecha al empujarla
 *   caja, peso, empuja → un bulto que pesa, y que se puede empujar
 *   plato     → [balanza, lado]: baja si pesa más que el otro. Lo que no existe en la técnica no pesa
 *   puerta    → función que dice si se abre; `queda`: abierta una vez, no se cierra
 *   sube      → [botón, altura]: sube mientras alguien pise ese botón
 *   copia     → se puede cortar y pegar
 */
import { SALAS, LAPIZ, PIXEL, PLANO, CINE } from './salas.js';
export { SALAS, LAPIZ, PIXEL, PLANO, CINE };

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
  return (j.vivas = (j.pegada ? [...j.sala.cajas, j.pegada] : j.sala.cajas).map(b => {
    if (b.caja) { const o = j.cajas[b.i]; return { ...b, x0: b.x0 + o.x, x1: b.x1 + o.x, y0: b.y0 + o.y, y1: b.y1 + o.y, z0: b.z0 + o.z, z1: b.z1 + o.z }; }
    const alza = b.plato ? (b.plato[1] === 'a' ? -1 : 1) * (j.bal[b.plato[0]] || 0) : b.puerta ? (j.abiertas[b.i] || 0) * 4.9 : b.sube ? (j.alza[b.i] || 0) : null;
    if (alza != null) return { ...b, y0: b.y0 + alza, y1: b.y1 + alza };
    if (b.ficha) { const p = columnas(b, angulo(j.fichas[b.i])); return { ...b, partes: p, x0: p[0].x0, x1: p[p.length - 1].x1, y0: b.y, y1: Math.max(...p.map(q => q.y1)) }; }
    if (!b.mueve) return b; const [dx, dy] = b.mueve(j.reloj); return { ...b, x0: b.x0 + dx, x1: b.x1 + dx, y0: b.y0 + dy, y1: b.y1 + dy };
  }));
}
export const existe = (b, modo) => b.tipo === 'firme' || (b.tipo === 'carton' ? modo !== PLANO : modo === PLANO);
const choca = (b, p, modo) => p.x + R > b.x0 && p.x - R < b.x1 && p.y + ALTO > b.y0 && p.y < b.y1 && (modo === PIXEL || (p.z + R > b.z0 && p.z - R < b.z1));
export const solidas = (j, modo = j.modo) => vivas(j).filter(b => existe(b, modo)).flatMap(b => b.partes || [b]);
const encima = (a, b) => a.x1 > b.x0 + 0.02 && a.x0 < b.x1 - 0.02 && a.z1 > b.z0 + 0.02 && a.z0 < b.z1 - 0.02;

/** Balanzas, puertas, botones y bultos. Esto no depende de Cine: es el peso, no el tiempo. */
function mecanismos(j, dt, pasa, mudo) {
  const { sala, modo } = j, antes = vivas(j), p = j.p, base = {}, raiz = i => { let k = i, n = 0; while (base[k] != null && n++ < 6) k = base[k]; return k; };
  /* Cada bulto descansa en lo más alto que tenga debajo. */
  for (const b of antes) if (b.caja) { let s = null; for (const q of antes) if (q !== b && existe(q, modo) && !q.puerta && encima(b, q) && q.y1 <= b.y0 + 0.45 && (!s || q.y1 > s.y1)) s = q; if (s) base[b.i] = s.i; const o = j.cajas[b.i], y = s ? s.y1 : -99; o.y += y > b.y0 ? y - b.y0 : Math.max(y - b.y0, -11 * dt); if (b.y0 < -9) { j.cajas[b.i] = { x: 0, y: 0, z: 0 }; pasa.push(['bulto']); } }
  const yo = j.suelo && j.apoyo ? raiz(j.apoyo.i) : -1;
  for (let k = 0; k < j.bal.length; k++) {
    const w = { a: 0, b: 0 }; for (const q of antes) if (q.plato && q.plato[0] === k) { for (const b of antes) if (b.caja && existe(b, modo) && raiz(b.i) === q.i) w[q.plato[1]] += b.peso; if (yo === q.i) w[q.plato[1]]++; }
    j.pesos[k] = [w.a, w.b]; const meta = Math.max(-1.9, Math.min(1.9, (w.a - w.b) * 0.63)), d = meta - j.bal[k]; j.bal[k] += Math.sign(d) * Math.min(Math.abs(d), 4.4 * dt);
  }
  (sala.botones || []).forEach((q, k) => { const pisa = (u, s) => s && Math.abs(u.x - q.x) < 0.95 && Math.abs(u.z - q.z) < 0.95 && Math.abs(u.y - q.y) < 0.3, si = pisa(p, j.suelo && modo !== PIXEL) || !!(j.eco && pisa(j.eco.p, true)); if (si !== j.bot[k]) pasa.push([si ? 'hunde' : 'suelta', k]); j.bot[k] = si; });
  for (const b of sala.cajas) {
    if (b.puerta) { const v = j.abiertas[b.i] || 0, si = (b.queda && v >= 1) || (b.queda && j.fijas && j.fijas[b.i]) || b.puerta(j); if (si && b.queda && !(j.fijas ??= {})[b.i]) { j.fijas[b.i] = 1; if (!mudo) pasa.push(['abre', b.i]); } j.abiertas[b.i] = Math.max(0, Math.min(1, v + (si ? dt / 0.7 : -dt / 0.35))); }
    if (b.sube) { const v = j.alza[b.i] || 0, m = j.bot[b.sube[0]] ? b.sube[1] : 0; j.alza[b.i] = v + Math.sign(m - v) * Math.min(Math.abs(m - v), 2.1 * dt); }
  }
  j.vivas = null; const ya = vivas(j);
  if (j.suelo && j.apoyo && antes[j.apoyo.i]) { const a = antes[j.apoyo.i], b = ya[j.apoyo.i]; if (b.plato || b.caja || b.sube) p.y += b.y1 - a.y1; }
}

/* ── Guardar y cargar: el eco repite lo que hiciste ── */
export const estado = j => {
  if (!j.sabe.has('estado')) return null;
  if (!j.graba) { if (!j.suelo) return null; j.graba = { desde: { p: { ...j.p }, modo: j.modo }, q: [] }; j.eco = null; return 'guarda'; }
  j.graba.q.push([j.p.x, j.p.y, j.p.z, j.modo]); j.eco = { q: j.graba.q, t: 0, p: { ...j.graba.desde.p } }; j.p = { ...j.graba.desde.p }; j.v = { x: 0, y: 0, z: 0 }; j.modo = j.graba.desde.modo; j.suelo = true; j.apoyo = null; j.graba = null; return 'carga';
};
function repite(j, dt) { if (j.graba) { j.graba.t = (j.graba.t || 0) + dt; if (j.graba.q.length < j.graba.t * 30) j.graba.q.push([j.p.x, j.p.y, j.p.z, j.modo]); } const e = j.eco; if (!e || !e.q.length) return; e.t += dt; const k = Math.min(e.q.length - 1, e.t * 30), i = k | 0, f = k - i, a = e.q[i], b = e.q[Math.min(i + 1, e.q.length - 1)]; e.antes = e.p; e.p = { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, z: a[2] + (b[2] - a[2]) * f }; e.modo = a[3]; e.quieto = i >= e.q.length - 1; }

/* ── Cortar y pegar ── */
export const corta = j => {
  if (!j.sabe.has('corte') || !j.suelo) return null; const a = j.apoyo && j.apoyo.i < 900 ? j.sala.cajas[j.apoyo.i] : null; if (a && a.copia && (!j.clip || j.clip.i !== a.i)) { j.clip = a; return 'corta'; }
  if (!j.clip || (j.apoyo && j.apoyo.i >= 900)) return 'no'; const b = j.clip, p = j.p, n = j.sala.cajas.length, m = j.mira, z = (b.z1 - b.z0) / 2, h = b.y1 - b.y0; let q;
  if (b.ficha) q = { ...b, x: p.x + 1.4 + b.grueso, y: p.y, z0: p.z - z, z1: p.z + z }; else { const w = b.x1 - b.x0, x0 = m > 0 ? p.x + 0.6 : p.x - 0.6 - w; q = { ...b, x0, x1: x0 + w, y0: h > 1 ? p.y : p.y - h, y1: h > 1 ? p.y + h : p.y, z0: p.z - z, z1: p.z + z }; if (b.mueve) { const t0 = j.reloj; q.mueve = t => b.mueve(t - t0); } }
  q.i = n; q.pegada = true; delete j.fichas[n]; const viejo = j.pegada; j.pegada = q; j.vivas = null; if (solidas(j).some(s => s.i === n && choca(s, { ...p, y: p.y + 0.05 }, j.modo))) { j.pegada = viejo; j.vivas = null; return 'no'; } return 'pega';
};

export const crearPartida = (n = 0) => { const sala = typeof n === 'number' ? SALAS[n] : n; const j = {
  n, sala, p: { ...sala.inicio }, v: { x: 0, y: 0, z: 0 }, modo: LAPIZ, suelo: true, apoyo: sala.cajas[0], colgado: 0, pedido: 0, saltando: false, reloj: 0, fichas: {}, vivas: null,
  cajas: {}, bal: [], pesos: [], abiertas: {}, alza: {}, bot: [], graba: null, eco: null, clip: null, pegada: null,
  sabe: new Set(sala.sabe), piezas: 0, tomadas: new Set(), seguro: { ...sala.inicio }, fin: false, mira: 1, t: 0, caidas: 0, cambios: 0,
}; ordena(j); return j; };
/** Deja los bultos y las balanzas como al principio. */
export function ordena(j) {
  j.cajas = {}; j.sala.cajas.forEach(b => { if (b.caja) j.cajas[b.i] = { x: 0, y: 0, z: 0 }; }); j.bal = Array(j.sala.balanzas || 0).fill(0); j.pesos = j.bal.map(() => [0, 0]); j.bot = (j.sala.botones || []).map(() => false); j.vivas = null;
  if (j.sala.balanzas) for (let i = 0; i < 90; i++) mecanismos(j, 1 / 30, [], true);
}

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
  const pasa = [], { v, modo, sala } = j, plano = modo === PIXEL; j.t += dt; if (modo === CINE) corre(j, dt, pasa); if (sala.vivo) { repite(j, dt); mecanismos(j, dt, pasa); } const p = j.p;
  let mx = m.x, mz = plano ? 0 : m.z; const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
  const k = Math.min(1, (j.suelo ? 14 : 8) * dt); v.x += (mx * VEL - v.x) * k; v.z += (mz * VEL - v.z) * k; if (plano) v.z = 0;
  if (Math.abs(mx) > 0.1) j.mira = Math.sign(mx);
  if (j.arrastra > 0) j.arrastra -= dt; j.colgado = j.suelo ? 0.1 : j.colgado - dt; j.pedido = m.pulsa ? 0.13 : j.pedido - dt;
  if (j.pedido > 0 && j.colgado > 0) { v.y = SALTO; j.suelo = false; j.saltando = true; j.pedido = j.colgado = 0; j.apoyo = plano ? j.apoyo : null; pasa.push(['salta']); }
  if (j.saltando && !m.salta && v.y > 5) { v.y = 5; j.saltando = false; }
  v.y = Math.max(-26, v.y - G * dt * (v.y < 0 ? 1.12 : 1));
  const hay = solidas(j), libre = q => !hay.some(b => choca(b, q, modo)), frena = (b, e) => {
    if (j.suelo && b.y1 - p.y <= ESCALON && b.y1 > p.y) { const q = { ...p, y: b.y1 + 1e-4 }; if (libre(q)) { p.y = q.y; return; } }
    if (e === 'x' && b.ficha && v.x > 0) { if (modo === CINE && !j.fichas[b.i]) { j.fichas[b.i] = { t: 0.35 }; pasa.push(['empuja']); } else if (modo !== CINE && !j.fichas[b.i] && !j.topo) { j.topo = 1; pasa.push(['quieta']); } }
    if (b.empuja && existe(b, modo) && !plano && j.suelo && Math.abs(b.y0 - p.y) < 0.4) { const vm = Math.sign(v[e]) * Math.min(Math.abs(v[e]), 3.3), d = vm * dt, q = { ...b, [e + '0']: b[e + '0'] + d, [e + '1']: b[e + '1'] + d }; if (!hay.some(s => s.i !== b.i && encima(q, s) && s.y1 > q.y0 + 0.12 && s.y0 < q.y1 - 0.02)) { j.cajas[b.i][e] += d; b[e + '0'] += d; b[e + '1'] += d; j.vivas = null; j.arrastra = 0.12; p[e] = vm > 0 ? b[e + '0'] - R - 1e-4 : b[e + '1'] + R + 1e-4; v[e] = vm; return; } }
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
  /* El eco solo se siente desde arriba: sirve de escalón y no estorba. */
  const E = j.eco && j.eco.p; if (E && v.y <= 0 && Math.abs(E.x - p.x) < 0.72 && (plano || Math.abs(E.z - p.z) < 0.72) && p.y <= E.y + ALTO && p.y - v.y * dt >= E.y + ALTO - 0.12 && (!sobre || sobre.y1 < E.y + ALTO)) sobre = { tipo: 'eco', i: -1, y1: E.y + ALTO, z0: E.z - 0.7, z1: E.z + 0.7, x0: E.x, x1: E.x };
  if (sobre) { p.y = sobre.y1; v.y = 0; j.suelo = true; j.saltando = false; j.apoyo = sobre; if (!estaba && vy < -4) pasa.push(['cae', -vy]); if (sobre.tipo === 'firme' && !sobre.mueve && !sobre.ficha && !sobre.caja && !sobre.plato && !sobre.sube && !sobre.pegada && p.x > sobre.x0 + 0.5 && p.x < sobre.x1 - 0.5) j.seguro = { x: p.x, y: p.y, z: Math.max(sobre.z0 + 0.6, Math.min(sobre.z1 - 0.6, p.z)) }; }
  if (p.y < -9) { j.caidas++; j.p = { ...j.seguro }; j.v = { x: 0, y: 0, z: 0 }; j.modo = LAPIZ; j.suelo = true; if (!libreEn(j)) { j.fichas = {}; j.vivas = null; } pasa.push(['vuelve']); return pasa; }
  sala.cosas.forEach((o, i) => {
    if (j.tomadas.has(i) || Math.abs(o.x - p.x) > 1 || Math.abs(o.y - p.y) > 1.5 || (!plano && Math.abs(o.z - p.z) > 1.1)) return;
    j.tomadas.add(i); if (o.tipo === 'pieza') j.piezas++; else j.sabe.add(o.da); pasa.push([o.tipo, i, o.da]);
  });
  const M = sala.molde;
  if (!j.fin && Math.abs(p.x - M.x) < M.r && p.y >= M.y - 0.1 && (plano || Math.abs(p.z - M.z) < M.r + (j.n || j.sala !== SALAS[0] ? 5 : 0))) { if (j.piezas === 3) { j.fin = true; pasa.push(['fin']); } else if (!j.aviso) { j.aviso = 1; pasa.push(['faltan', 3 - j.piezas]); } } else if (Math.abs(p.x - M.x) > M.r + 1) j.aviso = 0;
  return pasa;
}
const lejos = (b, p) => Math.max(b.z0 - p.z, p.z - b.z1, 0), libreEn = j => !solidas(j).some(b => choca(b, { ...j.p, y: j.p.y + 0.02 }, j.modo));

/**
 * Sigue la solución del cuarto: sirve para comprobar que se puede terminar.
 * [técnica, x, z, opciones]: `s` salta al llegar a esa x; `a` cambia de técnica en el aire;
 * `hasta` espera ahí a que algo pase; `espera`, unos segundos; `u` usa la herramienta al llegar.
 */
export function piloto(j, e) {
  const q = j.sala.ruta[e.i]; if (!q) return { x: 0, z: 0, salta: false };
  const [modo, x0, z, o = {}] = q, p = j.p, x = x0 ?? (e.x ??= p.x); if (x0 == null) e.x = p.x; if (!e.listo && j.suelo) { if (j.modo !== modo) cambia(j, modo); e.listo = j.modo === modo; }
  const pulsa = !!(o.s != null && !e.salto && j.suelo && p.x >= o.s - 0.05); if (pulsa) e.salto = true;
  if (e.salto && o.a && !j.suelo && j.modo !== o.a && j.v.y < 6) cambia(j, o.a);
  const dx = x - p.x, dz = z - p.z, junto = (Math.abs(dx) < 0.25 || (o.sobre && j.apoyo && j.apoyo.i === o.sobre)) && (modo === PIXEL || Math.abs(dz) < 0.25);
  if (e.listo) e.t = (e.t || 0) + 1 / 60; if (e.listo && (o.hasta ? o.hasta(j) : o.espera ? e.t > o.espera : junto && j.suelo && (o.s == null || e.salto))) { if (o.u) e.usa = 1; e.i++; e.listo = e.salto = false; e.x = null; e.t = 0; }
  return { x: Math.abs(dx) < 0.12 ? 0 : Math.max(-1, Math.min(1, dx * 3)), z: Math.abs(dz) < 0.12 ? 0 : Math.max(-1, Math.min(1, dz * 3)), salta: e.salto, pulsa, usa: e.usa && !(e.usa = 0) };
}
