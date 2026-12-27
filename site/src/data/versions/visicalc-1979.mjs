// @ts-check
/**
 * «VisiCalc 1979» — la primera hoja de cálculo para computador personal (17 de octubre de 1979, Apple II).
 * Se recrea la pantalla de 40 columnas con su línea de contenido invertida, los comandos con «/», las
 * funciones con «@», el cálculo de izquierda a derecha sin precedencia y el orden de recálculo por columnas.
 * El portafolio son hojas en disquete: se cargan, se cambian, se calculan y se imprimen.
 * Fuentes: en.wikipedia.org/wiki/VisiCalc y el manual del Apple II que conserva bitsavers.org.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';
import { kit } from './_kit.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

/** El Apple II de 1979 no tenía minúsculas ni tildes. */
const up = (/** @type {string} */ s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[–—]/g, '-').replace(/·/g, '-').replace(/[«»]/g, '"').replace(/¿/g, '').toUpperCase();
const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
const ul = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('')}</ul>`;

/** Una hoja: `put` escribe una celda y `txt` reparte un texto largo en celdas vecinas, como se hacía entonces. */
function sheet(w = 9) {
  /** @type {Record<string, [string, string?]>} */
  const c = {};
  const cols = Math.floor(36 / w);
  const s = {
    w, c, r: 1,
    put(/** @type {string} */ a, /** @type {string|number} */ v, f = '') { c[a] = f ? [String(v), f] : [String(v)]; },
    txt(/** @type {string} */ t) {
      let line = '';
      const out = [];
      for (const x of up(t).split(/\s+/)) { if ((line + ' ' + x).trim().length > 36) { out.push(line); line = x; } else line = (line + ' ' + x).trim(); }
      out.push(line);
      for (const l of out) { for (let i = 0; i < cols; i++) { const q = l.slice(i * w, i * w + w); if (q.trim()) s.put('ABCD'[i] + s.r, '"' + q); } s.r++; }
    },
    rule(ch = '-') { for (let i = 0; i < cols; i++) s.put('ABCD'[i] + s.r, '/-' + ch); s.r++; },
  };
  return s;
}

function disks(/** @type {Portfolio} */ p) {
  const n = p.copy;
  const a = sheet(); a.txt(p.profile.name); a.txt(p.profile.roleShort); a.txt(p.profile.locationShort); a.rule('=');
  a.put('A5', '"DATO'); a.put('C5', '"CUANTOS'); a.put('D5', '"GRAFICA'); a.r = 6;
  for (const [l, v] of /** @type {[string, number][]} */ ([['CASOS', p.cases.length], ['PROYECTOS', p.projects.length], ['EMPRESAS', p.experience.length], ['ROLES', p.experience.reduce((q, j) => q + j.roles.length, 0)], ['STACK', p.stackGroups.reduce((q, g) => q + g.items.length, 0)]])) { a.put('A' + a.r, '"' + l); a.put('C' + a.r, v); a.put('D' + a.r, `+C${a.r}/3`, '*'); a.r++; }
  a.rule(); a.put(`A${a.r}`, '"TOTAL'); a.put(`C${a.r}`, `@SUM(C6...C${a.r - 2})`); a.r += 2;
  const y = (p.stats.find(s => /^\d{4}$/.test(s.value)) || { value: '2019' }).value;
  a.put(`A${a.r}`, '"ANO HOY'); a.put(`C${a.r}`, new Date().getFullYear()); a.put(`A${a.r + 1}`, '"DESDE'); a.put(`C${a.r + 1}`, y); a.put(`A${a.r + 2}`, '"ANOS ESCR'); a.put(`B${a.r + 2}`, '"IBIENDO'); a.put(`C${a.r + 2}`, `+C${a.r}-C${a.r + 1}`); a.r += 4;
  for (const s of p.stats) a.txt(`${s.value} ${s.label}`);

  const b = sheet(12); b.txt(n.casesTitle); b.put('A2', '"CASO'); b.put('B2', '"TECNOLOGIAS'); b.put('C2', '"PANTALLAS'); b.r = 3; b.rule();
  for (const c of p.cases) { b.put('A' + b.r, '"' + up(c.name)); b.put('B' + b.r, c.stack.length); b.put('C' + b.r, c.media.images.length); b.r++; }
  b.rule(); b.put('A' + b.r, '"SUMA'); b.put('B' + b.r, `@SUM(B4...B${b.r - 2})`); b.put('C' + b.r, `@SUM(C4...C${b.r - 2})`); b.r += 2;
  for (const c of p.cases) { b.txt(`${c.name}: ${c.meta}`); b.txt(c.description); b.txt('+ ' + c.stack.join(', ')); b.r++; }

  const d = sheet(12); d.txt(n.experienceTitle); d.put('A2', '"EMPRESA'); d.put('B2', '"ROLES'); d.put('C2', '"% DEL TOTAL'); d.r = 3; d.rule();
  const e0 = d.r, e1 = e0 + p.experience.length - 1, eT = e1 + 2;
  for (const j of p.experience) { d.put('A' + d.r, '"' + up(j.org)); d.put('B' + d.r, j.roles.length); d.put('C' + d.r, `100*B${d.r}/B${eT}`, 'I'); d.r++; }
  d.rule(); d.put('A' + eT, '"TOTAL'); d.put('B' + eT, `@SUM(B${e0}...B${e1})`); d.r += 2;
  for (const j of p.experience) { d.txt(`${j.org} (${j.period})`); for (const r of j.roles) d.txt(`${r.title} ${r.desc}`); d.r++; }

  const s = sheet(12); s.txt('Stack'); s.put('A2', '"GRUPO'); s.put('B2', '"CUANTAS'); s.put('C2', '"BARRA'); s.r = 3; s.rule();
  for (const g of p.stackGroups) { s.put('A' + s.r, '"' + up(g.label).slice(0, 11)); s.put('B' + s.r, g.items.length); s.put('C' + s.r, `+B${s.r}`, '*'); s.r++; }
  s.rule(); s.put('A' + s.r, '"TOTAL'); s.put('B' + s.r, `@SUM(B4...B${s.r - 2})`); s.r++; s.put('A' + s.r, '"PROMEDIO'); s.put('B' + s.r, `@AVERAGE(B4...B${s.r - 3})`, '$'); s.r += 2;
  for (const g of p.stackGroups) { s.txt(`${g.label}: ${g.items.join(', ')}`); }

  const o = sheet(); o.txt(p.waysOfWorking[1].title); o.txt('Numeros de ejemplo: cambialos'); o.rule('=');
  /** @type {[string,string,string,string][]} */
  const rows = [['', '', '"REESCRIB.', '"X PARTES'], ['"SEMANAS', '', '26', '34'], ['"PERSONAS', '', '5', '2'], ['"COSTO/SEM', '"ANA C/U', '100', '100'], ['"RIESGO %', '', '40', '10']];
  for (const r of rows) { r.forEach((v, i) => v && o.put('ABCD'[i] + o.r, v)); o.r++; }
  o.rule(); o.put('A10', '"COSTO'); o.put('C10', '+C5*C6*C7'); o.put('D10', '+D5*D6*D7'); o.put('A11', '"CON RIESG'); o.put('B11', '"O'); o.put('C11', '+C8/100+1*C10', 'I'); o.put('D11', '+D8/100+1*D10', 'I'); o.put('A12', '"DIFERENCI'); o.put('B12', '"A'); o.put('C12', '+C11-D11', 'I'); o.r = 14;
  for (const w of [...p.waysOfWorking, ...p.leadership]) o.txt(`${w.title} ${w.desc}`);

  const pr = sheet(18); pr.txt(n.projectsHeading); pr.rule('='); for (const x of p.projects) { pr.put('A' + pr.r, '"' + up(x.short)); pr.put('B' + pr.r, '"' + up(x.title).slice(0, 17)); pr.r++; } pr.rule(); pr.put('A' + pr.r, '"CUANTOS SON'); pr.put('B' + pr.r, String(p.projects.length)); pr.r += 2; pr.txt('Imprime esta hoja con /PP: en el papel salen los enlaces.');
  const h = sheet(12); h.txt(n.hobbiesTitle); h.rule('='); for (const x of p.hobbies) { h.txt(`${x.title}: ${x.desc}`); h.r++; } h.rule(); h.txt(n.contactHeading); h.txt(n.contactBody); h.txt('LinkedIn y GitHub salen en el papel: /PP');

  const pic = '<h3>';
  return {
    PORTADA: { l: 'Portada', s: a, h: `${pic}${esc(p.profile.name)}</h3><p>${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p><ul>${p.facts.map(f => `<li><b>${esc(f.k)}:</b> ${esc(f.v)}</li>`).join('')}${p.numbers.map(x => `<li><b>${esc(x.value)}</b> ${esc(x.label)}</li>`).join('')}</ul>` },
    CASOS: { l: 'Casos', s: b, h: p.cases.map(c => `${pic}${esc(c.name)}</h3><p><b>${esc(c.meta)}.</b> ${esc(c.description)}</p>${shotImg(c.media)}<p>${esc(c.stack.join(', '))}${c.link ? ' · ' + ext(c.link.href, c.link.label) : ''}</p>`).join('') },
    TRAYECTO: { l: 'Trayectoria', s: d, h: p.experience.map(j => `${pic}${esc(j.org)} (${esc(j.period)})</h3>${ul(j.roles)}`).join('') },
    STACK: { l: 'Stack', s, h: `${pic}Stack</h3>${p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('')}` },
    DECIDIR: { l: 'Dos opciones', s: o, h: `${pic}${esc(n.waysTitle)}</h3>${ul(p.waysOfWorking)}${pic}${esc(n.leadershipTitle)}</h3>${ul(p.leadership)}` },
    PROYECTO: { l: 'Proyectos', s: pr, h: `${pic}${esc(n.projectsHeading)}</h3><p>${esc(n.projectsIntro)}</p><ul>${p.projects.map(x => `<li><a href="${projectUrl(x)}">${esc(x.short)}</a>: ${esc(x.title)}. ${esc(x.note)}</li>`).join('')}</ul>` },
    CONTACTO: { l: 'Contacto', s: h, h: `${pic}${esc(n.hobbiesTitle)}</h3>${ul(p.hobbies)}${pic}${esc(n.contactHeading)}</h3><p>${esc(n.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')} · ${ext(p.links.github, 'GitHub')}</p><p>${esc(p.profile.location)}</p>` },
  };
}

const CSS = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
body{--fsr:14px;--fsb:14px;margin:0;background:#4a3524 linear-gradient(#3b4a3c 0 300px,#7a5636 300px 306px,#6b4a2d 306px);min-height:100vh;color:#eee;font:14px/1.45 "Helvetica Neue",Helvetica,Arial,sans-serif;overflow-x:hidden}
*{box-sizing:border-box}h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
main{max-width:1230px;margin:auto;padding:18px 14px 30px;display:grid;grid-template-columns:minmax(0,650px) minmax(0,1fr);gap:22px;align-items:start}
.mon{background:linear-gradient(#e6dec7,#cbc0a2);border-radius:16px 16px 8px 8px;padding:20px 20px 12px;box-shadow:0 12px 24px #0007,inset 0 2px #fff9}
.gl{background:radial-gradient(ellipse at 50% 45%,#0b2412,#020a04 80%);border-radius:22px/26px;padding:4.5% 5%;box-shadow:inset 0 0 0 9px #2a2822,inset 0 0 40px #000;position:relative;overflow:hidden}
.gl::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 2px,#0003 2px 4px);pointer-events:none}
#scr{margin:0;font:700 clamp(10px,min(2.42vw,18.500px),18.500px)/1.17 "Courier New",Courier,monospace;color:#4dff7c;text-shadow:0 0 6px #2fdc5f99;white-space:pre;cursor:default;width:40ch;margin:auto;touch-action:manipulation}
#scr i{font-style:normal;background:#4dff7c;color:#02140a;text-shadow:none}
.mb{display:flex;justify-content:space-between;align-items:center;padding:9px 6px 0;color:#5b5340;font-size:12px}.mb b{font:italic 700 15px Georgia,serif}
.led{width:9px;height:9px;border-radius:50%;background:#5a1c14;display:inline-block;margin-right:5px;vertical-align:0}.led.on{background:#ff3b22;box-shadow:0 0 8px #ff3b22}
.kb{background:linear-gradient(#ddd4ba,#bfb491);margin-top:9px;border-radius:7px 7px 14px 14px;padding:11px 12px 14px;box-shadow:0 14px 22px #0008,inset 0 2px #fff9}
.kr{display:flex;gap:3px;margin:3px 0;justify-content:center}.kr button{flex:1 1 0;max-width:46px;min-width:0;height:36px;padding:0;border:0;border-radius:4px;background:linear-gradient(#5b4a3c,#3b2e25);color:#f3ead6;font:600 12px/1.05 Helvetica,Arial,sans-serif;box-shadow:0 3px #1d1510,inset 0 1px #8b7663;cursor:pointer}.kr button small{display:block;font-size:9px;opacity:.85}
.kr button.w{flex-grow:1.8;max-width:84px;font-size:10px}.kr button.sp{flex:0 1 330px;max-width:none;height:32px}.kr button:active,.kr button.on{transform:translateY(2px);box-shadow:0 1px #1d1510;background:#7d6650}
.side{display:grid;gap:16px;min-width:0}.dr{background:linear-gradient(#e0d8bf,#c6bb9c);border-radius:8px;padding:12px;color:#40392a;box-shadow:0 10px 18px #0006}.dr h2,.pp h2{margin:0 0 8px;font-size:13px}
.slot{height:16px;background:#1c1a16;border-radius:3px;margin-bottom:10px;display:flex;align-items:center;justify-content:flex-end;padding:0 8px;color:#cfc5a7;font-size:11px;gap:4px}
.fl{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}.fl button{aspect-ratio:1;border:0;border-radius:3px;background:#17171a;color:#111;padding:7px;cursor:pointer;position:relative;box-shadow:0 3px 6px #0006;font:700 11px/1.15 "Comic Sans MS","Segoe Print",cursive}.fl button span{display:block;background:#f4efd8;border-top:5px solid #c33;padding:4px 2px;min-height:34px;border-radius:2px}.fl button::after{content:"";position:absolute;left:50%;top:66%;width:17px;height:17px;border-radius:50%;border:4px solid #55555c;background:#d9d0b4;transform:translate(-50%,-50%)}.fl button[aria-pressed=true]{transform:translateY(-5px);box-shadow:0 8px 10px #0008,0 0 0 2px #ffcf4d}
.pp{background:repeating-linear-gradient(#f7f7ee 0 22px,#dcefdc 22px 44px);color:#23252b;font:13px/22px "Courier New",monospace;border-left:16px dotted #c9c9bd;border-right:16px dotted #c9c9bd;max-height:620px;overflow:auto;padding:22px 14px;overflow-wrap:break-word}.pp h3{font-size:15px;margin:22px 0 0}.pp p{margin:0}.pp ul{margin:0;padding-left:18px}.pp a{color:#12307d}.pp img{max-width:100%;height:auto;filter:grayscale(1) contrast(1.15);display:block;margin:4px 0}.pp .phones{display:flex;gap:6px}.pp .phones img{width:30%}
.pp pre{margin:0;font:inherit;overflow:hidden}
.ref{background:#f3edd8;color:#2b2617;padding:12px 14px;border-radius:3px;font-size:13px}.ref summary{font-weight:700;cursor:pointer}.ref code{font:700 13px "Courier New",monospace;background:#e2d9b8;padding:0 3px}.ref ul{padding-left:17px;margin:8px 0}.ref a{color:#7a2a10}
.new{animation:pr 1.1s steps(14)}@keyframes pr{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
:focus-visible{outline:2px solid #ffcf4d;outline-offset:2px}
@media (max-width:960px){main{grid-template-columns:minmax(0,1fr);padding:10px 8px 60px}.mon{padding:10px 10px 8px}.kb{padding:8px 6px 10px}.kr{gap:2px}.kr button{height:38px}#scr{font-size:clamp(11px,3.55vw,20px)}.gl{padding:18px 10px}}
@media (prefers-reduced-motion:reduce){.new{animation:none}}
</style>`;

const ROWS = [['1!', '2"', '3#', '4$', '5%', "6&", "7'", '8(', '9)', '0', ':*', '-='], ['ESC', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P@', 'RETURN'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';+', '\u2190', '\u2192'], ['SHIFT', 'Z', 'X', 'C', 'V', 'B', 'N^', 'M', ',<', '.>', '/?', 'RESET']];

const JS = String.raw`
(function(){var $=K.$,D=JSON.parse($('#dat').textContent),S=$('#scr'),W=9,C={},cc=0,rr=1,oc=0,or=1,mode='ready',buf='',cmd='',prompt='',dir='-',ord='C',auto=true,file='',gf='',off=false,A,shift=false,src=null,pick=-1,low=0;
function au(){A=A||new (window.AudioContext||window.webkitAudioContext)();return A}
function beep(f,d){try{var a=au(),o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=f;g.gain.value=.04;o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}}
function drive(){try{var a=au(),n=a.sampleRate*.9|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0),i;for(i=0;i<n;i++)d[i]=(Math.random()*2-1)*((i/2600|0)%2?.02:.09)*(i%430<200?1:.2);var s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start()}catch(e){}$('#led').classList.add('on');setTimeout(function(){$('#led').classList.remove('on')},900)}
function cn(i){return i<26?String.fromCharCode(65+i):String.fromCharCode(64+(i/26|0))+String.fromCharCode(65+i%26)}
function ci(s){return s.length<2?s.charCodeAt(0)-65:(s.charCodeAt(0)-64)*26+s.charCodeAt(1)-65}
function key(c,r){return cn(c)+r}
/* Sin precedencia: VisiCalc calculaba de izquierda a derecha. */
function ev(x){var i=0;x=x.toUpperCase().replace(/\s/g,'');
 function ref(){var m=/^([A-Z]{1,2})(\d{1,3})/.exec(x.slice(i));if(!m)throw 0;i+=m[0].length;return [ci(m[1]),+m[2]]}
 function val(q){var k=C[key(q[0],q[1])];return k&&typeof k.v==='number'?k.v:0}
 function args(){var o=[],a,b,c,r;while(i<x.length&&x[i]!==')'){if(/^[A-Z]{1,2}\d+\.+[A-Z]/.test(x.slice(i))){a=ref();while(x[i]==='.')i++;b=ref();for(c=a[0];c<=b[0];c++)for(r=a[1];r<=b[1];r++){var k=C[key(c,r)];if(k&&typeof k.v==='number')o.push(k.v)}}else o.push(ex());if(x[i]===',')i++}i++;return o}
 function at(){var c=x[i],m,v;if(c==='-'){i++;return -at()}if(c==='+'){i++;return at()}if(c==='('){i++;v=ex();if(x[i]!==')')throw 0;i++;return v}
  if(c==='@'){m=/^@([A-Z]+)(\(?)/.exec(x.slice(i));if(!m)throw 0;i+=m[0].length;var a=m[2]?args():[],s=function(){return a.reduce(function(p,q){return p+q},0)};
   switch(m[1]){case 'SUM':return s();case 'AVERAGE':return s()/a.length;case 'COUNT':return a.length;case 'MIN':return Math.min.apply(0,a);case 'MAX':return Math.max.apply(0,a);case 'ABS':return Math.abs(a[0]);case 'INT':return a[0]<0?Math.ceil(a[0]):Math.floor(a[0]);case 'SQRT':return Math.sqrt(a[0]);case 'EXP':return Math.exp(a[0]);case 'LN':return Math.log(a[0]);case 'SIN':return Math.sin(a[0]);case 'COS':return Math.cos(a[0]);case 'PI':return Math.PI}throw 0}
  m=/^(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/.exec(x.slice(i));if(m){i+=m[0].length;return +m[0]}return val(ref())}
 function ex(){var v=at(),o,b;while(i<x.length&&'+-*/^'.indexOf(x[i])>=0){o=x[i++];b=at();v=o==='+'?v+b:o==='-'?v-b:o==='*'?v*b:o==='/'?v/b:Math.pow(v,b)}return v}
 var v=ex();if(i<x.length||!isFinite(v))throw 0;return v}
function isV(s){return /^[0-9+\-(.@#]/.test(s)}
function calc(){var k=Object.keys(C).filter(function(q){return C[q].k==='V'}).map(function(q){var m=/([A-Z]+)(\d+)/.exec(q);return [ci(m[1]),+m[2],q]}),z=ord==='C'?0:1;k.sort(function(a,b){return a[z]-b[z]||a[1-z]-b[1-z]});k.forEach(function(q){var c=C[q[2]];try{c.v=ev(c.s)}catch(e){c.v='ERROR'}})}
function set(k,s,f){if(!s){delete C[k];return}if(s.slice(0,2)==='/-')C[k]={k:'R',s:s};else if(s[0]==='"')C[k]={k:'L',s:s.slice(1)};else C[k]={k:isV(s)?'V':'L',s:s};C[k].f=f||''}
function pad(s,n){s=String(s);return s.length>=n?s.slice(0,n):s+Array(n-s.length+1).join(' ')}function rp(s,n){s=String(s);return s.length>=n?s:Array(n-s.length+1).join(' ')+s}
function rep(s,n){return Array(n+1).join(s).slice(0,n)}
function show(c,w){if(!c)return pad('',w);if(c.k==='R')return rep(c.s.slice(2)||'-',w);var f=c.f||gf;if(c.k==='L')return f==='R'?rp(c.s.slice(0,w-1),w):pad(c.s,w);var v=c.v,t;if(typeof v!=='number')return rp(v,w);
 if(f==='*')return pad(rep('*',Math.max(0,Math.min(w,Math.round(v)))),w);if(f==='$')t=v.toFixed(2);else if(f==='I')t=String(Math.round(v));else{t=String(+v.toPrecision(11));if(t.length>w-1&&t.indexOf('.')>0&&t.indexOf('.')<w-1)t=v.toFixed(Math.max(0,w-2-t.indexOf('.')))}
 return t.length>w-1?' '+rep('>',w-1):f==='L'?pad(t,w):rp(t,w)}
function h(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function nc(){return Math.max(1,Math.floor(36/W))}
function draw(){if(off)return;var N=nc(),L=[],k=key(cc,rr),c=C[k],r,i,l;
 if(cc<oc)oc=cc;if(cc>=oc+N)oc=cc-N+1;if(rr<or)or=rr;if(rr>or+19)or=rr-19;
 var t=k+(c?(c.f?' /F'+c.f:'')+(c.k==='V'?' (V) ':c.k==='L'?' (L) ':' ')+c.s:'');
 L.push('<i>'+h(pad(t,37))+ord+dir+' </i>');
 L.push(h(pad(mode==='ready'?'':mode==='cmd'?prompt:mode==='label'?'LABEL':'VALUE',36))+rp(32-Math.min(31,Object.keys(C).length/9|0),3));
 L.push(h(pad(buf,38))+(mode==='ready'?' ':'<i> </i>'));
 l='   ';for(i=0;i<N;i++)l+=pad(rep(' ',W/2|0)+cn(oc+i),W);L.push('<i>'+pad(l,40)+'</i>');
 for(r=or;r<or+20;r++){l='<i>'+rp(r,2)+' </i>';for(i=0;i<N;i++){var x=h(show(C[key(oc+i,r)],W));l+=oc+i===cc&&r===rr?'<i>'+x+'</i>':x}L.push(l)}
 S.innerHTML=L.join('\n');$('#say').textContent='Celda '+t+(c&&c.k==='V'?' vale '+c.v:'')}
function load(n){var d=D[n]||K.mem('hoja-'+n,null);if(!d){prompt='ERROR: FILE NOT FOUND';beep(200,.2);return false}C={};W=d.w;gf=d.g||'';Object.keys(d.c).forEach(function(k){set(k,d.c[k][0],d.c[k][1])});for(var i=0;i<4;i++)calc();cc=oc=0;rr=or=1;file=n;K.$$('[data-dk]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.dk===n)});$('#in').textContent=n;return true}
function ready(){mode='ready';buf='';cmd='';prompt='';src=null;pick=-1}
function commit(){if(buf){var k=key(cc,rr),o=C[k];set(k,buf,o&&o.f);if(auto)calc()}ready()}
function mv(x,y){cc=Math.max(0,Math.min(62,cc+x));rr=Math.max(1,Math.min(254,rr+y))}
function shiftRefs(ax,at,d){var o={};Object.keys(C).forEach(function(k){var m=/([A-Z]+)(\d+)/.exec(k),p=[ci(m[1]),+m[2]],c=C[k];if(d<0&&p[ax]===at)return;if(p[ax]>=at)p[ax]+=d;if(c.k==='V')c.s=c.s.replace(/([A-Z]{1,2})(\d+)/g,function(_,a,b){var q=[ci(a),+b];if(q[ax]>=at)q[ax]+=d;return key(q[0],q[1])});o[key(p[0],p[1])]=c});C=o;calc()}
function printIt(){var p=$('#pp'),t=[],r,i,mx=1;Object.keys(C).forEach(function(k){mx=Math.max(mx,+/\d+/.exec(k)[0])});for(r=1;r<=mx;r++){var l='';for(i=0;i<nc();i++)l+=show(C[key(i,r)],W);t.push(l)}
 p.textContent='';var pre=K.el('pre',0,t.slice(0,D[file]?14:60).join('\n'));p.appendChild(K.el('h2',0,'HOJA: '+(file||'SIN NOMBRE')));p.appendChild(pre);var x=$('#h-'+file);if(x)p.appendChild(x.content.cloneNode(true));p.classList.remove('new');void p.offsetWidth;p.classList.add('new');p.scrollTop=0;
 for(i=0;i<16;i++)(function(i){setTimeout(function(){beep(900+i%3*160,.025)},i*60)})(i);if(innerWidth<960)p.scrollIntoView({behavior:'smooth'})}
var PR={'':'COMMAND: BCDFGIPRSV-',C:'CLEAR: TYPE Y TO CONFIRM',D:'DELETE: R C',F:'FORMAT: D G I L R $ *',G:'GLOBAL: C O R F',GO:'RECALC ORDER: R C',GR:'RECALC: A M',GF:'FORMAT: D G I L R $ *',I:'INSERT: R C',P:'PRINT: P=PRINTER',S:'STORAGE: L S Q',SQ:'QUIT: TYPE Y TO CONFIRM'};
var ASK={GC:'COLUMN WIDTH',SL:'FILE TO LOAD: (-> DISK DIRECTORY)',SS:'FILE FOR SAVING',R:'REPLICATE: TARGET RANGE','-':'LABEL: REPEATING'};
function cm(k){if(ASK[cmd]){if(k==='Enter')return ask();if(k==='Backspace')buf=buf.slice(0,-1);else if(cmd==='SL'&&k==='ArrowRight'){var F=Object.keys(D).concat(K.mem('lista',[]));pick=(pick+1)%F.length;buf=F[pick]}else if(k.length===1)buf+=k==='.'&&cmd==='R'?(/\.$/.test(buf)?'':'...'):k;return}
 var n=cmd+k,c=C[key(cc,rr)];
 if(ASK[n]!=null){cmd=n;prompt=ASK[n];buf='';return}if(PR[n]){cmd=n;prompt=PR[n];return}
 if(cmd===''&&k==='B'){delete C[key(cc,rr)];calc();return ready()}
 if(cmd===''&&k==='V'){ready();mode='cmd';cmd='V';prompt='VISICALC (C) 1979 SOFTWARE ARTS, INC.';return}
 if(cmd==='V')return ready();
 if(n==='CY'){C={};file='';gf='';W=9;cc=oc=0;rr=or=1;return ready()}
 if(n==='DR'||n==='DC'){n==='DR'?shiftRefs(1,rr,-1):shiftRefs(0,cc,-1);return ready()}if(n==='IR'||n==='IC'){n==='IR'?shiftRefs(1,rr,1):shiftRefs(0,cc,1);return ready()}
 if(cmd==='F'&&'DGILR$*'.indexOf(k)>=0){if(c)c.f=k==='D'?'':k;else prompt='';return ready()}if(cmd==='GF'&&'DGILR$*'.indexOf(k)>=0){gf=/[DG]/.test(k)?'':k;return ready()}
 if(n==='GOR'||n==='GOC'){ord=k;return ready()}if(n==='GRA'||n==='GRM'){auto=k==='A';return ready()}
 if(n==='PP'){printIt();return ready()}if(n==='SQY')return quit();
 beep(200,.12);ready()}
function ask(){var v=buf.trim(),q=cmd,m,n;
 if(q==='GC'){n=parseInt(v,10);if(n>=3&&n<=36){W=n;oc=cc}else beep(200,.15)}
 else if(q==='SL'){drive();if(!load(v)){buf='';return}}
 else if(q==='SS'){v=v.replace(/[^A-Z0-9]/g,'').slice(0,12);if(v&&!D[v]){var o={w:W,g:gf,c:{}};Object.keys(C).forEach(function(k){var c=C[k];o.c[k]=[c.k==='L'?'"'+c.s:c.s,c.f]});K.mem('hoja-'+v,null,o);var l=K.mem('lista',[]);if(l.indexOf(v)<0)l.push(v);K.mem('lista',null,l);file=v;$('#in').textContent=v;drive()}else{prompt='ERROR: WRITE PROTECTED';buf='';beep(200,.2);return}}
 else if(q==='-'){C[key(cc,rr)]={k:'R',s:'/-'+(v||'-'),f:''}}
 else if(q==='R'){var s=C[key(cc,rr)];m=/^([A-Z]{1,2})(\d+)(?:\.+([A-Z]{1,2})(\d+))?$/.exec(v);if(s&&m){for(var c=ci(m[1]);c<=ci(m[3]||m[1]);c++)for(var r=+m[2];r<=+(m[4]||m[2]);r++){if(c>62||r>254)continue;C[key(c,r)]={k:s.k,f:s.f,s:s.k!=='V'?s.s:s.s.replace(/([A-Z]{1,2})(\d+)/g,function(_,a,b){return key(Math.max(0,ci(a)+c-cc),Math.max(1,+b+r-rr))})}}calc()}else beep(200,.15)}
 ready()}
function quit(){off=true;ready();S.textContent='\n\n]CATALOG\n\nDISK VOLUME 254\n\n'+Object.keys(D).map(function(n,i){return ' B 0'+(12+i*3)+' '+n}).join('\n')+'\n\n]\n\n LA HOJA QUE NO GUARDASTE YA NO EXISTE.\n EN 1979 TAMPOCO HABIA PAPELERA.\n\n OPRIME RETURN PARA ARRANCAR DE NUEVO';$('#say').textContent='Saliste a BASIC. Oprime Return.'}
function press(k){if(off){if(k!=='Enter'){beep(200,.08);S.textContent+='\n?SYNTAX ERROR';return}off=false;load('PORTADA');drive();return draw()}
 if(k==='RESET')return quit();
 if(k==='Escape'){if(buf)buf=buf.slice(0,-1);if(!buf)ready();return draw()}
 if(mode==='cmd'){cm(k.length===1?k.toUpperCase():k);return draw()}
 var a={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
 if(a){if(mode!=='ready')commit();if(k==='ArrowLeft'||k==='ArrowRight'){if(dir==='!')a=[0,a[0]]}else dir='!';if((!cc&&a[0]<0)||(rr===1&&a[1]<0))beep(200,.08);mv(a[0],a[1]);return draw()}
 if(k==='Enter'){commit();return draw()}if(k==='Backspace'){buf=buf.slice(0,-1);if(!buf)ready();return draw()}
 if(k.length!==1)return;k=k.toUpperCase();
 if(mode==='ready'){if(k===' '){dir=dir==='-'?'!':'-';return draw()}if(k==='/'){mode='cmd';cmd='';prompt=PR[''];return draw()}if(k==='>'){mode='value';buf='>';return draw()}if(k==='!'){calc();beep(1000,.03);S.style.opacity=.4;setTimeout(function(){S.style.opacity=1},90);return draw()}mode=isV(k)?'value':'label'}
 buf+=mode==='value'&&k==='.'&&/[A-Z]\d+$/.test(buf)?'...':k;draw()}
var _c=commit;commit=function(){var m=/^>([A-Z]{1,2})(\d+)$/.exec(buf);if(buf[0]==='>'){if(m&&ci(m[1])<63&&+m[2]<255&&+m[2]>0){cc=oc=ci(m[1]);rr=or=+m[2]}else beep(200,.2);return ready()}_c()};
document.addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey)return;var t=e.target;if(/^(BUTTON|A|SUMMARY)$/.test(t.tagName)&&(e.key==='Enter'||e.key===' '))return;if(e.key==='Tab')return;if(e.key.length===1||/^(Arrow|Enter|Backspace|Escape)/.test(e.key)){e.preventDefault();press(e.key)}});
K.on('k',function(b,v,e){if(v==='SHIFT'){shift=!shift;b.classList.toggle('on',shift);return}var m={ESC:'Escape',RETURN:'Enter','\u2190':'ArrowLeft','\u2192':'ArrowRight',SPACE:' ',RESET:'RESET'};beep(1400,.008);press(m[v]||(shift&&v[1]?v[1]:v[0]));if(shift){shift=false;$('[data-k=SHIFT]').classList.remove('on')}if(e.detail)b.blur()});
K.on('dk',function(b,v,e){off=false;ready();drive();load(v);draw();if(e.detail)b.blur()});
K.on('pr',function(){printIt()});
S.addEventListener('click',function(e){if(off)return press('Enter');var b=S.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*40,y=(e.clientY-b.top)/b.height*24|0;if(y<4||x<3)return;if(mode!=='ready')commit();cc=Math.min(62,oc+Math.min(nc()-1,(x-3)/W|0));rr=or+y-4;draw()});
load('PORTADA');draw();
})();`;

function render(/** @type {Portfolio} */ p) {
  const d = disks(p);
  const data = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, { w: v.s.w, c: v.s.c }]));
  return `${CSS}
<main><h1>VisiCalc: el portafolio de ${esc(p.profile.name)} en una hoja de cálculo</h1>
<div><div class="mon"><div class="gl"><pre id="scr" aria-hidden="true"></pre></div><div class="mb"><b>Monitor fósforo verde</b><span>40 columnas × 24 líneas</span></div></div>
<div class="kb" role="group" aria-label="Teclado del computador">${ROWS.map(r => `<div class="kr">${r.map(k => { const w = k.length > 2; return `<button type="button" data-k="${esc(k)}"${w ? ' class="w"' : ''} aria-label="Tecla ${esc(k === '\u2190' ? 'izquierda' : k === '\u2192' ? 'derecha' : k)}">${w || !k[1] ? esc(k) : `<small>${esc(k[1])}</small>${esc(k[0])}`}</button>`; }).join('')}</div>`).join('')}<div class="kr"><button type="button" class="sp" data-k="SPACE" aria-label="Barra espaciadora"></button></div></div><p id="say" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p></div>
<div class="side"><section class="dr" aria-label="Disquetes"><h2>Disquetes: mete uno en la unidad</h2><div class="slot"><span class="led" id="led"></span>EN USO: <b id="in">PORTADA</b></div><div class="fl">${Object.entries(d).map(([k, v]) => `<button type="button" data-dk="${k}" aria-pressed="false"><span>${esc(v.l)}</span></button>`).join('')}</div></section>
<details class="ref" open><summary>Tarjeta de referencia</summary><ul><li>Escribe un número, un rótulo o una fórmula: <code>+C6*2</code>, <code>@SUM(C6...C10)</code>, y RETURN. También hay AVERAGE, COUNT, MIN, MAX, INT, SQRT y PI.</li><li>Solo había dos flechas: la <b>barra espaciadora</b> cambia entre horizontal <code>-</code> y vertical <code>!</code> (tu teclado sí tiene las cuatro).</li><li><code>/</code> abre los comandos: <code>/B</code> borra, <code>/F*</code> hace una gráfica, <code>/IR</code> inserta fila, <code>/R</code> replica, <code>/GC</code> cambia el ancho, <code>/SL</code> carga, <code>/SS</code> guarda, <code>/PP</code> imprime.</li><li><code>&gt;A20</code> salta a una celda y <code>!</code> recalcula. Prueba <code>1+2*3</code>: da 9, porque calculaba en fila, sin precedencia.</li></ul></details></div>
<section class="pp" id="pp" aria-label="Papel de la impresora" tabindex="0" style="grid-column:1/-1"><h2>IMPRESORA LISTA</h2><p>En el papel salen las pantallas de los casos y los enlaces.</p><p><button type="button" data-pr="1" style="font:700 13px 'Courier New',monospace;padding:7px 12px;cursor:pointer">/PP Imprimir la hoja actual</button></p></section>
<footer class="ref" style="grid-column:1/-1">Recreación de VisiCalc para Apple II, publicado el 17 de octubre de 1979. Los comandos /M, /T y /W no están. Recreación sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></footer></main>
${Object.entries(d).map(([k, v]) => `<template id="h-${k}">${v.h}</template>`).join('')}
<script type="application/json" id="dat">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>${kit('visicalc-1979')}<script>${JS}</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'visicalc-1979', title: 'VisiCalc 1979 — Iván Santander', render };
