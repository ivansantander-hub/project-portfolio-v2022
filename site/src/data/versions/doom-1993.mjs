// @ts-check
/**
 * «DOOM» (id Software, diciembre de 1993), como homenaje: motor de rayos propio con alturas
 * por celda, 320 x 200 puntos, una sola paleta de 256 colores y sombras por tabla, como
 * entonces. El juego se llama PROD: producción está caída, cada sala es un sistema y las
 * pantallas de la pared son los casos. Al limpiar la sala, la pantalla vuelve a mostrar el
 * proyecto. Las armas y la armadura son las formas de trabajar, y morir es un «rollback».
 * Niveles, monstruos, texturas y música son propios.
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
body{--fondo:#0b0705;--tinta:#c9a27c;--letra:"Courier New",Courier,monospace}
#caja{background:radial-gradient(#2a120a,#0b0705 70%)}
.pie{background:#1a0f0a;border-top:2px solid #3b2417}
.tac{background:#1a0f0a;padding:10px 12px;gap:10px;align-items:center;justify-content:space-between;flex:1;min-height:210px}
.tac button{background:#4a4038;border:3px outset #7d6e60;color:#f0dcc0;font-weight:700;border-radius:4px}
.tac button.on{border-style:inset;background:#2c2520;color:#ffcf4a}
#palo{position:relative;width:150px;height:150px;border-radius:50%;background:#2c2520;border:3px inset #7d6e60;flex:none;touch-action:none}
#palo i{position:absolute;left:47px;top:47px;width:50px;height:50px;border-radius:50%;background:#8a1c10;border:3px outset #d3452c}
.der{display:grid;grid-template-columns:62px 92px;gap:8px}.der .f{grid-row:span 2;min-height:110px;background:#8a1c10;border-color:#d3452c;font-size:15px}
.der button{min-height:51px;font-size:13px}
#fin{position:absolute;left:0;right:0;bottom:4%;display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;padding:0 10px}
#fin a,#fin button{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;background:#4a1208;border:2px outset #b5402a;color:#ffd9a0;font:700 14px var(--letra);text-decoration:none;cursor:pointer}
</style>`;

const SCRIPT = String.raw`
var CLAVE='doom-1993-',PROP=4/3;
var TECLAS={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'sl',KeyD:'sr',ArrowLeft:'l',ArrowRight:'r',Space:'f',Ctrl:'f',KeyE:'e',Enter:'e',Tab:'m',KeyM:'m',Escape:'esc',KeyP:'esc',Digit1:'1',Digit2:'2',Digit3:'3',Digit4:'4',Digit5:'5',KeyQ:'q'};
var MANDO=['e','q','f','m','q','q','f','f','m','esc',null,null,'u','d','l','r'],ANALOGO=1;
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
var cv=$('#c'),X=cv.getContext('2d'),AN=320,AL=200,VH=168,FOC=160,HOR=84;
var IM=X.createImageData(AN,AL),PX=new Uint32Array(IM.data.buffer),ZB=new Float32Array(AN*VH);
/* ---- Paleta única y tabla de sombras ---- */
var PAL=[],LUZ=[],LUT=new Int16Array(32768).fill(-1);
(function(){var r=function(a,b,n){for(var i=0;i<n;i++){var t=i/(n-1);PAL.push([0,1,2].map(function(k){return Math.round(a[k]+(b[k]-a[k])*t)}))}};
r([0,0,0],[255,255,255],32);r([20,12,8],[196,140,92],32);r([28,0,0],[255,40,28],28);r([255,60,40],[255,200,180],8);r([60,24,0],[255,190,40],28);r([255,200,60],[255,252,200],8);
r([6,18,4],[116,220,84],28);r([2,8,30],[70,130,255],24);r([80,150,255],[220,240,255],8);r([18,22,20],[136,150,140],24);r([40,14,34],[236,130,190],16);r([44,30,20],[255,214,170],19);
while(PAL.length<255)PAL.push([0,0,0]);PAL.push([255,0,255]);})();
function cerca(r,g,b){r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;var k=(r>>3)<<10|(g>>3)<<5|b>>3;if(LUT[k]>=0)return LUT[k];var m=1e9,z=0;for(var i=0;i<255;i++){var p=PAL[i],a=p[0]-r,c=p[1]-g,d=p[2]-b,e=a*a*.32+c*c*.5+d*d*.18;if(e<m){m=e;z=i}}return LUT[k]=z}
var RGB=PAL.map(function(p){return 0xff000000|p[2]<<16|p[1]<<8|p[0]});
for(var i=0;i<32;i++){var q=new Uint32Array(256),f=Math.pow(1-i/33,1.25);for(var j=0;j<256;j++)q[j]=RGB[cerca(PAL[j][0]*f,PAL[j][1]*f,PAL[j][2]*f)];LUZ.push(q)}
var B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
/* Un lienzo pasa a puntos de la paleta. 255 es transparente. */
function indices(c,am){var w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,o=new Uint8Array(w*h);for(var i=0;i<o.length;i++){var b=(B4[(i/w|0)%4*4+i%w%4]-7.5)*(am==null?1:am);o[i]=d[i*4+3]<110?255:cerca(d[i*4]+b,d[i*4+1]+b,d[i*4+2]+b)}return{w:w,h:h,d:o}}
function lienzo(w,h,f){var c=D.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d',{willReadFrequently:true});f(x,w,h);return c}
var SEM=7;function az(){SEM=(SEM*1103515245+12345)&0x7fffffff;return SEM/0x7fffffff}
function grano(x,w,h,n,a){for(var i=0;i<n;i++){x.fillStyle=az()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+a*.6+')';x.fillRect(az()*w|0,az()*h|0,1+az()*2|0,1+az()*2|0)}}
function bisel(x,a,b,w,h,c1,c2,c3){x.fillStyle=c2;x.fillRect(a,b,w,h);x.fillStyle=c1;x.fillRect(a,b,w,1);x.fillRect(a,b,1,h);x.fillStyle=c3;x.fillRect(a,b+h-1,w,1);x.fillRect(a+w-1,b,1,h)}
var TX={};
function tex(n,f,w,h){TX[n]=indices(lienzo(w||64,h||64,f))}
tex('tec',function(x){x.fillStyle='#4b4a44';x.fillRect(0,0,64,64);[0,32].forEach(function(a){bisel(x,a+1,1,30,40,'#8b8a7c','#5d5c52','#2c2b26');bisel(x,a+1,43,30,20,'#77715f','#4d483c','#24211a');x.fillStyle='#1b1a16';for(var i=0;i<4;i++)x.fillRect(a+6,48+i*3,20,1);[[3,3],[27,3],[3,37],[27,37]].forEach(function(p){x.fillStyle='#a5a495';x.fillRect(a+p[0],p[1],2,2)})});grano(x,64,64,500,.12)});
tex('lad',function(x){x.fillStyle='#20120b';x.fillRect(0,0,64,64);for(var r=0;r<8;r++)for(var c=-1;c<4;c++){var k=.8+az()*.4;bisel(x,c*16+(r%2)*8+1,r*8+1,15,7,'rgb('+[140*k,82*k,52*k].map(Math.round)+')','rgb('+[104*k,56*k,34*k].map(Math.round)+')','#3a1c10')}grano(x,64,64,700,.14)});
tex('pie',function(x){x.fillStyle='#262b26';x.fillRect(0,0,64,64);[[0,0,34,20],[35,0,29,20],[0,21,20,22],[21,21,43,22],[0,44,40,20],[41,44,23,20]].forEach(function(p){var k=.85+az()*.3;bisel(x,p[0],p[1],p[2],p[3],'rgb('+[130*k,142*k,126*k].map(Math.round)+')','rgb('+[84*k,96*k,82*k].map(Math.round)+')','#333b32')});grano(x,64,64,900,.13)});
function rack(b){return function(x){x.fillStyle='#17191a';x.fillRect(0,0,64,64);for(var r=0;r<8;r++){bisel(x,3,r*8+1,58,7,'#565c60','#2e3337','#121416');x.fillStyle='#0c0d0e';for(var i=0;i<7;i++)x.fillRect(24+i*4,r*8+3,3,3);for(var l=0;l<4;l++){x.fillStyle=(l*7+r*5+b*3)%4===0?'#ff3a20':(l+r+b)%3?'#5fe04a':'#10240c';x.fillRect(6+l*4,r*8+4,2,2)}}x.fillStyle='#0a0a0a';x.fillRect(0,0,3,64);x.fillRect(61,0,3,64);grano(x,64,64,200,.1)}}
tex('rak0',rack(0));tex('rak1',rack(1));
tex('mar',function(x){x.fillStyle='#3a2a1c';x.fillRect(0,0,64,64);for(var c=0;c<4;c++){bisel(x,c*16,0,16,64,'#7d5a3a','#5a3f28','#2a1b10');x.fillStyle='#2a1b10';x.fillRect(c*16+5,8,6,48);x.fillStyle='#6b4a2f';x.fillRect(c*16+6,9,1,46)}bisel(x,0,0,64,5,'#9a7450','#6f5034','#2a1b10');bisel(x,0,58,64,6,'#9a7450','#6f5034','#2a1b10');grano(x,64,64,500,.12)});
tex('esc',function(x){for(var r=0;r<4;r++){bisel(x,0,r*16,64,16,'#a5a08e','#6b675a','#2a2822');x.fillStyle='#3c392f';x.fillRect(0,r*16+5,64,2)}grano(x,64,64,400,.12)});
function puerta(col){return function(x){bisel(x,0,0,64,64,'#8a8d90','#5a5e62','#1d1f21');for(var r=0;r<4;r++)bisel(x,6,5+r*14,52,11,'#73777b','#484c50','#25282a');x.fillStyle=col||'#c9a21c';for(var i=0;i<8;i++){x.beginPath();x.moveTo(i*8,64);x.lineTo(i*8+4,64);x.lineTo(i*8+8,58);x.lineTo(i*8+4,58);x.fill()}if(col){x.fillRect(0,8,4,44);x.fillRect(60,8,4,44)}grano(x,64,64,300,.1)}}
TX.pta=indices(lienzo(64,64,puerta()));TX.ptz=indices(lienzo(64,64,puerta('#2a62ff')));TX.ptj=indices(lienzo(64,64,puerta('#d01c10')));
tex('sep',function(x){x.fillStyle='#1c1c1c';x.fillRect(0,0,64,64);bisel(x,12,0,40,64,'#777','#4a4a4a','#111');x.fillStyle='#c9a21c';for(var i=0;i<5;i++)x.fillRect(20,6+i*13,24,5)});
tex('sue',function(x){x.fillStyle='#38352f';x.fillRect(0,0,64,64);for(var a=0;a<2;a++)for(var b=0;b<2;b++)bisel(x,a*32,b*32,32,32,'#5b574c','#454238','#24221c');grano(x,64,64,1200,.12)});
tex('hex',function(x){x.fillStyle='#4a3626';x.fillRect(0,0,64,64);for(var r=0;r<4;r++)for(var c=0;c<4;c++)bisel(x,c*16+(r%2)*8,r*16,15,15,'#7a5a40','#5c422e','#2d1e13');for(var d=0;d<2;d++)bisel(x,-8,16+d*32,15,15,'#7a5a40','#5c422e','#2d1e13');grano(x,64,64,900,.12)});
tex('rej',function(x){x.fillStyle='#1a1a18';x.fillRect(0,0,64,64);for(var i=0;i<8;i++){x.fillStyle='#6b6a62';x.fillRect(0,i*8,64,3);x.fillStyle='#45443e';x.fillRect(i*8,0,3,64)}grano(x,64,64,400,.12)});
tex('tie',function(x){x.fillStyle='#3a3a22';x.fillRect(0,0,64,64);for(var i=0;i<900;i++){x.fillStyle=['#4a4d2a','#2e2f1b','#5a5232','#3b4a20'][az()*4|0];x.fillRect(az()*64|0,az()*64|0,2,2)}});
tex('tec2',function(x){x.fillStyle='#2b2a27';x.fillRect(0,0,64,64);for(var a=0;a<4;a++)for(var b=0;b<4;b++)bisel(x,a*16,b*16,16,16,'#3f3e39','#33322e','#1c1b19');grano(x,64,64,600,.1)});
tex('lam',function(x){x.fillStyle='#2b2a27';x.fillRect(0,0,64,64);bisel(x,6,10,52,18,'#fff','#fdf6d8','#d8c890');bisel(x,6,36,52,18,'#fff','#fdf6d8','#d8c890')});
for(var g=0;g<4;g++)(function(g){tex('deu'+g,function(x){for(var y=0;y<64;y++)for(var a=0;a<64;a++){var v=Math.sin((a+g*4)/64*6.283*2+Math.sin(y/64*6.283*2)*1.4)+Math.sin((y-g*4)/64*6.283*3+Math.sin(a/64*6.283)*2);var k=70+v*38;x.fillStyle='rgb('+[k*.55|0,k*1.5|0,k*.35|0]+')';x.fillRect(a,y,1,1)}})})(g);
function caja(t){return function(x){bisel(x,0,0,64,64,'#a5794a','#7d5631','#3c2612');bisel(x,5,5,54,54,'#5a3b20','#8a6038','#b58a58');for(var i=0;i<5;i++){x.fillStyle='#5a3b20';x.fillRect(5,14+i*10,54,1)}grano(x,64,64,600,.12);x.fillStyle='#e6cf9c';var e=ancho(t,2)<=52?2:1;var w=ancho(t,e);x.fillRect(32-w/2-3,24,w+6,e===2?20:14);txt(x,t,32,e===2?27:27,'#2a1608',e,1)}}
D0.stack.forEach(function(s,i){TX['caj'+i]=indices(lienzo(64,64,caja(s)))});
tex('sal',function(x){bisel(x,0,0,64,64,'#777','#4a4a4a','#222');x.fillStyle='#7d0d05';x.fillRect(6,8,52,20);txt(x,'SALIDA',32,14,'#ffd0a0',1,1);bisel(x,22,34,20,24,'#999','#666','#222');x.fillStyle='#e02010';x.fillRect(28,38,8,8)});
tex('sal1',function(x){bisel(x,0,0,64,64,'#777','#4a4a4a','#222');x.fillStyle='#0d5a10';x.fillRect(6,8,52,20);txt(x,'SALIDA',32,14,'#d0ffc0',1,1);bisel(x,22,34,20,24,'#999','#666','#222');x.fillStyle='#40e030';x.fillRect(28,46,8,8)});
/* El cielo: las laderas de Medellín al anochecer, con las luces de los barrios. */
TX.cie=indices(lienzo(256,128,function(x){var g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#1a0508');g.addColorStop(.45,'#7a1c10');g.addColorStop(.75,'#e0642a');g.addColorStop(1,'#ffb050');x.fillStyle=g;x.fillRect(0,0,256,128);for(var i=0;i<26;i++){x.fillStyle='rgba(60,14,14,.3)';x.beginPath();x.ellipse(az()*256,20+az()*45,20+az()*40,2+az()*5,0,0,7);x.fill()}
[[58,18,'#3a100e'],[78,14,'#240a0a'],[96,9,'#120606']].forEach(function(m,k){x.fillStyle=m[2];x.beginPath();x.moveTo(0,128);for(var a=0;a<=256;a+=2){var t=a/256*6.283;x.lineTo(a,m[0]+Math.sin(t*(2+k)+k)*m[1]+Math.sin(t*(5+k*2)+2*k)*m[1]*.4)}x.lineTo(256,128);x.fill();for(var l=0;l<k*110;l++){var a=az()*256|0,t=a/256*6.283,y=m[0]+Math.sin(t*(2+k)+k)*m[1]+Math.sin(t*(5+k*2)+2*k)*m[1]*.4;x.fillStyle=az()<.7?'#ffc860':'#fff0c0';x.fillRect(a,y+3+az()*az()*40,1,1)}})}));
/* ---- Pantallas de la pared ---- */
function placaTex(p){return indices(lienzo(128,92,function(x){x.fillStyle='#120c06';x.fillRect(0,0,128,92);bisel(x,0,0,128,92,'#8a6a3a','#2a1c0c','#5a4020');x.fillStyle='#140d05';x.fillRect(4,4,120,84);var y=9;parte(p.n,110,2).slice(0,2).forEach(function(l){txt(x,l,64,y,'#ffb83a',ancho(l,2)<114?2:1,1);y+=20});txt(x,p.h||'',64,y+2,'#e8d0a0',1,1);y+=17;(p.l||[]).slice(0,3).forEach(function(r){parte(r[0],112).slice(0,2).forEach(function(l){if(y<80)txt(x,l,64,y,'#8fd070',1,1);y+=11})})}),.5)}
var RUIDO=[0,1,2].map(function(k){return indices(lienzo(128,92,function(x){x.fillStyle='#1a0402';x.fillRect(0,0,128,92);for(var y=2;y<80;y+=2)for(var a=2;a<126;a+=3){var v=az();x.fillStyle=v<.55?'#2a0805':v<.8?'#6a140c':v<.95?'#b02a18':'#ff7a50';x.fillRect(a,y,3,1)}x.fillStyle='#000';x.fillRect(26,24+k*3,76,26);txt(x,k===2?'SIN SEÑAL':'ERROR 500',64,32+k*3,'#ff4a28',k===2?1:1,1);marco(x,'· · ·','#ff4a28')}))});
function marco(x,t,c){x.fillStyle='#26282a';x.fillRect(0,0,128,2);x.fillRect(0,0,2,92);x.fillRect(126,0,2,92);x.fillRect(0,80,128,12);if(ancho(t)>120)t=t.slice(0,20);txt(x,t,64,83,c,1,1)}
function pantTex(p){if(p.tx)return;p.tx=RUIDO[2];if(!p.i){p.tx=placaTex(p);return}var im=new Image();im.onload=function(){p.tx=indices(lienzo(128,92,function(x){x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.fillStyle='#000';x.fillRect(0,0,128,92);var s=Math.min(124/im.width,78/im.height);if(im.width/im.height>1.2)s=Math.max(124/im.width,78/im.height);var w=im.width*s,h=im.height*s;x.save();x.beginPath();x.rect(2,2,124,78);x.clip();x.drawImage(im,2+(124-w)/2,2,w,h);x.restore();marco(x,p.n,'#8dff6a')}),.8)};im.src=p.i}
/* ---- Dibujos de los monstruos, hechos con volúmenes ---- */
function bola(x,a,b,rx,ry,c,o){var g=x.createRadialGradient(a-rx*.35,b-ry*.45,1,a,b,Math.max(rx,ry)*1.15);var k=function(f){return 'rgb('+c.map(function(v){return Math.max(0,Math.min(255,v*f))|0})+')'};g.addColorStop(0,k(1.7));g.addColorStop(.45,k(1));g.addColorStop(1,k(.28));x.fillStyle=g;x.beginPath();x.ellipse(a,b,rx,ry,o||0,0,7);x.fill()}
function hueso(x,a,b,c,d,w,col){var n=Math.ceil(Math.hypot(c-a,d-b)/2);for(var i=0;i<=n;i++)bola(x,a+(c-a)*i/n,b+(d-b)*i/n,w,w,col)}
function ojo(x,a,b,r,c){x.fillStyle='#200';x.beginPath();x.arc(a,b,r+1,0,7);x.fill();x.fillStyle=c||'#ff2a10';x.beginPath();x.arc(a,b,r,0,7);x.fill();x.fillStyle='#ffe0a0';x.fillRect(a-1,b-1,1.5,1.5)}
function dientes(x,a,b,w,h){x.fillStyle='#1a0303';x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill();x.fillStyle='#f0e4c0';for(var i=-w+1;i<w-1;i+=3){var t=Math.sqrt(Math.max(0,1-i*i/w/w))*h;x.beginPath();x.moveTo(a+i,b-t);x.lineTo(a+i+3,b-t);x.lineTo(a+i+1.5,b-t+Math.min(h,4));x.fill();x.beginPath();x.moveTo(a+i,b+t);x.lineTo(a+i+3,b+t);x.lineTo(a+i+1.5,b+t-Math.min(h,3));x.fill()}}
/* pose: 0 y 1 caminan, 2 ataca, 3 duele */
var FIG={
bicho:function(x,p){var c=[118,74,40],o=p===0?3:p===1?-3:0;hueso(x,24,46,20+o,60,4,c);hueso(x,40,46,44+o,60,4,c);bola(x,20+o,61,6,3,[70,44,26]);bola(x,44+o,61,6,3,[70,44,26]);bola(x,32,34,17,18,c);x.strokeStyle='#2a1408';x.lineWidth=1.5;x.beginPath();x.moveTo(32,18);x.lineTo(32,50);x.stroke();for(var i=0;i<5;i++)bola(x,22+(i%2)*19,28+i*4,3,2.5,[60,120,40]);
var a=p===2?-18:0;hueso(x,16,30,7,38+a,3.5,c);hueso(x,7,38+a,10,48+a*1.6,3,c);hueso(x,48,30,57,38+a,3.5,c);hueso(x,57,38+a,54,48+a*1.6,3,c);[[10,48+a*1.6],[54,48+a*1.6]].forEach(function(q){x.fillStyle='#e8d8a8';for(var i=-1;i<2;i++)x.fillRect(q[0]+i*3-1,q[1],2,5)});
var h=p===3?4:0;bola(x,32+h,15,11,10,[134,60,34]);x.strokeStyle='#c87a3a';x.lineWidth=2;x.beginPath();x.moveTo(25+h,8);x.quadraticCurveTo(18+h,2,14+h,5);x.moveTo(39+h,8);x.quadraticCurveTo(46+h,2,50+h,5);x.stroke();ojo(x,27+h,13,3);ojo(x,37+h,13,3);dientes(x,32+h,20,7,p===2?5:p===3?4:2.5)},
nulo:function(x,p){var y=p===0?30:p===1?32:31,c=p===3?[190,190,210]:[86,92,128];for(var i=0;i<5;i++)bola(x,20+i*6+(p%2?1:-1)*(i%2?2:-2),48+(i%2)*6,4,8,[60,64,96]);bola(x,32,y,21,20,c);x.strokeStyle='#c8d4ff';x.lineWidth=3;x.beginPath();x.arc(32,y,16,0,7);x.stroke();x.beginPath();x.moveTo(45,y-19);x.lineTo(19,y+19);x.stroke();x.fillStyle='#04040c';x.beginPath();x.arc(32,y,10,0,7);x.fill();ojo(x,32,y,p===2?8:5,p===2?'#6af0ff':'#3aa0ff');if(p===2)dientes(x,32,y+15,9,4)},
fuga:function(x,p){var c=[176,80,140],o=p===0?2:p===1?-2:0;bola(x,32,54,26+o,9,[120,50,96]);bola(x,32,40-o,20-o/2,20+o,c);bola(x,20,44,9,10,[190,96,150]);bola(x,46,47,10,9,[164,70,130]);bola(x,38,26,9,9,[200,110,166]);[[25,34,4],[38,30,5],[33,44,3],[45,42,3],[19,46,2.5]].forEach(function(q){ojo(x,q[0],q[1],p===3?1.5:q[2],'#ffe23a')});dientes(x,30,53,p===2?14:9,p===2?7:3);x.fillStyle='#ffd0ea';[[15,24],[50,28],[28,14]].forEach(function(q){x.beginPath();x.arc(q[0]+o,q[1]-o,2,0,7);x.fill()})},
regre:function(x,p){var c=[150,146,120],r=[96,40,36],o=p===0?4:p===1?-4:0;hueso(x,27,40,24+o,60,4,[60,58,70]);hueso(x,37,40,40-o,60,4,[60,58,70]);bola(x,32,30,13,14,r);txt(x,'v1',32,26,'#fff0c0',1,1);var a=p===2?-6:4;hueso(x,20,24,12,34+a,3.5,c);hueso(x,12,34+a,p===2?20:12,p===2?22:44,3,c);hueso(x,44,24,52,34+a,3.5,c);hueso(x,52,34+a,p===2?44:52,p===2?22:44,3,c);var h=p===3?-4:0;bola(x,32+h,11,9,10,c);x.fillStyle='#1a0a08';x.fillRect(26+h,9,4,4);x.fillRect(34+h,9,4,4);x.fillStyle='#ff5a20';x.fillRect(27+h,10,2,2);x.fillRect(35+h,10,2,2);dientes(x,32+h,17,5,p===2?4:2);x.strokeStyle='#ffb020';x.lineWidth=2.5;x.beginPath();x.arc(32,20,25,-2.6,.6);x.stroke();x.fillStyle='#ffb020';x.beginPath();x.moveTo(8,14);x.lineTo(7,4);x.lineTo(16,9);x.fill();if(p===2){bola(x,20,20,5,5,[255,140,20]);bola(x,44,20,5,5,[255,140,20])}}};
var SP={};
Object.keys(FIG).forEach(function(k){for(var p=0;p<4;p++)SP[k+p]=indices(lienzo(64,64,function(x){FIG[k](x,p)}),.6);var ver=k==='nulo'?[120,150,255]:k==='fuga'?[230,90,170]:[90,190,50];
for(p=0;p<4;p++)SP[k+(4+p)]=indices(lienzo(64,64,function(x){var a=[.8,.5,.25,.1][p],s=lienzo(64,64,function(z){FIG[k](z,3)});SEM=99+p;if(p<3)x.drawImage(s,-4*p,64-62*a,64+8*p,62*a);for(var i=0;i<8+p*5;i++)bola(x,10+az()*44,60-az()*(26-p*6)*(p<2?1.5:.4),2+az()*4,1.5+az()*3,az()<.6?ver:[140,20,14])}),.6)});
function sp(n,w,h,f,a){SP[n]=indices(lienzo(w,h,f),a==null?.6:a)}
[0,1].forEach(function(p){sp('fue'+p,24,24,function(x){bola(x,12,12,11-p,11-p,[220,70,10]);bola(x,12,12,7,7,[255,170,30]);bola(x,12,12,3,3,[255,250,200])});sp('orb'+p,24,24,function(x){bola(x,12,12,9+p,9+p,[30,90,220]);bola(x,12,12,6,6,[90,220,255]);x.strokeStyle='#eaffff';x.beginPath();x.moveTo(17,6);x.lineTo(7,18);x.stroke()});sp('pla'+p,24,24,function(x){bola(x,12,12,11-p*2,11-p*2,[40,200,30]);bola(x,12,12,6,6,[180,255,120])})});
[0,1,2,3].forEach(function(p){sp('exp'+p,48,48,function(x){SEM=p*31+5;for(var i=0;i<14-p*2;i++)bola(x,24+(az()-.5)*(12+p*9),24+(az()-.5)*(12+p*9),4+az()*(7-p),4+az()*(7-p),p<2?[255,150+az()*80,40]:[200-p*30,80,30])});sp('hum'+p,16,16,function(x){for(var i=0;i<5;i++)bola(x,8+(az()-.5)*(3+p*2),8-p+(az()-.5)*(3+p*2),2.6-p*.4,2.6-p*.4,[210-p*30,200-p*30,190-p*30])});sp('san'+p,16,16,function(x){for(var i=0;i<6;i++)bola(x,8+(az()-.5)*(4+p*3),7+p+(az()-.5)*(4+p*2),2-p*.3,2-p*.3,[110,200,50])})});
sp('barr',28,40,function(x){x.fillStyle='#2a2c2a';x.fillRect(3,4,22,35);for(var i=0;i<22;i++){var k=.4+Math.sin(i/22*3.1)*.8;x.fillStyle='rgb('+[96*k|0,104*k|0,92*k|0]+')';x.fillRect(3+i,5,1,33)}x.fillStyle='#1b1d1b';[12,24].forEach(function(y){x.fillRect(3,y,22,2)});bola(x,14,5,11,3.5,[70,190,40]);x.fillStyle='#e8d060';x.fillRect(5,16,18,7);txt(x,'npm',14,15,'#2a1a00',1,1)});
/* Objetos */
sp('esco',56,22,function(x){x.fillStyle='#5a3418';x.fillRect(0,9,20,8);x.fillRect(0,12,8,8);x.fillStyle='#777';x.fillRect(18,5,36,5);x.fillStyle='#999';x.fillRect(18,11,36,5);x.fillStyle='#222';x.fillRect(50,6,5,3);x.fillRect(50,12,5,3)});
sp('ame',56,24,function(x){x.fillStyle='#333';x.fillRect(0,6,20,14);for(var i=0;i<4;i++){x.fillStyle=i%2?'#888':'#aaa';x.fillRect(20,5+i*4,34,3)}x.fillStyle='#b89030';x.fillRect(6,18,14,5)});
sp('rev',58,28,function(x){bisel(x,2,4,40,20,'#8a9a88','#56665a','#222');bisel(x,40,8,16,12,'#9ab','#567','#123');x.fillStyle='#0a2a08';x.fillRect(8,8,24,11);txt(x,'LGTM',20,9,'#7aff5a',1,1)});
sp('bala',16,16,function(x){bisel(x,1,4,14,11,'#8a8a60','#5a5a38','#22220f');x.fillStyle='#e0b040';for(var i=0;i<4;i++)x.fillRect(3+i*3,1,2,5);x.fillStyle='#6aff4a';x.fillRect(5,9,6,2)},.3);
sp('cart',18,14,function(x){for(var i=0;i<4;i++){x.fillStyle='#c02010';x.fillRect(1+i*4,2,3,8);x.fillStyle='#e0b040';x.fillRect(1+i*4,9,3,4)}},.3);
sp('cel',20,16,function(x){bisel(x,1,2,18,13,'#9ab','#567','#123');x.fillStyle='#6aff4a';x.fillRect(4,5,12,6)},.3);
sp('cafe',16,18,function(x){x.fillStyle='#eee';x.fillRect(2,6,10,11);x.fillStyle='#bbb';x.fillRect(9,6,3,11);x.fillStyle='#4a2410';x.fillRect(3,6,8,2);x.strokeStyle='#ddd';x.strokeRect(12,8,3,5);x.fillStyle='#c01c10';x.fillRect(4,11,5,2);x.fillRect(5.5,9.5,2,5);x.fillStyle='#999';x.fillRect(5,1,1,4);x.fillRect(8,2,1,3)},.3);
sp('conf',12,18,function(x){bola(x,6,12,5,5,[40,90,255]);x.fillStyle='#8ab';x.fillRect(4,3,4,5);x.fillStyle='#742';x.fillRect(4,1,4,3);x.fillStyle='#fff';x.fillRect(4,10,2,2)},.3);
sp('audi',30,26,function(x){x.strokeStyle='#3a8a30';x.lineWidth=4;x.beginPath();x.arc(15,14,10,3.1,6.3);x.stroke();bola(x,5,16,4,6,[70,180,50]);bola(x,25,16,4,6,[70,180,50]);x.strokeStyle='#999';x.lineWidth=1.5;x.beginPath();x.moveTo(6,21);x.lineTo(14,24);x.stroke();x.fillStyle='#eee';x.fillRect(13,22,4,3)});
sp('inv',26,26,function(x){bisel(x,2,1,22,24,'#f4e8c8','#d8c8a0','#7a6a48');x.fillStyle='#666';x.fillRect(9,0,8,3);for(var i=0;i<5;i++){x.fillStyle='#2a8a20';x.fillRect(5,6+i*4,2,2);x.fillStyle='#543';x.fillRect(9,6+i*4,11,1)}},.3);
sp('llave',16,20,function(x){bisel(x,2,1,12,18,'#9ac0ff','#2a62ff','#0a1a60');x.fillStyle='#fff';x.fillRect(5,4,6,3);x.fillStyle='#0a1a60';x.fillRect(4,11,8,1);x.fillRect(4,14,8,1)},.3);
sp('meg',28,28,function(x){bola(x,14,14,13,13,[40,120,255]);ojo(x,9,12,2,'#fff');ojo(x,19,12,2,'#fff');x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.arc(14,15,6,.4,2.7);x.stroke()});
[0,1].forEach(function(p){sp('dec'+p,26,48,function(x){bisel(x,10,28,6,20,'#777','#444','#111');bisel(x,1,6,24,22,'#889','#445','#112');x.fillStyle=p?'#0a3a0a':'#062006';x.fillRect(4,9,18,15);x.fillStyle=p?'#8aff6a':'#4ac03a';for(var i=0;i<4;i++)x.fillRect(6,11+i*3,[12,8,13,p?6:3][i],1)},.3)});
sp('serv',24,30,function(x){bisel(x,2,2,20,26,'#dff','#8ab8c8','#246');for(var i=0;i<4;i++){x.fillStyle='#246';x.fillRect(5,6+i*5,14,3);x.fillStyle='#6aff4a';x.fillRect(6,7+i*5,2,1)}});
/* El Monolito se redibuja cuando pierde un módulo. */
function monolito(vivos,duele){SP.mono=indices(lienzo(128,160,function(x){SEM=41;var g=x.createLinearGradient(14,0,114,0);g.addColorStop(0,duele?'#a88':'#8d8778');g.addColorStop(.35,'#6a6456');g.addColorStop(1,'#25221c');x.fillStyle=g;x.beginPath();x.moveTo(18,158);x.lineTo(24,14);x.lineTo(40,3);x.lineTo(96,6);x.lineTo(108,18);x.lineTo(112,158);x.fill();x.strokeStyle='#1c1914';x.lineWidth=2;for(var i=0;i<16;i++){var a=26+az()*76,b=10+az()*140;x.beginPath();x.moveTo(a,b);x.lineTo(a+(az()-.5)*30,b+az()*22);x.stroke()}for(i=0;i<9;i++){x.strokeStyle=['#7a1c10','#1c3a7a','#6a5a10'][i%3];x.lineWidth=3;x.beginPath();x.moveTo(20+az()*90,20+az()*120);x.bezierCurveTo(az()*128,az()*160,az()*128,az()*160,20+az()*90,30+az()*125);x.stroke()}
bola(x,64,34,26,16,[90,82,66]);ojo(x,64,34,10,duele?'#fff':'#ff3a10');x.fillStyle='#100';x.fillRect(62,25,4,18);dientes(x,64,66,24,9);
MOD.forEach(function(m,i){var ax=m[0],ay=m[1];if(vivos[i]){bisel(x,ax-11,ay-9,22,18,'#ffd0a0','#8a2a14','#3a0a04');bola(x,ax,ay,7,6,[255,110,20]);bola(x,ax,ay,3,3,[255,250,190])}else{x.fillStyle='#060504';x.fillRect(ax-11,ay-9,22,18);x.fillStyle='#ffb040';for(var k=0;k<3;k++)x.fillRect(ax-9+az()*18,ay-7+az()*14,1,2)}})}),.8)}
var MOD=[[42,90],[86,90],[64,112],[40,134],[88,134]];
/* ---- Armas en la mano ---- */
var MANO=[150,96,66];
function arma(n,f){SP[n]=indices(lienzo(140,96,f),.6)}
arma('w1a',function(x){hueso(x,92,96,86,60,13,MANO);x.save();x.translate(70,44);x.rotate(-.35);bisel(x,-52,-14,100,30,'#d8d2c0','#a8a290','#4a463a');for(var r=0;r<4;r++)for(var c=0;c<15;c++)bisel(x,-48+c*6.2,-11+r*6,5,5,'#f4eedc','#cfc8b4','#7a7464');x.restore();for(var i=0;i<4;i++)bola(x,74+i*7,58-i*2,5,7,MANO)});
arma('w1b',function(x){hueso(x,110,96,84,46,14,MANO);x.save();x.translate(56,32);x.rotate(.28);bisel(x,-50,-14,100,32,'#d8d2c0','#a8a290','#4a463a');for(var r=0;r<4;r++)for(var c=0;c<15;c++)bisel(x,-46+c*6.2,-11+r*6,5,5,'#f4eedc','#cfc8b4','#7a7464');x.restore();for(var i=0;i<4;i++)bola(x,66+i*7,46+i*2,5,8,MANO)});
function pist(fl){return function(x){if(fl){bola(x,70,20,17,15,[255,150,30]);bola(x,70,20,9,9,[255,250,190])}bisel(x,60,30,20,42,'#8a8d90','#4c5054','#17191b');x.fillStyle='#17191b';x.fillRect(66,30,8,5);bisel(x,64,24,12,9,'#aaa','#666','#222');x.fillStyle='#5aff3a';x.fillRect(73,40,2,2);x.fillRect(71,42,2,2);x.fillRect(69,44,2,2);x.fillRect(67,42,2,2);x.fillRect(65,40,2,2);hueso(x,86,96,76,74,13,MANO);hueso(x,54,96,64,76,12,MANO);for(var i=0;i<3;i++)bola(x,60+i*9,70,6,7,MANO)}}
arma('w2a',pist(0));arma('w2b',pist(1));
function esco(fl,ab){return function(x){if(fl){bola(x,58,16,18,16,[255,140,20]);bola(x,82,16,18,16,[255,140,20]);bola(x,70,16,14,12,[255,250,190])}x.save();if(ab){x.translate(10,30);x.rotate(.18)}[[54,'A'],[72,'B']].forEach(function(p){var g=x.createLinearGradient(p[0]-3,0,p[0]+15,0);g.addColorStop(0,'#333');g.addColorStop(.4,'#b8bcc0');g.addColorStop(1,'#26282a');x.fillStyle=g;x.fillRect(p[0]-3,22,17,54);x.fillStyle='#0a0a0a';x.beginPath();x.ellipse(p[0]+5.5,23,6,3.5,0,0,7);x.fill();txt(x,p[1],p[0]+6,40,'#ffd060',1,1)});bisel(x,50,66,40,14,'#a5703c','#6b4420','#2c1a0a');x.restore();hueso(x,40,96,56,80,13,MANO);hueso(x,104,96,86,84,12,MANO);for(var i=0;i<4;i++)bola(x,50+i*5,78-i,5,7,MANO)}}
arma('w3a',esco(0));arma('w3b',esco(1));arma('w3c',esco(0,1));
function amet(fl,g){return function(x){if(fl){bola(x,70,18,16+g*4,14,[255,160,30]);bola(x,70,18,8,8,[255,250,200])}for(var i=0;i<6;i++){var a=(i+g*.5)/6*6.283,cx=70+Math.cos(a)*11,k=Math.sin(a);if(k>.7)continue;x.fillStyle=['#8a8d90','#55585c','#aaadb0'][i%3];x.fillRect(cx-4,24-k*4,8,40);x.fillStyle='#111';x.fillRect(cx-2,24-k*4,4,4)}bisel(x,48,56,44,40,'#7a7d80','#44484c','#17191b');x.fillStyle='#d0a030';for(i=0;i<5;i++)x.fillRect(92+i*7,70+i*2,5,10);hueso(x,30,96,50,78,12,MANO);hueso(x,112,96,94,86,11,MANO)}}
arma('w4a',amet(0,0));arma('w4b',amet(1,0));arma('w4c',amet(1,1));
function revi(fl){return function(x){if(fl){bola(x,70,22,24,20,[60,220,40]);bola(x,70,22,12,10,[230,255,200])}bisel(x,44,34,52,62,'#9aaa98','#56665a','#1c241e');x.fillStyle='#0a0f0a';x.beginPath();x.ellipse(70,36,17,7,0,0,7);x.fill();bola(x,70,36,10,4,[80,240,60]);bisel(x,50,52,40,20,'#222','#062806','#446644');txt(x,fl?'SÍ':'LGTM',70,57,'#7aff5a',1,1);hueso(x,32,96,46,80,13,MANO);hueso(x,108,96,94,82,13,MANO)}}
arma('w5a',revi(0));arma('w5b',revi(1));
var ARM=[null,{n:'Apagar y prender',a:null},{n:'Tests unitarios',a:'ba',c:1},{n:D0.modos[1].t,a:'ca',c:2},{n:D0.modos[2].t,a:'ba',c:1},{n:D0.lidera[3].t,a:'ce',c:20}];
/* ---- Mapa ---- */
var PLA=['............|............|..p......p..|............|............|............|............|..p......p..|............|............',
'............|............|..cc....c...|..c.....cc..|............|............|...cc....c..|....c...cc..|............|............',
'............|............|...ssssss...|...sSSSSs...|...sSttSs...|...sSttSs...|...sSSSSs...|...ssssss...|............|............',
'............|............|..~~~..~~~..|..~~~..~~~..|............|............|..~~~..~~~..|..~~~..~~~..|............|............',
'............|............|.rrr....rrr.|............|............|............|............|.rrr....rrr.|............|............',
'............|............|..~~~~~~~~..|..~ss..ss~..|...sS..Ss...|...sS..Ss...|..~ss..ss~..|..~~~~~~~~..|............|............'];
var TEMA=[{w:'tec',f:'sue',c:'tec2',h:2.1,l:.78},{w:'lad',f:'hex',c:'tec2',h:2.3,l:.7},{w:'pie',f:'rej',c:'tec2',h:2.7,l:.72},{w:'pie',f:'tie',c:'',h:2.6,l:.95},{w:'tec',f:'rej',c:'tec2',h:2.1,l:.6},{w:'lad',f:'tie',c:'',h:2.8,l:.92}];
var M,G,P,NIV=0,DIF=1,modo='titulo',tm=0;
function celda(x,y){return x<0||y<0||x>=M.w||y>=M.h?-1:y*M.w+x}
function nuevoMapa(w,h){M={w:w,h:h,so:new Uint8Array(w*h).fill(1),fl:new Float32Array(w*h),ce:new Float32Array(w*h).fill(1),wt:[],ft:[],ct:[],li:new Float32Array(w*h).fill(.6),sa:new Int8Array(w*h).fill(-1),ca:{},pu:{},vis:new Uint8Array(w*h),slime:new Uint8Array(w*h)};for(var i=0;i<w*h;i++){M.wt[i]='tec';M.ft[i]='sue';M.ct[i]='tec2'}}
/* Junta los casos en salas y las une en zigzag: el mapa crece solo si hay más proyectos. */
function haceNivel(n){NIV=n;SEM=100+n*37;var gr=[];
if(n===0)D0.exp.forEach(function(e){gr.push([{n:e.o,h:e.p,l:e.r}].concat(e.c.map(function(s){return D0.casos[s]})))});
if(n===1){var pr=D0.lista.map(function(s){return D0.casos[s]}),k=Math.ceil(pr.length/Math.ceil(pr.length/4));for(var i=0;i<pr.length;i+=k)gr.push(pr.slice(i,i+k))}
if(n===2)gr=[D0.modos.map(function(m,i){return{n:m.t.replace(/\.$/,''),h:'',l:[[m.d,'']]}})];
var tot=gr.length+(n===0?1:0),COL=n===2?1:3,fil=Math.ceil(tot/COL),RW=n===2?18:12,RH=n===2?16:10,PW=RW+3,PH=RH+3;
nuevoMapa(COL*PW+1,fil*PH+1);G={ni:n,e:[],it:[],pr:[],fx:[],sa:[],pu:[],t:0,mu:0,tot:0,itn:0,itt:0,sec:0,inv:0,msg:'',mt:0,llave:0,ban:[]};M.pan=[];
var pos=function(i){var r=i/COL|0,c=i%COL;if(r%2)c=COL-1-c;return[c*PW+1,r*PH+1,c,r]};
var hu=function(x,y,o){var i=celda(x,y);M.so[i]=0;for(var k in o)M[k][i]=o[k];return i};
gr.forEach(function(ps,i){var p=pos(i),te=n===2?{w:'mar',f:'hex',c:'',h:4,l:.9}:TEMA[(i+(n?1:0))%6],pl=n===2?null:PLA[(i+(n?1:0))%6].split('|'),frac=gr.length>1?i/(gr.length-1):1;
var sala={x:p[0],y:p[1],w:RW,h:RH,n:0,ok:0,v:0,pa:[],te:te,sy:te.c===''};G.sa.push(sala);
for(var y=-1;y<=RH;y++)for(var x=-1;x<=RW;x++){var c=celda(p[0]+x,p[1]+y);if(c<0)continue;M.wt[c]=te.w}
var lib=[];for(y=0;y<RH;y++)for(x=0;x<RW;x++){var ch=pl?pl[y][x]:((x===3||x===14)&&(y===3||y===12)?'p':x>5&&x<12&&y>5&&y<10?'s':'.'),o={fl:0,ce:te.h,ft:te.f,ct:te.c,li:te.l,sa:i,wt:te.w};
if(ch==='s'){o.fl=.25;o.wt='esc';o.ft='sue'}if(ch==='S'){o.fl=.5;o.wt='esc';o.ft='sue'}if(ch==='t'){o.fl=.75;o.wt='esc';o.ft='hex'}
if(ch==='c'){var q=(i*7+x+y*3)%D0.stack.length;o.fl=az()<.3?1.6:.8;o.wt=o.ft='caj'+q}if(ch==='~'){o.fl=-.2;o.ft='deu0';o.li=1;o.slime=1}
if(te.c&&((x%4===1&&(y===1||y===8))||(ch==='.'&&(x===5||x===6)&&(y===2||y===7))))o.ct='lam';
var id=hu(p[0]+x,p[1]+y,o);if(ch==='p'||ch==='r'){M.so[id]=1;M.wt[id]=ch==='r'?'rak0':'sep'}else if(ch!=='~'&&ch!=='c')lib.push([p[0]+x+.5,p[1]+y+.5])}
/* pantallas: dos celdas de ancho en la pared de arriba y la de abajo */
var ran=n===2?[[3,-1,2],[13,-1,2],[3,RH,0],[13,RH,0]]:[[1,-1,2],[9,-1,2],[9,RH,0],[1,RH,0]];
ps.slice(0,4).forEach(function(pa,j){var r=ran[j];if(!pa)return;pantTex(pa);var id=M.pan.length;M.pan.push(pa);sala.pa.push(id);for(var k=0;k<2;k++)M.ca[celda(p[0]+r[0]+k,p[1]+r[1])*4+r[2]]={p:id,u:r[2]===2?k:1-k,s:i,r:1-0};});
sala.lib=lib;sala.fr=frac});
/* uniones entre salas */
var une=function(i,j,tipo){var a=pos(i),b=pos(j),dx=Math.sign(b[2]-a[2]),dy=Math.sign(b[3]-a[3]),cs=[],s=G.sa[i];for(var k=0;k<3;k++)for(var l=0;l<(tipo==='sec'?1:2);l++){var x=dx?(dx>0?a[0]+RW+k:a[0]-1-k):a[0]+RW/2-1+l,y=dx?a[1]+RH/2-1+l:a[1]+RH+k;var id=hu(x,y,{fl:0,ce:1.35,ft:'rej',ct:'tec2',li:.7,wt:s.te.w,sa:-1});if(k===1&&tipo!=='sec'||k===0&&tipo==='sec'){M.wt[id]=tipo==='llave'?'ptz':tipo==='sec'?s.te.w:'pta';cs.push(id)}}
var d={c:cs,o:0,e:0,t:0,h:1.35,k:tipo||'',a:i,b:j};G.pu.push(d);cs.forEach(function(c){M.pu[c]=G.pu.length-1;M.ce[c]=0});return[dx,dy]};
var llave=n===1&&gr.length>3?2:-1;
for(i=0;i<gr.length-1;i++)une(i,i+1,i===llave?'llave':'');
var L=gr.length-1,pl=pos(L),us={};if(L>0){var pv=pos(L-1);us[(pv[2]-pl[2])+','+(pv[3]-pl[3])]=1}
if(n===0){/* sala secreta: lo que hace por fuera del trabajo */var z=pos(gr.length),sc={x:z[0]+3,y:z[1]+2,w:6,h:6,n:0,ok:1,v:0,pa:[],te:TEMA[0],sec:1,lib:[],fr:0};G.sa.push(sc);for(y=0;y<6;y++)for(x=0;x<6;x++)hu(sc.x+x,sc.y+y,{fl:0,ce:2,ft:'hex',ct:x%3===1&&y%3===1?'lam':'tec2',li:.85,wt:'mar',sa:G.sa.length-1});
for(y=-1;y<7;y++)for(x=-1;x<7;x++)M.wt[celda(sc.x+x,sc.y+y)]='mar';
une(L,gr.length,'sec');var u=pos(L);us[(z[2]-u[2])+','+(z[3]-u[3])]=1;
/* pasillo hasta la salita */if(z[2]!==u[2]){var de=z[2]<u[2],yy=z[1]+RH/2-1;for(x=de?sc.x+6:z[0];de?x<z[0]+RW:x<sc.x;x++)hu(x,yy,{fl:0,ce:1.35,ft:'rej',ct:'tec2',li:.6,wt:'mar',sa:-1})}else for(y=z[1];y<sc.y;y++)hu(z[0]+RW/2-1,y,{fl:0,ce:1.35,ft:'rej',ct:'tec2',li:.6,wt:'mar',sa:-1});
D0.gustos.forEach(function(g,j){var r=[[1,-1,2],[1,6,0],[z[2]<u[2]?-1:6,2,z[2]<u[2]?1:3]][j%3];if(j>2)return;var pa={n:g.t,h:'',l:[[g.d,'']]};pantTex(pa);var id=M.pan.length;M.pan.push(pa);sc.pa.push(id);for(var k=0;k<2;k++){var cx=r[2]%2?sc.x+r[0]:sc.x+r[0]+k,cy=r[2]%2?sc.y+r[1]+k:sc.y+r[1];M.ca[celda(cx,cy)*4+r[2]]={p:id,u:r[2]===2||r[2]===3?k:1-k,s:G.sa.length-1}}});
G.it.push({k:'meg',x:sc.x+3,y:sc.y+3,v:1},{k:'rev',x:sc.x+4.5,y:sc.y+1.5,v:1})}
/* salida: un interruptor en un costado libre de la última sala */
if(n<2)[[1,0,RW,RH/2,3],[-1,0,-1,RH/2,1],[0,1,RW/2,RH,0],[0,-1,RW/2,-1,2]].some(function(d){if(us[d[0]+','+d[1]])return false;var c=celda(pl[0]+d[2],pl[1]+d[3]);M.ca[c*4+d[4]]={sal:1,s:L};G.sal=[pl[0]+d[2]+.5,pl[1]+d[3]+.5];return true});
/* puebla */
var CA=[['bicho'],['bicho','bicho','nulo'],['bicho','nulo','fuga'],['bicho','nulo','fuga','regre']];
gr.forEach(function(ps,i){var s=G.sa[i],dif=[.65,1,1.45][DIF],cu=n===2?0:Math.round((n===0?2.2+i*.8:3.4+s.fr*3.6)*dif),pool=CA[n===0?Math.min(2,i>>1):Math.min(3,1+Math.floor(s.fr*2.6))],pe=i?pos(i-1):null,p=pos(i),ex=pe?[p[0]+RW/2-(p[2]-pe[2])*RW/2,p[1]+RH/2-(p[3]-pe[3])*RH/2]:[p[0]+1,p[1]+RH/2];s.ent=ex;
var li=s.lib.filter(function(q){return Math.hypot(q[0]-ex[0],q[1]-ex[1])>4.2}),saca=function(){return li.splice(az()*li.length|0,1)[0]||[p[0]+RW-2,p[1]+2]};
for(var k=0;k<cu;k++){var q=saca();pon(pool[(k+i)%pool.length],q[0],q[1],i)}
if(n<2&&i%2===1||n===1)for(k=0;k<2;k++){q=saca();pon('barr',q[0],q[1],i,1)}
var it=n===0?[['bala'],['esco','cart'],['cart','cafe'],['bala','cart','cafe'],['cart','cafe','bala']][Math.min(4,i)]:['bala','cart','cafe'].concat(i===0?['inv']:[],i===1?['ame']:[],i===llave?['llave']:[],i===3?['audi','rev']:[],i>3?['cel']:[]);if(n===0&&i===2)it.push('audi');
it.concat(['conf','conf']).forEach(function(k){var q=k==='esco'?[p[0]+RW/2,p[1]+RH/2]:k==='llave'?[p[0]+RW/2,p[1]+RH/2]:s.lib[az()*s.lib.length|0];G.it.push({k:k,x:q[0],y:q[1],v:1})})
if(i>0)G.it.push({k:'dec',x:ex[0]+(p[2]-(pe?pe[2]:0))*1.2+(p[3]!==(pe?pe[3]:0)?-1.6:0),y:ex[1]+(p[3]-(pe?pe[3]:0))*1.2+(p[2]!==(pe?pe[2]:0)?-1.6:0),v:1,s:i})});
G.itt=G.it.filter(function(i){return i.k!=='dec'}).length;
var s0=G.sa[0],an=P;P={x:s0.x+(n===2?9:1.2),y:s0.y+(n===2?14:RH/2),z:0,a:n===2?-Math.PI/2:0,vx:0,vy:0,vz:0,h:an?Math.max(an.h,60):100,ar:an?an.ar:0,ba:an?Math.max(an.ba,40):50,ca:an?Math.max(an.ca,n?8:0):0,ce:an?an.ce:0,w:an?an.w:2,tw:0,ws:an?an.ws:[0,1,1,0,0,0],wy:0,wt:0,wf:0,bob:0,dol:0,bri:0,rec:0,mu:0,cara:0,cx:0,dios:an?an.dios:0};
if(n===2){P.ws=[0,1,1,1,1,1];P.ba=Math.max(P.ba,120);P.ca=Math.max(P.ca,24);P.ce=Math.max(P.ce,40);monolito([1,1,1,1,1]);G.jefe={x:s0.x+9,y:s0.y+2.4,z:0,m:[1,1,1,1,1],hm:[1,1,1,1,1].map(function(){return[230,330,420][DIF]}),t:120,d:0,fin:0};s0.n=1;
for(k=0;k<8;k++)G.it.push({k:k%2?'cart':'bala',x:s0.x+1.5+(k%4)*5,y:s0.y+(k<4?1.5:14.5),v:1,re:1});G.it.push({k:'cafe',x:s0.x+1.5,y:s0.y+8,v:1,re:1},{k:'cafe',x:s0.x+16.5,y:s0.y+8,v:1,re:1})}
G.sa.forEach(function(s){delete s.lib});salva(1);aplicaPuertas();
dice(n===0?'Producción está caída. Limpia cada sala.':n===1?'Ahora, los proyectos propios.':'Un sistema que creció demasiado.');
musica(n===2?MUJ:n?MU2:MU1)}
var VIDA={bicho:28,nulo:34,fuga:60,regre:70,barr:10},RAD={bicho:.34,nulo:.36,fuga:.36,regre:.32,barr:.24},VEL={bicho:.042,nulo:.026,fuga:.016,regre:.03};
function pon(k,x,y,s,mudoc){var i=celda(x|0,y|0);G.e.push({k:k,x:x,y:y,z:M.fl[i],h:VIDA[k],s:s,st:0,t:az()*40|0,dx:0,dy:0,de:0,es:1,rv:0});if(k!=='barr'){G.tot++;if(s>=0&&!mudoc)G.sa[s].n++}}
function dice(s,t){G.msg=String(s);G.mt=t||190}
function anuncia(a,b){G.ban=[a,b,170]}
/* «Decisiones por escrito»: una copia de todo el estado, para volver atrás al morir. */
var COPIA='';
function salva(q){COPIA=JSON.stringify([G,P]);if(!q){dice('Decisión por escrito. Si algo sale mal, vuelves aquí.');[880,1100,1320].forEach(function(f,i){tono(f,.06,.05,'square',0,AC&&AC.currentTime+i*.07)})}}
function vuelve(){var c=JSON.parse(COPIA);G=c[0];P=c[1];P.h=Math.max(P.h,60);P.dol=0;if(G.jefe)monolito(G.jefe.m);aplicaPuertas();G.sa.forEach(function(s,i){if(s.ok)luzSala(s)});dice('ROLLBACK: vuelves a la última decisión escrita.');son('tele')}
function aplicaPuertas(){G.pu.forEach(function(d){d.c.forEach(function(c){M.ce[c]=d.h*d.o})})}
function luzSala(s){for(var y=0;y<s.h;y++)for(var x=0;x<s.w;x++){var c=celda(s.x+x,s.y+y);M.li[c]=Math.min(1,s.te.l+.22)}}
/* ---- Física ---- */
function altos(x,y,r,z){var f=-9,c=99;for(var j=0;j<4;j++){var i=celda(Math.floor(x+(j&1?r:-r)),Math.floor(y+(j&2?r:-r)));if(i<0||M.so[i])return null;f=Math.max(f,M.fl[i]);c=Math.min(c,M.ce[i])}return[f,c]}
function cabe(x,y,r,z,sube){var h=altos(x,y,r,z);return h&&h[0]<=z+(sube||.38)&&h[1]-Math.max(h[0],z)>=.8}
function choca(x,y,r,yo){for(var i=0;i<G.e.length;i++){var e=G.e[i];if(e===yo||e.h<=0||e.st===9)continue;var d=RAD[e.k]+r,a=e.x-x,b=e.y-y;if(a*a+b*b<d*d&&yo!==e)return e}if(G.jefe&&!G.jefe.fin&&Math.hypot(G.jefe.x-x,(G.jefe.y-y)*1.6)<1.1+r)return G.jefe;return null}
function mira(x0,y0,z0,x1,y1,z1){var d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/.13);for(var i=1;i<n;i++){var t=i/n,c=celda(Math.floor(x0+(x1-x0)*t),Math.floor(y0+(y1-y0)*t)),z=z0+(z1-z0)*t;if(c<0||M.so[c]||M.fl[c]>z||M.ce[c]<z)return false}return true}
function salaP(){var c=celda(P.x|0,P.y|0);return M.sa[c]}
/* ---- Sonidos ---- */
function son(k,v){v=v||1;var t=AC&&AC.currentTime;
if(k==='pist'){ruido(.16,.34,3200,300);tono(170,.1,.2,'square',50)}
if(k==='esco'){ruido(.42,.6,2600,120);tono(110,.25,.4,'sawtooth',30);ruido(.05,.2,3000,1200,t+.55);ruido(.06,.24,1800,700,t+.8)}
if(k==='ame'){ruido(.1,.28,4200,500);tono(210,.07,.16,'square',70)}
if(k==='rev'){tono(90,.7,.3,'sawtooth',900);ruido(.6,.2,600,6000)}
if(k==='boom'){ruido(.7,.6,1500,50);tono(80,.5,.45,'sine',24)}
if(k==='golpe'){ruido(.08,.3,1200,300);tono(140,.08,.2,'square',60)}
if(k==='aire'){ruido(.1,.12,900,2600)}
if(k==='puerta'){tono(60,.5,.14,'sawtooth',150);ruido(.5,.12,500,1400)}
if(k==='cierra'){tono(150,.45,.12,'sawtooth',50);ruido(.4,.1,1400,300)}
if(k==='toma'){tono(520,.06,.08,'square',0);tono(780,.09,.08,'square',0,t+.06)}
if(k==='arma'){ruido(.06,.2,2000,800);ruido(.08,.25,1400,500,t+.12);tono(330,.1,.07,'square',0,t+.2)}
if(k==='poder'){[330,440,554,660,880].forEach(function(f,i){tono(f,.12,.08,'square',0,t+i*.06)})}
if(k==='dolor'){tono(260,.16,.2,'sawtooth',120);ruido(.08,.16,900,300)}
if(k==='muere'){tono(320,.7,.24,'sawtooth',50)}
if(k==='tele'){tono(1400,.4,.12,'sawtooth',90);ruido(.4,.2,5000,300)}
if(k==='ok'){[392,523,659,784,1047].forEach(function(f,i){tono(f,.2,.09,'triangle',0,t+i*.07);tono(f/2,.2,.05,'square',0,t+i*.07)})}
if(k==='no'){tono(110,.12,.16,'square',90);tono(90,.16,.16,'square',70,t+.13)}
if(k==='bicho'){tono(90+Math.random()*50,.34,.15*v,'sawtooth',190);tono(53,.3,.1*v,'square',88)}
if(k==='nulo'){tono(700,.4,.08*v,'triangle',180);tono(710,.4,.06*v,'square',90)}
if(k==='fuga'){tono(120,.5,.14*v,'sawtooth',45);ruido(.3,.1*v,400,120)}
if(k==='regre'){tono(200,.45,.13*v,'sawtooth',70);tono(204,.45,.1*v,'square',74)}
if(k==='cae'){tono(240,.45,.17*v,'sawtooth',40);ruido(.35,.2*v,900,100)}
if(k==='fuego'){ruido(.25,.16*v,500,3000);tono(180,.2,.08*v,'sawtooth',420)}
if(k==='menu'){tono(200,.05,.14,'square',120)}if(k==='elige'){ruido(.2,.4,2000,200);tono(120,.16,.2,'square',50)}
if(k==='jefe'){tono(48,1.2,.4,'sawtooth',30);tono(70,1.1,.24,'square',33);ruido(1,.2,300,80)}}
var MU1={b:138,r:'k.h.s.h.k.k.s.hh',rv:.8,p:[{o:'sawtooth',v:.075,d:.13,n:'e2 e2 . g2 e2 . f2 . e2 e2 . b2 . a2 g2 f2 e2 e2 . g2 e2 . a2 . g2 . f2 . d2 . f2 .'},{o:'square',v:.03,d:.12,n:'e3 . . g3 . . f3 . . . . b3 . a3 . . . . . . . . . . . . . . . . . .'},{o:'square',v:.028,d:.24,n:'. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . e4 . . d4 . . b3 . g3 . . . a3 . . . e4 . . d4 . . f4 . e4 . . . . . . .'}]};
var MU2={b:122,r:'k..hs..hk.khs.h.',rv:.8,p:[{o:'sawtooth',v:.075,d:.15,n:'a1 . a1 a2 . a1 c2 . a1 . a1 d#2 . d2 c2 . f1 . f1 f2 . f1 g1 . g1 . b1 . g1 . g#1 .'},{o:'square',v:.026,d:.3,n:'a3 . . . . . e4 . . . d#4 . . . . . c4 . . . . . b3 . . . g#3 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .'}]};
var MUJ={b:158,r:'k.k.s.k.k.k.s.ss',rv:.9,p:[{o:'sawtooth',v:.08,d:.1,n:'d2 d2 d2 . f2 . d2 d2 . g#2 . g2 f2 . d2 . d2 d2 d2 . f2 . d2 d2 . a2 . g#2 g2 . f2 .'},{o:'square',v:.03,d:.2,n:'d4 . . . . . f4 . . . g#4 . . . g4 . . . . . f4 . . . . . . . . . . . d4 . . . . . a4 . . . g#4 . . . f4 . . . . . d4 . . . . . . . . . . .'}]};
/* ---- Combate ---- */
function fx(k,x,y,z,n,s){G.fx.push({k:k,x:x,y:y,z:z,n:n,t:0,s:s||.3})}
function chispa(x,y,z,c,n){for(var i=0;i<n;i++)G.fx.push({k:'px',x:x,y:y,z:z,vx:(Math.random()-.5)*.09,vy:(Math.random()-.5)*.09,vz:Math.random()*.07,c:c,n:30,t:0})}
function hiere(e,d,x,y,z,quien){if(e.m){return hiereJefe(d,x,y,z)}if(e.h<=0)return;e.h-=d;e.vio=1;e.ob=quien?G.e.indexOf(quien):-1;
if(e.k==='barr'){if(e.h<=0){e.h=0;e.st=9;explota(e.x,e.y,e.z+.4,2.6,70);dice(Math.random()<.5?'npm install: 1.204 paquetes. Explotó.':'node_modules, el objeto más pesado del universo.')}return}
fx('san',e.x+(x-e.x)*.5,e.y+(y-e.y)*.5,z,4,.3);chispa(e.x,e.y,z,e.k==='nulo'?0xffffb478:e.k==='fuga'?0xffb45ae6:0xff3cc85a,4);
if(e.h<=0){e.st=8;e.t=0;e.gib=e.h<-18;G.mu++;P.cara=2;P.cx=40;son('cae');if(Math.random()<.4)G.it.push({k:Math.random()<.5?'conf':'bala',x:e.x,y:e.y,v:1,ex:1});if(e.k==='regre'&&!e.rv&&!e.gib)e.rv=1;if(e.s>=0&&!(e.rv===1)){G.sa[e.s].n--;revisa(e.s)}chispa(e.x,e.y,z,0xff28b43c,14);if(e.gib)FRENO=2}
else if(Math.random()<(e.k==='fuga'?.35:.7)){e.st=3;e.t=0}}
function revisa(i){var s=G.sa[i];if(s.n>0||s.ok||G.jefe)return;s.ok=1;s.ec=G.t;luzSala(s);son('ok');FRENO=5;var n=s.pa.map(function(k){return M.pan[k].n});anuncia('SALA ESTABLE',n.length>2?n.slice(0,-1).join(', ')+' y '+n[n.length-1]:n.join(' y '));if(G.sa.every(function(s){return s.ok}))setTimeout(function(){dice('Todo en pie. Busca la SALIDA.',300)},1800)}
function explota(x,y,z,r,d){fx('exp',x,y,z,4,1.6);son('boom');chispa(x,y,z,0xff28a0ff,22);P.tem=Math.max(P.tem||0,14/(1+Math.hypot(P.x-x,P.y-y)*.5));G.e.forEach(function(e){var q=Math.hypot(e.x-x,e.y-y);if(q<r&&e.h>0)hiere(e,d*(1-q/r)+8,x,y,e.z+.4)});var q=Math.hypot(P.x-x,P.y-y);if(q<r*.8)dana(d*.5*(1-q/r),x,y)}
function dana(d,x,y,qn){if(P.h<=0||P.dios)return;d=Math.round(d*[.6,1,1.3][DIF]);if(P.ar>0){var a=Math.min(P.ar,Math.ceil(d*.6));P.ar-=a;d-=a;if(P.ar<=0)dice('Se acabó la operación cubierta.')}P.h-=d;P.dol=Math.min(24,P.dol+d*.8+4);P.cara=1;P.cx=30;P.cd=Math.sin(Math.atan2(y-P.y,x-P.x)-P.a);P.tem=Math.max(P.tem||0,6);son('dolor');if(P.h<=0){P.h=0;P.mu=1;son('muere');P.t0=G.t}}
function rayo(a,mx,dm,melee){var dx=Math.cos(a),dy=Math.sin(a),lim=mx,z=P.z+.58;
for(var s=.1;s<mx;s+=.08){var c=celda(Math.floor(P.x+dx*s),Math.floor(P.y+dy*s));if(c<0||M.so[c]||M.ce[c]-M.fl[c]<.3||M.fl[c]>z+.25){lim=s;break}}
var bl=null,bd=lim;G.e.forEach(function(e){if(e.h<=0||e.st===9)return;var ex=e.x-P.x,ey=e.y-P.y,f=ex*dx+ey*dy,l=Math.abs(ex*dy-ey*dx);if(f>0&&f<bd&&l<RAD[e.k]+(melee?.35:.06)&&mira(P.x,P.y,z,e.x,e.y,e.z+.45)){bd=f;bl=e}});
var J=G.jefe;if(J&&!J.fin){var ex=J.x-P.x,ey=J.y-P.y,f=ex*dx+ey*dy,l=ex*dy-ey*dx;if(f>0&&f<bd&&Math.abs(l)<1.05){bd=f;bl=J;hiereJefe(dm,-l,0);chispa(P.x+dx*(f-.3),P.y+dy*(f-.3),1,0xff40a0ff,3);return 1}}
if(bl){hiere(bl,dm,P.x+dx*bd,P.y+dy*bd,bl.z+.5);return 1}if(lim<mx&&!melee){fx('hum',P.x+dx*(lim-.06),P.y+dy*(lim-.06),z-.05+(Math.random()-.5)*.12,4,.24)}return 0}
/* Los módulos se migran uno por uno: solo cae el que está frente a la mira. */
function hiereJefe(d,l){var J=G.jefe;if(J.fin)return;var b=-1,m=9;for(var i=0;i<5;i++)if(J.m[i]){var q=Math.abs((MOD[i][0]-64)/64*1.35-l);if(q<m){m=q;b=i}}if(b<0)return;J.hm[b]-=d;J.d=5;if(J.hm[b]<=0){J.m[b]=0;var k=J.m.reduce(function(a,b){return a+b},0);son('boom');son('jefe');FRENO=8;P.tem=18;monolito(J.m);G.serv=(G.serv||0)+1;var an=G.serv/5*6.283;G.it.push({k:'serv',x:J.x+Math.cos(an)*6,y:J.y+5.6+Math.sin(an)*4.6,v:1,fijo:1});for(var q=0;q<3;q++)fx('exp',J.x+(MOD[b][0]-64)/50,J.y+.3,2.4-MOD[b][1]/66+Math.random()*.3,4,1.2);
if(k){anuncia('MÓDULO MIGRADO '+(5-k)+' DE 5','El sistema viejo sigue funcionando mientras tanto');for(q=0;q<1+DIF;q++)pon(q%2?'nulo':'bicho',J.x+(q%2?3:-3),J.y+1,0,1)}
else{J.fin=1;J.t=0;G.sa[0].n=0;musica(null);anuncia('EL MONOLITO CAYÓ','Por partes, sin apagar nada');G.e.forEach(function(e){if(e.h>0)hiere(e,999,e.x,e.y,e.z+.4)})}}}
function dispara(){var w=P.w,A0=ARM[w];if(A0.a&&P[A0.a]<A0.c){P.wt=14;son('no');for(var k=5;k>0;k--)if(P.ws[k]&&k!==5&&(!ARM[k].a||P[ARM[k].a]>=ARM[k].c)){cambia(k);break}return}
if(A0.a)P[A0.a]-=A0.c;var au=function(){return P.a+(Math.random()-.5)*.03};P.ru=30;
if(w===1){P.wt=22;P.wf=22;son('aire');if(rayo(P.a,1.5,24+Math.random()*16,1)){son('golpe');FRENO=3;P.tem=4}}
if(w===2){P.wt=15;P.wf=15;son('pist');rayo(au(),30,11+Math.random()*7);P.bri=4}
if(w===3){P.wt=50;P.wf=50;son('esco');P.bri=7;P.tem=6;P.vx-=Math.cos(P.a)*.03;P.vy-=Math.sin(P.a)*.03;var h=0;for(var i=0;i<12;i++)h+=rayo(P.a+(Math.random()-.5)*.2,18,8+Math.random()*5);if(h>5)FRENO=3}
if(w===4){P.wt=5;P.wf=6;P.gir=(P.gir||0)^1;son('ame');rayo(P.a+(Math.random()-.5)*.07,30,9+Math.random()*6);P.bri=3}
if(w===5){P.wt=60;P.wf=30;son('rev');P.bri=16;P.tem=10;G.pr.push({k:'pla',x:P.x+Math.cos(P.a)*.4,y:P.y+Math.sin(P.a)*.4,z:P.z+.45,vx:Math.cos(P.a)*.16,vy:Math.sin(P.a)*.16,mi:1,d:60})}}
function cambia(w){if(P.ws[w]&&w!==P.w&&!P.nw){P.nw=w;son('arma')}}
/* ---- Paso del mundo ---- */
var SENS=.0032,GX=0,PALO={x:0,y:0},prev='';
function usa(){var dx=Math.cos(P.a),dy=Math.sin(P.a);for(var s=.2;s<1.7;s+=.1){var x=Math.floor(P.x+dx*s),y=Math.floor(P.y+dy*s),c=celda(x,y);if(c<0)return;if(M.pu[c]!=null){abre(G.pu[M.pu[c]]);return}if(M.so[c])break}
var t=frente();if(!t)return;if(t.sal){if(G.sa.every(function(s){return s.ok})){M.ca[t.id].on=1;son('ok');modo='fin-nivel';SIG=0;tm=0;musica(null)}else{dice(D0.lidera[1].t+' Falta: '+G.sa.map(function(s,i){return s.ok?0:'sala '+(i+1)}).filter(Boolean).join(', ')+'.',260);son('no')}return}
var p=M.pan[t.p];if(!G.sa[t.s].ok){dice('Sin señal. Primero limpia la sala.');son('no');return}if(p.s){son('elige');location.hash='#caso-'+p.s}else{LEE=p;modo='lee';son('elige');suelta()}}
var LEE=null;
function abre(d){if(d.e===1||d.o>=1)return;if(d.k==='llave'&&!G.llave){if(G.avl!==1){G.avl=1;dice('Necesitas la llave azul: está en esta misma sala.');son('no');setTimeout(function(){G.avl=0},900)}return}if(d.k==='sec'&&!d.vi){d.vi=1;G.sec=1;anuncia('SALA SECRETA','Lo que pasa por fuera del trabajo')}d.e=1;son('puerta')}
/* Lo que hay en la pared, justo enfrente */
function frente(){var dx=Math.cos(P.a),dy=Math.sin(P.a),x=Math.floor(P.x),y=Math.floor(P.y),sx=Math.sign(dx)||1,sy=Math.sign(dy)||1,tx=(sx>0?x+1-P.x:P.x-x)/Math.abs(dx||1e-6),ty=(sy>0?y+1-P.y:P.y-y)/Math.abs(dy||1e-6);for(var i=0;i<4;i++){var l,t;if(tx<ty){t=tx;x+=sx;tx+=1/Math.abs(dx||1e-6);l=sx>0?3:1}else{t=ty;y+=sy;ty+=1/Math.abs(dy||1e-6);l=sy>0?0:2}if(t>2.6)return null;var c=celda(x,y);if(c<0)return null;if(M.so[c]){var f=M.ca[c*4+l];if(f)f.id=c*4+l;return f||null}}return null}
function mueve(){var ad=(A.u?1:0)-(A.d?1:0)-EJE.y-PALO.y,la=(A.sr?1:0)-(A.sl?1:0)+EJE.x,gi=(A.r?1:0)-(A.l?1:0)+EJE.rx*1.3+PALO.x*(Math.abs(PALO.y)>.6?.7:1);
P.ag=(P.ag||0)*.7+gi*.3;P.a+=P.ag*.052+GX;GX=0;ad=Math.max(-1,Math.min(1,ad));la=Math.max(-1,Math.min(1,la));var ac=.0105,c=Math.cos(P.a),s=Math.sin(P.a);P.vx+=(c*ad-s*la)*ac;P.vy+=(s*ad+c*la)*ac;P.vx*=.88;P.vy*=.88;
var nx=P.x+P.vx,ny=P.y+P.vy;if(cabe(nx,P.y,.24,P.z)&&!choca(nx,P.y,.2,P))P.x=nx;else{if(!cabe(nx,P.y,.24,P.z))toca(nx+Math.sign(P.vx)*.3,P.y);P.vx=0}if(cabe(P.x,ny,.24,P.z)&&!choca(P.x,ny,.2,P))P.y=ny;else{if(!cabe(P.x,ny,.24,P.z))toca(P.x,ny+Math.sign(P.vy)*.3);P.vy=0}
var h=altos(P.x,P.y,.24,P.z),f=h?h[0]:0;if(f>P.z)P.z+=Math.min(.06,f-P.z);else if(f<P.z){P.vz-=.006;P.z=Math.max(f,P.z+P.vz);if(P.z===f)P.vz=0}
var v=Math.hypot(P.vx,P.vy);P.vb=v;P.bob+=v*3.1;var ce=celda(P.x|0,P.y|0);M.vis[ce]=1;if(M.slime[ce]&&P.z<=M.fl[ce]+.02&&G.t%32===0){dana(5,P.x,P.y);if(!G.dt){G.dt=1;dice('Deuda técnica: quema más mientras más te quedas.',260)}}}
/* Las puertas se abren solas al empujarlas: así también se juega con el dedo. */
function toca(x,y){var c=celda(Math.floor(x),Math.floor(y));if(c>=0&&M.pu[c]!=null){var d=G.pu[M.pu[c]];if(d.k!=='sec')abre(d)}}
function toma(i){var k=i.k,t='';if(k==='serv')return;if(k==='dec'){if(i.s===G.ul||G.sa.some(function(s){return s.v===2}))return;i.v=0;G.ul=i.s;salva();return}
if(k==='bala'){if(P.ba>=200)return;P.ba=Math.min(200,P.ba+(i.ex?8:24));t='Una caja de tests.'}if(k==='cart'){if(P.ca>=60)return;P.ca=Math.min(60,P.ca+10);t='Cartuchos: se gastan de a dos.'}if(k==='cel'){P.ce=Math.min(80,P.ce+20);t='Una revisión más.'}
if(k==='cafe'){if(P.h>=100)return;P.h=Math.min(100,P.h+25);t='Un tinto. +25 de salud.'}if(k==='conf'){P.h=Math.min(200,P.h+2);t=D0.lidera[2].t+' +2 de confianza.'}
if(k==='audi'){P.ar=100;t=D0.lidera[0].t+' '+D0.lidera[0].d;son('poder')}if(k==='inv'){G.inv=1;for(var c=0;c<M.vis.length;c++)if(!M.so[c])M.vis[c]=1;t=D0.modos[0].t+' Mapa completo: '+(W.matchMedia('(pointer:coarse)').matches?'botón MAPA':'tecla Tab')+'.';son('poder')}
if(k==='llave'){G.llave=1;t='La llave azul.';son('poder')}if(k==='meg'){P.h=200;P.ar=Math.max(P.ar,100);t='Descanso de verdad: salud al 200 %.';son('poder')}
if(k==='esco'){P.ws[3]=1;P.ca+=8;cambia(3);t=D0.modos[1].t+' '+D0.modos[1].d}if(k==='ame'){P.ws[4]=1;P.ba+=40;cambia(4);t=D0.modos[2].t+' '+D0.modos[2].d}if(k==='rev'){P.ws[5]=1;P.ce+=40;cambia(5);t=D0.lidera[3].t+' Limpia todo lo que está a la vista.'}
i.v=0;i.rt=G.t+900;if(!i.ex)G.itn++;P.rec=8;if(/esco|ame|rev/.test(k)){P.cara=3;P.cx=60}else if(!/inv|audi|llave|meg/.test(k))son('toma');dice(t,t.length>60?340:150)}
function piensa(e){e.t++;if(e.st===9)return;if(e.st===8){if(e.rv===1&&e.t>420){if(Math.hypot(e.x-P.x,e.y-P.y)>1&&!choca(e.x,e.y,.3,e)){e.rv=2;e.h=45;e.st=0;e.t=0;e.vio=1;G.mu--;son('regre');dice('Una regresión: lo que ya estaba arreglado, volvió.',240)}}return}
if(e.k==='barr')return;var tx=P.x,ty=P.y,tz=P.z+.5,ob=e.ob>=0&&G.e[e.ob]&&G.e[e.ob].h>0&&e.ob!==G.e.indexOf(e)?G.e[e.ob]:null;if(ob){tx=ob.x;ty=ob.y;tz=ob.z+.4;if(Math.random()<.004)e.ob=-1}
var d=Math.hypot(tx-e.x,ty-e.y);if(!e.vio){if(e.t%10===0&&(salaP()===e.s||e.s<0)&&(P.ru>0||mira(e.x,e.y,e.z+.6,P.x,P.y,P.z+.6))){e.vio=1;son(e.k,1/(1+d*.12))}return}
if(e.k==='nulo')e.fl=Math.sin(G.t*.06+e.x*9)*.08+.12;if(e.k==='fuga')e.cr=Math.min(1.9,(e.cr||1)+.0009);
if(e.st===3){if(e.t>12){e.st=0;e.t=0}return}
if(e.st===2){if(e.t===16&&d<30){if(d<1.15+(e.k==='fuga'?.4:0)&&e.k!=='nulo'){if(ob)hiere(ob,12,e.x,e.y,ob.z+.4,e);else{dana(e.k==='bicho'?9:e.k==='fuga'?16:12,e.x,e.y);son('golpe')}}else if(e.k!=='bicho'&&mira(e.x,e.y,e.z+.6,tx,ty,tz)){son('fuego',1/(1+d*.1));var n=e.k==='regre'?2:1;for(var q=0;q<n;q++){var a=Math.atan2(ty-e.y,tx-e.x)+(n>1?(q-.5)*.16:0),v=[.055,.075,.095][DIF],z=e.z+.6;G.pr.push({k:e.k==='nulo'?'orb':'fue',x:e.x+Math.cos(a)*.4,y:e.y+Math.sin(a)*.4,z:z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(tz-z)/(d/v||1),d:e.k==='regre'?9:e.k==='fuga'?13:10,de:e.k,qn:G.e.indexOf(e)})}}}if(e.t>30){e.st=0;e.t=0;e.co=30+Math.random()*50}return}
/* camina hacia ti, con rodeos */
if(e.co>0)e.co--;if((e.gi=(e.gi||0)-1)<0){e.gi=14+Math.random()*30;var a=Math.atan2(ty-e.y,tx-e.x)+(Math.random()-.5)*(d>2.5?1.7:.5);if(e.tr)a+=(Math.random()<.5?1:-1)*1.6;e.tr=0;e.dx=Math.cos(a);e.dy=Math.sin(a)}
var v=VEL[e.k]*[.8,1,1.2][DIF],nx=e.x+e.dx*v,ny=e.y+e.dy*v,r=RAD[e.k],ok=0,sb=e.k==='nulo'?.9:.4;
if(d>.72){if(cabe(nx,e.y,r,e.z,sb)&&!choca(nx,e.y,r*.8,e)&&!(Math.hypot(nx-P.x,e.y-P.y)<.62)){e.x=nx;ok=1}if(cabe(e.x,ny,r,e.z,sb)&&!choca(e.x,ny,r*.8,e)&&!(Math.hypot(e.x-P.x,ny-P.y)<.62)){e.y=ny;ok=1}if(!ok){e.tr=1;e.gi=Math.min(e.gi,3)}}
var h=altos(e.x,e.y,r*.7);if(h)e.z+=(h[0]-e.z)*.25;
if(!e.co){if(d<1.1&&e.k!=='nulo'||d<13&&e.k!=='bicho'&&Math.random()<.032&&mira(e.x,e.y,e.z+.6,tx,ty,tz)){e.st=2;e.t=0;if(Math.random()<.4)son(e.k,1/(1+d*.12))}}}
function jefe(){var J=G.jefe;J.t++;if(J.d>0)J.d--;if(J.fin){J.z-=.012;P.tem=Math.max(P.tem||0,5);if(J.t%7===0&&J.t<190){fx('exp',J.x+(Math.random()-.5)*2,J.y+.4,Math.random()*2,4,1+Math.random());son('boom')}if(J.t>230){modo='final';SIG=0;tm=0;musica(null);guardar('gano',1);suelta()}return}
var k=5-J.m.reduce(function(a,b){return a+b},0),d=Math.hypot(P.x-J.x,P.y-J.y),a=Math.atan2(P.y-J.y,P.x-J.x),ca=Math.max(46,110-k*14);J.x+=Math.sin(G.t*.008)*.012*(1+k*.4);
if(J.t%ca===0){son('fuego');var n=k>2?5:3;for(var i=0;i<n;i++){var b=a+(i-(n-1)/2)*.22;G.pr.push({k:'fue',x:J.x+Math.cos(b)*1.1,y:J.y+Math.sin(b)*1.1,z:1.2,vx:Math.cos(b)*.07,vy:Math.sin(b)*.07,vz:-.7/(d/.07),d:11,de:'mono',qn:-1})}}
if(J.t%420===200){son('jefe');P.tem=8;for(i=0;i<14;i++){b=i/14*6.283;G.pr.push({k:'orb',x:J.x+Math.cos(b),y:J.y+Math.sin(b),z:.5,vx:Math.cos(b)*.045,vy:Math.sin(b)*.045,vz:0,d:9,de:'mono',qn:-1})}}
if(J.t%600===300&&G.e.filter(function(e){return e.h>0}).length<4)pon(k>1?'nulo':'bicho',J.x+(Math.random()<.5?-4:4),J.y+2,0,1)}
function mundo(){G.t++;if(G.mt>0)G.mt--;if(G.ban[2]>0)G.ban[2]--;if(P.dol>0)P.dol-=.8;if(P.bri>0)P.bri--;if(P.rec>0)P.rec--;if(P.cx>0)P.cx--;else P.cara=0;if(P.tem>0)P.tem*=.86;if(P.ru>0)P.ru--;
if(P.mu){P.z2=Math.max(-.4,(P.z2||0)-.02);P.wy+=3;if(G.t-P.t0>40&&(N.f||N.e||N.toque)||G.t-P.t0>150)vuelve();}
else{P.z2=0;mueve();for(var k=1;k<6;k++)if(N[k])cambia(k);if(N.q){for(k=1;k<6;k++){var w=(P.w-1+k)%5+1;if(P.ws[w]&&(!ARM[w].a||P[ARM[w].a]>=ARM[w].c)){cambia(w);break}}}
if(P.nw){P.wy+=7;if(P.wy>70){P.w=P.nw;P.nw=0}}else if(P.wy>0)P.wy=Math.max(0,P.wy-7);if(P.wt>0)P.wt--;if(P.wf>0)P.wf--;if((A.f||A.raton)&&!P.wt&&!P.nw&&P.wy<8)dispara();if(N.e)usa()}
G.pu.forEach(function(d){if(d.e===1){d.o+=.045;if(d.o>=1){d.o=1;d.e=0;d.t=170}aplica(d)}else if(d.o>=1&&d.k!=='sec'){if(--d.t<0){var lib=d.c.every(function(c){var x=c%M.w+.5,y=(c/M.w|0)+.5;return Math.hypot(P.x-x,P.y-y)>1.1&&!G.e.some(function(e){return Math.hypot(e.x-x,e.y-y)<1})});if(lib){d.e=2;son('cierra')}else d.t=30}}if(d.e===2){d.o-=.045;if(d.o<=0){d.o=0;d.e=0}aplica(d)}});
for(k=0;k<G.e.length;k++)piensa(G.e[k]);if(G.jefe)jefe();
G.it.forEach(function(i){if(!i.v){if(i.re&&G.t>i.rt)i.v=1;return}if(!P.mu&&Math.hypot(i.x-P.x,i.y-P.y)<(i.k==='dec'?1.3:.55))toma(i)});
G.pr=G.pr.filter(function(p){p.x+=p.vx;p.y+=p.vy;p.z+=p.vz||0;var c=celda(Math.floor(p.x),Math.floor(p.y)),h=0;if(c<0||M.so[c]||M.fl[c]>p.z||M.ce[c]<p.z)h=1;
if(!h)for(var i=0;i<G.e.length;i++){var e=G.e[i];if(e.h>0&&e.st!==9&&i!==p.qn&&Math.hypot(e.x-p.x,e.y-p.y)<RAD[e.k]+.1){if(!p.mi&&e.k===p.de)continue;h=1;if(!p.mi)hiere(e,p.d,p.x,p.y,p.z,G.e[p.qn])}}
if(p.mi&&G.jefe&&!G.jefe.fin&&Math.hypot(G.jefe.x-p.x,G.jefe.y-p.y)<1)h=1;
if(!p.mi&&!P.mu&&Math.hypot(P.x-p.x,P.y-p.y)<.34&&Math.abs(p.z-P.z-.4)<.6){dana(p.d,p.x-p.vx*9,p.y-p.vy*9);h=1}
if(h){if(p.mi){fx('exp',p.x-p.vx,p.y-p.vy,p.z,4,2);son('boom');P.tem=12;P.bri=20;var n=0;G.e.forEach(function(e){if(e.h>0&&e.k!=='barr'&&mira(P.x,P.y,P.z+.6,e.x,e.y,e.z+.5)){hiere(e,90,e.x,e.y,e.z+.4);n++}});if(G.jefe&&!G.jefe.fin)hiereJefe(130,0);if(n)dice('Revisión de código: '+n+(n===1?' problema menos.':' problemas menos.'))}else fx('exp',p.x-p.vx,p.y-p.vy,p.z,4,.6)}return!h});
G.fx=G.fx.filter(function(f){f.t++;if(f.k==='px'){f.x+=f.vx;f.y+=f.vy;f.vz-=.0045;f.z+=f.vz;return f.t<f.n&&f.z>-.3}return f.t<f.n*5});
var s=salaP();if(s>=0&&!G.sa[s].v){G.sa[s].v=1}
/* luz enferma en las salas sin limpiar */if(G.t%4===0)G.sa.forEach(function(q,i){if(q.ok||q.sec)return;var l=q.te.l*(CALMA?.9:Math.random()<.08?.45:.9+Math.random()*.1);if(Math.abs((q.la||0)-l)<.05)return;q.la=l;for(var y=0;y<q.h;y++)for(var x=0;x<q.w;x++){var c=celda(q.x+x,q.y+y);if(!M.slime[c])M.li[c]=l}})}
function aplica(d){d.c.forEach(function(c){M.ce[c]=d.h*d.o})}
/* ---- Pintor: un rayo por columna, con piso y techo de altura variable ---- */
var CB=new Float32Array(AN);
function escena(px,py,pz,ang,tem){var ca=Math.cos(ang),sa=Math.sin(ang),ex=P?P.bri:0,hor=HOR+tem,dg=TT>>3&3,cie=TX.cie,des=((ang/6.28318*256*4)%256+256)%256,rk=TT>>4&1?'rak1':'rak0',X0=px|0,Y0=py|0;
for(var x=0;x<AN;x++){var cx=(x-159.5)/FOC,rx=ca-sa*cx,ry=sa+ca*cx,mx=Math.floor(px),my=Math.floor(py),sx=rx<0?-1:1,sy=ry<0?-1:1,ddx=Math.abs(1/(rx||1e-9)),ddy=Math.abs(1/(ry||1e-9)),tx=(sx>0?mx+1-px:px-mx)*ddx,ty=(sy>0?my+1-py:py-my)*ddy,yt=0,yb=VH,t0=.0001,c=celda(mx,my),cs=(((x-160)*.8+des)%256+256)%256|0;
for(var it=0;it<70;it++){var t1,ld;if(tx<ty){t1=tx;ld=0}else{t1=ty;ld=1}if(t1<1e-4)t1=1e-4;
var fz=M.fl[c],cz=M.ce[c],luz=M.li[c],k1=FOC/t1,yf=hor+(pz-fz)*k1,yc=hor-(cz-pz)*k1,base=26-luz*31-ex*.8;
/* piso */var d,l,v,o,y,yi;
if(pz>fz){yi=Math.ceil(yf);if(yi<yt)yi=yt;if(yi<yb){var ft=M.ft[c];if(ft==='deu0')ft='deu'+dg;var tf=TX[ft].d,h=(pz-fz)*FOC;for(y=yb-1;y>=yi;y--){d=h/(y+.5-hor);l=base+d*1.15|0;if(l<0)l=0;else if(l>31)l=31;o=y*AN+x;PX[o]=LUZ[l][tf[(((py+ry*d)*64&63)<<6)|((px+rx*d)*64&63)]];ZB[o]=d}yb=yi}}
/* techo o cielo */
var ct=M.ct[c];yi=Math.floor(yc);if(yi>yb)yi=yb;if(yi>yt){if(!ct){for(y=yt;y<yi;y++){o=y*AN+x;v=y*.95+26|0;PX[o]=RGB[cie.d[(v>127?127:v<0?0:v)*256+cs]];ZB[o]=999}}else{var tc=TX[ct].d,hc=(cz-pz)*FOC,lm=ct==='lam';for(y=yt;y<yi;y++){d=hc/(hor-y-.5);l=(lm?base*.3:base)+d*1.15|0;if(l<0)l=0;else if(l>31)l=31;o=y*AN+x;PX[o]=LUZ[l][tc[(((py+ry*d)*64&63)<<6)|((px+rx*d)*64&63)]];ZB[o]=d}}yt=yi}
if(yt>=yb)break;
if(ld){my+=sy;ty+=ddy}else{mx+=sx;tx+=ddx}var n=celda(mx,my);if(n<0)break;
var u=ld?px+rx*t1:py+ry*t1;u-=Math.floor(u);if(ld?sy>0:sx<0)u=1-u;var ut=u*64&63;
l=base+t1*1.15+(ld?2:0)|0;if(l<0)l=0;else if(l>31)l=31;var ps=1/k1,wt=M.wt[n];if(wt==='rak0')wt=rk;var tw=TX[wt].d,L=LUZ[l],z;
var nf=M.so[n]?99:M.fl[n],nc=M.so[n]?99:M.ce[n];
if(nf>fz){var y0=nf===99?yt:Math.max(yt,Math.ceil(hor-(nf-pz)*k1)),anc=nf===99?0:nf;for(y=y0;y<yb;y++){z=pz-(y+.5-hor)*ps;o=y*AN+x;PX[o]=L[tw[((anc-z)*64&63)<<6|ut]];ZB[o]=t1}
if(nf===99){var ln=ld?(sy>0?0:2):(sx>0?3:1),fa=M.ca[n*4+ln];if(fa){if(fa.sal){var te=TX[G.sa.every(ok1)?'sal1':'sal'].d;for(y=y0;y<yb;y++){z=pz-(y+.5-hor)*ps;if(z>.2&&z<1.2){o=y*AN+x;PX[o]=LUZ[l>>1][te[((1.2-z)*64|0)<<6|ut]]}}}
else{var s=G.sa[fa.s],pa=M.pan[fa.p],enc=s.ok&&(!s.ec||G.t-s.ec>20+fa.p%4*14),T=enc?pa.tx:RUIDO[(TT>>3)%2+(TT%97<9?1:0)],uu=(fa.u+u)*64|0;if(uu>127)uu=127;var LL=LUZ[enc?0:l>>1];for(y=y0;y<yb;y++){z=1.76-(pz-(y+.5-hor)*ps);if(z>0&&z<1.4375){PX[y*AN+x]=LL[T.d[(z*64|0)*128+uu]]}}}}
break}
if(y0<yb)yb=y0}
if(nc<cz&&!(ct===''&&M.ct[n]==='')){var y1=Math.min(yb,Math.floor(hor-(nc-pz)*k1)+0),te2=M.pu[n]!=null?nc:0;for(y=yt;y<y1;y++){z=pz-(y+.5-hor)*ps;o=y*AN+x;PX[o]=L[tw[((te2-z)*64&63)<<6|ut]];ZB[o]=t1}if(y1>yt)yt=y1}
if(yt>=yb)break;c=n;t0=t1}
}}
function ok1(s){return s.ok}
/* Figura de frente a la cámara, recortada punto a punto contra la profundidad. */
function figura(s,x,y,z,alto,luz,px,py,pz,ca,sa,tem,flip,fan){var dx=x-px,dy=y-py,d=dx*ca+dy*sa;if(d<.2)return;var l=-dx*sa+dy*ca,k=FOC/d,an=alto*s.w/s.h,xc=160+l*k,w=an*k,h=alto*k,yb=HOR+tem+(pz-z)*k,x0=Math.round(xc-w/2),y0=Math.round(yb-h),x1=Math.round(xc+w/2),y1=Math.round(yb);if(x1<0||x0>=AN||w<1)return;var li=24-luz*31-(P?P.bri*.8:0)+d*1.2|0;li=li<0?0:li>31?31:li;var L=LUZ[li];
for(var a=Math.max(0,x0);a<Math.min(AN,x1);a++){var u=(a-x0)*s.w/(x1-x0)|0;if(flip)u=s.w-1-u;for(var b=Math.max(0,y0);b<Math.min(VH,y1);b++){var o=b*AN+a;if(ZB[o]<d)continue;var q=s.d[((b-y0)*s.h/(y1-y0)|0)*s.w+u];if(q===255)continue;if(fan&&(a+b)%2)continue;PX[o]=L[q]}}}
var ALT={bicho:.95,nulo:.95,fuga:.9,regre:1.12};
function dibujaMundo(px,py,pz,a,tem){escena(px,py,pz,a,tem);var ca=Math.cos(a),sa=Math.sin(a),li=[],pone=function(x,y,f){li.push([(x-px)*ca+(y-py)*sa,f])},lu=function(x,y){var c=celda(x|0,y|0);return c<0?.5:M.li[c]};
G.e.forEach(function(e){if(e.st===9)return;pone(e.x,e.y,function(){var n,al=ALT[e.k];if(e.k==='barr'){figura(SP.barr,e.x,e.y,e.z,.62,lu(e.x,e.y),px,py,pz,ca,sa,tem);return}var p=e.st===8?4+Math.min(3,e.t/6|0):e.st===3?3:e.st===2?2:e.vio?(e.t>>3)&1:0;figura(SP[e.k+p],e.x,e.y,e.z+(e.st===8?0:e.fl||0),al*(e.cr||1),lu(e.x,e.y),px,py,pz,ca,sa,tem,e.st<2&&(e.t>>4)&1&&e.k!=='regre')})});
G.it.forEach(function(i){if(!i.v)return;pone(i.x,i.y,function(){var s=SP[i.k==='dec'?'dec'+(TT>>4&1):i.k],c=celda(i.x|0,i.y|0),br=/esco|ame|rev|audi|inv|llave|meg|dec|serv/.test(i.k);figura(s,i.x,i.y,Math.max(0,M.fl[c])+(i.k==='meg'?.2+Math.sin(TT*.06)*.06:0),s.h/(i.k==='dec'?56:62),br&&TT>>3&1?1.3:Math.max(.7,lu(i.x,i.y)),px,py,pz,ca,sa,tem)})});
G.pr.forEach(function(p){pone(p.x,p.y,function(){figura(SP[p.k+(TT>>2&1)],p.x,p.y,p.z-.17,p.mi?.6:.34,2,px,py,pz,ca,sa,tem)})});
G.fx.forEach(function(f){pone(f.x,f.y,function(){if(f.k==='px'){var dx=f.x-px,dy=f.y-py,d=dx*ca+dy*sa;if(d<.2)return;var k=FOC/d,a=160+(-dx*sa+dy*ca)*k|0,b=HOR+tem+(pz-f.z)*k|0,w=Math.max(1,k*.025|0);for(var i=0;i<w;i++)for(var j=0;j<w;j++){var X=a+i,Y=b+j;if(X>=0&&X<AN&&Y>=0&&Y<VH&&ZB[Y*AN+X]>d)PX[Y*AN+X]=f.c}return}var s=SP[f.k+Math.min(3,f.t/5|0)];figura(s,f.x,f.y,f.z-f.s/2,f.s,2,px,py,pz,ca,sa,tem)})});
if(G.jefe&&G.jefe.z>-2.6){var J=G.jefe;pone(J.x,J.y,function(){figura(SP.mono,J.x+(J.d?(Math.random()-.5)*.06:0),J.y,J.z,3.5,J.d?1.4:.9,px,py,pz,ca,sa,tem)})}
li.sort(function(a,b){return b[0]-a[0]}).forEach(function(q){if(q[0]>.2)q[1]()})}
function pegaArma(){var w=P.w,s='w'+w+'a',f=P.wf,b=P.vb*600,ox=Math.cos(P.bob*.9)*Math.min(12,b*.16),oy=Math.abs(Math.sin(P.bob*.9))*Math.min(8,b*.1),ret=0;
if(w===1&&f>4)s='w1b';if(w===2){if(f>10)s='w2b';ret=f>6?(f-6)*1.2:0}if(w===3){if(f>42)s='w3b';else if(f>8&&f<36)s='w3c';ret=f>36?(f-36)*1.6:0}if(w===4&&f>0){s=P.gir?'w4b':'w4c';ret=3}if(w===5&&f>14){s='w5b';ret=(f-14)*.8}
var g=SP[s],x0=90+ox|0,y0=VH-90+oy+P.wy+ret|0,c=celda(P.x|0,P.y|0),l=31-Math.max(.55,M.li[c])*31-P.bri*2|0;l=l<0?0:l>31?31:l;var L=LUZ[l];if(w===1&&f>4)x0-=(f-4)*2;for(var y=0;y<96;y++){var Y=y0+y;if(Y<0||Y>=VH)continue;for(var x=0;x<140;x++){var q=g.d[y*140+x];if(q!==255&&x0+x>=0&&x0+x<AN)PX[Y*AN+x0+x]=L[q]}}}
/* ---- Barra de estado, con la cara ---- */
var BAR=lienzo(320,32,function(x){SEM=3;x.fillStyle='#4a4740';x.fillRect(0,0,320,32);grano(x,320,32,1500,.12);[[0,46],[46,58],[104,38],[142,36],[178,58],[236,30],[266,54]].forEach(function(p){x.fillStyle='#8a8678';x.fillRect(p[0],0,1,32);x.fillStyle='#1c1a16';x.fillRect(p[0]+p[1]-1,0,1,32)});x.fillStyle='#9a9688';x.fillRect(0,0,320,1);x.fillStyle='#0c0b0a';x.fillRect(144,2,32,29);[['TESTS',23],['SALUD',75],['ARMAS',123],['APOYO',207]].forEach(function(t){txt(x,t[0],t[1],22,'#c9c2ac',1,1,'#1a1814')})});
function cifra(s,x,y){txt(X,s,x+1,y+1,'#2a0402',2,2);txt(X,s,x,y,'#c81c10',2,2);X.save();X.beginPath();X.rect(0,y,320,6);X.clip();txt(X,s,x,y,'#ff5a3a',2,2);X.restore()}
function cara(){var h=P.h,n=h>=80?0:h>=60?1:h>=40?2:h>=20?3:4,c=P.cara,g=P.dios,mx=c===1?(P.cd>.35?1:P.cd<-.35?-1:0):P.cx?0:[0,0,1,0,-1,0,0,1][(G.t/60|0)%8],q=function(cl,a,b,w,h){X.fillStyle=cl;X.fillRect(147+a,3+b,w,h)};X.save();X.beginPath();X.rect(144,2,32,29);X.clip();var pi=n>3?'#b8a48c':'#c98f66',so=n>3?'#8c7a66':'#9c6440';
q('#3b6a8a',2,24,22,6);q(so,8,20,10,6);q(pi,4,5,18,17);q(pi,6,20,14,3);q(so,20,8,2,13);q(so,2,11,2,5);q(so,22,11,2,5);q('#24150e',3,1,20,5);q('#24150e',3,5,3,4);q('#24150e',20,5,3,4);q('#24150e',5,0,15,2);q('#3b2418',7,2,8,1);
/* diadema de guardia */if(P.ar>0){q('#3f9a34',1,9,3,8);q('#3f9a34',22,9,3,8);q('#3f9a34',2,0,22,1)}
var ey=11;[8,15].forEach(function(e){q(g?'#ffe040':'#f4efe4',e-1,ey,5,3);if(!g)q(c===1?'#000':'#2a1408',e+1+mx,ey,2,3);q('#24150e',e-1,ey-(c===1?3:2),5,1);if(n>0)q('#7a4a50',e-1,ey+3,5,1);if(n>2)q('#5a3040',e-1,ey+4,5,1)});q(so,12+mx,14,2,3);
if(c===3){q('#fff',8,18,10,3);q('#5a1a10',8,17,10,1)}else if(c===1){q('#3a0c08',9,17,8,4);q('#fff',10,17,6,1)}else if(P.mu)q('#3a0c08',9,18,8,2);else q('#6a2a1c',9,18,8,c===2?2:1);q(so,8,21,10,1);if(n>1)q('#6a4a34',6,20,14,1);if(n>1)q('#b01c10',6,7,2,3);if(n>2){q('#b01c10',18,14,2,6);q('#b01c10',7,16,1,4)}if(n>3)q('#8a140c',11,5,4,2);X.restore()}
function barra(){X.drawImage(BAR,0,VH);var a=ARM[P.w].a;X.save();X.translate(0,VH);cifra(a?P[a]:'-',38,5);cifra(P.h+'%',100,5);for(var k=1;k<6;k++)txt(X,k,107+(k-1)%3*11+(k>3?5:0),k<4?4:13,P.ws[k]?(P.w===k?'#ffe060':'#e0a040'):'#23211c');cifra(P.ar+'%',232,5);if(G.llave){X.fillStyle='#2a62ff';X.fillRect(244,5,9,12);X.fillStyle='#fff';X.fillRect(246,7,5,2)}
[['TEST',P.ba,200],['CART',P.ca,60],['REV',P.ce,80]].forEach(function(r,i){txt(X,r[0],270,3+i*9,'#e0c890');txt(X,r[1],316,3+i*9,'#ffe060',1,2)});X.restore();X.save();X.translate(0,VH);cara();X.restore();txt(X,G.jefe?'':G.sa.filter(ok1).length+'/'+G.sa.length,250,VH+21,'#8dff6a',1,1)}
function mapa(){X.fillStyle='rgba(0,0,0,.82)';X.fillRect(0,0,320,VH);var s=Math.min(300/M.w,150/M.h),ox=160-M.w*s/2,oy=84-M.h*s/2;for(var y=0;y<M.h;y++)for(var x=0;x<M.w;x++){var c=celda(x,y);if(M.so[c]||!M.vis[c])continue;var sa=M.sa[c];X.fillStyle=M.pu[c]!=null?(G.pu[M.pu[c]].k==='llave'?'#4a7aff':G.pu[M.pu[c]].k==='sec'?'#000':'#d8b830'):M.slime[c]?'#2a6a1c':sa>=0&&G.sa[sa].ok?'#123c14':'#4a1210';X.fillRect(ox+x*s,oy+y*s,s,s);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var n=celda(x+d[0],y+d[1]);if(n>=0&&!M.so[n])return;X.fillStyle='#e8402a';if(d[0])X.fillRect(ox+(x+(d[0]>0?1:0))*s,oy+y*s,1,s+1);else X.fillRect(ox+x*s,oy+(y+(d[1]>0?1:0))*s,s+1,1)})}
if(G.inv)G.e.forEach(function(e){if(e.h>0&&e.k!=='barr'){X.fillStyle='#ffb040';X.fillRect(ox+e.x*s-1,oy+e.y*s-1,2,2)}});G.sa.forEach(function(q,i){if(!q.v&&!G.inv||q.sec&&!q.v)return;txt(X,q.sec?'?':i+1,ox+(q.x+q.w/2)*s,oy+(q.y+q.h/2)*s-4,q.ok?'#8dff6a':'#ffd0a0',1,1)});X.save();X.translate(ox+P.x*s,oy+P.y*s);X.rotate(P.a);X.fillStyle='#fff';X.beginPath();X.moveTo(5,0);X.lineTo(-3,-3);X.lineTo(-3,3);X.fill();X.restore();txt(X,'INVENTARIO · '+['LA TRAYECTORIA','PROYECTOS PROPIOS','EL MONOLITO'][NIV],6,VH-12,'#ffb040');}
/* ---- Pantallas fuera del juego ---- */
var LOGO=lienzo(260,84,function(x){var L={P:'111,101,111,100,100',R:'111,101,110,111,101',O:'111,101,101,101,111',D:'110,101,101,101,110'};'PROD'.split('').forEach(function(c,k){L[c].split(',').forEach(function(f,r){for(var i=0;i<3;i++)if(f[i]==='1'){var X0=8+k*62+i*19+(r-2)*(k<2?-1.5:1.5),Y0=6+r*14;x.fillStyle='#1a0502';x.fillRect(X0+3,Y0+4,19,14)}});L[c].split(',').forEach(function(f,r){for(var i=0;i<3;i++)if(f[i]==='1'){var X0=8+k*62+i*19+(r-2)*(k<2?-1.5:1.5),Y0=6+r*14,g=x.createLinearGradient(0,6,0,78);g.addColorStop(0,'#5a7ad8');g.addColorStop(.42,'#1c2a6a');g.addColorStop(.5,'#6a1c08');g.addColorStop(.75,'#e06a18');g.addColorStop(1,'#ffd860');x.fillStyle=g;x.fillRect(X0,Y0,19,14)}})});x.globalCompositeOperation='source-atop';grano(x,260,84,900,.2);var d=x.getImageData(0,0,260,84),s=new Uint8ClampedArray(d.data);for(var i=0;i<260*84;i++){if(s[i*4+3]>200&&i>260&&s[(i-260)*4+3]<200){d.data[i*4]=255;d.data[i*4+1]=240;d.data[i*4+2]=200}}x.putImageData(d,0,0);});
var MEN=0,SUB=0,OPS=[['NUEVA PARTIDA','VER SIN JUGAR','CÓMO SE JUEGA'],['Soy practicante, no me hieran','Ya he estado de guardia','Desplegar un viernes a las 5']];
function calavera(x,y){X.fillStyle='#e8dcb8';X.fillRect(x+1,y,9,7);X.fillRect(x+3,y+7,5,3);X.fillStyle=TT>>3&1?'#ff2a10':'#7a0c04';X.fillRect(x+2,y+3,3,2);X.fillRect(x+6,y+3,3,2);X.fillStyle='#c87a3a';X.fillRect(x-1,y-2,3,1);X.fillRect(x+9,y-2,3,1);X.fillStyle='#2a1a10';X.fillRect(x+4,y+8,1,2);X.fillRect(x+6,y+8,1,2)}
function velo(a){X.fillStyle='rgba(20,4,2,'+a+')';X.fillRect(0,0,320,200)}
function titulo(){var t=TT*.0035,s=G.sa[0];dibujaMundo(s.x+6+Math.cos(t)*3.2,s.y+5+Math.sin(t)*2.4,.62,t+2.2,0);for(var i=VH*AN;i<PX.length;i++)PX[i]=0xff000000;for(i=0;i<AN*VH;i++){var c=PX[i];PX[i]=0xff000000|(c>>1&0x7f7f)|(c>>2&0x3f0000)}X.putImageData(IM,0,0);
if(modo==='como'){velo(.6);txt(X,'CÓMO SE JUEGA',160,10,'#ff5a3a',2,1,'#2a0402');var l=TACT?['Palanca: caminar y girar','FUEGO: disparar · USAR: abrir y leer','ARMA: cambiar · MAPA: el inventario']:['W A S D: moverse · Mouse o flechas: girar','Clic o Espacio: disparar · E: abrir y leer','1 a 5: armas · Tab: mapa · Esc: pausa','Con control también se puede.'];l.concat(['','Cada sala es un sistema caído. Límpiala y su','pantalla vuelve a mostrar el proyecto real.','Acércate y úsala para leer el caso completo.','','Las armas son sus formas de trabajar.','Morir es un rollback: vuelves a lo último','que quedó por escrito.']).forEach(function(s,i){txt(X,s,160,38+i*12,'#ffd9a0',1,1,'#000')});return}
X.drawImage(LOGO,30,4);txt(X,'LA NOCHE DEL DESPLIEGUE',160,88,'#ffb040',1,1,'#000');
if(modo==='titulo'){txt(X,D0.nom,160,110,'#fff0d0',2,1,'#000');txt(X,D0.rol,160,130,'#e8c090',1,1,'#000');if(TT>>5&1)txt(X,TACT?'TOCA PARA EMPEZAR':'PRESIONA CUALQUIER TECLA',160,156,'#ff5a3a',1,1,'#000');txt(X,'Homenaje a DOOM, 1993. Sin relación con la marca.',160,184,'#8a6a50',1,1);return}
if(SUB)txt(X,'¿Qué tan dura fue la guardia?',160,108,'#ff5a3a',1,1,'#000');OPS[SUB].forEach(function(o,i){var y=(SUB?124:112)+i*(SUB?18:22);txt(X,o,86-(SUB?16:0),y,i===MEN?'#ffe060':'#d04028',SUB?1:SUB?1:o.length>13?2:2,0,'#1a0402');if(i===MEN)calavera(66-(SUB?16:0),y+(SUB?-1:3))})}
function finNivel(){tm++;X.drawImage(fondoF(),0,0);txt(X,['LA TRAYECTORIA','PROYECTOS PROPIOS'][NIV],160,14,'#ff5a3a',2,1,'#2a0402');txt(X,'EN PIE',160,36,'#e8c090',2,1,'#2a0402');var pc=function(a,b){return b?Math.round(a/b*100):100},v=[['BUGS CERRADOS',pc(G.mu,G.tot)],['OBJETOS',pc(G.itn,G.itt)],['SECRETO',NIV===0?G.sec*100:100]];v.forEach(function(r,i){var c=Math.max(0,Math.min(r[1],(tm-20-i*40)*3));txt(X,r[0],40,66+i*24,'#ffb040',2,0,'#2a0402');txt(X,c+'%',282,66+i*24,'#ff5a3a',2,2,'#2a0402');if(tm>20+i*40&&c<r[1]&&tm%4===0)son('menu');if(c===r[1]&&tm===20+i*40+Math.ceil(r[1]/3)+1){ruido(.3,.3,900,80)}});var s=G.t/60|0;txt(X,'TIEMPO',40,144,'#ffb040',1);txt(X,(s/60|0)+':'+('0'+s%60).slice(-2),110,144,'#ffe0a0');if(NIV===0&&!G.sec&&tm>150)txt(X,'Había una pared que no era pared en la última sala.',160,160,'#a88a60',1,1);if(tm>40&&tm>>4&1)txt(X,TACT?'Toca para seguir':'Espacio para seguir',160,182,'#ffd9a0',1,1);if(tm>30&&SIG){SIG=0;modo='juego';haceNivel(NIV+1);suelta()}}
var FF;function fondoF(){return FF||(FF=lienzo(320,200,function(x){var t=TX.hex;for(var y=0;y<200;y++)for(var a=0;a<320;a++){var c=PAL[t.d[(y&63)*64+(a&63)]];x.fillStyle='rgb('+(c[0]*.35|0)+','+(c[1]*.3|0)+','+(c[2]*.3|0)+')';x.fillRect(a,y,1,1)}}))}
var FIN=null;function final(){tm++;X.drawImage(fondoF(),0,0);if(!FIN)FIN=parte('Producción quedó en pie.\n\nEl Monolito no cayó de un golpe: cayó por partes, con el sistema viejo funcionando, dos opciones sobre la mesa y cada decisión por escrito.\n\nEso hace '+D0.nom+'. '+D0.lead+'\n\n'+D0.contacto,296);var n=tm*1.1|0;FIN.forEach(function(l,i){if(n>0)txt(X,l.slice(0,n),12,12+i*11,'#ff6a48',1,0,'#1a0402');n-=l.length});if(n>0||SIG){SIG=0;if(tm<900){tm=2000}$('#fin').hidden=false}else if(tm%4===0)tono(900,.015,.02,'square')}
/* ---- Bucle ---- */
var TACT=matchMedia('(pointer:coarse)').matches,MAP=0;
var SIG=0;function paso(){if(modo==='fin-nivel'||modo==='final'){if(N.f||N.e||N.toque)SIG=1;return}tm+=modo==='juego'?1:0;
if(modo==='titulo'){if(Object.keys(N).length){modo='menu';MEN=0;SUB=0;son('elige');musica(MU2)}}
else if(modo==='menu'){if(N.u||N.d){MEN=(MEN+(N.d?1:2))%3;son('menu')}if(N.esc){if(SUB)SUB=0;else modo='titulo';son('menu')}if(N.f||N.e)elige()}
else if(modo==='como'){if(N.f||N.e||N.esc||N.toque){modo='menu';son('menu')}}
else if(modo==='juego'){if(N.esc){modo='pausa';son('menu');suelta();if(D.pointerLockElement)D.exitPointerLock();return}if(N.m)MAP=!MAP;mundo()}
else if(modo==='pausa'){if(N.esc||N.f||N.e||N.toque){modo='juego';son('menu')}}
else if(modo==='lee'){if(N.f||N.e||N.esc||N.toque){modo='juego';son('menu');suelta()}}}
function elige(){son('elige');if(!SUB){if(MEN===0){SUB=1;MEN=1}else if(MEN===1)location.hash='#todo';else modo='como'}else{DIF=MEN;P=null;modo='juego';haceNivel(0);suelta()}}
function pinta(){if(modo==='titulo'||modo==='menu'||modo==='como'){titulo();return}if(modo==='fin-nivel'){finNivel();return}if(modo==='final'){final();return}
var te=CALMA?0:(P.tem||0),t=(Math.random()-.5)*te|0,b=Math.sin(P.bob*1.8)*Math.min(.035,P.vb*.5);dibujaMundo(P.x,P.y,P.z+.62+(P.z2||0)+b,P.a+(P.mu?0:0),t);if(!P.mu||P.wy<90)pegaArma();
/* destellos de daño y de objeto, como el cambio de paleta */var r=P.mu?26:Math.min(26,P.dol|0),g=P.rec;if((r>1||g)&&!CALMA||P.mu)for(var i=0;i<AN*VH;i++){var c=PX[i],R=c&255,V=c>>8&255,Z=c>>16&255;if(r>1){R+=(255-R)*r/40;V-=V*r/40;Z-=Z*r/40}else{R+=(215-R)*g/50;V+=(186-V)*g/50;Z+=(69-Z)*g/50}PX[i]=0xff000000|Z<<16|V<<8|R}
X.putImageData(IM,0,0);if(MAP)mapa();barra();
if(G.mt>0){parte(G.msg,300).slice(0,4).forEach(function(l,i){txt(X,l,4,(G.jefe?14:4)+i*11,'#ff4a30',1,0,'#1a0402')})}
if(G.ban[2]>0){var z=G.ban[2],yb=z>158?-(z-158)*3:0;txt(X,G.ban[0],160,22+yb,'#8dff6a',2,1,'#062006');parte(G.ban[1],290).forEach(function(l,i){txt(X,l,160,44+i*12,'#fff0c0',1,1,'#000')})}
if(P.mu){txt(X,'SE CAYÓ',160,60,'#ff5a3a',3,1,'#2a0402');txt(X,TACT?'Toca para el rollback':'Dispara para el rollback',160,98,'#ffd9a0',1,1,'#000')}
else if(modo==='juego'){var f=frente(),tx='';if(f&&f.p!=null&&G.sa[f.s].ok)tx=(TACT?'USAR':'E')+' · '+(M.pan[f.p].s?'Abrir ':'Leer ')+M.pan[f.p].n;if(f&&f.sal)tx=(TACT?'USAR':'E')+' · Salida';if(tx!==prev){prev=tx;var u=$('.tac [data-k=e]');if(u)u.style.color=tx?'#8dff6a':''}if(tx)txt(X,tx,160,VH-12,'#ffe060',1,1,'#000');else{X.fillStyle='rgba(255,220,120,.7)';X.fillRect(159,HOR,2,1);X.fillRect(159.5,HOR-1,1,3)}
if(NIV===0&&G.t<420&&!G.mu)txt(X,TACT?'Palanca para moverte · FUEGO dispara':'WASD y mouse · clic dispara',160,VH-24,'#ffd9a0',1,1,'#000')}
if(G.jefe&&!G.jefe.fin&&modo==='juego')G.jefe.m.forEach(function(m,i){X.fillStyle='#1a0502';X.fillRect(98+i*26,4,22,6);X.fillStyle=m?'#e0481c':'#4ac03a';X.fillRect(99+i*26,5,m?Math.max(1,20*G.jefe.hm[i]/[230,330,420][DIF]):20,4)});
if(modo==='pausa'){velo(.7);txt(X,'PAUSA',160,60,'#ff5a3a',3,1,'#2a0402');txt(X,TACT?'Toca para seguir':'Esc o clic para seguir',160,104,'#ffd9a0',1,1)}
if(modo==='lee'){velo(.86);txt(X,LEE.n,160,14,'#ffb83a',ancho(LEE.n,2)<300?2:1,1);txt(X,LEE.h||'',160,36,'#e8d0a0',1,1);var y=54;LEE.l.forEach(function(r){parte(r[0],290).forEach(function(l){txt(X,l,14,y,'#8fd070');y+=12});parte(r[1],290).forEach(function(l){if(l)txt(X,l,14,y,'#ffe0b0');y+=12});y+=4});txt(X,TACT?'Toca para seguir':'E para seguir',160,186,'#ff5a3a',1,1)}}
cv.addEventListener('pointerdown',function(e){despierta();var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*320,y=(e.clientY-r.top)/r.height*200;N.toque=1;
if(modo==='menu'){var y0=SUB?124:112,p=SUB?18:22,i=Math.floor((y-y0+5)/p);if(i>=0&&i<3){MEN=i;delete N.toque;elige()}return}
if(modo==='juego'){if(e.pointerType==='mouse'){if(D.pointerLockElement!==cv&&cv.requestPointerLock){try{var q=cv.requestPointerLock();if(q&&q.catch)q.catch(function(){})}catch(z){}}pone('k','raton',true)}else{TOQ[e.pointerId]=e.clientX}}});
var TOQ={};
W.addEventListener('pointerup',function(e){delete TOQ[e.pointerId];if(e.pointerType==='mouse')pone('k','raton',false)});
cv.addEventListener('pointermove',function(e){if(TOQ[e.pointerId]!=null){GX+=(e.clientX-TOQ[e.pointerId])*.009;TOQ[e.pointerId]=e.clientX}else if(modo==='menu'&&e.pointerType==='mouse'){var r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*200,i=Math.floor((y-(SUB?124:112)+5)/(SUB?18:22));if(i>=0&&i<3&&i!==MEN){MEN=i;son('menu')}}});
D.addEventListener('mousemove',function(e){if(D.pointerLockElement===cv&&modo==='juego'&&!P.mu)GX+=Math.max(-.4,Math.min(.4,e.movementX*SENS))});
D.addEventListener('pointerlockchange',function(){if(!D.pointerLockElement&&modo==='juego'){modo='pausa';suelta()}});
W.addEventListener('hashchange',function(){if(D.pointerLockElement)D.exitPointerLock()});
(function(){var b=$('#palo'),i=b.firstElementChild,id=null,m=function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/52,y=(e.clientY-r.top-r.height/2)/52,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}PALO.x=Math.abs(x)<.18?0:x*.85;PALO.y=Math.abs(y)<.18?0:y;i.style.transform='translate('+x*40+'px,'+y*40+'px)'};
b.addEventListener('pointerdown',function(e){e.preventDefault();despierta();id=e.pointerId;try{b.setPointerCapture(id)}catch(z){}m(e);if(modo==='menu'){MEN=(MEN+(PALO.y<0?2:1))%3}});b.addEventListener('pointermove',function(e){if(e.pointerId===id)m(e)});['pointerup','pointercancel'].forEach(function(t){b.addEventListener(t,function(){id=null;PALO.x=PALO.y=0;i.style.transform=''})})})();
/* Dos guiños que se escribían a ciegas. */
var ESC='';W.addEventListener('keydown',function(e){if(e.key&&e.key.length===1){ESC=(ESC+e.key.toLowerCase()).slice(-5);if(modo==='juego'&&ESC==='iddqd'){P.dios=!P.dios;if(P.dios)P.h=100;dice(P.dios?'Permisos de administrador: activados.':'Permisos de administrador: desactivados.');son('poder')}if(modo==='juego'&&ESC==='idkfa'){P.ws=[0,1,1,1,1,1];P.ba=200;P.ca=60;P.ce=80;P.ar=200;G.llave=1;dice('Todos los accesos. Ojalá quede auditado.');son('poder')}}});
$('#otra').addEventListener('click',function(){$('#fin').hidden=true;P=null;FIN=null;tm=0;modo='menu';MEN=0;SUB=0;haceNivel(0);musica(MU2)});
haceNivel(0);MUS=null;G.mt=0;P.h=100;
W.JUEGO={get modo(){return modo},set modo(v){modo=v},get G(){return G},get P(){return P},get M(){return M},get NIV(){return NIV},nivel:function(n,d){if(d!=null)DIF=d;$('#fin').hidden=true;modo='juego';haceNivel(n)},A:A,N:N,frente:frente,hiereJefe:hiereJefe,hiere:hiere,choca:choca,mira:mira};
arranca(paso,pinta);
`;

export default {
  slug: 'doom-1993',
  title: 'DOOM (1993)',
  lector: { m: 'over', s: ['#pan'], b: 'Volver a producción', css: '.cz.ov{background:#120804!important;color:#f0d8b8;font:15px/1.6 "Courier New",Courier,monospace}.cz h2,.cz h3,.cz h4{color:#ff6a48}.cz a{color:#ffc04a}.cz b,.cz strong{color:#fff0d0}' },
  render(/** @type {Portfolio} */ p) {
    const casos = Object.fromEntries([
      ...p.cases.map(c => [c.slug, { s: c.slug, n: c.name, i: c.media.images[0].src }]),
      ...p.projects.map(x => [x.slug, { s: x.slug, n: x.short, i: x.images[0].src }]),
    ]);
    /* Cada caso de empresa va en la sala de la empresa donde se hizo; los que no, con los propios. */
    const usados = new Set();
    const exp = [...p.experience].reverse().map(j => {
      const claves = j.org.toLowerCase().split(/\s*\/\s*/);
      const c = p.cases.filter(c => claves.some(k => `${c.name} ${c.meta}`.toLowerCase().includes(k))).map(c => c.slug);
      c.forEach(s => usados.add(s));
      return { o: j.org, p: j.period, r: j.roles.map(r => [r.title, r.desc]), c: c.slice(0, 3) };
    });
    const nota = (/** @type {{title:string,desc:string}} */ x) => ({ t: x.title, d: x.desc });
    const datos = {
      nom: p.profile.name, rol: p.profile.roleShort, lead: p.profile.lead, contacto: p.copy.contactBody,
      casos, exp, lista: [...p.projects.map(x => x.slug), ...p.cases.filter(c => !usados.has(c.slug)).map(c => c.slug)],
      modos: p.waysOfWorking.map(nota), lidera: p.leadership.map(nota), gustos: p.hobbies.map(nota),
      stack: p.stackGroups.flatMap(g => g.items),
    };
    return `${STYLE}<main>
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: el portafolio dentro de un juego como DOOM</h1>
<div id="caja"><div id="pan"><canvas id="c" width="320" height="200" role="group" aria-label="PROD, juego en primera persona: cada sala es un sistema caído que hay que limpiar. Todo el contenido también está en «Ver sin jugar».">${canvasList(p)}</canvas>
<div id="fin" hidden><a href="${esc(p.links.linkedin)}">LinkedIn</a><a href="${esc(p.links.github)}">GitHub</a><a href="#todo">Todo el portafolio</a><button type="button" id="otra">Jugar otra vez</button></div></div></div>
<div class="tac" aria-label="Controles"><div id="palo" role="img" aria-label="Palanca para moverse"><i></i></div><div class="der"><button type="button" data-k="e">USAR</button><button type="button" data-k="f" class="f">FUEGO</button><button type="button" data-k="q">ARMA</button><button type="button" data-k="m">MAPA</button><button type="button" data-k="esc">PAUSA</button></div></div>
<div class="pie"><a href="#todo">Ver sin jugar</a><button type="button" id="son"></button><a href="/versions/">Todas las versiones</a><small>Homenaje a DOOM (1993), sin relación con la marca</small></div>
</main><script>(function(){var D0=${JSON.stringify(datos).replace(/</g, '\\u003c')},LETRA=${JSON.stringify(LETRA).replace(/</g, '\\u003c')};${SCRIPT}})();</script>`;
  },
};
