// @ts-check
/**
 * «Memphis, 1981» — un mueble de cinco piezas que se vuelve a armar.
 *
 * Se recrea el lenguaje del grupo Memphis de Milán, que mostró su primera colección
 * el 18 de septiembre de 1981: tótems asimétricos, repisas en diagonal, columnas,
 * laminado plástico con garabatos y colores que no combinan a propósito. El mueble,
 * los patrones y los nombres son propios; no se copia ninguna pieza ni laminado.
 * Los gestos: cambiar el orden de los módulos, abrir cajones y diseñar el laminado
 * en el taller, que se aplica al mueble en vivo y se puede bajar en SVG.
 * Fuentes: Wikipedia, Dezeen, Triennale Milano.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Unbounded:wght@400;700;900&display=swap');
:root{--r:#ee3e36;--y:#ffcb1f;--t:#16b3a4;--b:#2c55d4;--p:#ffb0c8;--m:#c5ecdc;--k:#17151c;--w:#fffdf6}
*{box-sizing:border-box}body{margin:0;background:var(--m);color:var(--k);font:400 16px/1.38 "DM Sans",Futura,"Trebuchet MS",sans-serif;overflow-x:hidden}
a{color:inherit;font-weight:700;text-underline-offset:3px}button,input{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:4px solid var(--b);outline-offset:3px}h1,h2,h3,p{margin:0}
.room{position:relative;display:grid;grid-template-columns:minmax(230px,290px) minmax(0,650px) minmax(230px,290px);gap:0 38px;justify-content:center;padding:26px 24px 60px;min-height:100vh;isolation:isolate;overflow:hidden}
.room::before{content:"";position:absolute;inset:auto 0 0;height:210px;background:repeating-conic-gradient(var(--k) 0 25%,var(--w) 0 50%) 0 0/64px 64px;z-index:-2}
.deco{position:absolute;z-index:-1;pointer-events:none}
h1{font:900 clamp(38px,4.1vw,56px)/.94 Unbounded,Futura,sans-serif;letter-spacing:-.045em}h1 span{display:block;width:max-content;padding:.16em .26em .2em}h1 span:first-child{background:var(--y);border-radius:.6em .6em .6em 0}h1 span+span{background:var(--b);color:#fff;margin-left:.2em;font-size:.72em;border-radius:0 0 .9em 0}
.rol{background:var(--w);padding:13px 15px;margin:0 0 0 26px;width:max-content;max-width:100%;border-left:13px solid var(--r)}
h2{font:900 21px/1.05 Unbounded,Futura,sans-serif;letter-spacing:-.03em}
/* Tótem */
.tot{display:flex;flex-direction:column;align-items:center;position:relative}
.mod{position:relative;width:100%;animation:drop .5s cubic-bezier(.2,1.3,.4,1) backwards}@keyframes drop{from{transform:translateY(-34px) rotate(-1.500deg);opacity:0}}
.mod>.mv{position:absolute;left:-19px;top:50%;translate:0 -50%;width:38px;height:38px;border-radius:50%;border:0;background:var(--k);color:#fff;z-index:5;padding:10px}.mod>.mv:hover{background:var(--r)}.mv svg{display:block;width:100%;height:100%}
.lab{background:var(--w);padding:12px 16px}.lab h3{font:700 19px/1.08 Unbounded,Futura,sans-serif;letter-spacing:-.03em;margin-bottom:5px}.lab p+p{margin-top:5px}
.flip>.in{flex-direction:row-reverse}.in{display:flex}
.m0{width:72%}.m0 .in{align-items:flex-end;justify-content:center}.arc{flex:1;background:var(--l1);border-radius:300px 300px 0 0;padding:54px 40px 0;min-height:168px;display:flex;justify-content:center;align-items:flex-end}.arc .lab{border-radius:120px 120px 0 0;text-align:center;padding:16px 30px 12px;width:100%}.arc b{font:900 34px/1 Unbounded,sans-serif;letter-spacing:-.05em;display:block}
.cone{width:64px;height:128px;background:var(--r);clip-path:polygon(50% 0,100% 100%,0 100%);flex:none}.ball{width:62px;height:112px;flex:none;background:radial-gradient(circle at 50% 31px,var(--y) 30px,#0000 31px),linear-gradient(var(--k),var(--k)) 50% 100%/9px 60px no-repeat}.arc+.ball,.cone+.arc{margin:0}
.slab{height:22px;width:100%;background:var(--c,var(--t));border-bottom:6px solid #0003}
.m1{width:100%}.m1 .in{padding:0 62px;gap:0;position:relative;min-height:262px}.m1 .in::before,.m1 .in::after{content:"";position:absolute;top:0;bottom:0;width:86px;background:var(--y);clip-path:polygon(0 0,30px 0,100% 100%,calc(100% - 30px) 100%)}.m1 .in::before{left:0}.m1 .in::after{right:0;background:var(--r);transform:scaleX(-1)}
.m1 .pic{width:50%;background:var(--l2);padding:20px;display:grid;place-items:center;border:solid var(--k);border-width:0 13px}.m1 .pic img{width:100%;height:210px;object-fit:cover;object-position:top;display:block;background:#fff}.m1 .phones{display:flex;gap:7px}.m1 .phones img{min-width:0;flex:1}.m1 .lab{flex:1;display:flex;flex-direction:column;justify-content:center;background:var(--p)}
.nx{align-self:flex-start;border:0;background:var(--k);color:#fff;border-radius:22px;padding:8px 15px;margin-top:10px;font-weight:700}.nx:hover{background:var(--b)}
.m2{width:88%}.m2 .in{background:var(--b)}.dw{width:52%;display:grid;grid-template-columns:repeat(4,1fr);gap:7px;padding:12px}.dw button{height:45px;border:0;background:var(--l3);position:relative;padding:0;transition:translate .2s,box-shadow .2s}.dw button::after{content:"";position:absolute;left:50%;top:50%;width:15px;height:15px;margin:-7px;border-radius:50%;background:var(--r);box-shadow:0 0 0 3px var(--w)}.dw button:nth-child(3n+1)::after{background:var(--y);border-radius:0}.dw button:nth-child(4n)::after{background:var(--t);clip-path:polygon(50% 0,100% 100%,0 100%)}.dw button[aria-pressed=true]{translate:0 7px;box-shadow:0 -7px 0 var(--k)}.dw button:hover{translate:0 4px}.dw i{grid-column:span 3;background:var(--y);display:grid;place-items:center;font:700 13px/1.1 "DM Sans";font-style:normal;text-align:center}
.m2 .lab{flex:1;margin:12px 12px 12px 0;display:flex;flex-direction:column;justify-content:center}.flip.m2 .lab{margin:12px 0 12px 12px}
.m3{width:80%}.m3 .in{gap:16px;align-items:stretch}.cols{display:flex;gap:11px;align-items:stretch;width:50%}.cols button{flex:1;min-height:178px;border:0;padding:0;position:relative;background:repeating-linear-gradient(90deg,var(--k) 0 5px,var(--w) 5px 11px);margin:16px 0;transition:height .3s cubic-bezier(.2,1.6,.4,1)}.cols button::before,.cols button::after{content:"";position:absolute;left:-5px;right:-5px;height:17px;background:var(--c)}.cols button::before{top:-16px;border-radius:9px 9px 0 0}.cols button::after{bottom:-16px}.cols button[aria-pressed=true]{background:repeating-linear-gradient(0deg,var(--c) 0 13px,var(--w) 13px 26px)}.m3 .lab{flex:1;font-size:15px;line-height:1.3;border-top:13px solid var(--t)}
.m4{width:100%}.m4 .in{background:var(--l4);padding:18px;gap:16px;border-top:15px solid var(--k)}.stp{width:46%;display:flex;align-items:flex-end;height:132px}.stp button{flex:1;border:0;padding:0;height:calc(20% + var(--i)*11.400%);background:var(--c)}.stp button[aria-pressed=true]{background:var(--k)}.stp button:hover{filter:brightness(1.1)}.m4 .lab{flex:1;min-height:132px}
.legs{display:flex;justify-content:space-between;width:92%}.legs i{width:46px;height:42px;background:var(--r);border-radius:0 0 50% 50%}.legs i:nth-child(2){background:var(--y);clip-path:polygon(0 0,100% 0,50% 100%);border-radius:0}.legs i:nth-child(3){background:var(--t);border-radius:0}
#name{font:700 15px/1.25 Unbounded,sans-serif;background:var(--w);padding:9px 16px;margin-top:16px;text-align:center}
.rec{border:0;background:var(--r);color:#fff;font:900 19px/1 Unbounded,sans-serif;letter-spacing:-.03em;padding:19px 24px 20px;border-radius:0 40px 40px 0;margin:22px 0 26px}.rec:hover{background:var(--k)}
/* Taller de laminados */
.shop{background:var(--w);padding:16px;border-top:15px solid var(--t)}.sw{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:12px 0}.sw button{height:54px;border:0;padding:0;background:var(--l);border-radius:4px}.sw button[aria-pressed=true]{box-shadow:0 0 0 3px var(--w),0 0 0 7px var(--k)}.mt{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}.mt button,.shop .b{border:1.500px solid var(--k);background:none;border-radius:20px;padding:6px 12px;font-size:14.5px;font-weight:500}.mt button[aria-pressed=true],.shop .b:hover,.mt button:hover{background:var(--k);color:#fff}.shop label{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:14.5px;margin:7px 0}.shop input[type=color]{width:42px;height:32px;padding:0;border:0;background:none}.shop input[type=range]{width:130px;accent-color:var(--r)}
.chip{display:grid;grid-template-columns:64px 1fr;background:var(--w);margin-bottom:9px;font-size:14.5px;line-height:1.3}.chip i{background:var(--l)}.chip div{padding:9px 12px}.chip b{display:block;font:700 13.5px/1.2 Unbounded,sans-serif}
.lamp{position:relative;height:190px;margin:18px 0 0}.lamp svg{width:100%;height:100%;overflow:visible}.lamp g{cursor:pointer;outline:0}.lamp g circle{transition:fill .2s;fill:#e9e4d6}.lamp g[aria-pressed=true] circle{fill:var(--gl)}.lamp g[aria-pressed=true] .h{opacity:.35}.lamp .h{opacity:0;fill:var(--gl)}.lamp g:focus-visible circle{stroke:var(--b);stroke-width:5}#hob{background:var(--w);padding:12px 15px;min-height:102px;border-left:13px solid var(--y)}
.con{background:var(--b);color:#fff;padding:18px;margin-top:20px;border-radius:0 60px 0 0}.con a{display:inline-block;background:var(--y);color:var(--k);padding:8px 16px;text-decoration:none;margin:10px 6px 0 0;border-radius:20px}.con a:hover{background:#fff}
.note{background:var(--w);padding:14px 18px;font-size:14px;max-width:880px;margin:30px auto 0;grid-column:1/-1}
@media (max-width:1120px){.room{grid-template-columns:minmax(0,650px) minmax(210px,270px)}.lft{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:26px}}
@media (max-width:760px){.room{grid-template-columns:minmax(0,1fr);padding:16px 16px 60px}.lft{grid-template-columns:1fr;order:0}.mod,.m0,.m2,.m3{width:100%}.m1 .in{padding:0;flex-direction:column!important}.m1 .in::before,.m1 .in::after{display:none}.m1 .pic{width:100%;border-width:0 13px}.m2 .in{flex-direction:column}.dw{width:100%}.m2 .lab,.flip.m2 .lab{margin:0 12px 12px;min-height:128px}.m3 .in,.m4 .in{flex-direction:column}.cols,.stp{width:100%}.m3 .lab{width:100%}.mod>.mv{left:-11px;top:26px}.arc{padding:44px 26px 0}.cone{width:44px}.ball{width:44px}.rgt{margin-top:30px}.rec{margin:16px 0 4px}h1{font-size:12.500vw}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>`;

const MOTIFS = ['Gusanos', 'Confeti', 'Terrazo', 'Zigzag', 'Rejilla', 'Escamas'];

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'memphis-1981',
  title: 'Memphis, 1981 — Iván Santander',
  render(p) {
    const pal = ['var(--r)', 'var(--y)', 'var(--t)', 'var(--b)', 'var(--p)'];
    const mv = '<button class="mv" aria-label="Subir este módulo"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18V3M3 10l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3.500"/></svg></button>';
    const data = {
      n: p.numbers.map(n => `<b>${esc(n.value)}</b>${esc(n.label)}`),
      c: p.cases.map(c => ({ pic: shotImg(c.media), txt: `<h3>${esc(c.name)}</h3><p><b>${esc(c.meta)}</b></p><p>${esc(c.description)}</p><p>${esc(c.stack.join(' + '))}</p>${c.link ? `<p>${ext(c.link.href, c.link.label)}</p>` : ''}` })),
      p: p.projects.map(x => `<h3>${esc(x.short)}</h3><p>${esc(x.title)}</p><p><a href="${projectUrl(x)}">Abrir el proyecto</a></p>`),
      j: p.experience.map(j => `<h3>${esc(j.org)}</h3><p><b>${esc(j.period)}</b></p>${j.roles.map(r => `<p>${esc(r.title)} ${esc(r.desc)}</p>`).join('')}`),
      w: [...p.waysOfWorking.map(w => [p.copy.waysTitle, w]), ...p.leadership.map(w => [p.copy.leadershipTitle, w])].map(([t, w]) => `<p>${esc(t)}</p><h3>${esc(/** @type {any} */ (w).title)}</h3><p>${esc(/** @type {any} */ (w).desc)}</p>`),
      h: p.hobbies.map(h => `<h3 style="font:700 15px/1.2 Unbounded,sans-serif">${esc(h.title)}</h3><p>${esc(h.desc)}</p>`),
    };
    return `${STYLE}
<main class="room" id="room">
<svg class="deco" style="left:-40px;top:330px;width:270px" viewBox="0 0 270 90" aria-hidden="true"><path d="M8 50l32-36 32 60 32-60 32 60 32-60 32 60 32-60" fill="none" stroke="#ee3e36" stroke-width="13"/></svg>
<svg class="deco" style="right:-30px;top:40px;width:210px" viewBox="0 0 200 200" aria-hidden="true"><circle cx="120" cy="90" r="80" fill="#ffb0c8"/><g fill="#17151c">${Array.from({ length: 30 }, (_, i) => `<circle cx="${20 + (i % 6) * 22}" cy="${70 + Math.floor(i / 6) * 22}" r="4.500"/>`).join('')}</g></svg>
<div class="lft"><div><h1><span>Iván</span><span>Santander</span></h1><p class="rol"><b>${esc(p.profile.roleFull)}</b><br>${esc(p.profile.locationShort)}</p><p style="background:var(--w);padding:12px 15px;margin:14px 0 0">${esc(p.profile.lead)}</p><button class="rec" id="rec">Rearmar el mueble</button></div>
<section class="shop" aria-label="Taller de laminados"><h2>Taller de laminados</h2><div class="sw" id="sw" role="group" aria-label="Laminado que se edita"></div><div class="mt" id="mt" role="group" aria-label="Motivo">${MOTIFS.map((m, i) => `<button data-m="${i}">${m}</button>`).join('')}</div><label>Fondo <input type="color" id="c1"></label><label>Garabato <input type="color" id="c2"></label><label>Tamaño <input type="range" id="sz" min="40" max="220"></label><button class="b" id="rnd">Otra tirada</button> <button class="b" id="dl">Bajar el SVG</button><p id="st" aria-live="polite" style="font-size:14px;margin-top:8px">Elija una muestra: es la que está pegada en el mueble.</p></section></div>
<div class="tot"><div id="tot" style="width:100%;display:flex;flex-direction:column;align-items:center">
<section class="mod m0" aria-label="${esc(p.copy.numbersTitle)}">${mv}<div class="in"><i class="cone"></i><div class="arc"><div class="lab"><div id="n" aria-live="polite"></div><button class="nx" id="nn" style="align-self:center">Otro dato</button></div></div><i class="ball"></i></div><div class="slab" style="--c:var(--k)"></div></section>
<section class="mod m1" aria-label="${esc(p.copy.casesTitle)}">${mv}<div class="in"><div class="pic" id="cp"></div><div class="lab" aria-live="polite"><div id="ct"></div><button class="nx" id="cn">Siguiente caso</button></div></div><div class="slab"></div></section>
<section class="mod m2" aria-label="${esc(p.copy.projectsTitle)}">${mv}<div class="in"><div class="dw" role="group" aria-label="Cajones">${p.projects.map((x, i) => `<button data-p="${i}" aria-label="Cajón ${esc(x.short)}"></button>`).join('')}<i>${p.projects.length} cajones,<br>${p.projects.length} proyectos</i></div><div class="lab" id="pt" aria-live="polite"></div></div><div class="slab" style="--c:var(--p)"></div></section>
<section class="mod m3" aria-label="${esc(p.copy.experienceTitle)}">${mv}<div class="in"><div class="cols" role="group" aria-label="Columnas">${p.experience.map((j, i) => `<button data-j="${i}" style="--c:${pal[i]}" aria-label="${esc(j.org)}"></button>`).join('')}</div><div class="lab" id="jt" aria-live="polite"></div></div></section>
<section class="mod m4" aria-label="${esc(p.copy.waysTitle)}">${mv}<div class="in"><div class="stp" role="group" aria-label="Escalones">${data.w.map((_, i) => `<button data-w="${i}" style="--i:${i};--c:${pal[i % 5]}" aria-label="${esc([...p.waysOfWorking, ...p.leadership][i].title)}"></button>`).join('')}</div><div class="lab" id="wt" aria-live="polite"></div></div></section>
</div><div class="legs" aria-hidden="true"><i></i><i></i><i></i></div><p id="name" aria-live="polite"></p></div>
<div class="rgt"><h2 style="margin:0 0 12px">Muestrario</h2>${p.stackGroups.map((g, i) => `<div class="chip" style="--l:var(--l${i + 1})"><i></i><div><b>${esc(g.label)}</b>${esc(g.items.join(', '))}</div></div>`).join('')}
<div class="lamp"><svg viewBox="0 0 260 190" role="group" aria-label="Lámpara de tres bombillos"><path d="M130 190V120M130 122L50 60M130 122V46M130 122l78-54" stroke="#17151c" stroke-width="9"/><path d="M82 176h96l12 14H70z" fill="#2c55d4"/><path d="M112 112h36v20h-36z" fill="#ee3e36"/>${[[50, 52, '#ff7a3c'], [130, 36, '#ffd83a'], [210, 60, '#7dfae0']].map(([x, y, c], i) => `<g role="button" tabindex="0" data-h="${i}" style="--gl:${c}" aria-label="${esc(p.hobbies[i].title)}"><circle class="h" cx="${x}" cy="${y}" r="46"/><circle cx="${x}" cy="${y}" r="${[25, 31, 22][i]}"/></g>`).join('')}</svg></div><div id="hob" aria-live="polite"></div>
<section class="con" aria-label="${esc(p.copy.contactTitle)}"><h2>${esc(p.copy.contactHeading)}</h2><p style="margin-top:7px">${esc(p.copy.contactBody)}</p>${ext(p.links.linkedin, 'LinkedIn')}${ext(p.links.github, 'GitHub')}</section></div>
<p class="note">Recreación del lenguaje del grupo Memphis (Milán, primera muestra el 18 de septiembre de 1981), sin relación con la marca; mueble y laminados son dibujos propios. El nombre salió de una canción de Bob Dylan que sonaba en la primera reunión. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p>
</main>
<script>(function(){
var X=${JSON.stringify(data)},D=document,$=function(i){return D.getElementById(i)},Q=function(s){return [].slice.call(D.querySelectorAll(s))},K='memphis-1981-',R=D.documentElement;
var LAM=[{m:0,a:'#fffdf6',b:'#17151c',s:90,k:3},{m:1,a:'#ffcb1f',b:'#2c55d4',s:120,k:8},{m:3,a:'#fffdf6',b:'#16b3a4',s:60,k:5},{m:2,a:'#ffb0c8',b:'#17151c',s:130,k:11}],sel=0;
try{var sv=JSON.parse(localStorage.getItem(K+'lam'));if(sv&&sv.length===4&&sv.every(function(l){return /^#[0-9a-f]{6}$/i.test(l.a)&&/^#[0-9a-f]{6}$/i.test(l.b)&&l.m>=0&&l.m<6}))LAM=sv.map(function(l){return{m:l.m|0,a:l.a,b:l.b,s:Math.min(220,Math.max(40,+l.s||90)),k:l.k|0}})}catch(e){}
/* Generador de laminados: teja de 120 que se repite sin costura. */
function tile(l){var s=l.k*7919+13,r=function(){s=(s*16807)%2147483647;return s/2147483647},o='',i,x,y,C=['#ee3e36','#ffcb1f','#16b3a4','#2c55d4'];function wrap(f,x,y){var q='';[-120,0,120].forEach(function(a){[-120,0,120].forEach(function(b){if(x+a>-34&&x+a<154&&y+b>-34&&y+b<154)q+='<g transform="translate('+(x+a).toFixed(1)+' '+(y+b).toFixed(1)+')">'+f+'</g>'})});return q}
if(l.m===0)for(i=0;i<17;i++){x=(i%4)*30+r()*16;y=Math.floor(i/4)*28+r()*14;var t=r()*360,w=8+r()*7;o+=wrap('<path transform="rotate('+t.toFixed(0)+')" d="M-'+w.toFixed(1)+' 0q'+(w/2).toFixed(1)+' -'+(5+r()*7).toFixed(1)+' '+w.toFixed(1)+' 0t'+w.toFixed(1)+' '+(r()*5).toFixed(1)+'" fill="none" stroke="'+l.b+'" stroke-width="4.200" stroke-linecap="round"/>',x,y)}
if(l.m===1)for(i=0;i<20;i++){x=(i%5)*24+r()*12;y=Math.floor(i/5)*30+r()*16;var c=i%3?l.b:C[Math.floor(r()*4)],k=Math.floor(r()*4);o+=wrap('<g transform="rotate('+(r()*360).toFixed(0)+')" fill="'+c+'">'+['<path d="M-9-2.500H9v5H-9z"/>','<circle r="5"/>','<path d="M0-8L8 6H-8z"/>','<path d="M-8 0a8 8 0 0 1 16 0h-5a3 3 0 0 0-6 0z"/>'][k]+'</g>',x,y)}
if(l.m===2)for(i=0;i<24;i++){x=(i%5)*24+r()*14;y=Math.floor(i/5)*24+r()*14;var n=5+Math.floor(r()*3),d='',z=5+r()*9;for(var j=0;j<n;j++){var a=j/n*6.283,q=z*(.6+r()*.5);d+=(j?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}o+=wrap('<path d="'+d+'z" fill="'+(i%4?l.b:C[Math.floor(r()*4)])+'"/>',x,y)}
if(l.m===3)for(i=-1;i<5;i++)o+='<path d="M-15 '+(i*30+20)+'l15-15 15 15 15-15 15 15 15-15 15 15 15-15 15 15 15-15 15 15" fill="none" stroke="'+(i%2||l.k%2===0?l.b:C[l.k%4])+'" stroke-width="'+(5+l.k%6)+'"/>';
if(l.m===4){for(i=0;i<6;i++)o+='<path d="M'+(i*20+5)+' 0V120M0 '+(i*20+5)+'H120" stroke="'+l.b+'" stroke-width="'+(1.5+l.k%4)+'"/>';o+='<path d="M'+(20*(l.k%5)+5)+' 25h20v20h-20z" fill="'+C[l.k%4]+'"/>'}
if(l.m===5)for(y=0;y<5;y++)for(x=-1;x<5;x++){var X0=x*30+(y%2?15:0)+15,Y0=y*30;o+='<path d="M'+(X0-15)+' '+Y0+'a15 15 0 0 0 30 0z" fill="'+((x+y*2+l.k)%5?l.a:C[(x+y+l.k+4)%4])+'" stroke="'+l.b+'" stroke-width="3"/>'}
return '<svg xmlns="http://www.w3.org/2000/svg" width="'+l.s+'" height="'+l.s+'" viewBox="0 0 120 120"><path fill="'+l.a+'" d="M0 0h120v120H0z"/>'+o+'</svg>'}
function lam(){LAM.forEach(function(l,i){R.style.setProperty('--l'+(i+1),'url("data:image/svg+xml,'+encodeURIComponent(tile(l))+'")')});var l=LAM[sel];Q('#sw button').forEach(function(b,i){b.setAttribute('aria-pressed',i===sel)});Q('#mt button').forEach(function(b,i){b.setAttribute('aria-pressed',i===l.m)});$('c1').value=l.a;$('c2').value=l.b;$('sz').value=l.s;try{localStorage.setItem(K+'lam',JSON.stringify(LAM))}catch(e){}}
var WH=['remate','repisa','cajones','base'];WH.forEach(function(w,i){var b=D.createElement('button');b.style.setProperty('--l','var(--l'+(i+1)+')');b.setAttribute('aria-label','Laminado de: '+w);b.onclick=function(){sel=i;lam();$('st').textContent='Editando el laminado de: '+w+'.'};$('sw').appendChild(b)});
Q('#mt button').forEach(function(b){b.onclick=function(){LAM[sel].m=+b.dataset.m;lam()}});$('c1').oninput=function(){LAM[sel].a=this.value;lam()};$('c2').oninput=function(){LAM[sel].b=this.value;lam()};$('sz').oninput=function(){LAM[sel].s=+this.value;lam()};
$('rnd').onclick=function(){LAM[sel].k=1+Math.floor(Math.random()*900);lam()};
$('dl').onclick=function(){var u=URL.createObjectURL(new Blob([tile(LAM[sel])],{type:'image/svg+xml'})),a=D.createElement('a');a.href=u;a.download='laminado-'+LAM[sel].k+'.svg';a.click();setTimeout(function(){URL.revokeObjectURL(u)},2000);$('st').textContent='Listo: laminado-'+LAM[sel].k+'.svg. Pega con todo y con nada.'};lam();
/* Contenido de cada módulo. */
var ix={n:0,c:0};function num(i){ix.n=i%X.n.length;$('n').innerHTML=X.n[ix.n]}function cas(i){ix.c=i%X.c.length;$('cp').innerHTML=X.c[ix.c].pic;$('ct').innerHTML=X.c[ix.c].txt}
$('nn').onclick=function(){num(ix.n+1)};$('cn').onclick=function(){cas(ix.c+1)};
function pick(k,h,i){Q('[data-'+k+']').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset[k]===i)});$(h).innerHTML=X[k][i];$(h).dataset.v=i}
[['p','pt'],['j','jt'],['w','wt'],['h','hob']].forEach(function(a){Q('[data-'+a[0]+']').forEach(function(b){var f=function(){pick(a[0],a[1],+b.dataset[a[0]]);tok()};b.addEventListener('click',f);if(b.tagName!=='BUTTON')b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});pick(a[0],a[1],0)});num(0);cas(0);
var AC;function tok(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='square';o.frequency.setValueAtTime(f||420+Math.random()*300,t);o.frequency.exponentialRampToValueAtTime(110,t+.07);g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.1)}catch(e){}}
/* Rearmar: nuevo orden, nuevo espejo, nuevo nombre. */
var T=$('tot'),A=['Aguacate','Metro','Guayacán','Cordillera','Arepa','Silleta','Tranvía','Aguacero'],B=['nervioso','con corbata','de domingo','en contravía','sin manual','bien peinado','de tres patas','para una sola media'];
function nm(){$('name').textContent='«'+A[Math.floor(Math.random()*A.length)]+' '+B[Math.floor(Math.random()*B.length)]+'». Aglomerado, laminado plástico y poca vergüenza.'}
function drop(e,d){e.style.animation='none';void e.offsetWidth;e.style.animation='';e.style.animationDelay=d+'ms'}
$('rec').onclick=function(){var M=[].slice.call(T.children),o=M.map(function(e){return e}),n=0;do{for(var i=M.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=M[i];M[i]=M[j];M[j]=t}}while(M.every(function(e,i){return e===o[i]})&&n++<9);M.reverse().forEach(function(e,i){e.classList.toggle('flip',Math.random()<.5);T.insertBefore(e,T.firstChild);drop(e,i*90);setTimeout(tok,i*90+120)});LAM.forEach(function(l){l.k=1+Math.floor(Math.random()*900);l.m=Math.floor(Math.random()*6)});lam();nm()};
Q('.mv').forEach(function(b){b.onclick=function(){var m=b.parentNode,v=m.previousElementSibling;v?T.insertBefore(m,v):T.appendChild(m);drop(m,0);tok(240);b.setAttribute('aria-label',m.previousElementSibling?'Subir este módulo':'Bajar este módulo hasta el piso')}});nm();
})();</script>`;
  },
};
