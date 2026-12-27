// @ts-check
/**
 * «Liquid Glass, 2025» — cristal que de verdad refracta lo que tiene detrás.
 *
 * Se recrea el material presentado el 9 de junio de 2025 en la WWDC: controles
 * flotantes que doblan y reflejan el contenido, barra que se encoge al bajar y
 * pestañas que se funden como gotas. Es el estilo general, no una copia de una app.
 * La refracción es un feDisplacementMap cuyo mapa se calcula aquí por cada tamaño
 * (borde biselado, centro plano). Solo Chromium lo admite en backdrop-filter; en
 * los demás navegadores queda desenfoque con brillo. El control de transparencia
 * recuerda las quejas por legibilidad y los ajustes que llegaron después.
 * Fuente: Wikipedia, «Liquid Glass».
 */
import { esc, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t, c = '') => `<a class="${c}" href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
const I = {
  inicio: '<path d="M3 11.500L12 4l9 7.500V20h-6v-6H9v6H3z"/>',
  trabajo: '<rect x="3" y="7" width="18" height="13" rx="2.500"/><path d="M9 7V4h6v3" fill="none" stroke="currentColor" stroke-width="2.200"/>',
  proyectos: '<rect x="3" y="3" width="8" height="8" rx="2.500"/><rect x="13" y="3" width="8" height="8" rx="2.500"/><rect x="3" y="13" width="8" height="8" rx="2.500"/><rect x="13" y="13" width="8" height="8" rx="2.500"/>',
  perfil: '<circle cx="12" cy="8" r="4.500"/><path d="M3.500 21c.5-5 4-7.500 8.500-7.500s8 2.500 8.500 7.500z"/>',
};
const svg = (/** @type {string} */ d) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;

/** Montañas de Medellín en capas, con luces: el fondo que el cristal dobla. */
function hills() {
  let s = 5; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const cols = ['#ff9f6e', '#e8566f', '#9c3b86', '#4b2a7c', '#201a52'];
  return cols.map((c, k) => {
    let d = `M0 900V${430 + k * 85}`; for (let x = 0; x <= 1600; x += 80) d += `L${x} ${(430 + k * 85 - Math.sin(x / (170 + k * 40) + k * 2) * (74 - k * 8) - r() * 34).toFixed(0)}`;
    let l = ''; if (k > 2) for (let i = 0; i < 90; i++) l += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(560 + k * 60 + r() * 190).toFixed(0)}" r="${(1 + r() * 2).toFixed(1)}" fill="#ffe2a0"/>`;
    return `<path d="${d}V900z" fill="${c}"/>${l}`;
  }).join('');
}

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;800&display=swap');
:root{--tint:.2;--blur:2px;--ink:#fff;--sh:0 1px 3px #0009}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#201a52;color:#fff;font:400 17px/1.45 -apple-system,"SF Pro Text",Figtree,"Segoe UI",sans-serif;overflow-x:hidden;--fsb:104px}
button,input{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none;padding:0}a{color:inherit}:focus-visible{outline:3px solid #fff;outline-offset:3px}h1,h2,h3,p{margin:0}
.bg{position:fixed;inset:0;z-index:-2;background:linear-gradient(#2f6fd6,#7fb2ee 26%,#ffd9a0 52%,#ff9f6e 66%)}.bg svg{position:absolute;inset:0;width:100%;height:100%}.bg i{position:absolute;left:62%;top:20%;width:130px;height:130px;border-radius:50%;background:#fff3c9;box-shadow:0 0 90px 30px #fff3c9aa}
/* El material */
.gl{position:relative;isolation:isolate;border-radius:var(--rad,30px);text-shadow:var(--sh)}
.gl::before{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;background:rgb(var(--gc,36 28 84)/var(--tint));-webkit-backdrop-filter:blur(calc(var(--blur) + 7px)) saturate(1.5);backdrop-filter:var(--lens,blur(calc(var(--blur) + 7px)) saturate(1.5))}
.gl::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 1.500px 1.500px 1px -.5px #fffd,inset -1.500px -1.500px 1px -.5px #fff9,inset 0 0 14px #ffffff3d,0 12px 34px #0a063055,0 1px 3px #0a063044}
.view{display:none;max-width:1080px;margin:0 auto;padding:26px 22px 170px}.view.on{display:block;animation:fd .4s}@keyframes fd{from{opacity:0;transform:translateY(14px)}}
/* Inicio */
.hero{min-height:calc(100vh - 210px);display:flex;flex-direction:column;justify-content:flex-end}h1{font:800 clamp(62px,15.2vw,212px)/.82 -apple-system,"SF Pro Display",Figtree,sans-serif;letter-spacing:-.06em;margin-left:-.04em}h1 span{display:block}
.row{display:flex;gap:16px;margin-top:26px;flex-wrap:wrap}.row .gl{padding:18px 22px;flex:1 1 250px}.row b{display:block;font-size:20px;letter-spacing:-.01em}
.lens{position:fixed;left:0;top:0;width:210px;height:210px;--rad:105px;z-index:20;touch-action:none;cursor:grab;--tint:.02}.lens:active{cursor:grabbing}
.lens span{position:absolute;left:50%;bottom:28px;translate:-50% 0;white-space:nowrap;font-size:14px;font-weight:600;transition:opacity .4s}
h2{font:800 clamp(36px,5.6vw,64px)/1 -apple-system,"SF Pro Display",Figtree,sans-serif;letter-spacing:-.04em;margin:16px 0 22px}
/* Trabajo: la imagen es el fondo y la ficha flota encima */
.cs{position:relative;border-radius:40px;overflow:hidden;margin-bottom:22px;height:min(74vh,600px);background:var(--c)}.cs .im{position:absolute;inset:0;display:flex;justify-content:center;gap:16px}.cs .im img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}.cs .im.ph{padding:34px 24px 0}.cs .im.ph img{width:auto;height:118%;border-radius:26px;min-width:0;flex:0 1 auto}
.cs .gl{position:absolute;left:18px;right:18px;bottom:18px;padding:18px 22px;--rad:28px;--gc:20 16 50;--tint:calc(.3 + var(--tb,.1)*.65)}.cs h3{font-size:28px;letter-spacing:-.025em;line-height:1.1}.cs p{margin-top:5px;max-width:54em}
/* Proyectos */
.apps{display:grid;grid-template-columns:repeat(auto-fill,minmax(228px,1fr));gap:14px}.apps a{text-decoration:none;padding:18px 20px;--rad:26px;min-height:134px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;transition:transform .35s cubic-bezier(.2,1.7,.4,1)}.apps a:hover{transform:scale(1.035)}.apps b{font-size:22px;letter-spacing:-.02em}.apps span{font-size:15px;line-height:1.3}.apps [hidden]{display:none}
.pan{padding:22px 24px;margin-bottom:16px;--gc:20 16 50;--tint:calc(.16 + var(--tb,.1)*.8)}.pan h3{font-size:23px;letter-spacing:-.02em;margin-bottom:10px}.pan dt{font-weight:600;margin-top:10px}.pan dd{margin:0;opacity:.94}.pan dl{margin:0}.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.pill{display:inline-block;text-decoration:none;font-weight:600;padding:12px 22px;background:#fff;color:#241b57;border-radius:30px;margin:14px 8px 0 0;text-shadow:none}.pill:hover{background:#ffe9b8}
/* Barra: se encoge al bajar y la búsqueda se separa como una gota */
.dock{position:fixed;z-index:40;left:50%;bottom:20px;translate:-50% 0;display:flex;gap:10px;align-items:center}
.bar{--rad:36px;display:flex;padding:6px;height:70px;transition:height .45s cubic-bezier(.3,1.4,.5,1)}.bar button{position:relative;width:94px;height:58px;border-radius:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:12.5px;font-weight:600;transition:width .45s cubic-bezier(.3,1.4,.5,1),height .45s;overflow:hidden;z-index:1}.bar svg,.sr svg{width:25px;height:25px;flex:none}
.blob{position:absolute;left:0;top:6px;height:calc(100% - 12px);width:94px;border-radius:30px;background:#ffffff4d;box-shadow:inset 0 1px 1px #fffc,inset 0 -1px 1px #fff6,0 2px 10px #0003;transition:left .5s cubic-bezier(.3,1.5,.5,1),width .45s cubic-bezier(.3,1.5,.5,1),scale .25s}.blob.mv{scale:1.12 1.18}
.mini .bar{height:52px}.mini .bar button{height:40px;width:56px}.mini .bar button:not([aria-current]){width:0;padding:0;opacity:0;pointer-events:none}.mini .bar button span{display:none}
.sr{--rad:36px;height:70px;width:70px;display:flex;align-items:center;transition:width .5s cubic-bezier(.3,1.4,.5,1),height .45s;overflow:hidden}.sr button{width:70px;height:100%;display:grid;place-items:center;flex:none}.sr input{border:0;background:none;outline:0;width:100%;min-width:0;font-size:17px;color:#fff;padding-right:18px}.sr input::placeholder{color:#fffc}.mini .sr{height:52px;width:52px}.mini .sr button{width:52px}.sr.op,.mini .sr.op{width:min(310px,58vw)}.sr:not(.op) input{visibility:hidden}.sch .bar button:not([aria-current]){width:0;opacity:0;pointer-events:none}
.set{position:fixed;z-index:40;right:16px;top:16px;--rad:26px;padding:10px 16px;width:236px}.set label{display:block;font-size:14px;font-weight:600}.set input{width:100%;accent-color:#fff;display:block;margin:3px 0 6px}.set summary{cursor:pointer;font-weight:600;list-style:none;display:flex;justify-content:space-between}.set summary::after{content:"";width:9px;height:9px;border:solid;border-width:0 2.500px 2.500px 0;rotate:45deg;margin:4px 3px 0 0}.set[open] summary{margin-bottom:8px}
.note{font-size:14px;opacity:.92;max-width:52em;margin-top:22px}
body.sol{--sh:none}
@media (max-width:700px){.set{width:168px;padding:9px 14px}.lens{width:150px;height:150px;--rad:75px}.g2{grid-template-columns:1fr}.g2 .pan{margin:0}.bar button{width:66px}.blob{width:66px}.dock{gap:7px;bottom:14px}.sr{width:58px}.sr button{width:58px}.view{padding:20px 14px 150px}.cs{height:560px;border-radius:32px}.cs .im.ph{padding:20px 10px 0;gap:8px}.cs .im.ph img{height:62%}h2{margin-top:60px}.hero{min-height:calc(100svh - 170px)}.cs .gl{left:10px;right:10px;bottom:10px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
@media (prefers-reduced-transparency:reduce){:root{--tint:.8;--ink:#111}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'liquid-glass-2025',
  title: 'Liquid Glass, 2025 — Iván Santander',
  render(p) {
    const [first, last] = p.profile.name.split(' ');
    const col = ['#7d6bd6', '#4e9ad8', '#1c0f33', '#2fb7a8', '#083843'];
    const tabs = /** @type {(keyof typeof I)[]} */ (['inicio', 'trabajo', 'proyectos', 'perfil']);
    const notes = (/** @type {{title:string,desc:string}[]} */ xs) => `<dl>${xs.map(w => `<dt>${esc(w.title)}</dt><dd>${esc(w.desc)}</dd>`).join('')}</dl>`;
    return `${STYLE}
<div class="bg" aria-hidden="true"><i></i><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${hills()}</svg></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" id="fl"></svg>
<main>
<section class="view on" id="v-inicio" aria-label="Inicio"><div class="hero"><h1><span>${esc(first)}</span><span>${esc(last)}</span></h1><div class="row"><div class="gl" data-g><b>${esc(p.profile.roleFull)}</b>${esc(p.profile.location)}</div><div class="gl" data-g style="flex-grow:2">${esc(p.profile.lead)}</div></div><div class="row">${p.numbers.slice(0, 3).map(n => `<div class="gl" data-g style="flex-basis:170px"><b>${esc(n.value)}</b>${esc(n.label)}</div>`).join('')}</div></div></section>
<section class="view" id="v-trabajo" aria-label="${esc(p.copy.casesTitle)}"><h2>${esc(p.copy.casesTitle)}</h2>${p.cases.map((c, i) => `<article class="cs" style="--c:${col[i]}"><div class="im${c.media.images.length > 1 ? ' ph' : ''}">${c.media.images.map(m => `<img src="${esc(m.src)}" alt="${esc(m.alt)}">`).join('')}</div><div class="gl" data-g><h3>${esc(c.name)}</h3><p><b>${esc(c.meta)}</b></p><p>${esc(c.description)}</p><p>${esc(c.stack.join(', '))}${c.link ? `. ${ext(c.link.href, c.link.label)}` : ''}</p></div></article>`).join('\n')}</section>
<section class="view" id="v-proyectos" aria-label="${esc(p.copy.projectsTitle)}"><h2>${esc(p.copy.projectsHeading)}</h2><p id="ce" style="margin:-8px 0 16px;font-size:19px;text-shadow:var(--sh)" aria-live="polite">${esc(p.copy.projectsIntro)}</p><div class="apps">${p.projects.map(x => `<a class="gl" data-g href="${projectUrl(x)}"><b>${esc(x.short)}</b><span>${esc(x.title)}</span></a>`).join('')}</div></section>
<section class="view" id="v-perfil" aria-label="${esc(p.copy.aboutTitle)}"><h2>${esc(p.copy.aboutHeading)}</h2>
<div class="gl pan" data-g><h3>${esc(p.copy.experienceTitle)}</h3><dl>${p.experience.map(j => `<dt>${esc(j.org)}, ${esc(j.period)}</dt>${j.roles.map(r => `<dd>${esc(r.title)} ${esc(r.desc)}</dd>`).join('')}`).join('')}</dl></div>
<div class="g2"><div class="gl pan" data-g><h3>${esc(p.copy.waysTitle)}</h3>${notes(p.waysOfWorking)}</div><div class="gl pan" data-g><h3>${esc(p.copy.leadershipTitle)}</h3>${notes(p.leadership)}</div></div><div class="g2" style="margin-top:16px"><div class="gl pan" data-g><h3>${esc(p.copy.stackTitle)}</h3><dl>${p.stackGroups.map(g => `<dt>${esc(g.label)}</dt><dd>${esc(g.items.join(', '))}</dd>`).join('')}</dl></div><div class="gl pan" data-g><h3>${esc(p.copy.hobbiesTitle)}</h3>${notes(p.hobbies)}</div></div>
<div class="gl pan" data-g style="margin-top:16px"><h3>${esc(p.copy.contactHeading)}</h3><p>${esc(p.copy.contactBody)}</p>${ext(p.links.linkedin, 'LinkedIn', 'pill')}${ext(p.links.github, 'GitHub', 'pill')}<p class="note">Recreación del material Liquid Glass (presentado el 9 de junio de 2025), sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p></div></section>
</main>
<div class="lens gl" id="lens" data-g data-p="1" role="img" aria-label="Lupa de cristal: arrástrela por la pantalla"><span>Arrástreme</span></div>
<details class="set gl" id="set" data-g><summary>Cristal</summary><label>Transparencia<input type="range" id="tr" min="0" max="100" value="24" aria-describedby="ts"></label><label>Refracción<input type="range" id="rf" min="0" max="100" value="62"></label><p id="ts" style="font-size:13.5px;line-height:1.3" aria-live="polite"></p></details>
<div class="dock" id="dock"><nav class="bar gl" data-g id="bar" aria-label="Secciones"><i class="blob" id="blob"></i>${tabs.map((t, i) => `<button data-v="${t}"${i ? '' : ' aria-current="page"'} aria-label="${t[0].toUpperCase() + t.slice(1)}">${svg(I[t])}<span>${t[0].toUpperCase() + t.slice(1)}</span></button>`).join('')}</nav><form class="sr gl" data-g id="sr" role="search"><button type="button" id="sb" aria-label="Buscar proyectos" aria-expanded="false">${svg('<circle cx="10.500" cy="10.500" r="6.500" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M15.500 15.500L21 21" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>')}</button><input id="q" type="search" placeholder="Buscar proyectos" aria-label="Buscar proyectos" autocomplete="off"></form></div>
<script>(function(){
var D=document,$=function(i){return D.getElementById(i)},Q=function(s){return [].slice.call(D.querySelectorAll(s))},R=D.documentElement,rf=.62,cache={},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Solo Chromium deja usar un filtro SVG como fondo; los demás anuncian soporte y no lo dibujan. */
var ok=!!(/Chrom(e|ium)\\//.test(navigator.userAgent))&&!/iPhone|iPad/.test(navigator.userAgent)&&CSS.supports('backdrop-filter','url(#a)');
/* Mapa de desplazamiento: rojo = x, verde = y. El bisel empuja hacia adentro, el centro queda quieto. */
function map(w,h,r,lens){var c=D.createElement('canvas'),x=c.getContext('2d'),k=Math.min(1,360/Math.max(w,h)),W=c.width=Math.max(2,Math.round(w*k)),H=c.height=Math.max(2,Math.round(h*k)),I=x.createImageData(W,H),d=I.data,b=lens?Math.min(w,h)/2:Math.min(26,Math.min(w,h)*.42);r=Math.min(r,w/2,h/2);for(var j=0;j<H;j++)for(var i=0;i<W;i++){var X=(i+.5)/k-w/2,Y=(j+.5)/k-h/2,ax=Math.abs(X)-(w/2-r),ay=Math.abs(Y)-(h/2-r),nx,ny,s;if(ax>0&&ay>0){var l=Math.hypot(ax,ay)||1;s=l-r;nx=ax/l;ny=ay/l}else if(ax>ay){s=ax-r;nx=1;ny=0}else{s=ay-r;nx=0;ny=1}var t=Math.max(0,Math.min(1,1+s/b)),m=lens?Math.pow(t,1.8)*.95-.25*t:Math.pow(t,2.4);nx*=X<0?-1:1;ny*=Y<0?-1:1;var o=(j*W+i)*4;d[o]=128-nx*m*127;d[o+1]=128-ny*m*127;d[o+2]=128;d[o+3]=255}x.putImageData(I,0,0);return c.toDataURL()}
function filt(w,h,r,lens){var key=[w,h,r,lens?1:0].join('_'),id='g'+key;if(!cache[key]){cache[key]=1;var N='http://www.w3.org/2000/svg',f=D.createElementNS(N,'filter');f.id=id;[['filterUnits','userSpaceOnUse'],['primitiveUnits','userSpaceOnUse'],['x',0],['y',0],['width',w],['height',h],['color-interpolation-filters','sRGB']].forEach(function(a){f.setAttribute(a[0],a[1])});var im=D.createElementNS(N,'feImage');im.setAttribute('href',map(w,h,r,lens));[['x',0],['y',0],['width',w],['height',h],['preserveAspectRatio','none'],['result','m']].forEach(function(a){im.setAttribute(a[0],a[1])});f.appendChild(im);var bl=D.createElementNS(N,'feGaussianBlur');bl.setAttribute('in','SourceGraphic');bl.setAttribute('stdDeviation',lens?0:1.6);bl.setAttribute('class','bl');bl.setAttribute('result','b');f.appendChild(bl);
/* Tres canales con fuerza distinta: el filo de color del vidrio. */
[['r','1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0',1.06],['g','0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0',1],['b','0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0',.94]].forEach(function(q){var e=D.createElementNS(N,'feDisplacementMap');e.setAttribute('in','b');e.setAttribute('in2','m');e.setAttribute('xChannelSelector','R');e.setAttribute('yChannelSelector','G');e.setAttribute('class','ds');e.dataset.k=q[2]*(lens?Math.min(w,h)*.8:Math.min(110,Math.min(w,h)*1.1));e.setAttribute('scale',e.dataset.k*rf);e.setAttribute('result','d'+q[0]);f.appendChild(e);var c=D.createElementNS(N,'feColorMatrix');c.setAttribute('in','d'+q[0]);c.setAttribute('values',q[1]);c.setAttribute('result',q[0]);f.appendChild(c)});[['r','g','rg'],['rg','b','o']].forEach(function(q){var e=D.createElementNS(N,'feBlend');e.setAttribute('in',q[0]);e.setAttribute('in2',q[1]);e.setAttribute('mode','screen');e.setAttribute('result',q[2]);f.appendChild(e)});$('fl').appendChild(f)}return id}
function dress(e){if(!ok)return;var w=Math.round(e.offsetWidth),h=Math.round(e.offsetHeight);if(!w||!h||e._k===w+'x'+h)return;e._k=w+'x'+h;var r=parseFloat(getComputedStyle(e).borderTopLeftRadius)||30;e.style.setProperty('--lens','url(#'+filt(w,h,r,e.dataset.p)+') saturate(1.35) brightness(1.05)')}
var rt;function all(){Q('[data-g]').forEach(dress)}function soon(){clearTimeout(rt);rt=setTimeout(all,90)}
if(window.ResizeObserver){var ro=new ResizeObserver(soon);Q('[data-g]').forEach(function(e){ro.observe(e)})}all();
/* Pestañas: la gota viaja, se estira y se asienta. */
var cur='inicio';function blob(){var b=D.querySelector('[data-v="'+cur+'"]'),o=$('blob');o.style.left=b.offsetLeft+'px';o.style.width=b.offsetWidth+'px'}
function go(v){cur=v;Q('.view').forEach(function(s){s.classList.toggle('on',s.id==='v-'+v)});Q('[data-v]').forEach(function(b){b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});$('blob').classList.add('mv');setTimeout(function(){$('blob').classList.remove('mv')},230);blob();scrollTo({top:0,behavior:'instant'});mini(false);$('lens').hidden=v!=='inicio';$('lens').style.display=v==='inicio'?'':'none';try{history.replaceState(null,'','#'+v)}catch(e){}soon();tapS(520)}
function mini(on){if($('dock').classList.contains('sch'))on=false;if($('dock').classList.contains('mini')===on)return;$('dock').classList.toggle('mini',on);[60,240,480].forEach(function(t){setTimeout(blob,t)})}
Q('[data-v]').forEach(function(b){b.onclick=function(){if($('dock').classList.contains('mini')){mini(false);return}if($('dock').classList.contains('sch')){find(false);if(b.dataset.v===cur)return}go(b.dataset.v)}});
var ly=0;addEventListener('scroll',function(){var y=scrollY;if(y>ly+6&&y>70)mini(true);else if(y<ly-6||y<40)mini(false);ly=y},{passive:true});
/* Búsqueda: la gota de la lupa se abre y se come la barra. */
function find(on){$('dock').classList.toggle('sch',on);$('sr').classList.toggle('op',on);$('sb').setAttribute('aria-expanded',on);if(on){if(cur!=='proyectos')go('proyectos');$('dock').classList.remove('mini');setTimeout(function(){$('q').focus()},60)}else{$('q').value='';filter()}[60,240,480].forEach(function(t){setTimeout(blob,t)})}
$('sb').onclick=function(){find(!$('sr').classList.contains('op'))};$('sr').onsubmit=function(e){e.preventDefault();var a=D.querySelector('.apps a:not([hidden])');if(a)a.focus()};
function nz(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}function filter(){var v=nz($('q').value.trim()),n=0;Q('.apps a').forEach(function(a){a.hidden=v&&nz(a.textContent).indexOf(v)<0;if(!a.hidden)n++});$('ce').textContent=v?(n?n+(n>1?' proyectos':' proyecto')+' con «'+$('q').value.trim()+'»':'Nada con eso. Transparente, pero vacío.'):${JSON.stringify(p.copy.projectsIntro)}}$('q').oninput=filter;$('q').onkeydown=function(e){if(e.key==='Escape')find(false)};
/* Ajustes */
function tr(){var v=$('tr').value/100;R.style.setProperty('--tint',(v*.86).toFixed(3));R.style.setProperty('--tb',v);Q('.bl').forEach(function(b){b.setAttribute('stdDeviation',(v*9+(b.parentNode.id.slice(-2)==='_1'?0:1.6)).toFixed(1))});$('ts').textContent=v<.05?'Cristal puro. Bonito, y a pleno sol no se lee.':v<.35?'Claro, con lo justo para leer.':v<.7?'Esmerilado. Aquí ya nadie se queja.':'Casi opaco. A estas alturas era un panel.'}
$('tr').oninput=function(){tr();sv()};$('rf').oninput=function(){rf=this.value/100;Q('.ds').forEach(function(d){d.setAttribute('scale',(d.dataset.k*rf).toFixed(1))});this.setAttribute('aria-valuetext',this.value+' %');sv()};function sv(){try{localStorage.setItem('liquid-glass-2025-s',$('tr').value+','+$('rf').value)}catch(e){}}
try{var s=(localStorage.getItem('liquid-glass-2025-s')||'').split(',');if(s[1]){$('tr').value=s[0];$('rf').value=s[1];rf=s[1]/100;Q('.ds').forEach(function(d){d.setAttribute('scale',d.dataset.k*rf)})}}catch(e){}tr();
if(!ok){$('rf').parentNode.remove();var n=D.createElement('p');n.style.cssText='font-size:13.5px;line-height:1.3;margin-top:6px';n.textContent='Su navegador no refracta fondos: aquí ve el plan B, con desenfoque.';$('set').appendChild(n)}
/* Lupa: resorte con inercia. */
var L=$('lens'),px,py,tx,ty,g=null;function place(){var w=L.offsetWidth||210;px=tx=innerWidth*(innerWidth<700?.5:.6);py=ty=innerHeight*(innerWidth<700?.14:.2);mv()}function mv(){L.style.transform='translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px)'}
var raf;function spring(){px+=(tx-px)*.22;py+=(ty-py)*.22;mv();if(Math.abs(tx-px)+Math.abs(ty-py)>.3)raf=requestAnimationFrame(spring);else raf=0}
L.addEventListener('pointerdown',function(e){g={x:e.clientX-tx,y:e.clientY-ty};L.firstChild.style.opacity=0;try{L.setPointerCapture(e.pointerId)}catch(_){}});L.addEventListener('pointermove',function(e){if(!g)return;tx=Math.max(-60,Math.min(innerWidth-L.offsetWidth+60,e.clientX-g.x));ty=Math.max(-60,Math.min(innerHeight-90,e.clientY-g.y));if(calm){px=tx;py=ty;mv()}else if(!raf)raf=requestAnimationFrame(spring)});function up(){g=null}L.addEventListener('pointerup',up);L.addEventListener('pointercancel',up);
addEventListener('resize',function(){place();blob();soon()});
var A;function tapS(f){try{A=A||new (window.AudioContext||window.webkitAudioContext)();var o=A.createOscillator(),v=A.createGain(),t=A.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.9,t+.06);v.gain.setValueAtTime(.05,t);v.gain.exponentialRampToValueAtTime(.0005,t+.12);o.connect(v);v.connect(A.destination);o.start(t);o.stop(t+.13)}catch(e){}}
place();blob();var h=location.hash.slice(1);if($('v-'+h)&&h!=='inicio'){tapS=(function(f){var once=1;return function(q){if(once){once=0;return}f(q)}})(tapS);go(h)}if(D.fonts)D.fonts.ready.then(function(){blob();soon()});
})();</script>`;
  },
};
