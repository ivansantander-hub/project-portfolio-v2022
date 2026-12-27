// @ts-check
/**
 * «Constructivismo, 1920» — un solo cartel que se desarma y se vuelve a armar.
 *
 * Se recrea el cartel constructivista soviético: rojo, negro y crema, eje en
 * diagonal, palo seco enorme y fotomontaje. El Manifiesto realista se imprimió en
 * Moscú en 1920 y ese noviembre Tatlin mostró en Petrogrado la maqueta de su torre.
 * El gesto sale de «Golpea a los blancos con la cuña roja» (El Lissitzky, 1919):
 * la cuña golpea el círculo y el cartel pasa a la consigna siguiente. Las mismas
 * nueve piezas arman las once láminas. Fuentes: Wikipedia y The Art Story.
 */
import { esc, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;

/** Pose de cada pieza por lámina: [x%, y%, ancho vmax, alto vmax, giro]. Orden: disco, cuña, viga1, viga2, viga3, aro. */
const POSES = [
  [[52, 6, 44, 44, 0], [-8, 52, 66, 23, -6], [-10, 86, 130, 3.4, 0], [30, 92, 90, 1, 0], [84, -10, 5, 90, 0], [70, 60, 17, 17, 0]],
  [[-6, 30, 38, 38, 0], [40, -14, 70, 34, 172], [-10, 12, 80, 5, 0], [-10, 21, 60, 1.2, 0], [45, 60, 3, 60, 0], [80, 62, 14, 14, 0]],
  [[24, 2, 46, 46, 0], [-16, 62, 60, 18, 3], [58, -20, 9, 130, 0], [71, -20, 1.4, 130, 0], [-10, 8, 60, 2, 0], [2, 8, 12, 12, 0]],
  [[2, 10, 34, 34, 0], [16, 56, 96, 20, 180], [-10, 80, 60, 8, 0], [-10, 75, 60, 1, 0], [42, -20, 2, 80, 0], [48, 8, 20, 20, 0]],
  [[18, 34, 44, 44, 0], [-20, -8, 80, 26, 8], [-10, 94, 130, 2, 0], [34, -20, 6, 60, 0], [44, -20, 1.4, 90, 0], [64, 66, 11, 11, 0]],
  [[36, -16, 50, 50, 0], [-14, 30, 52, 40, -4], [-10, 74, 130, 6, 0], [-10, 86, 130, 1.2, 0], [4, -20, 2, 130, 0], [30, 62, 13, 13, 0]],
  [[-12, 48, 44, 44, 0], [-24, -10, 54, 30, 24], [-10, 40, 40, 2, 0], [26, 52, 1.2, 60, 0], [92, -20, 6, 130, 0], [8, 22, 15, 15, 0]],
  [[70, 44, 46, 46, 0], [60, -10, 60, 24, 160], [-10, 6, 90, 4, 0], [-10, 92, 90, 4, 0], [-4, -20, 3, 130, 0], [82, 20, 12, 12, 0]],
  [[62, -20, 52, 52, 0], [-20, 66, 70, 26, -8], [-10, 2, 50, 7, 0], [50, 70, 80, 1.2, 0], [50, -20, 1.2, 130, 0], [4, 16, 10, 10, 0]],
  [[-14, -18, 48, 48, 0], [46, 50, 80, 32, 190], [-10, 60, 60, 1.2, 0], [-10, 66, 60, 5, 0], [96, -20, 3, 130, 0], [26, 56, 14, 14, 0]],
  [[34, 10, 50, 50, 0], [-20, 22, 78, 30, 0], [-10, 84, 130, 9, 0], [-10, 98, 130, 1.4, 0], [8, -20, 1.6, 130, 0], [76, 4, 12, 12, 0]],
];

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Oswald:wght@400;500;700&display=swap');
:root{--red:#cf2a1b;--blk:#15110f;--cr:#ece0c6;--wh:#faf4e4;--a:-14deg;--t:-5deg;--k:1}
*{box-sizing:border-box}body{margin:0;background:var(--cr);color:var(--blk);font:400 17px/1.36 Oswald,"Arial Narrow",Impact,sans-serif;overflow-x:hidden}
a{color:inherit;text-decoration-thickness:2px;text-underline-offset:3px}button,input{font:inherit;color:inherit}:focus-visible{outline:4px solid #f2b705;outline-offset:2px}
.nav{position:fixed;z-index:20;left:0;top:0;bottom:0;width:64px;background:var(--blk);color:var(--cr);display:flex;flex-direction:column}
.nav button{flex:1;border:0;background:none;cursor:pointer;font:400 19px/1 "Dela Gothic One",Impact,sans-serif;position:relative;padding:0;border-bottom:1px solid #ece0c62e;transition:background .2s}
.nav button span{position:absolute;left:100%;top:50%;transform:translate(0,-50%);background:var(--blk);padding:9px 14px;white-space:nowrap;font:500 16px/1 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.08em;display:none}
.nav button:hover span,.nav button:focus-visible span{display:block}.nav button[aria-current]{background:var(--red);color:var(--wh)}
main{position:relative;margin-left:64px;min-height:100vh;min-height:100svh;overflow:hidden;display:grid;isolation:isolate}
main::after{content:"";position:absolute;inset:0;z-index:9;pointer-events:none;mix-blend-mode:multiply;opacity:.5;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .27 0 0 0 0 .18 0 0 0 .7 -.22'/%3E%3C/filter%3E%3Crect width='260' height='260' filter='url(%23n)'/%3E%3C/svg%3E")}
.art{position:absolute;inset:0;z-index:0}
.axis{position:absolute;inset:0;transform:rotate(var(--a));transition:transform .5s cubic-bezier(.2,.9,.2,1)}
.pc{position:absolute;padding:0;border:0;left:var(--x);top:var(--y);width:calc(var(--w)*1vmax);height:calc(var(--h)*1vmax);transform:rotate(var(--r));transition:left .8s cubic-bezier(.7,0,.15,1),top .8s cubic-bezier(.7,0,.15,1),width .8s cubic-bezier(.7,0,.15,1),height .8s cubic-bezier(.7,0,.15,1),transform .8s cubic-bezier(.7,0,.15,1),background .3s}
#disc{border-radius:50%;background:var(--blk)}#ring{border-radius:50%;border:1.5vmax solid var(--red)}
#wedge{background:var(--red);clip-path:polygon(0 0,100% 50%,0 100%);cursor:pointer;transform:rotate(var(--r)) scale(var(--k));z-index:2}#wedge:hover{filter:brightness(1.12)}
#wedge.hit{animation:hit .42s cubic-bezier(.6,0,.9,.4)}@keyframes hit{70%{transform:rotate(var(--r)) scale(var(--k)) translateX(16%)}85%{transform:rotate(var(--r)) scale(var(--k)) translateX(11%)}}
.b1{background:var(--blk)}.b2{background:var(--red)}.b3{background:var(--blk)}
main.quake{animation:quake .3s .24s}@keyframes quake{25%{transform:translate(9px,-6px)}50%{transform:translate(-7px,5px)}75%{transform:translate(4px,3px)}}
/* Láminas */
.pl{grid-area:1/1;position:relative;z-index:3;display:none;padding:34px 40px 150px;min-width:0}.pl.on{display:block}
.pl.on>*{animation:in .55s .28s both cubic-bezier(.1,.8,.2,1)}@keyframes in{from{opacity:0;translate:-70px 18px}}
.word{margin:0;font:400 clamp(44px,10.6vw,168px)/.84 "Dela Gothic One",Impact,sans-serif;text-transform:uppercase;letter-spacing:-.045em;transform:rotate(var(--a));transform-origin:0 100%;width:max-content;max-width:none;pointer-events:none;-webkit-text-stroke:.13em var(--cr);paint-order:stroke fill;position:relative;z-index:2}
.word small{-webkit-text-stroke:.3em var(--cr);paint-order:stroke fill;display:block;font:700 .17em/1.2 Oswald,sans-serif;letter-spacing:.32em;color:var(--red)}
.pl[data-inv] .word{color:var(--wh);mix-blend-mode:normal}
.box{background:var(--cr);padding:16px 20px;transform:rotate(var(--t));position:relative;border-left:12px solid var(--red);max-width:440px}.box.k{background:var(--blk);color:var(--cr)}.box.r{background:var(--red);color:var(--wh);border-color:var(--blk)}
.box p{margin:0 0 8px}.box p:last-child{margin:0}.big{font:500 24px/1.2 Oswald,sans-serif}.meta{text-transform:uppercase;letter-spacing:.1em;font-weight:700}
/* Fotomontaje: la misma pantalla, cortada tres veces. */
.mont{position:absolute;right:3%;top:7%;width:min(56%,860px);height:76%;transform:rotate(var(--t))}
.mont img{position:absolute;object-fit:cover;object-position:top;filter:grayscale(1) contrast(1.35)}
.mont .m1{left:14%;top:16%;width:78%;height:66%;clip-path:polygon(0 12%,88% 0,100% 84%,10% 100%)}
.mont .m2{left:0;top:0;width:34%;aspect-ratio:1;height:auto;border-radius:50%;border:10px solid var(--red);object-position:50% 30%}
.mont .m3{right:0;bottom:0;width:42%;height:36%;clip-path:polygon(0 0,100% 34%,100% 100%,22% 100%);filter:grayscale(1) contrast(1.6)}
.mont i{position:absolute;right:0;bottom:0;width:42%;height:36%;background:var(--red);mix-blend-mode:multiply;clip-path:polygon(0 0,100% 34%,100% 100%,22% 100%)}
.fan img{position:absolute;top:8%;height:84%;width:auto;aspect-ratio:15/32;object-fit:cover;border:7px solid var(--blk);left:calc(8% + var(--i)*27%);transform:translateY(calc(var(--i)*-7%)) rotate(calc(var(--a)*-.55))}.fan img:nth-child(2){border-color:var(--red)}
.pl.c .box{position:absolute;left:40px;bottom:120px}
.pl.c .word{font-size:clamp(44px,var(--fs,10vw),190px);z-index:2;position:relative}
/* Trayectoria: una escalera hacia arriba. */
.stairs{display:flex;flex-direction:column-reverse;gap:7px;margin:-120px 0 0 24%;padding:0;list-style:none}.stairs li{margin-left:calc(var(--i)*5.5%);background:var(--blk);color:var(--cr);padding:9px 16px;display:grid;grid-template-columns:150px 1fr;gap:16px;border-bottom:7px solid var(--red);width:min(690px,78%)}.stairs li:last-child{background:var(--red);color:var(--wh);border-color:var(--blk)}
.stairs b{font:400 19px/1.1 "Dela Gothic One",Impact,sans-serif;text-transform:uppercase}.stairs p{margin:0;font-size:15.5px}.stairs span{display:block;font-size:14px}
.planks{display:grid;gap:4px;margin:0;width:min(780px,70%);padding:0;list-style:none;transform:rotate(var(--t));transform-origin:0 0}.planks a{display:grid;grid-template-columns:44px 190px 1fr;gap:12px;align-items:center;background:var(--blk);color:var(--cr);text-decoration:none;padding:6px 14px 6px 0;transition:margin .2s,background .2s}.planks li:nth-child(3n+2) a{background:var(--red);color:var(--wh);margin-left:36px}.planks li:nth-child(3n) a{background:var(--wh);color:var(--blk);margin-left:14px}.planks a:hover{margin-left:64px}
.planks b{font:400 18px/1 "Dela Gothic One",Impact,sans-serif;text-transform:uppercase}.planks i{font:400 20px/1 "Dela Gothic One";text-align:right;font-style:normal;opacity:.6}.planks span{font-size:15.5px;line-height:1.2}
.eight{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:1vh 0 0;transform:rotate(var(--t))}.eight div{background:var(--wh);padding:12px 14px;border-top:12px solid var(--blk)}.eight div:nth-child(even){background:var(--blk);color:var(--cr);border-color:var(--red);translate:0 22px}.eight b{display:block;font-size:20px;line-height:1.12;margin-bottom:5px;text-transform:uppercase}.eight p{margin:0;font-size:15.5px}
.cols{display:grid;grid-template-columns:1.1fr 1fr;gap:26px;margin-top:3vh;max-width:1000px;margin-left:auto;transform:rotate(var(--t))}.cols .box{transform:none;max-width:none}.gears{font:700 24px/1.12 Oswald,sans-serif;text-transform:uppercase}.gears b{display:block;font:500 14px/1.4 Oswald,sans-serif;color:var(--red);letter-spacing:.14em;margin-top:9px}
.shout{display:flex;flex-direction:column;gap:12px;margin:5vh 0 0 30%;align-items:flex-start;transform:rotate(var(--t))}.shout>a{font:400 clamp(34px,6vw,86px)/1 "Dela Gothic One",Impact,sans-serif;text-transform:uppercase;letter-spacing:-.03em;background:var(--wh);padding:10px 22px 14px;text-decoration:none}.shout>a+a{background:var(--blk);color:var(--cr);margin-left:60px}.shout>a:hover{background:var(--red);color:var(--wh)}
.shop{position:absolute;z-index:10;left:0;bottom:0;background:var(--blk);color:var(--cr);display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;padding:10px 26px 10px 18px;clip-path:polygon(0 0,calc(100% - 22px) 0,100% 100%,0 100%);max-width:calc(100% - 60px)}
.shop label{display:flex;gap:8px;align-items:center;text-transform:uppercase;letter-spacing:.06em;font-size:14px}.shop input{width:110px;accent-color:var(--red)}.shop button{border:0;background:var(--red);color:var(--wh);padding:8px 14px;cursor:pointer;text-transform:uppercase;font-weight:700;letter-spacing:.05em}.shop button+button{background:var(--cr);color:var(--blk)}
.note{position:relative;z-index:10;margin-left:64px;background:var(--blk);color:var(--cr);padding:14px 26px;font-size:14px}
[data-ink="1"]{--red:#15110f;--blk:#cf2a1b;--cr:#ece0c6}[data-ink="2"]{--cr:#cf2a1b;--red:#15110f;--blk:#15110f;--wh:#ece0c6}[data-ink="2"] .box:not(.k):not(.r),[data-ink="2"] .word{color:#15110f}[data-ink="2"] .nav,[data-ink="2"] .shop,[data-ink="2"] .box.k,[data-ink="2"] .stairs li,[data-ink="2"] .planks a,[data-ink="2"] .note,[data-ink="2"] .eight div:nth-child(even),[data-ink="2"] .shout>a+a{color:#ece0c6}[data-ink="2"] .planks li:nth-child(3n) a{color:#15110f}[data-ink="2"] .word small,[data-ink="2"] .gears b{color:#ece0c6}[data-ink="2"] .nav button[aria-current],[data-ink="2"] .shop button{background:#cf2a1b}
@media (max-width:860px){:root{--a:-9deg;--t:-2deg}.nav{right:0;top:0;bottom:auto;width:auto;height:46px;flex-direction:row}.nav button{font-size:15px;border:0}.nav button span{display:none!important}main{margin:46px 0 0}.note{margin:0}.art{height:86vh;bottom:auto}.pl{padding:74px 18px 170px}.word,.pl.c .word{font-size:clamp(34px,var(--fm,15vw),90px)}.pl.c{display:none}.pl.c.on{display:flex;flex-direction:column}.pl.c .word{order:1;margin:26px 0 0}.mont{position:relative;order:2;right:0;top:0;width:100%;height:52vh;margin-top:14px}.pl.c .box{position:relative;order:3;left:0;bottom:0;margin-top:14px;max-width:none}
.stairs{margin:16px 0 0}.stairs li{width:auto;margin-left:calc(var(--i)*3%);grid-template-columns:1fr;gap:4px}.planks{width:100%}.planks a{grid-template-columns:34px 1fr;gap:2px 10px;padding:9px 10px 9px 0;margin-left:0!important}.planks span{grid-column:2}.eight{grid-template-columns:1fr}.eight div:nth-child(even){translate:0}.cols{grid-template-columns:1fr}.shout{margin:8vh 0 0}.shout>a+a{margin-left:20px}.shop{max-width:100%;padding:10px 60px 10px 14px}.shop input{width:84px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'constructivismo-1920',
  title: 'Constructivismo, 1920 — Iván Santander',
  render(p) {
    const caseBody = p.cases.map(c => {
      const im = c.media.images, one = (/** @type {number} */ i, /** @type {string} */ k) => `<img class="${k}" src="${esc(im[i].src)}" alt="${i || k !== 'm1' ? '' : esc(im[i].alt)}">`;
      const fs = Math.min(11.5, 62 / c.name.length), fm = Math.min(19, 112 / c.name.length);
      return [c.name, `<div class="mont${im.length > 1 ? ' fan' : ''}">${im.length > 1 ? im.map((x, i) => `<img src="${esc(x.src)}" alt="${esc(x.alt)}" style="--i:${i}">`).join('') : one(0, 'm1') + one(0, 'm2') + one(0, 'm3') + '<i></i>'}</div>
<h2 class="word" style="--fs:${fs}vw;--fm:${fm}vw">${esc(c.name)}</h2><div class="box"><p class="meta">${esc(c.meta)}</p><p>${esc(c.description)}</p><p><b>${esc(c.stack.join(' + '))}</b>${c.link ? ` / ${ext(c.link.href, c.link.label)}` : ''}</p></div>`, 'c'];
    });
    const ru = (/** @type {string} */ r, /** @type {string} */ t) => `<small lang="ru" title="${esc(t)}">${r}</small>`;
    const plates = [
      ['Construir', `<h1 class="word" style="font-size:clamp(46px,9.8vw,164px);left:min(36px,3vw)">${ru('СТРОИТЬ', 'Construir, en ruso')}${esc(p.profile.name).replace(' ', '<br>')}</h1><div class="box r" style="margin:-3vh 0 0 48%;z-index:3"><p class="big">${esc(p.profile.roleFull)}</p><p>${esc(p.profile.lead)}</p><p>${esc(p.profile.location)}</p></div><p class="box k" style="margin:14px 0 0 42%;width:max-content">Golpee con la cuña roja.</p>`, ''],
      ...caseBody,
      ['Camino', `<h2 class="word" style="--fm:17vw">${ru('ПУТЬ', 'Camino, en ruso')}Camino</h2><ol class="stairs">${[...p.experience].reverse().map((j, i) => `<li style="--i:${i}"><div><b>${esc(j.org)}</b><span>${esc(j.period)}</span></div><p>${j.roles.map(r => `<strong>${esc(r.title)}</strong> ${esc(r.desc)}`).join('<br>')}</p></li>`).join('')}</ol>`, ''],
      ['Obras', `<h2 class="word" style="font-size:clamp(44px,8vw,120px)">${ru('ПРОЕКТЫ', 'Proyectos, en ruso')}Obras</h2><ul class="planks">${p.projects.map((x, i) => `<li><a href="${projectUrl(x)}"><i>${i + 1}</i><b>${esc(x.short)}</b><span>${esc(x.title)}</span></a></li>`).join('')}</ul>`, ''],
      ['Método', `<h2 class="word" style="--fm:17vw">${ru('МЕТОД', 'Método, en ruso')}Método</h2><div class="eight">${[...p.waysOfWorking, ...p.leadership].map(w => `<div><b>${esc(w.title)}</b><p>${esc(w.desc)}</p></div>`).join('')}</div>`, ''],
      ['Taller', `<h2 class="word" style="--fm:18vw">${ru('МАСТЕРСКАЯ', 'Taller, en ruso')}Taller</h2><div class="cols"><div class="box k gears">${p.stackGroups.map(g => `<b>${esc(g.label)}</b>${esc(g.items.join(' / '))}`).join('')}</div><div class="box"><p class="meta">${esc(p.copy.hobbiesTitle)}</p>${p.hobbies.map(h => `<p><strong>${esc(h.title)}.</strong> ${esc(h.desc)}</p>`).join('')}<p><strong>${esc(p.numbers[2].value)}</strong> ${esc(p.numbers[2].label)}.</p></div></div>`, ''],
      ['¡Hablemos!', `<h2 class="word" style="--fm:12.5vw;font-size:clamp(40px,9.4vw,150px)">${ru('СВЯЗЬ', 'Comunicación, en ruso')}¡Hablemos!</h2><div class="shout">${ext(p.links.linkedin, 'LinkedIn')}${ext(p.links.github, 'GitHub')}<p class="box r">${esc(p.copy.contactBody)}</p></div>`, ''],
    ];
    return `${STYLE}
<div id="root" data-ink="0">
<nav class="nav" aria-label="Láminas del cartel">${plates.map((x, i) => `<button data-p="${i}" aria-label="Lámina ${i + 1}: ${esc(x[0])}">${i + 1}<span>${esc(x[0])}</span></button>`).join('')}</nav>
<main id="m"><div class="art"><div class="axis"><i class="pc" id="disc"></i><i class="pc b1"></i><i class="pc b2"></i><i class="pc b3"></i><i class="pc" id="ring"></i><button class="pc" id="wedge" aria-label="Golpear con la cuña roja: lámina siguiente"></button></div></div>
${plates.map((x, i) => `<section class="pl ${x[2]}" id="p${i}" aria-label="${esc(x[0])}">${x[1]}</section>`).join('\n')}
<div class="shop" role="group" aria-label="Taller del cartel"><label>Eje <input type="range" id="ax" min="-32" max="32" value="-14"></label><label>Cuña <input type="range" id="wk" min="60" max="190" value="100"></label><button id="mix">Rearmar</button><button id="ink">Cambiar tintas</button></div></main>
<footer class="note">Recreación del cartel constructivista (Rusia, hacia 1920). La cuña es un homenaje a «Golpea a los blancos con la cuña roja», de El Lissitzky (1919). Aquí no golpea a nadie: pasa la página. <a href="/versions/">Todas las versiones</a> / <a href="/">ivansantander.com</a></footer>
</div>
<script>(function(){
var P=${JSON.stringify(POSES)},D=document,$=function(i){return D.getElementById(i)},Q=function(s){return D.querySelectorAll(s)},R=D.documentElement,cur=-1,AC,ink=0;
var els=[$('disc'),$('wedge'),D.querySelector('.b1'),D.querySelector('.b2'),D.querySelector('.b3'),$('ring')];
function fit(){var w=D.querySelector('.pl.on .word');if(!w)return;var a=parseFloat(getComputedStyle(R).getPropertyValue('--a'))*Math.PI/180,up=w.offsetWidth*Math.sin(Math.abs(a)),big=innerWidth>860;w.style.marginTop=a<0?Math.max(0,up-(big?22:52))+'px':big&&w.closest('.c')?'20px':'0';w.style.marginBottom=a>0?up+'px':''}
addEventListener('resize',fit);if(D.fonts)D.fonts.ready.then(fit);
function pose(a){els.forEach(function(e,i){var v=a[i];e.style.setProperty('--x',v[0]+'%');e.style.setProperty('--y',v[1]+'%');e.style.setProperty('--w',v[2]);e.style.setProperty('--h',v[3]);e.style.setProperty('--r',v[4]+'deg')})}
function show(i,keep){cur=(i+P.length)%P.length;pose(P[cur]);Q('.pl').forEach(function(e,k){e.classList.toggle('on',k===cur)});Q('[data-p]').forEach(function(b,k){k===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});fit();if(!keep){try{history.replaceState(null,'','#'+(cur+1))}catch(e){}scrollTo(0,0)}}
/* Martillo: un golpe grave y el chasquido de la plancha. */
function thud(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime+.22,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(34,t+.22);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.34)}catch(e){}}
$('wedge').onclick=function(){var w=this,m=$('m');thud();w.classList.remove('hit');m.classList.remove('quake');void w.offsetWidth;w.classList.add('hit');m.classList.add('quake');setTimeout(function(){show(cur+1)},330)};
Q('[data-p]').forEach(function(b){b.onclick=function(){show(+b.dataset.p)}});
$('ax').oninput=function(){R.style.setProperty('--a',this.value+'deg');R.style.setProperty('--t',(this.value*.36).toFixed(1)+'deg');fit()};
$('wk').oninput=function(){R.style.setProperty('--k',this.value/100)};
$('mix').onclick=function(){function r(a,b){return a+Math.random()*(b-a)}var s=r(24,50);pose([[r(-10,60),r(-10,50),s,s,0],[r(-20,40),r(-10,60),r(50,90),r(16,38),r(-30,30)+(Math.random()<.4?180:0)],[-10,r(0,95),130,r(1,9),0],[-10,r(0,95),130,r(.6,3),0],[r(0,95),-20,r(1,8),140,0],(function(q){return[r(0,85),r(0,80),q,q,0]})(r(8,22))]);var a=Math.round(r(-28,-6));$('ax').value=a;$('ax').oninput()};
$('ink').onclick=function(){ink=(ink+1)%3;$('root').dataset.ink=ink;D.body.style.background=ink===2?'#cf2a1b':''};
D.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'||e.key==='ArrowDown'&&innerWidth>860)show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
if(innerWidth<=860)$('ax').value=-9;
show((parseInt(location.hash.slice(1),10)||1)-1,1);
})();</script>`;
  },
};
