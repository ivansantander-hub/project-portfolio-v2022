// @ts-check
/**
 * «Estilo suizo, 1957» — una serie de carteles sobre una retícula que se puede tocar.
 *
 * Se recrea el estilo tipográfico internacional: palo seco, bandera a la izquierda,
 * asimetría, fotografía objetiva y retícula modular. En 1957 salieron la Neue Haas
 * Grotesk (Hoffmann y Miedinger, luego Helvetica) y la Univers (Frutiger).
 * El gesto: encender la retícula y cambiar el tamaño del módulo; toda la serie se
 * vuelve a componer con otra cantidad de columnas. La trayectoria es un diagrama de
 * arcos a escala (60 grados por año). Fuentes: Wikipedia, Fonts In Use.
 */
import { esc, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
/** «ago 2021 – jun 2023» → [2021.58, 2023.5]; un año suelto ocupa el año entero. */
function span(/** @type {string} */ s) {
  const [a, b] = s.split('–').map(x => x.trim());
  const f = (/** @type {string} */ x, /** @type {number} */ end) => { const y = Number(/\d{4}/.exec(x)?.[0]); const m = MES.indexOf(x.slice(0, 3)); return m < 0 ? y + end : y + (m + end) / 12; };
  return [f(a, 0), b === undefined ? f(a, 1) : /presente/.test(b) ? 2027 : f(b, 1)];
}
const pt = (/** @type {number} */ r, /** @type {number} */ t) => { const a = ((t - 2021) * 60 - 90) * Math.PI / 180; return `${(500 + r * Math.cos(a)).toFixed(1)} ${(500 + r * Math.sin(a)).toFixed(1)}`; };

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&display=swap');
:root{--r:#e30613;--k:#111;--w:#fff;--n:12;--g:16px;--pad:28px;--row:80px}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:52px}body{margin:0;background:#fff;color:var(--k);font:500 16px/1.3 "Helvetica Neue",Helvetica,"Inter Tight",Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden;text-align:left}
a{color:inherit;text-decoration:none;border-bottom:2px solid}a:hover{color:var(--r)}button{font:inherit;color:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer}:focus-visible{outline:3px solid #0a5cff;outline-offset:3px}h1,h2,h3,p,ul,ol,dl,dd{margin:0;padding:0;font-weight:500}ul,ol{list-style:none}
.bar{position:sticky;top:0;z-index:30;background:#fff;border-bottom:1px solid #111;display:flex;flex-wrap:wrap;gap:4px 26px;padding:9px var(--pad);align-items:center;font-size:15px}.bar label{display:flex;gap:9px;align-items:center}.bar input{accent-color:var(--r)}.bar nav{display:flex;gap:16px;margin-left:auto}.bar nav a{border:0}.bar button:hover{color:var(--r)}#cen{min-width:9em}
.af{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:var(--g);padding:var(--pad);min-height:calc(100vh - 44px);align-content:start;transition:background .3s}
.af>*{grid-column:var(--s,1)/span var(--e,1);min-width:0;position:relative;z-index:1}
.af::after{content:"";position:absolute;inset:0 var(--pad);z-index:0;pointer-events:none;opacity:0;transition:opacity .25s;--c:calc((100% - (var(--n) - 1)*var(--g))/var(--n));background:repeating-linear-gradient(90deg,var(--gc,#e3061324) 0 var(--c),#0000 var(--c) calc(var(--c) + var(--g))),repeating-linear-gradient(#0000 0 calc(var(--row) - 1px),var(--gl,#e3061388) calc(var(--row) - 1px) var(--row))}
.grid .af::after{opacity:1}
.a1{background:var(--r);color:#fff;--gc:#ffffff2b;--gl:#ffffff80;overflow:hidden;grid-template-rows:auto auto 1fr auto}.a1 a:hover{color:#111}
h1{line-height:.74;letter-spacing:-.065em;font-weight:700}h1 span{display:block}.a1 .iv{font-size:min(25vw,51vh);line-height:.76;letter-spacing:-.07em;font-weight:700}.a1 .sa{font-size:min(21.4vw,46vh);line-height:.8;letter-spacing:-.07em;font-weight:700;margin-left:-.05em;align-self:end;padding-bottom:.12em}
.hid{position:absolute!important;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.t1{font-size:clamp(20px,1.9vw,26px);line-height:1.16;letter-spacing:-.012em}.t2{font-size:15px;line-height:1.35}.t2 b{font-weight:700}
.big{font-size:clamp(42px,7.4vw,112px);line-height:.88;letter-spacing:-.055em;font-weight:700}
.names button{display:block;width:100%;font-size:clamp(28px,3.5vw,52px);line-height:1.02;letter-spacing:-.04em;font-weight:700;padding:3px 0}.names button:hover{color:var(--r)}.names button[aria-pressed=true]{color:var(--r)}
.ph{margin:0;height:calc(var(--row)*7);background:#111;overflow:hidden}.ph img{width:100%;height:100%;object-fit:cover;object-position:50% 0;filter:grayscale(1) contrast(1.12);display:block}.ph.dev{background:#c9c9c9;display:flex;gap:var(--g);padding:0 var(--g);align-items:flex-start}.ph.dev img{width:auto;flex:1;min-width:0;object-fit:cover}
.a3{background:#111;color:#fff;--gc:#ffffff1c;--gl:#ffffff45;overflow:hidden}.arc{width:100%;display:block;overflow:visible}.arc path{fill:none;stroke:#fff;stroke-linecap:butt;transition:stroke .2s,opacity .2s}.arc g{cursor:pointer;outline:0}.arc g[aria-pressed=true] path{stroke:var(--r)}.arc g:hover path{opacity:.75}.arc g:focus-visible path{stroke:#5b93ff}.arc text{fill:#fff;font:500 17px "Helvetica Neue",Helvetica,Arial}.arc .tick{stroke:#fff8;stroke-width:1}
.jobs button{display:grid;grid-template-columns:1fr auto;width:100%;gap:10px;padding:6px 0;border-top:1px solid #fff6;font-size:19px}.jobs button[aria-pressed=true]{color:#ff4a50}
.srt{display:flex;flex-direction:column;align-items:flex-start;gap:5px}.srt button[aria-pressed=true]{color:var(--r)}
.idx a{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:var(--g);align-items:baseline;border:0;border-top:1px solid #111;padding:5px 0 8px;font-size:clamp(25px,2.9vw,42px);line-height:1;letter-spacing:-.04em;font-weight:700}.idx span{font-size:15px;line-height:1.25;letter-spacing:0;font-weight:500}
.par{display:grid;grid-template-columns:repeat(var(--pc,2),minmax(0,1fr));gap:26px var(--g)}.par h3{font-weight:700;font-size:19px;line-height:1.1;letter-spacing:-.015em}
.a6{background:#f2c800;--gc:#11111118;--gl:#1113}.a6 .big{font-size:clamp(50px,13.4vw,210px)}
.no{animation:no .9s}@keyframes no{0%,45%{text-align:center}}.ctr,.ctr *{text-align:center!important;justify-content:center;align-items:center}
.note{font-size:13.5px;line-height:1.35}
@media (max-width:700px){:root{--pad:16px;--g:10px}.bar{gap:4px 16px;font-size:14px}.bar nav{margin:0;width:100%;justify-content:space-between}.bar input[type=range]{width:86px}.af{min-height:0;row-gap:22px;padding-bottom:46px}.a1{min-height:calc(100vh - 80px)}.a1 .iv{font-size:40vw}.a1 .sa{font-size:22vw}.idx a{grid-template-columns:1fr;gap:2px}.ph{height:calc(var(--row)*4)}.arc text{font-size:28px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'suizo-1957',
  title: 'Estilo suizo, 1957 — Iván Santander',
  render(p) {
    const [first, last] = p.profile.name.toLowerCase().split(' ');
    /* data-g: columna y ancho en doceavos (escritorio) | en cuartos (móvil). */
    const g = (/** @type {string} */ d, /** @type {string} */ m = '1,4') => `data-g="${d}" data-m="${m}"`;
    const jobs = p.experience.map((j, i) => ({ j, s: span(j.period), r: 470 - i * 78 }));
    const arcs = jobs.map(({ j, s: [a, b], r }, i) => `<g role="button" tabindex="0" data-j="${i}" aria-pressed="${!i}" aria-label="${esc(j.org)}, ${esc(j.period)}"><path stroke-width="${58 - i * 7}" d="M${pt(r, a)}A${r} ${r} 0 ${(b - a) * 60 > 180 ? 1 : 0} 1 ${pt(r, b)}"/></g>`).join('');
    const ticks = [2021, 2022, 2023, 2024, 2025, 2026].map(y => `<path class="tick" d="M${pt(70, y)}L${pt(520, y)}"/><text x="${pt(545, y).split(' ')[0]}" y="${pt(545, y).split(' ')[1]}" text-anchor="middle">${y}</text>`).join('');
    const notes = (/** @type {{title:string,desc:string}[]} */ xs) => xs.map(w => `<div><h3>${esc(w.title)}</h3><p>${esc(w.desc)}</p></div>`).join('');
    return `${STYLE}
<div id="doc">
<header class="bar"><label><input type="checkbox" id="gr"> Retícula</label><label>Módulo <input type="range" id="mo" min="44" max="260" value="88"> <output id="mn"></output></label><button id="cen">Centrar el texto</button><nav aria-label="Carteles"><a href="#trabajo">Trabajo</a><a href="#tiempo">Tiempo</a><a href="#indice">Índice</a><a href="#metodo">Método</a><a href="#contacto">Contacto</a></nav></header>
<main>
<section class="af a1" aria-label="Presentación"><h1 class="hid">${esc(p.profile.name)}</h1>
<p class="t2" ${g('1,3', '1,2')}><b>${esc(p.profile.roleFull)}</b><br>${esc(p.profile.location)}</p><p class="t2" ${g('5,2', '3,2')}><a href="/versions/">Todas las versiones</a><br><a href="/" style="display:inline-block;margin-top:5px">ivansantander.com</a></p>
<div class="iv" aria-hidden="true" ${g('5,8', '1,4')}>${esc(first)}</div>
<p class="t1" ${g('5,5', '1,4')} style="margin-top:3vh">${esc(p.profile.lead)}</p>
<div class="sa" aria-hidden="true" ${g('1,12', '1,4')}>${esc(last)}</div></section>
<section class="af" id="trabajo" aria-label="${esc(p.copy.casesTitle)}"><h2 class="t2" ${g('1,3')}><b>${esc(p.copy.casesTitle)}</b><br>${esc(p.copy.casesIntro)}</h2><div class="names" ${g('5,8')}>${p.cases.map((c, i) => `<button data-c="${i}" aria-pressed="${!i}">${esc(c.name)}</button>`).join('')}</div>
<div class="t2" id="ct" aria-live="polite" ${g('1,3')} style="align-self:end"></div><figure class="ph" id="ph" ${g('4,9')} style="margin-top:28px"></figure></section>
<section class="af a3" id="tiempo" aria-label="${esc(p.copy.experienceTitle)}"><div ${g('1,4')}><h2 class="big">${esc(p.copy.experienceTitle.toLowerCase())}</h2><p class="t2" style="margin:18px 0 26px">Cada arco es un empleo. Sesenta grados son un año; el centro es lo más antiguo.</p><div class="jobs">${p.experience.map((j, i) => `<button data-j="${i}" aria-pressed="${!i}"><b>${esc(j.org)}</b><span>${esc(j.period)}</span></button>`).join('')}</div><div id="jb" class="t2" style="margin-top:18px;min-height:180px" aria-live="polite"></div></div>
<div ${g('6,7')}><svg class="arc" viewBox="-60 -70 1120 1120" role="group" aria-label="Diagrama de arcos">${arcs}${ticks}</svg></div></section>
<section class="af" id="indice" aria-label="${esc(p.copy.projectsTitle)}"><div ${g('1,3')}><h2 class="t2"><b>${esc(p.copy.projectsTitle)}</b><br>${esc(p.copy.projectsIntro)}</h2><div class="srt" role="group" aria-label="Ordenar" style="margin-top:26px"><button data-o="i" aria-pressed="true">En su orden</button><button data-o="a" aria-pressed="false">Alfabético</button><button data-o="l" aria-pressed="false">Por largo del nombre</button></div></div>
<ul class="idx" id="idx" ${g('4,9')}>${p.projects.map((x, i) => `<li data-i="${i}"><a href="${projectUrl(x)}">${esc(x.short)}<span>${esc(x.title)}</span></a></li>`).join('')}</ul></section>
<section class="af" id="metodo" aria-label="Método"><h2 class="big" ${g('3,10')} style="margin-bottom:46px">primero<br>el inventario</h2><p class="t2" ${g('1,2')}><b>${esc(p.copy.waysTitle)}</b></p><div class="par" ${g('3,6')}>${notes(p.waysOfWorking)}</div><div class="t2" ${g('10,3')}><b>${esc(p.copy.stackTitle)}</b>${p.stackGroups.map(s => `<p style="margin-top:10px">${esc(s.label)}<br>${esc(s.items.join(', '))}</p>`).join('')}</div>
<p class="t2" ${g('1,2')} style="margin-top:46px"><b>${esc(p.copy.leadershipTitle)}</b></p><div class="par" ${g('3,6')} style="margin-top:46px">${notes(p.leadership)}</div><div class="t2" ${g('10,3')} style="margin-top:46px"><b>${esc(p.copy.hobbiesTitle)}</b>${p.hobbies.map(h => `<p style="margin-top:10px">${esc(h.title)}<br>${esc(h.desc)}</p>`).join('')}</div></section>
<section class="af a6" id="contacto" aria-label="${esc(p.copy.contactTitle)}"><p class="t1" ${g('5,5')}>${esc(p.copy.contactBody)}</p><h2 class="big" ${g('1,12')} style="margin:9vh 0 7vh">${esc(p.copy.contactHeading.toLowerCase())}</h2><p class="t1" ${g('5,4', '1,4')}>${ext(p.links.linkedin, 'LinkedIn')}<br>${ext(p.links.github, 'GitHub')}</p><p class="note" ${g('10,3')}>Recreación del estilo tipográfico internacional, sin relación con ninguna fundición ni estudio. La letra es la Helvetica o Arial de su equipo. En 1957 se llamaba Neue Haas Grotesk; ese mismo año salió la Univers.</p></section>
</main></div>
<script>(function(){
var C=${JSON.stringify(p.cases)},J=${JSON.stringify(p.experience)};
var D=document,$=function(i){return D.getElementById(i)},Q=function(s){return D.querySelectorAll(s)},R=D.documentElement,K='suizo-1957-';
function set(k,v){try{localStorage.setItem(K+k,v)}catch(e){}}function get(k){try{return localStorage.getItem(K+k)}catch(e){}}
/* Reparte la composición, escrita en doceavos, entre las columnas que quepan. */
function lay(){var m=+$('mo').value,mob=innerWidth<=700,gp=mob?10:16,w=innerWidth-(mob?32:56),n=Math.max(mob?2:3,Math.round((w+gp)/(m+gp)));R.style.setProperty('--n',n);R.style.setProperty('--row',Math.max(26,(w-(n-1)*gp)/n*(n>9?1:.5)).toFixed(2)+'px');
Q('.af>[data-g]').forEach(function(e){var v=e.dataset[mob?'m':'g'].split(','),b=mob?4:12,s=Math.round((v[0]-1)/b*n),z=Math.round((+v[0]-1+ +v[1])/b*n);z=Math.max(z,s+1);if(!mob&&n<6){var min=v[1]>=5?n:Math.ceil(n/2);if(z-s<min){s=Math.min(s,n-min);z=s+min}}e.style.setProperty('--s',s+1);e.style.setProperty('--e',Math.min(n,z)-s);if(e.classList.contains('par'))e.style.setProperty('--pc',mob?1:2)});$('mn').textContent=n+' columnas'}
$('mo').oninput=function(){lay();set('m',this.value)};$('gr').onchange=function(){$('doc').classList.toggle('grid',this.checked);set('g',this.checked?1:0)};
addEventListener('resize',lay);D.addEventListener('keydown',function(e){if(e.key.toLowerCase()==='g'&&!e.metaKey&&!e.ctrlKey){$('gr').checked=!$('gr').checked;$('gr').onchange()}});
if(get('m'))$('mo').value=get('m');if(get('g')==='1'){$('gr').checked=true;$('gr').onchange()}lay();
/* En 1957 no se centra. */
var no=['No.','Bandera a la izquierda.','Insiste, y nada.','La asimetría es a propósito.'],ni=0,nt;$('cen').onclick=function(){var b=this;clearTimeout(nt);$('doc').classList.add('ctr');b.textContent='Centrando…';nt=setTimeout(function(){$('doc').classList.remove('ctr');b.textContent=no[ni++%no.length];nt=setTimeout(function(){b.textContent='Centrar el texto'},2200)},650)};
function el(t,x,h){var e=D.createElement(t);if(x)e.textContent=x;if(h)h.appendChild(e);return e}
function cas(i){var c=C[i],h=$('ct'),f=$('ph');Q('[data-c]').forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});h.textContent='';el('b',c.meta,h);el('p',c.description,h).style.margin='8px 0';el('p',c.stack.join(', '),h);if(c.link){var a=el('a',c.link.label,el('p','',h));a.href=c.link.href;a.target='_blank';a.rel='noopener noreferrer'}f.textContent='';f.classList.toggle('dev',c.media.images.length>1);c.media.images.forEach(function(m){var g=el('img','',f);g.src=m.src;g.alt=m.alt})}
Q('[data-c]').forEach(function(b){b.onclick=function(){cas(+b.dataset.c)}});cas(0);
function job(i){Q('[data-j]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.j===i)});var h=$('jb');h.textContent='';J[i].roles.forEach(function(r){var q=el('p','',h);q.style.marginBottom='8px';el('b',r.title+' ',q);q.appendChild(D.createTextNode(r.desc))})}
Q('[data-j]').forEach(function(b){b.addEventListener('click',function(){job(+b.dataset.j)});b.addEventListener('keydown',function(e){if(b.tagName!=='BUTTON'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();job(+b.dataset.j)}})});job(0);
/* Índice: las líneas viajan a su lugar nuevo. */
Q('[data-o]').forEach(function(b){b.onclick=function(){var u=$('idx'),L=[].slice.call(u.children),y=L.map(function(l){return l.offsetTop}),o=b.dataset.o;Q('[data-o]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var S=L.slice().sort(function(a,c){var s=a.firstChild.firstChild.data,t=c.firstChild.firstChild.data;return o==='a'?s.localeCompare(t,'es'):o==='l'?t.length-s.length||a.dataset.i-c.dataset.i:a.dataset.i-c.dataset.i});S.forEach(function(l){u.appendChild(l)});if(!matchMedia('(prefers-reduced-motion:reduce)').matches)L.forEach(function(l,k){l.animate([{transform:'translateY('+(y[k]-l.offsetTop)+'px)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.3,0,.1,1)'})})}});
})();</script>`;
  },
};
