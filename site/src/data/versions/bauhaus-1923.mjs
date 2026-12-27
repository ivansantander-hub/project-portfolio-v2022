// @ts-check
/**
 * «Bauhaus, 1923» — un compositor de cartel con seis piezas.
 *
 * Se recrea el lenguaje gráfico de la escuela en el año de su exposición de Weimar
 * («Arte y técnica: una nueva unidad», 1923): retícula, barras, formas primarias y
 * letra construida con arcos y rectas (el alfabeto universal de Herbert Bayer es de
 * 1925; las letras del nombre están dibujadas aquí con esa idea).
 * El gesto: los proyectos están impresos en tinta del color del papel y solo se leen
 * donde hay una pieza debajo; girar la pieza pasa su contenido.
 * Fuentes: The Met y MoMA (exposición de 1923), MoMA (alfabeto universal).
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;

/** Letras de trazo único: [ancho, trazo]. Altura x = 60, línea base en 100. */
/** @type {Record<string,[number,string]>} */
const GLYPH = {
  i: [0, 'M0 40V100M-7 19h14'], v: [52, 'M0 40L26 100L52 40'], n: [60, 'M0 100V70a30 30 0 0 1 60 0V100'],
  a: [60, 'M60 70a30 30 0 1 1-60 0a30 30 0 1 1 60 0M60 40V100'], á: [60, 'M60 70a30 30 0 1 1-60 0a30 30 0 1 1 60 0M60 40V100M34 20L46 4'],
  d: [60, 'M60 70a30 30 0 1 1-60 0a30 30 0 1 1 60 0M60 0V100'], e: [60, 'M0 70H60a30 30 0 1 0-9 21'], r: [30, 'M0 100V70a30 30 0 0 1 30-30'],
  s: [44, 'M42 53a14 14 0 0 0-14-13h-12a15 15 0 0 0 0 30h13a15 15 0 0 1 0 30h-13a15 15 0 0 1-15-13'], t: [32, 'M12 8V84a16 16 0 0 0 16 16H34M0 40H34'],
};
function letters(/** @type {string} */ w) {
  let x = 8, d = '';
  for (const ch of w) { const [gw, p] = GLYPH[ch]; d += `<path d="${p}" transform="translate(${x})"/>`; x += gw + 23; }
  return `<svg viewBox="0 -4 ${x - 14} 112" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="14">${d}</svg>`;
}

/** Piezas: clave, título, ancho y alto en módulos, color y forma en caja de 100. */
/** @type {[string,string,number,number,string,string][]} */
const PIECES = [
  ['cir', 'Trayectoria', 3, 3, '#1d4e9e', '<circle cx="50" cy="50" r="50"/>'],
  ['cua', 'Trabajo', 2.5, 2.5, '#d3281e', '<path d="M0 0h100v100H0z"/>'],
  ['tri', 'Método', 3, 3, '#f0b310', '<path d="M50 6.700L100 93.300H0z"/>'],
  ['med', 'Stack', 3, 1.5, '#191817', '<path d="M0 50a50 50 0 0 1 100 0z"/>'],
  ['cuarto', 'Fuera del trabajo', 1.5, 1.5, '#8c8a84', '<path d="M0 100V0a100 100 0 0 1 100 100z"/>'],
  ['bar', 'Quién es', 4, 0.5, '#191817', '<path d="M0 0h100v12.500H0z"/>'],
];

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Jost:wght@400;500;700;800&display=swap');
:root{--pp:#efe8d8;--k:#191817;--red:#d3281e;--y:#f0b310;--bl:#1d4e9e}
*{box-sizing:border-box}body{margin:0;background:var(--pp);color:var(--k);font:400 17px/1.36 Jost,Futura,"Century Gothic",sans-serif}
.low{text-transform:lowercase}a{color:inherit;text-underline-offset:3px;text-decoration-thickness:2px}button{font:inherit;color:inherit;text-transform:inherit;cursor:pointer}:focus-visible{outline:4px solid var(--bl);outline-offset:3px}
.all{display:grid;grid-template-columns:74px minmax(0,1fr) 350px;min-height:100vh}
.side{background:var(--k);color:var(--pp);position:relative}.side nav{position:sticky;top:0;height:100vh;max-height:900px;writing-mode:vertical-rl;transform:rotate(180deg);display:flex;align-items:center;gap:26px;padding:22px 0;font-weight:500;font-size:19px;justify-content:flex-start}.side a{text-decoration:none;padding:4px 6px}.side a:hover{background:var(--red)}.side i{width:34px;height:34px;border-radius:50%;background:var(--red);margin-top:auto}
main{padding:20px 26px 26px;min-width:0}
h1{margin:0;line-height:0;display:flex;flex-wrap:wrap;gap:14px 34px;align-items:flex-end}h1 svg{height:clamp(46px,7.2vw,104px);width:auto;max-width:100%;overflow:visible}h1 span{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.rule{display:grid;grid-template-columns:3fr 1fr 1fr;height:13px;margin:16px 0 0}.rule i:nth-child(1){background:var(--red)}.rule i:nth-child(2){background:var(--k)}.rule i:nth-child(3){background:var(--y)}
.role{display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px 20px;font-weight:700;font-size:20px;margin:7px 0 12px}
.board{container-type:inline-size;position:relative;border:3px solid var(--k);background-color:var(--pp);touch-action:pan-y}
.in{position:relative;--u:12.5cqw;height:calc(var(--u)*5.500);overflow:hidden;background-image:linear-gradient(#19181726 1px,#0000 1px),linear-gradient(90deg,#19181726 1px,#0000 1px);background-size:var(--u) var(--u)}
.pc{position:absolute;padding:0;border:0;background:none;left:calc(var(--x)*var(--u));top:calc(var(--y0)*var(--u));width:calc(var(--w)*var(--u));height:calc(var(--h)*var(--u));transform:rotate(calc(var(--q)*90deg));transition:transform .45s cubic-bezier(.6,0,.1,1.2),left .6s cubic-bezier(.6,0,.1,1),top .6s cubic-bezier(.6,0,.1,1);cursor:grab;touch-action:none}
.pc.drag{transition:transform .45s;cursor:grabbing;z-index:3}.pc svg{display:block;width:100%;height:100%;overflow:visible;pointer-events:none}.pc svg *{fill:var(--c)}.pc svg .mk{fill:none;stroke:var(--pp);stroke-width:2;opacity:0}.pc.on svg .mk{opacity:1}
.pc:focus-visible{outline-offset:6px}
/* Tinta invisible: el mismo color del papel, encima de las piezas. */
.names{position:absolute;inset:0;margin:0;padding:0;list-style:none;pointer-events:none;color:var(--pp);z-index:5}.names li{position:absolute;left:calc(var(--x)*var(--u) + .1*var(--u));top:calc(var(--y0)*var(--u));font-weight:800;font-size:calc(var(--u)*.31);line-height:1;white-space:nowrap;height:calc(var(--u)*.5);display:flex;align-items:center;transition:color .4s}.ink .names li{color:var(--k)}
.tools{display:flex;flex-wrap:wrap;gap:0;border:3px solid var(--k);border-top:0;font-weight:500}.tools button{border:0;border-right:3px solid var(--k);background:none;padding:10px 15px}.tools button:hover{background:var(--y)}.tools button[aria-pressed=true]{background:var(--k);color:var(--pp)}.tools span{padding:10px 14px;margin-left:auto}
.leg{border-left:3px solid var(--k);display:flex;flex-direction:column}
.head{background:var(--c,var(--k));color:var(--f,var(--pp));padding:18px 20px 14px;transition:background .3s;min-height:134px;display:flex;flex-direction:column;justify-content:flex-end}.head h2{margin:0;font-weight:800;font-size:38px;line-height:.98}.head p{margin:4px 0 0;font-weight:500}
.turn{display:grid;grid-template-columns:1fr 1fr;border-bottom:3px solid var(--k)}.turn button{border:0;background:none;padding:11px;font-weight:700}.turn button+button{border-left:3px solid var(--k)}.turn button:hover{background:var(--k);color:var(--pp)}
.body{padding:18px 20px;flex:1}.body h3{margin:0 0 6px;font-size:23px;line-height:1.08;font-weight:800}.body p{margin:0 0 9px}.body dl{margin:0}.body dt{font-weight:800}.body dd{margin:0 0 8px}.shot{display:block;width:100%;height:190px;object-fit:cover;object-position:top;margin:0 0 12px;border-bottom:9px solid var(--red)}.phones{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.phones .shot{height:210px}
.under{border-top:13px solid var(--k);padding:12px 20px 18px}.under b{display:block}.under ul{list-style:none;padding:0;margin:4px 0 0}.under li{padding:5px 0;border-bottom:1px solid #19181740}.under a{font-weight:700}
.note{grid-column:1/-1;background:var(--k);color:var(--pp);padding:16px 26px;font-size:15px}
#say{margin:10px 0 0;min-height:1.4em;font-weight:500}
@media (max-width:1020px){.all{grid-template-columns:56px minmax(0,1fr)}.leg{grid-column:1/-1;border-left:0;border-top:3px solid var(--k)}.side nav{font-size:17px;gap:16px}}
@media (max-width:600px){.all{grid-template-columns:minmax(0,1fr)}.side nav{writing-mode:horizontal-tb;transform:none;height:auto;padding:8px 12px;gap:4px 10px;position:static;flex-wrap:wrap}.side i{display:none}main{padding:14px 12px}h1{gap:8px}h1 svg{height:auto;width:100%}h1 svg:first-of-type{width:44%}.role{font-size:17px}.in{--u:16.667cqw;height:calc(var(--u)*7.500)}.names li{left:calc(var(--mx)*var(--u) + .1*var(--u));top:calc(var(--my)*var(--u))}.tools button{flex:1 1 40%;border-bottom:1px solid}.head{min-height:0}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'bauhaus-1923',
  title: 'Bauhaus, 1923 — Iván Santander',
  render(p) {
    /** @type {Record<string,string[]>} */
    const C = {
      cua: p.cases.map(c => `${shotImg(c.media)}<h3>${esc(c.name)}</h3><p><b>${esc(c.meta)}</b></p><p>${esc(c.description)}</p><p>${esc(c.stack.join(' + '))}</p>${c.link ? `<p>${ext(c.link.href, c.link.label)}</p>` : ''}`),
      cir: p.experience.map(j => `<h3>${esc(j.org)}</h3><p><b>${esc(j.period)}</b></p><dl>${j.roles.map(r => `<dt>${esc(r.title)}</dt><dd>${esc(r.desc)}</dd>`).join('')}</dl>`),
      tri: [...p.waysOfWorking.map(w => [p.copy.waysTitle, w]), ...p.leadership.map(w => [p.copy.leadershipTitle, w])].map(([t, w]) => `<p><b>${esc(t)}</b></p><h3>${esc(/** @type {any} */ (w).title)}</h3><p>${esc(/** @type {any} */ (w).desc)}</p>`),
      med: p.stackGroups.map(g => `<h3>${esc(g.label)}</h3>${g.items.map(i => `<p style="margin:0;font-size:21px">${esc(i)}</p>`).join('')}`),
      cuarto: p.hobbies.map(h => `<h3>${esc(h.title)}</h3><p>${esc(h.desc)}</p>`),
      bar: [`<h3>${esc(p.profile.name)}</h3><p>${esc(p.profile.lead)}</p><p>${esc(p.profile.location)}</p>`, `<h3>${esc(p.copy.numbersTitle)}</h3><dl>${p.numbers.map(n => `<dt>${esc(n.value)}</dt><dd>${esc(n.label)}</dd>`).join('')}</dl>`, `<h3>${esc(p.copy.contactHeading)}</h3><p>${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')}</p><p>${ext(p.links.github, 'GitHub')}</p>`],
    };
    /* Dónde está impreso cada proyecto: módulo de escritorio y de móvil. */
    const rows = Math.ceil(p.projects.length / 3), rowsM = Math.ceil(p.projects.length / 2);
    const at = p.projects.map((_, i) => { const r = Math.floor(i / 3), m = Math.floor(i / 2); return [(i % 3) * 2.6 + r % 2 * .4, .3 + r * 5 / rows, (i % 2) * 2.9 + m % 2 * .2, .2 + m * 7.1 / rowsM].map(n => +n.toFixed(2)); });
    return `${STYLE}
<div id="low" class="low">
<div class="all">
<div class="side"><nav aria-label="Enlaces"><a href="/versions/">Todas las versiones</a><a href="/">ivansantander.com</a>${ext(p.links.linkedin, 'LinkedIn')}${ext(p.links.github, 'GitHub')}<i></i></nav></div>
<main><h1><span>${esc(p.profile.name)}</span>${letters('iván')}${letters('santander')}</h1>
<div class="rule" aria-hidden="true"><i></i><i></i><i></i></div>
<p class="role"><span>${esc(p.profile.roleFull)}</span><span>${esc(p.profile.locationShort)}</span></p>
<div class="board" id="board"><div class="in" id="in">
${PIECES.map(([k, t, w, h, c, s]) => `<button class="pc" data-k="${k}" style="--w:${w};--h:${h};--c:${c};--x:0;--y0:0;--q:0" aria-label="Pieza ${esc(t)}: tocar para girar, arrastrar o usar flechas para mover"><svg viewBox="0 0 100 ${100 * h / w}" aria-hidden="true">${s}<path class="mk" d="M50 ${100 * h / w * .5}V${k === 'bar' ? 1 : 8 + (k === 'tri' ? 10 : 0)}"/></svg></button>`).join('\n')}
<ul class="names" id="names">${p.projects.map((x, i) => `<li style="--x:${at[i][0]};--y0:${at[i][1]};--mx:${at[i][2]};--my:${at[i][3]}">${esc(x.short)}</li>`).join('')}</ul></div></div>
<div class="tools" role="group" aria-label="Composiciones"><button data-c="cartel">Cartel</button><button data-c="casa">Casa</button><button data-c="rostro">Rostro</button><button data-c="orden">En fila</button><button id="ink" aria-pressed="false">Entintar los proyectos</button><button id="cap" aria-pressed="false">Usar mayúsculas</button></div>
<p id="say" aria-live="polite">Hay ${p.projects.length} proyectos impresos en tinta del color del papel. Arrastre una pieza para leerlos; tóquela para girarla.</p></main>
<aside class="leg" id="leg" aria-live="polite"><div class="head"><h2 id="lt">Pieza elegida</h2><p id="ln"></p></div><div class="turn"><button id="gl">Girar atrás</button><button id="gr">Girar</button></div><div class="body" id="lb"></div><div class="under"><b id="ut"></b><ul id="ul"></ul></div></aside>
<footer class="note">Recreación del lenguaje gráfico de la Bauhaus en el año de su exposición de Weimar (1923), sin relación con la escuela ni sus archivos. Las minúsculas para todo son una idea que Herbert Bayer llevó a su alfabeto universal de 1925: un solo juego de letras alcanza.</footer>
</div></div>
<script>(function(){
var C=${JSON.stringify(C)},T=${JSON.stringify(Object.fromEntries(PIECES.map(x => [x[0], x[1]])))},PR=${JSON.stringify(p.projects.map(x => [x.short, projectUrl(x), x.title]))};
/* Composiciones: x, y, cuartos de vuelta. Escritorio 8 × 5,5; móvil 6 × 7,5. */
var L={cartel:{cir:[4.5,.5,0],cua:[.5,2,0],tri:[2.5,2.500,0],med:[0,.5,0],cuarto:[6.500,4,1],bar:[4,4,0]},
casa:{cua:[2.75,3,0],tri:[2.5,.28,0],cir:[5.500,0,0],med:[5,4,0],cuarto:[1.200,4,0],bar:[2,5,0]},
rostro:{cir:[1.800,.8,0],med:[1.800,.3,0],tri:[4.4,1.200,3],cua:[2.500,3.800,0],cuarto:[5.500,.200,1],bar:[1.300,2.200,1]},
orden:{cir:[0,0,0],cua:[3,.5,0],tri:[5.500,0,0],med:[0,3.500,0],cuarto:[3.500,3.500,0],bar:[0,5,0]}};
var M={cartel:{cir:[2.500,.5,0],cua:[0,3.500,0],tri:[2,4,0],med:[0,.5,0],cuarto:[4.500,6,1],bar:[1,7,0]},casa:{cua:[1.750,4.500,0],tri:[1.500,1.900,0],cir:[3,0,0],med:[3,6,0],cuarto:[.2,6,0],bar:[1,7,0]},rostro:{cir:[.5,1.500,0],med:[.5,1,0],tri:[3,2,3],cua:[1.200,4.500,0],cuarto:[4.300,.5,1],bar:[0,3,1]},orden:{cir:[0,0,0],cua:[3.250,.250,0],tri:[0,3,0],med:[3,3.500,0],cuarto:[4,5.500,0],bar:[0,6.500,0]}};
var SAY={cartel:'Composición de exposición. Diagonal, peso y un respiro arriba.',casa:'Cuatro muros, un techo y un sol. La casa modelo de 1923 también era un cuadrado.',rostro:'Con pocas piezas ya hay alguien mirando. Dice que primero el inventario y después la propuesta.',orden:'Todo en fila. Correcto, y un poco triste.'};
var D=document,$=function(i){return D.getElementById(i)},I=$('in'),S={},cur='cir',Z=1,mob=matchMedia('(max-width:600px)');
D.querySelectorAll('.pc').forEach(function(e){S[e.dataset.k]={e:e,x:0,y:0,q:0,w:+e.style.getPropertyValue('--w'),h:+e.style.getPropertyValue('--h'),c:e.style.getPropertyValue('--c')}});
function put(s){s.e.style.setProperty('--x',s.x);s.e.style.setProperty('--y0',s.y);s.e.style.setProperty('--q',s.q)}
function under(s){var u=I.clientWidth/(mob.matches?6:8),t=((s.q%4)+4)%4%2,cx=s.x+s.w/2,cy=s.y+s.h/2,w=t?s.h:s.w,h=t?s.w:s.h,o=[];D.querySelectorAll('#names li').forEach(function(li,i){var x=li.offsetLeft/u,y=li.offsetTop/u,lw=li.offsetWidth/u;if(x+lw*.8>cx-w/2&&x+lw*.2<cx+w/2&&y+.38>cy-h/2&&y+.12<cy+h/2)o.push(i)});return o}
function legend(){var s=S[cur],n=C[cur].length,i=((s.q%n)+n)%n;D.querySelectorAll('.pc').forEach(function(e){e.classList.toggle('on',e.dataset.k===cur)});$('leg').style.setProperty('--c',s.c);$('leg').style.setProperty('--f',cur==='tri'?'#191817':'');$('lt').textContent=T[cur];$('ln').textContent=(i+1)+' de '+n+', un giro cada una';$('lb').innerHTML=C[cur][i];
var o=under(s),U=$('ul');$('ut').textContent=o.length?'Proyectos que asoman aquí':'Aquí no asoma ningún proyecto. Muévala un poco.';U.textContent='';o.forEach(function(k){var l=D.createElement('li'),a=D.createElement('a');a.href=PR[k][1];a.textContent=PR[k][0];l.appendChild(a);l.appendChild(D.createTextNode('. '+PR[k][2]));U.appendChild(l)})}
function comp(k,quiet){var l=(mob.matches?M:L)[k];for(var j in l){S[j].x=l[j][0];S[j].y=l[j][1];S[j].q=l[j][2];put(S[j])}legend();if(!quiet){$('say').textContent=SAY[k];save()}}
function turn(d){S[cur].q+=d;put(S[cur]);legend();save()}
function save(){try{var o={};for(var j in S)o[j]=[S[j].x,S[j].y,S[j].q];localStorage.setItem('bauhaus-1923-'+(mob.matches?'m':'d'),JSON.stringify(o))}catch(e){}}
Object.keys(S).forEach(function(k){var s=S[k],e=s.e,p=null;
e.addEventListener('pointerdown',function(v){p={x:v.clientX,y:v.clientY,sx:s.x,sy:s.y,m:0};try{e.setPointerCapture(v.pointerId)}catch(_){}});
e.addEventListener('pointermove',function(v){if(!p)return;var u=I.clientWidth/(mob.matches?6:8),dx=v.clientX-p.x,dy=v.clientY-p.y;if(!p.m&&Math.abs(dx)+Math.abs(dy)<6)return;if(!p.m){p.m=1;cur=k;e.classList.add('drag')}s.x=Math.max(-s.w/2,Math.min((mob.matches?6:8)-s.w/2,p.sx+dx/u));s.y=Math.max(-s.h/2,Math.min((mob.matches?7.5:5.5)-s.h/2,p.sy+dy/u));put(s);legend()});
function up(){if(p&&p.m){e.classList.remove('drag');s.x=Math.round(s.x*4)/4;s.y=Math.round(s.y*4)/4;put(s);legend();save();e._skip=1;setTimeout(function(){e._skip=0},60)}p=null}
e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
e.addEventListener('click',function(){if(e._skip)return;if(cur!==k){cur=k;legend()}else turn(1)});
e.addEventListener('keydown',function(v){var m={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[v.key];if(!m)return;v.preventDefault();cur=k;s.x+=m[0];s.y+=m[1];put(s);legend();save()})});
$('gr').onclick=function(){turn(1)};$('gl').onclick=function(){turn(-1)};
D.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){comp(b.dataset.c)}});
$('ink').onclick=function(){var on=I.classList.toggle('ink');this.setAttribute('aria-pressed',on)};
$('cap').onclick=function(){var low=$('low').classList.toggle('low');this.setAttribute('aria-pressed',!low);$('say').textContent=low?'De vuelta a un solo alfabeto.':'Dos alfabetos para decir lo mismo. Bayer lo habría apagado.'};
comp('cartel',1);try{var o=JSON.parse(localStorage.getItem('bauhaus-1923-'+(mob.matches?'m':'d')));if(o){for(var j in S)if(o[j]){S[j].x=+o[j][0];S[j].y=+o[j][1];S[j].q=+o[j][2];put(S[j])}legend()}}catch(e){}
mob.addEventListener('change',function(){comp('cartel',1)});if(D.fonts)D.fonts.ready.then(legend);
})();</script>`;
  },
};
