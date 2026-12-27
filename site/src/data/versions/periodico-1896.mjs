// @ts-check
/**
 * «Periódico, 1896» — la primera plana de un diario de fin de siglo. Página única.
 *
 * Se recrea la hoja sábana de la prensa de la década de 1890: columnas estrechas
 * con corondeles, titulares en escalera, grabados a línea, avisos clasificados y,
 * en la edición extra, el titular gigante y la tinta amarilla de la guerra entre
 * el World de Pulitzer y el Journal de Hearst (1895-1898). El gesto es comprar otra
 * edición: la página se vuelve a armar. Los grabados son tramas SVG calculadas en
 * el navegador a partir de las pantallas reales.
 * Fuentes: Wikipedia, «Yellow journalism» y «Crossword».
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;

/** Crucigrama: fila, columna, dirección, palabra y pista. */
/** @type {[number,number,'h'|'v',string,string][]} */
const WORDS = [
  [0, 0, 'h', 'PYTHON', 'Lenguaje con nombre de culebra. También es del grupo «Principal».'],
  [4, 0, 'h', 'MEDELLIN', 'Ciudad desde donde despacha el señor Santander.'],
  [9, 2, 'h', 'REACT', 'Con ella se armó la pantalla de iRocket.'],
  [0, 0, 'v', 'PRISMA', 'Descompone la luz y, en el grupo «Datos y APIs», las consultas.'],
  [2, 5, 'v', 'SALUD', 'Primer sector de los tres en que ha trabajado.'],
  [2, 7, 'v', 'KINORA', 'Estudio creativo donde la IA propone y la persona aprueba.'],
  [4, 2, 'v', 'DOCKER', 'Estibador del puerto que mueve contenedores.'],
];

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=League+Gothic&family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&family=UnifrakturCook:wght@700&display=swap');
:root{--ink:#1d1812;--paper:#e9dfc6;--spot:#1d1812;--r:#1d181299}
*{box-sizing:border-box}body{margin:0;background:#4b3d2c radial-gradient(#5d4c38,#32281c);color:var(--ink);font:15px/1.32 "Old Standard TT","Bodoni 72",Didot,Georgia,serif;padding:14px 12px 40px;overflow-x:hidden}
a{color:inherit}button{font:inherit;color:inherit}
:focus-visible{outline:3px solid #a3271b;outline-offset:2px}
.kiosk{max-width:1240px;margin:0 auto 12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:#f0e6cd}
.kiosk p{margin:0 auto 0 0;font-style:italic}.kiosk button{background:#231b12;border:1px solid #b9a67f;color:#f0e6cd;padding:8px 14px;cursor:pointer;font:400 21px/1 "League Gothic",Impact,sans-serif;letter-spacing:.05em;text-transform:uppercase}
.kiosk button[aria-pressed=true]{background:#f0e6cd;color:#1d1812}
.sheet{position:relative;max-width:1240px;margin:auto;padding:18px 26px 26px;background-color:var(--paper);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .1 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E"),linear-gradient(90deg,#0000 49.7%,#8a6f4540 50%,#0000 50.6%),linear-gradient(#0000 49.8%,#8a6f4538 50%,#0000 50.4%);box-shadow:0 2px 0 #cdbf9d,0 4px 0 #b3a47f,0 24px 60px #000a;transition:background-color .5s}
.top{display:grid;grid-template-columns:190px 1fr 190px;gap:18px;align-items:center;text-align:center}
.ear{border:1px solid;outline:1px solid;outline-offset:2px;padding:7px 8px;font-size:12.5px;line-height:1.25}.ear b{display:block;font:400 19px/1.05 "League Gothic",Impact,sans-serif;letter-spacing:.03em;text-transform:uppercase}
.mast{font:700 clamp(46px,8.4vw,112px)/.86 "UnifrakturCook","Old English Text MT",serif;margin:0;letter-spacing:-.01em}
.folio{display:flex;justify-content:space-between;gap:10px;border-top:3px double;border-bottom:3px double;padding:3px 2px;margin:10px 0 12px;font-size:13px;text-transform:uppercase;letter-spacing:.05em}
.page{display:grid;grid-template-columns:repeat(6,1fr);column-gap:23px;row-gap:15px;grid-auto-flow:dense}
.page>*{position:relative;min-width:0}
.page>*::before{content:"";position:absolute;left:-12px;top:0;bottom:-8px;border-left:1px solid var(--r)}
.page>*::after{content:"";position:absolute;left:0;right:0;bottom:-8px;border-bottom:1px solid var(--r)}
h1,h2,h3{margin:0;font-weight:400;text-wrap:balance}
.lead h1{font-family:"League Gothic",Impact,sans-serif;text-transform:uppercase;line-height:.9;letter-spacing:.005em;text-align:center;font-size:clamp(46px,8.1vw,116px)}
.deck{text-align:center;margin:8px auto 0;max-width:38em}.deck span{display:block;padding:5px 0}.deck span+span::before{content:"";display:block;width:70px;border-top:1px solid;margin:0 auto 7px}.deck span:first-child{font-size:21px;font-weight:700}
.lead .txt{columns:3;column-gap:22px;column-rule:1px solid var(--r);margin-top:10px;text-align:justify;hyphens:auto}
.txt p{margin:0;text-indent:1.1em}.txt p:first-child{text-indent:0}.txt p:first-child::first-letter{float:left;font:400 57px/.8 "Abril Fatface",serif;padding:5px 6px 0 0}
.k{font:400 27px/1 "League Gothic",Impact,sans-serif;text-transform:uppercase;text-align:center;letter-spacing:.02em}.k2{font:700 19px/1.08 "Old Standard TT",serif;text-align:center}.k3{font:400 24px/1 "Abril Fatface",serif;text-align:center}
.sub{text-align:center;font-style:italic;margin:3px 0 6px}.sub::after{content:"";display:block;width:44px;border-top:1px solid;margin:5px auto 0}
article p,aside p{margin:0 0 6px;text-align:justify;hyphens:auto}
.plate{display:block;width:100%;padding:0;margin:0 0 7px;border:1px solid;background:#0000;cursor:zoom-in;position:relative;overflow:hidden;aspect-ratio:var(--ar,3/2)}
.plate svg,.plate img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;object-position:top}.plate img{filter:grayscale(1) sepia(.35) contrast(1.2);mix-blend-mode:multiply}
.plate.cut img{opacity:0}.plate.cut[aria-pressed=true] img{opacity:1;filter:none;mix-blend-mode:normal}.plate[aria-pressed=true] svg{opacity:0}.plate path{fill:var(--ink)}
.cap{font-size:12px;text-align:center;font-style:italic;margin:-3px 0 7px}
table{border-collapse:collapse;width:100%;font-size:14px}td,th{text-align:left;vertical-align:top;padding:4px 4px 4px 0;border-top:1px dotted var(--r);font-weight:400}thead th{border:0;font-size:11.5px;text-transform:uppercase;letter-spacing:.05em}th[scope=row]{font-weight:700;white-space:nowrap}
.ads{columns:3;column-gap:22px;column-rule:1px solid var(--r)}
.ad{break-inside:avoid;position:relative;margin:0 0 9px;padding:6px 8px 7px;border:1px solid;font-size:13.5px;text-align:center}.ad:nth-child(3n+1){border:3px double}.ad:nth-child(4n){background:var(--ink);color:var(--paper)}
.ad a{display:block;text-decoration:none;font:400 23px/1 "Abril Fatface",serif}.ad:nth-child(3n) a{font:400 29px/.95 "League Gothic",Impact,sans-serif;text-transform:uppercase}.ad:nth-child(3n+2) a{font:700 26px/1 "UnifrakturCook",serif}.ad a:hover{text-decoration:underline}.ad i{display:block;font-size:12px;margin-top:2px}
.ad button{position:absolute;right:2px;top:2px;width:26px;height:26px;border:0;background:none;padding:5px;cursor:pointer;opacity:.6}.ad button:hover{opacity:1}.ad svg{width:100%;height:100%;display:block}
.ad .ring{position:absolute;inset:-9px -7px;width:calc(100% + 14px);height:calc(100% + 18px);pointer-events:none;display:none;overflow:visible}.ad.on .ring{display:block}.ring path{fill:none;stroke:#b3261a;stroke-width:3;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:900;animation:ring .7s ease-out}@keyframes ring{from{stroke-dashoffset:900}to{stroke-dashoffset:0}}
.mk .sub{text-align:center}.mk p:not(.sub){margin:5px 0 0;text-align:left}.mk b{font-variant:small-caps;font-size:16px}
.xw{display:grid;grid-template-columns:minmax(0,250px) 1fr;gap:16px;align-items:start}
.grid{display:grid;grid-template-columns:repeat(8,1fr);background:var(--ink);gap:1.5px;border:1.5px solid var(--ink)}
.grid span{aspect-ratio:1;position:relative;min-width:0;min-height:0;overflow:hidden}.grid .c{background:#f6efdc}.grid i{position:absolute;left:2px;top:0;font:9px/1.1 "Old Standard TT",serif;pointer-events:none}
.grid input{width:100%;height:100%;border:0;padding:3px 0 0;background:none;text-align:center;font:400 21px/1 "Abril Fatface",serif;color:var(--ink);text-transform:uppercase;border-radius:0}.grid input:focus{background:#e7c64a;outline:0}.grid .bad{color:#b3261a}
.clues{font-size:13.5px}.clues ol{margin:0 0 6px;padding:0;list-style:none}.clues b{margin-right:4px}
.act{background:none;border:1px solid;padding:7px 12px;cursor:pointer;font-weight:700;margin:4px 6px 0 0}.act:hover{background:var(--ink);color:var(--paper)}
.tel{border:3px double;padding:12px;text-align:center}.tel p{text-align:center}.tel a{display:block;font:400 32px/1.1 "League Gothic",Impact,sans-serif;text-transform:uppercase}
.nav{grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:center;gap:2px 20px;font-size:14px}.nav a{padding:3px 0}
/* Tres ediciones: la misma plomada, otra maqueta. */
.lead{grid-column:span 4;grid-row:span 2}.w2{grid-column:span 2}.w3{grid-column:span 3}.w4{grid-column:span 4}.w6{grid-column:1/-1}
[data-ed=tarde] .lead{grid-column:span 3}[data-ed=tarde] .lead h1{font:400 clamp(38px,4.7vw,66px)/.98 "Abril Fatface",serif;text-transform:none}[data-ed=tarde] .lead .txt{columns:2}[data-ed=tarde]{--paper:#ead0ae}
[data-ed=extra]{--paper:#efe4c4;--spot:#a81d12}[data-ed=extra] .lead{grid-column:1/-1}[data-ed=extra] .lead h1{font-size:clamp(78px,20vw,262px);line-height:.82;color:var(--spot);text-shadow:4px 4px 0 #f2c515}[data-ed=extra] .lead .txt{columns:4}[data-ed=extra] .mast{font-size:clamp(34px,4.6vw,60px)}[data-ed=extra] .deck span:first-child{font:400 40px/1 "League Gothic",Impact,sans-serif;text-transform:uppercase;background:#f2c515;padding:6px 12px 3px}
.inkjet{animation:press .55s}@keyframes press{0%{opacity:0;filter:blur(3px)}40%{opacity:.5;transform:translateY(3px)}100%{opacity:1}}
.colo{font-size:13px;text-align:center;border-top:3px double;margin-top:24px;padding-top:9px}
@media (max-width:900px){.page{grid-template-columns:repeat(2,1fr)}.page>*,.page .w3,.page .w4,[data-ed] .page .lead{grid-column:1/-1}.page>.w2{grid-column:span 1}.top{grid-template-columns:1fr 1fr}.top>div:nth-child(2){grid-column:1/-1;grid-row:1}}
@media (max-width:560px){body{padding:8px 0 30px;font-size:16px}.kiosk{padding:0 10px}.kiosk p{width:100%}.sheet{padding:14px 14px 22px}.page>.w2{grid-column:1/-1}.page>*::before{display:none}.lead .txt,[data-ed] .lead .txt,.ads{columns:1}.xw{grid-template-columns:1fr}.folio{font-size:11px}.folio span:nth-child(2){display:none}.clues{font-size:15px}.top{gap:10px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>`;

const PENCIL = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14l1-4 8-8 3 3-8 8z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
const RING = '<svg class="ring" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M52 3C20 1 2 14 3 32s24 26 52 25 43-12 42-29S76 2 40 6"/></svg>';

/** Rejilla del crucigrama a partir de WORDS. */
function crossword() {
  /** @type {Record<string,string>} */ const L = {}; /** @type {Record<string,number>} */ const N = {}; let n = 0;
  for (const [r, c, d, w] of WORDS) for (let i = 0; i < w.length; i++) L[d === 'h' ? `${r},${c + i}` : `${r + i},${c}`] = w[i];
  for (let r = 0; r < 10; r++) for (let c = 0; c < 8; c++) if (WORDS.some(w => w[0] === r && w[1] === c)) N[`${r},${c}`] = ++n;
  let g = '';
  for (let r = 0; r < 10; r++) for (let c = 0; c < 8; c++) { const k = `${r},${c}`; g += L[k] ? `<span class="c">${N[k] ? `<i>${N[k]}</i>` : ''}<input data-k="${k}" data-a="${L[k]}" maxlength="1" autocomplete="off" autocapitalize="characters" aria-label="Fila ${r + 1}, columna ${c + 1}"></span>` : '<span></span>'; }
  const cl = (/** @type {'h'|'v'} */ d) => WORDS.filter(w => w[2] === d).map(w => `<li><b>${N[`${w[0]},${w[1]}`]}.</b>${esc(w[4])}</li>`).join('');
  return `<div class="xw"><div class="grid" id="xw">${g}</div><div class="clues"><b>Horizontales</b><ol>${cl('h')}</ol><b>Verticales</b><ol>${cl('v')}</ol>
<button class="act" id="chk">Revisar</button><button class="act" id="sol">Ver la solución</button><p id="xm" aria-live="polite"><i>Los pasatiempos cruzados llegaron a los diarios en 1913. Este se imprimió con diecisiete años de adelanto.</i></p></div></div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'periodico-1896',
  title: 'Periódico, 1896 — Iván Santander',
  render(p) {
    const [now] = p.experience, c = p.cases, views = p.numbers[2];
    const plate = (/** @type {number} */ i, /** @type {string} */ ar) => { const im = c[i].media.images[0]; return `<button class="plate" style="--ar:${ar}" aria-pressed="false" aria-label="Grabado de ${esc(c[i].name)}: ver la pantalla original"><img src="${esc(im.src)}" alt="${esc(im.alt)}"></button>`; };
    const story = (/** @type {number} */ i, /** @type {string} */ k, /** @type {string} */ ar, /** @type {string} */ cls, /** @type {string} */ order) => `<article class="${cls}" id="c${i}" data-o="${order}"><h2 class="${k}">${esc(c[i].name)}</h2><p class="sub">${esc(c[i].meta)}</p>${plate(i, ar)}<p class="cap">Grabado de nuestro taller. Tóquelo para ver la pantalla.</p><p>${esc(c[i].description)} <i>Compuesto con ${esc(c[i].stack.join(' y '))}.</i>${c[i].link ? ` Sigue en ${ext(c[i].link.href, c[i].link.label)}.` : ''}</p></article>`;
    const eds = {
      manana: { price: 'Un centavo', time: 'Edición de la mañana', h: 'Simplifica sistemas que crecieron más rápido que su equipo', d: [`El señor ${p.profile.name} no detiene las entregas`, p.profile.roleFull, p.profile.location], t: [`«${p.profile.lead}»`, `${now.roles[0].title} «${now.roles[0].desc}»`, `${now.roles[1].title} «${now.roles[1].desc}»`, `${now.roles[2].title} «${now.roles[2].desc}»`, p.copy.aboutLead] },
      tarde: { price: 'Un centavo', time: 'Edición de la tarde', h: `${p.projects.length} inventos salen del taller de un solo hombre`, d: [p.copy.projectsHeading, p.copy.projectsIntro], t: [`${p.projects[0].title}: así se anuncia ${p.projects[0].short}, primero de la lista. ${p.projects[0].note}.`, `Le sigue ${p.projects[1].short}. ${p.projects[1].title}.`, `${p.projects[3].short}: ${p.projects[3].title.toLowerCase()}. ${p.projects[4].short}: ${p.projects[4].title.toLowerCase()}. ${p.projects[5].short}: ${p.projects[5].title.toLowerCase().replace('webassembly', 'WebAssembly')}.`, 'Los demás aparecen en los avisos clasificados de esta misma hoja; el lector puede marcarlos con lápiz rojo.'] },
      extra: { price: 'Dos centavos', time: '¡Extra! ¡Extra!', h: `¡${views.value} de vistas!`, d: [views.label.replace('vistas ', '').replace('mi estudio', 'su estudio'), 'La cifra es exacta; el tamaño de la letra, no tanto'], t: [`La cifra corresponde a ${p.projects[0].short}. ${p.projects[0].title}. ${p.projects[0].note}.`, `Escribe software desde ${p.numbers[0].value} y ha trabajado en ${p.numbers[3].value} sectores: salud, fintech y SaaS.`, 'Esta redacción aclara que en 1896 los diarios de Pulitzer y Hearst peleaban por lectores con titulares de este porte. De esa pelea salió el nombre de prensa amarilla.', `Quien prefiera la sobriedad puede pedir la edición de la mañana.`] },
    };
    return `${STYLE}
<div class="kiosk" role="group" aria-label="Elegir edición"><p>Voceador: ¿cuál le doy, mi señor?</p><button data-e="manana" aria-pressed="true">Mañana</button><button data-e="tarde" aria-pressed="false">Tarde</button><button data-e="extra" aria-pressed="false">¡Extra!</button></div>
<div class="sheet" id="sheet" data-ed="manana">
<header><div class="top"><div class="ear"><b>El tiempo</b><span id="tp">Sereno al amanecer.</span></div><div><p class="mast">El Despliegue</p></div><div class="ear"><b id="pr">Un centavo</b>Fundado en ${esc(p.numbers[0].value)}. Se imprime en ${esc(p.profile.locationShort)}.</div></div>
<div class="folio"><span id="tm">Edición de la mañana</span><span>Diario de sistemas en producción</span><span>Año 1896 · Hoja única</span></div></header>
<main class="page" id="page">
<nav class="nav" aria-label="Sumario"><a href="#c0">Trabajo</a><a href="#vapores">Trayectoria</a><a href="#editorial">Editorial</a><a href="#avisos">Avisos</a><a href="#cruci">Crucigrama</a><a href="#tel">Telégrafo</a></nav>
<article class="lead" data-o="0"><h1 id="h">Titular del día</h1><p class="deck" id="d"></p><div class="txt" id="t"></div></article>
${story(0, 'k', '3/2', 'w2', '1,2,3')}
<aside class="w2 mk" data-o="2,4,1"><h2 class="k3">Precios del mercado</h2><p class="sub">Géneros que hay en bodega</p>${p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}.</p>`).join('')}</aside>
<section class="w4" id="vapores" data-o="3,6,4"><h2 class="k">Entrada y salida de vapores</h2><p class="sub">${esc(p.copy.experienceTitle)} del señor Santander, puerto por puerto</p><table><thead><tr><th>Puerto</th><th>Estadía</th><th>Carga declarada</th></tr></thead><tbody>${p.experience.map(j => `<tr><th scope="row">${esc(j.org)}</th><td>${esc(j.period)}</td><td>${j.roles.map(r => `<i>${esc(r.title)}</i> ${esc(r.desc)}`).join('<br>')}</td></tr>`).join('')}</tbody></table></section>
${story(2, 'k2', '4/3', 'w2', '4,3,2')}
<section class="w3" id="editorial" data-o="5,8,5"><h2 class="k3">Editorial: ${esc(p.copy.waysTitle.toLowerCase())}</h2><p class="sub">Cuatro costumbres de esta casa</p>${p.waysOfWorking.map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('')}</section>
<section class="w3" data-o="6,9,6"><h2 class="k3">Consejos a los capitanes</h2><p class="sub">${esc(p.copy.leadershipTitle)}</p>${p.leadership.map(w => `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p>`).join('')}</section>
${story(1, 'k', '3/4', 'w2', '7,5,9')}${story(3, 'k2', '3/4', 'w2', '8,7,8')}${story(4, 'k3', '3/4', 'w2', '9,10,7')}
<section class="w6" id="avisos" data-o="10,1,11"><h2 class="k">Avisos clasificados</h2><p class="sub">${esc(p.copy.projectsTitle)}. Marque con lápiz los que le interesen: <b id="mk">ninguno marcado</b></p><div class="ads">${p.projects.map((x, i) => `<div class="ad" data-i="${i}">${RING}<a href="${projectUrl(x)}">${esc(x.short)}</a>${esc(x.title)}.<i>${esc(x.note)}</i><button aria-pressed="false" aria-label="Marcar ${esc(x.short)} con lápiz">${PENCIL}</button></div>`).join('')}</div></section>
<section class="w4" id="cruci" data-o="11,11,12"><h2 class="k">Palabras que se cruzan</h2><p class="sub">Pasatiempo con términos del portafolio</p>${crossword()}</section>
<section class="w2" data-o="12,12,10"><h2 class="k2">Variedades</h2><p class="sub">${esc(p.copy.hobbiesTitle)}</p>${p.hobbies.map(h => `<p><b>${esc(h.title)}.</b> ${esc(h.desc)}</p>`).join('')}</section>
<section class="w6 tel" id="tel" data-o="13"><h2 class="k3">Telégrafo</h2><p>${esc(p.copy.contactBody)}</p>${ext(p.links.linkedin, 'LinkedIn')}${ext(p.links.github, 'GitHub')}</section>
</main>
<footer class="colo">Recreación de una primera plana de la década de 1890, sin relación con ningún diario de la época. «El Despliegue» nunca existió. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></footer>
</div>
<script>(function(){
var E=${JSON.stringify(eds)},ORD=['manana','tarde','extra'],W={manana:'Sereno al amanecer.',tarde:'Nubes de paso; lluvia a la hora del tinto.',extra:'Tormenta de tinta. Lleve paraguas.'};
var D=document,$=function(i){return D.getElementById(i)},S=$('sheet'),AC,K='periodico-1896-';
function get(k){try{return localStorage.getItem(K+k)}catch(e){}}function set(k,v){try{localStorage.setItem(K+k,v)}catch(e){}}
function fill(el,xs,t){el.textContent='';xs.forEach(function(x){var n=D.createElement(t);n.textContent=x;el.appendChild(n)})}
/* La rotativa: ruido filtrado en cinco golpes. */
function press(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();for(var i=0;i<5;i++){var n=AC.sampleRate*.09,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var j=0;j<n;j++)d[j]=(Math.random()*2-1)*Math.pow(1-j/n,3);var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=i%2?900:380;g.gain.value=.35;s.connect(f);f.connect(g);g.connect(AC.destination);s.start(AC.currentTime+i*.11)}}catch(e){}}
function edit(k,snd){var e=E[k],i=ORD.indexOf(k);function go(){S.dataset.ed=k;$('h').textContent=e.h;fill($('d'),e.d,'span');fill($('t'),e.t,'p');$('pr').textContent=e.price;$('tm').textContent=e.time;$('tp').textContent=W[k];
[].forEach.call($('page').children,function(x){if(x.dataset.o){var o=x.dataset.o.split(',');x.style.order=o[i]||o[0]}else x.style.order=-1});$('page').classList.remove('inkjet');void S.offsetWidth;$('page').classList.add('inkjet')}
go();D.querySelectorAll('[data-e]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.e===k)});if(snd){press();set('ed',k)}}
D.querySelectorAll('[data-e]').forEach(function(b){b.onclick=function(){edit(b.dataset.e,1)}});edit(E[get('ed')]?get('ed'):'manana');
/* Grabado: cada renglón es una franja cuyo grosor sale de la luz de la foto. */
D.querySelectorAll('.plate').forEach(function(b){var im=b.querySelector('img');b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
function cut(){try{var W=150,r=b.clientWidth/b.clientHeight||1.5,H=Math.round(W/r),c=D.createElement('canvas'),x=c.getContext('2d');c.width=W;c.height=H;x.fillStyle='#fff';x.fillRect(0,0,W,H);var s=Math.max(W/im.naturalWidth,H/im.naturalHeight);x.drawImage(im,(W-im.naturalWidth*s)/2,0,im.naturalWidth*s,im.naturalHeight*s);
var p=x.getImageData(0,0,W,H).data,L=[],lo=255,hi=0,i;for(i=0;i<W*H;i++){var l=p[i*4]*.3+p[i*4+1]*.59+p[i*4+2]*.11;L[i]=l;lo=Math.min(lo,l);hi=Math.max(hi,l)}
var path='',st=1.45,am=1.6;for(var y=0;y<H+4;y+=st){var up=[],dn=[];for(var k=0;k<W;k+=1){var yy=y+Math.sin(k*.05+y*.02)*am,q=Math.min(H-1,Math.max(0,Math.round(yy))),v=1-(L[q*W+k]-lo)/(hi-lo||1),t=.06+Math.pow(v,.8)*st*.52;up.push(k+' '+(yy-t).toFixed(2));dn.unshift(k+' '+(yy+t).toFixed(2))}path+='M'+up.join('L')+'L'+dn.join('L')+'Z'}
var v=D.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox','0 0 '+(W-1)+' '+H);v.setAttribute('preserveAspectRatio','xMidYMin slice');v.setAttribute('aria-hidden','true');var P=D.createElementNS(v.namespaceURI,'path');P.setAttribute('d',path);v.appendChild(P);b.appendChild(v);b.classList.add('cut')}catch(e){}}
if(im.complete&&im.naturalWidth)cut();else im.onload=cut});
/* Avisos marcados con lápiz rojo. */
var M=(get('ads')||'').split(',').filter(Boolean);function marks(){D.querySelectorAll('.ad').forEach(function(a){var on=M.indexOf(a.dataset.i)>=0;a.classList.toggle('on',on);a.querySelector('button').setAttribute('aria-pressed',on)});$('mk').textContent=M.length?M.length+(M.length>1?' marcados':' marcado'):'ninguno marcado'}
D.querySelectorAll('.ad button').forEach(function(b){b.onclick=function(){var i=b.parentNode.dataset.i,k=M.indexOf(i);k<0?M.push(i):M.splice(k,1);set('ads',M.join(','));marks()}});marks();
/* Crucigrama. */
var I=[].slice.call(D.querySelectorAll('#xw input')),dir='h';function at(r,c){return D.querySelector('#xw [data-k="'+r+','+c+'"]')}
function step(e,n){var k=e.dataset.k.split(','),r=+k[0],c=+k[1],o=dir==='h'?at(r,c+n):at(r+n,c);if(!o&&n>0){var a=at(r+1,c),b=at(r,c+1);if(!(dir==='h'?at(r,c-1):at(r-1,c)))o=dir==='h'?a:b;if(o)dir=dir==='h'?'v':'h'}if(o)o.focus()}
I.forEach(function(e){e.onclick=function(){dir=dir==='h'?'v':'h';var k=e.dataset.k.split(',');if(!at(+k[0],+k[1]+1)&&!at(+k[0],+k[1]-1))dir='v';if(!at(+k[0]+1,+k[1])&&!at(+k[0]-1,+k[1]))dir='h'};
e.oninput=function(){e.value=e.value.slice(-1).toUpperCase();e.classList.remove('bad');if(e.value)step(e,1);if(I.every(function(x){return x.value===x.dataset.a}))$('xm').textContent='¡Completo! La redacción le debe una suscripción de por vida, pagadera en tinta.'};
e.onkeydown=function(v){var m={ArrowLeft:['h',-1],ArrowRight:['h',1],ArrowUp:['v',-1],ArrowDown:['v',1]}[v.key];if(m){v.preventDefault();var k=e.dataset.k.split(','),o=m[0]==='h'?at(+k[0],+k[1]+m[1]):at(+k[0]+m[1],+k[1]);dir=m[0];if(o)o.focus()}else if(v.key==='Backspace'&&!e.value)step(e,-1)}});
$('chk').onclick=function(){var bad=0,left=0;I.forEach(function(e){var w=e.value&&e.value!==e.dataset.a;e.classList.toggle('bad',!!w);if(w)bad++;if(!e.value)left++});$('xm').textContent=bad?bad+' letra'+(bad>1?'s':'')+' en rojo. Fe de erratas pendiente.':left?'Va sin errores. Faltan '+left+' casillas.':'¡Completo y sin erratas!'};
$('sol').onclick=function(){I.forEach(function(e){e.value=e.dataset.a;e.classList.remove('bad')});$('xm').textContent='Solución impresa al revés en la próxima edición. O sea, ya.'};
})();</script>`;
  },
};
