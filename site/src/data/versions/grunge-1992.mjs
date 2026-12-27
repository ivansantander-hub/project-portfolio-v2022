// @ts-check
/**
 * «Grunge, 1992» — una revista con la tipografía rota y una perilla para arreglarla.
 *
 * Se recrea la tipografía grunge de las revistas de música de los noventa. Ray Gun
 * salió en 1992 en Santa Mónica con David Carson en la dirección de arte: capas,
 * columnas que chocan, palabras que cambian de cuerpo y una entrevista a Bryan Ferry
 * compuesta entera en Zapf Dingbats. Aquí todo el desorden cuelga de una sola
 * variable (--e): en 0 la página queda alineada, sin capas y legible; en 1 no.
 * Revista, fotos tratadas y manchas son propias. Fuente: Wikipedia, «Ray Gun».
 */
import { esc, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
let sd = 7;
const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
const R = (/** @type {number} */ a, /** @type {number} */ b) => (a + rnd() * (b - a)).toFixed(2);
const FF = ['f1', 'f2', 'f3', 'f4', 'f5'];
/** Parte un texto en palabras; `k` es cuánto se rompe cada una. */
const brk = (/** @type {string} */ s, k = 1) => s.split(' ').map(w => `<span class="w${rnd() < .26 * k ? ' ' + FF[Math.floor(rnd() * 5)] : ''}" style="--x:${R(-9, 9)};--y:${R(-7 * k, 7 * k)};--r:${rnd() < .3 ? R(-9 * k, 9 * k) : R(-1.5, 1.5)};--s:${rnd() < .16 * k ? R(.5, 1.7) : R(-.14, .16)}">${esc(w)}</span>`).join(' ');
const letters = (/** @type {string} */ w, /** @type {number[][]} */ v) => [...w].map((c, i) => `<span class="L ${FF[(i * 3 + w.length + (w.length < 5 ? 3 : 0)) % 5]}" style="--x:${v[i][0]};--y:${v[i][1]};--r:${v[i][2]};--s:${v[i][3]}">${esc(c)}</span>`).join('');

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Libre+Franklin:ital,wght@0,400;0,800;1,400&family=Playfair+Display:ital,wght@1,700&family=Reenie+Beanie&family=Rubik+Dirt&family=Special+Elite&display=swap');
:root{--e:.6;--pa:#cfc8b2;--k:#1a1815;--o:#6d6b36;--ru:#a8381b;--oc:#d8900d;--az:#4d7f88}
*{box-sizing:border-box}body{margin:0;background:var(--pa);color:var(--k);font:400 17px/1.42 "Libre Franklin",Helvetica,Arial,sans-serif;overflow-x:hidden}
a{color:inherit}button,input{font:inherit;color:inherit}:focus-visible{outline:4px solid #0a84ff;outline-offset:2px}h1,h2,h3,p{margin:0}
.w,.L,.bk{display:inline-block;transition:transform .7s cubic-bezier(.2,.9,.2,1),font-size .7s cubic-bezier(.2,.9,.2,1),opacity .4s}
.w{transform:translate(calc(var(--x)*var(--e)*1px),calc(var(--y)*var(--e)*1px)) rotate(calc(var(--r)*var(--e)*1deg));font-size:calc(1em + var(--s)*var(--e)*1em)}
.bk{display:block;transform:translate(calc(var(--x,0)*var(--e)*var(--xs,1)*1vw),calc(var(--y,0)*var(--e)*1vh)) rotate(calc(var(--r,0)*var(--e)*1deg))}
.rot .f1{font-family:"Rubik Dirt",Impact,sans-serif}.rot .f2{font-family:"Special Elite",Courier,monospace}.rot .f3{font-family:"Playfair Display",Georgia,serif;font-style:italic}.rot .f4{font-family:"Big Shoulders Display",Impact,sans-serif;text-transform:uppercase}.rot .f5{font-family:"Reenie Beanie",cursive;line-height:.7}
.sp{position:relative;padding:56px 6vw;min-height:100vh;isolation:isolate;overflow:hidden}
.dirt,.gh{position:absolute;pointer-events:none;opacity:calc(var(--e)*var(--q,1));transition:opacity .5s;z-index:-1}
.dirt{inset:0;mix-blend-mode:multiply;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1100' height='1100'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.018 .42' numOctaves='4' seed='5' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .2 0 0 0 0 .17 0 0 0 0 .1 0 7 2 0 -5.1'/%3E%3C/filter%3E%3Crect width='1100' height='1100' filter='url(%23n)'/%3E%3C/svg%3E")}
.gh{font:900 58vh/.7 "Big Shoulders Display",Impact,sans-serif;letter-spacing:-.06em;white-space:nowrap;text-transform:uppercase}
/* Portada */
.cov{background:linear-gradient(105deg,#0000 58%,#6d6b36 58.2%)}.mast{font:400 clamp(60px,13vw,190px)/.7 "Rubik Dirt",Impact,sans-serif;letter-spacing:-.05em;color:var(--ru);text-transform:lowercase}
h1{font:800 clamp(52px,13.4vw,200px)/.86 "Libre Franklin",Helvetica,sans-serif;letter-spacing:-.05em;text-transform:lowercase;margin:2.5vh 0 0}h1>span{display:block;white-space:nowrap}.L{transform:translate(calc(var(--x)*var(--e)*1vw),calc(var(--y)*var(--e)*1vmin)) rotate(calc(var(--r)*var(--e)*1deg));font-size:calc(1em + var(--s)*var(--e)*1em)}
.strip{background:var(--k);color:var(--pa);padding:8px 14px;width:max-content;max-width:100%}
nav.ix{display:flex;flex-wrap:wrap;gap:4px 26px;margin-top:34px;font-weight:800;font-size:19px}nav.ix a{text-decoration:none;border-bottom:4px solid var(--ru)}nav.ix a:hover{background:var(--k);color:var(--pa)}
/* Casos: fotos en dos tintas, texto encima a propósito */
.jobs{background:var(--k);color:#e9e2cd}.case{display:grid;grid-template-columns:repeat(12,1fr);gap:0 20px;align-items:center;margin-bottom:calc(46px - var(--e)*70px);position:relative}
.case .ft{grid-column:var(--c)/span 7;grid-row:1;height:min(56vh,430px);position:relative;overflow:hidden;background:var(--t);transform:rotate(calc(var(--fr)*var(--e)*1deg)) scale(calc(1 + var(--e)*.12));clip-path:polygon(calc(var(--e)*3%) 0,38% calc(var(--e)*3%),100% 0,calc(100% - var(--e)*5%) 46%,100% 100%,60% calc(100% - var(--e)*4%),0 100%,calc(var(--e)*4%) 60%);transition:transform .7s}.case .ft div{position:absolute;inset:0;display:flex}.case img{width:100%;height:100%;object-fit:cover;object-position:top;min-width:0;flex:1;filter:grayscale(calc(var(--e)*2)) contrast(calc(1 + var(--e)*1.3))}.rot .case img{mix-blend-mode:luminosity}
.case .ft::after{content:"";position:absolute;inset:0;background:inherit;mix-blend-mode:color;opacity:calc(var(--e)*1.5)}
.case .tx{grid-column:var(--d)/span calc(5);grid-row:1;z-index:2;position:relative}.case h3{font:800 clamp(38px,6.4vw,96px)/.82 "Libre Franklin",sans-serif;letter-spacing:-.06em;margin-bottom:14px}.case .tx p{background:var(--k);padding:3px 8px;width:fit-content}
/* Proyectos: interlineado negativo, el puntero aísla */
.proj{background:var(--oc)}.proj ul{list-style:none;margin:30px 0 0;padding:0}.proj li{position:relative;margin-bottom:calc(var(--e)*-1.5vw);transition:opacity .2s}.proj a{text-decoration:none;display:inline-flex;align-items:baseline;gap:16px;flex-wrap:wrap}.proj a b{font:800 calc(44px + var(--z)*var(--e)*1px)/.95 "Libre Franklin",sans-serif;letter-spacing:-.055em;transition:font-size .6s}.rot .proj li:nth-child(4n+1) b{font-family:"Rubik Dirt",Impact}.rot .proj li:nth-child(4n+2) b{font-family:"Special Elite",Courier}.rot .proj li:nth-child(4n+3) b{font-family:"Big Shoulders Display",Impact;text-transform:uppercase;letter-spacing:-.02em}.proj a span{max-width:21em;line-height:1.2}.proj ul:hover li:not(:hover),.proj ul:focus-within li:not(:focus-within){opacity:.16}.proj li:hover{z-index:4}
/* Trayectoria */
.tra{background:linear-gradient(90deg,#4d7f88 38%,#cfc8b2 38%)}.tra .g{display:grid;grid-template-columns:repeat(6,1fr);gap:26px;margin-top:36px}.tra .j{background:#cfc8b2f2;padding:12px}.tra .j h3{font:800 25px/1 "Libre Franklin";letter-spacing:-.04em}.tra .j time{font:400 17px "Special Elite",Courier;color:var(--ru);display:block;margin:4px 0 9px}.tra .j p{font-size:15.5px;margin-bottom:9px}.tra .j:first-child{grid-column:span 2}
.met{background:var(--pa)}.met .g{columns:4;column-gap:calc(26px - var(--e)*22px);margin-top:30px;font-size:18px;line-height:calc(1.45 - var(--e)*.28)}.met .g p{break-inside:avoid;margin-bottom:20px}.met strong{font-weight:800;display:block;font-size:1.32em;line-height:1.05;letter-spacing:-.03em}.rot .met .g p:nth-child(3n+2){background:var(--k);color:var(--pa);padding:9px}.rot .met .g p:nth-child(4n){color:var(--ru)}
h2{font:800 clamp(46px,9.6vw,150px)/.8 "Libre Franklin",Helvetica,sans-serif;letter-spacing:-.065em;text-transform:lowercase}
.din{background:var(--ru);color:#f3ead2}.din .t{font-size:clamp(20px,2.3vw,30px);line-height:1.36;max-width:32em;margin:26px 0}.din button{background:var(--k);color:#f3ead2;border:0;padding:13px 20px;cursor:pointer;font-weight:800}.din button:hover{background:#f3ead2;color:var(--k)}.din .sk{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:46px}.din .sk b{font:400 21px "Special Elite",Courier;display:block;border-bottom:3px solid;margin-bottom:6px}
.fin{min-height:78vh}.fin .lk{display:flex;flex-wrap:wrap;gap:10px 50px;font:800 clamp(38px,8.4vw,120px)/.9 "Libre Franklin";letter-spacing:-.06em;margin:28px 0}.fin .lk a{text-decoration-thickness:.07em}.fin .lk a:hover{color:var(--ru)}
.kn{position:fixed;left:14px;bottom:14px;z-index:50;background:#f5f0e0;border-top:7px solid var(--ru);padding:9px 14px;max-width:calc(100vw - 78px);box-shadow:0 6px 24px #0007;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px}.kn label{width:15.5em;font-weight:800;font-size:15px}.kn input{width:170px;accent-color:var(--ru)}.kn button{border:2px solid var(--k);background:none;padding:7px 12px;cursor:pointer;font-weight:800;font-size:15px}.kn button:hover{background:var(--k);color:#fff}
@media (max-width:760px){:root{--xs:.25}.kn label{width:100%}.kn input{flex:1;width:100px;min-width:0}.sp{padding:46px 18px}.case{display:block}.case .ft{height:230px}.case .tx{margin-top:calc(14px - var(--e)*70px)}.tra .g{grid-template-columns:1fr 1fr;gap:14px}.tra .j:first-child{grid-column:1/-1}.met .g{columns:1}.din .sk{grid-template-columns:1fr 1fr}.gh{font-size:40vh}.proj a b{font-size:calc(34px + var(--z)*var(--e)*.45px)}.kn button{padding:8px 9px;font-size:14px}h1{margin-top:8vh}.fin{padding-bottom:190px}}
@media (max-width:430px){.tra .g{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'grunge-1992',
  title: 'Grunge, 1992 — Iván Santander',
  render(p) {
    sd = 7;
    const [first, last] = p.profile.name.toLowerCase().split(' ');
    const tint = ['#a8381b', '#4d7f88', '#d8900d', '#6d6b36', '#a8381b'], posn = [[1, 7], [6, 1], [1, 8], [5, 2], [2, 7]];
    const Z = [70, 8, 96, -8, 60, 24, 110, -12, 46, 80, 4, 66, 30];
    return `${STYLE}
<div id="z" class="rot"><main>
<section class="sp cov" aria-label="Portada"><i class="dirt"></i><i class="gh" style="right:-6vw;bottom:-6vh;color:#1a1815;--q:.13" aria-hidden="true">92</i><p class="mast" aria-hidden="true"><span class="bk" style="--x:-2;--y:-5;--r:-3">ruido</span></p>
<h1 aria-label="${esc(p.profile.name)}"><span aria-hidden="true">${letters(first, [[1, 2, -8, .4], [1, -6, 5, -.35], [-1, 5, 0, .55], [3, -3, 12, -.1]])}</span><span aria-hidden="true">${letters(last, [[-1, 2, -5, .34], [-2, 6, 3, -.3], [-1, -4, 0, .2], [-2, 3, 9, .3], [-3, -5, -3, -.35], [-2, 4, 0, .1], [-1, -3, -12, .42], [-3, 6, 4, -.3], [-2, -4, 14, .3]])}</span></h1>
<div class="bk" style="--x:9;--y:-3;--r:-2"><p class="strip" style="margin-top:4vh;font-size:22px;font-weight:800">${brk(p.profile.roleFull, 1)}</p></div>
<p class="bk" style="--x:34;--y:-1;--r:1.500;max-width:27em;margin-top:16px;font-size:19px">${brk(p.profile.lead, 1.2)}</p><p style="margin-top:8px">${esc(p.profile.location)}</p>
<nav class="ix" aria-label="Contenido"><a href="#trabajo">Trabajo</a><a href="#proyectos">Proyectos</a><a href="#trayecto">Trayectoria</a><a href="#metodo">Método</a><a href="#fuera">Dingbats</a><a href="#fin">Contacto</a><a href="/versions/">Versiones</a></nav></section>
<section class="sp jobs" id="trabajo" aria-label="${esc(p.copy.casesTitle)}"><i class="gh" style="right:-4vw;top:3vh;color:#6d6b36;--q:.55" aria-hidden="true">3,14</i><i class="gh" style="left:-5vw;bottom:-6vh;color:#a8381b;--q:.5" aria-hidden="true">real</i><h2 class="bk" style="--x:-5;--y:-2;--r:-4;margin-bottom:34px;color:var(--oc)">trabajo</h2>
${p.cases.map((c, i) => `<article class="case" style="--c:${posn[i][0]};--d:${posn[i][1]};--t:${tint[i]};--fr:${[-7, 5, -4, 8, -6][i]}"><div class="ft"><div>${c.media.images.map(m => `<img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy">`).join('')}</div></div><div class="tx"><h3 class="bk" style="--x:${i % 2 ? 7 : -11};--y:${[-4, 3, -6, 5, -3][i]};--r:${[-5, 4, 0, -7, 3][i]}">${brk(c.name, 1.6)}</h3><p style="font-weight:800">${brk(c.meta)}</p><p>${brk(c.description, 1.1)}</p><p>${esc(c.stack.join(' / '))}${c.link ? ` / ${ext(c.link.href, c.link.label)}` : ''}</p></div></article>`).join('\n')}</section>
<section class="sp proj" id="proyectos" aria-label="${esc(p.copy.projectsTitle)}"><i class="dirt"></i><i class="gh" style="left:-3vw;top:-4vh;color:#a8381b;--q:.3" aria-hidden="true">hazlo</i><p class="bk" style="--x:52;--y:1;--r:4;max-width:18em;font-weight:800">${brk(p.copy.projectsIntro)}</p>
<ul>${p.projects.map((x, i) => `<li class="bk" style="--x:${[2, 30, -3, 12, 40, 6, -2, 34, 18, 4, 44, 0, 22][i % 13]};--r:${R(-2.5, 2.5)};--z:${Z[i % Z.length]}"><a href="${projectUrl(x)}"><b>${esc(x.short)}</b><span>${esc(x.title)}</span></a></li>`).join('')}</ul></section>
<section class="sp tra" id="trayecto" aria-label="${esc(p.copy.experienceTitle)}"><i class="gh" style="right:-4vw;top:2vh;color:#a8381b;--q:.75" aria-hidden="true">19</i><i class="dirt"></i><h2 class="bk" style="--x:-3;--y:2;--r:-3">${letters('trayectoria', [...'trayectoria'].map((_, i) => [(i % 3 - 1) * .7, [2, -2, 3, -3][i % 4], [0, 8, -6, 0, 4][i % 5], [.3, -.2, 0, -.35, .4][i % 5]]))}</h2>
<div class="g">${p.experience.map((j, i) => `<div class="j bk" style="--x:${[0, -3, -1, -4, -1][i]};--y:${[-5, 6, -4, 9, 2][i]};--r:${[-1, 2, -2.5, 1, 3][i]}"><h3>${brk(j.org, 1.3)}</h3><time>${esc(j.period)}</time>${j.roles.map(r => `<p><b>${esc(r.title)}</b> ${brk(r.desc, .8)}</p>`).join('')}</div>`).join('')}</div></section>
<section class="sp met" id="metodo" aria-label="Método"><i class="dirt" style="--q:.7"></i><h2 class="bk" style="--x:20;--y:-3;--r:3;color:var(--o)">método</h2><div class="g">${[...p.waysOfWorking, ...p.leadership].map(w => `<p><strong>${brk(w.title, 1.4)}</strong> ${brk(w.desc, 1)}</p>`).join('')}</div></section>
<section class="sp din" id="fuera" aria-label="${esc(p.copy.hobbiesTitle)}"><i class="gh" style="right:-3vw;bottom:-12vh;color:#1a1815;--q:.5" aria-hidden="true">✤✺</i><h2 class="bk" style="--x:-2;--r:-2">${esc(p.copy.hobbiesTitle.toLowerCase())}</h2><p class="t" id="dg" aria-live="polite">${p.hobbies.map(h => esc(`${h.title}. ${h.desc}`)).join(' ')}</p><button id="db" aria-pressed="false">Traducir</button><p style="margin-top:12px;max-width:34em;font-size:15.5px">En Ray Gun una entrevista a Bryan Ferry salió compuesta completa en Zapf Dingbats. Esta sección hace lo mismo, pero trae traductor.</p>
<div class="sk">${p.stackGroups.map(g => `<div><b>${esc(g.label)}</b>${g.items.map(x => brk(x, 1.2)).join('<br>')}</div>`).join('')}</div></section>
<section class="sp fin" id="fin" aria-label="${esc(p.copy.contactTitle)}"><i class="dirt"></i><p class="bk" style="--x:28;--y:3;--r:-3;max-width:26em;font-size:20px">${brk(p.copy.contactBody, 1.1)}</p><div class="lk"><span class="bk" style="--x:-3;--r:-6">${ext(p.links.linkedin, 'LinkedIn')}</span><span class="bk" style="--x:4;--y:6;--r:5">${ext(p.links.github, 'GitHub')}</span></div><p style="max-width:44em;font-size:15px;background:var(--pa);position:relative">Recreación de la tipografía grunge de revista (1992), sin relación con Ray Gun ni con David Carson. «ruido» no existe. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p></section>
</main></div>
<div class="kn" role="group" aria-label="Legibilidad"><label for="en">Desorden: <output id="eo"></output></label><input type="range" id="en" min="0" max="100" value="60"><button id="ord">Ordenar</button> <button id="des">Desordenar</button></div>
<script>(function(){
var D=document,$=function(i){return D.getElementById(i)},R=D.documentElement,z=$('z'),K='grunge-1992-e',SAY=[[0,'ninguno, se lee todo'],[25,'leve, casi un folleto'],[55,'de revista'],[80,'el editor está llorando'],[100,'total, suerte']];
function set(v,save){v=Math.max(0,Math.min(100,+v||0));$('en').value=v;R.style.setProperty('--e',v/100);z.classList.toggle('rot',v>4);var s=SAY[0][1];SAY.forEach(function(x){if(v>=x[0]-(x[0]===100?0:12)&&(v>4||!x[0]))s=x[1]});$('eo').textContent=s;if(save)try{localStorage.setItem(K,v)}catch(e){}}
$('en').oninput=function(){set(this.value,1)};$('ord').onclick=function(){set(0,1)};
/* Desordenar otra vez: mismos textos, accidentes nuevos. */
$('des').onclick=function(){function r(a){return(Math.random()*2-1)*a}D.querySelectorAll('.w').forEach(function(w){w.style.setProperty('--r',r(Math.random()<.3?11:2).toFixed(1));w.style.setProperty('--y',r(8).toFixed(1));w.style.setProperty('--s',(Math.random()<.17?Math.random()*1.6:r(.15)).toFixed(2));w.className='w'+(Math.random()<.28?' f'+(1+Math.floor(Math.random()*5)):'')});D.querySelectorAll('.L').forEach(function(w){w.style.setProperty('--r',r(14).toFixed(1));w.style.setProperty('--y',r(6).toFixed(1));w.style.setProperty('--s',r(.5).toFixed(2))});set(Math.min(100,Math.max(60,+$('en').value+14)),1);hiss()};
/* Un golpe de estática, como desconectar la guitarra con el amplificador prendido. */
var AC;function hiss(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var n=AC.sampleRate*.35,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=((Math.random()*2-1)*.5+(i%367<30?.8:0))*Math.pow(1-i/n,2);var s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=.16;s.connect(g);g.connect(AC.destination);s.start()}catch(e){}}
/* Dingbats: cada letra tiene su adorno; traducir va letra por letra. */
var T=$('dg'),tx=T.textContent,G='✁✂✃✄✆✇✍✎✏✐✑✒✓✕✗✙✚✛✜✝✞✟✠✡✢✣✤✥✦✧✩✪✫✬✭✮✯✰✱✲✴✵✶✷✸✹✺✻✼✽✾✿❀❁❂❃❄❅❆❇❈❉❊❋'.replace(/[✂✏✒]/g,''),on=false,tm;function gl(c){return c===' '?' ':G[c.charCodeAt(0)*7%G.length]+'\\uFE0E'}
function paint(n){var o='';for(var i=0;i<tx.length;i++)o+=(i<n)===on?tx[i]:gl(tx[i]);T.textContent=o}
T.setAttribute('aria-label',tx);paint(tx.length);$('db').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);this.textContent=on?'Volver a dingbats':'Traducir';clearInterval(tm);var n=0;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return paint(tx.length);tm=setInterval(function(){n+=5;paint(n);if(n>=tx.length)clearInterval(tm)},16)};
var s=60;try{var q=localStorage.getItem(K);if(q!==null)s=q}catch(e){}set(s);
})();</script>`;
  },
};
