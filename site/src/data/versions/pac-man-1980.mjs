// @ts-check
/**
 * Homenaje a «Pac-Man» (1980): laberinto, personaje y enemigos propios. El laberinto se
 * arma con el contenido: cada bloque es un trabajo, un caso, un proyecto o una forma de
 * trabajar, y se enciende cuando se recorre todo su borde; conocer un caso es darle la
 * vuelta completa. Los cuatro enredos son los problemas que resuelven las cuatro formas
 * de trabajar, y esas formas son las cuatro pastillas, cada una con un efecto distinto.
 * El tamaño del laberinto sale de cuántos elementos haya: un proyecto nuevo es otra cuadra.
 * Letra propia, de 5 x 7 puntos.
 */
import { esc, projectUrl } from './_shared.mjs';

const STYLE = `<style>
@font-face{font-family:Bloque;src:url(data:font/woff2;base64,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)}
@font-face{font-family:PuntoP;src:url(data:font/woff2;base64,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)}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
body{--fsr:12px;--fsb:12px;background:#000;color:#fff;font:16px/22px PuntoP,Verdana,sans-serif;overflow:hidden;-webkit-text-size-adjust:none}
#t{position:relative;height:100vh;height:100dvh;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:0 28px;padding:0 24px;background:radial-gradient(at 50% 40%,#0b0b2b,#000 70%)}
#w{display:block;align-self:center;background:#000;touch-action:none;image-rendering:pixelated}
aside{min-width:0;align-self:center;max-height:calc(100dvh - 130px);display:flex;flex-direction:column;gap:12px}#iz{align-items:flex-end}#iz>*{width:min(300px,100%)}#de>*{width:min(310px,100%)}
h2,h3,.t{font:16px/20px Bloque,monospace;text-transform:uppercase}h3{color:#ff5a4d}
.en{list-style:none;display:grid;gap:10px}.en li{display:grid;grid-template-columns:36px 1fr;gap:10px;align-items:center;line-height:18px}.en canvas{width:32px;height:32px;image-rendering:pixelated}.en small{font:inherit;color:#9aa0c8;display:block}
#li{list-style:none;overflow:auto;min-height:0;scrollbar-width:thin;scrollbar-color:#2b39ff #0000}#li li{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#4a4f86}#li li.si{color:#fff}#li li.si:before{content:"● ";color:#ffc21c}#li li:before{content:"· "}
a{color:#7fe3ff;text-underline-offset:3px}a:hover{color:#fff}
.q{color:#9aa0c8}
.b{font:16px/20px Bloque,monospace;text-transform:uppercase;color:#fff;background:#000;border:2px solid #2b39ff;border-radius:8px;min-height:44px;padding:0 14px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}.b:hover,.b.on{background:#2b39ff;color:#fff}.b.g{background:#ffc21c;border-color:#ffc21c;color:#000}.b.g:hover{background:#fff;border-color:#fff}.b:focus-visible,a:focus-visible{outline:3px solid #7fe3ff;outline-offset:2px}
#pa{position:absolute;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:min(600px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;background:#00000fef;border:2px solid #2b39ff;border-radius:14px;box-shadow:inset 0 0 0 3px #000,inset 0 0 0 5px #2b39ff,0 0 80px #000;padding:24px 26px;scrollbar-width:thin;scrollbar-color:#2b39ff #0000}
#pa h2{font-size:24px;line-height:28px;color:#ffc21c;margin-bottom:8px}#pa p{margin:8px 0}#pa ul:not(.en){list-style:none;margin:10px 0}#pa ul:not(.en) li{margin:0 0 7px}#pa li b{font-weight:400;color:#ffc21c}#pa .en{margin:12px 0}
.bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
#mt{position:absolute;right:62px;bottom:12px;z-index:40;min-height:38px;border-color:#22286b;color:#9aa0c8}
#to{display:none}
@media (max-width:1100px) and (min-width:761px){#iz{display:none}#t{grid-template-columns:auto minmax(0,1fr)}}
@media (max-width:760px){body{--fsr:8px;--fsb:8px}#t{display:block;padding:0}#w{margin:0 auto}aside{display:none}
#to{display:grid;position:absolute;left:0;right:0;bottom:6px;margin:auto;width:min(290px,76vw);grid-template-columns:repeat(3,1fr);gap:5px}#to .b{min-height:50px;font-size:24px;padding:0}#to .b:nth-child(1){grid-column:2}#to .b:nth-child(2){grid-column:1}
#mt{right:auto;left:8px;bottom:66px;padding:0 8px;min-height:44px}
#pa{top:8px;transform:translate(-50%,0);max-height:calc(100% - 62px);padding:16px 16px;line-height:19px}#pa h2{font-size:16px;line-height:20px}.en{gap:7px}}
@media (min-width:761px){.sm{display:none}}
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
var W=27,H=0,c=$('#w'),X=c.getContext('2d'),K=3,g,dt,nb,bl,casa,pel,yo,otro,en,nv=0,st='menu',tm=0,pts=0,rec=0,vid=3,wk=0,susto=0,cad=0,pz=0,tt=0,fx=[],sh=0,msg='',mt_=0,ban=null,inve=0,part_=0,escu=0,his=[],quiere=null,demo=1,sir=0,cor=null,tj=0,fin=0,hechos=0;
var CE=['#ff7043','#c98bff','#8fe05a','#f2cf3b'],AZ='#2b39ff',NC=['#ffc21c','#6df0a0','#ff9ad5'],DR=[[0,-1],[-1,0],[0,1],[1,0]];
try{rec=+localStorage.getItem('laberinto-record')||0}catch(e){}
/* ---------- el laberinto sale del contenido ---------- */
function arma(n){var L=NV[n].b,q=L.length-2,mx=NV[n].m,r=Math.max(2,Math.ceil(q/(mx-.3))),fs=[],i,k=0;for(i=0;i<r;i++){var a=Math.floor(q/r)+(i<q%r?1:0);fs.push(a)}
/* se alternan filas largas y cortas para que las calles no coincidan */
fs.sort(function(a,b){return b-a});var f2=[];while(fs.length){f2.push(fs.shift());if(fs.length)f2.push(fs.pop())}f2.splice(Math.ceil(r/2),0,-2);r++;
var h=cl(Math.floor((25-r-1)/r),2,4);H=r*h+r+3;g=[];for(var y=0;y<H;y++){g.push([]);for(var x=0;x<W;x++)g[y].push(x>0&&x<W-1&&y>0&&y<H-1?0:1)}
bl=[];k=0;f2.forEach(function(m,f){var y=2+f*(h+1),ws;if(m===-2){ws=[6,9,6];casa={x:9,y:y,w:9,h:h}}else{var t=W-3-m,b0=Math.floor(t/m),s=t-b0*m;ws=Array(m).fill(b0);for(i=0;s>0;i++){var z=m%2?[m>>1,0,m-1,1,m-2]:[(m>>1)-1,m>>1,0,m-1];ws[z[i%z.length]]++;s--}if(m===4&&f%2){ws[0]--;ws[3]--;ws[1]++;ws[2]++}}
var x=2;ws.forEach(function(w,j){for(var a=0;a<h;a++)for(var b=0;b<w;b++)g[y+a][x+b]=1;if(!(m===-2&&j===1)){var d=L[k++];if(d)bl.push({x:x,y:y,w:w,h:h,d:d,ok:0,t:0,i:k-1})}x+=w+1})});
dt=g.map(function(f){return f.map(function(v){return v?0:1})});nb=0;dt.forEach(function(f){f.forEach(function(v){nb+=v})});
pel=[[1,2],[W-2,2],[1,H-3],[W-2,H-3]].map(function(p,i){dt[p[1]][p[0]]=2;return{x:p[0],y:p[1],i:i,v:1}});
var ty=casa.y+h;g[ty][0]=g[ty][W-1]=0;bl.forEach(function(b){b.r=anillo(b)});etiq=null;mide()}
var etiq;
function anillo(b){var r=[];for(var y=b.y-1;y<=b.y+b.h;y++)for(var x=b.x-1;x<=b.x+b.w;x++)if(y<b.y||y>=b.y+b.h||x<b.x||x>=b.x+b.w)r.push([x,y]);return r}
function libre(x,y){x=(x+W)%W;return g[y]&&g[y][x]===0}
function bfs(x,y,meta){var q=[[x,y]],v={},i=0;v[x+','+y]=null;while(i<q.length){var a=q[i++];if(meta(a[0],a[1])){var r=[a],k=a[0]+','+a[1];while(v[k]){r.unshift(v[k]);k=v[k][0]+','+v[k][1]}return r}for(var d=0;d<4;d++){var o=(a[0]+DR[d][0]+W)%W,e=a[1]+DR[d][1],z=o+','+e;if(libre(o,e)&&!(z in v)){v[z]=a;q.push([o,e])}}}return null}
function pone(){var s=casa.y+casa.h;yo={x:13,y:s,dx:0,dy:0,p:0,m:1,an:0};otro=null;quiere=null;his=[];en=CE.map(function(col,i){return{i:i,c:col,x:13,y:casa.y-1,dx:i%2?1:-1,dy:0,p:0,m:i?1:0,e:[0,2.5,6,10][i]*(nv?.7:1),f:0,o:i*2,cx:[1,W-2,W-2,1][i],cy:[1,1,H-2,H-2][i],px:casa.x+1.5+i*2}});susto=0;inve=0}
/* ---------- partida ---------- */
function nivel(n,dm){nv=n;demo=!!dm;arma(n);pone();hechos=0;lista();st=dm?'juega':'listo';tm=0;msg='';ban=null;fx=[];escu=0;tj=0;if(!dm){cierra();melodia();$('#sr').textContent='Nivel '+(n+1)+': '+NV[n].t}}
function lista(){var u=$('#li');u.innerHTML='';$('#lt').textContent=demo?'El mapa':NV[nv].t;bl.forEach(function(b){var l=D.createElement('li');l.textContent=b.d.o||b.d.n;b.li=l;u.appendChild(l)});cuenta()}
function cuenta(){$('#ln').textContent=demo?'':hechos+' de '+bl.length+' recorridos'}
function melodia(){'g4 b4 d5 b4 e5 - d5 b4 c5 e5 a4 c5 b4 - g4 -'.split(' ').forEach(function(q,i){var N={c:0,d:2,e:4,f:5,g:7,a:9,b:11};if(q==='-')return;var f=440*Math.pow(2,(N[q[0]]-9)/12+(+q[1])-4);beep(f,.11,{e:i*.115,v:.09});if(i%2===0)beep(f/4,.14,{e:i*.115,v:.16,t:'triangle'})})}
function come(e){var x=(Math.round(e.x+e.dx*e.p)+W)%W,y=Math.round(e.y+e.dy*e.p),v=dt[y]&&dt[y][x];if(!v)return;dt[y][x]=0;nb--;if(v===2)pastilla(x,y);else{pts+=10;if(!demo){wk=!wk;beep(wk?300:380,.055,{a:wk?520:240,t:'triangle',v:.17})}yo.an=.12}revisa(x,y);if(nb<=0)gana()}
function revisa(x,y){bl.forEach(function(b){if(b.ok)return;if(b.r.every(function(p){return!(dt[p[1]][p[0]])})){b.ok=1;b.t=1;hechos++;pts+=500;fx.push({t:.9,x:(b.x+b.w/2)*8,y:b.y*8+4,s:'500',c:'#fff',v:-12});for(var i=0;i<26;i++){var p=b.r[R(b.r.length)|0];chispa(p[0]*8+4,p[1]*8+4,NC[nv%3])}
if(!demo){[523,659,784,1047].forEach(function(f,i){beep(f,.09,{e:i*.05,v:.1})});vib(20);msg=(b.d.o||b.d.n)+(b.d.s?': '+b.d.s:'');mt_=7;$('#sr').textContent='Recorrido: '+msg;b.li.className='si';if(b.d.u){b.li.innerHTML='';var a=D.createElement('a');a.href=b.d.u;a.textContent=b.d.n;b.li.appendChild(a)}if(b.d.s)b.li.appendChild(D.createTextNode('  '+b.d.s));b.li.scrollIntoView({block:'nearest'});cuenta()}}})}
function chispa(x,y,c,v){fx.push({x:x,y:y,vx:R(80)-40,vy:R(80)-40,t:.3+R(.4),c:c})}
/* Cada pastilla es una forma de trabajar, con su efecto. */
function pastilla(x,y){var p=pel.filter(function(q){return q.x===x&&q.y===y})[0],w=FT[p.i%FT.length];pts+=50;susto=[9,7.5,6][nv]||6;cad=0;sh=3;en.forEach(function(e){if(e.m<2){e.f=1;if(e.m===0&&e.p>0&&e.p<1)gira(e)}});if(demo)return;pz=.55;ban={t:2.2,a:w.t,b:w.e};$('#sr').textContent=w.t+': '+w.e;beep(110,.5,{a:880,t:'sawtooth',v:.1});ruido(.3,{f:3000,a:200,v:.12});vib(30);
if(w.k==='inv')inve=9;if(w.k==='dos'){otro={x:W-1-yo.x,y:yo.y,dx:-yo.dx,dy:yo.dy,p:yo.p,t:9,an:0}}if(w.k==='esc')escu=1;if(w.k==='par')part_=1}
function parte(d){part_-=d*9;if(part_>0)return;var b=bl.filter(function(q){return!q.ok}).map(function(q){return[q.r.filter(function(p){return dt[p[1]][p[0]]===1}).length?Math.hypot(q.x+q.w/2-yo.x,q.y+q.h/2-yo.y):1e9,q]}).sort(function(a,z){return a[0]-z[0]})[0];if(!parte.b||parte.b.ok)parte.b=parte.n?null:b&&b[0]<1e8?b[1]:null;parte.n=1;if(!parte.b){part_=0;parte.n=0;return}var r=parte.b.r.filter(function(p){return dt[p[1]][p[0]]===1})[0];if(!r){part_=0;parte.n=0;parte.b=null;return}
dt[r[1]][r[0]]=0;nb--;pts+=10;fx.push({x:r[0]*8+4,y:r[1]*8+4,t:.35,c:'#fff',a:1});beep(600+R(300),.03,{v:.06});part_=1;revisa(r[0],r[1]);if(nb<=0)gana()}
function gira(e){e.x=(e.x+e.dx+W)%W;e.y+=e.dy;e.dx=-e.dx;e.dy=-e.dy;e.p=1-e.p}
function gana(){if(demo){nivel((nv+1)%NV.length,1);return}st='gana';tm=0;[392,523,659,784,1047].forEach(function(f,i){beep(f,.12,{e:i*.09,v:.11})})}
function muere(){if(escu){escu=0;var h=his[0]||yo;yo.x=h.x;yo.y=h.y;yo.dx=yo.dy=yo.p=0;pz=.5;en.forEach(function(e){e.q=1.6});ban={t:1.6,a:'VUELTA ATRÁS',b:'Estaba escrito.'};his.forEach(function(q,i){if(i%6===0)fx.push({x:q.x*8+4,y:q.y*8+4,t:.6-i*.002,c:'#7fe3ff',a:1})});beep(900,.35,{a:200,v:.12});beep(200,.3,{a:900,e:.3,v:.12});return}
if(demo){nivel(R(NV.length)|0,1);return}st='muere';tm=0;sh=5;vib(60);beep(700,.9,{a:60,t:'sawtooth',v:.13});beep(500,.25,{a:1200,e:.95,v:.09});vid--}
/* ---------- movimiento ---------- */
function anda(e,v,elige){var n=v/8;if(!e.dx&&!e.dy){elige(e);if(!e.dx&&!e.dy)return}e.p+=n;while(e.p>=1){e.p-=1;e.x=(e.x+e.dx+W)%W;e.y+=e.dy;var a=e.dx,b=e.dy;elige(e);if(!e.dx&&!e.dy){e.p=0;break}}}
function eligeYo(e){if(JUEGO.auto||demo){piensa(e);return}var q=quiere;if(q&&libre(e.x+q[0],e.y+q[1])){e.dx=q[0];e.dy=q[1]}else if(!libre(e.x+e.dx,e.y+e.dy))e.dx=e.dy=0}
function piensa(e){var m=null;DR.forEach(function(d){var x=(e.x+d[0]+W)%W,y=e.y+d[1];if(!libre(x,y))return;var r=bfs(x,y,function(a,b){return dt[b][a]>0}),v=r?-r.length:-99;en.forEach(function(o){if(o.m!==0||o.f)return;var k=bfs(x,y,function(a,b){return a===o.x&&b===o.y||a===o.x+o.dx&&b===o.y+o.dy});if(k&&k.length<7)v-=(7-k.length)*14});if(d[0]===-e.dx&&d[1]===-e.dy)v-=1.5;if(!m||v>m.v)m={v:v,d:d}});if(m){e.dx=m.d[0];e.dy=m.d[1]}}
/* Cuatro caracteres: el que se siente pesado, el que no ve otra salida, el que quiere todo de una y el que ya olvidó. */
function meta(e){if(e.m===2)return[13,casa.y-1];var t=tj%26;if(t<6&&nb>30)return[e.cx,e.cy];var d=Math.hypot(e.x-yo.x,e.y-yo.y);if(e.i===0)return[yo.x,yo.y];if(e.i===1)return[yo.x+yo.dx*4,yo.y+yo.dy*4];if(e.i===2)return[yo.x*2-en[0].x,yo.y*2-en[0].y];return d>7?[yo.x,yo.y]:[e.cx,e.cy]}
function eligeEl(e){var o=[];DR.forEach(function(d){if(d[0]===-e.dx&&d[1]===-e.dy)return;if(libre(e.x+d[0],e.y+d[1]))o.push(d)});if(!o.length)o=[[-e.dx,-e.dy]];if(e.m===2){if(e.x===13&&e.y===casa.y-1){e.m=3;e.t=0;e.dx=e.dy=0;return}var r=bfs(e.x,e.y,function(a,b){return a===13&&b===casa.y-1});if(r&&r[1]){var dx=r[1][0]-e.x;if(Math.abs(dx)>1)dx=-Math.sign(dx);e.dx=dx;e.dy=r[1][1]-e.y;return}}
if(e.f){var k=o[R(o.length)|0];e.dx=k[0];e.dy=k[1];return}var m=meta(e),b=null;o.forEach(function(d){var v=Math.pow(e.x+d[0]-m[0],2)+Math.pow(e.y+d[1]-m[1],2);if(!b||v<b.v)b={v:v,d:d}});e.dx=b.d[0];e.dy=b.d[1];e.me=m}
function velEl(e){if(e.m===2)return 170;if(e.f)return 40;var tn=e.y===casa.y+casa.h&&(e.x<3||e.x>W-4)?.6:1,b=[56,63,69][nv]||69;if(e.i===0)b*=.94+.16*(1-nb/300);if(e.i===2)b*=(tj*1000|0)%5200<1500?1.4:.86;return b*tn}
function juega(d){tj+=d;sir-=d;if(!demo&&sir<=0){sir=susto>0?.22:.46;var u=susto>0?190:140+(1-nb/280)*130;beep(u,sir*.9,{a:u*(susto>0?1.5:1.22),t:'triangle',v:.045});}
if(susto>0){susto-=d;if(susto<=0)en.forEach(function(e){e.f=0})}if(inve>0)inve-=d;if(part_>0)parte(d);
var q=quiere;if(q&&(yo.dx||yo.dy)&&q[0]===-yo.dx&&q[1]===-yo.dy&&yo.p>0)gira(yo);anda(yo,(demo?66:[72,76,80][nv]||80)*d,eligeYo);if(yo.an>0)yo.an-=d;come(yo);if(st!=='juega')return;his.push({x:yo.x,y:yo.y});if(his.length>150)his.shift();
if(otro){otro.x=W-1-yo.x;otro.y=yo.y;otro.dx=-yo.dx;otro.dy=yo.dy;otro.p=yo.p;otro.t-=d;come(otro);if(st!=='juega')return;if(otro.t<=0){for(var i=0;i<12;i++)chispa(otro.x*8+4,otro.y*8+4,'#7fe3ff');otro=null}}
en.forEach(function(e){e.o+=d;if(e.q>0){e.q-=d;return}if(e.m===1){e.e-=d;if(e.e<=0){e.m=4;e.t=0}return}if(e.m===4){e.t+=d;if(e.t>.8){e.m=0;e.x=13;e.y=casa.y-1;e.p=0;e.dx=R(1)<.5?1:-1;e.dy=0;e.f=susto>0&&!e.co?1:0;e.co=0}return}if(e.m===3){e.t+=d;if(e.t>.7){e.m=1;e.e=1;e.f=0;e.co=1}return}
anda(e,velEl(e)*d,eligeEl);if(e.m!==0)return;[yo,otro].forEach(function(j){if(!j||st!=='juega')return;var a=Math.abs(j.x+j.dx*j.p-e.x-e.dx*e.p),b=Math.abs(j.y+j.dy*j.p-e.y-e.dy*e.p);if(a+b>.85)return;if(e.f){e.f=0;e.m=2;cad++;var v=100*Math.pow(2,Math.min(4,cad));pts+=v;pz=demo?0:.45;sh=4;fx.push({t:1,x:(e.x+e.dx*e.p)*8+4,y:e.y*8+2,s:String(v),c:'#7fe3ff',v:-10});for(var i=0;i<16;i++)chispa(e.x*8+4,e.y*8+4,e.c);if(!demo){beep(300,.3,{a:1500,v:.12});vib(25);msg='«'+EN[e.i].n+'»: '+EN[e.i].r;mt_=5}}else if(j===yo)muere()})})}
function paso(d){tt+=d;if(sh>0)sh=Math.max(0,sh-d*14);if(mt_>0)mt_-=d;fx=fx.filter(function(p){p.t-=d;if(p.vx!=null){p.x+=p.vx*d;p.y+=p.vy*d}if(p.v)p.y+=p.v*d;return p.t>0});bl.forEach(function(b){if(b.t>0)b.t-=d});if(ban){ban.t-=d;if(ban.t<=0)ban=null}
if(pz>0)pz-=d;else if(st==='juega')juega(d);else if(st==='listo'){tm+=d;if(tm>2.1)st='juega'}else if(st==='muere'){tm+=d;if(tm>1.9){if(vid<0)perdio();else{pone();st='listo';tm=1}}}else if(st==='gana'){tm+=d;if(tm>2.2)resumen()}else if(st==='corto'){tm+=d;if(tm>6.4)nivel(nv+1)}
if(pts>rec&&!demo){rec=pts}dibuja(d)}
/* ---------- pantallas ---------- */
function panel(h){$('#pa').innerHTML=h;$('#pa').hidden=false;$('#pa').scrollTop=0;caras();var q=$('#pa .g');if(q)q.focus({preventScroll:true})}
function cierra(){$('#pa').hidden=true;if(D.activeElement)D.activeElement.blur()}
function guarda(){try{localStorage.setItem('laberinto-record',rec)}catch(e){}}
function resumen(){st='panel';guarda();var u=nv+1<NV.length;panel('<p class="t" style="color:#7fe3ff">Nivel '+(nv+1)+' completo · '+pts+' puntos</p><h2>'+NV[nv].t+'</h2><ul>'+NV[nv].b.map(function(b){return'<li><b>'+(b.u?'<a href="'+b.u+'">'+b.n+'</a>':b.o||b.n)+'</b> '+(b.l||b.s)+'</li>'}).join('')+'</ul><div class="bs"><button type="button" class="b g" data-g="'+(u?'corto':'final')+'">'+(u?'Siguiente nivel':'Terminar')+'</button></div>')}
function perdio(){st='panel';guarda();panel('<h2>Te enredaron</h2><p>Pasa. Lo que ya recorriste queda recorrido: '+hechos+' de '+bl.length+'.</p><div class="bs"><button type="button" class="b g" data-g="sigue">Seguir donde iba</button><a class="b" href="#todo">Ver sin jugar</a></div>');beep(200,.5,{a:90})}
function final(){st='panel';panel(FINAL.replace('%P',pts));melodia();fin=1}
function corto(){cierra();st='corto';tm=0;'c4 e4 g4 e4 a4 g4 e4 c4 d4 f4 a4 f4 g4 b3 c4 -'.split(' ').forEach(function(q,i){if(q==='-')return;var N={c:0,d:2,e:4,f:5,g:7,a:9,b:11},f=440*Math.pow(2,(N[q[0]]-9)/12+(+q[1])-4);beep(f,.16,{e:i*.36,v:.09,t:'square'});beep(f/2,.1,{e:i*.36+.18,v:.1,t:'triangle'})})}
function pausa(){if((st==='juega'||st==='listo')&&!demo){cor=st;st='pausa';panel('<h2>Pausa</h2><p>Los enredos esperan. Mala suerte.</p><div class="bs"><button type="button" class="b g" data-g="vuelve">Seguir</button><a class="b" href="#todo">Ver sin jugar</a></div>');beep(300,.06)}else if(st==='pausa'){cierra();st=cor;beep(500,.06)}else beep(120,.05)}
var ACC={jugar:function(){if(!demo&&!fin)return;fin=0;pts=0;vid=3;nivel(0)},sigue:function(){vid=2;cierra();pone();st='listo';tm=1},vuelve:pausa,corto:corto,final:final};
D.addEventListener('click',function(e){var q=e.target.closest('[data-g]');if(q){ac();ACC[q.dataset.g]()}});
/* ---------- dibujo ---------- */
var SP={};
function pix(k,w,h,f){if(SP[k])return SP[k];var o=D.createElement('canvas');o.width=w;o.height=h;var x=o.getContext('2d',{willReadFrequently:true});f(x);var m=x.getImageData(0,0,w,h),a=m.data;for(var i=3;i<a.length;i+=4)a[i]=a[i]>105?255:0;x.putImageData(m,0,0);return SP[k]=o}
/* Un enredo: un ovillo con ojos y la punta suelta. */
function ovillo(i,f,dx,dy,miedo,fl){var col=miedo?(fl?'#fff':'#8b93a8'):CE[i],lin=miedo?'#22283a':['#6b1a00','#4a1580','#1d5a06','#6b5200'][i];return pix('o'+[i,f,dx,dy,+miedo,+fl],20,20,function(x){x.strokeStyle=col;x.lineWidth=1.5;x.lineCap='round';
/* la punta suelta va atrás y se sacude */
x.beginPath();var s=dx||-1,w=f%2?1.6:-1.6;x.moveTo(10-s*4,13);x.bezierCurveTo(10-s*7,17+w,10-s*7,10-w,10-s*9,(miedo?16:14)+w);x.stroke();
x.fillStyle=col;x.beginPath();x.arc(10,10,6.6,0,7);x.fill();
/* las vueltas del hilo */
x.strokeStyle=lin;x.lineWidth=1.15;for(var k=0;k<3;k++){x.save();x.translate(10,10);x.rotate(k*1.05+f*.26);x.beginPath();x.ellipse(0,0,6.2,1.2+k*1.5,0,.25,2.9);x.stroke();x.beginPath();x.ellipse(0,-1,5.6,3.6,0,3.5,5.9);x.stroke();x.restore()}
if(miedo){x.fillStyle=lin;x.fillRect(6,7,3,3);x.fillRect(11,7,3,3);x.fillStyle='#fff';x.fillRect(7,8,1,1);x.fillRect(12,8,1,1);return}ojos(x,dx,dy)})}
function ojos(x,dx,dy){x.fillStyle='#0b0b14';x.fillRect(5+dx*2,6+dy*2,10,5);x.fillStyle='#fff';x.fillRect(6+dx*2,7+dy*2,3,3);x.fillRect(11+dx*2,7+dy*2,3,3);x.fillStyle='#0b0b14';x.fillRect(7+dx*3,8+dy*3,1,1);x.fillRect(12+dx*3,8+dy*3,1,1)}
/* La lupa: el lente mira hacia donde va y el mango queda atrás. */
function lupa(dx,dy,f,cl2){if(!dx&&!dy)dx=1;return pix('l'+[dx,dy,f,cl2],28,28,function(x){var ex=dx?-dx:-.7,ey=dy?-dy:.75,L=Math.hypot(ex,ey);ex/=L;ey/=L;x.lineCap='round';x.lineWidth=3.4;x.strokeStyle='#ff9d2e';x.beginPath();x.moveTo(14+ex*7.5,14+ey*7.5);x.lineTo(14+ex*11.5,14+ey*11.5);x.stroke();x.lineWidth=2;x.strokeStyle='#9fb4cc';x.beginPath();x.moveTo(14+ex*5,14+ey*5);x.lineTo(14+ex*7,14+ey*7);x.stroke();
x.fillStyle='#dfe9f5';x.beginPath();x.arc(14,14,6.5,0,7);x.fill();x.fillStyle=cl2?'#3fb8e8':'#2f8fd6';x.beginPath();x.arc(14,14,4.8,0,7);x.fill();x.fillStyle='#8fd8ff';x.fillRect(11,11,2,1);x.fillRect(11,12,1,1);
if(f===3){x.fillStyle='#fff';x.fillRect(11+dx,14+dy,6,1);return}x.fillStyle='#fff';x.beginPath();x.arc(14+dx*1.6,14+dy*1.6,f?3.1:2.3,0,7);x.fill();x.fillStyle='#0b0b14';x.fillRect(13+dx*2,13+dy*2,2,2)})}
function sp(o,x,y){X.drawImage(o,Math.round(x*K-o.width*K/2),Math.round(y*K-o.height*K/2),o.width*K,o.height*K)}
function T(s,x,y,col,al,k,fo){X.font=8*(k||K)+'px '+(fo||'Bloque')+',monospace';X.textAlign=al||'left';X.fillStyle=col;X.fillText(s,Math.round(x*K),Math.round(y*K))}
function C(x,y,w,h,col){X.fillStyle=col;X.fillRect(Math.round(x*K),Math.round(y*K),Math.round(w*K),Math.round(h*K))}
function mide(){var m=innerWidth<761,ah=H*8+42,h=m?innerHeight-168:innerHeight-12,w=m?innerWidth:innerWidth>1100?innerWidth-560:innerWidth-300,e=Math.min(h/ah,w/216),dp=Math.min(3,window.devicePixelRatio||1);if(!m&&e>2)e=Math.floor(e*4)/4;K=Math.max(2,Math.ceil(e*dp));if(K<4)K*=2;c.width=216*K;c.height=ah*K;c.style.width=216*e+'px';c.style.height=ah*e+'px';X.imageSmoothingEnabled=false;etiq=null}
/* El nombre se ajusta al bloque: la letra más grande en la que cabe entero. */
function parteTxt(s,w,k,fo){X.font=8*k+'px '+fo;var o=[],l='';s.split(/(?<=[ -])/).forEach(function(p){if(l&&X.measureText((l+p).trim()).width>w){o.push(l.trim());l=p}else l+=p});o.push(l.trim());return o}
function rotula(){etiq=bl.map(function(b){var w=(b.w*8-7)*K,h=(b.h*8-8)*K,s=b.d.n.toUpperCase().replace(/\.$/,'');for(var k=K;k>1;k--){var L=parteTxt(s,w,k,'PuntoP');if(L.length*9*k-k<=h&&L.every(function(l){return X.measureText(l).width<=w}))break}return{k:k,L:L}})}
function dibuja(d){X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,c.width,c.height);if(st==='corto'){cortoDib();return}
T('1UP',24,9,(tt*3|0)%2||demo?'#fff':'#000','center');T(String(demo?0:pts).padStart(2,'0'),40,18,'#fff','right');T('NIVEL '+(nv+1)+'/'+NV.length,108,9,'#fff','center');T('RÉCORD',186,9,'#fff','center');T(String(rec||0),206,18,'#fff','right');
X.translate(0,22*K);if(sh>0&&!RM)X.translate((R(2)-1)*sh*K*.4|0,(R(2)-1)*sh*K*.4|0);if(!etiq)rotula();
var gl=st==='gana'&&(tm*5|0)%2,az=gl?'#fff':AZ,ty=casa.y+casa.h,y,x;
/* muro de afuera, con la salida lateral */
[[3,3,210,1],[3,H*8-4,210,1],[1,1,214,1],[1,H*8-2,214,1]].forEach(function(r){C(r[0],r[1],r[2],r[3],az)});[[1,1],[3,3],[212,3],[214,1]].forEach(function(r){var a=r[1],b=H*8-r[1];C(r[0],a,1,ty*8-a-2+(a===1?-2:0)+2,az);C(r[0],(ty+1)*8+(a===1?2:0),1,b-(ty+1)*8-(a===1?2:0),az)});C(0,ty*8-1,4,1,az);C(212,ty*8-1,4,1,az);C(0,ty*8+8,4,1,az);C(212,ty*8+8,4,1,az);
/* cuadras */
bl.forEach(function(b,i){var l=b.x*8+2,t=b.y*8+2,w=b.w*8-4,h=b.h*8-4,co=NC[nv%3],e=etiq[i],on=b.ok&&!(b.t>0&&(b.t*12|0)%2);if(on)marco(l,t,w,h,co,1);else{C(l+1,t+1,w-2,h-2,b.ok?'#fff':'#04051c');marco(l,t,w,h,gl?'#fff':AZ);b.r.forEach(function(p){if(dt[p[1]][p[0]])return;var a=Math.max(p[0]*8,l+1),z=Math.min(p[0]*8+8,l+w-1),q=Math.max(p[1]*8,t+1),r=Math.min(p[1]*8+8,t+h-1);if(p[1]<b.y&&z>a)C(a,t,z-a,1,co);else if(p[1]>=b.y+b.h&&z>a)C(a,t+h-1,z-a,1,co);else if(p[0]<b.x&&r>q)C(l,q,1,r-q,co);else if(p[0]>=b.x+b.w&&r>q)C(l+w-1,q,1,r-q,co)})}
var n=e.L.length;e.L.forEach(function(s,j){X.font=8*e.k+'px PuntoP';X.textAlign='left';X.fillStyle=b.ok?'#0a0a12':'#8d96ff';X.fillText(s,Math.round((b.x+b.w/2)*8*K-X.measureText(s).width/2),Math.round((b.y+b.h/2)*8*K-(n*9*e.k-e.k)/2+j*9*e.k+7*e.k))})});
/* la casa: de una reunión salen todos los enredos */
var hx=casa.x*8+2,hy=casa.y*8+2,hw=casa.w*8-4,hh=casa.h*8-4;marco(hx,hy,hw,hh,az);marco(hx+2,hy+2,hw-4,hh-4,az);C(13*8-4,hy,16,3,'#000');C(13*8-4,hy+1,16,1,'#ff9ad5');var kr=Math.max(1,Math.round(K*.67));X.font=8*kr+'px PuntoP';X.textAlign='center';X.fillStyle='#ff9ad5';X.fillText('REUNIÓN',108*K,Math.round((hy+hh-5)*K));
for(y=0;y<H;y++)for(x=0;x<W;x++){if(dt[y][x]===1)C(x*8+3,y*8+3,2,2,'#ffb8ae')}pel.forEach(function(p){if(!dt[p.y][p.x])return;if((tt*4|0)%2||RM){sp(pix('pe',10,10,function(q){q.fillStyle='#ffb8ae';q.beginPath();q.arc(5,5,4,0,7);q.fill()}),p.x*8+4,p.y*8+4)}});
/* inventario: se ve hacia dónde va cada enredo */
if(inve>0)en.forEach(function(e){if(e.m!==0||e.f)return;var a=meta(e),r=bfs(e.x,e.y,function(x,y){return Math.abs(x-cl(a[0],1,W-2))+Math.abs(y-cl(a[1],1,H-2))<2});if(r)r.slice(1).forEach(function(p,i){if((i+(tt*8|0))%2)C(p[0]*8+3+e.i%2*2-1,p[1]*8+3+(e.i>>1)*2-1,2,2,e.c)})});
if(st!=='muere'&&st!=='gana'||st==='muere'&&tm<.35)en.forEach(function(e){var px=(e.x+e.dx*e.p)*8+4,py=(e.y+e.dy*e.p)*8+4,f=(e.o*8|0)%4;if(e.m===1){px=108-18+e.i*12;py=hy+hh/2-3+Math.sin(e.o*6)*1.5}if(e.m===4){var k=cl(e.t/.8,0,1),sx=108-18+e.i*12;px=k<.5?sx+(108-sx)*k*2:108;py=k<.5?hy+hh/2-3:hy+hh/2-3+(casa.y*8-4-hy-hh/2+3)*(k-.5)*2}if(e.m===3){px=108;py=casa.y*8-4+(hh/2+6)*cl(e.t/.7,0,1)}
if(e.m>=2&&e.m<4){C(px-3-e.dx*2,py-1,7,1,e.c);sp(pix('oj'+e.dx+e.dy,20,20,function(q){ojos(q,e.dx,e.dy)}),px,py-1);return}if(e.q>0)px+=R(1)-.5;sp(ovillo(e.i,f,e.dx,e.dy,!!e.f,e.f&&susto<2&&(susto*6|0)%2===0),px,py)});
if(st==='muere'){var k=cl((tm-.35)/1.1,0,1),px=(yo.x+yo.dx*yo.p)*8+4,py=(yo.y+yo.dy*yo.p)*8+4;if(tm<.35)sp(lupa(yo.dx,yo.dy,3,0),px,py);else if(k<1){X.save();X.translate(px*K,py*K);X.rotate(k*k*14);X.scale(1-k,1-k);var o=lupa(yo.dx,yo.dy,3,0);X.drawImage(o,-14*K,-14*K,28*K,28*K);X.restore();if(R(1)<.5)chispa(px,py,'#bff1ff')}}
else if(yo)[otro,yo].forEach(function(j){if(!j)return;if(j===otro&&otro.t<2&&(otro.t*8|0)%2)return;var px=(j.x+j.dx*j.p)*8+4,py=(j.y+j.dy*j.p)*8+4;if(j===yo&&escu){X.strokeStyle='#ffc21c';X.lineWidth=K;X.setLineDash([3*K,3*K]);X.lineDashOffset=-tt*12*K;X.beginPath();X.arc(px*K,py*K,9.5*K,0,7);X.stroke();X.setLineDash([])}sp(lupa(j.dx||0,j.dy||0,(tt%3.2)<.12?3:yo.an>0?1:0,j===otro?1:0),px,py)});
fx.forEach(function(p){if(p.s)T(p.s,p.x,p.y,p.c,'center',Math.max(2,Math.round(K*.8)),'PuntoP');else if(p.a){var r=6*(1-p.t/.6);C(p.x-r,p.y-1,2*r,1,p.c);C(p.x-1,p.y-r,1,2*r,p.c)}else C(p.x-.5,p.y-.5,1.5,1.5,p.c)});
if(st==='listo'){cartel(casa.y*8-30,24);var bk=Math.max(1,Math.round(K*.75));T(NV[nv].t.toUpperCase(),108,casa.y*8-19,NC[nv%3],'center',bk);T('¡LISTO!',108,casa.y*8-9,'#fff','center')}
if(ban){var by=yo&&yo.y>casa.y+1?Math.max(8,(casa.y-5)*8):(casa.y+casa.h+2)*8;cartel(by,28);var bw=Math.max(1,Math.round(K*.67));T(ban.a.toUpperCase(),108,by+12,(tt*8|0)%2?'#ffc21c':'#fff','center',X.font&&ban.a.length>22?bw:Math.min(K,Math.round(K*.8)));T(ban.b,108,by+23,'#fff','center',bw,'PuntoP')}
X.setTransform(1,0,0,1,0,0);var py2=22+H*8;for(var i=0;i<Math.max(0,vid);i++)sp(lupa(1,0,0,0),12+i*17,py2+10);
if(mt_>0&&msg){var kk=Math.max(1,Math.round(K*.7)),L=parteTxt(msg,(216-66)*K,kk,'PuntoP').slice(0,2);L.forEach(function(l,i){T(l,62,py2+9+i*8,'#fff','left',kk,'PuntoP')})}}
function cartel(y,h){C(6,y,204,h,'#000e');X.globalAlpha=.86;C(6,y,204,h,'#000');X.globalAlpha=1;C(6,y,204,1,AZ);C(6,y+h-1,204,1,AZ)}
function marco(l,t,w,h,co,fu){if(fu){C(l+1,t,w-2,h,co);C(l,t+1,w,h-2,co);return}C(l+1,t,w-2,1,co);C(l+1,t+h-1,w-2,1,co);C(l,t+1,1,h-2,co);C(l+w-1,t+1,1,h-2,co)}
/* Entreacto: el enredo gigante persigue a la lupa; de vuelta, ella lo va desenredando. */
function cortoDib(){var y=(H*8+42)/2,x,i;if(tm<2.9){x=-60+tm*110;gigante(x-34,y,18);sp(lupa(1,0,(tm*8|0)%2,0),x+14,y+8);T('SI EL SISTEMA CRECE MÁS QUE EL EQUIPO...',108,y-50,'#fff','center',Math.max(1,Math.round(K*.67)),'PuntoP')}else{x=250-(tm-3.1)*95;var r=cl(19-(tm-3.1)*5.6,3,19);gigante(x-26,y+18-r,r);C(x+8,y+15,Math.max(0,216-x),2,CE[nv%4]);sp(lupa(-1,0,(tm*8|0)%2,0),x+10,y+8);T('...SE SIMPLIFICA, SIN FRENAR ENTREGAS.',108,y-50,'#ffc21c','center',Math.max(1,Math.round(K*.67)),'PuntoP')}}
function gigante(x,y,r){var o=ovillo(nv%4,(tm*9|0)%4,tm<2.9?1:-1,0,tm>2.9,0),s=r*2.6*K;X.drawImage(o,Math.round(x*K-s/2),Math.round(y*K-s/2),s,s)}
function caras(){[].forEach.call(D.querySelectorAll('canvas[data-e]'),function(q){q.width=q.height=20;q.getContext('2d').drawImage(ovillo(+q.dataset.e,0,1,0,false,false),0,0)})}
/* ---------- entrada ---------- */
var DK={u:[0,-1],l:[-1,0],d:[0,1],r:[1,0]};
function pulsa(a){if(a==='p')return pausa();if(st==='corto'){tm=Math.max(tm,6.5);return}if(!$('#pa').hidden){var q=$('#pa .g');if(a==='ok'&&q)q.click();else beep(140,.03,{v:.05});return}if(DK[a]){quiere=DK[a];beep(90,.01,{v:.02})}else if(a==='ok'&&st==='listo')tm=9}
entrada({ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'d',Space:'ok',Enter:'ok',KeyP:'p',Escape:'p'},{l:'l',r:'r',u:'u',d:'d',0:'ok',9:'p',12:'u',13:'d',14:'l',15:'r'},pulsa);silencio($('#mt'));
/* Dedo: deslizar en cualquier parte del laberinto; tocar una cuadra encendida la abre. */
var td=null;c.addEventListener('pointerdown',function(e){ac();td={x:e.clientX,y:e.clientY,m:0}});c.addEventListener('pointermove',function(e){if(!td||!e.buttons&&e.pointerType==='mouse')return;var x=e.clientX-td.x,y=e.clientY-td.y;if(Math.abs(x)+Math.abs(y)>22){pulsa(Math.abs(x)>Math.abs(y)?x>0?'r':'l':y>0?'d':'u');td={x:e.clientX,y:e.clientY,m:1}}});c.addEventListener('pointerup',function(){});
c.addEventListener('click',function(e){if(td&&td.m||demo)return;var q=c.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*216/8,y=((e.clientY-q.top)/q.height*(H*8+42)-22)/8;bl.forEach(function(b){if(b.ok&&b.d.u&&x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)location.hash=b.d.u})});
window.JUEGO={get s(){return{st:st,nv:nv,nb:nb,hechos:hechos,de:bl.length,pts:pts,vid:vid,demo:demo,yo:yo&&[yo.x,yo.y],tj:tj}},auto:0,nivel:nivel,plan:function(){var e={x:yo.x,y:yo.y,dx:yo.dx,dy:yo.dy};if(yo.p>.3){e.x+=yo.dx;e.y+=yo.dy}piensa(e);return e.dx<0?'ArrowLeft':e.dx>0?'ArrowRight':e.dy<0?'ArrowUp':'ArrowDown'},limpia:function(n){for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(dt[y][x]===1&&nb>n){dt[y][x]=0;nb--;revisa(x,y)}},pastilla:function(i){var p=pel[i];pastilla(p.x,p.y)}};
addEventListener('resize',mide);(D.fonts&&D.fonts.load?Promise.all([D.fonts.load('8px Bloque'),D.fonts.load('8px PuntoP')]):Promise.resolve()).then(function(){nivel(Math.min(1,NV.length-1),1);caras();bucle(paso)});`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer & {lector: object}} */
export default {
  slug: 'pac-man-1980',
  title: 'Pac-Man (1980) — Iván Santander',
  lector: { m: 'over', s: ['#t'], b: 'VOLVER AL LABERINTO', css: '.cz.ov{background:#00000c!important;color:#fff;font:16px/1.55 PuntoP,Verdana,sans-serif;z-index:80;padding:26px max(18px,calc(50% - 350px)) 80px}.cz a{color:#7fe3ff}.cz h2{font:24px/1.25 Bloque,monospace;color:#ffc21c;text-transform:uppercase}.cz h3,.cz h4{font:16px/1.3 Bloque,monospace;color:#ff9ad5;text-transform:uppercase}.cz b,.cz strong{font-weight:400;color:#ffc21c}.cz button{font:inherit;background:#ffc21c;color:#000;border:0;border-radius:8px;padding:9px 14px}' },
  render(p) {
    const corto = (/** @type {string} */ n, /** @type {string} */ t) => (t.startsWith(`${n}: `) ? t[n.length + 2].toUpperCase() + t.slice(n.length + 3) : t);
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const dot = (/** @type {string} */ s) => esc(s.replace(/\.$/, ''));
    /* n: nombre en la cuadra; s: frase corta; l: texto del resumen; u: caso completo. */
    const NV = [
      { t: p.copy.casesTitle, m: 3, b: [
        ...p.experience.map(e => ({ n: esc(`${e.org.split(' /')[0]} ${(e.period.match(/\d{4}/) || [''])[0]}`.trim()), o: esc(e.org), s: esc(e.period), l: `<span class="q">${esc(e.period)}</span><br>${e.roles.map(r => `${dot(r.title)}. <span class="q">${esc(r.desc)}</span>`).join('<br>')}` })),
        ...p.cases.map(c => ({ n: esc(c.name), s: esc(c.meta), u: projectUrl(c), l: `<span class="q">${esc(c.description)}</span>` })),
      ] },
      { t: p.copy.projectsTitle, m: 4, b: p.projects.map(x => ({ n: esc(x.short), s: esc(corto(x.short, x.title)), u: projectUrl(x) })) },
      { t: p.copy.waysTitle, m: 3, b: [...p.waysOfWorking, ...p.leadership].map(w => ({ n: dot(w.title), s: '', l: `<span class="q">${esc(w.desc)}</span>` }))
        .concat(p.stackGroups.map(g => ({ n: `Stack: ${esc(g.label)}`, s: esc(g.items.join(', ')), l: `<span class="q">${esc(g.items.join(', '))}</span>` })), p.hobbies.map(h => ({ n: dot(h.title), s: '', l: `<span class="q">${esc(h.desc)}</span>` }))) },
    ];
    const kinds = /** @type {[RegExp,string,string,string,string][]} */([
      [/inventario/i, 'inv', 'Ahora ves para dónde va cada enredo.', 'Se siente pesado', 'lento, pero siempre detrás'],
      [/opciones/i, 'dos', 'Sale un doble tuyo, en espejo.', 'No hay de otra', 'se te adelanta'],
      [/partes/i, 'par', 'La cuadra más cercana se recorre sola.', 'Todo de una', 'arranca a toda y se cansa'],
      [/escrito/i, 'esc', 'Si te agarran, vuelves unos pasos atrás.', '¿Eso quién lo decidió?', 'te persigue y se le olvida'],
    ]);
    const FT = p.waysOfWorking.map((w, i) => { const k = kinds.find(q => q[0].test(w.title)) || kinds[i % kinds.length]; return { t: w.title.replace(/\.$/, ''), k: k[1], e: k[2], en: k[3], h: k[4] }; });
    const EN = kinds.map((k, i) => ({ n: k[3], h: k[4], r: (FT.find(f => f.k === k[1]) || FT[i % FT.length]).t.toLowerCase() + '.' }));
    const caras = EN.map((e, i) => `<li><canvas data-e="${i}" width="20" height="20" aria-hidden="true"></canvas><span>«${esc(e.n)}»<small>${esc(e.h)}</small></span></li>`).join('');
    const FINAL = `<p class="t" style="color:#7fe3ff">Los tres mapas, completos · %P puntos</p><h2>${esc(p.profile.name)}</h2><p>${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p><p class="q">${p.facts.map(f => `${esc(f.k)}: ${esc(f.v)}`).join('<br>')}</p>` +
      `<p class="t" style="color:#ff9ad5;margin-top:14px">${esc(p.copy.contactHeading)}</p><p>${esc(p.copy.contactBody)}</p><p><a href="${esc(p.links.linkedin)}">LinkedIn</a> · <a href="${esc(p.links.github)}">GitHub</a></p><div class="bs"><a class="b g" href="#todo">Ver todo el portafolio</a><button type="button" class="b" data-g="jugar">Jugar otra vez</button></div>`;
    const btn = (/** @type {string} */ a, /** @type {string} */ t, /** @type {string} */ l) => `<button type="button" class="b" data-a="${a}" aria-label="${l}">${t}</button>`;
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio dentro de un laberinto de 1980</h1>
<main id="t">
<aside id="iz" aria-label="Personajes"><h3>Personaje / Apodo</h3><ul class="en">${caras}</ul>
<p class="q">Dale la vuelta completa a una cuadra y se enciende. Las cuatro pastillas son formas de trabajar: cada una hace algo distinto.</p>
<p class="q">Flechas para andar, P para pausar.</p>
<p class="q">Homenaje a Pac-Man, 1980, sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="#todo">Ver sin jugar</a></p></aside>
<canvas id="w" width="648" height="768" role="img" aria-label="Laberinto: cada cuadra lleva el nombre de un trabajo, un proyecto o una forma de trabajar"></canvas>
<aside id="de" aria-label="Lo recorrido"><h3 id="lt">El mapa</h3><p id="ln" class="q"></p><ul id="li"></ul></aside>
<div id="to">${btn('u', '↑', 'Arriba')}${btn('l', '←', 'Izquierda')}${btn('d', '↓', 'Abajo')}${btn('r', '→', 'Derecha')}</div>
<button type="button" class="b" id="mt" data-si="Sonido" data-no="Mudo" aria-label="Sonido" aria-pressed="false"><span>Sonido</span></button>
<section id="pa" aria-label="Mensaje del juego">
<p class="t" style="color:#7fe3ff">${esc(p.profile.name)} presenta</p>
<h2>Darle la vuelta</h2>
<p>Cada cuadra del mapa es un trabajo o un proyecto. Recorre todo su borde y se enciende: así se conoce un caso, no por encima.</p>
<ul class="en">${caras}</ul>
<div class="bs"><button type="button" class="b g" data-g="jugar">Jugar</button><a class="b" href="#todo">Ver sin jugar</a></div>
<p class="q sm">Homenaje a Pac-Man, 1980, sin relación con la marca. <a href="/versions/">Todas las versiones</a></p>
</section>
<p id="sr" class="vh" aria-live="polite"></p>
</main>
<script>(function(){var NV=${j(NV)},FT=${j(FT)},EN=${j(EN)},FINAL=${j(FINAL)};${SCRIPT}})();</script>`;
  },
};
