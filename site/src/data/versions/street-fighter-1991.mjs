// @ts-check
/**
 * «Street Fighter II» (Capcom, 1991), como homenaje: peleas uno contra uno a 384 x 224 puntos.
 * Se llama BARRIO TECH II. Los rivales son problemas de cualquier equipo y cada uno tiene una
 * trampa que solo cede ante una forma de trabajar: los cuatro golpes especiales. La gira sigue la
 * trayectoria, empresa por empresa, y las carteleras de cada calle son los proyectos.
 * Los luchadores son esqueletos dibujados por código; personajes, golpes y música son propios.
 */
import { canvasList, esc } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const LETRA = "A4ciiuiii00B4siisiis00C4eggggge00D4siiiiis00E4uggsggu00F4uggsggg00G4eggmiie00H4iiiuiii00I3s88888s00J462222ic00K4iikokii00L4ggggggu00M5hrllhhh00N4iqqmmii00O4ciiiiic00P4siisggg00Q4ciiiime20R4siiskii00S4eggc22s00T5v44444400U4iiiiiic00V5hhhhaa400W5hhhllrh00X5hha4ahh00Y5hha444400Z4u22cggu00a400e2eie00b4ggsiiis00c300cgggc00d422eiiie00e400ciuge00f3cgsgggg00g400eiiie2ch4ggsiiii00i1g0ggggg00j280888888gk4ggikoki00l2gggggg800m500ullll00n400siiii00o400ciiic00p400siiisggq400eiiie22r300koggg00s400egc2s00t388s888400u400iiiie00v300kkkk800w500hllla00x300kk8kk00y400iiiie2cz400u2cgu0004ciiiiic00128o888880024s22cggu0034s22c22s0044iiiu2220054ugs222s0064cggsiic0074u2448880084ciiciic0094ciie22c00.1000000g00,20000088g0:100g00g000;20080088g0!1ggggg0g00?4s22c80800(28ggggg800)2g88888g00-3000s00000+3088s88000/344888gg00%5pp248jj00«5009i90000»500i9i0000\"3kk0000000'1gg0000000=300s0s0000_4000000u00\u003c348ggg8400>3g84448g00*50level000#5aavavaa00$54fke5u400&5ciiclid00@5ehnlnge00·1000g00000¿4404cgge00¡1g0ggggg00[2ogggggo00]2o88888o00ı100ggggg00|1ggggggggg°38k8000000~500dm00000►4gosusog00▼500ve40000♥5avvve4000✓5112icc400×50ha4ah000→5042v24000≈50dm0dm000♪4eaaaqq200";

const STYLE = `<style>
*{box-sizing:border-box;margin:0;padding:0}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}[hidden]{display:none!important}
html,body{height:100%;overflow:hidden}
body{--fsr:8px;--fsb:3px;background:var(--fondo);color:var(--tinta);font:13px/1.35 var(--letra)}
main{height:100vh;height:100dvh;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#caja{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden}
#pan{position:relative;overflow:hidden;background:#000}
#pan canvas{display:block;width:100%;height:100%;image-rendering:pixelated;touch-action:none}
.pie{flex:none;display:flex;align-items:center;gap:4px 16px;min-height:44px;padding:0 56px 0 14px;flex-wrap:wrap}
.pie a,.pie button{display:inline-flex;align-items:center;min-height:44px;color:inherit;background:none;border:0;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.pie small{margin-left:auto;opacity:.75;font-size:11px}
.tac{display:none;flex:none;touch-action:none}
.tac button{touch-action:none;min-width:44px;min-height:44px;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
:focus-visible{outline:2px solid currentColor;outline-offset:2px}
@media (pointer:coarse),(max-width:700px){.tac{display:flex}.pie small{display:none}.pie{gap:0 14px;padding-left:10px;font-size:12px}}
@media (max-width:700px){#caja{flex:0 0 auto}.pie{gap:0 10px;font-size:11px}.cz.ov{position:fixed!important;inset:0!important;z-index:900}}
@media (pointer:coarse) and (orientation:landscape) and (max-height:520px){#caja{flex:1}.tac{position:fixed!important;min-height:0!important;left:0;right:0;bottom:44px;z-index:5;pointer-events:none;opacity:.8;background:none!important}.tac>*{pointer-events:auto}}
body{--fondo:#0a0a14;--tinta:#e8e2c8;--letra:"Arial Narrow",Arial,Helvetica,sans-serif}
#caja{background:radial-gradient(#1d1c3a,#07070e 75%)}
.pie{background:#12112a;border-top:3px solid #c8281c}
.tac{min-height:232px;flex:1;background:linear-gradient(#1b1a38,#0e0d20);padding:10px;gap:8px;justify-content:space-between;align-items:center}
#palo{position:relative;width:138px;height:138px;border-radius:50%;flex:none;background:radial-gradient(#000 30%,#26254a);border:3px solid #3a3970;touch-action:none}
#palo i{position:absolute;left:39px;top:39px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a78,#c8281c 55%,#6a0f08)}
.bt{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;flex:1;max-width:250px}
.bt button{min-height:54px;border-radius:50%;border:0;font-weight:700;font-size:12px;color:#10101c;aspect-ratio:1;padding:0}
.bt .p{background:radial-gradient(circle at 35% 30%,#fff,#5fa0ff 60%)}.bt .pp{background:radial-gradient(circle at 35% 30%,#fff,#ff5b4a 60%)}.bt .k{background:radial-gradient(circle at 35% 30%,#fff,#5fd070 60%)}.bt .kk{background:radial-gradient(circle at 35% 30%,#fff,#ffc83a 60%)}
.bt .e{border-radius:8px;aspect-ratio:auto;min-height:48px;background:#2c2b58;color:#fff2b0;border:2px solid #57569a;font-size:10px;line-height:1.1}
.bt .pz{grid-column:span 4;min-height:44px;aspect-ratio:auto;border-radius:8px;background:#201f40;color:#cfcbe8}
.bt button.on{filter:brightness(.6)}
#fin{position:absolute;left:0;right:0;bottom:5%;display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;padding:0 8px}
#fin a,#fin button{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;background:#c8281c;border:2px solid #ffd23a;color:#fff;font:700 14px var(--letra);text-decoration:none;cursor:pointer}
@media (pointer:coarse) and (orientation:landscape) and (max-height:520px){.bt{max-width:196px;gap:4px}.bt button{min-height:46px}.bt .e{font-size:8.5px;letter-spacing:-.2px}}
</style>`;

const SCRIPT = String.raw`
var CLAVE='street-fighter-1991-',PROP=4/3;
var TECLAS={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',KeyA:'p',KeyS:'P',KeyZ:'k',KeyX:'K',KeyQ:'e0',KeyW:'e1',KeyE:'e2',KeyR:'e3',Digit1:'e0',Digit2:'e1',Digit3:'e2',Digit4:'e3',Enter:'ok',Space:'ok',Escape:'esc',KeyP:'esc'};
var MANDO=['k','K','p','P','e0','e1','e2','e3','esc','ok',null,null,'u','d','l','r'];
/* ---- Base: letra de puntos propia, sonido, mandos y reloj ---- */
var D=document,W=window,$=function(s){return D.querySelector(s)},CALMA=matchMedia('(prefers-reduced-motion:reduce)').matches;
function leer(k,d){try{var v=JSON.parse(localStorage.getItem(CLAVE+k));return v==null?d:v}catch(e){return d}}
function guardar(k,v){try{localStorage.setItem(CLAVE+k,JSON.stringify(v))}catch(e){}}
var LT={' ':[2,[0,0,0,0,0,0,0,0,0]]},AC5={'á':'a','é':'e','í':'ı','ó':'o','ú':'u','Á':'A','É':'E','Í':'I','Ó':'O','Ú':'U'},LC={};
(function(){for(var i=0;i<LETRA.length;i+=11){var r=[];for(var j=2;j<11;j++)r.push(parseInt(LETRA[i+j],32));LT[LETRA[i]]=[+LETRA[i+1],r]}})();
function glifo(c){var a=0,b=c;if(AC5[c]){b=AC5[c];a=1}else if(c==='ñ'||c==='Ñ'){b=c==='ñ'?'n':'N';a=2}else if(c==='ü'){b='u';a=3}else if(c==='—'||c==='–')b='-';else if(c==='…')return null;else if(c==='’'||c==='‘')b="'";else if(c==='“'||c==='”')b='"';var g=LT[b]||LT['?'];return{w:g[0],r:g[1],a:a,m:c!==c.toLowerCase()}}
function ancho(s,e){s=String(s).replace(/…/g,'...');var w=0;for(var i=0;i<s.length;i++)w+=glifo(s[i]).w+1;return(w-1)*(e||1)}
/* Escribe s en x,y. al: 0 izquierda, 1 centro, 2 derecha. */
function txt(c,s,x,y,col,e,al,somb){s=String(s).replace(/…/g,'...');e=e||1;if(!s)return;var k=s+'|'+col+'|'+e+'|'+(somb||''),m=LC[k];
if(!m){m=D.createElement('canvas');m.width=ancho(s,e)+2*e;m.height=14*e;var q=m.getContext('2d'),pone=function(cl,ox){q.fillStyle=cl;var px=0;for(var i=0;i<s.length;i++){var g=glifo(s[i]);for(var j=0;j<9;j++)for(var b=0;b<5;b++)if(g.r[j]>>(4-b)&1)q.fillRect((px+b+ox)*e,(j+3+ox)*e,e,e);
var t=g.m?0:2,h=g.w>3?1:0;if(g.w===1)h=0;if(g.a===1){q.fillRect((px+h+1+ox)*e,(t+ox)*e,e,e);q.fillRect((px+h+ox)*e,(t+1+ox)*e,e,e)}if(g.a===2){[[1,0],[3,0],[0,1],[2,1]].forEach(function(p){q.fillRect((px+p[0]+ox)*e,(t+p[1]+ox-(g.m?0:0))*e,e,e)})}if(g.a===3){q.fillRect((px+ox)*e,(t+1+ox)*e,e,e);q.fillRect((px+3+ox)*e,(t+1+ox)*e,e,e)}px+=g.w+1}};
if(somb)pone(somb,1);pone(col,0);var n=Object.keys(LC);if(n.length>700)LC={};LC[k]=m}
c.drawImage(m,Math.round(al===1?x-ancho(s,e)/2:al===2?x-ancho(s,e):x),Math.round(y-3*e))}
function parte(s,w,e){var o=[],l='';String(s).split('\n').forEach(function(p){l='';p.split(' ').forEach(function(q){var n=l?l+' '+q:q;if(ancho(n,e)>w&&l){o.push(l);l=q}else l=n});o.push(l)});return o}
/* Sonido */
var AC=null,SAL,RUI,mudo=leer('mudo',0),MUS=null;
function despierta(){if(!AC){var A=W.AudioContext||W.webkitAudioContext;if(!A)return;AC=new A();SAL=AC.createGain();SAL.gain.value=mudo?0:1;var k=AC.createDynamicsCompressor();SAL.connect(k);k.connect(AC.destination);RUI=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var d=RUI.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state==='suspended'&&!D.hidden)AC.resume()}
function env(g,t,d,v){g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d)}
function tono(f,d,v,o,a,en,dest){if(!AC||mudo)return;var t=(en||AC.currentTime),s=AC.createOscillator(),g=AC.createGain();s.type=o||'square';s.frequency.setValueAtTime(f,t);if(a)s.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+d);env(g,t,d,v||.1);s.connect(g);g.connect(dest||SAL);s.start(t);s.stop(t+d+.02)}
function ruido(d,v,f,a,en,tipo){if(!AC||mudo)return;var t=en||AC.currentTime,s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter();s.buffer=RUI;s.loop=true;b.type=tipo||'lowpass';b.frequency.setValueAtTime(f||2000,t);if(a)b.frequency.exponentialRampToValueAtTime(Math.max(30,a),t+d);env(g,t,d,v||.2);s.connect(b);b.connect(g);g.connect(SAL);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
var NT={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function nota(n){var m=/^([a-g])([#b]?)(\d)$/.exec(n);return m?440*Math.pow(2,(NT[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(m[3]-4)-9)/12):0}
/* musica({b:pulsos por minuto, p:[{o:onda,v:volumen,d:duración,n:'e2 . g2'}], r:'k.h.s.h.'}): cada ficha es una semicorchea. */
function musica(m){if(MUS&&MUS.m===m)return;MUS=m?{m:m,i:0,t:0,n:m.p.map(function(p){return p.n.trim().split(/\s+/)})}:null}
setInterval(function(){if(!MUS||!AC||mudo||AC.state!=='running'||quieto())return;var m=MUS.m,q=15/m.b;if(MUS.t<AC.currentTime)MUS.t=AC.currentTime+.05;while(MUS.t<AC.currentTime+.22){for(var j=0;j<m.p.length;j++){var a=MUS.n[j],f=nota(a[MUS.i%a.length]),p=m.p[j];if(f)tono(f,p.d||q*1.6,p.v,p.o,0,MUS.t,p.x&&p.x());}
if(m.r){var c=m.r[MUS.i%m.r.length],v=m.rv||1;if(c==='k')tono(130,.14,.32*v,'sine',38,MUS.t);if(c==='s')ruido(.12,.16*v,5200,900,MUS.t);if(c==='h')ruido(.03,.05*v,9000,0,MUS.t,'highpass')}MUS.i++;MUS.t+=q}},70);
/* Mandos: teclado, dedo y control terminan en las mismas acciones. A[x] sostenida, N[x] recién pulsada. */
var FU={k:{},t:{},g:{}},A={},N={};
function pone(f,x,v){var o=!!(FU.k[x]||FU.t[x]||FU.g[x]);FU[f][x]=v;var n=!!(FU.k[x]||FU.t[x]||FU.g[x]);A[x]=n;if(n&&!o)N[x]=1}
function quieto(){return D.hidden||!!$('.cz')}
W.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey&&!TECLAS.Ctrl||e.altKey)return;var x=TECLAS[e.code]||e.key==='Control'&&TECLAS.Ctrl;if(!x)return;if(e.target.closest&&e.target.closest('a,button')&&/Enter|Space/.test(e.code))return;e.preventDefault();despierta();if(!e.repeat||/^(s?[lr]|u|d)$/.test(x)&&!FU.k[x])pone('k',x,true)});
W.addEventListener('keyup',function(e){var x=TECLAS[e.code]||e.key==='Control'&&TECLAS.Ctrl;if(x)pone('k',x,false)});
function suelta(){for(var f in FU)for(var x in FU[f])pone(f,x,false);N={}}
W.addEventListener('blur',suelta);
D.addEventListener('visibilitychange',function(){suelta();if(AC)D.hidden?AC.suspend():AC.resume()});
['pointerdown','pointerup','touchend'].forEach(function(t){W.addEventListener(t,despierta,true)});
/* Sin el clic fantasma que llega después de un toque: podría caer en lo que se acaba de abrir. */
[].forEach.call(D.querySelectorAll('canvas'),function(c){c.addEventListener('touchend',function(e){if(e.cancelable)e.preventDefault()},{passive:false})});
[].forEach.call(D.querySelectorAll('[data-k]'),function(b){var x=b.dataset.k,s=function(v){return function(e){e.preventDefault();if(v){despierta();try{b.setPointerCapture(e.pointerId)}catch(z){}}b.classList.toggle('on',v);pone('t',x,v)}};b.addEventListener('pointerdown',s(true));b.addEventListener('pointerup',s(false));b.addEventListener('pointercancel',s(false));b.addEventListener('contextmenu',function(e){e.preventDefault()});
b.addEventListener('keydown',function(e){if(/Enter|Space/.test(e.code)){e.preventDefault();pone('t',x,true)}});b.addEventListener('keyup',function(){pone('t',x,false)})});
var EJE={x:0,y:0,rx:0,ry:0};
function mando(){var l=navigator.getGamepads?navigator.getGamepads():[],p=null;for(var i=0;i<l.length;i++)if(l[i]){p=l[i];break}if(!p){EJE.x=EJE.y=EJE.rx=EJE.ry=0;return}var z=function(v){return Math.abs(v||0)<.22?0:v};EJE.x=z(p.axes[0]);EJE.y=z(p.axes[1]);EJE.rx=z(p.axes[2]);EJE.ry=z(p.axes[3]);
var h={};MANDO.forEach(function(x,i){if(x&&p.buttons[i]&&p.buttons[i].pressed)h[x]=1});if(!W.ANALOGO){if(EJE.x<-.5)h.l=1;if(EJE.x>.5)h.r=1;if(EJE.y<-.5)h.u=1;if(EJE.y>.5)h.d=1}
MANDO.concat(['u','d','l','r']).forEach(function(x){if(x&&!!FU.g[x]!==!!h[x])pone('g',x,!!h[x])})}
var bs=$('#son');function pintaSon(){bs.textContent=mudo?'Sonido: no':'Sonido: sí';bs.setAttribute('aria-pressed',mudo?'false':'true')}pintaSon();
bs.addEventListener('click',function(){mudo=mudo?0:1;guardar('mudo',mudo);despierta();if(SAL)SAL.gain.value=mudo?0:1;pintaSon()});
/* La pantalla cabe siempre, sin perder su proporción. */
function encaja(){var c=$('#caja'),p=$('#pan'),r=PROP,k=$('.tac');c.style.height='';if(innerWidth<=700&&k&&k.offsetHeight&&innerHeight>innerWidth)c.style.height=Math.floor(Math.min(innerWidth/r,innerHeight-$('.pie').offsetHeight-(parseInt(getComputedStyle(k).minHeight)||190)))+'px';var w=c.clientWidth,h=c.clientHeight,a=Math.min(w,h*r);p.style.width=Math.floor(a)+'px';p.style.height=Math.floor(a/r)+'px';W.alEncajar&&alEncajar(a,a/r)}
W.addEventListener('resize',encaja);
/* Reloj de paso fijo: 60 pasos por segundo, con pausa de impacto. */
var FRENO=0,TT=0;function arranca(paso,pinta){encaja();var u=0,ac=0;(function f(t){requestAnimationFrame(f);var d=Math.min(100,t-u||0);u=t;if(quieto()){ac=0;suelta();return}mando();ac+=d;var n=0;while(ac>=16.6&&n<5){ac-=16.66;n++;TT++;if(FRENO>0)FRENO--;else{paso();N={}}}pinta()})(0)}
/* ---- Fin de la base ---- */
var cv=$('#c'),X=cv.getContext('2d'),AN=384,AL=224,PISO=202,ANCHO=600;
function lienzo(w,h,f){var c=D.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d',{willReadFrequently:true});f(x,w,h);return c}
function rr(c,x,y,w,h,q){(q||X).fillStyle=c;(q||X).fillRect(x,y,w,h)}
function dado(h){return function(){h=Math.imul(h^h>>>15,h|1);h^=h+Math.imul(h^h>>>7,h|61);return((h^h>>>14)>>>0)/4294967296}}
var RAD=Math.PI/180;
/* ---- Poses: grados desde abajo (90 al frente, 180 arriba, -90 atrás) ----
   [torso, cabeza, brazo lejano x2, brazo cercano x2, pierna de adelante x2, pierna de atrás x2] */
var PO={
q1:[8,2,38,128,-4,112,32,-8,-28,-38],q2:[11,4,44,132,2,118,37,-13,-33,-46],
c1:[6,0,38,128,0,112,42,2,-14,-44],c2:[8,2,40,128,4,112,14,-14,2,-34],c3:[6,0,36,126,-2,110,-10,-32,34,4],c4:[8,2,38,128,0,112,12,-40,18,-6],
ag:[20,-6,48,138,14,126,98,-22,48,-88],sa:[4,0,62,142,24,124,86,-34,52,-74],sf:[22,0,70,130,30,110,96,-50,78,-78],
bl:[-9,-4,78,166,62,160,30,-10,-34,-42],bb:[10,0,84,168,66,162,98,-22,48,-88],
p0:[2,0,8,140,-20,104,34,-6,-30,-40],p1:[17,2,88,91,-22,108,42,-2,-34,-44],
P0:[-8,-4,52,120,-72,44,26,-14,-30,-40],P1:[30,8,6,104,86,91,52,4,-44,-48],
k0:[-6,0,40,128,-10,110,2,-10,84,-24],k1:[-13,2,44,120,-24,86,2,-8,80,84],
K0:[-4,0,46,120,-20,96,6,-14,62,-64],K1:[-34,16,58,112,-46,-14,-4,-8,106,111],
a0:[20,-4,20,130,14,126,98,-22,48,-88],a1:[24,0,86,92,0,118,98,-22,48,-88],
b0:[8,-2,54,130,24,118,92,-46,62,-30],b1:[-2,4,50,120,-30,60,92,-56,83,87],
u0:[34,6,54,128,-46,52,92,-30,40,-84],u1:[-2,-20,28,84,146,176,18,-4,-16,-26],
sp:[34,0,20,120,58,50,80,-50,58,-70],sk:[-6,0,50,120,-24,60,74,-58,72,66],
h1:[-26,-26,22,64,-34,24,34,2,-20,-34],h2:[38,30,26,74,8,70,20,-26,-38,-50],h3:[12,18,60,30,20,30,98,-22,48,-88],
f1:[-62,-20,120,150,-130,-150,104,60,78,30],f2:[-94,0,170,196,-160,-170,84,96,92,80],
i0:[-10,-4,-14,48,-58,42,20,-16,-34,-46],i1:[34,2,84,95,78,90,62,6,-46,-52],
d1:[26,8,8,100,72,96,70,-10,-22,-60],d2:[-4,-22,20,90,152,178,8,-30,70,-40],
m1:[2,0,70,140,-60,-120,8,-52,92,92],m2:[2,0,-60,-120,70,140,8,-52,92,92],
s0:[-14,-14,172,188,166,184,28,-6,-26,-36],s1:[44,10,58,50,50,44,64,0,-38,-50],
v1:[-6,-10,-24,74,168,176,10,2,-10,-6],v2:[-6,-6,-24,74,158,170,10,2,-10,-6],
z1:[14,26,10,20,-14,6,26,-18,-22,-40],z2:[-8,-22,-6,8,10,20,20,-20,-26,-40],
em:[28,0,90,96,84,92,40,-10,-46,-54]};
/* Cada ataque: cuadros [pose, duración], ventana activa y caja de golpe. */
var AT={
p:{c:[['p0',3],['p1',5],['p0',5]],a:3,b:7,x:24,y:-78,w:44,h:16,d:4,s:13,e:2.2,z:'p',v:1},
P:{c:[['P0',7],['P1',7],['p0',10]],a:7,b:12,x:22,y:-80,w:56,h:20,d:10,s:20,e:4.6,z:'P'},
k:{c:[['k0',4],['k1',6],['k0',6]],a:4,b:9,x:22,y:-62,w:52,h:20,d:5,s:14,e:2.6,z:'p',v:1},
K:{c:[['K0',8],['K1',8],['K0',11]],a:8,b:14,x:24,y:-92,w:62,h:28,d:12,s:22,e:5.4,z:'P'},
ap:{c:[['a0',3],['a1',5],['a0',4]],a:3,b:7,x:22,y:-52,w:42,h:16,d:4,s:13,e:2,z:'p',v:1,g:1},
aP:{c:[['u0',5],['u1',11],['q1',10]],a:5,b:12,x:6,y:-116,w:40,h:66,d:11,s:22,e:3.6,z:'P',g:1},
ak:{c:[['b0',4],['b1',5],['b0',5]],a:4,b:8,x:22,y:-20,w:52,h:18,d:4,s:13,e:2,z:'p',v:1,g:1,ba:1},
aK:{c:[['b0',7],['b1',9],['b0',13]],a:7,b:14,x:20,y:-22,w:64,h:22,d:9,s:0,e:3,z:'P',g:1,ba:1,tu:1},
jp:{c:[['sf',3],['sp',26]],a:3,b:20,x:10,y:-66,w:40,h:42,d:7,s:18,e:2.6,z:'P',ai:1},
jk:{c:[['sf',3],['sk',26]],a:3,b:20,x:12,y:-56,w:48,h:32,d:8,s:18,e:3,z:'P',ai:1},
e0:{c:[['i0',10],['i1',20],['q1',6]],a:99,b:0,es:0},
e1:{c:[['d1',4],['d1',6],['d2',26],['q1',8]],a:4,b:26,x:4,y:-112,w:42,h:100,d:7,s:24,e:3,z:'P',es:1,n:2,inv:12},
e2:{c:[['sf',4],['m1',44],['q1',8]],a:5,b:46,x:-34,y:-76,w:84,h:30,d:4,s:16,e:2.6,z:'p',es:2,n:5,inv:4},
e3:{c:[['s0',22],['s1',14],['q1',10]],a:99,b:0,es:3},
em:{c:[['P0',12],['em',22],['q1',12]],a:12,b:32,x:10,y:-82,w:54,h:44,d:13,s:24,e:6.5,z:'P',av:5.4},
bo:{c:[['s0',16],['s1',10],['q1',14]],a:99,b:0},
ti:{c:[['i0',14],['i1',18],['q1',8]],a:99,b:0},
te:{c:[['s0',12],['q1',10]],a:99,b:0,inv:22},
gr:{c:[['s0',22],['s1',16],['q1',14]],a:22,b:34,x:-10,y:-70,w:76,h:74,d:16,s:28,e:5,z:'P',ba:0,tu:1}};
/* ---- Luchadores ---- */
function t3(a){return a.split(' ')}
var CH={
yo:{n:D0.ap,piel:t3('#7a4326 #c98d62 #f2c39a'),tor:t3('#16265c #2d55b6 #78a4f4'),pan:t3('#1a1d2b #39425e #717fa6'),gu:t3('#7a4326 #c98d62 #f2c39a'),zap:t3('#6a1010 #d43a2a #ff9a80'),g:1,al:1},
nie:{n:'LA NIEBLA',q:'«El sistema se siente pesado»',piel:t3('#3a4456 #7d8ca6 #c2cfe2'),tor:t3('#2c3344 #5a6884 #94a6c6'),pan:t3('#22283a #434e68 #6d7c9c'),gu:t3('#3a4456 #8b9ab4 #d2dcec'),zap:t3('#1a1f2c #38425a #5e6c8a'),g:1.32,al:1.04,vi:.8,hp:78,ds:0,tr:'Nada le hace mucho daño hasta que alguien mida.'},
uni:{n:'LA ÚNICA',q:'«Solo hay una forma de hacerlo»',piel:t3('#6a3a20 #b87a4c #eab888'),tor:t3('#4a0c10 #a81c22 #f0605a'),pan:t3('#1c1418 #3a2a30 #64505a'),gu:t3('#6a5008 #d8a818 #fff090'),zap:t3('#100c10 #2c2228 #564850'),g:1.08,al:1.02,vi:1,hp:88,ds:1,gg:1.9,tr:'Siempre se cubre igual. Hay que mostrarle otra salida.'},
ban:{n:'BIG BANG',q:'«Reescribimos todo y listo»',piel:t3('#2a1038 #5e2c80 #a86ad0'),tor:t3('#141018 #2e2638 #5a4c70'),pan:t3('#6a2408 #c85a18 #ffa050'),gu:t3('#2a1038 #6e3694 #b87ae0'),zap:t3('#141018 #2e2638 #5a4c70'),g:1.42,al:1.1,vi:.78,hp:100,ds:2,tr:'No siente los golpes sueltos. Por partes, sí.'},
tel:{n:'TELÉFONO ROTO',q:'«Yo entendí otra cosa»',piel:t3('#0c4a44 #1f9a8c #7ae8d4'),tor:t3('#0a2e40 #1b6a8c #5cb8dc'),pan:t3('#2c2010 #6e5426 #b0904c'),gu:t3('#0c4a44 #1f9a8c #7ae8d4'),zap:t3('#2c2010 #54401c #8a6c38'),g:.86,al:1,vi:1.15,hp:86,ds:3,tr:'Hay tres y solo una es real. Déjalo por escrito.'},
urg:{n:'EL URGENTE',q:'«Es para ayer»',piel:t3('#7a3a08 #e08a28 #ffd078'),tor:t3('#6a1008 #d8341c #ff8a5c'),pan:t3('#14202c #2c4862 #5c86a8'),gu:t3('#d8d0c0 #ffffff #ffffff'),zap:t3('#6a5a10 #e8c828 #fff48c'),g:.92,al:.97,vi:1.55,hp:90,ds:4,tr:'Cúbrete (atrás) hasta que se canse, y responde.'},
mon:{n:'EL MONOLITO',q:'«Nadie sabe cómo funciona. No lo toques.»',piel:t3('#26241e #625c4e #a29a84'),tor:t3('#1a1814 #46423a #7e7666'),pan:t3('#1a0c0c #4a1c18 #8a3a2e'),gu:t3('#26241e #7a7260 #c0b698'),zap:t3('#141210 #34302a #5c5648'),g:1.5,al:1.16,vi:.85,hp:150,ds:5,tr:'Cuatro sellos, cuatro formas de trabajar.'},
serv:{n:'SERVIDOR HEREDADO',g:1,al:1,hp:150,obj:1}};
var RIV=['nie','uni','ban','tel','urg','mon'];
var ESP=D0.modos.map(function(m){return m.t});
/* Cápsula con tres tonos: sombra, base y brillo. */
function cap(c,a,b,r,d,e,s,k){var an=Math.atan2(e-b,d-a),f=function(q,ox,oy,col){c.fillStyle=col;c.beginPath();c.arc(a+ox*r,b+oy*r,r*q,an+1.57,an-1.57);c.arc(d+ox*s,e+oy*s,s*q,an-1.57,an+1.57);c.fill()};f(1,0,0,k[0]);f(.76,.1,-.16,k[1]);f(.3,.22,-.42,k[2])}
function bol(c,x,y,rx,ry,k,g){[[1,0,0],[.78,.1,-.14],[.34,.28,-.38]].forEach(function(q,i){c.fillStyle=k[i];c.beginPath();c.ellipse(x+q[1]*rx,y+q[2]*ry,rx*q[0],ry*q[0],g||0,0,7);c.fill()})}
/* Cabezas: r es el radio; e el estado (0 normal, 1 golpe, 2 vencido, 3 grito) */
var CAB={
yo:function(c,r,e){var k=CH.yo.piel;bol(c,0,0,r*.92,r*1.08,k);c.fillStyle='#1c100c';c.beginPath();c.moveTo(-r*.98,r*.25);c.quadraticCurveTo(-r*1.25,-r*1.3,r*.2,-r*1.32);c.quadraticCurveTo(r*1.15,-r*1.2,r*.92,-r*.45);c.lineTo(r*.25,-r*.62);c.lineTo(-r*.3,-r*.3);c.lineTo(-r*.42,r*.3);c.fill();c.fillStyle='#4a3024';c.fillRect(-r*.5,-r*1.05,r*.8,r*.18);cara(c,r,e,.42);c.strokeStyle='#ff8a1c';c.lineWidth=r*.2;c.beginPath();c.arc(-r*.1,-r*.12,r*1.12,-2.7,-.5);c.stroke();bol(c,-r*.25,r*.08,r*.34,r*.44,['#7a3400','#ff8a1c','#ffd08a'])},
nie:function(c,r,e){var k=CH.nie.piel;[[-.7,.1,.7],[.6,.2,.62],[-.35,-.6,.75],[.4,-.55,.7],[0,0,1],[0,.7,.7]].forEach(function(q){bol(c,q[0]*r,q[1]*r,q[2]*r,q[2]*r*.9,k)});c.fillStyle='#141a26';[.05,.6].forEach(function(x){c.beginPath();c.ellipse(x*r,-r*.05,r*.17,e===1?r*.08:r*.24,0,0,7);c.fill()});c.beginPath();c.ellipse(r*.35,r*.5,r*.32,e?r*.24:r*.09,0,0,7);c.fill()},
uni:function(c,r,e){var k=CH.uni.piel;c.fillStyle=k[0];c.fillRect(-r*.95,-r*1.1,r*1.9,r*2.15);c.fillStyle=k[1];c.fillRect(-r*.75,-r*1.05,r*1.6,r*1.9);c.fillStyle='#2a1216';c.fillRect(-r,-r*1.35,r*2,r*.62);c.fillRect(-r*1.05,-r*1.3,r*.5,r*1.5);c.fillStyle='#fff';c.beginPath();c.ellipse(r*.25,-r*.15,r*.5,e===1?r*.12:r*.36,0,0,7);c.fill();c.fillStyle='#a81c22';c.beginPath();c.arc(r*.38,-r*.15,r*.2,0,7);c.fill();c.fillStyle='#000';c.beginPath();c.arc(r*.4,-r*.15,r*.09,0,7);c.fill();c.fillStyle='#4a0c10';c.fillRect(-r*.1,r*.48,r*.8,e?r*.34:r*.14)},
ban:function(c,r,e){var k=t3('#0c0a10 #2a2434 #6e6484');bol(c,0,-r*.1,r*1.3,r*1.3,k);c.fillStyle='#6e6484';c.fillRect(-r*.3,-r*1.65,r*.6,r*.42);c.strokeStyle='#d8b070';c.lineWidth=r*.16;c.beginPath();c.moveTo(0,-r*1.6);c.quadraticCurveTo(-r*.5,-r*2.2,-r*1,-r*1.9);c.stroke();c.fillStyle=['#fff6a0','#ff8a1c'][TT>>2&1];c.beginPath();c.arc(-r*1,-r*1.9,r*(.28+Math.random()*.16),0,7);c.fill();c.fillStyle='#ffd23a';[.1,.78].forEach(function(x,i){c.beginPath();c.moveTo(r*(x-.26),-r*.42);c.lineTo(r*(x+.26),-r*.2);c.lineTo(r*(x+.1),r*.06);c.lineTo(r*(x-.22),0);c.fill()});c.fillStyle='#ff5a1c';c.beginPath();c.ellipse(r*.42,r*.5,r*.5,e?r*.32:r*.16,0,0,7);c.fill();c.fillStyle='#fff';for(var i=0;i<4;i++)c.fillRect(r*(.05+i*.22),r*.36,r*.14,r*.14)},
tel:function(c,r,e){var k=t3('#3a0c0c #b02420 #ff7a64');c.save();c.rotate(e===1?-.5:-.12);cap(c,-r*.5,-r*1.1,r*.62,r*.5,-r*1.1,r*.62,k);cap(c,-r*.5,r*.75,r*.62,r*.5,r*.75,r*.62,k);cap(c,-r*.75,-r*1,r*.42,-r*.75,r*.7,r*.42,k);c.restore();bol(c,r*.15,-r*.15,r*.72,r*.7,t3('#c8c0a0 #f0ead0 #ffffff'));c.fillStyle='#111';[0,.5].forEach(function(x){c.beginPath();c.arc(r*x,-r*.2,r*.14,0,7);c.fill()});c.fillRect(-r*.05,r*.2,r*.6,e?r*.26:r*.1);c.strokeStyle='#222';c.lineWidth=r*.1;c.beginPath();for(var i=0;i<14;i++)c.lineTo(-r*.8-Math.sin(i*.9)*r*.2-i*r*.05,r*1.2+i*r*.13);c.stroke()},
urg:function(c,r,e){[-1,1].forEach(function(s){bol(c,s*r*.72,-r*1.02,r*.5,r*.42,t3('#7a5a08 #e8b828 #fff4a0'),s*.5)});bol(c,0,0,r*1.12,r*1.12,t3('#6a1008 #d8341c #ff8a5c'));c.fillStyle='#fff';c.beginPath();c.arc(r*.06,0,r*.84,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=r*.12;var a=TT*.4;c.beginPath();c.moveTo(r*.06,0);c.lineTo(r*.06+Math.cos(a)*r*.6,Math.sin(a)*r*.6);c.moveTo(r*.06,0);c.lineTo(r*.06+Math.cos(a*.1)*r*.36,Math.sin(a*.1)*r*.36);c.stroke();c.fillStyle='#111';[-.2,.46].forEach(function(x){c.beginPath();c.arc(r*x,-r*.3,r*.13,0,7);c.fill()});c.beginPath();c.ellipse(r*.14,r*.42,r*.34,e?r*.24:r*.1,0,0,7);c.fill();c.lineWidth=r*.14;c.beginPath();c.moveTo(-r*.44,-r*.62);c.lineTo(-r*.02,-r*.46);c.moveTo(r*.7,-r*.62);c.lineTo(r*.28,-r*.46);c.stroke()},
mon:function(c,r,e){c.fillStyle='#1a1814';c.beginPath();c.moveTo(-r*1.05,r*1.1);c.lineTo(-r*.95,-r*1.5);c.lineTo(-r*.2,-r*1.9);c.lineTo(r*.85,-r*1.6);c.lineTo(r*1.05,r*1.1);c.fill();c.fillStyle='#625c4e';c.beginPath();c.moveTo(-r*.75,r);c.lineTo(-r*.7,-r*1.35);c.lineTo(-r*.1,-r*1.7);c.lineTo(r*.7,-r*1.45);c.lineTo(r*.9,r);c.fill();c.fillStyle='#a29a84';c.fillRect(r*.3,-r*1.4,r*.3,r*.5);c.fillStyle='#0c0a08';c.fillRect(-r*.35,-r*.5,r*1.2,r*.5);c.fillStyle=e===1?'#fff':'#ff3a10';c.fillRect(-r*.1,-r*.38,r*.28,r*.24);c.fillRect(r*.46,-r*.38,r*.28,r*.24);c.fillStyle='#0c0a08';c.fillRect(-r*.1,r*.3,r*.9,e?r*.46:r*.2);c.fillStyle='#a29a84';for(var i=0;i<4;i++)c.fillRect(-r*.05+i*r*.22,r*.3,r*.12,r*.14)}};
function cara(c,r,e,x){c.fillStyle='#fff';if(e<1||e===3)[.12,.66].forEach(function(q){c.fillRect(r*q-r*.14,-r*.22,r*.3,r*.24)});c.fillStyle='#1c100c';[.12,.66].forEach(function(q){if(e===1){c.fillRect(r*q-r*.16,-r*.1,r*.36,r*.1)}else if(e===2){c.fillRect(r*q-r*.16,-r*.14,r*.34,r*.12)}else c.fillRect(r*q,-r*.22,r*.15,r*.24);c.save();c.translate(r*q,-r*.4);c.rotate(q<.4?.22:-.12);c.fillRect(-r*.2,0,r*.4,r*.13);c.restore()});c.fillStyle='#7a4326';c.fillRect(r*.36,r*.12,r*.16,r*.14);if(e===1||e===3){c.fillStyle='#3a0c08';c.beginPath();c.ellipse(r*.42,r*.52,r*.26,r*.24,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(r*.24,r*.34,r*.36,r*.1)}else{c.fillStyle='#5a2418';c.fillRect(r*.2,r*.46,r*.42,r*.1)}}
var LI=lienzo(230,190,function(){}),LX=LI.getContext('2d',{willReadFrequently:true}),OX=115,OY=168;
/* Dibuja el esqueleto en grande y lo pasa a puntos con contorno, como un sprite. */
function figura(k,ps,o){o=o||{};var c=LX,h=CH[k],g=h.g,e=h.al,s=function(a,l){return[Math.sin(a*RAD)*l*e,Math.cos(a*RAD)*l*e]};c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,230,190);
var T=34,U=17,F=17,M=24,S=25,d1=s(ps[6],M),d2=s(ps[7],S),e1=s(ps[8],M),e2=s(ps[9],S),hy=Math.max(d1[1]+d2[1],e1[1]+e2[1],7*g)+4,tx=Math.sin(ps[0]*RAD)*T*e,ty=-Math.cos(ps[0]*RAD)*T*e;
c.setTransform(1,0,0,1,OX,OY-hy);var os=function(k){return k.map(function(q){return osc(q)})};
var hom=[tx*.96,ty*.94],bra=function(a,b,col,gu,ff){var p=s(a,U),q=s(b,F),sh=ff?[hom[0]+6*g,hom[1]+3]:[hom[0]-5*g,hom[1]+3];cap(c,sh[0],sh[1],6.4*g,sh[0]+p[0],sh[1]+p[1],5*g,col);var mx=sh[0]+p[0],my=sh[1]+p[1],fg=!ff&&h.gg?h.gg:1;cap(c,mx,my,5*g*(fg>1?1.2:1),mx+q[0],my+q[1],4*g*(fg>1?1.4:1),k==='yo'||k==='uni'||k==='mon'?col:gu);bol(c,mx+q[0]*1.14,my+q[1]*1.14,5.6*g*fg,5.4*g*fg,gu)};
var pie=function(a,b,col,z,ff){var x=ff?3*g:-3*g;cap(c,x,0,9*g,x+a[0],a[1],6.6*g,col);cap(c,x+a[0],a[1],6.6*g,x+a[0]+b[0],a[1]+b[1],4.8*g,col);var an=Math.atan2(b[0],b[1]),t=Math.abs(an)>1?-an:0;c.save();c.translate(x+a[0]+b[0],a[1]+b[1]);c.rotate(Math.abs(an)>1.05?-1.4*Math.sign(an):0);bol(c,3.6*g,1,8.6*g,4.4*g,z);c.restore()};
bra(ps[2],ps[3],os(h.tor),os(h.gu),1);pie(d1,d2,os(h.pan),os(h.zap),1);
/* torso */c.fillStyle=h.tor[0];var nx=-ty/34/e,ny=tx/34/e,w1=13.5*g,w0=9*g;c.beginPath();c.moveTo(nx*w0,ny*w0+2);c.quadraticCurveTo(tx*.6+nx*w1*1.05,ty*.6+ny*w1,tx+nx*w1*.9,ty+ny*w1*.9);c.quadraticCurveTo(tx*1.1,ty*1.12,tx-nx*w1*.9,ty-ny*w1*.9);c.quadraticCurveTo(tx*.6-nx*w1*1.05,ty*.6-ny*w1,-nx*w0,-ny*w0+2);c.fill();
cap(c,tx*.72,ty*.72,10.5*g,0,-2,7.6*g,h.tor);if(k==='yo'){c.fillStyle='#dfe8ff';c.fillRect(tx*.66+3,ty*.66-3,6,2);c.fillRect(tx*.66+4,ty*.66+1,4,2);c.fillStyle=h.tor[0];c.fillRect(tx*.28-6,ty*.28,13,1.5)}if(k==='uni'){c.fillStyle='#fff';c.beginPath();c.moveTo(tx*.95-4,ty*.95);c.lineTo(tx*.95+7,ty*.95);c.lineTo(tx*.5+4,ty*.5);c.fill();c.fillStyle='#d8a818';c.fillRect(tx*.75+1,ty*.75,3,14)}if(k==='mon'){c.strokeStyle='#ff5a1c';c.lineWidth=1.4;c.beginPath();c.moveTo(tx*.9-6,ty*.9);c.lineTo(tx*.6+4,ty*.6);c.lineTo(tx*.4-5,ty*.4);c.lineTo(tx*.1+3,ty*.1);c.stroke()}if(k==='ban'){c.fillStyle='#ffd23a';for(var i=0;i<3;i++)c.fillRect(-8*g+i*7*g,-5,4*g,8)}
c.fillStyle='#14101a';c.fillRect(-9*g,-3,18*g,3.4*g);
pie(e1,e2,h.pan,h.zap,0);var cx=tx+Math.sin((ps[0]*.5+ps[1])*RAD)*12*e,cy=ty-Math.cos((ps[0]*.5+ps[1])*RAD)*(10+3*g)*e;cap(c,tx,ty+3,5*g,cx,cy+6,4.4*g,h.piel);c.save();c.translate(cx,cy);c.rotate((ps[0]*.6+ps[1])*RAD);CAB[k](c,9.6*(k==='yo'?1.04:Math.sqrt(g)*1.02),o.e||0);c.restore();bra(ps[4],ps[5],h.tor,h.gu,0);
return puntos(c,230,190,o)}
var OS={};function osc(q){if(OS[q])return OS[q];var n=parseInt(q.slice(1),16);return OS[q]='rgb('+[n>>16,n>>8&255,n&255].map(function(v){return v*.62|0})+')'}
/* Pasa a pocos colores, borde nítido y contorno oscuro. */
function puntos(c,w,h,o){var im=c.getImageData(0,0,w,h),a=im.data,u=new Uint32Array(a.buffer),n=w*h,v=PUN||(PUN=new Uint32Array(n));for(var i=0;i<n;i++){var j=i*4;if(a[j+3]<120){v[i]=0;continue}var R=a[j],V=a[j+1],Z=a[j+2];if(o.bl){R=V=Z=255}else if(o.ti){R=R*.5+o.ti[0]*.5;V=V*.5+o.ti[1]*.5;Z=Z*.5+o.ti[2]*.5}else if(o.go){R=Math.min(255,R*1.15+20)}v[i]=0xff000000|(Z&0xf0|Z>>4)<<16|(V&0xf0|V>>4)<<8|(R&0xf0|R>>4)}
for(i=0;i<n;i++)u[i]=v[i]||(i>w&&i<n-w&&(v[i-1]||v[i+1]||v[i-w]||v[i+w])?0xff14080c:0);c.setTransform(1,0,0,1,0,0);c.putImageData(im,0,0);return LI}
var PUN=null;
/* ---- Calles: cartelera de proyectos al fondo ---- */
var CALLES=[];
function haceCalle(i){if(CALLES[i])return CALLES[i];var r=dado(77+i*131),C={po:[],i:i},k=['dia','noche','ofi','tarde','lluvia','datos'][i],P=D0.calles[i]||[],inte=k==='ofi'||k==='datos';
var cie={dia:['#58a8e8','#bfe4f8'],noche:['#0c1030','#3a2a6a'],ofi:['#c8d4dc','#e8eef0'],tarde:['#e8683c','#ffd890'],lluvia:['#3a4658','#7e90a0'],datos:['#04060c','#101c30']}[k];
C.le=lienzo(500,PISO-20,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,cie[0]);g.addColorStop(1,cie[1]);x.fillStyle=g;x.fillRect(0,0,w,h);if(k==='datos'){for(var a=0;a<26;a++){rr('#0c1424',a*20,20,17,160,x);for(var b=0;b<18;b++){rr('#1a2a44',a*20+2,24+b*8,13,5,x);rr(r()<.12?'#ff4a2a':r()<.6?'#3ae07a':'#1c4a34',a*20+3,26+b*8,2,2,x);rr(r()<.4?'#3a9aff':'#14283c',a*20+7,26+b*8,2,2,x)}}return}
if(k==='ofi'){for(a=0;a<6;a++){rr('#9ab4c4',a*84+4,12,76,110,x);var g2=x.createLinearGradient(0,12,0,122);g2.addColorStop(0,'#6ab0e8');g2.addColorStop(1,'#d8f0f8');x.fillStyle=g2;x.fillRect(a*84+8,16,68,102)}}
if(k==='noche'){for(a=0;a<60;a++)rr('#fff',r()*w,r()*70,1,1,x);x.fillStyle='#f4eec8';x.beginPath();x.arc(390,34,14,0,7);x.fill()}if(k==='tarde'){x.fillStyle='#fff0b0';x.beginPath();x.arc(120,84,24,0,7);x.fill()}
/* laderas con barrios */for(var q=0;q<3;q++){var y0=[78,96,118][q],col=k==='noche'?['#1c1e48','#161638','#0e0e28']:k==='tarde'?['#b0503c','#8a3a38','#5c2a34']:k==='lluvia'?['#5a6a74','#46565e','#364448']:['#5c9a7c','#3f8058','#2c6640'];x.fillStyle=col[q];x.beginPath();x.moveTo(0,h);for(a=0;a<=w;a+=4)x.lineTo(a,y0-Math.sin(a*.012*(q+1)+q*2+i)*18-Math.sin(a*.031+q)*8);x.lineTo(w,h);x.fill();if(k!=='ofi'||q<2)for(a=0;a<150*q;a++){var bx=r()*w,by=y0-Math.sin(bx*.012*(q+1)+q*2+i)*18-Math.sin(bx*.031+q)*8+6+r()*50;if(k==='noche')rr(r()<.7?'#ffc860':'#fff',bx,by,1,1,x);else{rr(['#c8643c','#d89060','#b8543a','#e0c090'][r()*4|0],bx,by,5,4,x);rr('#7a3020',bx,by-1,5,1,x)}}}
if(k==='ofi')for(a=0;a<6;a++){rr('#e8eef0',a*84-4,0,12,h,x);rr('#a8b4bc',a*84+8,0,2,h,x);rr('#e8eef0',a*84,60,84,3,x)}if(!inte){x.strokeStyle='#222';x.lineWidth=1;x.beginPath();x.moveTo(0,30);x.lineTo(500,66);x.stroke()}});
C.ce=lienzo(ANCHO,PISO-14,function(x,w,h){if(k==='datos'){for(var a=0;a<7;a++){rr('#141c2c',a*92+8,0,10,h,x);rr('#2a3a58',a*92+8,0,2,h,x)}rr('#1c2840',0,20,w,6,x);rr('#0c1220',0,26,w,3,x)}else if(k==='ofi'){rr('#d8d0bc',0,128,w,h-128,x);rr('#a89c80',0,128,w,3,x);for(a=0;a<8;a++){rr('#6a4a30',a*80+10,150,54,5,x);rr('#4a3220',a*80+14,155,4,34,x);rr('#4a3220',a*80+54,155,4,34,x);rr('#22262c',a*80+24,132,22,15,x);rr('#5ad0ff',a*80+26,134,18,11,x);rr('#22262c',a*80+33,147,4,3,x)}}
else{var xx=0,b=0;while(xx<w){var bw=74+r()*46|0,bh=96+r()*44|0,pal={dia:['#e8b048','#d8583c','#3c9a8c','#e8dcc0','#c84a78'],noche:['#4a3a78','#6a2c5c','#2c3c78','#5a3448','#34446a'],tarde:['#c86a3c','#a84434','#d89048','#8a3c50','#b85a4a'],lluvia:['#6a7470','#7c6a60','#5a6a7c','#80786a','#665c6c']}[k],co=pal[b%5],yy=h-bh;rr(co,xx,yy,bw,bh,x);rr('rgba(255,255,255,.22)',xx,yy,bw,2,x);rr('rgba(0,0,0,.35)',xx+bw-3,yy,3,bh,x);rr('#7a3020',xx-2,yy-4,bw+4,5,x);for(var q=0;q<bw;q+=5)rr('#a8482e',xx+q,yy-4,3,3,x);for(var v=0;v<(bw/26|0);v++){var vx=xx+9+v*26;rr('rgba(0,0,0,.5)',vx-1,yy+9,15,19,x);rr(k==='noche'||k==='tarde'&&r()<.6?'#ffd878':'#8cc4dc',vx,yy+10,13,17,x);rr('rgba(255,255,255,.4)',vx+1,yy+11,4,6,x);rr('rgba(0,0,0,.45)',vx+6,yy+10,1,17,x);if(b%2){rr('#2a2a2a',vx-2,yy+28,17,1,x);for(var u=0;u<5;u++)rr('#2a2a2a',vx-2+u*4,yy+22,1,7,x)}}rr('rgba(0,0,0,.28)',xx,h-10,bw,10,x);xx+=bw;b++}}
if(k==='lluvia'){for(a=0;a<10;a++){rr('#2c343c',a*64,118,3,h,x);rr('#c8281c',a*64-14,112,40,7,x);rr('#fff',a*64-14+(a%2?8:0),112,10,7,x)}}});
/* carteles con las pantallas reales */
P.forEach(function(p,j){var n=P.length,bw=Math.min(84,ANCHO/n-14|0),bh=bw*.6|0,bx=(j+.5)*ANCHO/n-bw/2|0,by=(inte?i===5?44:46:62)+(j%2)*10;C.po.push({x:bx-3,y:by-3,w:bw+6,h:bh+17,s:p[0],n:p[1]});var x=C.ce.getContext('2d');rr('#15121c',bx-3,by-3,bw+6,bh+17,x);rr('#ffd23a',bx-2,by-2,bw+4,bh+15,x);rr('#15121c',bx-1,by-1,bw+2,bh+13,x);var t=p[1];while(ancho(t)>bw)t=t.slice(0,-1);txt(x,t,bx+bw/2,by+bh+3,'#ffe89a',1,1);rr('#2a2a3a',bx,by,bw,bh,x);if(!inte){rr('#2a2622',bx+8,by+bh+14,3,PISO,x);rr('#2a2622',bx+bw-11,by+bh+14,3,PISO,x)}var im=new Image();im.onload=function(){x.imageSmoothingQuality='high';var s=Math.max(bw/im.width,bh/im.height);x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();x.drawImage(im,bx+(bw-im.width*s)/2,by,im.width*s,im.height*s);x.restore()};im.src=p[2]});
C.pi=lienzo(720,AL-PISO+16,function(x,w,h){var co={dia:['#b89a78','#a4865f'],noche:['#3a3450','#2c2840'],ofi:['#a8845c','#94724c'],tarde:['#a86a4c','#8f563e'],lluvia:['#566068','#485259'],datos:['#28344a','#1e283a']}[k];rr(co[0],0,0,w,h,x);for(var y=0;y<h;y+=1)rr('rgba(0,0,0,'+(.22-y/h*.22)+')',0,y,w,1,x);for(y=0;y<4;y++){var yy=[2,8,17,29][y];rr(co[1],0,yy,w,1+y*.5,x)}for(var a=0;a<w;a+=48)rr(co[1],a,0,2,h,x);if(k==='lluvia')for(a=0;a<14;a++)rr('rgba(190,220,240,.35)',r()*w,6+r()*26,30,2,x)});
/* público */C.ge=[];for(var q=0;q<(i===5?0:9);q++)C.ge.push({x:20+q*66+r()*30,v:r()*4|0,f:r()*40|0});return CALLES[i]=C}
var PUB=[['#c98d62','#d8342c','#2a3a6a','#1c100c'],['#8a5636','#3aa05a','#3a3028','#0c0808'],['#f0c8a0','#e8c838','#4a2a5a','#6a3a1c'],['#b8764a','#5a8ae8','#222','#2a1810']].map(function(p){return[0,1].map(function(f){return lienzo(24,56,function(x){rr(p[2],7,34,4,20,x);rr(p[2],13,34,4,20,x);rr(p[1],5,18,14,18,x);rr('rgba(0,0,0,.25)',14,18,5,18,x);bol(x,12,11,5.5,6.5,[p[0],p[0],p[0]]);rr(p[3],6,4,12,5,x);rr(p[3],6,6,3,6,x);if(f){rr(p[1],2,8,4,14,x);rr(p[1],18,8,4,14,x);rr(p[0],2,3,4,5,x);rr(p[0],18,3,4,5,x)}else{rr(p[1],2,20,4,12,x);rr(p[1],18,20,4,12,x)}rr('#1c100c',10,10,1,2,x);rr('#1c100c',14,10,1,2,x);rr('#5a1c14',11,14,f?4:3,f?2:1,x)})})});
var GRITO=0;
function calle(i,cx){var C=haceCalle(i);X.drawImage(C.le,-cx*.42|0,0);if(i!==2&&i!==5){var q=(TT*.5)%560-40,bx=q-cx*.42*.0;rr('#1a1a1a',q+9,29+q*.072,1,7);rr('#d8342c',q,36+q*.072,20,13);rr('#cfe8f4',q+2,38+q*.072,16,6)}X.drawImage(C.ce,-cx|0,0);C.ge.forEach(function(g){var sa=GRITO>0?Math.abs(Math.sin((TT+g.f)*.3))*7:(TT+g.f>>4&1);X.drawImage(PUB[g.v][GRITO>0||(TT+g.f)%90<20?1:0],g.x-cx|0,PISO-14-52-sa|0)});var y0=PISO-14;for(var y=0;y<AL-y0;y++){var f=1+(y/38)*.42;X.drawImage(C.pi,0,Math.min(37,y),720,1,-cx*f-(f-1)*AN*.5|0,y0+y,720,1)}
if(i===4&&!CALMA){X.fillStyle='rgba(200,220,240,.35)';for(q=0;q<50;q++)X.fillRect((q*53+TT*3)%AN,(q*97+TT*9)%PISO,1,7)}}
/* ---- Sonido ---- */
function so(k){var t=AC&&AC.currentTime;if(k==='p'){ruido(.09,.38,1800,300);tono(170,.08,.24,'square',60)}if(k==='P'){ruido(.2,.6,2400,160);tono(120,.2,.4,'sine',40);tono(240,.07,.16,'square',60)}if(k==='aire')ruido(.09,.12,1200,3400);if(k==='AIRE')ruido(.16,.18,700,2600);if(k==='bl'){ruido(.07,.2,3800,1500);tono(420,.06,.08,'square',300)}if(k==='salto'){tono(200,.12,.05,'triangle',380)}if(k==='cae'){ruido(.18,.34,500,90)}if(k==='e0'){tono(420,.34,.12,'sawtooth',900);tono(210,.34,.1,'square',460);ruido(.3,.14,800,5000)}if(k==='e1'){tono(260,.4,.14,'sawtooth',1200);ruido(.3,.16,600,4000)}if(k==='e2'){for(var i=0;i<5;i++)ruido(.08,.2,900,3200,t+i*.13)}if(k==='e3'){ruido(.3,.7,900,60);tono(70,.4,.6,'sine',28)}if(k==='voz'){[300,420,250].forEach(function(f,i){tono(f,.09,.09,'sawtooth',f*.8,t+i*.08)})}if(k==='ko'){tono(300,1.1,.24,'sawtooth',60);ruido(.9,.4,2000,80)}if(k==='gong'){[196,294,392].forEach(function(f){tono(f,.9,.12,'triangle',f*.98)})}if(k==='menu')tono(660,.05,.09);if(k==='ok'){tono(660,.07,.1);tono(990,.16,.1,'square',0,t+.07)}if(k==='claro'){[784,988,1175,1568].forEach(function(f,i){tono(f,.14,.1,'square',0,t+i*.05)})}if(k==='tic')tono(1200,.03,.08);if(k==='bum'){ruido(.5,.7,1400,60);tono(70,.4,.5,'sine',26)}if(k==='conteo'){tono(220,.3,.16,'square',200)}}
var MU=[{b:132,r:'k.hhs.hkk.hhs.sh',rv:.6,p:[{o:'square',v:.034,d:.13,n:'e4 . g4 . a4 . b4 a4 . g4 e4 . d4 . e4 . . . g4 . a4 . c5 b4 . a4 g4 . a4 . . . e4 . g4 . a4 . b4 d5 . b4 a4 . g4 . a4 . b4 . a4 . g4 . e4 d4 . e4 . . . . . .'},{o:'sawtooth',v:.05,d:.12,n:'e2 . e2 e2 . e2 . g2 a2 . a2 a2 . g2 . d2 e2 . e2 e2 . e2 . g2 c2 . c2 d2 . d2 . b1'}]},{b:140,r:'k.h.s.hkk.k.s.hh',rv:.6,p:[{o:'square',v:.034,d:.12,n:'a4 . c5 . e5 . . d5 . c5 . a4 . . g4 . a4 . c5 . d5 . . e5 . d5 . c5 . a4 . . f4 . a4 . c5 . . b4 . a4 . g4 . . e4 . g4 . b4 . d5 . . c5 . b4 . g#4 . . . .'},{o:'sawtooth',v:.05,d:.12,n:'a1 a2 . a1 . a2 a1 . a1 a2 . a1 . a2 g1 . f1 f2 . f1 . f2 f1 . e1 e2 . e1 . e2 g#1 .'}]},{b:154,r:'kkh.skh.k.hkskss',rv:.7,p:[{o:'square',v:.034,d:.1,n:'d4 d4 . f4 . d4 g#4 . g4 . f4 . d4 . c4 . d4 d4 . f4 . a4 . g#4 . g4 . f4 g4 . . . d5 . c5 . a4 . g#4 . a4 . f4 . d4 . . . c5 . a4 . g#4 . g4 . f4 . e4 . c#4 . . .'},{o:'sawtooth',v:.055,d:.1,n:'d2 d2 d3 d2 . d2 g#2 . d2 d2 d3 d2 . c2 a#1 a1'}]}];
/* ---- Combate ---- */
var F=[],PRO=[],FX=[],CX=0,RIVAL=0,RONDA=1,VIC=[0,0],T0=60,TF=0,MOD='',MT=0,PUNTOS=0,DIFI=0,TEM=0,AVISO=null,BONO=0,PRIM=leer('vistas',0);
function nuevo(k,x,d,ia){var h=CH[k],hp=ia?h.hp:100;return{k:k,x:x,y:0,vx:0,vy:0,d:d,hp:hp,mx:hp,ro:hp,s:'q',t:0,a:null,n:0,ia:ia,st:0,bu:[],co:0,ct:0,inv:0,rev:0,can:0,cd:0,ch:[],sel:k==='mon'?[1,1,1,1]:null,car:0,fu:0,pose:PO.q1.slice(),ds:h.ds,cop:[]}}
function ronda(){F=[nuevo('yo',ANCHO/2-70,1,0),nuevo(BONO?'serv':RIV[RIVAL],ANCHO/2+70,-1,1)];PRO=[];FX=[];T0=BONO?20:60;TF=0;CX=ANCHO/2-AN/2;MOD='intro';MT=0;GRITO=0;TEM=0}
function pon(f,s){f.s=s;f.t=0}
function ata(f,k){var a=AT[k];f.a=a;f.ak=k;f.t=0;f.s='a';f.gol=0;f.uh=-99;f.dado=0;if(a.inv)f.inv=a.inv;if(a.es!=null){so('voz');if(a.es!==0&&a.es!==3)so('e'+a.es)}else if(k!=='ti'&&k!=='te')so(a.d>7?'AIRE':'aire')}
function lado(f,o){if(f.s!=='a'&&f.s!=='h'&&f.y===0&&Math.abs(o.x-f.x)>4)f.d=o.x>f.x?1:-1}
function efx(x,y,k,c){FX.push({x:x,y:y,k:k,t:0,c:c});}
function chis(x,y,n,c){for(var i=0;i<n;i++){var a=Math.random()*6.28,v=1+Math.random()*3.6;FX.push({k:'c',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,t:0,n:10+Math.random()*12,c:c||['#fff','#ffe04a','#ff8a1c'][i%3]})}}
/* Recibir un golpe. es: número de la forma de trabajar, si el golpe es especial */
function recibe(o,f,a,hx,hy,es){var h=CH[o.k],d=a.d,ag=o.ag,cub=o.s==='b'||o.cub&&o.y===0&&o.s!=='h'&&o.s!=='a'&&o.s!=='f';if(o.inv>0||o.s==='f'||o.s==='x'||MOD!=='pelea')return 0;
/* la trampa de cada rival y la forma de trabajar que la rompe */
var ds=o.ds,cla=0;if(o.sel){ds=o.sel.indexOf(1);if(ds>=0&&es===ds){o.sel[ds]=0;cla=1}}
else if(es!=null&&es===ds&&!(ds===0&&o.rev>0)&&!(ds===2&&o.rot)&&!(ds===1&&o.abi>0)&&!(ds===3&&!o.cop.length))cla=1;
if(cla){so('claro');AVISO={t:ESP[ds].replace(/\.$/,'').toUpperCase(),n:90};FRENO=14;TEM=8;chis(hx,hy,22,'#8dff9a');if(ds===0)o.rev=600;if(ds===1)o.abi=480;if(ds===2)o.rot=1;if(ds===3)o.cop=[];d*=1.4;cub=0;PUNTOS+=1000}
if(cub&&es!=null&&es===1&&o.ds===1)cub=0;if(cub&&a.ba&&!ag&&o.s!=='b')cub=0;if(cub&&a.ai&&ag)cub=0;
if(cub){o.s='b';o.t=0;o.st=a.d>7?16:10;o.vx=-o.d*(a.e*.8);so('bl');efx(hx,hy,'bl');FRENO=4;o.hp=Math.max(1,o.hp-(es!=null?1:0));if(f.k==='urg'){f.can+=a.d>7?2:1.2;if(f.can>4){f.can=0;pon(f,'z');f.st=130;AVISO={t:D0.lidera[0].t.replace(/\.$/,'').toUpperCase(),n:90};so('claro')}}return 1}
if(!cla){if(o.ds===0&&!o.rev&&!o.sel)d*=.35;if(o.sel&&ds>=0)d*=.55;if(o.ds===2&&!o.rot&&!o.sel)d*=.6}if(o.s==='z')d*=1.5;if(o.co>2)d*=.8;d=Math.max(1,d*(o.ia?1:[.75,1,1.2][DIFI]*(.8+RIVAL*.035)));
o.hp-=d;o.car=30;f.co=f.ct>0?f.co+1:1;f.ct=46;PUNTOS+=f.ia?0:d*30|0;so(a.z||'P');efx(hx,hy,a.d>7||es!=null?'G':'g');chis(hx,hy,a.d>7?12:6);FRENO=Math.max(FRENO,a.d>7?9:5);if(a.d>7)TEM=Math.max(TEM,5);GRITO=a.d>7?26:10;
var arm=(o.ds===2&&!o.rot&&!o.sel||o.k==='mon'&&o.s==='a')&&!cla&&f.co<4;if(o.hp<=0){o.hp=0;o.s='f';o.t=0;o.vy=-5.4;o.vx=-o.d*3.2;o.y=-1;fin(f);return 1}
if(arm){o.te=8;return 1}if(a.tu||o.y<0||es===1&&f.gol||cla&&o.ds!==4){o.s='f';o.t=0;o.vy=-4.6;o.vx=-o.d*2.8;o.y=Math.min(-1,o.y);so('cae')}else{o.a=null;pon(o,'h');o.st=a.s;o.lo=a.g&&!ag||hy>PISO-60;o.vx=-o.d*a.e;if(o.x<40||o.x>ANCHO-40)f.vx=-f.d*a.e*.8}return 1}
function fin(f){MOD='ko';MT=0;so('ko');FRENO=16;TEM=14;GRITO=200;f.gan=1;VIC[f.ia?1:0]++}
function caja(f,a){var x=f.x+(f.d>0?a.x:-a.x-a.w);return[x,PISO+f.y+a.y,a.w,a.h]}
function cuerpo(f){if(f.k==='serv')return[f.x-26,PISO-118,52,118];var h=CH[f.k],w=26*h.g,al=(f.ag||f.s==='a'&&f.a.g&&f.ak!=='aP'?62:96)*h.al;return[f.x-w/2,PISO+f.y-al,w,f.y<0?al-24:al]}
function toca(a,b){return a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1]}
/* Lee las palancas: cuarto de círculo, dragón, y abajo-abajo */
function motiv(f,m){var s=f.bu.map(function(q){return q[0]}).join('');return new RegExp(m).test(s.slice(-7))}
function jugador(f,o){var ax=(A.r?1:0)-(A.l?1:0),ay=(A.d?1:0)-(A.u?1:0);if(PAL.a){ax=PAL.x;ay=PAL.y}var rel=ax*f.d,di=5+rel-ay*3;var u=f.bu[f.bu.length-1];if(!u||u[0]!==di)f.bu.push([di,TT]);f.bu=f.bu.filter(function(q,i){return TT-q[1]<24||i===f.bu.length-1});
f.cub=rel<0;var b=N.P?'P':N.p?'p':N.K?'K':N.k?'k':'',e=-1;for(var i=0;i<4;i++)if(N['e'+i])e=i;
if(b){if(/[Pp]/.test(b)){if(motiv(f,'6?5?23[56]*$|626$|6[25]*3$')&&motiv(f,'6[25]+3?|62'))e=1;else if(motiv(f,'23?6$'))e=0;else if(motiv(f,'21?4$'))e=3}else if(motiv(f,'21?4$'))e=2}
if(e>=0)f.bes=[e,TT];else if(b)f.bat=[b,TT];var li=f.s==='q'||f.s==='c'||f.s==='g';
/* encadenar: de lo pequeño a lo grande */
var enc=f.s==='a'&&f.gol&&f.a.v&&f.t<18,cn=f.s==='a'&&f.gol&&f.a.es==null;if(f.bes&&TT-f.bes[1]<9&&f.y===0&&(li||cn)&&!(f.bes[0]===0&&PRO.some(function(p){return p.f===f}))){ata(f,'e'+f.bes[0]);f.bes=f.bat=null;f.vx=0;return}
if(f.bat&&TT-f.bat[1]<8){b=f.bat[0];if(f.y<0&&f.s==='s'){ata(f,/p/i.test(b)?'jp':'jk');f.bat=null;return}if(f.y===0&&(li||enc)){ata(f,(ay>0?'a':'')+b);f.vx=0;f.bat=null;return}}
if(!li||f.y<0)return;f.ag=ay>0;if(ay<0){f.vy=-7.9;f.vx=ax*2.7;f.y=-.1;pon(f,'s');f.ag=0;so('salto');return}if(f.ag){f.s='g';f.vx=0}else if(ax){if(f.s!=='c')pon(f,'c');f.vx=ax*(rel>0?2.1:1.6)}else{if(f.s!=='q')pon(f,'q');f.vx=0}}
function maquina(f,o){var h=CH[f.k],d=Math.abs(o.x-f.x),li=f.s==='q'||f.s==='c'||f.s==='g',L=RIVAL+DIFI*1.5;if(f.k==='serv')return;f.cub=0;
/* cubrirse: mira si viene algo */
var viene=o.s==='a'&&o.a&&o.t<o.a.b&&d<100||PRO.some(function(p){return p.f===o&&Math.abs(p.x-f.x)<70});if(viene&&!f.vi){f.vi=1;f.de=Math.random()<(f.ds===1&&!f.abi?.86:.14+L*.07)&&f.ds!==0}if(!viene)f.vi=0;if(viene&&f.de&&li&&f.y===0){f.cub=1;f.vx=0;f.ag=!!(o.a&&o.a.ba);f.s=f.ag?'g':'q';return}
if(f.cd>0)f.cd--;if(!li||f.y<0)return;f.ag=0;if(f.pi>0){f.pi--;f.vx=f.ir*h.vi*1.75;f.s=f.ir?'c':'q';if(!(f.ir*f.d>0&&d<46))return}
var r=Math.random(),cal=[1.7,1,.7][DIFI];f.vx=0;if(f.s!=='q')pon(f,'q');
if(o.s==='f'||o.s==='x'){f.ir=-f.d;f.pi=16;return}
if(f.ds===3&&!f.cop.length&&f.cd<=0&&!f.sel&&r<.5){ata(f,'te');f.cd=260;return}
if(f.cd<=0&&d>70&&r<.34){f.cd=(150-L*8)*cal;var e=f.sel?['ti','em','bo','te','em'][Math.max(0,f.sel.indexOf(1))]:['ti','em','bo','ti','em'][f.ds];if(f.sel&&f.sel.indexOf(1)<0)e=['gr','em','bo'][Math.random()*3|0];ata(f,e);return}
if(d>86){if(r<.1+L*.015&&d<190){f.vy=-7.9;f.vx=f.d*2.6;f.y=-.1;pon(f,'s');f.qa=1;so('salto');return}f.ir=r<.84?f.d:-f.d;f.pi=(12+Math.random()*18)*(f.k==='urg'?.6:1)|0;return}
if(r<.55+L*.03){var q=Math.random();if(d<56)ata(f,q<.3?'p':q<.5?'k':q<.68?'ak':q<.82?'aK':q<.92?'P':'aP');else ata(f,q<.4?'k':q<.72?'K':q<.9?'aK':'P');f.pi=0;return}f.ir=r<.8?-f.d:f.d;f.pi=(10+Math.random()*16)*cal|0}
function mueveF(f,o){f.t++;if(f.inv>0)f.inv--;if(f.ct>0&&--f.ct===0)f.co=0;if(f.car>0)f.car--;if(f.te>0)f.te--;if(f.rev>0)f.rev--;if(f.abi>0)f.abi--;if(f.hp<f.ro&&f.ct===0&&o.ct<30)f.ro=Math.max(f.hp,f.ro-.8);lado(f,o);
if(MOD==='pelea'){if(f.ia)maquina(f,o);else jugador(f,o)}else if(f.y===0&&f.s!=='f'&&f.s!=='x'&&f.s!=='v'&&f.s!=='a'){f.vx=0;f.s='q';f.cub=0;f.ag=0}
var a=f.a;if(f.s==='a'){var k=f.ak,to=0;a.c.forEach(function(q){to+=q[1]});if(k==='e1'){if(f.t===8){f.vy=-7.2;f.y=-.1;f.vx=f.d*1.5}if(f.t===12)f.gol=0}if(k==='e2'){if(f.t===4){f.vy=-3.1;f.y=-.1;f.vx=f.d*3}if(f.t>8&&f.t<44){f.vy=0;f.y=Math.min(f.y,-16);if(f.t%9===0)f.gol=0}if(f.t%11===0)so('aire')}if(k==='em'&&f.t>=a.a&&f.t<a.b)f.vx=f.d*a.av*(f.k==='urg'?1.3:1);if(k==='em'&&f.t===a.b)f.vx=0;
if(k==='e0'&&f.t===11){so('e0');PRO.push({f:f,k:'inv',x:f.x+f.d*34,y:PISO-66,vx:f.d*4.4,d:9,es:0,t:0})}
if(k==='ti'&&f.t===15){so('e0');PRO.push({f:f,k:f.k==='nie'?'nub':f.k==='tel'?'onda':'pie',x:f.x+f.d*36,y:PISO-(f.k==='nie'?52:66),vx:f.d*(f.k==='nie'?2.1:3.2),d:9,t:0,r:f.k==='nie'?1.4:1})}
if(k==='bo'&&f.t===17){for(var i=0;i<(f.sel?3:2);i++)PRO.push({f:f,k:'bom',x:f.x+f.d*20,y:PISO-90,vx:f.d*(1.5+i*1.5+Math.abs(o.x-f.x)*.004),vy:-4.6,d:12,t:0})}
if(k==='te'&&f.t===12){so('e1');for(i=0;i<8;i++)efx(f.x+(Math.random()-.5)*40,PISO-Math.random()*90,'hu');var bs=[80,190,300].map(function(q){return Math.max(50,Math.min(ANCHO-50,o.x+(Math.random()<.5?-1:1)*q*.55))});f.x=bs[0];if(f.ds===3||f.sel)f.cop=[bs[1],o.x*2-bs[0]].map(function(x){return Math.max(44,Math.min(ANCHO-44,x))})}
if(k==='e3'&&f.t===20){PRO.push({f:f,k:'sel',x:o.cop.length?o.x:o.x,y:PISO-190,vx:0,vy:8,d:13,es:3,t:0})}
if(k==='gr'&&f.t===22){so('bum');TEM=10}
if(a.b&&f.t>=a.a&&f.t<=a.b&&!f.gol){var c=caja(f,a),q=cuerpo(o);if(o.cop.length&&!f.ia)o.cop=o.cop.filter(function(x){var z=[x-14,PISO-96,28,96];if(toca(c,z)){f.gol=1;so('aire');for(var i=0;i<6;i++)efx(x+(Math.random()-.5)*30,PISO-Math.random()*90,'hu');return false}return true});if(!f.gol&&toca(c,q)){var hx=Math.max(c[0],Math.min(c[0]+c[2],o.x-f.d*8)),hy=Math.max(q[1]+8,Math.min(q[1]+q[3]-6,c[1]+c[3]/2));if(recibe(o,f,a,hx,hy,a.es))f.gol=1}}
if(f.t>=to&&f.y===0||f.t>=to&&k==='e2'){f.a=null;pon(f,f.y<0?'s':'q')}else if(a.ai&&f.y===0){f.a=null;pon(f,'q')}}
if(f.s==='s'&&f.qa&&f.vy>.5&&Math.abs(o.x-f.x)<80){f.qa=0;ata(f,Math.random()<.5?'jp':'jk')}
if(f.s==='h'){if(f.t>f.st){pon(f,'q');f.pi=0}}if(f.s==='b'){if(f.t>f.st)pon(f,'q')}if(f.s==='z'){f.vx=0;if(f.t>f.st)pon(f,'q')}
if(f.y<0||f.vy<0){f.y+=f.vy;f.vy+=f.s==='a'&&f.ak==='e2'&&f.t<44?0:.44;if(f.y>=0){f.y=0;f.vy=0;if(f.s==='f'){so('cae');TEM=Math.max(TEM,4);for(var j=0;j<6;j++)efx(f.x+(Math.random()-.5)*50,PISO-2,'hu');if(f.hp<=0||f.reb){f.s='x';f.t=0;f.vx=0;f.reb=0}else{f.reb=1;f.vy=-2.2;f.y=-.1}}else if(f.s==='s'){pon(f,'q');f.vx=0;f.qa=0}else if(f.s==='a'&&f.ak==='e1')f.vx=0}}
if(f.s==='x'&&f.hp>0&&f.t>26){pon(f,'q');f.inv=26;f.reb=0}
f.x+=f.vx;if(f.s==='h'||f.s==='b'||f.s==='q'||f.s==='g')f.vx*=.86;if(f.s==='x')f.vx*=.8;
/* no se atraviesan ni salen de la calle */
if(f.k!=='serv'&&f.y>-40&&o.y>-40&&o.s!=='f'&&o.s!=='x'&&f.s!=='f'&&f.s!=='x'){var m=(13*CH[f.k].g+(o.k==='serv'?26:13*CH[o.k].g)),dx=o.x-f.x;if(Math.abs(dx)<m){var em=(m-Math.abs(dx))/(o.k==='serv'?1:2),sg=dx>0||dx===0&&f.d>0?1:-1;f.x-=sg*em;if(o.k!=='serv')o.x+=sg*em}}
f.x=Math.max(CX+18,Math.min(CX+AN-18,f.x));f.x=Math.max(20,Math.min(ANCHO-20,f.x))}
function mundo(){MT++;var a=F[0],b=F[1];if(MOD==='intro'&&MT>(RONDA===1?96:76)){MOD='pelea';MT=0}
mueveF(a,b);mueveF(b,a);var m=(a.x+b.x)/2-AN/2;CX+=(Math.max(0,Math.min(ANCHO-AN,m))-CX)*.12;if(TEM>0)TEM*=.86;if(GRITO>0)GRITO--;if(AVISO&&--AVISO.n<0)AVISO=null;
PRO=PRO.filter(function(p){p.t++;p.x+=p.vx;if(p.vy!=null){p.y+=p.vy;p.vy+=p.k==='sel'?.5:.22}var o=p.f===a?b:a,R=(p.r||1)*13,z=p.k==='sel'?[p.x-34,p.y-30,68,60]:[p.x-R,p.y-R*.8,R*2,R*1.6];
for(var i=0;i<PRO.length;i++){var q=PRO[i];if(q!==p&&q.f!==p.f&&!q.m&&p.k!=='sel'&&q.k!=='sel'&&Math.abs(q.x-p.x)<16&&Math.abs(q.y-p.y)<26){q.m=p.m=1;chis(p.x,p.y,14);so('bl')}}if(p.m)return false;
if(p.k==='sel'){if(p.y>PISO-34){so('e3');TEM=12;for(i=0;i<12;i++)efx(p.x+(Math.random()-.5)*90,PISO-2,'hu');FX.push({k:'sello',x:p.x,y:PISO-2,t:0});if(o.y>-50&&Math.abs(o.x-p.x)<52||o.cop.length)recibe(o,p.f,{d:p.d,s:44,e:1,z:'P'},o.x,PISO-70,3);return false}return true}
if(p.k==='bom'){if(p.y>PISO-6){p.y=PISO-6;p.vy=-2;p.vx*=.5}if(p.t>62||toca(z,cuerpo(o))){so('bum');TEM=8;efx(p.x,p.y-14,'exp');if(Math.abs(o.x-p.x)<46&&o.y>-60)recibe(o,p.f,{d:p.d,s:24,e:5,z:'P'},p.x,p.y-20);return false}return true}
if(toca(z,cuerpo(o))&&o.inv<=0&&o.s!=='f'&&o.s!=='x'){recibe(o,p.f,{d:p.d,s:p.k==='nub'?26:20,e:4,z:'P'},p.x+p.vx*2,p.y,p.es);return false}if(o.cop.length&&p.es!=null&&o.ia){var n0=o.cop.length;o.cop=o.cop.filter(function(x){return Math.abs(x-p.x)>16});if(o.cop.length<n0){chis(p.x,p.y,10,'#7ae8d4');return false}}return p.x>CX-40&&p.x<CX+AN+40});
FX=FX.filter(function(f){f.t++;if(f.k==='c'){f.x+=f.vx;f.y+=f.vy;f.vy+=.2;return f.t<f.n}return f.t<(f.k==='sello'?60:f.k==='exp'?24:16)});
if(MOD==='pelea'){if(++TF>=(BONO?60:52)){TF=0;T0--;if(T0<=10&&T0>0)so('tic');if(T0<=0){MOD='ko';MT=0;if(BONO){}else{var g=a.hp/a.mx>=b.hp/b.mx?a:b;g.gan=1;VIC[g.ia?1:0]++}TIEMPO=1;so('gong')}}}
if(MOD==='ko'){if(MT===70){var g=F.find(function(f){return f.gan});if(g&&g.s!=='f'&&g.y===0){pon(g,'v');g.a=null}}if(MT>190){TIEMPO=0;sigue()}}}
var TIEMPO=0;
function sigue(){if(BONO){BONO=0;PUNTOS+=F[1].hp<=0?20000:5000;vaMapa();return}if(VIC[0]>=2){frase();return}if(VIC[1]>=2){ESC='cont';MT=0;musica(null);return}RONDA++;ronda()}
/* ---- Dibujo de los luchadores ---- */
function mez(a,b,t){return a.map(function(v,i){return v+(b[i]-v)*t})}
function posde(f){var s=f.s,t=f.t;if(s==='a'){var u=0;for(var i=0;i<f.a.c.length;i++){u+=f.a.c[i][1];if(f.t<u){var n=f.a.c[i][0];if(n==='m1'&&t>>2&1)n='m2';return PO[n]}}return PO.q1}if(s==='c'){var q=(f.vx*f.d>0?t:-t+4000)/6;return mez(PO['c'+((q|0)%4+1)],PO['c'+(((q|0)+1)%4+1)],q%1)}if(s==='g')return PO.ag;if(s==='s')return f.vy<-3||t<4?PO.sa:PO.sf;if(s==='b')return f.ag?PO.bb:PO.bl;if(s==='h')return f.ag?PO.h3:f.lo?PO.h2:PO.h1;if(s==='f')return PO[f.vy<0?'f1':'f2'];if(s==='x')return f.hp>0&&t>18?PO.ag:PO.f2;if(s==='v')return PO[t>>4&1?'v1':'v2'];if(s==='z')return mez(PO.z1,PO.z2,.5+Math.sin(t*.12)*.5);if(f.cub&&f.y===0&&f.vx===0&&!f.ia)return PO.q1;return mez(PO.q1,PO.q2,.5+Math.sin((TT+(f.ia?20:0))*.13*(CH[f.k].vi||1))*.5)}
function dibF(f,o){if(f.k==='serv'){servidor(f);return}var q=posde(f),v=f.s==='a'||f.s==='h'||f.s==='b'?.62:.34;f.pose=mez(f.pose,q,v);var d=f.d,op={e:f.s==='h'||f.s==='f'?1:f.s==='x'||f.s==='z'?2:f.s==='a'&&f.a.es!=null?3:0,go:f.car>24},pi=f.s==='a'&&f.ak==='e2'&&f.t>4&&f.t<46;if(f.te>0&&f.te>>1&1)op.bl=1;if(f.car>26&&FRENO>0&&FRENO%4<2)op.bl=1;
if(f.k==='nie'&&!f.rev)op.ti=[150,165,190];if(f.rev>0&&f.ds===0)op.ti=(TT>>3&1)?null:[90,255,140];if(f.inv>0&&TT>>1&1&&!f.a)return;var im=figura(f.k,f.pose,op),sx=pi&&(f.t>>2)%2?-d:d,xx=f.x-CX+(FRENO>0&&f.s==='h'?(TT&2?2:-2):0);X.fillStyle='rgba(0,0,0,.36)';var w=30*CH[f.k].g*(1+f.y*.004);X.beginPath();X.ellipse(xx,PISO+2,w,4,0,0,7);X.fill();
f.cop.forEach(function(x,i){X.save();X.globalAlpha=.82;X.translate(Math.round(x-CX+Math.sin(TT*.2+i)*2),PISO);X.scale(x<o.x?1:-1,1);X.drawImage(im,-OX,-OY);X.restore()});
if(f.k==='nie'&&!f.rev){X.globalAlpha=.55+Math.sin(TT*.1)*.2}X.save();X.translate(Math.round(xx),Math.round(PISO+f.y));X.scale(sx,1);if(f.s==='a'&&(f.ak==='e1'||f.ak==='em')&&!CALMA){X.globalAlpha=.3;X.drawImage(im,-OX-10,-OY+8);X.globalAlpha=1}X.drawImage(im,-OX,-OY);X.restore();X.globalAlpha=1;
if(f.k==='nie'&&!f.rev)for(var i=0;i<6;i++){X.fillStyle='rgba(190,205,225,.28)';X.beginPath();X.ellipse(xx+Math.sin(TT*.03+i*1.7)*34,PISO-18-i*15+Math.cos(TT*.05+i)*5,24,9,0,0,7);X.fill()}
if(f.rev>0&&f.ds===0)['medido','con datos','sin misterio'].forEach(function(s,i){var y=PISO-92+i*30,x=xx-f.d*-30;rr('rgba(4,40,14,.85)',x,y-3,ancho(s)+6,12);txt(X,s,x+3,y,'#8dff9a');rr('#8dff9a',x-10,y+2,10,1)});
if(f.k==='uni'&&!f.abi&&(f.s==='b'||f.cub)){X.strokeStyle='#ffd23a';X.lineWidth=2;X.beginPath();X.arc(xx+f.d*16,PISO-54,42,-1.2,1.2,false);if(f.d<0){X.beginPath();X.arc(xx+f.d*16,PISO-54,42,1.94,4.34)}X.stroke()}
if(f.s==='z')for(i=0;i<4;i++){var a=TT*.12+i*1.57;txt(X,'*',xx+Math.cos(a)*18-2,PISO-116+Math.sin(a)*5,'#ffe04a',1)}
if(f.sel){f.sel.forEach(function(s,i){if(!s)return;var a=TT*.03+i*1.57,x=xx+Math.cos(a)*42,y=PISO-64+Math.sin(a)*22,on=f.sel.indexOf(1)===i;rr('#000',x-7,y-7,14,14);rr(on?['#ff4a2a','#ffd23a'][TT>>3&1]:'#7a7260',x-6,y-6,12,12);txt(X,i+1,x,y-3,'#000',1,1)})}}
function servidor(f){var x=f.x-CX|0,k=1-f.hp/f.mx,s=f.car>20?(TT&2?2:-2):0;X.fillStyle='rgba(0,0,0,.4)';X.fillRect(x-34,PISO,68,4);X.save();X.translate(x+s,PISO);X.rotate(k*.06*(f.hp>0?1:4));rr('#0c0e14',-28,-120,56,120);rr('#4a5468',-26,-118,52,116);rr('#8a96ae',-26,-118,4,116);for(var i=0;i<9;i++){var rt=i/9<k;rr(rt?'#0a0a0c':'#242a38',-20,-113+i*12,42,10);if(rt){rr('#ff8a1c',-18+(TT*7+i*13)%36,-111+i*12+(TT%5),2,2)}else{for(var j=0;j<5;j++)rr('#10131a',-6+j*5,-111+i*12,3,6);rr((TT>>3)+i&1?'#ff4a2a':'#ffd23a',-17,-109+i*12,3,3)}}rr('#ffe89a',-22,-8,44,8);txt(X,'desde 2009',0,-8,'#2a1a08',1,1);X.restore()}
function dibP(p){var x=p.x-CX,y=p.y,t=TT;if(p.k==='inv'){X.save();X.translate(x,y);if(!CALMA){[3,2,1].forEach(function(i){X.fillStyle='rgba(141,255,154,'+.12*(4-i)+')';X.fillRect(-10-p.vx*i*2,-12+i,20,24-i*2)})}X.rotate(Math.sin(t*.4)*.2);rr('#0a2a12',-12,-15,24,30);rr('#f2ffe8',-11,-14,22,28);rr('#2a8a3a',-11,-14,22,5);for(var i=0;i<5;i++){rr('#2a8a3a',-9,-7+i*4,2,2);rr('#5a7a62',-5,-7+i*4,[12,9,13,7,11][i],2)}X.restore()}
if(p.k==='nub'){X.globalAlpha=.85;[[0,0,16],[-13,4,11],[13,4,12],[4,-9,11]].forEach(function(q,i){bol(X,x+q[0],y+q[1]+Math.sin(t*.2+i)*2,q[2],q[2]*.85,CH.nie.piel)});X.globalAlpha=1;txt(X,'mmm...',x,y-3,'#1a2030',1,1)}
if(p.k==='onda'){X.strokeStyle='#7ae8d4';X.lineWidth=3;for(i=0;i<3;i++){X.beginPath();X.arc(x-p.vx*3*i,y,8+i*4+(t%6),p.vx>0?-1:2.1,p.vx>0?1:4.2);X.stroke()}txt(X,'¿aló?',x,y-26,'#dffff8',1,1,'#0a2e40')}
if(p.k==='pie'){X.save();X.translate(x,y);X.rotate(t*.2);bol(X,0,0,13,11,CH.mon.gu);X.restore()}
if(p.k==='bom'){bol(X,x,y,10,10,t3('#0c0a10 #2a2434 #8a80a4'));rr(t>>1&1?'#fff6a0':'#ff5a1c',x-2,y-15,5,5)}
if(p.k==='sel'){rr('#3a1408',x-9,y-44,18,26);rr('#8a3a18',x-6,y-44,8,26);rr('#3a1408',x-34,y-20,68,32);rr('#c8281c',x-32,y-18,64,28);rr('#ff8a6a',x-32,y-18,64,4);txt(X,'POR ESCRITO',x,y-9,'#fff2b0',1,1)}}
function dibX(f){var x=f.x-CX,y=f.y,t=f.t;if(f.k==='c'){rr(f.c,x|0,y|0,t<6?3:2,t<6?3:2);return}if(f.k==='hu'){X.fillStyle='rgba(220,210,190,'+(.6-t/28)+')';X.beginPath();X.arc(x,y-t*.7,3+t*.5,0,7);X.fill();return}
if(f.k==='sello'){X.globalAlpha=Math.max(0,1-t/60);X.strokeStyle='#c8281c';X.lineWidth=2;X.strokeRect(x-34,y+4,68,12);txt(X,'POR ESCRITO',x,y+6,'#c8281c',1,1);X.globalAlpha=1;return}
if(f.k==='exp'){var r=8+t*2.2;[['#fff',.5],['#ffe04a',.75],['#ff8a1c',1]].reverse().forEach(function(q){X.globalAlpha=Math.max(0,1-t/24);X.fillStyle=q[0];X.beginPath();for(var i=0;i<14;i++){var a=i/14*6.28,R=r*q[1]*(i%2?1:.66);X.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)}X.fill()});X.globalAlpha=1;return}
var g=f.k==='G',c=f.k==='bl'?['#fff','#8ac8ff','#2a6ad8']:['#fff','#ffe86a','#ff7a1c'],R=(g?26:16)*Math.min(1,.5+t*.18);if(t>11)return;for(var j=2;j>=0;j--){X.fillStyle=c[j];X.beginPath();var n=g?9:7;for(var i=0;i<n*2;i++){var a=i/n*3.1416+t*.05,q=R*(1-j*-.12-.12*(2-j)-.1*(2-j))*(i%2?.38:1);X.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}X.fill()}}
function pers3(s,x,y,c,e,al){txt(X,s,x+e,y+e,'#000',e,al);txt(X,s,x,y,c,e,al)}
function hud(){var a=F[0],b=F[1],W0=146;[[a,184,-1],[b,200,1]].forEach(function(q){var f=q[0],x=q[2]<0?q[1]-W0:q[1];rr('#fff',x-1,15,W0+2,12);rr('#7a0c08',x,16,W0,10);var k=function(v,c,h){var w=Math.max(0,Math.round(W0*v/f.mx));rr(c,q[2]<0?q[1]-w:q[1],16,w,h||10)};k(f.ro,'#ff3a1c');k(f.hp,f.hp/f.mx<.25&&TT>>2&1?'#ff8a1c':'#ffd41c');k(f.hp,'#fff48a',3);pers3(CH[f.k].n,q[2]<0?38:346,30,'#fff',1,q[2]<0?0:2);for(var i=0;i<2;i++)if(!BONO){var vx=q[2]<0?q[1]-8-i*12:q[1]+i*12-1;rr('#000',vx,30,10,8);rr(VIC[q[2]<0?0:1]>i?'#ffd41c':'#3a3a4a',vx+1,31,8,6)}});
rr('#000',183,12,18,16);txt(X,'KO',192,16,MOD==='ko'&&TT>>2&1?'#fff':'#ff3a1c',1,1);pers3(('0'+Math.max(0,T0)).slice(-2),192,40,T0<11?'#ff5a3a':'#fff',2,1);txt(X,('00000'+(PUNTOS|0)).slice(-6),38,4,'#ffe89a');txt(X,D0.exp.length>RIVAL?D0.exp[RIVAL].o.toUpperCase():'PRODUCCIÓN',346,4,'#ffe89a',1,2);
[a,b].forEach(function(f,i){if(f.co>1&&f.ct>0)pers3(f.co+' GOLPES',i?376:8,64,'#ffe04a',2,i?2:0)});
if(AVISO){var y=84-Math.max(0,AVISO.n-78)*2,e=ancho(AVISO.t,2)<370?2:1;rr('rgba(4,30,12,.8)',0,y-6,AN,e*12+4);txt(X,AVISO.t,192,y,'#8dff9a',e,1,'#04200c')}
if(MOD==='intro'){var t=MT;if(t>10&&t<54)pers3(BONO?'BONO':RONDA>2?'RONDA FINAL':'RONDA '+RONDA,192,84,'#ffe04a',3,1);if(t===12)so('gong');if(t>=54){var g=t<60?5:4;pers3('¡PELEEN!',192,82,'#ff4a2a',g,1);if(t===54)so('voz')}}
if(MOD==='ko'&&MT<120&&MT>4){pers3(TIEMPO?'¡TIEMPO!':BONO?'¡LIMPIO!':'K.O.',192,80,'#ff4a2a',TIEMPO||BONO?4:6,1)}if(MOD==='ko'&&MT>=120&&!BONO){var w=F.find(function(f){return f.gan});if(w)pers3(w.ia?'GANA '+CH[w.k].n:w.hp===w.mx?'¡PERFECTO!':'GANAS',192,84,'#ffe04a',3,1)}
/* pista del rival, siempre a la vista */if(MOD==='pelea'||MOD==='intro'){var tr=BONO?D0.lidera[3].t+' Desarma lo que sobra.':CH[b.k].tr;if(b.sel){i=b.sel.indexOf(1);tr=i<0?'Sin sellos. Ahora sí.':'Sello '+(i+1)+': '+ESP[i]}else if(!BONO&&b.ds<4&&(b.rev||b.abi||b.rot||b.ds===3&&!b.cop.length))tr=b.ds===3?'Atento: va a multiplicarse otra vez.':'¡Abierto! Dale con todo.';else if(!BONO&&b.ds<4)tr+=' ['+(TACT?'botón '+(b.ds+1):'QWER'[b.ds])+']';var an=ancho(tr)+12;rr('rgba(0,0,0,.62)',192-an/2,AL-13,an,13);txt(X,tr,192,AL-10,'#fff2b0',1,1)}}
function pelea(){var s=CALMA?0:(Math.random()-.5)*TEM;X.save();X.translate(0,s|0);calle(BONO?3:RIVAL,CX);PRO.forEach(function(p){if(p.k==='sel')dibP(p)});var a=F[0],b=F[1],o=a.s==='h'||a.s==='f'||b.s==='a'?[a,b]:[b,a];o.forEach(function(f){dibF(f,f===a?b:a)});PRO.forEach(function(p){if(p.k!=='sel')dibP(p)});FX.forEach(dibX);X.restore();hud()}
/* ---- Retratos y pantallas ---- */
function retrato(k,x,y,w,h,e,d){X.save();X.beginPath();X.rect(x,y,w,h);X.clip();var g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#1c2a6a');g.addColorStop(1,'#6a1c3a');X.fillStyle=g;X.fillRect(x,y,w,h);var c=LX,r=h*.27;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,230,190);c.translate(115,95);var H=CH[k];cap(c,-r*1.7*Math.min(1.2,H.g),r*2.6,r*.9,r*1.7*Math.min(1.2,H.g),r*2.6,r*.9,H.tor);cap(c,0,r*.6,r*.5,0,r*1.7,r*.55,H.piel);CAB[k](c,r,e);if(e===2){c.fillStyle='rgba(120,20,60,.75)';c.beginPath();c.ellipse(r*.66,-r*.05,r*.3,r*.22,0,0,7);c.fill();c.fillStyle='#fff';c.save();c.translate(-r*.4,-r*.9);c.rotate(-.4);c.fillRect(-r*.4,-r*.12,r*.8,r*.24);c.restore();c.fillStyle='#c8281c';c.fillRect(r*.2,r*.6,r*.12,r*.5)}puntos(c,230,190,{});X.translate(x+w/2,y+h*.5);X.scale(d||1,1);X.drawImage(LI,-115,-95);X.restore();X.strokeStyle='#ffd23a';X.lineWidth=2;X.strokeRect(x+1,y+1,w-2,h-2)}
var ESC='titulo',SIG=0,LOC=null,FRA='',OPC=0;
function titulo(){var t=MT;rr('#0a0a1c',0,0,AN,AL);for(var i=0;i<14;i++){X.fillStyle=i%2?'#12123a':'#0e0e2c';X.beginPath();X.moveTo(192,96);var a=i/14*6.283+t*.002;X.lineTo(192+Math.cos(a)*400,96+Math.sin(a)*400);X.lineTo(192+Math.cos(a+.45)*400,96+Math.sin(a+.45)*400);X.fill()}
if(t<60){var k=Math.min(1,t/30),p=t<34?PO.P0:PO.P1;X.drawImage(figura('yo',p),60-OX+k*50,190-OY);X.save();X.translate(330-k*50,190);X.scale(-1,1);X.drawImage(figura('uni',t<34?PO.q1:PO.h1,{e:t<34?0:1}),-OX,-OY);X.restore();if(t===34){so('P');TEM=10}if(t>34&&t<40)rr('#fff',0,0,AN,AL);return}
var z=Math.max(1,3-(t-60)*.14),y=26;X.save();X.translate(192,58);X.scale(z,z);X.translate(-192,-58);[['BARRIO TECH',192,y,5]].forEach(function(q){txt(X,q[0],q[1]+4,q[2]+4,'#3a0804',q[3],1);txt(X,q[0],q[1]+2,q[2]+2,'#ff8a1c',q[3],1);txt(X,q[0],q[1],q[2],'#c8281c',q[3],1);X.save();X.beginPath();X.rect(0,q[2],AN,16);X.clip();txt(X,q[0],q[1],q[2],'#ff5a3a',q[3],1);X.restore()});for(i=0;i<2;i++){rr('#000',176+i*18,68,14,42);rr('#ffd23a',178+i*18,70,10,38);rr('#fff6b0',178+i*18,70,3,38)}rr('#ffd23a',168,66,48,5);rr('#ffd23a',168,107,48,5);X.restore();
if(t<84)return;pers3('EL GUERRERO DEL BACKLOG',192,118,'#ffe89a',1,1);pers3(D0.nom,192,134,'#fff',2,1);txt(X,D0.rol,192,154,'#9ab4ff',1,1);
if(ESC==='titulo'){if(t>>5&1)pers3(TACT?'TOCA PARA EMPEZAR':'PRESIONA ENTER',192,178,'#ffe04a',1,1)}else ['Practicante','Con experiencia','Viernes 5 p. m.'].forEach(function(o,i){txt(X,(i===OPC?'► ':'  ')+o,150,168+i*13,i===OPC?'#ffe04a':'#8a86b0')});txt(X,'Homenaje a Street Fighter II, 1991. Sin relación con la marca.',192,211,'#6a6894',1,1)}
function como(){rr('#0c0c24',0,0,AN,AL);pers3('CUATRO FORMAS DE TRABAJAR',192,8,'#ffe04a',2,1);D0.modos.forEach(function(m,i){var y=32+i*39,x=8;rr('#1a1a44',x,y,368,36);rr('#c8281c',x,y,4,36);var ps=[PO.i1,PO.d2,PO.m1,PO.s1][i];X.save();X.beginPath();X.rect(x+4,y,46,36);X.clip();var im=figura('yo',ps);X.drawImage(im,50,38,130,134,x-2,y-4,54,54);X.restore();txt(X,m.t,x+56,y+5,'#fff');txt(X,TACT?'Botón '+(i+1):['↓↘→ + puño','→↓↘ + puño','↓↙← + patada','↓↙← + puño'][i].replace(/[↓↘→↙←]/g,'').trim(),0,-20,'#fff');var ds=[['d','f','r'],['r','d','f'],['d','b','l'],['d','b','l']][i];if(!TACT){ds.forEach(function(q,j){flecha(x+64+j*14,y+24,q)});txt(X,'+ '+['puño','puño','patada','puño'][i],x+102,y+20,'#ffe04a');txt(X,'o tecla '+'QWER'[i],x+150,y+20,'#8a86b0')}else txt(X,'Botón '+(i+1),x+56,y+20,'#ffe04a');txt(X,['proyectil que mide','doble golpe que sube','cinco golpes que avanzan','cae del cielo'][i],x+362,y+20,'#9ab4ff',1,2)});
txt(X,TACT?'Atrás para cubrirte. P y K débiles, y encadena con los fuertes.':'A S puños, Z X patadas. Atrás para cubrirte. Débil + fuerte = combo.',192,193,'#fff',1,1);txt(X,D0.lidera[2].t+' '+'Por eso el combo va de débil a fuerte.',192,205,'#8dff9a',1,1);if(TT>>4&1)txt(X,TACT?'Toca para seguir':'Enter para seguir',192,215,'#ffe04a',1,1)}
function flecha(x,y,q){var a={r:0,f:45,d:90,b:135,l:180}[q]*RAD;X.save();X.translate(x,y);X.rotate(a);rr('#ffe04a',-5,-1,7,3);X.fillStyle='#ffe04a';X.beginPath();X.moveTo(6,.5);X.lineTo(0,-5);X.lineTo(0,6);X.fill();X.restore()}
/* El recorrido: una línea de metro con la trayectoria */
var TREN=0;
function mapa(){var n=D0.exp.length+1,sx=function(i){return 40+i*(304/(n-1))},sy=function(i){return 84+Math.sin(i*1.3)*16};rr('#0c1430',0,0,AN,AL);X.fillStyle='#142448';X.beginPath();X.moveTo(0,130);for(var a=0;a<=AN;a+=8)X.lineTo(a,56+Math.sin(a*.02)*14+Math.sin(a*.05)*6);X.lineTo(AN,130);X.fill();for(a=0;a<70;a++)rr(a%4?'#ffc860':'#fff',(a*67)%AN,66+(a*29)%60,1,1);X.strokeStyle='#000';X.lineWidth=8;var li=function(){X.beginPath();for(var i=0;i<=(n-1)*10;i++)X.lineTo(sx(i/10),sy(i/10));X.stroke()};li();X.strokeStyle='#3a9a4a';X.lineWidth=5;li();
for(var i=0;i<n;i++){var h=i<RIVAL,x=sx(i),y=sy(i);X.fillStyle='#000';X.beginPath();X.arc(x,y,8,0,7);X.fill();X.fillStyle=h?'#ffd23a':i===RIVAL&&TT>>3&1?'#ff4a2a':'#fff';X.beginPath();X.arc(x,y,6,0,7);X.fill();var na=i<n-1?D0.exp[i].o.split(' / ')[0]:'Producción';txt(X,na,x,y+(i%2?13:-20),'#fff',1,1,'#000');txt(X,i<n-1?D0.exp[i].a:'hoy',x,y+(i%2?24:-31),'#8ab0e8',1,1)}
TREN+=(RIVAL-TREN)*.045;var tx=sx(TREN),ty=sy(TREN);rr('#000',tx-15,ty-7,30,13);rr('#e8ecf0',tx-14,ty-6,28,11);rr('#2a9a4a',tx-14,ty+1,28,2);for(i=0;i<4;i++)rr('#1c3a5a',tx-12+i*7,ty-4,5,4);
pers3('LA GIRA',192,8,'#ffe04a',2,1);var e=D0.exp[RIVAL];rr('#1a1a44',8,136,368,54);rr('#c8281c',8,136,368,2);if(e){txt(X,e.o+' · '+e.p,16,143,'#ffe04a');parte(e.r,350).slice(0,3).forEach(function(l,i){txt(X,l,16,155+i*11,'#fff')})}else{txt(X,'Última parada',16,143,'#ffe04a');parte('Lo que se construyó durante años, todo junto y sin dueño.',350).forEach(function(l,i){txt(X,l,16,155+i*11,'#fff')})}txt(X,'Los rivales son problemas de cualquier equipo, no de una empresa.',192,196,'#6a6894',1,1);if(MT>30&&TT>>4&1)txt(X,TACT?'Toca para pelear':'Enter para pelear',192,210,'#ffe04a',1,1)}
function vs(){var k=RIV[RIVAL],t=MT;rr('#0c0c24',0,0,AN,AL);for(var i=0;i<20;i++)rr(i%2?'#14143a':'#1a1a4a',(i*40-t*6)%440-40+(i%3)*9,i*12,90,5);var z=Math.min(1,t/14);retrato('yo',-150+z*174,30,130,116,0,1);retrato(k,AN+20-z*174,30,130,116,0,-1);if(t>14){pers3('VS',192,70,'#ff4a2a',5,1)}pers3(CH.yo.n,89,154,'#fff',1,1);pers3(CH[k].n,295,154,'#ffe04a',1,1);parte(CH[k].q,190).forEach(function(l,i){txt(X,l,295,168+i*11,'#ff9a80',1,1)});parte(CH[k].tr,360).forEach(function(l,i){txt(X,l,192,194+i*12,'#8dff9a',1,1)});if(t===14)so('P');if(t>150||t>20&&SIG){ESC='pelea';RONDA=1;VIC=[0,0];ronda();musica(MU[RIVAL===5?2:RIVAL%2])}}
function frase(){ESC='frase';MT=0;musica(null);so('claro')}
function victoria(){var i=RIVAL,k=RIV[i],m=i<4?D0.modos[i]:i===4?D0.lidera[0]:{t:'Por partes, y en orden.',d:D0.lead};rr('#120a1c',0,0,AN,AL);retrato('yo',14,14,120,104,3,1);retrato(k,250,14,120,104,2,-1);pers3('GANAS',192,52,'#ffe04a',2,1);rr('#1a1a44',8,126,368,62);X.strokeStyle='#ffd23a';X.strokeRect(8.5,126.5,367,61);var L=[[m.t,'#ffe04a']].concat(parte('«'+m.d+'»',350).map(function(l){return[l,'#fff']})),n=MT*1.4|0;L.slice(0,4).forEach(function(l,j){if(n>0)txt(X,l[0].slice(0,n),16,133+j*13,l[1]);n-=l[0].length});var P=D0.calles[i]||[];if(P.length)txt(X,parte('En esta calle: '+P.map(function(p){return p[1]}).join(', ')+'.',372)[0],192,195,'#8ab0e8',1,1);if(MT>40){txt(X,(OPC===0?'► ':'  ')+'Seguir la gira',60,209,OPC===0?'#ffe04a':'#8a86b0');if(P.length)txt(X,(OPC===1?'► ':'  ')+'Ver los carteles',220,209,OPC===1?'#ffe04a':'#8a86b0')}
if(MT>30&&(N2.l||N2.r)&&P.length){OPC^=1;so('menu')}if(MT>40&&SIG){if(OPC===1&&P.length){ESC='cartel';OPC=0;MT=0;so('ok')}else avanza()}}
/* Cartelera: los proyectos de esta calle, para abrirlos */
function cartel(){var P=D0.calles[RIVAL],C=haceCalle(RIVAL);rr('#120a1c',0,0,AN,AL);pers3('CARTELERA',192,8,'#ffe04a',2,1);P.forEach(function(p,i){var y=34+i*(160/Math.max(4,P.length)),on=i===OPC;if(on)rr('#c8281c',150,y-3,226,12);txt(X,(on?'► ':'')+p[1],156,y,on?'#fff':'#8a86b0')});var q=C.po[OPC];if(q)X.drawImage(C.ce,q.x,q.y,q.w,q.h,10,36,130,130*q.h/q.w);parte(P[OPC][3]||'',360).slice(0,2).forEach(function(l,i){txt(X,l,14,184+i*11,'#cfd8f0')});txt(X,TACT?'Toca para abrir · PAUSA: seguir la gira':'Enter: abrir · Esc: seguir la gira',192,211,'#ffe04a',1,1);if(N2.d||N2.u){OPC=(OPC+(N2.d?1:P.length-1))%P.length;so('menu')}if(SIG&&MT>10){so('ok');location.hash='#caso-'+P[OPC][0]}if(N2.esc)avanza()}
function avanza(){so('ok');OPC=0;RIVAL++;guardar('nivel',RIVAL);if(RIVAL>=RIV.length){RIVAL=5;ESC='final';MT=0;guardar('nivel',0);return}if(RIVAL===3){BONO=1;ESC='pelea';RONDA=1;VIC=[0,0];CH.serv.hp=150;ronda();musica(MU[1]);return}vaMapa()}
function vaMapa(){ESC='mapa';MT=0;musica(MU[0])}
function continuar(){rr('#0c0408',0,0,AN,AL);retrato('yo',132,20,120,104,2,1);var n=9-(MT/60|0);if(MT%60===0&&n>=0)so('conteo');pers3('¿CONTINUAR?',192,134,'#ffe04a',2,1);pers3(Math.max(0,n),192,154,'#ff4a2a',4,1);parte('Pista: '+(CH[RIV[RIVAL]].sel?'':CH[RIV[RIVAL]].tr),360).forEach(function(l,i){txt(X,l,192,190+i*11,'#8dff9a',1,1)});if(MT>16&&SIG){so('ok');ESC='pelea';RONDA=1;VIC=[0,0];ronda();musica(MU[RIVAL===5?2:RIVAL%2])}if(n<0){ESC='titulo';MT=61}}
function final(){var t=MT;calle(0,60+Math.sin(t*.004)*40);GRITO=3;X.fillStyle='rgba(6,4,20,.55)';X.fillRect(0,0,AN,AL);X.drawImage(figura('yo',PO[t>>4&1?'v1':'v2'],{e:0}),60-OX,204-OY);var L=parte('El Monolito cayó por partes. La gira terminó, y mañana hay otra.\n\nEso hace '+D0.nom+'. '+D0.lead+'\n\n'+D0.contacto,246),n=t*1.2|0;L.forEach(function(l,i){if(n>0)txt(X,l.slice(0,n),124,20+i*12,'#fff',1,0,'#000');n-=l.length});if(t===1){so('claro');musica(MU[0])}if(n>0||SIG)$('#fin').hidden=false}
var N2={},TACT=matchMedia('(pointer:coarse)').matches,PAL={a:0,x:0,y:0};
function paso(){N2={};for(var k in N)N2[k]=1;SIG=N.ok||N.p||N.P||N.k||N.K||N.toque;if(N.e0||N.e1||N.e2||N.e3)SIG=SIG||ESC!=='pelea';if(ESC==='pelea'){if(PAUSA){if(N.esc||SIG){PAUSA=0;so('menu')}return}if(N.esc){PAUSA=1;so('menu');suelta();return}mundo();return}MT++;PASOS++;
if(ESC==='titulo'){if(SIG&&MT>60){ESC='dificultad';OPC=1;so('ok');SIG=0}else if(SIG)MT=61}else if(ESC==='dificultad'){if(N.u||N.d){OPC=(OPC+(N.d?1:2))%3;so('menu')}if(N.esc)ESC='titulo';if(SIG){DIFI=OPC;so('ok');ESC='como';OPC=0;MT=0;musica(MU[0])}}else if(ESC==='como'){if(SIG&&MT>8){so('ok');RIVAL=0;TREN=0;PUNTOS=0;vaMapa()}}else if(ESC==='mapa'){if(SIG&&MT>14){so('ok');ESC='vs';MT=0}}}
var PAUSA=0,PASOS=0,PV=-1;
function pinta(){if(ESC==='pelea'){pelea();if(PAUSA){X.fillStyle='rgba(4,4,20,.8)';X.fillRect(0,0,AN,AL);pers3('PAUSA',192,40,'#ffe04a',3,1);D0.modos.forEach(function(m,i){txt(X,(TACT?i+1:'QWER'[i])+'  '+m.t,110,84+i*15,'#fff')});txt(X,'Toca un cartel de la calle para leer ese proyecto.',192,152,'#8ab0e8',1,1);txt(X,TACT?'Toca para seguir':'Esc para seguir',192,172,'#ffe04a',1,1)}return}
/* las pantallas con lógica propia corren una vez por paso */if(PASOS===PV&&ESC!=='titulo')return;PV=PASOS;({titulo:titulo,dificultad:titulo,como:como,mapa:mapa,vs:vs,frase:victoria,cartel:cartel,cont:continuar,final:final})[ESC]();N2={};SIG=0}
cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*AN,y=(e.clientY-r.top)/r.height*AL;
if(ESC==='pelea'){if(PAUSA){N.ok=1;return}if(e.pointerType==='mouse'||1){var C=haceCalle(BONO?3:RIVAL),p=C.po.find(function(q){return x+CX>q.x&&x+CX<q.x+q.w&&y>q.y&&y<q.y+q.h});if(p){PAUSA=1;suelta();location.hash='#caso-'+p.s}}return}
if(ESC==='dificultad'){var i=Math.floor((y-164)/13);if(i>=0&&i<3){OPC=i;N.toque=1}return}if(ESC==='frase'&&MT>40&&y>198){OPC=x>200&&(D0.calles[RIVAL]||[]).length?1:0;N.toque=1;return}if(ESC==='cartel'){var P=D0.calles[RIVAL],j=Math.floor((y-29)/(160/Math.max(4,P.length)));if(x>146&&j>=0&&j<P.length){OPC=j;N.toque=1}else if(y>200)N.esc=1;return}N.toque=1});
(function(){var b=$('#palo'),i=b.firstElementChild,id=null,m=function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/46,y=(e.clientY-r.top-r.height/2)/46,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}PAL.a=1;PAL.x=Math.abs(x)<.38?0:Math.sign(x);PAL.y=Math.abs(y)<.5?0:Math.sign(y);i.style.transform='translate('+x*34+'px,'+y*34+'px)';if(ESC!=='pelea'){['u','d','l','r'].forEach(function(k){var v={u:PAL.y<0,d:PAL.y>0,l:PAL.x<0,r:PAL.x>0}[k];if(!!FU.t[k]!==v)pone('t',k,v)})}};
b.addEventListener('pointerdown',function(e){e.preventDefault();despierta();id=e.pointerId;try{b.setPointerCapture(id)}catch(z){}m(e)});b.addEventListener('pointermove',function(e){if(e.pointerId===id)m(e)});['pointerup','pointercancel'].forEach(function(t){b.addEventListener(t,function(){id=null;PAL.a=PAL.x=PAL.y=0;['u','d','l','r'].forEach(function(k){pone('t',k,false)});i.style.transform=''})})})();
$('#otra').addEventListener('click',function(){$('#fin').hidden=true;ESC='titulo';MT=61;musica(null)});
CX=ANCHO/2-AN/2;haceCalle(0);
W.JUEGO={get F(){return F},get ESC(){return ESC},get MOD(){return MOD},get RIVAL(){return RIVAL},get VIC(){return VIC},get PRO(){return PRO},get MT(){return MT},get T0(){return T0},get BONO(){return BONO},pelea:function(i,d,b){DIFI=d==null?1:d;BONO=b?1:0;RIVAL=i;ESC='pelea';RONDA=1;VIC=[0,0];ronda()},final:function(){ESC='final';MT=0},frase:function(i){RIVAL=i;frase()},figura:figura,PO:PO,CH:CH,RIV:RIV};
arranca(paso,pinta);
`;

export default {
  slug: 'street-fighter-1991',
  title: 'Street Fighter II (1991)',
  lector: { m: 'over', s: ['#pan'], b: 'Volver a la pelea', css: '.cz.ov{background:#0c0c24!important;color:#e8ecff;font:15px/1.6 "Arial Narrow",Arial,Helvetica,sans-serif}.cz h2,.cz h3,.cz h4{color:#ffd23a}.cz a{color:#ff9a80}' },
  render(/** @type {Portfolio} */ p) {
    const exp = [...p.experience].reverse().map(j => ({
      o: j.org, p: j.period, a: (j.period.match(/\d{4}/) || [''])[0], r: `${j.roles[j.roles.length - 1].title} ${j.roles[j.roles.length - 1].desc}`,
      k: j.org.toLowerCase().split(/\s*\/\s*/),
    }));
    /* Seis calles: cada caso de empresa en la suya, y los proyectos repartidos por igual. */
    const calles = /** @type {string[][][]} */ ([[], [], [], [], [], []]);
    const sueltos = p.cases.filter(c => {
      const i = exp.findIndex(e => e.k.some(k => `${c.name} ${c.meta}`.toLowerCase().includes(k)));
      if (i < 0 || i > 5) return true;
      calles[i].push([c.slug, c.name, c.media.images[0].src, c.description]);
      return false;
    });
    [...p.projects.map(x => [x.slug, x.short, x.images[0].src, x.title]), ...sueltos.map(c => [c.slug, c.name, c.media.images[0].src, c.description])]
      .forEach(x => calles.reduce((a, b) => (b.length < a.length ? b : a)).push(x));
    const nota = (/** @type {{title:string,desc:string}} */ x) => ({ t: x.title, d: x.desc });
    const datos = {
      nom: p.profile.name, ap: p.profile.name.split(' ')[0].toUpperCase(), rol: p.profile.roleShort, lead: p.profile.lead, contacto: p.copy.contactBody,
      modos: p.waysOfWorking.map(nota), lidera: p.leadership.map(nota), exp: exp.map(({ o, p: q, a, r }) => ({ o, p: q, a, r })), calles,
    };
    return `${STYLE}<main>
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: el portafolio como un juego de peleas de 1991</h1>
<div id="caja"><div id="pan"><canvas id="c" width="384" height="224" role="group" aria-label="Barrio Tech II, juego de peleas: los rivales son problemas de equipo y los golpes son formas de trabajar. Todo el contenido también está en «Ver sin jugar».">${canvasList(p)}</canvas>
<div id="fin" hidden><a href="${esc(p.links.linkedin)}">LinkedIn</a><a href="${esc(p.links.github)}">GitHub</a><a href="#todo">Todo el portafolio</a><button type="button" id="otra">Jugar otra vez</button></div></div></div>
<div class="tac" aria-label="Controles"><div id="palo" role="img" aria-label="Palanca"><i></i></div><div class="bt"><button type="button" class="e" data-k="e0">1<br>Inventario</button><button type="button" class="e" data-k="e1">2<br>Opciones</button><button type="button" class="e" data-k="e2">3<br>Por partes</button><button type="button" class="e" data-k="e3">4<br>Escrito</button><button type="button" class="p" data-k="p" aria-label="Puño débil">P</button><button type="button" class="pp" data-k="P" aria-label="Puño fuerte">P+</button><button type="button" class="k" data-k="k" aria-label="Patada débil">K</button><button type="button" class="kk" data-k="K" aria-label="Patada fuerte">K+</button><button type="button" class="pz" data-k="esc">PAUSA</button></div></div>
<div class="pie"><a href="#todo">Ver sin jugar</a><button type="button" id="son"></button><a href="/versions/">Todas las versiones</a><small>Homenaje a Street Fighter II (1991), sin relación con la marca</small></div>
</main><script>(function(){var D0=${JSON.stringify(datos).replace(/</g, '\\u003c')},LETRA=${JSON.stringify(LETRA).replace(/</g, '\\u003c')};${SCRIPT}})();</script>`;
  },
};
