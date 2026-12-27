/** EL TALLER: cambiar la forma de dibujar el mundo cambia sus reglas. Cada cuarto es un proyecto. */
import * as T from '../../vendor/three/three.module.min.js';
import { crearPartida, avanza, cambia, piloto, solidas, ordena, estado, corta, SALAS, LAPIZ, PIXEL, PLANO, CINE, R as RA } from './cuarto.js';
import { Dibujo } from './dibujo.js';
import { crearTaller, crearPersona, crearPieza, crearCartucho, crearFinal, crearBandera } from './figuras.js';
import { crearSonido } from './sonido.js';

const D = document, $ = q => D.querySelector(q), tactil = matchMedia('(pointer:coarse)').matches, calma = matchMedia('(prefers-reduced-motion:reduce)').matches, mix = (a, b, t) => a + (b - a) * t, tope = (v, a, b) => Math.max(a, Math.min(b, v)), curva = t => t * t * (3 - 2 * t);
const escena = new T.Scene(), dib = new Dibujo($('#lienzo'), tactil), son = crearSonido(), yo = crearPersona(), eco = crearPersona(true), bandera = crearBandera(); escena.add(yo.g, eco.g, bandera); eco.g.visible = bandera.visible = false;
const sombra = new T.Mesh(new T.CircleGeometry(0.42, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#4a4038' })); escena.add(sombra);

/** Lo que se cuenta de cada proyecto al terminar su cuarto. Todo sale de su caso. */
const CUARTOS = [
  { id: 'mark-1', n: 'Mark 1', regla: 'Lápiz, píxel y plano', img: '/img/casos/mark-1/caja-3d.webp', alt: 'Caja 3D diseñada en código', lugar: 'el molde', t: 'Acabas de armar lo que hago ahí: piezas planas, dibujadas en código, que se doblan hasta ser una caja de verdad.' },
  { id: 'super-8', n: 'Super 8', regla: 'El tiempo solo corre en Cine', img: '/img/casos/super-8/domino.webp', alt: 'Fichas de dominó animadas por código', lugar: 'la fila de dominó', t: 'Ahí aprendo animación 3D sin mover nada a mano: cada escena y cada corto salen de un script. Las fichas que caen también.' },
  { id: 'sgc', n: 'Talonaria', regla: 'Nada se abre si no cuadra', img: '/img/casos/sgc/diario-contable.webp', alt: 'Diario contable de Talonaria con asientos que cuadran', lugar: 'la balanza', t: 'Es la regla de Talonaria: cada operación con dinero crea su asiento contable, y si el asiento no cuadra, la operación no ocurre.' },
  { id: 'modo-7', n: 'Modo 7', regla: 'Guarda, carga y ayúdate', img: '/img/casos/modo-7/consola.webp', alt: 'Modo consola del sitio de Modo 7', lugar: 'la consola', t: 'Ahí hago correr juegos enteros en una pestaña del navegador, de Pixel Pong a DOOM. Las consolas emuladas también guardan y cargan la partida.' },
  { id: 'avatar-studio', n: 'Avatar Studio', regla: 'Corta y pega el mundo', img: '/img/casos/avatar-studio/semaforo.webp', alt: 'Portada de un video hecho en Avatar Studio', lugar: 'la línea de tiempo', t: 'Es mi estudio de videos cortos. Allá un corte es un dato, no un archivo: se cambia un pedazo y se vuelve a exportar sin rehacer nada.' },
];
let taller, final, objetos = [], sala = 0;
const lee = () => { try { return JSON.parse(localStorage.getItem('taller-hechos')) || {}; } catch (e) { return {}; } }, hechos = lee();
function monta(n) { if (taller) { taller.quita(); final.quita(); objetos.forEach(o => escena.remove(o)); } sala = n; j = crearPartida(n); taller = crearTaller(escena, j); final = crearFinal(escena, j.sala); objetos = j.sala.cosas.map(o => { const m = o.tipo === 'pieza' ? crearPieza(j.sala.id) : crearCartucho(o.da); m.position.set(o.x, o.y + 1.3, o.z); escena.add(m); return m; }); dib.empieza(j.sala.centro); foco.set(j.p.x, j.p.y, j.p.z); }
let j = crearPartida(), est = 'titulo', reloj = 0, plano2 = 0, congela = 0, foco = new T.Vector3(j.p.x, 0, j.p.z), giro = Math.PI / 2, est2 = 1, estV = 0, paso = 0, tFin = -1, bot = null, quieto = 0, maxX = -9, dichas = new Set(), pulsa = false, sacude = 0;
const NOMBRE = { lapiz: 'Lápiz', pixel: 'Píxel', plano: 'Plano', cine: 'Cine' };

/* ── Mandos ── */
const tecla = {}, dedo = { id: null, x: 0, y: 0, dx: 0, dy: 0, s: null };
const quiere = m => { if (est !== 'juega' || congela > 0) return; const antes = j.modo; if (m === antes) return; if (!j.sabe.has(m)) return; if (cambia(j, m)) tecnica(antes); else { son.toca('no'); dice('Aquí no cabes en ' + NOMBRE[m] + '. Muévete un poco.', 2.2); $('#yo-no').classList.remove('ve'); } };
const gira = d => { const L = [LAPIZ, PIXEL, PLANO, CINE].filter(m => j.sabe.has(m)); quiere(L[(L.indexOf(j.modo) + d + L.length) % L.length]); };
addEventListener('keydown', e => {
  if (!$('#caso').hidden) { if (e.key === 'Escape') cierra(); return; } if (e.metaKey || e.ctrlKey || e.altKey) return; if (/^(Arrow|Space)/.test(e.code) && est === 'juega') e.preventDefault(); if (e.repeat) return; tecla[e.code] = true;
  if (['Space', 'KeyX', 'KeyJ'].includes(e.code)) pulsa = true; const n = { Digit1: LAPIZ, Digit2: PIXEL, Digit3: PLANO, Digit4: CINE, Numpad1: LAPIZ, Numpad2: PIXEL, Numpad3: PLANO, Numpad4: CINE }[e.code]; if (n) quiere(n); if (e.code === 'KeyF' || e.code === 'Digit5') usa(); if (e.code === 'KeyE' || e.code === 'Tab') { if (est === 'juega') e.preventDefault(); gira(1); } if (e.code === 'KeyQ') gira(-1); if (e.code === 'KeyM') mudo(); if (e.code === 'KeyR' && est === 'juega') { j.p = { ...j.seguro }; j.v = { x: 0, y: 0, z: 0 }; j.graba = j.eco = null; ordena(j); vuelve(); } if (e.code === 'Escape' && est === 'juega') pausa(true); else if (e.code === 'Escape' && est === 'pausa') pausa(false);
});
addEventListener('keyup', e => { tecla[e.code] = false; }); addEventListener('blur', () => { for (const k in tecla) tecla[k] = false; });
$('#lienzo').addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; if (e.clientX < innerWidth * 0.5 && dedo.id == null) { Object.assign(dedo, { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }); } });
addEventListener('pointermove', e => { if (e.pointerId === dedo.id) { dedo.dx = tope((e.clientX - dedo.x) / 44, -1, 1); dedo.dy = tope((e.clientY - dedo.y) / 44, -1, 1); } });
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (e.pointerId === dedo.id) { dedo.id = null; dedo.dx = dedo.dy = 0; } if (e.pointerId === dedo.s) dedo.s = null; });
$('#salta').addEventListener('pointerdown', e => { e.preventDefault(); dedo.s = e.pointerId; pulsa = true; });
let pad = {}; const mandos = () => {
  const h = (...k) => (k.some(q => tecla[q]) ? 1 : 0); let x = h('ArrowRight', 'KeyD') - h('ArrowLeft', 'KeyA') + dedo.dx, z = h('ArrowDown', 'KeyS') - h('ArrowUp', 'KeyW') + dedo.dy, s = h('Space', 'KeyX', 'KeyJ') || dedo.s != null;
  const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (g) { if (Math.abs(g.axes[0]) > 0.2) x += g.axes[0]; if (Math.abs(g.axes[1]) > 0.2) z += g.axes[1]; const b = i => g.buttons[i] && g.buttons[i].pressed, u = i => b(i) && !pad[i]; if (u(0)) pulsa = true; s = s || b(0); if (u(5) || u(3)) gira(1); if (u(4)) gira(-1); if (u(2)) usa(); if (b(15)) x = 1; if (b(14)) x = -1; if (b(12)) z = -1; if (b(13)) z = 1; pad = {}; g.buttons.forEach((q, i) => { pad[i] = q.pressed; }); }
  return { x: tope(x, -1, 1), z: tope(z, -1, 1), salta: !!s, pulsa };
};

/* ── Textos ── */
let hasta = 0; const dice = (t, s = 6) => { const a = $('#dice'); a.innerHTML = t; a.classList.add('ve'); hasta = reloj + s; };
/** Pistas: solo aparecen si alguien lleva rato sin avanzar en ese tramo. */
const PISTAS = [[
  [9, 25, 9, () => 'Las repisas están lejos una de otra… a menos que el mundo sea plano. Prueba <b>Píxel</b> antes de saltar.'],
  [25, 34, 8, () => (j.modo === PIXEL ? 'En Píxel el libro azul lo tapa todo. En <b>Lápiz</b> tiene un lado por donde pasar.' : 'Rodea el libro azul por delante. Después, <b>Píxel</b> acerca la mesa de allá.')],
  [35, 44, 8, () => 'La pared es de cartón. En el <b>Plano</b> el cartón es solo una línea.'],
  [50, 71, 9, () => 'El cartón existe en Lápiz y lo naranja existe en el Plano. <b>Salta y cambia en el aire.</b>'],
  [71, 81, 10, () => 'Súbete a los libros del fondo y mira el mundo en <b>Píxel</b>.'],
  [81, 91, 10, () => 'Ponte en Lápiz, salta y cambia a <b>Plano</b> en el aire.'],
  [91, 99.5, 10, () => (j.piezas < 3 ? 'La última pieza está dentro de la caja. ¿De qué es la caja?' : 'Sal de la caja y busca el molde en <b>Píxel</b>.')],
], [
  [6, 11, 8, () => 'El vagón está quieto porque el tiempo está quieto. Pasa a <b>Cine</b> y espéralo en el borde.'],
  [24, 42, 10, () => 'Los pistones solo se mueven en <b>Cine</b>. Congélalos cuando hagan escalera, o súbete y deja que te lleven.'],
  [42.7, 58, 10, () => 'Empuja la ficha gigante en <b>Cine</b>: si el tiempo no corre, no se cae.'],
  [58, 71, 12, () => 'Si la ficha cae del todo, no alcanza. <b>Congélala a mitad de la caída</b> y súbela como una rampa.'],
  [71.5, 81, 12, () => 'Allá en el fondo pasa un vagón. Páralo a mitad del vacío y cruza en <b>Píxel</b>.'],
  [88, 110, 12, () => 'La tabla punteada también se mueve en Cine. Déjala en el medio, y pásala en el <b>Plano</b>.'],
], [
  [-9, 19, 14, () => 'Empuja el bulto de 3 al primer platillo. Lo que baja de un lado, sube del otro.'],
  [19, 26, 14, () => 'Al otro lado hay un 3. ¿Cuánto suman los dos bultos de aquí?'],
  [26, 39, 10, () => 'La puerta abre cuando los dos platillos <b>pesan igual</b>, sin ti encima.'],
  [39, 54, 10, () => 'Atrás hay otra balanza: 2 contra 1. Falta uno. <b>Tú también pesas.</b>'],
  [54, 60.5, 10, () => 'El 5 punteado solo pesa donde existe. Párate en el platillo vacío y cambia de técnica.'],
  [60.6, 74, 14, () => 'Un bulto solo existe en el <b>Plano</b>: ahí se puede empujar, y ahí pesa.'],
], [
  [0, 13.6, 12, () => `Guarda, ve al botón y <b>carga</b>: tu eco se queda pisándolo por ti.`],
  [13.6, 20, 12, () => 'Está muy alto para saltar… pero no si te subes encima de alguien. Deja un eco al pie del muro.'],
  [20, 34, 14, () => 'El ascensor sube mientras pisen el botón. Guarda, <b>espera un poco</b>, písalo y carga: te da tiempo de subirte.'],
  [34, 44, 14, () => 'Son dos botones a la vez. Uno está sobre un piso que solo existe en el <b>Plano</b>; a tu eco eso no le importa.'],
  [44, 53, 14, () => 'Cruza en <b>Píxel</b>, deja allá un eco y súbete encima de él.'],
], [
  [-1, 12, 12, () => 'Párate encima de los libros y <b>corta</b>. Después pégalos al pie de la mesa alta.'],
  [12, 31, 12, () => 'La regla es larga. Córtala y pégala en el borde: es un puente.'],
  [31, 42, 14, () => 'El ascensor quedó lejos de la mesa. Córtalo y pega una copia más cerca. Se mueve en <b>Cine</b>.'],
  [42, 63, 14, () => 'Desde el <b>Plano</b> puedes pararte en lo que no existe… y cortarlo.'],
  [63, 80, 16, () => 'Tumba la ficha, párate encima y córtala. La copia, más cerca del borde, sirve de rampa si la congelas.'],
]];

/* ── Partida ── */
function botones() { for (const b of D.querySelectorAll('[data-t]')) { const s = j.sabe.has(b.dataset.t); b.disabled = !s; b.hidden = !s && !j.sala.cosas.some(o => o.da === b.dataset.t); b.setAttribute('aria-pressed', b.dataset.t === j.modo); } $('#piezas').textContent = j.piezas; herramienta(); $('#tecnicas').classList.toggle('una', j.sabe.size < 2); D.body.dataset.t = j.modo; }
const enPantalla = () => { const v = new T.Vector3(yo.g.position.x, yo.g.position.y + 0.8, yo.g.position.z).project(dib.cam); return [v.x * 0.5 + 0.5, v.y * 0.5 + 0.5]; };
function herramienta() { const b = $('#usa'), e = j.sabe.has('estado'), c = j.sabe.has('corte'); b.hidden = !e && !c; const enc = c && j.suelo && j.apoyo && j.sala.cajas[j.apoyo.i] && j.sala.cajas[j.apoyo.i].copia && (!j.clip || j.clip.i !== j.apoyo.i), x = e ? (j.graba ? 'Cargar' : 'Guardar') : enc || !j.clip ? 'Cortar' : 'Pegar'; if (b.dataset.x !== x) { b.dataset.x = x; $('#usat').textContent = x; } b.classList.toggle('puede', !!enc || !!(e && j.graba)); }
function usa() {
  if (est !== 'juega' || congela > 0) return; if (j.sabe.has('estado')) { const m0 = j.modo, p0 = enPantalla(), q = estado(j); if (!q) return; son.toca(q); if (q === 'carga') { dib.mancha(...p0); congela = 0.12; est2 = 0.7; if (j.modo !== m0) tecnica(m0); } botones(); }
  else if (j.sabe.has('corte')) { const q = corta(j); if (!q) return; son.toca(q); if (q === 'no') dice(j.clip ? 'Aquí no cabe. Prueba en otro lado.' : 'Párate encima de algo con borde naranja para cortarlo.', 3); else est2 = q === 'corta' ? 0.75 : 1.2; botones(); }
}
function tecnica(antes) { dib.mancha(...enPantalla()); dib.estilo = j.modo; taller.modo(j.modo); son.tecnica(j.modo); son.toca(j.modo); botones(); if (j.modo === PIXEL || antes === PIXEL) congela = calma ? 0.05 : 0.5; est2 = 0.8; }
function vuelve() { const a = j.modo; j.modo = LAPIZ; dib.mancha(...enPantalla()); dib.estilo = LAPIZ; taller.modo(LAPIZ); son.tecnica(LAPIZ); son.toca('vuelve'); if (a === PIXEL) plano2 = 0; botones(); }
const SALUDO = ['', 'Aquí el tiempo está quieto. Busca el rollo de película.', 'Aquí nada se abre si no cuadra. Los bultos se empujan; el número es lo que pesan.', 'Busca el disquete: con él puedes guardar y cargar.', 'Busca las tijeras: con ellas puedes cortar pedazos del mundo.'];
function empieza(n = sala) { son.arranca(); if (n !== sala || j.t > 0) monta(n); est = 'juega'; tFin = -1; maxX = -9; quieto = 0; dichas = new Set(); congela = 0; dib.estilo = LAPIZ; taller.modo(LAPIZ); son.tecnica(LAPIZ); plano2 = 0; panel(null); botones(); dib.colorea(0, 0, n ? 24 : 12); dice(SALUDO[n] || (tactil ? 'Arrastra a la izquierda para moverte. Salta con el botón.' : 'Muévete con las flechas y salta con espacio.'), 7); }
function portada() { est = 'titulo'; son.pausa(false); son.tecnica(LAPIZ); monta(0); tFin = -1; plano2 = 0; dib.estilo = LAPIZ; taller.modo(LAPIZ); dib.colorea(0, 0, 12); lista(); panel('titulo'); }
function lista() { $('#cuartos').innerHTML = CUARTOS.map((c, i) => `<li><button type="button" class="b" data-c="${i}"><b>${i + 1}. ${c.n}</b><small>${hechos[c.id] ? 'Hecho en ' + hechos[c.id] : c.regla}</small></button></li>`).join(''); $('#cuartos').querySelectorAll('[data-c]').forEach(b => { b.onclick = () => empieza(+b.dataset.c); }); }
function pausa(x) { est = x ? 'pausa' : 'juega'; son.pausa(x); panel(x ? 'pausa' : null); }
const panel = id => { for (const p of ['titulo', 'pausa', 'fin']) $('#' + p).hidden = p !== id; D.body.dataset.est = est; const f = id && $('#' + id + ' [data-foco]'); if (f) f.focus({ preventScroll: true }); else if (D.activeElement) D.activeElement.blur(); };
const mudo = () => { son.mudo(!son.mudo()); pintaMudo(); }, pintaMudo = () => { $('#mudo').textContent = son.mudo() ? 'Sonido: no' : 'Sonido: sí'; }; pintaMudo();
$('#jugar').onclick = () => { const f = CUARTOS.findIndex(c => !hechos[c.id]); empieza(f < 0 ? 0 : f); }; $('#otra').onclick = () => empieza(); $('#sigue').onclick = () => (sala < CUARTOS.length - 1 ? empieza(sala + 1) : portada()); D.querySelectorAll('[data-portada]').forEach(b => { b.onclick = portada; }); $('#usa').addEventListener('pointerdown', e => { e.preventDefault(); usa(); }); $('#usa').addEventListener('click', e => { if (e.detail === 0) usa(); }); $('#seguir').onclick = () => pausa(false); $('#reinicia').onclick = () => { son.pausa(false); empieza(); }; $('#mudo').onclick = mudo; $('#pausar').onclick = () => est === 'juega' && pausa(true);
D.querySelectorAll('[data-t]').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); quiere(b.dataset.t); }); b.addEventListener('click', e => { if (e.detail === 0) quiere(b.dataset.t); }); }); D.addEventListener('visibilitychange', () => { if (D.hidden && est === 'juega') pausa(true); });

function pasa(L) {
  for (const [q, a, b] of L) {
    if (q === 'salta') { est2 = 1.28; son.toca('salta'); } else if (q === 'cae') { est2 = 1 - Math.min(0.42, a * 0.022); son.toca('cae', a); } else if (q === 'techo') son.toca('techo'); else if (q === 'vuelve') vuelve();
    else if (q === 'pieza') { objetos[a].visible = false; son.toca('pieza'); dib.colorea(j.p.x, j.sala.cosas[a].z, 34); botones(); dice(j.piezas === 3 ? `Tienes las tres piezas. Falta llevarlas a ${CUARTOS[sala].lugar}.`.replace('a el ', 'al ') : `Pieza ${j.piezas} de 3 para ${CUARTOS[sala].lugar}.`, 5); $('#marcador').classList.remove('ve'); void $('#marcador').offsetWidth; $('#marcador').classList.add('ve'); }
    else if (q === 'tecnica') { objetos[a].visible = false; son.toca('tecnica'); dib.colorea(j.p.x, j.sala.cosas[a].z, 34); botones(); const K = tactil ? '' : ` Tecla ${{ pixel: 2, plano: 3, cine: 4 }[b] || 'F'}.`; dice({ pixel: '<b>Píxel</b>: el mundo pierde la profundidad. Lo que se ve junto, queda junto.', plano: '<b>Plano</b>: aquí existe lo que falta por construir, y el cartón es solo una línea.', cine: '<b>Cine</b>: solo aquí corre el tiempo. Al cambiar de técnica, todo queda congelado.', estado: '<b>Guardar</b> marca este momento. <b>Cargar</b> te devuelve, y tu eco repite lo que hiciste.', corte: '<b>Cortar</b> copia lo que pisas, si tiene borde naranja. <b>Pegar</b> lo pone frente a ti.' }[b] + K, 9); const bt = $(`[data-t=${b}]`) || $('#usa'); bt.classList.add('nuevo'); setTimeout(() => bt.classList.remove('nuevo'), 6000); }
    else if (q === 'faltan') dice(a === 1 ? 'Todavía falta 1 pieza.' : `Todavía faltan ${a} piezas.`, 4); else if (q === 'empuja') { son.toca('empuja'); } else if (q === 'golpe') { son.toca('golpe'); est2 = Math.min(est2, 0.85); sacude = calma ? 0 : 0.35; } else if (q === 'quieta') dice('No se mueve: aquí el tiempo está quieto.', 3); else if (q === 'abre') { son.toca('abre'); if (sala === 2) { dice('¡Cuadró!', 2.5); dib.colorea(j.p.x, 0, 30); } } else if (['hunde', 'suelta', 'bulto'].includes(q)) son.toca(q);
    else if (q === 'fin') { const M = j.sala.molde, m = j.modo, d = final.modo || LAPIZ; tFin = 0; est = 'fin'; D.body.dataset.est = 'fin'; j.eco = j.graba = null; if (m === PIXEL) j.p.z = M.z + 4; if (sala) j.p.z = Math.max(j.p.z, M.z + 1.5); if (m !== LAPIZ) { j.modo = LAPIZ; tecnica(m); congela = 0; } if (d !== LAPIZ) setTimeout(() => { if (est === 'fin') { j.modo = d; tecnica(LAPIZ); congela = 0; } }, 2500); dib.colorea(M.x, M.z, 60); dib.colorea(j.sala.centro, -5, 130); $('#dice').classList.remove('ve'); }
  }
}
function simula(dt) {
  const antes = j.modo, m = bot ? piloto(j, bot) : mandos(); if (m.usa) usa(); if (bot && j.modo !== antes) tecnica(antes); const s = j.suelo; pasa(avanza(j, m, dt)); if (!bot) pulsa = false; if (!s && j.suelo) paso = 0;
  if (j.p.x > maxX + 1.5) { maxX = j.p.x; quieto = 0; } else quieto += dt; for (const [i, [a, b, t, f]] of PISTAS[sala].entries()) if (j.p.x > a && j.p.x < b && quieto > t && !dichas.has(i + j.modo)) { if ((a === 9 && !j.sabe.has(PIXEL)) || (sala === 3 && !j.sabe.has('estado')) || (sala === 4 && !j.sabe.has('corte'))) continue; dichas.add(i + j.modo); quieto = 0; dice(f(), 8); break; }
}

/* ── Cámara: de la perspectiva al plano, alejándose mientras se cierra el lente ── */
function camara(dt) {
  plano2 = tope(plano2 + (j.modo === PIXEL ? dt : -dt) / (calma ? 0.05 : 0.5), 0, 1); const k = curva(plano2), p = j.p, estrecha = dib.asp < 1 ? 1.85 : dib.asp < 1.4 ? 1.15 : 1;
  const ob = new T.Vector3(p.x + (j.modo === PIXEL ? 1.2 : 1.6) + j.v.x * 0.16, Math.max(p.y, j.suelo ? -99 : foco.y - 1.6), p.z); foco.x = mix(foco.x, ob.x, 1 - Math.exp(-5 * dt)); foco.y = mix(foco.y, ob.y, 1 - Math.exp(-(j.suelo ? 6 : 3) * dt)); foco.z = mix(foco.z, ob.z, 1 - Math.exp(-5 * dt));
  let alto = 13.4 * estrecha, inc = 0.4, lado = 0.13; if (est === 'titulo') { alto = 9.5 * estrecha; inc = 0.26; lado = 0.34 + Math.sin(reloj * 0.22) * 0.16; } if (tFin >= 0) { const f = curva(tope(tFin / 1.6, 0, 1)), [x, y, z, a] = final.foco(tFin, dib.asp < 1); if (tFin < 1.7) foco.set(mix(foco.x, x, f), mix(foco.y, y, f), mix(foco.z, z, f)); else { const q = 1 - Math.exp(-5 * dt); foco.set(mix(foco.x, x, q), mix(foco.y, y, q), mix(foco.z, z, q)); } alto = mix(alto, a * estrecha * (dib.asp < 1 && sala ? 1.35 : 1), f); lado = mix(lado, sala ? 0.16 : 0.3 + tFin * 0.1, f); inc = mix(inc, sala ? 0.24 : 0.5, f); }
  if (sacude > 0) { sacude -= dt; foco.y += (Math.random() - 0.5) * sacude * 0.5; } const fov = mix(40, 2, k), d = alto / 2 / Math.tan(fov * Math.PI / 360), a = inc * (1 - k), l = lado * (1 - k), y = foco.y + 1.7, pos = c => { c.position.set(foco.x + Math.sin(l) * Math.cos(a) * d, y + Math.sin(a) * d, foco.z + Math.cos(l) * Math.cos(a) * d); c.lookAt(foco.x, y, foco.z); };
  if (k >= 1) { const c = dib.orto; c.top = alto / 2; c.bottom = -alto / 2; c.right = alto / 2 * dib.asp; c.left = -c.right; c.updateProjectionMatrix(); pos(c); dib.cam = c; }
  else { const c = dib.persp; c.fov = fov; c.aspect = dib.asp; const lad = dib.asp > 1.2 ? (est === 'titulo' ? -190 : tFin > 0 ? 150 * curva(tope((tFin - final.dura + 1) / 1, 0, 1)) : 0) : 0; const baja = dib.asp < 1 && tFin > 0 ? 480 * curva(tope(tFin - final.dura + 1, 0, 1)) : 0; if (lad || baja) c.setViewOffset(1000, 1000 / dib.asp, lad, baja, 1000, 1000 / dib.asp); else c.clearViewOffset(); c.updateProjectionMatrix(); pos(c); dib.cam = c; }
}
function dibuja(dt) {
  const p = j.p, v = j.v, vel = Math.hypot(v.x, v.z), corre = j.suelo && vel > 0.6; estV += ((1 - est2) * 190 - estV * 15) * dt; est2 += estV * dt; const e = tope(est2, 0.55, 1.4);
  camara(dt); yo.g.position.set(p.x, p.y, dib.cam === dib.orto ? 60 : p.z); yo.k.scale.set(1 / Math.sqrt(e), e, 1 / Math.sqrt(e)); const obj = tFin >= 0 ? -2.2 : est === 'titulo' ? 0.5 : j.modo === PIXEL ? j.mira * Math.PI / 2 * 0.8 : vel > 0.4 ? Math.atan2(v.x, v.z) : giro; let g = obj - giro; g = Math.atan2(Math.sin(g), Math.cos(g)); giro += g * Math.min(1, 14 * dt); yo.g.rotation.y = giro; const E = j.eco, G2 = j.graba; eco.g.visible = !!E && est !== 'titulo'; bandera.visible = !!G2; if (G2) { const q = G2.desde.p; bandera.position.set(q.x, q.y, dib.cam === dib.orto ? 40 : q.z); } if (E) { const a = E.antes || E.p, vx = (E.p.x - a.x) / Math.max(dt, 0.001), vz = (E.p.z - a.z) / Math.max(dt, 0.001), an = Math.hypot(vx, vz) > 0.5; eco.g.position.set(E.p.x, E.p.y, dib.cam === dib.orto ? 55 : E.p.z); if (an) eco.g.rotation.y = Math.atan2(vx, vz); const s2 = an ? Math.sin(reloj * 13) * 0.8 : 0; eco.pi.rotation.x = s2; eco.pd.rotation.x = -s2; eco.bi.rotation.x = -s2; eco.bd.rotation.x = s2; }
  if (corre) { const a = paso; paso += vel * dt * 1.75; if (Math.floor(a / Math.PI) !== Math.floor(paso / Math.PI)) son.toca('paso'); } const s = corre ? Math.sin(paso) * 0.85 : 0, sube = !j.suelo; yo.pi.rotation.x = sube ? -0.7 : s; yo.pd.rotation.x = sube ? 0.45 : -s; yo.bi.rotation.x = sube ? -2.5 : -s; yo.bd.rotation.x = sube ? -2.5 : s; yo.bi.rotation.z = -0.16; yo.bd.rotation.z = 0.16; yo.k.position.y = corre ? Math.abs(Math.cos(paso)) * 0.07 : Math.sin(reloj * 2.4) * 0.012; yo.cab.rotation.z = corre ? Math.sin(paso) * 0.05 : 0;
  if (tFin > 1.5) { yo.bi.rotation.x = yo.bd.rotation.x = -2.7 + Math.sin(reloj * 9) * 0.2; }
  let y = -99; if (j.modo !== PIXEL) for (const b of solidas(j)) if (p.x > b.x0 - RA && p.x < b.x1 + RA && p.z > b.z0 - RA && p.z < b.z1 + RA && b.y1 <= p.y + 0.05 && b.y1 > y) y = b.y1; sombra.visible = y > -90; sombra.position.set(p.x, y + 0.03, p.z); sombra.scale.setScalar(tope(1.1 - (p.y - y) * 0.09, 0.45, 1.1));
  objetos.forEach((o, i) => { o.children[0].rotation.y = j.modo === PIXEL ? 0 : reloj * 1.7; o.children[1].rotation.z = reloj; o.position.y = j.sala.cosas[i].y + 1.3 + Math.sin(reloj * 2.6 + i) * 0.14; o.position.z = dib.cam === dib.orto ? 50 : j.sala.cosas[i].z; });
  if (taller.mueve(j) || (tFin >= 0 && tFin < final.dura)) cadaDos = !cadaDos, dib.sombras = dib.sombras || cadaDos; if (est === 'juega') herramienta();
  if (tFin >= 0) { const a = tFin; tFin += dt; final.anima(tFin, a, (q, i) => son.toca(q, i)); if (a < final.dura && tFin >= final.dura) termina(); }
  if (hasta && reloj > hasta) { $('#dice').classList.remove('ve'); hasta = 0; } dib.avanza(dt, reloj); dib.pinta(escena);
}
let cadaDos = false;
function termina() {
  const c = CUARTOS[sala], t = `${j.t / 60 | 0}:${String(j.t % 60 | 0).padStart(2, '0')}`; if (!bot) { hechos[c.id] = t; try { localStorage.setItem('taller-hechos', JSON.stringify(hechos)); } catch (e) { /* sin memoria se juega igual */ } }
  $('#ftiempo').textContent = t; $('#fcaidas').textContent = j.caidas; $('#fcambios').textContent = j.cambios; $('#fn').textContent = c.n; $('#ftexto').textContent = c.t; const im = $('#fimg'); im.src = c.img; im.alt = c.alt; im.classList.toggle('alta', c.id === 'avatar-studio'); $('#sigue').textContent = sala < CUARTOS.length - 1 ? `Siguiente: ${CUARTOS[sala + 1].n}` : 'Volver a los cuartos'; $('#caso').setAttribute('aria-label', c.n); panel('fin');
}
let ant = 0; const cuadro = ms => { requestAnimationFrame(cuadro); const dt = Math.min((ms - ant) / 1000 || 0, 0.05); ant = ms; if (est === 'pausa') return; reloj += dt; if (congela > 0) congela -= dt; else if (est === 'juega') { const n = Math.ceil(dt * 120) || 1; for (let i = 0; i < n && est === 'juega' && congela <= 0; i++) simula(dt / n); } dibuja(dt); };

/* ── El caso, que se lee aquí mismo ── */
async function abre() { try { const c = (await fetch('/js/versions-casos.json').then(r => r.json())).casos[CUARTOS[sala].id]; $('#ctx').innerHTML = c.h; $('#ctx').querySelectorAll('a').forEach(a => { const u = a.getAttribute('href'); a.replaceWith(u.startsWith('#sitio=') ? `${a.textContent} (${decodeURIComponent(u.slice(7))})` : a.textContent); }); $('#caso').hidden = false; $('#ccerrar').focus(); } catch (e) { dice('No se pudo cargar. Inténtalo otra vez.', 4); } }
const cierra = () => { $('#caso').hidden = true; $('#leer').focus(); }; $('#leer').onclick = abre; $('#ccerrar').onclick = cierra;

monta(0); dib.prepara(); dib.estilo = LAPIZ; taller.modo(LAPIZ); dib.colorea(0, 0, 12); lista(); botones(); panel('titulo'); D.body.classList.add('listo'); requestAnimationFrame(cuadro);
/** Para las pruebas. */
window.TALLER = { get j() { return j; }, get est() { return est; }, get tFin() { return tFin; }, SALAS, empieza, usa, quiere, piloto(x) { bot = x ? { i: 0 } : null; }, ir(x, y, z, sabe = [LAPIZ, PIXEL, PLANO, CINE]) { j.p = { x, y, z }; j.v = { x: 0, y: 0, z: 0 }; sabe.forEach(s => j.sabe.add(s)); foco.set(x, y, z); botones(); } };
