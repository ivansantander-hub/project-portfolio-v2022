// @ts-check
/**
 * Homenaje a «Space Invaders» (1978): la pantalla vertical, los tambores que se aceleran y
 * los cuatro muros. Los invasores son palabras: la palabrería (con antenas) rodea los
 * nombres de verdad (los trabajos, los casos y los proyectos), que son los que hay que
 * dejar en pie. Los tiros se comen la palabrería letra por letra y rebotan en lo cierto;
 * cuando una fila queda sin humo, el nombre baja a la página. La última oleada es la
 * frase con la que el portafolio se presenta: al limpiarla, se lee.
 * Los muros son las cuatro formas de trabajar. Letra y dibujos propios.
 */
import { esc, projectUrl } from './_shared.mjs';

const STYLE = `<style>
@font-face{font-family:Punto;src:url(data:font/woff2;base64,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)}
@font-face{font-family:PuntoP;src:url(data:font/woff2;base64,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)}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
body{--fsr:12px;--fsb:12px;background:#050507;color:#e9f4ee;font:16px/21px PuntoP,Verdana,sans-serif;overflow:hidden;-webkit-text-size-adjust:none}
#t{position:relative;height:100vh;height:100dvh;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:0 30px;padding:0 26px;background:linear-gradient(90deg,#0c0a14,#050507 30% 70%,#0c0a14)}
#ca{position:relative;align-self:center;overflow:hidden;border-radius:10px;box-shadow:0 0 0 2px #1c1c22,0 0 0 12px #0c0c10,0 0 60px #000;background:#04060c}
#ca svg{position:absolute;inset:0;width:100%;height:100%}#ca:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0003 2px 3px),radial-gradient(#0000 60%,#0007)}
#w{position:relative;display:block;touch-action:none;image-rendering:pixelated}
aside{min-width:0;align-self:center;max-height:calc(100dvh - 130px);display:flex;flex-direction:column;gap:14px}#iz{align-items:flex-end}#iz>*{width:min(290px,100%)}#de>*{width:min(320px,100%)}
h2,h3{font:16px/22px Punto,monospace;text-transform:uppercase;letter-spacing:.02em}h3{color:#ff5a6e}
dl{display:grid;grid-template-columns:auto 1fr;gap:9px 12px;align-items:center}dt{font-family:Punto;white-space:nowrap}.m{color:#5dff8a}.hm{color:#ff7ae0}.v{color:#fff}.r{color:#ff5a6e}
#li{list-style:none;overflow:auto;min-height:0;scrollbar-width:thin;scrollbar-color:#2c6b43 #0000}#li li{margin:0 0 5px;line-height:18px;animation:en .5s steps(8)}@keyframes en{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}#li b,#pa b{font-weight:400;color:#5dff8a}
a{color:#5dff8a;text-underline-offset:3px}a:hover{color:#fff}.q{color:#8d9c97}
.b{font:16px/20px Punto,monospace;text-transform:uppercase;color:#e9f4ee;background:#07090c;border:2px solid #5dff8a;min-height:44px;padding:0 14px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}.b:hover,.b.on{background:#5dff8a;color:#04100a}.b.g{background:#5dff8a;color:#04100a}.b.g:hover{background:#fff;border-color:#fff}.b:focus-visible,a:focus-visible{outline:3px solid #fff;outline-offset:2px}
#pa{position:absolute;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;background:#05070bf0;border:2px solid #5dff8a;padding:22px 24px;scrollbar-width:thin;scrollbar-color:#2c6b43 #0000}
#pa h2{font-size:24px;line-height:30px;color:#fff;margin-bottom:6px}#pa p{margin:9px 0}#pa dl{margin:14px 0}
.bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
#mt{position:absolute;right:62px;bottom:12px;z-index:40;min-height:38px;border-color:#2c6b43;color:#8d9c97}
#to{display:none}
@media (max-width:1100px) and (min-width:761px){#iz{display:none}#t{grid-template-columns:auto minmax(0,1fr)}}
@media (max-width:760px){body{--fsr:8px;--fsb:calc(100dvh - 46px)}#t{display:block;padding:46px 0 0}#ca{margin:0 auto;border-radius:0;box-shadow:none}aside{display:none}
#mt{right:54px;top:6px;bottom:auto;padding:0 8px}
#ti{display:block!important;position:absolute;left:10px;top:14px;font-family:Punto;color:#5dff8a}
#to{display:grid;position:absolute;left:10px;right:10px;bottom:10px;grid-template-columns:1fr 1fr 1.5fr;gap:8px}#to .b{min-height:64px;font-size:24px;padding:0}#to .b:last-child{font-size:16px;border-color:#ff5a6e}
#pa{top:52px;transform:translate(-50%,0);max-height:calc(100% - 60px);padding:14px;line-height:19px}#pa h2{font-size:16px;line-height:22px}}
@media (min-width:761px){.sm{display:none}}
@media (prefers-reduced-motion:reduce){#li li{animation:none}}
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
var W=224,H=256,c=$('#w'),X=c.getContext('2d'),K=3,st='menu',ol=0,ps=[],fx=0,fy=0,dir=1,it=0,nota=0,na={x:104,m:0,r:0},ti=[],bo=[],pa=[],mu=[],pts=0,rec=0,vid=3,tm=0,tt=0,sh=0,pz=0,nv=null,nvT=9,demo=1,max=1,fr=null,cad=0,ap=0,dis=0,err=0,falla=0,cont=0,ultima=0,est=[];
try{rec=+localStorage.getItem('palabreria-record')||0}catch(e){}
for(var z=0;z<40;z++)est.push([R(W),R(200),R(9)]);
var ROJ='#ff5a6e',VER='#5dff8a',CF=['#ff7ae0','#ff7ae0','#5fe3ff','#5fe3ff','#ffd35a','#ffd35a','#ff9a5a','#ff9a5a'];
/* ---------- oleadas ---------- */
function humo(n){var a=n||HUMO;if(!humo.q||!humo.q.length)humo.q=a.slice().sort(function(){return Math.random()-.5});return humo.q.pop()}
function pal(s,v,f){return{s:s,v:v,f:f,a:s.split('').map(function(q){return q!==' '}),w:s.length*6-1,n:s.replace(/ /g,'').length,k:0,fr:0,fl:0,e:0,ox:0,oy:0}}
function oleada(n,dm){ol=n;demo=!!dm;ps=[];ti=[];bo=[];nv=null;nvT=6+R(5);cad=0;var F=OL[n].f;ultima=OL[n].u;
F.forEach(function(f,i){var r=f.p.map(function(s){var q=pal(s.toUpperCase(),1,i);q.d=f;return q}),an=r.reduce(function(a,q){return a+q.w+9},-9),lim=ultima?176:158,h=0;for(var k=0;k<9&&h<(ultima?1:3);k++){var s=humo();if(an+9+s.length*6-1>lim){humo.q.unshift(s);continue}var q=pal(s,0,i);r.splice(R(r.length+1)|0,0,q);an+=q.w+9;h++}if(!h){s='360';q=pal(s,0,i);r.push(q);an+=q.w+9}var x=(W-an)/2;r.forEach(function(q){q.x=x;q.y=i*(ultima?17:18);x+=q.w+9;ps.push(q)})});
fx=0;fy=0;dir=1;it=1;max=humos();muros();na.x=demo?R(200):104;na.m=0;fr=null;if(!dm){st='anuncia';tm=0;cierra();$('#sr').textContent='Oleada '+(n+1)+': '+OL[n].t;[220,277,330].forEach(function(f,i){beep(f,.09,{e:i*.09})})}else st='juega'}
function humos(){var n=0;ps.forEach(function(p){if(!p.v&&p.e===0)n+=p.n-p.k});return n}
/* Los muros: cada palabra clave de las formas de trabajar, en dos renglones que se van gastando. */
function muros(){mu=MUROS.map(function(m,i){var o=D.createElement('canvas');o.width=44;o.height=21;var x=o.getContext('2d',{willReadFrequently:true});x.font='8px Bloque2,Punto';x.fillStyle=VER;x.textAlign='center';m.forEach(function(s,k){x.fillText(s,22,9+k*11);x.fillText(s,23,9+k*11)});var im=x.getImageData(0,0,44,21);for(var q=3;q<im.data.length;q+=4)im.data[q]=im.data[q]>100?255:0;x.putImageData(im,0,0);return{o:o,x:x,px:Math.round(W*(i+.5)/MUROS.length-22),py:190}})}
function pegaMuro(x,y,r){for(var i=0;i<mu.length;i++){var m=mu[i],a=Math.round(x-m.px),b=Math.round(y-m.py);if(a<0||a>43||b<0||b>20)continue;var d=m.x.getImageData(a,Math.max(0,b-1),1,3).data;if(!d[3]&&!d[7]&&!d[11])continue;for(var k=0;k<r*9;k++){var t=R(6.3),l=R(r);m.x.clearRect(Math.round(a+Math.cos(t)*l),Math.round(b+Math.sin(t)*l),1,1)}m.x.clearRect(a-1,b-1,2,3);for(k=0;k<5;k++)chis(x,y,VER,30);return true}return false}
function chis(x,y,co,v){pa.push({x:x,y:y,vx:R(v*2)-v,vy:R(v*2)-v,t:.2+R(.35),c:co})}
function letra(p,i,v){pa.push({x:p.X+i*6,y:p.Y+7,vx:(R(2)-1)*(v||30),vy:-20-R(50),g:190,t:1,c:CF[p.f],l:p.s[i],r:R(6),w:R(10)-5})}
/* ---------- golpes ---------- */
function toca(b){for(var i=0;i<ps.length;i++){var p=ps[i];if(p.e!==0||p.lado>0||b.y>p.Y+8||b.y<p.Y-1||b.x<p.X-1||b.x>p.X+p.w+1)continue;if(p.v){if(ultima)p.lado=1.8;p.fl=.25;p.oy=-2;beep(1500,.05,{t:'triangle',v:.12});beep(2200,.09,{e:.03,t:'triangle',v:.06});for(var k=0;k<5;k++)chis(b.x,p.Y+8,'#fff',35);err++;if(!demo&&err%4===1)dice(p.X+p.w/2,p.Y+18,['ESA ES CIERTA','ESA SE QUEDA','VERDAD: NO SE BORRA'][(err>>2)%3],'#fff');return true}
var j=cl(Math.floor((b.x-p.X)/6),0,p.a.length-1);if(!p.a[j])continue;p.a[j]=false;p.k++;letra(p,j);p.oy=-1.5;p.fl=.06;var ne=Math.min(3,Math.ceil(p.n/2));if(p.k>=ne)borra(p);else{beep(420,.07,{a:180,v:.1});ruido(.05,{f:2500,v:.12});pts+=5}return true}return false}
function borra(p){p.e=9;p.t=.3;cad++;var v=p.n*10;pts+=v;p.a.forEach(function(q,i){if(q)letra(p,i,60)});sh=Math.max(sh,3);pz=demo?0:.045;vib(15);beep(260,.18,{a:60,v:.16});ruido(.16,{f:1800,a:200,v:.26});tacha={x:p.X-3,y:p.Y+4,w:p.w+6,t:.28};if(!demo&&RISA[p.s]&&R(1)<.6)dice(p.X+p.w/2,p.Y-4,RISA[p.s],CF[p.f]);else pa.push({x:p.X+p.w/2-8,y:p.Y+2,vx:0,vy:-14,t:.7,c:'#fff',l:String(v),z:1});
if(ultima)return;var q=ps.filter(function(o){return o.f===p.f});if(!q.some(function(o){return!o.v&&o.e===0}))q.forEach(function(o){if(o.v&&o.e===0){o.e=1;o.t=0;o.bx=o.X;o.by=o.Y}})}
var tacha=null,dic=[];function dice(x,y,s,co){dic.push({x:x,y:y,s:s,c:co,t:1.3})}
function baja(p,d){p.t+=d;if(p.t<.45){p.fl=(p.t*20|0)%2?.05:0;return}if(!p.z){p.z=1;if(!demo){[660,880].forEach(function(f,i){beep(f,.07,{e:i*.07,v:.1})})}}p.by+=(40+p.t*60)*d;p.X=p.bx;p.Y=p.by;if((p.t*14|0)%2)p.fr=1;else p.fr=0;if(p.by>236){p.e=8;if(!demo)escribe(p.d,p)}}
function escribe(d,p,ya){if(d.z)return;d.z=1;cont++;pts+=100;var l=D.createElement('li'),b;if(d.u){b=D.createElement('a');b.href=d.u}else b=D.createElement('b');b.textContent=d.n;l.appendChild(b);l.appendChild(D.createTextNode(' '+d.t));$('#li').appendChild(l);$('#li').scrollTop=1e5;$('#cu').textContent=cont;if(ya)return;$('#sr').textContent=d.n+'. '+d.t;pie={a:d.n.toUpperCase(),b:d.t,t:5};for(var i=0;i<14;i++)chis(p.X+R(p.w),238,'#fff',50);[523,659,784].forEach(function(f,i){beep(f,.08,{e:i*.05,v:.1})})}
var pie=null;
function dano(){if(st!=='juega'||na.m>0)return;if(demo){na.x=R(200);return}vid--;na.m=1.3;sh=9;pz=.08;vib(80);ruido(.7,{f:1400,a:60,v:.45});beep(160,.6,{a:40,t:'sawtooth',v:.15});for(var i=0;i<34;i++)chis(na.x+7,226,i%3?VER:'#fff',90);bo=[];if(vid<=0){st='cae';tm=0}}
function dispara(){if(na.m>0||ti.length>=(ultima?3:2)||dis>0)return;ti.push({x:na.x+7,y:217});dis=.13;na.r=.08;if(!demo){beep(980,.09,{a:240,v:.08});ruido(.03,{f:5000,v:.06})}}
/* ---------- tiempo ---------- */
function mueve(d){var vivos=ps.filter(function(p){return p.e===0}),n=humos();it-=d;var iv=(.055+.5*Math.pow(n/max,.9))*(1-.05*Math.min(ol,6));if(it<=0){it=iv;var a=1e9,b=-1e9;vivos.forEach(function(p){a=Math.min(a,p.x+fx);b=Math.max(b,p.x+fx+p.w)});if(dir>0&&b+3>W-5||dir<0&&a-3<5){dir=-dir;fy+=7}else fx+=3*dir;vivos.forEach(function(p){p.q=.001+(OL[ol].f.length-1-p.f)*.014});if(!demo){beep([82,73,65,61][nota%4],.09,{t:'square',v:.2});beep([82,73,65,61][nota%4]/2,.1,{t:'triangle',v:.3})}nota++}
ps.forEach(function(p){if(p.X==null){p.X=p.x+fx;p.Y=p.y+42+fy}if(p.q>0){p.q-=d;if(p.q<=0){p.X=p.x+fx;p.Y=p.y+42+fy;p.fr^=1}}if(p.fl>0)p.fl-=d;if(p.lado>0)p.lado-=d;p.oy*=Math.pow(.001,d);if(p.e===9){p.t-=d;if(p.t<=0)p.e=8}if(p.e===1)baja(p,d);
if(p.e===0&&p.Y>181){if(p.Y>205&&!p.v){if(demo)oleada(ol,1);else{vid=0;st='cae';tm=0;sh=8;falla=1;beep(120,1,{a:40,t:'sawtooth',v:.2})}}else for(var i=0;i<p.w;i+=4)pegaMuro(p.X+i,p.Y+8,3)}});
ps=ps.filter(function(p){return p.e!==8});
var hs=vivos.filter(function(p){return!p.v});if(hs.length&&R(1)<d*(.55+ol*.16+(1-n/max)*.6)&&bo.length<3+ol*.5){var p=hs[R(hs.length)|0],cer=hs.filter(function(q){return na.x+7>q.X&&na.x+7<q.X+q.w})[0];if(cer&&R(1)<.4)p=cer;var j=R(p.a.length)|0;if(p.a[j])bo.push({x:p.X+j*6+2,y:p.Y+10,t:R(9),c:'!%?*#&'[R(6)|0],v:62+ol*6+R(20)})}
if(!hs.length&&!ps.some(function(p){return p.e===1||p.e===9})){if(demo){oleada((ol+1)%OL.length,1);return}st=ultima?'frase':'limpia';tm=0;bo=[];ti=[];nv=null;if(ultima){ps.forEach(function(p){p.bx=p.X;p.by=p.Y});ordena()}[392,523,659,784].forEach(function(f,i){beep(f,.12,{e:i*.08})})}}
/* La frase cierra filas: los mismos invasores, sin humo, se acomodan como texto. */
function ordena(){var L=[],l=[],an=0;ps.forEach(function(p){if(an+p.w>196&&l.length){L.push(l);l=[];an=0}l.push(p);an+=p.w+6});L.push(l);L.forEach(function(l,i){var w=l.reduce(function(a,p){return a+p.w+6},-6),x=(W-w)/2;l.forEach(function(p){p.tx=x;p.ty=92+i*15-L.length*3;x+=p.w+6})})}
function juega(d){var v=(down.l?-1:0)+(down.r?1:0);if(JUEGO.auto||demo){var b=plan();v=b.v;if(b.f)dispara()}else if(ap!==null&&ap>0){var q=ap-7-na.x;v=cl(q/3,-1,1);dispara()}else if(down.f)dispara();
if(dis>0)dis-=d;if(na.r>0)na.r-=d;if(na.m>0){na.m-=d;if(na.m<=0)na.x=104}else na.x=cl(na.x+v*(demo?80:104)*d,4,W-18);
mueve(d);if(st!=='juega')return;
ti=ti.filter(function(b){for(var k=0;k<4;k++){b.y-=330*d/4;if(b.y<30){chis(b.x,30,ROJ,20);return false}if(toca(b)||pegaMuro(b.x,b.y,2.5))return false;if(nv&&b.y<40&&Math.abs(b.x-nv.x-26)<27){var pr=[50,100,150,300][R(4)|0];pts+=pr;dice(nv.x+26,36,'CANCELADA +'+pr,ROJ);for(var i=0;i<24;i++)chis(nv.x+R(52),34,ROJ,70);nv=null;nvT=14+R(8);muros();sh=5;beep(900,.4,{a:120,v:.15});beep(300,.5,{a:1200,v:.08});if(!demo)$('#sr').textContent='Reunión cancelada. Muros reparados.';return false}for(var j=0;j<bo.length;j++)if(Math.abs(bo[j].x-b.x)<3.5&&Math.abs(bo[j].y-b.y)<5){for(i=0;i<8;i++)chis(b.x,b.y,'#fff',50);bo.splice(j,1);beep(700,.05,{a:300});return false}}return true});
bo=bo.filter(function(b){b.y+=b.v*d;b.t+=d;if(pegaMuro(b.x,b.y+3,3.6)){ruido(.05,{f:700,v:.1});return false}if(b.y>236){for(var i=0;i<4;i++)chis(b.x,236,VER,25);return false}if(na.m<=0&&b.y>216&&b.y<232&&b.x>na.x&&b.x<na.x+14){dano();return false}return true});
if(!nv){nvT-=d;if(nvT<0&&humos()>8){var s=R(1)<.5?1:-1;nv={x:s>0?-56:W+4,v:s*34,t:0}}}else{nv.x+=nv.v*d;nv.t+=d;if(!demo&&(nv.t*7|0)!==((nv.t-d)*7|0))beep((nv.t*7|0)%2?620:760,.07,{v:.035});if(nv.x<-60||nv.x>W+8){nv=null;nvT=12+R(9)}}}
/* Quien juega solo en la portada y en las pruebas: apunta a la palabrería que no tenga una verdad debajo. */
function plan(){var x=na.x+7,pel=0;bo.forEach(function(b){if(b.y>150&&Math.abs(b.x-x)<12)pel+=b.x>=x?-1:1});if(pel)return{v:pel>0?1:-1,f:1};var m=null;ps.forEach(function(p){if(p.v||p.e!==0)return;p.a.forEach(function(a,i){if(!a)return;var px=p.X+i*6+2,t=(217-p.Y)/330,iv=.055+.5*Math.pow(humos()/max,.9);px+=dir*3*Math.floor(t/iv+.4);if(!ultima&&ps.some(function(q){return q!==p&&q.e===0&&q.v&&q.Y>p.Y&&px>q.X-2+dir*3*Math.floor(t/iv)&&px<q.X+q.w+2+dir*3*Math.floor(t/iv)}))return;if(px<9||px>W-9)return;var v=Math.abs(px-x)-p.Y*.35-p.k*9;if(!m||v<m.v)m={v:v,x:px}})});if(!m)return{v:0,f:0};var k=m.x-x;return{v:Math.abs(k)<1.6?0:k>0?1:-1,f:Math.abs(k)<3}}
function paso(d){tt+=d;if(sh>0)sh=Math.max(0,sh-d*18);if(pie){pie.t-=d;if(pie.t<=0)pie=null}if(tacha){tacha.t-=d;if(tacha.t<=0)tacha=null}
if(pz>0){pz-=d;dibuja();return}pa=pa.filter(function(p){p.t-=d;p.x+=p.vx*d;p.y+=p.vy*d;if(p.g)p.vy+=p.g*d;return p.t>0&&p.y<H});dic=dic.filter(function(p){p.t-=d;p.y-=8*d;return p.t>0});
if(st==='juega')juega(d);else if(st==='anuncia'){tm+=d;if(tm>1.7){st='juega'}}else if(st==='cae'){tm+=d;if(tm>1.8)perdio()}else if(st==='limpia'){tm+=d;if(tm>1.3)telegrama()}else if(st==='tele'){tm+=d;if(tm<fr.n/42&&(tm*30|0)!==((tm-d)*30|0)&&(tm*30|0)%2)beep(1300,.012,{v:.03});if(tm>fr.n/42+4.5)oleada(ol+1)}
else if(st==='frase'){tm+=d;var k=cl((tm-.5)/1.4,0,1);k=k*k*(3-2*k);ps.forEach(function(p){p.X=p.bx+(p.tx-p.bx)*k;p.Y=p.by+(p.ty-p.by)*k;p.fr=k<1?(tm*8|0)%2:0});if(tm>6.5)final()}
if(!demo&&pts>rec)rec=pts;dibuja()}
/* Entre oleadas, un telegrama escrito a máquina, como en la máquina original. */
function telegrama(){var T0=TELE[ol%TELE.length];st='tele';tm=0;fr={a:T0[0],L:parte(T0[1],196),n:T0[0].length+T0[1].length};$('#sr').textContent=T0[0]+'. '+T0[1];if(ol===2)vid=Math.min(4,vid+1)}
function parte(s,w){X.font=8*K+'px PuntoP';var o=[],l='';s.split(' ').forEach(function(q){if(l&&X.measureText(l+' '+q).width>w*K){o.push(l);l=q}else l=l?l+' '+q:q});o.push(l);return o}
function guarda(){try{localStorage.setItem('palabreria-record',rec)}catch(e){}}
function panel(h){$('#pa').innerHTML=h;$('#pa').hidden=false;$('#pa').scrollTop=0;var q=$('#pa .g');if(q)q.focus({preventScroll:true})}
function cierra(){$('#pa').hidden=true;if(D.activeElement)D.activeElement.blur()}
function perdio(){st='panel';guarda();panel('<h2>'+(falla?'La página se llenó de humo':'Te ganó la palabrería')+'</h2><p>Ya hay '+cont+' cosas claras en la página, y esas no se pierden. Vuelves a la oleada '+(ol+1)+'.</p><div class="bs"><button type="button" class="b g" data-g="otra">Otra vez</button><a class="b" href="#todo">Ver sin jugar</a></div>');falla=0}
function final(){st='panel';guarda();OL.forEach(function(o){o.f.forEach(function(f){if(f.n&&!f.z)escribe(f,0,1)})});panel(FINAL.replace('%P',pts))}
function pausa(){if(st==='juega'&&!demo){st='pausa';panel('<h2>Pausa</h2><p>La sinergia puede esperar.</p><div class="bs"><button type="button" class="b g" data-g="vuelve">Seguir</button><a class="b" href="#todo">Ver sin jugar</a></div>');beep(300,.06)}else if(st==='pausa'){cierra();st='juega';beep(500,.06)}else beep(120,.05)}
var ACC={jugar:function(){OL.forEach(function(o){o.f.forEach(function(f){f.z=0})});$('#li').innerHTML='';cont=0;$('#cu').textContent=0;pts=0;vid=3;oleada(0)},otra:function(){vid=3;oleada(ol)},vuelve:pausa};
D.addEventListener('click',function(e){var q=e.target.closest('[data-g]');if(q){ac();ACC[q.dataset.g]()}});
/* ---------- dibujo ---------- */
function mide(){var m=innerWidth<761,h=m?innerHeight-46-84:innerHeight-32,w=m?innerWidth:innerWidth>1100?innerWidth-540:innerWidth-300,e=Math.min(h/H,w/W),dp=Math.min(3,window.devicePixelRatio||1);if(!m&&e>2)e=Math.floor(e*4)/4;K=Math.max(3,Math.ceil(e*dp));c.width=W*K;c.height=H*K;c.style.width=W*e+'px';c.style.height=H*e+'px';X.imageSmoothingEnabled=false}
function T(s,x,y,co,al,fo){X.font=8*K+'px '+(fo||'Punto');X.textAlign=al||'left';X.fillStyle=co;X.fillText(s,Math.round(x)*K,Math.round(y)*K)}
function C(x,y,w,h,co){X.fillStyle=co;X.fillRect(Math.round(x)*K,Math.round(y)*K,w*K,h*K)}
function bit(S,x,y,co){X.fillStyle=co;x=Math.round(x);y=Math.round(y);for(var j=0;j<S.length;j++)for(var i=0;i<S[j].length;i++)if(S[j][i]==='#')X.fillRect((x+i)*K,(y+j)*K,K,K)}
var LAP=['......#......','.....###.....','.....###.....','.###########.','#############','##.#.#.#.#.##','#############'],LAP2=['......#......','.....###.....','.###########.','#############','##.#.#.#.#.##','#############'];
/* Una palabra invasora: letras, patas que marchan y, si es palabrería, antenas y ojos. */
function palabra(p){if(p.X==null)return;var x=Math.round(p.X),y=Math.round(p.Y+p.oy),co=p.fl>0?(p.v?'#9dffb9':'#fff'):p.lado>0&&st==='juega'?((p.lado<.4&&(tt*16|0)%2)?'#fff':'#ffffff44'):p.v?'#fff':CF[p.f];if(p.e===9)return;
for(var i=0;i<p.s.length;i++)if(p.a[i])T(p.s[i],x+i*6,y+7+(p.v||RM?0:((tt*3+i*.8|0)%4===0?-1:0)),co);
var n=Math.max(2,Math.round(p.w/14)),q=p.fr;if(!(p.v&&st==='frase'&&tm>2))for(i=0;i<n;i++){var a=x+2+Math.round(i*(p.w-6)/(n-1)),s=i%2?1-q:q;C(a,y+9,1,1,co);C(a+(s?-1:0),y+10,s?1:1,1,co);C(a+2,y+9,1,1,co);C(a+2+(s?0:1),y+10,1,1,co)}
if(!p.v){var a1=x+2,a2=x+p.w-4;C(a1,y-2,1,2,co);C(a1-1+q*2,y-4,1,2,co);C(a2,y-2,1,2,co);C(a2+1-q*2,y-4,1,2,co);var m=x+(p.w>>1);C(m-5,y-4,3,3,'#fff');C(m+2,y-4,3,3,'#fff');C(m-4+q,y-3,1,2,'#000');C(m+3-q,y-3,1,2,'#000')}}
function dibuja(){X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,c.width,c.height);X.fillStyle='#03050a99';X.fillRect(0,0,c.width,c.height);est.forEach(function(e){if((tt+e[2]|0)%5)C(e[0],e[1],1,1,'#ffffff55')});
T('PUNTOS',8,10,'#fff');T(String(demo?0:pts).padStart(5,'0'),8,20,'#fff');T('OLEADA '+(ol+1)+'/'+OL.length,W/2,10,'#fff','center');T('RÉCORD',W-8,10,'#fff','right');T(String(rec).padStart(5,'0'),W-8,20,'#fff','right');
if(sh>0&&!RM)X.translate(Math.round((R(2)-1)*sh*K*.35),Math.round((R(2)-1)*sh*K*.35));
if(st==='tele'){var n=Math.floor(tm*42);T(fr.a.toUpperCase().slice(0,n),W/2,92,VER,'center');n-=fr.a.length;fr.L.forEach(function(l,i){if(n>0)T(l.slice(0,n),14,114+i*13,'#fff','left','PuntoP');n-=l.length});if((tt*3|0)%2)T('DISPARA PARA SEGUIR',W/2,218,'#8d9c97','center');base();return}
if(nv){var x=nv.x,q=(tt*8|0)%2;T('REUNIÓN',x+5,38,ROJ);C(x,40,52,2,ROJ);C(x+6,42,40,1,ROJ);for(var i=0;i<5;i++)C(x+7+i*9,43,2,1+(i+q)%2,ROJ);C(x+22,27,8,2,ROJ);C(x+25,25,2,2,ROJ)}
mu.forEach(function(m){X.drawImage(m.o,m.px*K,m.py*K,44*K,21*K)});ps.forEach(palabra);
if(tacha){var k=cl((.28-tacha.t)/.08,0,1);C(tacha.x,tacha.y,Math.round(tacha.w*k),2,ROJ)}
ti.forEach(function(b){C(b.x-.5,b.y,1,6,ROJ);C(b.x-1.5,b.y+6,3,1,'#ffb3bc')});bo.forEach(function(b){T(b.c,b.x-2+((b.t*9|0)%2),b.y+4,'#fff')});
if((st==='juega'||st==='anuncia'||st==='limpia'||st==='pausa'||st==='panel')&&(na.m<=0))bit(na.r>0?LAP2:LAP,na.x,na.r>0?224:223,VER);
pa.forEach(function(p){if(p.z)T(p.l,p.x,p.y+7,p.c);else if(p.l){X.save();X.translate(p.x*K,p.y*K);X.rotate(p.r+p.w*(1-p.t));X.globalAlpha=Math.min(1,p.t*2);X.font=8*K+'px Punto';X.textAlign='center';X.fillStyle=p.c;X.fillText(p.l,0,3*K);X.restore()}else C(p.x,p.y,1,1,p.c)});
dic.forEach(function(p){X.font=8*K+'px PuntoP';var w=X.measureText(p.s).width/K/2;var x=cl(p.x,w+4,W-w-4);C(x-w-3,p.y-9,Math.round(w*2+6),12,'#03050a');T(p.s,x,p.y,p.c,'center','PuntoP')});
if(st==='anuncia'){var y=164;T(OL[ol].t.toUpperCase(),W/2,y,(tm*6|0)%2?'#fff':VER,'center');if(ol===0||ultima)T(ultima?'AQUÍ LO CIERTO SE APARTA SI LE DAS':'BORRA EL HUMO. LO CIERTO SE QUEDA.',W/2,y+13,'#8d9c97','center','PuntoP')}
if(st==='limpia')T('FILAS SIN HUMO',W/2,120,(tm*8|0)%2?VER:'#fff','center');
if(st==='frase'&&tm>2.2&&(tt*2|0)%2)T('SE ENTIENDE.',W/2,164,VER,'center');
base()}
function base(){C(0,236,W,1,VER);if(pie){X.font=8*K+'px PuntoP';var s=pie.b,w=X.measureText(pie.a+' ').width/K;T(pie.a,8,246,VER,'left','PuntoP');parte(s,W-16-w).slice(0,1).forEach(function(l){T(l+(l.length<s.length?'…':''),8+w,246,'#fff','left','PuntoP')});return}for(var i=0;i<Math.max(0,vid-1);i++)bit(LAP,22+i*17,240,VER);T(String(Math.max(0,vid)),8,248,'#fff')}
/* ---------- entrada ---------- */
function pulsa(a){if(a==='p')return pausa();if(st==='tele'){if(a==='f'||a==='ok')tm=tm<fr.n/42?fr.n/42:99;return}if(st==='frase'){if(tm>2.5&&(a==='f'||a==='ok'))tm=9;return}if(!$('#pa').hidden){var q=$('#pa .g');if((a==='ok'||a==='f')&&q)q.click();else beep(140,.03,{v:.05});return}if(a==='f'&&st==='juega'){if(ti.length<3)dis=0;dispara()}}
entrada({ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'f',ArrowUp:'f',KeyW:'f',KeyX:'f',KeyZ:'f',Enter:'ok',KeyP:'p',Escape:'p'},{l:'l',r:'r',0:'f',1:'f',2:'f',7:'f',9:'p',14:'l',15:'r'},pulsa);silencio($('#mt'));
/* Dedo o ratón sobre la pantalla: el lápiz sigue y dispara solo. */
ap=null;function donde(e){var q=c.getBoundingClientRect();return(e.clientX-q.left)/q.width*W}c.addEventListener('pointerdown',function(e){ac();if(st==='tele'||st==='frase')return pulsa('f');ap=donde(e);try{c.setPointerCapture(e.pointerId)}catch(z){}});c.addEventListener('pointermove',function(e){if(ap!==null)ap=donde(e)});['pointerup','pointercancel'].forEach(function(t){c.addEventListener(t,function(){ap=null})});
window.JUEGO={get s(){return{st:st,ol:ol,n:humos(),pts:pts,vid:vid,cont:cont,demo:demo,fy:fy}},auto:0,plan:plan,oleada:oleada};
addEventListener('resize',mide);mide();(D.fonts&&D.fonts.load?Promise.all([D.fonts.load('8px Punto'),D.fonts.load('8px PuntoP')]):Promise.resolve()).then(function(){oleada(Math.min(1,OL.length-1),1);bucle(paso)});`;

/* Palabrería de folleto. Es un chiste: si alguna apareciera en el portafolio, se descarta sola. */
const HUMO = ['SINERGIA', 'DISRUPTIVO', '360', 'NINJA', 'ROCKSTAR', 'HOLÍSTICO', 'GURÚ', 'PARADIGMA', 'ASAP', 'APALANCAR', 'MINDSET', 'PIVOTAR', 'WIN-WIN', 'CUÁNTICO', 'METAVERSO', 'RESILIENTE', 'EMPODERAR', 'VIRAL', 'DEEP DIVE', 'UNICORNIO', 'BENCHMARK', 'SEAMLESS', 'MOONSHOT', 'TOP', 'VIP', 'PREMIUM', 'INNOVADOR', 'EXPERTO', 'WOW'];
const RISA = { SINERGIA: '¿Y ESO CON QUÉ SE COME?', NINJA: 'NI SE VIO', ROCKSTAR: 'SIN BIS', ASAP: 'PARA AYER', 360: 'QUEDÓ DONDE MISMO', 'WIN-WIN': 'PERDIÓ', RESILIENTE: 'NO TANTO', UNICORNIO: 'NO EXISTÍA', VIRAL: 'YA PASÓ', METAVERSO: '¿TODAVÍA?', 'DEEP DIVE': 'SE AHOGÓ', WOW: 'AH, BUENO' };

/** Parte una palabra en dos renglones por una sílaba cercana a la mitad. */
function mitad(/** @type {string} */ s) {
  const v = /[AEIOUÁÉÍÓÚ]/, m = s.length / 2;
  if (s.length < 7) return [s];
  let b = Math.ceil(m), d = 9;
  for (let i = 2; i < s.length - 1; i++) if (!v.test(s[i]) && v.test(s[i + 1]) && i < 7 && s.length - i < 7 && Math.abs(i - m) < d) { d = Math.abs(i - m); b = i; }
  return [s.slice(0, b), s.slice(b)];
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer & {lector: object}} */
export default {
  slug: 'space-invaders-1978',
  title: 'Space Invaders (1978) — Iván Santander',
  lector: { m: 'over', s: ['#t'], b: 'VOLVER A LA PANTALLA', css: '.cz.ov{background:#05070b!important;color:#e9f4ee;font:16px/1.55 PuntoP,Verdana,sans-serif;z-index:80;padding:26px max(18px,calc(50% - 350px)) 80px}.cz a{color:#5dff8a}.cz h2{font:24px/1.25 Punto,monospace;text-transform:uppercase}.cz h3,.cz h4{font:16px/1.3 Punto,monospace;color:#ff7ae0;text-transform:uppercase}.cz b,.cz strong{font-weight:400;color:#5dff8a}.cz button{font:inherit;background:#5dff8a;color:#04100a;border:0;padding:9px 14px}' },
  render(p) {
    const corto = (/** @type {string} */ n, /** @type {string} */ t) => (t.startsWith(`${n}: `) ? t[n.length + 2].toUpperCase() + t.slice(n.length + 3) : t);
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const dot = (/** @type {string} */ s) => s.replace(/\.$/, '');
    /** @type {<T>(a:T[], n:number)=>T[][]} */ const trozos = (a, n) => { const k = Math.ceil(a.length / n); return Array.from({ length: k }, (_, i) => a.slice(Math.round(i * a.length / k), Math.round((i + 1) * a.length / k))); };
    const fila = (/** @type {string} */ n, /** @type {string} */ t, /** @type {string} */ u) => ({ p: [n.split(' /')[0]], n, t, u });
    /* La frase que presenta el portafolio, en filas de unas 23 letras. */
    const frase = (p.profile.lead.match(/^[^.]+\./) || [p.profile.lead])[0].split(' ');
    /** @type {{p:string[]}[]} */ const versos = []; let v = /** @type {string[]} */ ([]);
    for (const w of frase) { if (v.length && [...v, w].join(' ').length > 19) { versos.push({ p: v }); v = []; } v.push(w); }
    versos.push({ p: v });
    const OL = [
      ...trozos(p.experience.map(e => fila(e.org, `${e.period}. ${dot(e.roles[0].title)}`, '')), 5).map(f => ({ t: p.copy.experienceTitle, f })),
      ...trozos(p.cases.map(c => fila(c.name, c.meta, projectUrl(c))), 5).map(f => ({ t: p.copy.casesTitle, f })),
      ...trozos(p.projects.map(x => fila(x.short, corto(x.short, x.title), projectUrl(x))), 5).map(f => ({ t: p.copy.projectsTitle, f })),
      { t: 'La última frase', f: versos, u: 1 },
    ];
    const todo = JSON.stringify(p).toUpperCase();
    const MUROS = p.waysOfWorking.map(w => mitad(dot(w.title).toUpperCase().split(/[\s,]+/).sort((a, b) => b.length - a.length)[0]));
    const TELE = [...p.waysOfWorking, ...p.leadership].map(w => [dot(w.title), w.desc]);
    const FINAL = `<p class="m">La página quedó clara · %P puntos</p><h2>${esc(p.profile.name)}</h2><p>${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p>` +
      p.stackGroups.map(g => `<p><b>${esc(g.label)}</b> ${esc(g.items.join(', '))}</p>`).join('') + `<p><b>${esc(p.copy.leadershipTitle)}</b> ${p.leadership.map(l => esc(dot(l.title))).join(' · ')}</p><p><b>${esc(p.copy.hobbiesTitle)}</b> ${p.hobbies.map(h => esc(h.title)).join(' · ')}</p>` +
      `<p style="margin-top:16px"><b>${esc(p.copy.contactHeading)}</b> ${esc(p.copy.contactBody)}<br><a href="${esc(p.links.linkedin)}">LinkedIn</a> · <a href="${esc(p.links.github)}">GitHub</a></p><div class="bs"><a class="b g" href="#todo">Ver todo el portafolio</a><button type="button" class="b" data-g="jugar">Jugar otra vez</button></div>`;
    const total = p.experience.length + p.cases.length + p.projects.length;
    const btn = (/** @type {string} */ a, /** @type {string} */ t, /** @type {string} */ l) => `<button type="button" class="b" data-a="${a}" aria-label="${l}">${t}</button>`;
    const regla = '<dl><dt class="hm">SINERGIA</dt><dd>= 80 puntos. Bórrala.</dd><dt class="v">TALONARIA</dt><dd>= es de verdad. Déjala.</dd><dt class="r">REUNIÓN</dt><dd>= ? puntos</dd></dl>'.replace('TALONARIA', esc(p.projects[0].short.toUpperCase()));
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio dentro de una invasión de palabras</h1>
<main id="t">
<aside id="iz" aria-label="Instrucciones"><h3>Tabla de avance</h3>${regla}
<p>La palabrería tiene antenas y dispara. Los nombres de verdad se meten en medio, y tus tiros les rebotan.</p>
<p>Si una fila queda sin humo, su nombre baja a la página.</p>
<p class="q">Flechas para mover, espacio para disparar, P para pausar.</p>
<p class="q">Homenaje a Space Invaders, 1978, sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="#todo">Ver sin jugar</a></p></aside>
<div id="ca"><svg viewBox="0 0 224 256" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="lu" cx=".4" cy=".35"><stop offset="0" stop-color="#6d6480"/><stop offset=".7" stop-color="#3b3552"/><stop offset="1" stop-color="#1d1a30"/></radialGradient></defs><rect width="224" height="256" fill="#070914"/><circle cx="150" cy="118" r="62" fill="url(#lu)"/><g fill="#2a2540"><circle cx="128" cy="98" r="10"/><circle cx="168" cy="132" r="14"/><circle cx="150" cy="84" r="5"/><circle cx="136" cy="142" r="7"/></g><path d="M0 214 28 180l18 14 30-38 22 26 20-14 32 34 24-28 22 20 28-30v92H0Z" fill="#12172b"/><path d="M0 236 34 206l30 16 40-30 34 24 36-14 50 28v26H0Z" fill="#0a0e1c"/></svg>
<canvas id="w" width="672" height="768" role="img" aria-label="Palabras con patas bajan en formación; un lápiz les dispara desde abajo"></canvas></div>
<aside id="de" aria-label="La página"><h3>La página <span id="cu">0</span>/${total}</h3><ul id="li"><li class="q">En blanco. Por ahora.</li></ul></aside>
<p id="ti" hidden>PALABRERÍA</p>
<div id="to">${btn('l', '←', 'Izquierda')}${btn('r', '→', 'Derecha')}${btn('f', 'Borrar', 'Disparar')}</div>
<button type="button" class="b" id="mt" data-si="Sonido" data-no="Mudo" aria-pressed="false"><span>Sonido</span></button>
<section id="pa" aria-label="Mensaje del juego">
<p class="m">${esc(p.profile.name)} · ${esc(p.profile.roleShort)}</p>
<h2>Invasión de palabrería</h2>
<p>Llegaron las palabras de folleto a tapar un portafolio. Bórralas a tiros antes de que toquen la página, y lo que quede en pie será verdad.</p>
${regla}
<div class="bs"><button type="button" class="b g" data-g="jugar">Jugar</button><a class="b" href="#todo">Ver sin jugar</a></div>
<p class="q sm">Homenaje a Space Invaders, 1978, sin relación con la marca. <a href="/versions/">Todas las versiones</a></p>
</section>
<p id="sr" class="vh" aria-live="polite"></p>
</main>
<script>(function(){var OL=${j(OL)},MUROS=${j(MUROS)},TELE=${j(TELE)},HUMO=${j(HUMO.filter(h => !new RegExp(`(^|[^A-ZÁÉÍÓÚÑ])${h}([^A-ZÁÉÍÓÚÑ]|$)`).test(todo)))},RISA=${j(RISA)},FINAL=${j(FINAL)};${SCRIPT}})();</script>`;
  },
};
