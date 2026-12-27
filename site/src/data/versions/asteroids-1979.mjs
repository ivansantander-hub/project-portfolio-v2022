// @ts-check
/**
 * Homenaje a «Asteroids» (1979): pantalla de vectores, inercia, bordes que dan la vuelta y
 * un latido que se acelera. Las rocas son monolitos, uno por caso; se parten en módulos y
 * los módulos en piezas, que son su stack. La pieza que se golpea no desaparece: queda
 * quieta como nodo y se conecta con sus hermanas, así que cada roca termina convertida en
 * el diagrama de su arquitectura. Los nodos hacen rebotar las demás rocas (lo resuelto
 * protege). El hiperespacio es la vuelta atrás. Al final, el cielo es el portafolio.
 * Letra de trazos propia.
 */
import { esc, projectUrl } from './_shared.mjs';

const STYLE = `<style>
@font-face{font-family:PuntoP;src:url(data:font/woff2;base64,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)}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
body{--fsr:12px;--fsb:12px;background:#000;color:#dfeeff;font:16px/22px PuntoP,Verdana,sans-serif;overflow:hidden;-webkit-text-size-adjust:none}
#t{position:relative;height:100vh;height:100dvh;overflow:hidden;background:#000 radial-gradient(#060b14,#000 75%)}
#w{display:block;width:100%;height:100%;touch-action:none}
a{color:#fff;text-underline-offset:3px;text-decoration-color:#6f8fb5}a:hover{color:#9fd0ff}.q{color:#8fa6c2}
.b{font:16px/20px PuntoP,Verdana,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#fff;background:#000c;border:1px solid #9fc4ee;min-height:46px;padding:0 16px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}.b:hover,.b.on{background:#dfeeff;color:#000}.b.g{background:#dfeeff;color:#000}.b.g:hover{background:#fff}.b:focus-visible,a:focus-visible{outline:3px solid #ffd35a;outline-offset:2px}
#pa{position:absolute;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;background:#000d;border:1px solid #9fc4ee;box-shadow:0 0 24px #4f8fd640;padding:24px 28px;scrollbar-width:thin;scrollbar-color:#6f8fb5 #0000}
#pa h2{font:32px/36px PuntoP,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#fff;margin-bottom:6px}#pa p{margin:9px 0}#pa ul{list-style:none;margin:10px 0;columns:2;column-gap:20px}#pa li{break-inside:avoid;margin:0 0 5px}
.bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
#mt{position:absolute;right:62px;bottom:12px;z-index:40;min-height:38px;opacity:.7}
#to,#pi{display:none}
@media (max-width:760px){body{--fsr:8px;--fsb:calc(100dvh - 46px)}#w{height:calc(100% - 100px)}
#to{display:grid;position:absolute;left:8px;right:8px;bottom:12px;grid-template-columns:1fr 1fr 1fr 1.1fr 1.3fr;gap:7px}#to .b{min-height:72px;padding:0;font-size:24px}#to .b:nth-child(n+4){font-size:16px;letter-spacing:0}
#mt{right:54px;top:8px;bottom:auto;padding:0 8px}
#pa{top:54px;transform:translate(-50%,0);max-height:calc(100% - 64px);padding:16px;line-height:19px}#pa h2{font-size:24px;line-height:28px}#pa ul{columns:1}#fi{bottom:112px!important}}
</style>`;

const SCRIPT = String.raw`
/* Base común: sonido, entrada (teclas, dedo, control), pausa. */
var D=document,$=function(s){return D.querySelector(s)},RM=matchMedia('(prefers-reduced-motion:reduce)').matches,AC,OUT,NB,mute=0,down={};
function R(n){return Math.random()*n}function cl(v,a,b){return v<a?a:v>b?b:v}
function ac(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();OUT=AC.createGain();OUT.gain.value=mute?0:.5;OUT.connect(AC.destination)}else if(AC.state==='suspended'&&!D.hidden)AC.resume()}catch(e){}}
function env(n,v,t,d){var g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);n.connect(g);g.connect(OUT)}
/* f: hercios, d: segundos, o: {t:onda, a:a qué frecuencia llega, v:volumen, e:espera} */
function beep(f,d,o){if(!AC)return;o=o||{};var n=AC.createOscillator(),t=AC.currentTime+(o.e||0);n.type=o.t||'square';n.frequency.setValueAtTime(f,t);if(o.a)n.frequency.exponentialRampToValueAtTime(o.a,t+d);env(n,o.v||.12,t,d);n.start(t);n.stop(t+d+.02)}
function ruido(d,o){if(!AC)return;o=o||{};if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var c=NB.getChannelData(0);for(var i=0;i<c.length;i++)c[i]=Math.random()*2-1}var n=AC.createBufferSource(),f=AC.createBiquadFilter(),t=AC.currentTime+(o.e||0);n.buffer=NB;n.loop=true;f.type=o.t||'lowpass';f.frequency.setValueAtTime(o.f||1200,t);if(o.a)f.frequency.exponentialRampToValueAtTime(o.a,t+d);n.connect(f);env(f,o.v||.2,t,d);n.start(t,R(.5));n.stop(t+d+.02)}
function vib(m){try{if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(m)}catch(e){}}
/* KM: tecla → acción. press(a) y release(a) los pone cada juego. */
function entrada(KM,GM,press,release){
function dn(a){ac();if(down[a])return;down[a]=1;press(a)}function up(a){if(!down[a])return;down[a]=0;release&&release(a)}
D.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;var a=KM[e.code]||KM[e.key],b=e.target.closest&&e.target.closest('a,button');if(!a)return;if(b){if(e.key==='Enter'||e.key===' '&&b.tagName==='BUTTON')return;b.blur()}e.preventDefault();if(!e.repeat)dn(a)});
D.addEventListener('keyup',function(e){var a=KM[e.code]||KM[e.key];if(a)up(a)});
[].forEach.call(D.querySelectorAll('[data-a]'),function(b){var a=b.dataset.a,x=function(){b.classList.remove('on');up(a)};b.addEventListener('pointerdown',function(e){e.preventDefault();b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(z){}dn(a);beep(1,.01,{v:.001})});['pointerup','pointercancel','lostpointercapture'].forEach(function(t){b.addEventListener(t,x)});b.addEventListener('contextmenu',function(e){e.preventDefault()});b.addEventListener('click',function(e){if(!e.detail){dn(a);setTimeout(x,60)}})});
window.addEventListener('blur',function(){for(var a in down)up(a)});
var g0={};entrada.pad=function(){var p=(navigator.getGamepads?[].slice.call(navigator.getGamepads()):[]).filter(Boolean)[0];if(!p)return;var n={};p.buttons.forEach(function(b,i){if(b.pressed&&GM[i])n[GM[i]]=1});var x=p.axes[0]||0,y=p.axes[1]||0;if(x<-.45&&GM.l)n[GM.l]=1;if(x>.45&&GM.r)n[GM.r]=1;if(y<-.45&&GM.u)n[GM.u]=1;if(y>.45&&GM.d)n[GM.d]=1;for(var a in n)if(!g0[a])dn(a);for(a in g0)if(!n[a])up(a);g0=n}}
/* El tiempo se detiene si la pestaña no se ve o si hay un caso abierto. */
function bucle(f){var l=0;requestAnimationFrame(function z(t){requestAnimationFrame(z);var d=Math.min(.05,(t-l)/1000);l=t;if(D.hidden)return;if(D.querySelector('.cz')){for(var k in down)down[k]=0;return}entrada.pad&&entrada.pad();f(d)})}
D.addEventListener('visibilitychange',function(){if(AC)D.hidden?AC.suspend():AC.resume()});
function silencio(b){b.addEventListener('click',function(){ac();mute=!mute;if(OUT)OUT.gain.value=mute?0:.5;b.setAttribute('aria-pressed',!!mute);b.lastChild.textContent=mute?b.dataset.no:b.dataset.si})}
/* Música: voces 'nota duración' en semicorcheas; suena solo mientras viva() sea cierto. */
function musica(bpm,voces,viva){var N={c:0,d:2,e:4,f:5,g:7,a:9,b:11},st=60/bpm/4,q=voces.map(function(v){return{s:v[0].trim().split(/\s+/),o:v[1],i:0,t:0}});setInterval(function(){if(!AC||D.hidden||AC.state!=='running')return;var n=AC.currentTime,on=viva()&&!D.querySelector('.cz');q.forEach(function(v){if(!on){v.t=0;return}if(!v.t||v.t<n-.3)v.t=n+.05;while(v.t<n+.2){var m=/^([a-gx-])(#?)(\d?)\.?(\d*)$/.exec(v.s[v.i%v.s.length]),d=(+m[4]||1)*st*(on.k||1);if(m[1]==='x')ruido(.05,{e:v.t-n,v:v.o.v,f:6000,t:'highpass'});else if(m[1]!=='-')beep(440*Math.pow(2,(N[m[1]]+(m[2]?1:0)-9)/12+(+m[3])-4),d*(v.o.l||.9),{e:v.t-n,v:v.o.v,t:v.o.t});v.t+=d;v.i++}})},60)}
var c=$('#w'),X=c.getContext('2d'),W=1000,H=640,E=1,st='menu',ol=0,na,ro=[],ba=[],be=[],no=[],pa=[],pts=0,rec=0,vid=3,tm=0,tt=0,sh=0,fre=0,lat=0,lt=0,ov=null,ovT=12,demo=1,hechos=[],his=[],enf=0,msg=null,est=[],mues=0,emp=0,rast=null;
try{rec=+localStorage.getItem('constelaciones-record')||0}catch(e){}
for(var z=0;z<90;z++)est.push([Math.random(),Math.random(),R(6)]);
/* Letra de trazos en una rejilla de 4 x 6: pares de coordenadas, y un espacio levanta el haz. */
var L={A:'0602204246 0444',B:'00304142331303 13334445360600',C:'4130100105163645',D:'00304145360600',E:'40000646 0333',F:'400006 0333',G:'413010010516364543 4323',H:'0006 4046 0343',I:'1030 2026 1636',J:'404536160504',K:'0006 4003 0346',L:'000646',M:'0600234046',N:'06004640',O:'103041453616050110',P:'06003041423303',Q:'103041453616050110 2446',R:'06003041423303 2346',S:'413010010213334445361605',T:'0040 2026',U:'000516364540',V:'002640',W:'0006234640',X:'0046 4006',Y:'002340 2326',Z:'00400646','Ñ':'06024642 1030',
0:'0040460600',1:'112026',2:'0040430306460',3:'00404606 0343',4:'000343 4046',5:'400003434606',6:'400006464303',7:'004046',8:'0040460600 0343',9:'4600 4000034346'.slice(5),'-':'1333','.':'2526','/':'0640','+':'2125 0343',':':'2122 2526','?':'01103041422324 2626','¿':'453616050423 2322','!':'2024 2526','¡':'2021 2226',',':'2516',"'":'2022','×':'0145 4105'};L[2]='004043030646';L[9]='434000034346';
var AC2={'Á':'A','É':'E','Í':'I','Ó':'O','Ú':'U'};
function trazo(s,x,y,k,al){s=String(s).toUpperCase();var an=s.length*6*k-2*k;if(al==='c')x-=an/2;if(al==='r')x-=an;X.beginPath();for(var i=0;i<s.length;i++){var q=s[i],t=0;if(AC2[q]){q=AC2[q];t=1;X.moveTo(x+(i*6+2)*k,y-1*k);X.lineTo(x+(i*6+3.4)*k,y-2.3*k)}var g=L[q];if(!g)continue;g.split(' ').forEach(function(p){for(var j=0;j+1<p.length;j+=2)X[j?'lineTo':'moveTo'](x+(i*6+ +p[j])*k,y+ +p[j+1]*k)})}X.stroke()}
function haz(co,w,a){X.strokeStyle=co||'#dfeeff';X.lineWidth=w||1.5;X.globalAlpha=a==null?1:a}
/* ---------- oleadas ---------- */
function forma(r){var n=11+(R(3)|0),o=[];for(var i=0;i<n;i++){var a=i/n*6.283,q=r*(.74+R(.36));if(R(1)<.2)q*=.72;o.push([Math.cos(a)*q,Math.sin(a)*q])}return o}
function roca(x,y,t,k,p){var r=t===2?46:t===1?27:15,v=(t===2?30:t===1?56:80)*(1+ol*.12),a=R(6.283);return{x:x,y:y,t:t,k:k,p:p,r:r,f:forma(r),a:0,w:R(1.4)-.7,vx:Math.cos(a)*v,vy:Math.sin(a)*v,fl:0}}
function oleada(n,dm){ol=n;demo=!!dm;ro=[];ba=[];be=[];no=[];ov=null;ovT=14;var m=innerWidth<761;OL[n].forEach(function(k,i){var a=i/OL[n].length*6.283+.5;var d=dm?0:1;ro.push(roca((W/2+Math.cos(a)*W*(.33+.12*d)+W)%W,(H/2+Math.sin(a)*H*(.33+.12*d)+H)%H,2,k,k.s))});nace();emp=ro.length*7;if(!dm){cierra();st='entra';tm=0;$('#sr').textContent='Oleada '+(n+1)+' de '+OL.length}else st='juega'}
function nace(){na={x:W/2,y:H/2,vx:0,vy:0,a:-1.57,mu:0,inv:2.2,gas:0};his=[];rast=null}
function polvo(x,y,n,v,co){for(var i=0;i<n;i++){var a=R(6.283),q=R(v);pa.push({x:x,y:y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,t:.3+R(.6),c:co})}}
function astillas(f,x,y,vx,vy){f.forEach(function(p,i){var q=f[(i+1)%f.length];pa.push({x:x,y:y,p:p,q:q,vx:vx+p[0]*1.6+R(20)-10,vy:vy+p[1]*1.6+R(20)-10,w:R(4)-2,a:0,t:.5+R(.5)})})}
function parte(r){fre=r.t===2?.05:.03;sh=r.t===2?7:4;astillas(r.f,r.x,r.y,r.vx*.4,r.vy*.4);polvo(r.x,r.y,10,120);pts+=[100,50,20][r.t];ruido([.25,.4,.7][r.t],{f:[1600,900,500][r.t],a:60,v:[.25,.35,.5][r.t]});vib(15);
if(r.t===0)return nodo(r);var h=r.t===2?[r.p.slice(0,Math.ceil(r.p.length/2)),r.p.slice(Math.ceil(r.p.length/2))].filter(function(q){return q.length}):r.p.map(function(q){return[q]});h.forEach(function(q){var z=roca(r.x,r.y,r.t-1,r.k,q);z.vx+=r.vx*.4;z.vy+=r.vy*.4;ro.push(z)})}
/* La pieza se queda quieta y se conecta con sus hermanas. */
function nodo(r){var m=54,n={x:cl(r.x,m,W-m),y:cl(r.y,m+20,H-m),k:r.k,s:r.p[0],t:0,b:0};/* que no quede encima de otra */for(var i=0;i<12;i++){var o=no.filter(function(q){return Math.hypot(q.x-n.x,q.y-n.y)<46})[0];if(!o)break;var a=Math.atan2(n.y-o.y,n.x-o.x)+R(.4);n.x=cl(o.x+Math.cos(a)*50,m,W-m);n.y=cl(o.y+Math.sin(a)*50,m+20,H-m)}no.push(n);beep(520+no.length%5*90,.12,{t:'triangle',v:.16});
var g=no.filter(function(q){return q.k===r.k});if(g.length>=r.k.s.length){g.forEach(function(q){q.ok=1});r.k.ok=1;ordena(g);hechos.push({k:r.k,n:g});pts+=500;[440,554,659,880].forEach(function(f,i){beep(f,.16,{e:.08+i*.08,t:'triangle',v:.16})});if(!demo){msg={a:r.k.n,b:r.k.t,t:5};$('#sr').textContent=r.k.n+', separado y conectado. '+r.k.t}}}
/* Completo, el diagrama se acomoda: los nodos quedan a la misma distancia. */
function ordena(g){var x=0,y=0,m=g.length;g.forEach(function(n){x+=n.x/m;y+=n.y/m});x=cl(x,110,W-110);y=cl(y,110,H-120);var o=g.slice().sort(function(a,b){return Math.atan2(a.y-y,a.x-x)-Math.atan2(b.y-y,b.x-x)}),a0=m===2?0:m===4?-2.356:-1.57;o.forEach(function(n,i){var a=a0+i/m*6.283;n.tx=x+Math.cos(a)*54;n.ty=y+Math.sin(a)*46})}
function choque(){if(na.inv>0||na.mu>0||demo)return;na.mu=1.7;vid--;mues++;sh=12;fre=.08;vib(80);astillas([[14,0],[-10,-8],[-6,0],[-10,8]],na.x,na.y,na.vx*.5,na.vy*.5);polvo(na.x,na.y,24,160);ruido(.9,{f:1200,a:50,v:.55});beep(180,.7,{a:35,t:'sawtooth',v:.15})}
function dispara(){if(na.mu>0||ba.length>5)return;ba.push({x:na.x+Math.cos(na.a)*14,y:na.y+Math.sin(na.a)*14,vx:Math.cos(na.a)*520+na.vx*.5,vy:Math.sin(na.a)*520+na.vy*.5,t:.95});na.vx-=Math.cos(na.a)*3;na.vy-=Math.sin(na.a)*3;if(!demo){beep(880,.11,{a:160,v:.09});ruido(.04,{f:4000,v:.06})}}
/* Vuelta atrás: no es un salto al azar, es volver a donde estabas hace dos segundos y medio. */
function atras(){if(na.mu>0||enf>0||his.length<20){beep(120,.07);return}var h=his[0];rast=his.slice();rast.t=.6;na.x=h[0];na.y=h[1];na.a=h[2];na.vx=h[3]*.3;na.vy=h[4]*.3;na.inv=.9;enf=6;his=[];beep(900,.4,{a:140,v:.12});beep(140,.35,{a:900,e:.1,v:.08})}
function vuelta(o){o.x=(o.x+W)%W;o.y=(o.y+H)%H}
function toca(a,b,r){var x=Math.abs(a.x-b.x),y=Math.abs(a.y-b.y);x=Math.min(x,W-x);y=Math.min(y,H-y);return x*x+y*y<r*r}
function plan(){/* apunta a lo más cercano, con adelanto */var b=null;ro.concat(ov?[ov]:[]).forEach(function(r){var dx=r.x-na.x,dy=r.y-na.y;if(dx>W/2)dx-=W;if(dx<-W/2)dx+=W;if(dy>H/2)dy-=H;if(dy<-H/2)dy+=H;var d=Math.hypot(dx,dy),t=d/520,v=Math.atan2(dy+(r.vy-na.vy*.5)*t,dx+(r.vx-na.vx*.5)*t),q=((v-na.a+9.42)%6.283)-3.14,w=d+Math.abs(q)*70;if(!b||w<b.w)b={w:w,q:q,d:d,r:r}});if(!b)return{};return{l:b.q<-.05,r:b.q>.05,f:Math.abs(b.q)<Math.max(.05,Math.atan(b.r.r/b.d)*.7)&&b.d<460,u:b.d>330&&Math.abs(b.q)<.3&&Math.hypot(na.vx,na.vy)<50}}
var dis=0;
function juega(d){var k=demo||JUEGO.auto?plan():down;if(enf>0)enf-=d;if(dis>0)dis-=d;if(rast){rast.t-=d;if(rast.t<=0)rast=null}
if(na.mu>0){na.mu-=d;if(na.mu<=0){if(vid<=0){perdio();return}var libre=!ro.some(function(r){return toca(r,{x:W/2,y:H/2},r.r+70)});if(libre)nace();else na.mu=.05}}else{na.a+=((k.r?1:0)-(k.l?1:0))*4.3*d;na.gas=k.u?1:0;if(k.u){na.vx+=Math.cos(na.a)*250*d;na.vy+=Math.sin(na.a)*250*d;if(R(1)<.7)pa.push({x:na.x-Math.cos(na.a)*11,y:na.y-Math.sin(na.a)*11,vx:-Math.cos(na.a)*140+R(50)-25,vy:-Math.sin(na.a)*140+R(50)-25,t:.25});if(!demo&&(tt*18|0)!==((tt-d)*18|0))ruido(.07,{f:260,v:.13})}var s=Math.hypot(na.vx,na.vy);if(s>330){na.vx*=330/s;na.vy*=330/s}na.vx*=Math.pow(.62,d);na.vy*=Math.pow(.62,d);na.x+=na.vx*d;na.y+=na.vy*d;vuelta(na);if(na.inv>0)na.inv-=d;his.push([na.x,na.y,na.a,na.vx,na.vy]);if(his.length>150)his.shift();if(k.f&&dis<=0){dispara();dis=demo||JUEGO.auto?.24:.17}}
ba=ba.filter(function(b){b.x+=b.vx*d;b.y+=b.vy*d;vuelta(b);b.t-=d;if(b.t<=0)return false;for(var i=0;i<ro.length;i++)if(toca(b,ro[i],ro[i].r+3)){var r=ro.splice(i,1)[0];parte(r);return false}if(ov&&toca(b,ov,20)){polvo(ov.x,ov.y,26,170,'#ff9a8a');astillas([[-20,0],[-8,-8],[8,-8],[20,0],[8,8],[-8,8]],ov.x,ov.y,0,0);pts+=300;msg={a:'Urgente',b:['Era para ayer. Era mentira.','Podía esperar al lunes.','Nadie sabía quién lo pidió.'][R(3)|0],t:3};ov=null;ovT=18+R(8);ruido(.5,{f:1500,a:80,v:.4});sh=6;return false}return true});
be=be.filter(function(b){b.x+=b.vx*d;b.y+=b.vy*d;b.t-=d;if(b.t<=0)return false;vuelta(b);if(na.mu<=0&&toca(b,na,10)){choque();return false}return true});
ro.forEach(function(r){r.x+=r.vx*d;r.y+=r.vy*d;r.a+=r.w*d;vuelta(r);no.forEach(function(n){if(!n.ok)return;var dx=r.x-n.x,dy=r.y-n.y,l=Math.hypot(dx,dy);if(l<r.r+12&&l>0){var q=r.vx*dx/l+r.vy*dy/l;if(q<0){r.vx-=2*q*dx/l;r.vy-=2*q*dy/l;n.b=.3;if(!demo)beep(300,.06,{t:'triangle',v:.1})}}});if(na.mu<=0&&toca(r,na,r.r*.86+7))choque()});no.forEach(function(n){n.t+=d;if(n.b>0)n.b-=d});
if(ov){ov.x+=ov.vx*d;ov.y+=Math.sin(tt*1.7)*30*d;ov.t-=d;if(!demo&&(tt*9|0)!==((tt-d)*9|0))beep((tt*9|0)%2?740:520,.08,{v:.04});if(ov.t<=0&&na.mu<=0){ov.t=1.3;var a=Math.atan2(na.y-ov.y,na.x-ov.x)+(R(.7)-.35);be.push({x:ov.x,y:ov.y,vx:Math.cos(a)*230,vy:Math.sin(a)*230,t:2.2});beep(500,.1,{a:200,v:.07})}if(ov.x<-40||ov.x>W+40){ov=null;ovT=16+R(8)}else if(na.mu<=0&&toca(ov,na,24))choque()}else{ovT-=d;if(ovT<0&&ro.length>2&&!demo){var s=R(1)<.5?1:-1;ov={x:s>0?-30:W+30,y:H*(.2+R(.6)),vx:s*82,vy:0,r:18,t:1.2}}}
var q=ro.reduce(function(a,r){return a+[1,3,7][r.t]},0);lt-=d;if(lt<=0){lt=.28+.75*Math.min(1,q/emp);lat^=1;if(!demo){beep(lat?55:49,.11,{t:'triangle',v:.55});beep(lat?110:98,.06,{v:.05})}}
if(!ro.length&&na.mu<=0){if(demo){oleada((ol+1)%OL.length,1);hechos=[];return}st='lista';tm=0;ba=[];be=[];ov=null;[330,440,554,659,880].forEach(function(f,i){beep(f,.2,{e:i*.1,t:'triangle',v:.15})})}}
/* Cada diagrama terminado se guarda en el cielo, en su sitio. */
function celda(i){var n=TOT,co=Math.max(3,Math.round(Math.sqrt(n*W/(H-116)))),fi=Math.ceil(n/co);return{x:(i%co+.5)*W/co,y:46+((i/co|0)+.5)*(H-116)/fi,w:W/co,h:(H-116)/fi}}
function paso(d){tt+=d;if(sh>0)sh=Math.max(0,sh-d*22);if(msg){msg.t-=d;if(msg.t<=0)msg=null}pa=pa.filter(function(p){p.t-=d;p.x+=p.vx*d;p.y+=p.vy*d;if(p.p)p.a+=p.w*d;return p.t>0});hechos.forEach(function(h){if(h.v)h.v=Math.min(1,h.v+d*.8)});
no.forEach(function(n){if(n.tx!=null){var z=Math.min(1,d*4);n.x+=(n.tx-n.x)*z;n.y+=(n.ty-n.y)*z}});if(fre>0){fre-=d;dibuja();return}if(st==='juega')juega(d);else if(st==='entra'){tm+=d;if(tm>1.5)st='juega'}else if(st==='lista'){tm+=d;if(na.mu<=0){na.x+=na.vx*d;na.y+=na.vy*d;vuelta(na)}if(tm>1.6)hechos.forEach(function(h){if(!h.v)h.v=.001});if(tm>3){no=[];if(ol+1<OL.length)oleada(ol+1);else{st='cielo';tm=0;guarda()}}}else if(st==='cielo'){tm+=d;if(tm>.6&&!cielo.b){cielo.b=1;$('#fi').hidden=false;$('#fi').focus&&$('#fi .g').focus({preventScroll:true});$('#sr').textContent='Todas las rocas quedaron convertidas en diagramas. Toca uno para abrir el caso.'}}
if(!demo&&pts>rec)rec=pts;dibuja()}
var cielo={};
/* ---------- pantallas ---------- */
function guarda(){try{localStorage.setItem('constelaciones-record',rec)}catch(e){}}
function panel(h){$('#pa').innerHTML=h;$('#pa').hidden=false;$('#pa').scrollTop=0;var q=$('#pa .g');if(q)q.focus({preventScroll:true})}
function cierra(){$('#pa').hidden=true;$('#fi').hidden=true;cielo={};if(D.activeElement)D.activeElement.blur()}
function perdio(){st='panel';guarda();panel('<h2>Sin naves</h2><p>Lo que ya conectaste sigue conectado: '+hechos.length+' de '+TOT+'. Sigues en la misma oleada.</p><div class="bs"><button type="button" class="b g" data-g="otra">Otra nave</button><a class="b" href="#todo">Ver sin jugar</a></div>')}
function pausa(){if(st==='juega'&&!demo){st='pausa';panel('<h2>Pausa</h2><p>El espacio sigue ahí.</p><div class="bs"><button type="button" class="b g" data-g="vuelve">Seguir</button><a class="b" href="#todo">Ver sin jugar</a></div><p><a href="/versions/">Todas las versiones</a></p>');beep(300,.06)}else if(st==='pausa'){cierra();st='juega';beep(500,.06)}else beep(120,.05)}
var ACC={jugar:function(){pts=0;vid=3;mues=0;hechos=[];OL.forEach(function(o){o.forEach(function(k){k.ok=0})});oleada(0)},otra:function(){vid=3;cierra();nace();st='juega'},vuelve:pausa,creditos:function(){$('#fi').hidden=true;st='panel';panel(FINAL.replace('%P',pts))}};
D.addEventListener('click',function(e){var q=e.target.closest('[data-g]');if(q){ac();ACC[q.dataset.g]()}});
/* ---------- dibujo ---------- */
function mide(){var m=innerWidth<761,w=c.clientWidth,h=c.clientHeight,dp=Math.min(2,window.devicePixelRatio||1);var ow=W,oh=H;if(m){W=460;H=460*h/w}else{H=640;W=640*w/h}E=c.width=Math.round(w*dp);c.height=Math.round(h*dp);E=c.width/W;if(na){var a=W/ow,b=H/oh;[na].concat(ro,no,ba).forEach(function(o){o.x*=a;o.y*=b})}}
function pol(f,cerr){X.beginPath();f.forEach(function(p,i){X[i?'lineTo':'moveTo'](p[0],p[1])});if(cerr)X.closePath();X.stroke()}
function vert(f){X.fillStyle='#fff';f.forEach(function(p){X.fillRect(p[0]-1,p[1]-1,2,2)})}
function alred(o,r,fn){[[0,0],[W,0],[-W,0],[0,H],[0,-H]].forEach(function(q){if(q[0]||q[1]){if(q[0]>0&&o.x>r||q[0]<0&&o.x<W-r||q[1]>0&&o.y>r||q[1]<0&&o.y<H-r)return}X.save();X.translate(o.x+q[0],o.y+q[1]);fn();X.restore()})}
function nave(a,k){X.save();X.rotate(a);haz('#fff',1.8*k);pol([[15,0],[-10,-9],[-5,0],[-10,9]],1);vert([[15,0],[-10,-9],[-10,9]]);if(na.gas&&R(1)<.75&&st==='juega'){haz('#ffd35a',1.6*k);pol([[-7,-4],[-15-R(8),0],[-7,4]])}X.restore()}
function diagrama(g,k,al,nom){haz('#7fd0ff',1.4,al);X.beginPath();for(var i=0;i<g.length;i++)for(var j=i+1;j<g.length;j++)if(g.length<4||(j-i)!==2||i===0){X.moveTo(g[i].x,g[i].y);X.lineTo(g[j].x,g[j].y)}X.stroke()}
function dibuja(){X.setTransform(E,0,0,E,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=RM?1:.6;X.fillStyle='#000';X.fillRect(0,0,W,H);X.globalAlpha=1;X.lineJoin='round';X.lineCap='round';X.globalCompositeOperation='lighter';if(sh>0&&!RM)X.translate((R(2)-1)*sh*.5,(R(2)-1)*sh*.5);
X.fillStyle='#5f7690';est.forEach(function(s){if((tt+s[2]|0)%4)X.fillRect(s[0]*W,s[1]*H,1,1)});
/* el cielo guardado */
hechos.forEach(function(h,i){if(!h.v)return;var q=celda(i),e=h.v*h.v*(3-2*h.v),mx=0,my=0,r=1;h.n.forEach(function(n){mx+=n.x/h.n.length;my+=n.y/h.n.length});h.n.forEach(function(n){r=Math.max(r,Math.abs(n.x-mx),Math.abs(n.y-my)*1.6)});var k=1+(q.w*.3/r-1)*e,cie=st==='cielo'||st==='panel'&&cielo.b,al=cie?.95:1-.72*e,g=h.n.map(function(n){return{x:mx+(q.x-mx)*e+(n.x-mx)*k,y:my+(q.y-8-my)*e+(n.y-my)*k}});diagrama(g,1,al*.8);haz('#fff',1.4,al);g.forEach(function(n){X.beginPath();X.arc(n.x,n.y,2.4,0,7);X.stroke()});if(e>.6){var s=h.k.n,z=Math.min(1.5,(q.w-10)/(s.length*6));haz(cie?'#fff':'#9fb8d6',1.1,cie?1:.5);trazo(s,q.x,q.y+q.h*.5-16,z,'c')}});
/* diagramas de esta oleada */
if(st!=='cielo'){var ks=[];no.forEach(function(n){if(ks.indexOf(n.k)<0)ks.push(n.k)});ks.forEach(function(k){var h=hechos.filter(function(q){return q.k===k})[0];if(h&&h.v)return;var g=no.filter(function(n){return n.k===k});diagrama(g,1,k.ok?.9:.5);var mx=0,my=0;g.forEach(function(n){mx+=n.x/g.length;my+=n.y/g.length;var p=Math.max(0,1-n.t*2);haz(n.b>0?'#ffd35a':k.ok?'#fff':'#9fd0ff',1.6);X.beginPath();X.arc(n.x,n.y,7+p*22,0,7);X.stroke();if(k.ok){X.beginPath();X.arc(n.x,n.y,3,0,7);X.stroke()}haz('#9fc4ee',1,.85);trazo(n.s,n.x,n.y+12,1.15,'c')});if(k.ok){haz('#fff',1.7,(tt*3|0)%4?1:.7);trazo(k.n,cl(mx,k.n.length*7,W-k.n.length*7),cl(my+78,30,H-20),1.9,'c')}})}
/* rocas */
ro.forEach(function(r){alred(r,r.r+4,function(){X.save();X.rotate(r.a);haz(r.t===0?'#ffffff':'#dfeeff',1.6);pol(r.f,1);vert(r.f);X.restore();var s=r.t===2?r.k.n:r.t===0?r.p[0]:'';if(s){haz('#9fd0ff',1.1,.95);trazo(s,0,r.t?-4:r.r+4,r.t===2?Math.min(1.7,82/(s.length*6)):1.05,'c')}})});
if(ov){X.save();X.translate(ov.x,ov.y);haz('#ff9a8a',1.7);pol([[-20,2],[-8,-6],[8,-6],[20,2],[8,9],[-8,9]],1);pol([[-20,2],[20,2]]);pol([[-8,-6],[-4,-13],[4,-13],[8,-6]]);haz('#ff9a8a',1.1,(tt*6|0)%2?1:.5);trazo('URGENTE',0,14,1.2,'c');X.restore()}
haz('#fff',2.4);ba.forEach(function(b){X.beginPath();X.moveTo(b.x,b.y);X.lineTo(b.x-b.vx*.012,b.y-b.vy*.012);X.stroke()});haz('#ff9a8a',2.6);be.forEach(function(b){X.beginPath();X.arc(b.x,b.y,1.8,0,7);X.stroke()});
if(rast){haz('#ffd35a',1.2,rast.t);X.beginPath();rast.forEach(function(h,i){if(i&&(Math.abs(h[0]-rast[i-1][0])>60||Math.abs(h[1]-rast[i-1][1])>60))X.moveTo(h[0],h[1]);else X[i?'lineTo':'moveTo'](h[0],h[1])});X.stroke()}
if(na&&na.mu<=0&&st!=='cielo'&&!(na.inv>0&&(na.inv*9|0)%2)){alred(na,18,function(){nave(na.a,1)});if(!demo&&st==='juega'&&enf<=0&&his.length>140&&down.v===undefined){}}
pa.forEach(function(p){if(p.p){X.save();X.translate(p.x,p.y);X.rotate(p.a);haz('#dfeeff',1.4,Math.min(1,p.t*2));pol([p.p,p.q]);X.restore()}else{X.globalAlpha=Math.min(1,p.t*2);X.fillStyle=p.c||'#fff';X.fillRect(p.x-.8,p.y-.8,1.7,1.7)}});
haz('#dfeeff',1.4);if(!demo){trazo(String(pts).padStart(2,'0'),18,16,2.6);haz('#9fb8d6',1.1);var mo=innerWidth<761,ro_='OLEADA '+(ol+1)+'/'+OL.length;if(mo)trazo(ro_,W/2-20,18,1.4,'c');else{trazo('RÉCORD '+rec,W/2,18,1.4,'c');trazo(ro_,W-18,18,1.4,'r')}for(var i=0;i<vid-(na.mu>0?0:1);i++){X.save();X.translate(28+i*20,52);X.rotate(-1.57);haz('#fff',1.2);pol([[9,0],[-6,-5.5],[-3,0],[-6,5.5]],1);X.restore()}haz(enf>0?'#5f7690':'#ffd35a',1.1);trazo('ATRÁS',18,66,1.1);X.strokeRect(54,66,40,6);X.fillStyle=enf>0?'#5f7690':'#ffd35a';X.fillRect(54,66,40*(1-Math.max(0,enf)/6),6)}
if(st==='entra'){haz('#fff',2,(tm*5|0)%2?1:.6);trazo('OLEADA '+(ol+1),W/2,H*.3,4,'c');haz('#9fd0ff',1.2);trazo('PARTE LOS MONOLITOS EN PIEZAS',W/2,H*.3+42,innerWidth<761?1.6:2,'c')}if(st==='lista'){haz('#fff',2);trazo('TODO CONECTADO',W/2,H*.5-10,innerWidth<761?3:4,'c')}
if(st==='cielo'){haz('#fff',1.4);trazo(innerWidth<761?'TOCA UN CASO':'EL CIELO QUEDÓ ORDENADO. TOCA UN CASO.',W/2,34,1.5,'c')}
if(msg&&st!=='cielo'){haz('#fff',1.6,Math.min(1,msg.t));trazo(msg.a,W/2,H-46,2,'c');haz('#9fd0ff',1.1,Math.min(1,msg.t));var u=msg.b,z=Math.min(1.5,(W-40)/(u.length*6));if(z<1.05){var m=u.lastIndexOf(' ',u.length/2+6);trazo(u.slice(0,m),W/2,H-28,Math.min(1.4,(W-30)/(Math.max(m,u.length-m)*6)),'c');trazo(u.slice(m+1),W/2,H-16,Math.min(1.4,(W-30)/(Math.max(m,u.length-m)*6)),'c')}else trazo(u,W/2,H-26,z,'c')}
X.globalAlpha=1}
/* ---------- entrada ---------- */
function pulsa(a){if(a==='p')return pausa();if(st==='entra'){tm=Math.max(tm,1.2);return}if(!$('#pa').hidden){var q=$('#pa .g');if((a==='f'||a==='ok')&&q)q.click();else beep(140,.03,{v:.05});return}if(st!=='juega'){beep(1,.01,{v:.001});return}if(a==='f'){dispara();dis=.2}else if(a==='v')atras();else beep(1,.01,{v:.001})}
entrada({ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'v',KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'v',Space:'f',KeyZ:'f',KeyX:'v',ShiftLeft:'v',Enter:'ok',KeyP:'p',Escape:'p'},{l:'l',r:'r',0:'f',1:'v',2:'f',3:'v',7:'u',6:'u',12:'u',14:'l',15:'r',9:'p',u:'u'},pulsa);silencio($('#mt'));
c.addEventListener('click',function(e){ac();if(st!=='cielo'&&st!=='panel')return;var q=c.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*W,y=(e.clientY-q.top)/q.height*H;hechos.forEach(function(h,i){var k=celda(i);if(Math.abs(x-k.x)<k.w/2&&Math.abs(y-k.y)<k.h/2)location.hash=h.k.u})});
c.addEventListener('pointermove',function(){c.style.cursor=st==='cielo'?'crosshair':''});
window.JUEGO={get s(){return{st:st,ol:ol,n:ro.length,pts:pts,vid:vid,hechos:hechos.length,tot:TOT,mues:mues,demo:demo,inv:na.inv,mu:na.mu}},auto:0,plan:plan,oleada:oleada,barre:function(){while(ro.length)parte(ro.shift())}};
addEventListener('resize',mide);mide();oleada(0,1);(D.fonts&&D.fonts.ready||Promise.resolve()).then(function(){bucle(paso)});`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer & {lector: object}} */
export default {
  slug: 'asteroids-1979',
  title: 'Asteroids (1979) — Iván Santander',
  lector: { m: 'over', s: ['#t'], b: 'VOLVER AL ESPACIO', css: '.cz.ov{background:#000!important;color:#dfeeff;font:16px/1.55 PuntoP,Verdana,sans-serif;z-index:80;padding:26px max(18px,calc(50% - 350px)) 80px}.cz a{color:#fff}.cz h2{font-size:24px;text-transform:uppercase;letter-spacing:.05em}.cz h3,.cz h4{font-size:16px;color:#7fd0ff;text-transform:uppercase;letter-spacing:.05em}.cz button{font:inherit;background:#dfeeff;color:#000;border:0;padding:9px 14px}' },
  render(p) {
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const dot = (/** @type {string} */ s) => s.replace(/\.$/, '');
    const corto = (/** @type {string} */ n, /** @type {string} */ t) => (t.startsWith(`${n}: `) ? t[n.length + 2].toUpperCase() + t.slice(n.length + 3) : t);
    /* Hasta cuatro piezas por roca: nombres cortos de su stack. */
    const piezas = (/** @type {string[]} */ s) => { const a = [...new Set(s.map(x => x.replace(/\s*\(.*/, '')))].filter(x => x.length < 15); return (a.length > 1 ? a : [...a, ...s]).slice(0, 4); };
    const all = [...p.cases.map(c => ({ n: c.name, t: c.meta.replace(' · ', ', '), u: projectUrl(c), s: piezas(c.stack) })), ...p.projects.map(x => ({ n: x.short, t: corto(x.short, x.title), u: projectUrl(x), s: piezas(x.stack) }))];
    const k = Math.ceil(all.length / 5);
    const OL = Array.from({ length: k }, (_, i) => all.slice(Math.round(i * all.length / k), Math.round((i + 1) * all.length / k)));
    const FINAL = `<p class="q">%P puntos</p><h2>${esc(p.profile.name)}</h2><p>${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p>` +
      `<p class="q">${p.experience.map(e => `${esc(e.org)}, ${esc(e.period)}`).join('<br>')}</p><p><span class="q">${esc(p.copy.waysTitle)}:</span> ${[...p.waysOfWorking, ...p.leadership].map(l => esc(dot(l.title))).join('. ')}.</p><p>${p.stackGroups.map(g => `<span class="q">${esc(g.label)}:</span> ${esc(g.items.join(', '))}`).join('<br>')}</p><p><span class="q">${esc(p.copy.hobbiesTitle)}:</span> ${p.hobbies.map(h => esc(h.title)).join(', ')}.</p>` +
      `<p style="margin-top:14px">${esc(p.copy.contactHeading)} ${esc(p.copy.contactBody)}<br><a href="${esc(p.links.linkedin)}">LinkedIn</a> · <a href="${esc(p.links.github)}">GitHub</a></p><div class="bs"><a class="b g" href="#todo">Ver todo el portafolio</a><button type="button" class="b" data-g="jugar">Jugar otra vez</button></div>`;
    const btn = (/** @type {string} */ a, /** @type {string} */ t, /** @type {string} */ l) => `<button type="button" class="b" data-a="${a}" aria-label="${l}">${t}</button>`;
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio dentro de un campo de asteroides</h1>
<main id="t">
<canvas id="w" width="1000" height="640" role="img" aria-label="Rocas con nombres de proyectos; al partirlas, sus piezas quedan conectadas como un diagrama"></canvas>
<div id="to">${btn('l', '←', 'Girar a la izquierda')}${btn('r', '→', 'Girar a la derecha')}${btn('u', '↑', 'Acelerar')}${btn('v', 'Atrás', 'Vuelta atrás')}${btn('f', 'Fuego', 'Disparar')}</div>
<button type="button" class="b" id="mt" data-si="Sonido" data-no="Mudo" aria-pressed="false"><span>Sonido</span></button>
<div id="fi" hidden style="position:absolute;left:0;right:0;bottom:16px;z-index:30;display:flex;justify-content:center"><button type="button" class="b g" data-g="creditos">Seguir</button></div>
<section id="pa" aria-label="Mensaje del juego">
<p class="q">${esc(p.profile.name)} · ${esc(p.profile.roleShort)}</p>
<h2>Monolitos</h2>
<p>Cada roca es un proyecto de una sola pieza. Pártela: sus partes no se pierden, se quedan quietas y se conectan hasta formar su diagrama.</p>
<p class="q">← → giran, ↑ acelera, espacio dispara. ↓ te devuelve a donde estabas hace un momento. P pausa.</p>
<div class="bs"><button type="button" class="b g" data-g="jugar">Jugar</button><a class="b" href="#todo">Ver sin jugar</a></div>
<p class="q">Homenaje a Asteroids, 1979, sin relación con la marca. <a href="/versions/">Todas las versiones</a></p>
</section>
<p id="sr" class="vh" aria-live="polite"></p>
</main>
<script>(function(){var OL=${j(OL)},TOT=${all.length},FINAL=${j(FINAL)};${SCRIPT}})();</script>`;
  },
};
