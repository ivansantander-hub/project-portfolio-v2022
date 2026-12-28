// @ts-check
/**
 * «Pokémon Rojo y Azul» (Game Freak, 1996), como homenaje: rol portátil de 160 x 144 puntos y
 * cuatro tonos. Aquí se llama REPOS, edición Tinto. Cada proyecto es una criatura que se dibuja
 * sola con sus datos (tipo, tecnologías, cifras) y ataca con los puntos de su propio caso; las
 * medallas son la trayectoria, empresa por empresa, y cada una enseña una forma de trabajar.
 * Mapas, criaturas, gritos y música son propios.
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
body{--fondo:#c9c6bd;--tinta:#26263a;--letra:Verdana,Geneva,sans-serif}
main{background:linear-gradient(#d6d3ca,#bdb9ae)}
#caja{padding:12px}
#pan{box-sizing:content-box;border:14px solid #55566a;border-width:20px 34px 24px;border-radius:12px 12px 46px 12px;background:#8a9a2a;overflow:visible}
#pan::before{content:"REPO PORTÁTIL CON TINTO Y MATRIZ DE PUNTOS";position:absolute;top:-16px;left:0;right:0;text-align:center;color:#b9bacb;font-size:9px;letter-spacing:1px;white-space:nowrap;overflow:hidden}
#pan .cz.ov{margin:0}
.pie{border-top:1px solid #a29e92;background:#cfccc2}
.tac{min-height:262px;flex:1;position:relative;padding:8px 18px;justify-content:space-between;align-items:center}
.cru{position:relative;width:150px;height:150px;flex:none}
.cru button{position:absolute;width:50px;height:50px;background:#2b2b33;color:#8d8d9c;border:0;font-size:15px}
.cru .u{left:50px;top:0;border-radius:8px 8px 0 0}.cru .d{left:50px;bottom:0;border-radius:0 0 8px 8px}.cru .l{left:0;top:50px;border-radius:8px 0 0 8px}.cru .r{right:0;top:50px;border-radius:0 8px 8px 0}
.cru i{position:absolute;left:50px;top:50px;width:50px;height:50px;background:#2b2b33}
.cru button.on{background:#4a4a58}
.ab{position:relative;width:150px;height:120px;flex:none}
.ab button{position:absolute;width:64px;height:64px;border-radius:50%;border:0;background:#8c1d50;color:#f6d6e4;font-weight:700;font-size:17px;box-shadow:0 4px 0 #5c0f33}
.ab button.on{transform:translateY(3px);box-shadow:0 1px 0 #5c0f33}.ab .b{left:4px;bottom:2px}.ab .a{right:0;top:4px}
.ss{position:absolute;left:0;right:0;bottom:4px;display:flex;justify-content:center;gap:12px}
.ss button{min-width:92px;background:#8b8a92;color:#1e1e2a;border:0;border-radius:22px;font-size:11px;font-weight:700;letter-spacing:1px}.ss button.on{background:#6b6a72}
@media (max-width:700px){#caja{padding:0}#pan{border-width:20px 18px 16px;border-radius:0 0 34px 0}}
@media (pointer:coarse) and (orientation:landscape) and (max-height:520px){.tac .ss{left:auto;right:12px;bottom:auto;top:-56px}.ss button{min-width:72px}#pan{border-width:4px;border-radius:4px}#pan::before{display:none}}
</style>`;

const SCRIPT = String.raw`
var CLAVE='pokemon-1996-',PROP=160/144;
var TECLAS={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyZ:'a',Space:'a',Enter:'a',KeyJ:'a',KeyX:'b',Backspace:'b',KeyK:'b',Escape:'st',KeyM:'st',KeyP:'pa',Tab:'pa'};
var MANDO=['a','b','b','st',null,null,null,null,'pa','st',null,null,'u','d','l','r'];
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
encaja=(function(o){return function(){o();var p=$('#pan'),c=getComputedStyle(p),bx=parseFloat(c.borderLeftWidth)*2,by=parseFloat(c.borderTopWidth)+parseFloat(c.borderBottomWidth),k=$('#caja'),m=innerWidth<=700&&innerHeight>innerWidth;if(m)k.style.height=(innerWidth-bx)/PROP+by+'px';var w=k.clientWidth-(m?0:24)-bx,h=k.clientHeight-(m?0:24)-by,a=Math.min(w,h*PROP);p.style.width=Math.floor(a)+'px';p.style.height=Math.floor(a/PROP)+'px'}})(encaja);
var cv=$('#c'),X=cv.getContext('2d',{willReadFrequently:true});
/* Todo se pinta en cuatro grises; al final se cambian por la paleta elegida. */
var G4=['#ffffff','#aaaaaa','#555555','#000000'],PALS=[['VERDE',[[224,238,176],[148,178,66],[62,104,52],[16,44,24]]],['GRIS',[[238,240,232],[170,174,168],[92,96,98],[24,24,30]]],['TINTO',[[250,236,212],[214,160,104],[132,74,44],[42,20,16]]],['PÁRAMO',[[232,246,250],[136,190,208],[60,104,140],[18,28,56]]]],pal=leer('pal',0)%4,INV=0,DES=0;
function lienzo(w,h,f){var c=D.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d',{willReadFrequently:true}),w,h);return c}
function rc(t,x,y,w,h,c){(c||X).fillStyle=G4[t];(c||X).fillRect(x,y,w,h)}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function dado(h){return function(){h=Math.imul(h^h>>>15,h|1);h^=h+Math.imul(h^h>>>7,h|61);return((h^h>>>14)>>>0)/4294967296}}
/* ---- Criaturas dibujadas a partir de los datos del caso ---- */
var BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function Dib(n){var a=new Int8Array(n*n).fill(-1),o={a:a,n:n,p:function(x,y,t){x|=0;y|=0;if(x>=0&&y>=0&&x<n&&y<n)a[y*n+x]=t},
/* volumen con luz de arriba a la izquierda y trama de puntos; b: claridad */
el:function(cx,cy,rx,ry,b,g){g=g||0;var c=Math.cos(g),s=Math.sin(g),R=Math.max(rx,ry)+2;for(var y=Math.floor(cy-R);y<=cy+R;y++)for(var x=Math.floor(cx-R);x<=cx+R;x++){var dx=x+.5-cx,dy=y+.5-cy,u=(dx*c+dy*s),v=(-dx*s+dy*c),d=Math.hypot(u/(rx+1),v/(ry+1));if(d>1)continue;var e=Math.hypot(u/rx,v/ry);if(e>1){o.p(x,y,3);continue}var l=b-(dx/R*.55+dy/R*.8)*1.5-e*e*.5,k=l+(BY[(y&3)*4+(x&3)]/16-.5)*.7;o.p(x,y,k>1.7?0:k>.85?1:k>.05?2:3)}},
li:function(x0,y0,x1,y1,w,t){var n=Math.ceil(Math.hypot(x1-x0,y1-y0))*2;for(var i=0;i<=n;i++){var x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(var a=0;a<w;a++)for(var b=0;b<w;b++)o.p(x+a-(w>>1),y+b-(w>>1),t)}},
hu:function(x0,y0,x1,y1,r,b){var n=Math.ceil(Math.hypot(x1-x0,y1-y0)/1.2);for(var i=0;i<=n;i++)o.el(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,r+1,r+1,-9);for(i=0;i<=n;i++){var x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(var a=-r;a<=r;a++)for(var c=-r;c<=r;c++)if(a*a+c*c<=r*r)o.p(x+a,y+c,a+c<-r*.3?0:a+c<r*.7?1:b>1?1:2)}},
po:function(P,t,b){var y0=99,y1=-9;P.forEach(function(q){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});for(var y=Math.floor(y0);y<=y1;y++){var xs=[];for(var i=0;i<P.length;i++){var a=P[i],c=P[(i+1)%P.length];if(a[1]<=y&&c[1]>y||c[1]<=y&&a[1]>y)xs.push(a[0]+(y-a[1])/(c[1]-a[1])*(c[0]-a[0]))}xs.sort(function(m,n){return m-n});for(i=0;i+1<xs.length;i+=2)for(var x=Math.ceil(xs[i]);x<=xs[i+1];x++)o.p(x,y,b&&(x-xs[i])/(xs[i+1]-xs[i]+.1)>.62?Math.min(3,t+1):t)}for(i=0;i<P.length;i++){a=P[i];c=P[(i+1)%P.length];o.li(a[0],a[1],c[0],c[1],1,3)}},
ojo:function(x,y,r,k,m){if(k===0){o.el(x,y,r,r*1.15,9);o.li(x+(m||0),y-r*.4,x+(m||0),y+r*.6,Math.max(2,r*.8|0),3);o.p(x+(m||0)-1,y-r*.5,0)}else if(k===1){for(var a=-r;a<r;a++)for(var b=-r;b<r;b++)o.p(x+a,y+b,3);o.p(x-r+1,y-r+1,0);o.p(x-r+2,y-r+1,0);o.p(x-r+1,y-r+2,0)}else{for(a=-r-1;a<=r;a++)for(b=-1;b<2;b++)o.p(x+a,y+b,3);o.p(x+(m>0?-1:0),y,0)}},
lienzo:function(){return lienzo(n,n,function(c){for(var i=0;i<n*n;i++)if(a[i]>=0){c.fillStyle=G4[a[i]];c.fillRect(i%n,i/n|0,1,1)}})}};return o}
var TIPOS=['PRODUCTO','IA','HERRAMIENTA','ARTE'];
/* PRODUCTO pone a trabajar a la IA; la IA maneja HERRAMIENTAS; la HERRAMIENTA moldea el ARTE; el ARTE enamora al PRODUCTO. */
function efecto(a,b){return b===(a+1)%4?1.6:a===(b+1)%4?.6:1}
function dibuja(c,atras){var d=Dib(48),r=dado(hash(c.s)),h=[];for(var i=0;i<12;i++)h.push(r());var pu=Math.min(9,Math.max(2,c.st)),ma=c.me,cl=.9+h[0]*.9,par=function(f){f(-1);f(1)},E=h[1]*3|0;
var OT=h[10],EM=null;
if(c.t===0&&OT<.34){/* caracol o tortuga de carga */par(function(s){d.el(24+s*9,43,4.5,3.5,cl-.2)});d.el(24,43,4,3,cl-.4);d.hu(33,36,38,24,4,1);d.el(39,19,8,7.5,cl+.3);d.el(20,29,16,13,cl-.3);for(i=0;i<pu;i++){a=-2.95+i*(2.5/Math.max(1,pu-1));d.el(20+Math.cos(a)*15.5,29+Math.sin(a)*12.5,2.3,2.3,1.6)}d.el(20,30,10,8,cl+.9);EM=[20,30];if(E)d.hu(43,13,45,6,1.2,1);d.hu(36,13,35,6,1.2,1);if(!atras){d.ojo(37,18,2.8,0,1);d.ojo(43,18,2.4,0,1);d.li(38,23,43,23,1,3)}return fin()}
if(c.t===0&&OT<.67){/* ave de cuerpo entero */par(function(s){d.po([[24+s*3,43],[24+s*12,46],[24+s*2,46]],1);d.po([[24+s*12,22],[24+s*(20+h[2]*3),30+h[3]*6],[24+s*11,36]],2,1)});for(i=0;i<Math.min(6,pu);i++){x=24+(i-(Math.min(6,pu)-1)/2)*3.4;d.po([[x-1.5,11],[x+(i-2.5)*1.3,2+(i%2)*3],[x+2,11]],i%2?2:3)}d.el(24,27,14,17,cl);d.el(24,33,9.5,10,2.8);EM=[24,34];if(!atras){par(function(s){d.ojo(24+s*5.5,19,h[7]<.5?3.6:2.6,h[7]<.5?0:1,-s)});d.po([[20,23],[28,23],[24,28]],h[8]<.5?1:2)}for(i=0;i<ma;i++)d.el(14+i*2,24+i*3,1.2,1.2,-2);return fin()}
if(c.t===1&&OT<.5){/* nube con rayos */d.po([[20,33],[26,33],[22,39],[26,39],[17,47],[20,40],[16,40]],1);if(ma>1)d.po([[33,32],[37,32],[34,37],[37,37],[30,45],[32,38],[29,38]],1);par(function(s){d.el(24+s*13,28,8,7,cl-.2)});for(i=0;i<Math.min(5,pu);i++){a=-2.6+i*(2.1/Math.max(1,Math.min(5,pu)-1));d.el(24+Math.cos(a)*12,21+Math.sin(a)*8,6.5,6,cl+(i%2)*.4)}d.el(24,25,15,10,cl+.2);if(E===2)par(function(s){d.hu(24+s*7,9,24+s*10,3,1.2,1);d.el(24+s*10,3,2,2,1.8)});EM=[24,12];if(!atras){par(function(s){d.ojo(24+s*6,25,3.2,h[7]<.5?0:1,-s)});d.li(22,30,26,30,1,3);d.p(21,29,3);d.p(27,29,3)}return fin()}
if(c.t===2&&OT>.5){/* topo de taladro */par(function(s){d.hu(24+s*11,33,24+s*18,38,2.4,1);d.po([[24+s*17,34],[24+s*23,37],[24+s*17,43]],2,1);d.el(24+s*8,44,5,3,cl-.4)});d.el(24,32,14,13,cl);d.el(24,37,8,7,2.6);d.po([[15,20],[24,1+h[2]*3],[33,20]],1,1);for(i=0;i<3+(pu>5?1:0);i++)d.li(17+i*2,17-i*4,32-i*2,14-i*4,1,3);d.po([[13,19],[35,19],[36,24],[12,24]],2);for(i=0;i<Math.min(6,pu);i++)d.el(14.5+i*4,21.5,1,1,3);EM=[24,38];if(!atras){par(function(s){d.ojo(24+s*5.5,28,h[7]<.5?3:2.2,h[7]<.5?0:1,-s)});d.li(22,32,26,32,1,3)}return fin()}
if(c.t===3&&OT<.5){/* camaleón que cambia de trazo */d.hu(30,36,40,36,2.2,1);d.hu(40,36,43,28,2.2,1);d.hu(43,28,37,24,2,1);d.hu(37,24,34,28,1.8,1);par(function(s){d.hu(22+s*7,38,22+s*9,44,2,1);d.el(22+s*10,45,3,2,cl)});d.el(22,34,12,8,cl-.1);for(i=0;i<Math.min(7,pu);i++)d.po([[11+i*3.4,28],[13+i*3.4,21-(i%2)*2],[15+i*3.4,28]],i%2?1:2);d.el(14,20,10+h[2]*2,9,cl+.3);d.po([[17,13],[25,6],[23,17]],2,1);EM=[24,35];if(!atras){d.ojo(10,18,4,0,1);d.ojo(19,18,4,0,-1);d.li(9,25,18,25,1,3);d.p(19,24,3)}return fin()}
if(c.t===0){EM=[24,36];/* PRODUCTO: cuadrúpedo macizo; púas = tecnologías, manchas = cifras */
var an=13+h[2]*4,al=9+h[3]*3,cx=24,cy=32;d.hu(cx+an-2,cy-2,cx+an+5,cy-8-h[4]*8,2,1);if(h[5]>.5)d.el(cx+an+6,cy-10-h[4]*8,3.5,3.5,cl-.6);par(function(s){d.el(cx+s*(an-4),44,4,3,cl-.5)});
for(i=0;i<pu;i++){var a=-2.9+i*(2.65/Math.max(1,pu-1)),x=cx+Math.cos(a)*an,y=cy+Math.sin(a)*al;d.po([[x-2,y+2],[x+Math.cos(a)*7,y+Math.sin(a)*7],[x+3,y+2]],2)}
d.el(cx,cy,an,al,cl);d.el(cx,cy+3,an*.6,al*.6,2.4);par(function(s){d.el(cx+s*7,44,4,3.5,cl-.2)});
var hy=19,hr=9+h[6]*2.5;par(function(s){if(E===0)d.po([[cx+s*3,hy-hr+2],[cx+s*(hr+1),hy-hr-8],[cx+s*(hr+1),hy-1]],1,1);if(E===1)d.el(cx+s*(hr-1),hy-hr+1,4.5,5,cl-.3);if(E===2){d.hu(cx+s*(hr-3),hy-hr+2,cx+s*(hr+4),hy-hr-5,1,2)}});d.el(cx,hy,hr+1,hr,cl+.2);
if(!atras){par(function(s){d.ojo(cx+s*5,hy,h[7]<.5?3:2,h[7]<.4?0:1,-s);if(h[8]>.5)d.li(cx+s*8-1,hy+4,cx+s*8+1,hy+4,1,2)});d.li(cx-2,hy+5,cx+2,hy+5,1,3);if(h[9]>.5){d.p(cx-2,hy+6,0);d.p(cx+2,hy+6,0)}d.p(cx,hy+3,3);d.p(cx-1,hy+3,3)}for(i=0;i<ma;i++)d.el(cx-an*.6+i*an*1.2/Math.max(1,ma-1||1),cy-al*.35,1.6,1.6,-2)}
if(c.t===1){EM=null;/* IA: cerebro flotante; las neuronas de arriba salen de sus tecnologías */
var R=12+h[2]*2,cy=25,te=3+(h[3]*3|0);for(i=0;i<te;i++){var x0=24+(i-(te-1)/2)*6,k=h[4+i%4]*6-3;d.hu(x0,cy+R-3,x0+k,43,1.6,1);d.el(x0+k,44,2,1.6,cl-1)}
var nn=Math.min(6,1+pu/2|0);var pts=[];for(i=0;i<nn;i++){a=-1.57+(i-(nn-1)/2)*(2.3/Math.max(1,nn));pts.push([24+Math.cos(a)*(R+8),cy+Math.sin(a)*(R+7),24+Math.cos(a)*R*.8,cy+Math.sin(a)*R*.8])}pts.forEach(function(p,i){d.li(p[2],p[3],p[0],p[1],2,3);if(i)d.li(p[0],p[1],pts[i-1][0],pts[i-1][1],1,2)});pts.forEach(function(p){d.el(p[0],p[1],2.6,2.6,1.8)});
par(function(s){if(E<2)d.po([[24+s*(R-1),cy-4],[24+s*(R+9),cy-9+h[5]*8],[24+s*(R+5),cy+5],[24+s*(R-2),cy+5]],1,1);else d.el(24+s*(R+3),cy+2,4.5,3,cl)});d.el(24,cy,R,R-.5,cl);
for(i=0;i<3+ma;i++){a=h[i%12]*6.28;d.li(24+Math.cos(a)*R*.85,cy+Math.sin(a)*R*.8,24+Math.cos(a+.5)*R*.7,cy+Math.sin(a+.5)*R*.62,1,2)}
if(!atras){if(h[6]<.45){d.ojo(24,cy+1,6.5,0);d.li(21,cy+9,27,cy+9,1,3)}else{par(function(s){d.ojo(24+s*5,cy,h[7]<.5?3.4:2.4,h[7]<.6?0:1,-s)});d.li(21,cy+7,26,cy+7,1,3);d.p(20,cy+6,3);d.p(27,cy+6,3)}}}
if(c.t===2){/* HERRAMIENTA: máquina de pinzas; los tornillos son sus cifras */
var w=10+h[2]*4,y0=15+h[3]*3,y1=36;if(h[4]<.5)par(function(s){[0,1].forEach(function(k){d.hu(24+s*(w-1),y1-3-k*5,24+s*(w+7),y1+1-k*3,1.5,1);d.hu(24+s*(w+7),y1+1-k*3,24+s*(w+8),45,1.4,1)})});else{d.po([[24-w-3,37],[24+w+3,37],[24+w+5,45],[24-w-5,45]],2);for(i=0;i<5;i++)d.el(24-w-1+i*(w*2+2)/4,41,2.4,2.4,1.2)}
par(function(s){d.hu(24+s*w,y0+9,24+s*(w+7),y0+4,2,1);var px=24+s*(w+8),py=y0-1;if(E===0){d.el(px,py,4.5,4.5,1.2);d.po([[px-1.5,py-6],[px+1.5,py-6],[px+1.5,py],[px-1.5,py]],0)}else if(E===1){d.po([[px-4,py+3],[px-3,py-6],[px,py-1],[px+3,py-6],[px+4,py+3]],1,1)}else d.po([[px-2,py+3],[px,py-9],[px+2,py+3]],1,1)});
for(i=0;i<Math.min(5,pu/2|0);i++){x=24+(i-(Math.min(5,pu/2|0)-1)/2)*5;d.li(x,y0,x,y0-5-(i%2)*3,1,3);d.el(x,y0-6-(i%2)*3,1.6,1.6,1.6)}
d.po([[24-w,y0+3],[24-w+4,y0],[24+w-4,y0],[24+w,y0+3],[24+w+1,y1],[24-w-1,y1]],1,1);d.li(24-w+1,y0+4,24-w+1,y1-2,1,0);if(!atras){d.po([[24-w+3,y0+4],[24+w-3,y0+4],[24+w-3,y0+13],[24-w+3,y0+13]],3);par(function(s){var ex=24+s*(w*.4);if(h[5]<.5){d.li(ex-1,y0+8,ex+1,y0+8,3,0)}else{d.li(ex-2,y0+7,ex+2,y0+9+s*(h[6]>.5?-1:1),1,0);d.li(ex-2,y0+8,ex+2,y0+8,1,0)}});for(i=0;i<3;i++)d.li(24-4+i*3,y1-4,24-4+i*3,y1-6,1,3)}else d.po([[24-5,y0+6],[24+5,y0+6],[24+5,y1-6],[24-5,y1-6]],2);for(i=0;i<ma+1;i++)d.el(24-w+3+i*(w*2-6)/Math.max(1,ma),y1-2.5,1,1,2)}
if(c.t===3){EM=[22,37];/* ARTE: animal de cola-pincel */
var bx=22;d.hu(bx+6,38,bx+18,34,2.4,1);d.hu(bx+18,34,bx+19,20-h[2]*5,2.4,1);var ty=16-h[2]*5;d.po([[bx+15,ty+4],[bx+16,ty-3],[bx+20,ty-10],[bx+23,ty-3],[bx+23,ty+4]],h[3]<.5?2:3);d.li(bx+18,ty-1,bx+19,ty-5,1,0);
if(E===0)par(function(s){d.po([[bx+s*6,27],[bx+s*19,16-h[4]*5],[bx+s*17,29],[bx+s*7,35]],1,1);d.li(bx+s*8,29,bx+s*16,21,1,2)});par(function(s){d.el(bx+s*6,44,4.5,2.8,cl-.3)});d.el(bx,34,9+h[5]*2,10,cl);d.el(bx,36,5,6,2.6);par(function(s){d.hu(bx+s*6,32,bx+s*7,38,1.6,1)});
var hy=18,hr=9;par(function(s){if(h[6]<.5)d.po([[bx+s*2,hy-6],[bx+s*(6+h[7]*5),hy-17],[bx+s*9,hy-2]],1,1);else d.hu(bx+s*6,hy-6,bx+s*(9+h[7]*4),hy-15,1.8,1)});for(i=0;i<Math.min(5,pu/2|0);i++)d.po([[bx-4+i*2,hy-7],[bx-6+i*3,hy-14-(i%2)*3],[bx-1+i*2,hy-7]],3);
d.el(bx,hy,hr+h[8]*2,hr,cl+.3);if(!atras){par(function(s){d.ojo(bx+s*4.5,hy,3.4,h[9]<.6?0:1,-s)});if(h[10]<.5)d.po([[bx-3,hy+4],[bx+3,hy+4],[bx,hy+8]],2);else{d.li(bx-1,hy+5,bx+1,hy+5,1,3);d.li(bx-3,hy+6,bx-1,hy+7,1,3);d.li(bx+1,hy+7,bx+3,hy+6,1,3)}}for(i=0;i<ma;i++)d.el(bx-7+i*4,30+(i%2)*3,1.3,1.3,-2)}
return fin();function fin(){if(EM&&!atras)insignia(d,c.ic,EM[0]|0,EM[1]|0);return d.lienzo()}}
/* La insignia dice de qué trata el proyecto. */
var INS={moneda:'.###.|##.##|#.#..|##.##|.###.',video:'#....|###..|#####|###..|#....',voz:'.####|#####|#####|.###.|.#...',juego:'.###.|##.##|#...#|##.##|.###.',letra:'.###.|#...#|#####|#...#|#...#',datos:'....#|..#.#|..#.#|#.#.#|#.#.#',terminal:'#....|.#...|..#..|.#...|#..##',cubo:'..#..|.#.#.|#...#|##.##|..#..',carta:'####.|#..#.|#.##.|#..#.|####.',salud:'..#..|..#..|#####|..#..|..#..',web:'.#.#.|#...#|#...#|#...#|.#.#.',enlace:'###..|#.#..|#####|..#.#|..###',ventana:'#####|#...#|#####|#...#|#####',estrella:'..#..|#####|.###.|.#.#.|#...#'};
function insignia(d,k,x,y){(INS[k]||INS.estrella).split('|').forEach(function(l,j){for(var i=0;i<5;i++)if(l[i]==='#')d.p(x-2+i,y-2+j,3)})}
/* Los problemas de oficina tienen su propio dibujo. */
var PROB=[{n:'BUG',t:2,m:['Funciona en mi máquina','Error intermitente','Undefined'],q:'Aparece justo antes de la demo.'},{n:'URGENCIA',t:0,m:['Es para ayer','Llamada a las 6','Todo es prioridad'],q:'Todo lo que toca se vuelve urgente.'},{n:'PAPELEO',t:3,m:['Formato nuevo','Falta una firma','Copia de la copia'],q:'Crece solo, en silencio.'},{n:'DEUDA',t:2,m:['Intereses','Parche sobre parche','TODO: arreglar'],q:'Alguien prometió pagarla en 2019.'},{n:'REUNIÓN',t:0,m:['¿Me escuchan?','Pudo ser un correo','Otra reunión'],q:'Se reproduce si nadie anota decisiones.'}],LEG={n:'EL LEGADO',t:2,m:['Nadie sabe qué hace','No lo toques','Dependencia circular'],q:'Todos lo usan. Nadie lo entiende.'};
function dibProb(n){var d=Dib(48),par=function(f){f(-1);f(1)},i;
if(n==='BUG'){par(function(s){for(i=0;i<3;i++){d.hu(24+s*8,24+i*6,24+s*17,20+i*8,1.3,1);d.hu(24+s*17,20+i*8,24+s*19,28+i*8,1.2,1)}d.hu(24+s*4,12,24+s*11,3,1,1)});d.el(24,30,12,14,.5);d.li(24,18,24,43,1,3);par(function(s){d.el(24+s*6,28,2.4,2.4,-2);d.el(24+s*5,37,2,2,-2)});d.el(24,15,8,7,.9);par(function(s){d.ojo(24+s*4,14,3,0,-s)});d.po([[20,19],[28,19],[24,23]],0)}
if(n==='URGENCIA'){par(function(s){d.hu(24+s*9,38,24+s*12,44,2,1);d.el(24+s*10,8,6,5,.8);d.hu(24+s*14,24,24+s*21,17,1.6,1)});d.el(24,25,16,16,1.2);d.el(24,25,12,12,2.6);par(function(s){d.ojo(24+s*5,21,2.6,0,-s);d.li(24+s*8,15,24+s*3,18,2,3)});d.li(24,25,24,33,1,3);d.li(24,25,30,28,1,3);d.el(24,32,3.5,2.5,-3);d.hu(24,3,24,7,1.5,1)}
if(n==='PAPELEO'){for(i=0;i<6;i++){var w=15-(i%2)*2,x=24+(i%3-1)*2;d.po([[x-w,44-i*6],[x-w+2,37-i*6],[x+w+1,38-i*6],[x+w-1,45-i*6]],i%2?1:0,1);d.li(x-w+5,41-i*6,x+w-6,41-i*6,1,2)}par(function(s){d.ojo(24+s*6,16,3.5,0,-s);d.hu(24+s*14,26,24+s*21,20,1.5,1)});d.po([[18,22],[30,22],[28,26],[20,26]],3);d.li(20,23,27,23,1,0)}
if(n==='DEUDA'){d.el(24,30,17,14,.4);par(function(s){d.hu(24+s*12,40,24+s*13,45,2.5,1);d.po([[24+s*5,14],[24+s*13,3],[24+s*13,18]],2,1)});d.po([[14,20],[24,16],[34,20],[35,34],[24,38],[13,34]],1,1);[[14,26,8],[28,22,7],[25,32,8]].forEach(function(p){d.po([[p[0],p[1]],[p[0]+p[2],p[1]-1],[p[0]+p[2],p[1]+5],[p[0]+1,p[1]+6]],0);for(i=0;i<3;i++)d.p(p[0]+1+i*3,p[1]+1,3)});par(function(s){d.ojo(24+s*7,17,3.2,0,-s);d.li(24+s*10,12,24+s*4,14,1,3)});d.li(18,28,30,28,1,3);for(i=0;i<5;i++)d.li(19+i*2.5,28,19+i*2.5,30,1,3)}
if(n==='REUNIÓN'){[8,20,32,41].forEach(function(x,i){d.el(x,14+(i%2)*2,5.5,6,1+i*.2);d.ojo(x-2,14+(i%2)*2,1.4,1);d.ojo(x+3,14+(i%2)*2,1.4,1);d.li(x-1,18+(i%2)*2,x+1,18+(i%2)*2,1,3)});d.el(24,31,21,9,.9);d.el(24,29,18,6,2.4);par(function(s){d.hu(24+s*12,38,24+s*13,45,2,1)});d.po([[19,26],[29,26],[31,32],[17,32]],2);d.po([[20,27],[28,27],[29,31],[19,31]],0);d.li(5,30,5,45,1,3)}
if(n==='EL LEGADO'){d.po([[8,46],[11,8],[17,2],[33,3],[38,10],[40,46]],1,1);d.li(12,10,10,44,1,0);[[14,8,20,6],[13,17,9,6],[24,17,11,6],[13,26,21,5],[13,34,9,7],[24,34,12,7]].forEach(function(p,i){d.po([[p[0],p[1]],[p[0]+p[2],p[1]],[p[0]+p[2],p[1]+p[3]],[p[0],p[1]+p[3]]],i%2?2:1);for(i=0;i<3;i++)d.p(p[0]+2+i*2,p[1]+p[3]-2,0)});d.ojo(18,20,3.5,0,1);d.ojo(30,20,3.5,0,-1);d.po([[15,27],[33,27],[31,32],[17,32]],3);for(i=0;i<5;i++)d.po([[17+i*3,28],[19+i*3,28],[18+i*3,31]],0);par(function(s){d.hu(24+s*14,26,24+s*21,33,2,1);d.hu(24+s*21,33,24+s*20,41,2,1)});for(i=0;i<5;i++)d.li(38,10+i*3,46-i*2,2+i*5,1,2)}
return d.lienzo()}
/* ---- Fichas del mundo ---- */
var CR={},ORD=D0.cr.map(function(c){CR[c.s]=c;return c.s});
function sprite(c,b){var k=b?'b':'f';if(!c[k])c[k]=c.pr?dibProb(c.n):dibuja(c,b);return c[k]}
function grano(c,t,n,s){var r=dado(s);for(var i=0;i<n;i++)rc(t,r()*16|0,r()*16|0,1,1,c)}
var TI={};
function ti(k,f){TI[k]=lienzo(16,16,f)}
ti('.',function(c){rc(0,0,0,16,16,c);grano(c,1,5,3)});
ti('-',function(c){rc(0,0,0,16,16,c);[[2,3],[10,5],[5,11],[13,13]].forEach(function(p){rc(1,p[0],p[1],2,1,c);rc(1,p[0]+1,p[1]+1,1,1,c)})});
ti(',',function(c){c.drawImage(TI['.'],0,0);[[3,3],[11,9]].forEach(function(p){rc(2,p[0],p[1]-1,2,4,c);rc(2,p[0]-1,p[1],4,2,c);rc(0,p[0],p[1],2,2,c)})});
[0,1].forEach(function(k){ti('"'+k,function(c){rc(1,0,0,16,16,c);[[0,0],[8,0],[0,8],[8,8]].forEach(function(p,i){var a=p[0]+(k&&i%2?1:0),b=p[1];rc(3,a+1,b+6,5,1,c);rc(2,a,b+2,1,4,c);rc(3,a+1,b+3,1,3,c);rc(2,a+2,b+4,1,2,c);rc(3,a+3,b+1,1,5,c);rc(0,a+4,b+3,1,2,c);rc(3,a+5,b+2,1,4,c);rc(2,a+6,b+3,1,3,c)})})});
ti('T',function(c){rc(0,0,0,16,16,c);rc(3,6,12,4,4,c);rc(2,7,12,1,4,c);[[8,5,7],[8,9,7.4]].forEach(function(e){for(var y=0;y<14;y++)for(var x=0;x<16;x++){var d=Math.hypot(x+.5-e[0],(y+.5-e[1])*1.25);if(d<e[2]){var l=(x-e[0])+(y-e[1])*1.4+(BY[(y&3)*4+(x&3)]/16-.5)*6;rc(d>e[2]-1.1?3:l<-4?1:l<4?2:3,x,y,1,1,c)}}});rc(0,5,3,2,1,c);rc(0,4,4,1,1,c)});
[0,1].forEach(function(k){ti('W'+k,function(c){rc(1,0,0,16,16,c);[[1,3],[9,1],[5,8],[12,10],[2,13]].forEach(function(p){rc(2,(p[0]+k*3)%16,p[1],3,1,c);rc(0,(p[0]+1+k*3)%16,p[1]+1,3,1,c)})})});
ti('S',function(c){c.drawImage(TI['.'],0,0);rc(3,1,2,14,9,c);rc(0,2,3,12,7,c);rc(2,4,5,8,1,c);rc(2,4,7,6,1,c);rc(3,4,11,2,4,c);rc(3,10,11,2,4,c)});
ti('#',function(c){c.drawImage(TI['.'],0,0);rc(3,0,5,16,3,c);rc(1,0,6,16,1,c);rc(3,0,10,16,3,c);rc(1,0,11,16,1,c);[2,10].forEach(function(x){rc(3,x,2,4,13,c);rc(0,x+1,3,2,11,c);rc(2,x+2,4,1,10,c)})});
ti('R',function(c){c.drawImage(TI['.'],0,0);for(var y=0;y<16;y++)for(var x=0;x<16;x++){var d=Math.hypot(x-7.5,(y-8.5)*1.1);if(d<7.6){var l=(x-7)+(y-8)*1.2+(BY[(y&3)*4+(x&3)]/16-.5)*5;rc(d>6.6?3:l<-3?0:l<4?1:2,x,y,1,1,c)}}rc(3,6,5,1,4,c);rc(3,7,8,3,1,c);rc(3,10,9,1,3,c)});
ti('F',function(c){rc(0,0,0,16,16,c);rc(1,0,0,8,8,c);rc(1,8,8,8,8,c)});
function casa(t,k){return lienzo(64,48,function(c){rc(0,0,0,64,48,c);rc(3,1,20,62,28,c);rc(k?1:0,2,21,60,26,c);for(var y=0;y<5;y++)for(var x=0;x<16;x++){rc(3,x*4-(y%2)*2,y*4,4,4,c);rc(y%2?1:2,x*4-(y%2)*2,y*4,3,3,c)}rc(3,0,19,64,2,c);rc(3,0,0,1,20,c);rc(3,63,0,1,20,c);[[4],[36],[50]].forEach(function(p){rc(3,p[0],27,10,9,c);rc(0,p[0]+1,28,8,7,c);rc(1,p[0]+1,32,8,3,c);rc(3,p[0]+4,28,1,7,c)});rc(3,18,30,14,18,c);rc(2,19,31,12,17,c);rc(0,21,33,8,6,c);rc(0,28,41,1,2,c);var w=Math.min(60,ancho(t)+6);rc(3,32-w/2,5,w,12,c);rc(0,33-w/2,6,w-2,10,c);txt(c,t,32,7,G4[3],1,1)})}
var MU=[['....########....','...##########...','..############..','..##--####--##..','..#----------#..','.oo-##----##-oo.','.oo-##----##-oo.','..o----------o..','...##------##...','..#oo######oo#..','.#--oooooooo--#.','.#--#oo__oo#--#.','..###oooooo###..','....###oo###....','....#oo##oo#....','....###..###....'],['....########....','...##########...','..############..','..############..','..############..','.oo##########oo.','.oo##########oo.','..o##########o..','...##########...','..#o########o#..','.#--#------#--#.','.#--#-####-#--#.','..###------###..','....########....','....#oo##oo#....','....###..###....'],['.....#######....','....#########...','...###########..','...##---######..','...#-----#####..','...-##--ooo###..','...-##--ooo###..','...-----ooo##...','....#----###....','.....#oooo###...','....#ooo-o#--#..','....#oo--o#--#..','.....#ooo#--#...','.....########...','.....#oo#oo#....','.....#######....']];
function persona(o){var r=[];MU.forEach(function(m,d){[0,1].forEach(function(f){r.push(lienzo(16,16,function(c){m.forEach(function(l,y){if(f&&y===15)l=d===2?'....####.####...':'....###.........';if(f&&y===14)l=d===2?'....#oo###oo#...':'....#oo###......';if(f&&y<14){}for(var x=0;x<16;x++){var q=l[x];if(q==='.')continue;var t=q==='#'?3:q==='o'?2:q==='-'?0:0;if(o){if(q==='#'&&y<(d===1?9:5)&&y>0&&x>2&&x<13)t=o.p;if(q==='o'&&y>8)t=o.c;if(q==='o'&&y<9){if(!o.a)continue;t=o.p}if(o.g&&y<3)t=y===2?3:o.g}rc(t,x,y+(f?-0:0),1,1,c)}})}))})});return r}
var YO=persona(),GEN=[persona({p:1,c:1}),persona({p:2,c:3}),persona({p:3,c:1,a:1}),persona({p:2,c:1,g:1})];
/* ---- Mapa: un tramo por empresa, en orden ---- */
var TR=['TTTTTTTTTTTTTTTT|T.HHHH.,.""""".T|T.HHHH...""""".T|T.HDHH.S.""""".T|T...-....""""".T|-""""-----------|-""""-N---------|T..,....""""...T|T.TT..,.""""".TT|T.TT....""""".TT|TTTTTTTTTTTTTTTT','TTTTTTTTTTTTTTTT|T"""".TTT.HHHH.T|T""""".,..HHHH.T|T""""""..SHDHH.T|T"""""....--...T|---""""--------- |---""""----N----|T..WWWW..,.""""T|TT.WWWW....""""T|TT.WWWW.T..""""T|TTTTTTTTTTTTTTTT','TTTTTTTTTTTTTTTT|TWWWWWWT.""""".T|TWWWWWWT.""""".T|T..,......"""..T|T.""".--......TT|--"""-------""--|--"""--N----""--|T.""".SHHHH.""".|T..,...HHHH.""T.|TT.TT..HDHH..,TT|TT......--....TT','TTTTTTTTTTTTTTTT|T.""""".,.TTTTTT|T."""""..HHHH..T|T.""""".SHHHH..T|T..,.....HDHH.,T|----------------|-----"""----N---|T.,.."""".WWWW.T|TT..."""".WWWW.T|TTT..,.....T..TT|TTTTTTTTTTTTTTTT','TTTTTTTTTTTTTTTT|T.,.HHHH.""""""T|TT..HHHH.""""""T|T..SHDHH.""""""T|T.,..--..""""".T|-----------""---|----N------""---|T.""""".,..WWWWT|T."""""....WWWWT|TT"""".T.,.WWWWT|TTTTTTTTTTTTTTTT'];
var INI='TTTTTTTTTT|TTTTTTTTTT|TT.HHHH.,T|TT.HHHH..T|TT.HDHH..T|T..,-...--|T.S.--N---|T.,.,....T|TT.....,TT|TTT.TT.TTT|TTTTTTTTTT',FI='TTTTTTTTTTTT|TTTTTTTTTTTT|T..#####..TT|T.,.HHHH,.TT|T..SHHHH..TT|----HDHH-,TT|---------..T|T.,......,.T|TT.,.N..,.TT|TTTTTTTTTTTT|TTTTTTTTTTTT';
var MW=0,MH=11,MP=[],OB=[],CAS=[],ZO=[],GE=[],PUE={},CART={};
(function(){for(var y=0;y<MH;y++)MP.push([]);var gi=0,mete=function(t,z,cs){var f=t.split('|'),w=f[0].length,x0=MW,dc=0;f.forEach(function(l,y){for(var x=0;x<w;x++){var q=l[x]||'-';if(q===' ')q='-';if(q==='H'){if(!dc){dc=1;CAS.push([x0+x,y,cs])}q='H'}if(q==='D'){PUE[(x0+x)+','+y]=z;q='H'}if(q==='S'){CART[(x0+x)+','+y]=z}if(q==='N'){var d=D0.dich[gi%D0.dich.length];GE.push({x:x0+x,y:y,g:gi%4,d:0,t:d});gi++;q='-'}MP[y][x0+x]=q;ZO[x0+x]=z}});MW+=w;return x0};
mete(INI,-1,casa('LAB',1));D0.exp.forEach(function(e,i){var x=mete(TR[i%TR.length],i,casa(e.c));e.x=x+15});mete(FI,D0.exp.length,casa('PROD',1));})();
/* ---- Estado ---- */
var S=null,PANT=null,CO=null,CAJ=null,MENU=[],CAM={x:0,y:0};
function nueva(){return{x:5,y:6,d:0,eq:[],vi:{},ca:{},me:0,re:10,fin:0,rx:5,ry:6,lv:8,roca:0,pasos:0}}
function mundoT(x,y){return y<0||y>=MH||x<0||x>=MW?'T':MP[y][x]}
function guardado(){guardar('g',S)}
function solido(x,y){var t=mundoT(x,y);if('THWS#'.indexOf(t)>=0)return true;if(gente(x,y))return true;return false}
function gente(x,y){for(var i=0;i<GE.length;i++)if(GE[i].x===x&&GE[i].y===y)return GE[i];if(y===5||y===6)for(i=0;i<D0.exp.length;i++)if(D0.exp[i].x===x&&(S.me<=i||i===2&&!S.roca))return i===2&&S.me>=2?{roca:1,x:x}:{guar:i,x:x,y:y,g:3,d:2};return null}
/* ---- Crear un combatiente ---- */
function ser(c,lv,k){k=k||1;var r=dado(hash(c.n)+7),b=[.92+r()*.22,.92+r()*.2,.92+r()*.2,r()];var m=Math.round((15+lv*2.5)*b[0]*k);return{c:c,n:c.n,t:c.t,lv:lv,hp:m,mx:m,at:b[1]*(1+c.me*.02),df:b[2],ve:b[3]+lv*.02,mv:c.mv}}
function equipo(s){var e=ser(CR[s.s],S.lv);e.hp=Math.max(0,Math.round(e.mx*s.h));return e}
/* ---- Sonidos ---- */
function so(k){var t=AC&&AC.currentTime;if(k==='a'){tono(1050,.04,.06);}if(k==='b'){tono(500,.05,.05)}if(k==='choca')tono(110,.07,.08,'square',90);if(k==='pega'){ruido(.12,.25,2600,500)}if(k==='super'){ruido(.25,.36,3800,300);tono(300,.2,.1,'square',60)}if(k==='poco'){ruido(.08,.12,900,400)}if(k==='sube'){[523,587,659,784,880,1047].forEach(function(f,i){tono(f,.08,.07,'square',0,t+i*.05)})}if(k==='gana'){[392,392,392,523,466,523,659].forEach(function(f,i){tono(f,i>5?.5:.1,.08,'square',0,t+[0,.1,.2,.3,.5,.62,.74][i])})}if(k==='repo'){tono(300,.3,.08,'square',900)}if(k==='abre'){tono(900,.1,.09,'square',200);ruido(.12,.2,5000,1000)}if(k==='clic'){tono(1600,.03,.1);tono(1200,.05,.1,'square',0,t+.05)}if(k==='puerta'){ruido(.15,.14,1400,300);tono(220,.12,.06,'triangle',330)}if(k==='salto'){tono(260,.16,.08,'square',620)}if(k==='cae'){tono(420,.55,.1,'square',50)}if(k==='menu')tono(760,.03,.05);if(k==='enc'){for(var i=0;i<8;i++)tono(i%2?880:440,.05,.09,'square',0,t+i*.055)}}
/* El grito sale del nombre: cada criatura suena distinto. */
function grito(c){var r=dado(hash(c.s||c.n)),b=180+r()*500,t=AC&&AC.currentTime,n=2+(r()*3|0);for(var i=0;i<n;i++){var f=b*(.7+r()*.8);tono(f,.1+r()*.14,.08,r()<.6?'square':'sawtooth',f*(.5+r()*1.1),t+i*.09);if(r()<.4)ruido(.08,.08,1000+r()*4000,300,t+i*.09)}}
var M1={b:104,r:'k.hks.h.k.hks.hh',rv:.35,p:[{o:'square',v:.035,d:.13,n:'g4 . c5 . e5 . d5 c5 . a4 . c5 . g4 . . a4 . c5 . f5 . e5 d5 . c5 . d5 . . . . g4 . c5 . e5 . g5 e5 . a5 . g5 . e5 . . f5 . e5 . d5 . b4 d5 . c5 . . . . . .'},{o:'triangle',v:.09,d:.16,n:'c3 . . g3 . . e3 . a2 . . e3 . . c3 . f2 . . c3 . . a2 . g2 . . d3 . . b2 .'},{o:'square',v:.018,d:.06,n:'. . e4 . . . e4 . . . c4 . . . c4 . . . a3 . . . a3 . . . b3 . . . b3 .'}]};
var M2={b:172,r:'k.h.s.h.k.k.s.hs',rv:.4,p:[{o:'square',v:.036,d:.09,n:'a4 a4 g#4 a4 c5 . a4 . b4 b4 a4 b4 d5 . b4 . c5 c5 b4 c5 e5 . c5 . d5 . c5 . b4 . g#4 . a5 . g5 . e5 . c5 . f5 . e5 . d5 . b4 . c5 . e5 . a5 . g#5 . a5 . . . e5 . . .'},{o:'triangle',v:.1,d:.1,n:'a2 . a2 . e3 . a2 . g2 . g2 . d3 . g2 . f2 . f2 . c3 . f2 . e2 . e2 . b2 . e2 .'}]};
var M3={b:150,r:'k.k.s.k.k.kks.ss',rv:.5,p:[{o:'square',v:.036,d:.12,n:'d4 . f4 . g#4 . a4 . d4 . f4 . a#4 . a4 . d4 . f4 . g#4 . c5 . b4 . a#4 . a4 . f4 .'},{o:'sawtooth',v:.05,d:.12,n:'d2 d2 . d2 . d2 g#2 . d2 d2 . d2 . c2 a#1 .'}]};
/* ---- Cajas de texto y menús, en corrutinas ---- */
function marco(x,y,w,h){rc(0,x,y,w,h);X.strokeStyle=G4[3];X.lineWidth=1;X.strokeRect(x+1.5,y+1.5,w-3,h-3);X.strokeRect(x+3.5,y+3.5,w-7,h-7);[[x,y],[x+w-5,y],[x,y+h-5],[x+w-5,y+h-5]].forEach(function(p){rc(0,p[0],p[1],5,5);rc(3,p[0]+1,p[1]+1,3,3);rc(0,p[0]+2,p[1]+2,1,1)})}
function*di(s,queda){var L=parte(s,144),n;for(var i=0;i<L.length;i+=2){var q=L.slice(i,i+2),tot=q.join('').length;CAJ={l:q,n:0,f:0};for(n=0;n<tot;){n+=(A.a||A.b)?3:1.1;CAJ.n=n;if(TT%3===0&&!A.a)tono(1500,.008,.015);yield}CAJ.n=999;if(queda&&i+2>=L.length){yield*pausa(queda);break}CAJ.f=1;while(!N.a&&!N.b)yield;so('a');yield}CAJ=null}
function*pausa(n){for(var i=0;i<n;i++){if((N.a||N.b)&&i>6)break;yield}}
function*menu(op,x,y,w,o){o=o||{};var m={op:op,x:x,y:y,w:w,i:o.i||0,c:o.c||1,al:o.al||14,v:o.v||99,t:0,b:o.b,pie:o.pie};MENU.push(m);yield;var fi=function(){m.t=m.i<m.t?m.i:m.i>=m.t+m.v?m.i-m.v+1:m.t};fi();for(;;){var j=m.i;if(m.c>1){if(N.l&&m.i%m.c)m.i--;if(N.r&&m.i%m.c<m.c-1&&m.i+1<op.length)m.i++}if(N.u)m.i=m.i-m.c>=0?m.i-m.c:m.c>1?m.i:op.length-1;if(N.d)m.i=m.i+m.c<op.length?m.i+m.c:m.c>1?m.i:0;if(m.toc!=null){m.i=m.toc;m.toc=null;N.a=1}if(j!==m.i){so('menu');fi()}if(o.al2)o.al2(m.i);if(N.a){so('a');MENU.pop();yield;return m.i}if(N.b&&o.b!==false){so('b');MENU.pop();yield;return -1}yield}}
function pintaUI(){MENU.forEach(function(m){var f=Math.ceil(Math.min(m.v,m.op.length)/m.c),h=f*m.al+10;m.h=h;marco(m.x,m.y,m.w,h);var cw=(m.w-10)/m.c;for(var k=0;k<Math.min(m.v*m.c,m.op.length);k++){var i=k+m.t;if(i>=m.op.length)break;var o=m.op[i],x=m.x+13+(k%m.c)*cw,y=m.y+8+(k/m.c|0)*m.al,s=String(o.n||o);while(ancho(s)>cw-(o.d?ancho(o.d)+16:9)&&s.length>3)s=s.slice(0,-1);txt(X,s,x,y,G4[o.g?1:3]);if(o.d)txt(X,o.d,m.x+m.w-7,y,G4[2],1,2);if(i===m.i)txt(X,'►',x-7,y,G4[3])}if(m.t+m.v<m.op.length&&TT>>4&1)txt(X,'▼',m.x+m.w-11,m.y+h-9,G4[3])});
if(CAJ){marco(0,104,160,40);var n=CAJ.n|0;CAJ.l.forEach(function(l,i){if(n>0)txt(X,l.slice(0,n),8,113+i*15,G4[3]);n-=l.length});if(CAJ.f&&TT>>4&1)txt(X,'▼',148,130,G4[3])}}
/* ---- Mundo ---- */
var AND={q:0,dx:0,dy:0,n:0},PIE=0,ENT=0,CABLE=0;
function*texto(t){yield*di(t)}
function mundoPaso(){if(AND.q>0){AND.q--;if(AND.q===0){S.x+=AND.dx;S.y+=AND.dy;AND.dx=AND.dy=0;PIE^=1;S.pasos++;llega()}else return;if(CO)return}
if(N.st){so('a');CO=menuPrin();return}if(N.pa){cambiaPal();return}if(N.a){habla();if(CO)return}
var d=A.d?0:A.u?1:A.l?2:A.r?3:-1;if(d<0)return;var gi=S.d!==d;S.d=d;if(gi&&!N.d&&!N.u&&!N.l&&!N.r){}var x=S.x+[0,0,-1,1][d],y=S.y+[1,-1,0,0][d];
if(d===1&&PUE[x+','+y]!=null){CO=entra(PUE[x+','+y]);return}
if(solido(x,y)){if(TT%18===0)so('choca');return}AND.dx=x-S.x;AND.dy=y-S.y;AND.q=A.b?6:10;AND.n=AND.q}
function frenteA(){return[S.x+[0,0,-1,1][S.d],S.y+[1,-1,0,0][S.d]]}
function habla(){var f=frenteA(),g=gente(f[0],f[1]),k=f.join(',');if(PUE[k]!=null&&S.d===1){CO=entra(PUE[k]);return}if(CART[k]!=null){var z=CART[k],e=D0.exp[z];CO=texto(e?e.o+'. '+e.p+'. En la hierba de aquí viven '+zona(z).length+' criaturas.':z<0?'Pueblo Commit. '+D0.lugar+'. Ruta hacia el oriente.':'Producción. Entra solo con todas las medallas.');return}
if(!g)return;if(g.roca){CO=(S.me<3?texto('Un bloque heredado cierra el paso. Nadie se atreve a moverlo de una vez. Falta la medalla de este tramo.'):rompe());return}if(g.guar!=null){CO=texto('Por aquí se pasa con la medalla de '+D0.exp[g.guar].o+'. El edificio está en este mismo tramo.');return}g.d=[1,0,3,2][S.d];CO=(function*(){yield*di(g.t);g.d=0})()}
function llega(){var t=mundoT(S.x,S.y);if(t==='"'){ENT++;var z=ZO[S.x],li=zona(z).filter(function(s){return!S.ca[s]});if(li.length&&(ENT>3&&Math.random()<.2||ENT>2&&S.eq.length<2)){ENT=0;CO=salvaje(CR[li[Math.random()*li.length|0]],6+z*2)}}}
/* Reparte todas las criaturas entre los tramos: las de cada empresa viven junto a su edificio. */
function zona(z){var n=D0.exp.length,o=[];D0.exp.forEach(function(e,i){if(i===z)o=o.concat(e.cs)});var r=ORD.filter(function(s){return!CR[s].em});r.forEach(function(s,i){if(i%n===z)o.push(s)});return o}
function pinM(){var ox=(S.x+AND.dx*(AND.n-AND.q)/(AND.n||1))*16-72,oy=(S.y+AND.dy*(AND.n-AND.q)/(AND.n||1))*16-64,fr=TT>>5&1;if(SAC>0&&!CALMA)ox+=SAC%4<2?2:-2;if(SAC>0)SAC--;ox=Math.round(ox);oy=Math.round(oy);CAM.x=ox;CAM.y=oy;
for(var y=Math.floor(oy/16);y<=Math.floor(oy/16)+9;y++)for(var x=Math.floor(ox/16);x<=Math.floor(ox/16)+10;x++){var t=mundoT(x,y),k=t==='"'?'"'+(TT>>4&1&&(x+y)%3===0?1:0):t==='W'?'W'+fr:t==='H'?'.':t;X.drawImage(TI[k]||TI['.'],x*16-ox,y*16-oy)}
CAS.forEach(function(c){X.drawImage(c[2],c[0]*16-ox,c[1]*16-oy)});
D0.exp.forEach(function(e,i){[5,6].forEach(function(y){var g=gente(e.x,y);if(!g||GE.indexOf(g)>=0)return;if(g.roca)X.drawImage(TI.R,e.x*16-ox,y*16-oy);else X.drawImage(GEN[3][4],e.x*16-ox,y*16-oy-3)})});
var ca=GE.map(function(g){return[g.y*16,function(){var d=g.d;pers(GEN[g.g],d,(TT+g.x*20)%90<12?1:0,g.x*16-ox,g.y*16-oy-3)}]});
ca.push([oy+64,function(){var an=AND.q>0&&AND.q>AND.n*.35;pers(YO,S.d,an?1:0,72,64-3-(SALT||0),PIE);if(mundoT(S.x+(AND.q<AND.n/2?AND.dx:0),S.y+(AND.q<AND.n/2?AND.dy:0))==='"'){X.drawImage(TI['"0'],0,8,16,8,72,72,16,8)}}]);ca.sort(function(a,b){return a[0]-b[0]}).forEach(function(q){q[1]()});
/* La cabina del metrocable pasa de vez en cuando */CABLE=(CABLE+.55)%900;if(CABLE<260){var cx=CABLE-40;X.strokeStyle=G4[2];X.beginPath();X.moveTo(0,20.5);X.lineTo(160,4.5);X.stroke();cab(cx,18-cx*.1)}}
var SALT=0;
function cab(x,y){x=Math.round(x);y=Math.round(y);rc(3,x+9,y,2,6);rc(3,x,y+5,20,14);rc(0,x+2,y+7,16,6);rc(2,x+9,y+7,2,6);rc(1,x+1,y+14,18,4)}
function pers(p,d,f,x,y,es){var i=(d===3?2:d)*2+f;if(d===3||d<2&&f&&es){X.save();X.translate(x+16,y);X.scale(-1,1);X.drawImage(p[i],0,0);X.restore()}else X.drawImage(p[i],x,y)}
/* ---- Menú principal del juego ---- */
function*menuPrin(){for(;;){var op=['ÍNDICE','EQUIPO','MEDALLAS','FICHA','CONTACTO','PALETA','CERRAR'],i=yield*menu(op,84,0,76,{});if(i<0||i===6)return;if(i===0)yield*indice();if(i===1)yield*verEquipo();if(i===2)yield*medallas();if(i===3)yield*ficha();if(i===4)yield*contacto();if(i===5){cambiaPal();}}}
function cambiaPal(){pal=(pal+1)%4;guardar('pal',pal);so('sube')}
function*contacto(){var i=yield*menu(['LINKEDIN','GITHUB','TODO EL PORTAFOLIO'],30,40,124,{});if(i===0)location.hash=D0.li;if(i===1)location.hash=D0.gh;if(i===2)location.hash='#todo'}
function conPant(f){PANT=f}
function*indice(){var i=0,ant=PANT;for(;;){conPant(function(){rc(0,0,0,160,144);var c=CR[ORD[MENU.length?MENU[MENU.length-1].i:i]];rc(3,0,0,160,14);txt(X,'ÍNDICE',5,3,G4[0]);txt(X,'TIENES '+Object.keys(S.ca).length+' DE '+ORD.length,155,3,G4[0],1,2);if(c){if(S.ca[c.s]||S.vi[c.s]){X.drawImage(sprite(c),112,18);txt(X,TIPOS[c.t].replace('IENTA','.'),136,70,G4[3],1,1)}else{rc(1,112,20,46,46);txt(X,'?',136,36,G4[3],2,1)}txt(X,S.ca[c.s]?'A: leer':'A: buscar',136,84,G4[2],1,1)}});
var j=yield*menu(ORD.map(function(s,k){return{n:('0'+(k+1)).slice(-2)+' '+(S.ca[s]||S.vi[s]?CR[s].n:'-----'),g:!S.ca[s]}}),0,14,110,{v:8,al:15,i:i});if(j<0){PANT=ant;return}i=j;if(S.ca[ORD[j]])yield*entrada(CR[ORD[j]]);else{var z=D0.exp.findIndex(function(e,q){return zona(q).indexOf(ORD[j])>=0});yield*di('Vive en la hierba del tramo de '+D0.exp[z].o+'.')}}}
function*entrada(c){var a=PANT,p=0,L=parte(c.h,146);conPant(function(){rc(0,0,0,160,144);X.drawImage(sprite(c),4,8);txt(X,c.n,58,8,G4[3],ancho(c.n,2)<98?2:1);txt(X,'TIPO '+TIPOS[c.t],58,28,G4[3]);txt(X,c.do,58,40,G4[2]);txt(X,c.pe,58,52,G4[2]);rc(3,4,62,152,1);rc(3,4,64,152,1);L.slice(p,p+3).forEach(function(l,i){txt(X,l,7,71+i*12,G4[3])});if(L.length>p+3&&TT>>4&1)txt(X,'▼',150,96,G4[3]);});grito(c);yield*pausa(12);for(;p+3<L.length;p+=3){while(!N.a&&!N.b)yield;so('a');yield}
var i=yield*menu(['SEGUIR','LEER EL CASO'],0,110,160,{c:2,al:14});if(i===1){location.hash='#caso-'+c.s;yield*pausa(20)}PANT=a}
function*verEquipo(o){o=o||{};var a=PANT;for(;;){conPant(function(){rc(0,0,0,160,144);rc(3,0,0,160,14);txt(X,o.obl?'¿QUIÉN SIGUE?':'EQUIPO · NIVEL '+S.lv,5,3,G4[0]);var m=MENU[MENU.length-1],c=m&&S.eq[m.i]&&CR[S.eq[m.i].s];if(c){X.drawImage(sprite(c),108,18);txt(X,TIPOS[c.t].replace('IENTA','.'),133,70,G4[3],1,1);parte(c.mv.map(function(v){return'· '+v.n}).join('\n'),50).slice(0,0)}});
var i=yield*menu(S.eq.map(function(e){return{n:CR[e.s].n,d:Math.round(e.h*100)+'%',g:e.h<=0}}),0,14,108,{v:8,al:15,b:o.obl?false:undefined});if(i<0){PANT=a;return -1}if(o.el){if(S.eq[i].h<=0){yield*di('No tiene energía.');continue}PANT=a;return i}var k=yield*menu(['PONER PRIMERO','VER ENTRADA','VOLVER'],50,84,110,{});if(k===0){S.eq.unshift(S.eq.splice(i,1)[0]);guardado()}if(k===1)yield*entrada(CR[S.eq[i].s])}}
function*medallas(){var a=PANT;for(;;){conPant(function(){rc(0,0,0,160,144);rc(3,0,0,160,14);txt(X,'MEDALLAS · TRAYECTORIA',5,3,G4[0])});var i=yield*menu(D0.exp.map(function(e,k){return{n:(S.me>k?'✓ ':'· ')+e.o,d:e.p.replace(/[^\d–]*(\d{4})/g,'$1').replace(' – ','-').slice(0,9)}}),0,14,160,{al:17});if(i<0){PANT=a;return}yield*di(D0.exp[i].r.map(function(r){return r[0]+' '+r[1]}).join(' '));if(S.me>i&&D0.modos[i])yield*di('Enseña: '+D0.modos[i].t+' '+D0.modos[i].d)}}
function*ficha(){var a=PANT;conPant(function(){rc(1,0,0,160,144);marco(4,4,152,136);txt(X,D0.nom,12,14,G4[3],ancho(D0.nom,2)<100?2:1);parte(D0.rol,100).forEach(function(l,i){txt(X,l,12,28+i*12,G4[2])});marco(112,10,40,44);X.drawImage(YO[0],0,0,16,16,116,14,32,32);var y=55;D0.hechos.forEach(function(h,i){txt(X,h[0].toUpperCase(),12,y,G4[2]);y+=10;parte(h[1],134).forEach(function(l){txt(X,l,12,y,G4[3]);y+=10})});D0.exp.forEach(function(e,i){X.strokeStyle=G4[3];medal(14+i*16,125,S.me>i)});txt(X,Object.keys(S.ca).length+'/'+ORD.length,148,126,G4[3],1,2)});yield;while(!N.a&&!N.b)yield;so('b');PANT=a;yield;yield*di(D0.lead)}
function medal(x,y,on){rc(3,x+2,y,8,12);rc(3,x,y+2,12,8);rc(on?1:0,x+3,y+1,6,10);rc(on?1:0,x+1,y+3,10,6);if(on){rc(0,x+3,y+2,3,3);rc(3,x+5,y+5,2,3)}}
/* ---- Entrar a un edificio ---- */
function*funde(f){for(var i=0;i<4;i++){INV=i+1;yield;yield;yield}if(f)f();for(i=3;i>=0;i--){INV=i;yield;yield;yield}}
function*entra(z){so('puerta');var e=D0.exp[z];
if(z===-1){yield*di('Laboratorio. '+D0.nom.split(' ')[0]+' dejó aquí tinto recién hecho. Tu equipo quedó como nuevo.');cura();return}
if(z>=D0.exp.length){if(S.me<D0.exp.length){yield*di('Primero, los compromisos. Te faltan '+(D0.exp.length-S.me)+' medallas.');return}yield*final();return}
if(S.me>z){yield*di(e.o+'. Hay tinto en la recepción. Tu equipo descansó y tienes 10 REPOS.');cura();S.re=10;guardado();return}
if(S.me<z){yield*di('Hoy no atienden.');return}
yield*di(e.o+', '+e.p+'.');yield*di(e.r[e.r.length-1][0]+' '+e.r[e.r.length-1][1]);cura();S.rx=S.x;S.ry=S.y;var p=PROB[z%PROB.length],c={n:p.n,s:p.n,t:p.t,pr:1,me:2,st:3,mv:p.m.map(function(m,i){return{n:m,p:38+i*9,t:i===2?(p.t+1)%4:p.t}})};yield*di('El problema de hoy: '+p.n+'. '+p.q);var g=yield*combate(ser(c,7+Math.round(z*2.2),1.02+z*.1),{jefe:1});if(!g){pierde();yield*di('Tomaste aire y un tinto. El problema sigue ahí, pero ya lo conoces.');return}
S.me=z+1;S.re=10;cura();S.lv+=1;guardado();yield*medalla(z);var m=D0.modos[z];if(m){yield*di('Aprendiste: '+m.t.toUpperCase());yield*di(m.d)}yield*di([
'Desde ahora, el ÍNDICE te dice dónde vive cada criatura.','Desde ahora, en combate ves el efecto de cada golpe antes de elegirlo.','Con esto puedes retirar el bloque heredado que cierra el camino, por partes.','Tu avance queda guardado en este navegador, paso a paso.','El camino a PRODUCCIÓN está abierto.'][Math.min(4,z===D0.exp.length-1?4:z)])}
function*medalla(z){var a=PANT,t=0,e=D0.exp[z];so('gana');musica(null);conPant(function(){t++;rc(3,0,0,160,144);X.save();X.translate(80,58);for(var i=0;i<12;i++){X.rotate(6.283/12);X.fillStyle=G4[i%2?2:1];X.beginPath();X.moveTo(0,0);X.lineTo(-9,-110);X.lineTo(9,-110);X.fill()}X.restore();var s=Math.min(3,t/6),w=12*s;X.save();X.translate(80-w/2,58-w/2);X.scale(s,s);medal(0,0,1);X.restore();rc(0,0,92,160,52);txt(X,'MEDALLA '+e.o.toUpperCase(),80,102,G4[3],ancho('MEDALLA '+e.o,2)<150?2:1,1);txt(X,e.p,80,124,G4[2],1,1)});yield*pausa(220);PANT=a;musica(M1)}
function cura(){S.eq.forEach(function(e){e.h=1});so('sube')}
function pierde(){cura();S.x=S.rx;S.y=S.ry}
function*rompe(){yield*di(D0.modos[2].t+' Primero una parte...',30);for(var k=0;k<3;k++){so('pega');SAC=8;yield*pausa0(16);if(k===1)yield*di('...luego otra, con el camino funcionando...',30)}so('super');SAC=14;S.roca=1;guardado();yield*pausa0(14);yield*di('...y el bloque ya no está.')}var SAC=0;
/* ---- Combate ---- */
var B=null;
function*transi(){so('enc');var t=0,a=PANT;for(var k=0;k<4;k++){INV=k%2?0:2;yield*pausa0(5)}INV=0;var o=[],x=0,y=0,dx=1,dy=0,v={};for(var i=0;i<90;i++){o.push([x,y]);v[x+','+y]=1;var nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>9||ny>8||v[nx+','+ny]){var q=dx;dx=-dy;dy=q;nx=x+dx;ny=y+dy}x=nx;y=ny}TRA=[];for(i=0;i<90;i++){TRA.push(o[i]);if(i%4===3)yield}yield*pausa0(6);TRA=null}
function*pausa0(n){while(n-->0)yield}
var TRA=null,MOVX=0;
function*salvaje(c,lv){yield*transi();S.vi[c.s]=1;yield*combate(ser(c,Math.min(S.lv+1,lv+1)),{});}
function barraHP(x,y,w,f){rc(3,x,y,w,5);rc(0,x+1,y+1,w-2,3);var k=Math.ceil((w-2)*Math.max(0,f));rc(f<.25?3:f<.5?2:2,x+1,y+1,k,3);if(f>.5)rc(1,x+1,y+1,k,1)}
function pinB(){rc(0,0,0,160,144);var e=B.e,y=B.y,t=TT;
/* piso */[[104,56,52],[34,102,56]].forEach(function(p){X.fillStyle=G4[1];X.beginPath();X.ellipse(p[0]+12,p[1],p[2]*.75,5,0,0,7);X.fill()});
if(B.ev!==0){var ex=92+(B.ex||0),ey=8+(B.eY||0),sc=B.es==null?1:B.es;if(!(B.eb&&t>>1&1)){X.save();X.beginPath();X.rect(0,0,160,60);X.clip();X.translate(ex+24,ey+48);X.scale(sc,sc);X.drawImage(sprite(e.c),-24,-48+(B.eh||0)+(t>>4&1&&!B.q?1:0));X.restore()}}
if(y&&B.yv!==0){if(!(B.yb&&t>>1&1)){X.save();X.beginPath();X.rect(0,0,160,104);X.clip();X.imageSmoothingEnabled=false;X.translate(38+(B.yx||0),104+(B.yY||0));var q=B.ys==null?1:B.ys;X.scale(-1.5*q,1.5*q);X.drawImage(sprite(y.c,1),-24,-42+(t+8>>4&1&&!B.q?1:0));X.restore()}}
else if(B.tr!=null){X.save();X.translate(B.tr,56);X.imageSmoothingEnabled=false;X.drawImage(YO[2],0,0,16,16,8,0,48,48);X.restore()}
if(B.in){txt(X,e.n,4,5,G4[3],1);txt(X,'N'+e.lv,ancho(e.n)+9,5,G4[2]);barraHP(4,18,66,e.v/e.mx);rc(3,2,15,1,12);rc(3,2,26,72,1);txt(X,TIPOS[e.t],4,29,G4[2]);if(!e.c.pr&&S.ca[e.c.s])txt(X,'✓',74,5,G4[3])}
if(y&&B.yi){txt(X,y.n,86,66,G4[3]);txt(X,'N'+y.lv,155,66,G4[2],1,2);barraHP(86,79,66,y.v/y.mx);txt(X,Math.ceil(y.v)+'/'+y.mx,152,87,G4[3],1,2);rc(3,155,76,1,24);rc(3,82,99,74,1);barraHP(86,99-1,68,0);rc(2,86,99,Math.round(68*(S.xp||0)),2)}
(B.pa||[]).forEach(function(p){p.f?p.f(p):rc(p.t,p.x|0,p.y|0,p.s,p.s)});
if(B.bo){var b=B.bo;X.save();X.translate(b.x,b.y);X.rotate(b.r||0);rc(3,-5,-6,10,12);rc(3,-6,-5,12,10);rc(b.ab?0:2,-5,-5,10,4);rc(0,-5,1,10,4);rc(3,-6,-1,12,2);rc(0,-1,-2,3,3);X.restore()}
marco(0,104,160,40)}
function part(x,y,n,k){B.pa=B.pa||[];for(var i=0;i<n;i++){var a=Math.random()*6.28,v=1+Math.random()*2.6;B.pa.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,t:Math.random()*3+1|0,s:1+Math.random()*3|0,n:14+Math.random()*14})}}
function pasoB(){if(B&&B.pa)B.pa=B.pa.filter(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.16;return--p.n>0});if(B){[B.e,B.y].forEach(function(u){if(u){var d=u.hp-u.v;if(Math.abs(d)>.05)u.v+=Math.sign(d)*Math.min(Math.abs(d),Math.max(.25,u.mx/70))}})}}
/* Golpes: la forma del ataque depende del tipo */
function*golpe(de,a,m,mio){var ef=efecto(m.t,a.t),cr=Math.random()<.08,d=Math.max(1,Math.round((((.42*de.lv+2)*m.p*(de.at/a.df))/50+2)*ef*(cr?1.5:1)*(.88+Math.random()*.16)*(m.t===de.t?1.1:1)));yield*di(de.n+' usó '+m.n.toUpperCase()+'.',mio?16:22);
var x0=mio?38:116,y0=mio?84:34,x1=mio?116:38,y1=mio?34:82,k=mio?'yx':'ex',s=mio?1:-1,i;for(i=0;i<5;i++){B[k]=s*i*3;yield}for(i=5;i>=0;i--){B[k]=s*i*3;yield}B[k]=0;
if(m.t===1){for(i=0;i<18;i++){var t=i/18,q=[];B.pa=[{n:9,f:function(){X.strokeStyle=G4[TT&2?3:2];X.lineWidth=2;X.beginPath();for(var j=0;j<=14*t+1;j++){var u=j/14;X.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u+Math.sin(j*1.8+TT)*5)}X.stroke();X.lineWidth=1}}];if(i%4===0)tono(500+i*60,.05,.05);yield}B.pa=[]}
else if(m.t===0){for(i=0;i<16;i++){(function(t){B.pa=[0,1,2].map(function(j){return{n:9,f:function(){var u=Math.min(1,Math.max(0,t*1.4-j*.18));rc(3,x0+(x1-x0)*u-4,y0+(y1-y0)*u-Math.sin(u*3.1)*22-3,9,7);rc(0,x0+(x1-x0)*u-3,y0+(y1-y0)*u-Math.sin(u*3.1)*22-2,7,5);rc(2,x0+(x1-x0)*u-1,y0+(y1-y0)*u-Math.sin(u*3.1)*22-1,3,3)}}})})(i/16);if(i%5===0)tono(330+i*30,.05,.05,'triangle');yield}B.pa=[]}
else if(m.t===2){for(i=0;i<14;i++){(function(i){B.pa=[{n:9,f:function(){X.save();X.translate(x1+Math.cos(i*.5)*16,y1+Math.sin(i*.5)*12);X.rotate(i*.8);rc(3,-9,-2,18,4);rc(3,-11,-5,6,10);rc(0,-10,-1,3,2);rc(1,-4,-1,12,1);X.restore()}}]})(i);if(i%4===0)ruido(.04,.12,4000,1500);yield}B.pa=[]}
else{for(i=0;i<16;i++){(function(i){B.pa=[{n:9,f:function(){X.strokeStyle=G4[3];X.lineWidth=4;X.beginPath();X.arc(x1,y1,17,-2.6,-2.6+i*.36);X.stroke();X.strokeStyle=G4[1];X.lineWidth=2;X.stroke();X.lineWidth=1}}]})(i);if(i%4===0)tono(700-i*20,.06,.05,'triangle');yield}B.pa=[]}
a.hp=Math.max(0,a.hp-d);so(ef>1?'super':ef<1?'poco':'pega');part(x1,y1,ef>1?26:12);FRENO=ef>1?5:2;var kb=mio?'eb':'yb',kx=mio?'ex':'yx';B[kb]=1;for(i=0;i<16;i++){B[kx]=CALMA?0:(i%4<2?3:-3);if(ef>1&&!CALMA&&i<6)DES=i%2?3:0;yield}DES=0;B[kb]=0;B[kx]=0;while(Math.abs(a.v-a.hp)>.1)yield;
if(cr)yield*di('¡Justo donde dolía!',26);if(ef>1)yield*di('¡Muy efectivo!',26);if(ef<1)yield*di('No le hace mucho.',24)}
function*combate(e,o){MUS=null;musica(o.fin?M3:M2);var i,k=S.eq.findIndex(function(x){return x.h>0}),ant=PANT;if(k<0){cura();k=0}e.v=e.mx;B={e:e,y:null,ex:-120,tr:180,q:1};conPant(pinB);for(i=0;i<30;i++){B.ex=-120+i*4;B.tr=180-i*6;yield}B.ex=0;B.tr=4;B.q=0;grito(e.c);yield*di(o.jefe?'¡'+e.n+' bloquea el proyecto!':'¡'+e.n+' salvaje apareció!',34);B.in=1;
var saca=function*(k){for(i=0;i<10&&B.tr!=null;i++){B.tr-=8;yield}B.tr=null;var y=equipo(S.eq[k]);y.v=y.hp;y.k=k;B.y=y;B.yv=1;B.ys=0;so('abre');part(38,90,14);for(i=0;i<=8;i++){B.ys=i/8;yield}B.yi=1;grito(y.c);yield*di('¡Adelante, '+y.n+'!',22)};
yield*saca(k);var gano=null;
var sync=function(){S.eq[B.y.k].h=B.y.hp/B.y.mx};
var suTurno=function*(){var mv=e.mv.slice().sort(function(a,b){return efecto(b.t,B.y.t)*b.p-efecto(a.t,B.y.t)*a.p}),m=Math.random()<.5?mv[0]:mv[Math.random()*mv.length|0];yield*golpe(e,B.y,m,false);sync();if(B.y.hp<=0){so('cae');for(i=0;i<14;i++){B.yY=i*5;yield}B.y=null;B.yY=0;B.yi=0;var v=S.eq.some(function(x){return x.h>0});if(!v){gano=false;return}var j=yield*verEquipo({obl:1,el:1});yield*saca(j)}};
while(gano===null){B.q=0;var a=yield*menu(['LUCHAR','REPO ×'+S.re,'EQUIPO','HUIR'],36,104,124,{c:2,al:15,b:false});
if(a===0){var ve=S.me>1,op=B.y.mv.map(function(m){var f=efecto(m.t,e.t);return{n:m.n,d:ve?(f>1?'► ALTO':f<1?'BAJO':'MEDIO'):TIPOS[m.t].slice(0,4)}}),m=yield*menu(op,0,144-(op.length*13+10),160,{al:13});if(m<0)continue;var mio=B.y.mv[m];if(B.y.ve>=e.ve||Math.random()<.4){yield*golpe(B.y,e,mio,true);if(e.hp>0)yield*suTurno()}else{yield*suTurno();if(gano===null&&B.y&&B.y.mv.indexOf(mio)>=0)yield*golpe(B.y,e,mio,true)}
if(o.fases&&e.hp>0&&e.hp/e.mx<(e.fa===2?.34:.67)&&(e.fa||1)<3){e.fa=(e.fa||1)+1;e.t=(e.t+1)%4;e.mv.forEach(function(m,i){m.t=(e.t+(i===2?1:0))%4});so('super');part(116,34,30);FRENO=8;yield*di('Migraste una parte. EL LEGADO ahora es de tipo '+TIPOS[e.t]+'.')}
if(e.hp<=0){so('cae');for(i=0;i<16;i++){B.eh=i*4;yield}B.ev=0;gano=true}}
if(a===1){if(o.jefe){yield*di('Un problema no se archiva: se resuelve.');continue}if(S.re<=0){yield*di('No quedan REPOS. En cualquier edificio te dan más.');continue}S.re--;yield*lanza(e);if(B.at){gano=true;break}yield*suTurno()}
if(a===2){var j=yield*verEquipo({el:1});if(j<0||j===B.y.k)continue;sync();B.y=null;B.yi=0;yield*saca(j);if(!S.eq[1]||S.me<2)yield*suTurno()}
if(a===3){if(o.jefe){yield*di('De esto no se huye.');continue}so('salto');yield*di('Te fuiste sin hacer ruido.',26);gano='no'}}
if(gano===true){musica(null);so('gana');if(!B.at){yield*di(o.jefe?'¡'+e.n+' quedó resuelto!':e.n+' se fue tranquilo. Vuelve a aparecer si lo buscas.',40)}S.xp=(S.xp||0);for(i=0;i<24;i++){S.xp+=(o.jefe?1.4:.62)/24;if(S.xp>=1){S.xp-=1;S.lv++;so('sube');if(B.y){var h=B.y.hp/B.y.mx;yield*di('¡El equipo subió al nivel '+S.lv+'!',36);var z=equipo({s:B.y.c.s,h:h});z.v=z.hp;z.k=B.y.k;B.y=z}}yield}S.eq.forEach(function(x){if(x.h>0)x.h=Math.min(1,x.h+.35)});if(B.at)yield*captura(B.at)}
if(gano===false){musica(null);yield*di('Tu equipo se quedó sin energía.')}
yield*funde(function(){PANT=pinM;B=null;if(gano===false&&!o.jefe)pierde()});if(gano===false&&!o.jefe)yield*di('Un tinto después, todo se ve mejor. Tu equipo está listo.');MUS=null;musica(M1);guardado();return gano===true}
function*lanza(e){so('repo');var i,t;for(i=0;i<=24;i++){t=i/24;B.bo={x:30+86*t,y:90-60*t-Math.sin(t*3.14)*34,r:i*.6};yield}so('abre');B.bo.ab=1;part(116,34,12);for(i=8;i>=0;i--){B.es=i/8;yield}B.bo.ab=0;for(i=0;i<12;i++){B.bo.y=30+i*2;yield}so('choca');var p=1.02-(e.hp/e.mx)*.72,ok=Math.random()<p,n=ok?3:1+(Math.random()*2|0);for(var k=0;k<n;k++){yield*pausa0(18);so('b');for(i=0;i<12;i++){B.bo.r=Math.sin(i*.55)*.6;yield}B.bo.r=0}if(ok){so('clic');FRENO=6;part(116,50,10);yield*pausa0(20);B.at=e.c}else{so('abre');B.bo=null;part(116,34,14);for(i=0;i<=8;i++){B.es=i/8;yield}B.es=1;yield*di(['Se salió. Bájale más la energía.','¡Casi! Le faltó un poco.'][e.hp/e.mx<.5?1:0],40)}}
function*captura(c){so('gana');yield*di('¡'+c.n+' ya está en tus REPOS!');S.ca[c.s]=1;S.eq.push({s:c.s,h:1});guardado();yield*entrada(c);if(Object.keys(S.ca).length===ORD.length)yield*di('¡Completaste el ÍNDICE! Nadie esperaba que alguien los leyera todos. Gracias.')}
/* ---- Final ---- */
function*final(){yield*di('PRODUCCIÓN. Aquí adentro algo lleva años encendido. Nadie recuerda la contraseña.');cura();var c={n:LEG.n,s:LEG.n,t:LEG.t,pr:1,me:3,st:3,mv:LEG.m.map(function(m,i){return{n:m,p:44+i*8,t:i===2?3:2}})};yield*transi();var g=yield*combate(ser(c,Math.max(18,S.lv+1),1.9),{jefe:1,fin:1,fases:1});if(!g){pierde();yield*di('Vuelta atrás limpia: nada se rompió. Tu equipo está listo para otro intento.');return}
S.fin=1;cura();guardado();musica(M1);var a=PANT,li=S.eq.slice(0,6),j=0,t=0;conPant(function(){t++;rc(3,0,0,160,144);for(var i=0;i<24;i++)rc(1+i%2,(i*37+t*(1+i%3)*.4)%160,(i*53)%100,1,1);var e=CR[li[j].s],k=Math.min(1,t/20);X.save();X.beginPath();X.rect(0,0,160,100);X.clip();rc(1,0,34,160,56);X.drawImage(sprite(e),160-(160-56)*k,38);X.restore();txt(X,'SALÓN DE PRODUCCIÓN',80,8,G4[0],1,1);txt(X,e.n,80,22,G4[0],1,1)});for(;j<li.length;){t=0;grito(CR[li[j].s]);yield*pausa(70);if(j+1>=li.length)break;j++}
yield*di('El sistema viejo descansa. Lo nuevo quedó funcionando, por partes y sin apagar nada.');yield*di('Eso hace '+D0.nom+'. '+D0.lead);yield*di(D0.contacto);PANT=a;yield*contacto();yield*di('Puedes seguir explorando: te faltan '+(ORD.length-Object.keys(S.ca).length)+' criaturas.')}
/* ---- Inicio ---- */
function*titulo(){var t=0,g=leer('g',null);musica(M1);var luc=ORD.slice().sort(function(a,b){return hash(a)-hash(b)});conPant(function(){t++;rc(0,0,0,160,144);rc(1,0,88,160,20);X.fillStyle=G4[2];X.beginPath();X.moveTo(0,108);for(var x=0;x<=160;x+=4)X.lineTo(x,84-Math.sin(x*.05)*9-Math.sin(x*.021+1)*12);X.lineTo(160,108);X.fill();for(var i=0;i<34;i++){var hx=(i*47)%160,hy=90+(i*13)%16;rc(i%3?0:1,hx,hy,2,2)}X.strokeStyle=G4[3];X.beginPath();X.moveTo(0,48.5);X.lineTo(160,70.5);X.stroke();for(i=0;i<3;i++){x=((t*.35+i*75)%225)-30;cab(x,46+x*.138)}rc(0,0,108,160,36);
var bo=Math.min(0,-40+t*2);txt(X,'REPOS',81,9+bo,G4[2],5,1);txt(X,'REPOS',79,7+bo,G4[3],5,1);txt(X,'REPOS',79,6+bo,G4[3],5,1);txt(X,'Edición Tinto',80,46+bo*2,G4[3],1,1);
var c=CR[luc[(t/110|0)%luc.length]],q=t%110,ox=q<14?(14-q)*7:q>96?-(q-96)*8:0;X.drawImage(sprite(c),88+ox,60);pers(YO,0,0,60,92);X.imageSmoothingEnabled=false;X.drawImage(YO[0],0,0,16,16,44,76,32,32);if(!MENU.length&&!CAJ){txt(X,'Homenaje, 1996',80,132,G4[2],1,1);if(t>>4&1)txt(X,'PRESIONA A',80,117,G4[3],1,1)}});yield;while(!N.a&&!N.st)yield;so('sube');yield;
for(;;){var op=(g?['CONTINUAR']:[]).concat(['JUEGO NUEVO','VER SIN JUGAR','PALETA']),i=yield*menu(op,30,144-(op.length*13+10),100,{b:false,al:13});var o=op[i];if(o==='VER SIN JUGAR'){location.hash='#todo';yield*pausa0(10);continue}if(o==='PALETA'){cambiaPal();continue}if(o==='CONTINUAR'){S=g;yield*funde(function(){PANT=pinM});return}break}
S=nueva();yield*funde(function(){PANT=function(){rc(0,0,0,160,144);X.imageSmoothingEnabled=false;X.drawImage(YO[0],0,0,16,16,48,26,64,64)}});yield*di('¡Hola! Este mundo está lleno de criaturas llamadas REPOS: cada una es un proyecto real de '+D0.nom+'.');yield*di('Se atrapan en la hierba y se leen por completo. En el camino están las empresas donde ha trabajado.');yield*di('Elige con quién empiezas.');
var tr=[0,1,2,3].map(function(t){return ORD.filter(function(s){return CR[s].t===t&&!CR[s].em})[0]}).filter(Boolean).slice(0,3),j=0;PANT=function(){rc(0,0,0,160,144);var m=MENU[MENU.length-1];if(m)j=m.i;tr.forEach(function(s,i){var x=i*52+4;if(i===j)rc(1,x-2,20,52,54);X.drawImage(sprite(CR[s]),x,24+(i===j&&TT>>3&1?-1:0))});var c=CR[tr[j]];txt(X,'Tipo '+TIPOS[c.t],80,6,G4[3],1,1);if(!CAJ)parte(c.h,150).slice(0,2).forEach(function(l,i){txt(X,l,5,79+i*11,G4[2])})};
for(;;){i=yield*menu(tr.map(function(s){return CR[s].n}),0,104,160,{b:false,al:11,i:j});var c=CR[tr[i]];grito(c);yield*di(c.n+', de tipo '+TIPOS[c.t]+'. ¿Empezamos?');var k=yield*menu(['SÍ','NO'],110,70,46,{});if(k===0)break}
S.ca[tr[i]]=1;S.vi[tr[i]]=1;S.eq=[{s:tr[i],h:1}];S.x=5;S.y=6;guardado();so('gana');yield*funde(function(){PANT=pinM});yield*di(TACT?'Cruz para caminar, A para hablar, B para correr. START abre el menú.':'Flechas para caminar, Z para hablar, X para correr. Esc abre el menú.')}
var TACT=matchMedia('(pointer:coarse)').matches;
function paso(){if(B)pasoB();if(CO){var r=CO.next();if(r.done)CO=null;return}if(S&&PANT===pinM){mundoPaso()}}
function pinta(){if(PANT)PANT();if(TRA)TRA.forEach(function(p){rc(3,p[0]*16,p[1]*16,16,16)});pintaUI();
var d=X.getImageData(0,0,160,144),a=d.data,P=PALS[pal][1];for(var i=0;i<a.length;i+=4){var t=3-((a[i]+42)/85|0);if(t>3)t=3;if(t<0)t=0;if(DES)t=3-t;if(INV)t=Math.min(3,t+INV);var c=P[t];a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2];a[i+3]=255}X.putImageData(d,0,0)}
cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*160,y=(e.clientY-r.top)/r.height*144,m=MENU[MENU.length-1];if(m){if(x>=m.x&&x<=m.x+m.w&&y>=m.y&&y<=m.y+m.h){var i=m.t+(Math.floor((y-m.y-4)/m.al))*m.c+(m.c>1?Math.min(m.c-1,Math.floor((x-m.x-5)/((m.w-10)/m.c))):0);if(i>=0&&i<m.op.length)m.toc=i}else if(m.b!==false)N.b=1}else N.a=1});
CO=titulo();
W.JUEGO={get S(){return S},get B(){return B},get CO(){return CO},get CAJ(){return CAJ},get MENU(){return MENU},get PANT(){return PANT===pinM?'mundo':PANT===pinB?'batalla':'otra'},CR:CR,ORD:ORD,sprite:sprite,zona:zona,PUE:PUE,D0:D0,mundoT:mundoT,solido:solido,AND:AND,prob:dibProb,N:N,get MW(){return MW}};
arranca(paso,pinta);
`;

export default {
  slug: 'pokemon-1996',
  title: 'Pokémon Rojo y Azul (1996)',
  lector: { m: 'over', s: ['#pan'], b: 'Volver al juego', css: '.cz.ov{background:#e0eeb0!important;color:#102c18;font:15px/1.6 Verdana,Geneva,sans-serif}.cz a{color:#1d5a2c}.cz img{image-rendering:auto}' },
  render(/** @type {Portfolio} */ p) {
    const corto = (/** @type {string} */ s) => s.replace(/\*\*/g, '').replace(/[.:]$/, '').trim();
    /* El tipo sale de las etiquetas del caso. */
    const tipo = (/** @type {string} */ t) => (/\b(ia|llm|agentes?|webgpu)\b/i.test(t) ? 1 : /\b(3d|cad|juegos|animación|emulación)\b/i.test(t) ? 3 : /producto|fintech|educación|saas|plataforma|salud|web|landing|accesos/i.test(t) ? 0 : 2);
    /* Dibujo de la insignia, según de qué trata el caso. */
    const icono = (/** @type {string} */ t) => (/** @type {[RegExp, string][]} */ ([[/fintech|contab|pago/i, 'moneda'], [/salud|pacientes/i, 'salud'], [/whatsapp|convers/i, 'voz'], [/inglés/i, 'letra'], [/poker/i, 'carta'], [/control de juego|juegos/i, 'juego'], [/3d|cad|piezas/i, 'cubo'], [/video/i, 'video'], [/terminal/i, 'terminal'], [/link|bio|qr/i, 'enlace'], [/datos/i, 'datos'], [/sitio|blog|web|landing/i, 'web'], [/pantalla|barra|panel/i, 'ventana']]).find(([r]) => r.test(t)) || [0, 'estrella'])[1];
    const golpes = (/** @type {string[]} */ ns, /** @type {number} */ t) => ns.slice(0, 4).map((n, i) => ({ n: (n.length > 26 ? n.slice(0, 26).replace(/\s+\S*$/, '') : n).replace(/(\s+(en|el|la|las|los|de|del|con|a|al|y|e|que|lo|un|una|por|para|sin|su|no|·))+$|[,;]$/i, ''), p: 40 + ((n.length * 7) % 4) * 6, t: i === 1 ? (t + 1) % 4 : i === 2 ? (t + 3) % 4 : t }));
    const cr = [
      ...p.projects.map(x => {
        const t = tipo(x.tags.join(' '));
        const m = x.points.map(q => corto((q.match(/\*\*(.+?)\*\*/) || [, q.split(/[.:,]/)[0]])[1]));
        return { s: x.slug, n: x.short, t, ic: icono(`${x.tags.join(' ')} ${x.title}`), st: x.stack.length, me: Math.min(4, x.metrics.length), h: x.headline || x.title, do: x.domain || 'Proyecto propio', pe: x.period, mv: golpes(m.length ? m : x.stack.map(s => `Golpe ${s}`), t), em: 0 };
      }),
      ...p.cases.map(c => {
        const t = tipo(c.meta);
        return { s: c.slug, n: c.name, t, ic: icono(`${c.meta} ${c.description}`), st: c.stack.length + 2, me: c.media.images.length, h: c.description, do: c.meta, pe: '', mv: golpes(c.stack.map(s => `Golpe ${s}`), t), em: 1 };
      }),
    ];
    const usados = new Set();
    const exp = [...p.experience].reverse().map(j => {
      const k = j.org.toLowerCase().split(/\s*\/\s*/);
      const cs = p.cases.filter(c => k.some(q => `${c.name} ${c.meta}`.toLowerCase().includes(q))).map(c => c.slug);
      cs.forEach(s => usados.add(s));
      return { o: j.org, c: j.org.split(/\s*\/\s*/)[0].toUpperCase(), p: j.period, r: j.roles.map(r => [r.title, r.desc]), cs };
    });
    cr.forEach(c => { if (c.em && !usados.has(c.s)) c.em = 0; });
    const dich = [
      `¡Hola! Yo uso ${p.stackGroups[0].items.join(', ')}. Son cómodos y fáciles de llevar.`,
      ...p.leadership.map(l => `${l.title} ${l.desc}`),
      ...p.hobbies.map(h => `¿Fuera del trabajo? ${h.title}. ${h.desc}`),
      ...p.stackGroups.slice(1).map(g => `${g.label}: ${g.items.join(', ')}.`),
    ];
    const datos = {
      nom: p.profile.name, rol: p.profile.roleShort, lead: p.profile.lead, lugar: p.profile.locationShort, contacto: p.copy.contactBody,
      hechos: p.facts.map(f => [f.k, f.v]), cr, exp, dich, modos: p.waysOfWorking.map(m => ({ t: m.title, d: m.desc })), li: p.links.linkedin, gh: p.links.github,
    };
    return `${STYLE}<main>
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: el portafolio como un juego de rol portátil de 1996</h1>
<div id="caja"><div id="pan"><canvas id="c" width="160" height="144" role="group" aria-label="REPOS, juego de rol: cada proyecto es una criatura y cada empresa una medalla. Todo el contenido también está en «Ver sin jugar».">${canvasList(p)}</canvas></div></div>
<div class="tac" aria-label="Controles"><div class="cru"><button type="button" class="u" data-k="u" aria-label="Arriba">▲</button><button type="button" class="l" data-k="l" aria-label="Izquierda">◀</button><i></i><button type="button" class="r" data-k="r" aria-label="Derecha">▶</button><button type="button" class="d" data-k="d" aria-label="Abajo">▼</button></div><div class="ab"><button type="button" class="b" data-k="b">B</button><button type="button" class="a" data-k="a">A</button></div><div class="ss"><button type="button" data-k="pa">PALETA</button><button type="button" data-k="st">START</button></div></div>
<div class="pie"><a href="#todo">Ver sin jugar</a><button type="button" id="son"></button><a href="/versions/">Todas las versiones</a><small>Homenaje a Pokémon Rojo y Azul (1996), sin relación con la marca</small></div>
</main><script>(function(){var D0=${JSON.stringify(datos).replace(/</g, '\\u003c')},LETRA=${JSON.stringify(LETRA).replace(/</g, '\\u003c')};${SCRIPT}})();</script>`;
  },
};
