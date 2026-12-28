// @ts-check
/**
 * «Tetris» (1984) como se vio por primera vez: texto verde en un terminal, piezas de
 * corchetes y las teclas explicadas en la pantalla. Cada etapa es un trabajo de la
 * trayectoria: llega un sistema viejo y hay que simplificarlo sin que se caiga.
 * Las cuatro formas de trabajar son mecánicas: inventario (huecos marcados), dos
 * opciones con su costo (se elige entre dos piezas), migración por partes (la pieza
 * absorbe lo viejo que toca) y decisiones por escrito (registro con vuelta atrás).
 * Una línea completa deja de ser ruido y se convierte en el nombre de un proyecto.
 * La letra es propia, de 5 x 7 puntos.
 */
import { esc, projectUrl } from './_shared.mjs';

const STYLE = `<style>
@font-face{font-family:Punto;src:url(data:font/woff2;base64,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)}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
html,body{height:100%}
body{--fsr:12px;--fsb:12px;--v:#8dffa6;--m:#46c065;--o:#2b7a40;background:#07100a;color:var(--v);font:16px/20px Punto,"Courier New",monospace;overflow:hidden;-webkit-text-size-adjust:none}
#t{position:relative;height:100vh;height:100dvh;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:0 34px;padding:22px 26px;background:radial-gradient(at 50% 45%,#0b2413,#050d07 75%);overflow:hidden}
#t:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0003 2px 4px);z-index:60}
#w{align-self:center;display:block;touch-action:none}
aside{min-width:0;align-self:center;height:100%;max-height:660px;display:flex;flex-direction:column;gap:14px}
#iz{align-items:flex-end}#iz>*{width:276px}#de>*{width:min(300px,100%)}
dl{display:grid;grid-template-columns:auto 1fr;gap:0 10px}dd{text-align:right}dl b{font-weight:400}
pre{font:inherit;white-space:pre}
h2,h3{font:inherit;color:var(--m)}h3:after{content:" --------------------------------";color:var(--o)}h3{overflow:hidden;white-space:nowrap}
.op{display:grid;grid-template-columns:1fr 1fr;gap:10px}.op div{border:1px dashed var(--o);padding:6px 4px 6px 8px;min-width:0;overflow:hidden}.op .ya{border:1px solid var(--v)}.op pre{height:40px;margin:4px 0}.op small{font:inherit;display:block;color:var(--m);white-space:nowrap}
#rg{color:var(--m);white-space:pre;height:100px;overflow:hidden}#rg s{color:var(--o)}
#ay{color:var(--m);white-space:pre}
#en{list-style:none;overflow:auto;min-height:0;scrollbar-width:thin;scrollbar-color:var(--o) #0000}#en li{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
a{color:var(--v);text-underline-offset:3px;text-decoration-color:var(--o)}a:hover{background:var(--v);color:#06120a}
#en .nu a:not(:hover){color:inherit}#en .nu{animation:nu 1.2s steps(6)}@keyframes nu{0%,50%{background:var(--v);color:#06120a}}
#cf{white-space:normal;color:var(--o)}
.b{font:inherit;color:var(--v);background:#0a1f11;border:1px solid var(--m);min-height:44px;padding:0 14px;cursor:pointer;text-transform:uppercase;touch-action:manipulation;user-select:none;-webkit-user-select:none}.b:hover,.b.on{background:var(--v);color:#06120a}.b:focus-visible,a:focus-visible{outline:2px solid #fff;outline-offset:2px}
.b.g{background:var(--v);color:#06120a}.b.g:hover{background:#fff}
#pa{position:absolute;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto;background:#06120af2;border:2px solid var(--v);box-shadow:0 0 0 6px #06120a,0 0 60px #2bff6a26;padding:22px 26px}
#pa h2{color:var(--v);font-size:24px;line-height:30px;text-transform:uppercase}#pa p{margin:10px 0}#pa .q{color:var(--m)}#pa ul{list-style:none;margin:8px 0}#pa li{padding-left:20px;position:relative;margin:4px 0}#pa li:before{content:">";position:absolute;left:0;color:var(--m)}
#pa .n{border:1px dashed var(--m);padding:10px 12px}#pa .n b{font-weight:400;background:var(--v);color:#06120a;padding:0 4px}
@media (min-width:1100px){#pa.lado{left:20px;transform:translate(0,-50%);width:min(400px,calc(50% - 246px));padding:18px 20px}#t:has(#pa.lado:not([hidden])) #iz{visibility:hidden}}
.bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
#mt{position:absolute;z-index:40;right:60px;bottom:12px;min-height:38px;border-color:var(--o);color:var(--m)}
#to,#mv{display:none}
@media (max-width:1020px) and (min-width:761px){#t{gap:0 16px;padding:14px}#iz>*{width:220px}#iz .op{grid-template-columns:1fr}#ay{display:none}}
@media (max-width:760px){
body{--fsb:calc(100dvh - 48px);--fsr:8px;font-size:16px}
#t{grid-template-columns:auto minmax(0,1fr);grid-template-rows:42px minmax(0,1fr) auto;gap:4px 8px;padding:6px 8px 8px}
#mt{top:4px;bottom:auto;right:54px;min-height:38px;padding:0 8px}
#mv{display:block;grid-column:1/-1;padding:9px 0 0 2px;white-space:nowrap}
#w{grid-column:1;grid-row:2;align-self:start}#iz{grid-column:2;grid-row:2;height:auto;align-self:start;gap:8px;font-size:12px;line-height:16px}#iz>*{width:100%}
#iz .op{grid-template-columns:1fr;gap:6px}.op pre{height:32px}#iz dl{display:block}#iz dd{text-align:left;color:var(--v)}#iz dt{color:var(--m)}#ay,#rg,#iz h3{display:none}
#de{display:none}#de.ve{display:flex;position:absolute;inset:8px;z-index:45;background:#06120a;border:2px solid var(--v);padding:14px;height:auto;max-height:none}#de>*{width:100%}
#to{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#to .b{padding:0;font-size:16px;min-height:46px}
#pa{top:52px;transform:translate(-50%,0);max-height:calc(100% - 58px);padding:14px;font-size:16px;line-height:19px}#pa h2{font-size:16px;line-height:22px}#pa p{margin:8px 0}
}
@media (min-width:761px){.sm{display:none}}
@media (prefers-reduced-motion:reduce){#en .nu a:not(:hover){color:inherit}#en .nu{animation:none}}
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
var W=10,H=20,c=$('#w'),X=c.getContext('2d'),K=3,b,st='menu',et=0,t0=0,tt=0,cur,alt,cola=[],nx=0,ny=0,cae=0,lock=0,log=[],snaps=[],vuelve=0,num=0,lin=0,des=0,ent=0,pend=[],fila=null,part=[],sh=0,shx=0,das=0,crece=0,crN=0,inv=1,abs_=[],demo=1,pl=null,flash=0,tec=[],bajo=0,cost=[0,0],atras=0,reint=0;
var TV='#8dffa6',TM='#46c065',TO='#245f35',BG='#06120a';
/* Las siete piezas, en sus cuatro giros. */
var P=['0000111100000000','0110011000000000','0100111000000000','0110110000000000','1100011000000000','1000111000000000','0010111000000000'].map(function(s,k){var n=k===0?4:k===1?4:3,g=[];for(var y=0;y<4;y++)for(var x=0;x<4;x++)if(s[y*4+x]==='1')g.push([x,y]);var r=[g];for(var i=1;i<4;i++)r.push(k===1?g:r[i-1].map(function(p){return[n-1-p[1],p[0]]}));return r});
function nuevo(){if(!cola.length){cola=[0,1,2,3,4,5,6];for(var i=6;i>0;i--){var j=R(i+1)|0,q=cola[i];cola[i]=cola[j];cola[j]=q}}var k=cola.pop();return{k:k,r:0,n:tec.length?tec[(num+cola.length*3+R(3)|0)%tec.length]:''}}
function vacio(){return Array.from({length:H},function(){return Array(W).fill(0)})}
function choca(p,r,x,y,B){B=B||b;return P[p.k][r].some(function(q){var a=x+q[0],o=y+q[1];return a<0||a>=W||o>=H||o>=0&&B[o][a]})}
function fondo(p,r,x,y,B){while(!choca(p,r,x,y+1,B))y++;return y}
function huecos(B){var n=0;for(var x=0;x<W;x++){var s=0;for(var y=0;y<H;y++){if(B[y][x])s=1;else if(s)n++}}return n}
function prueba(p,r,x,B){var y=-2;if(choca(p,r,x,y,B))return null;y=fondo(p,r,x,y,B);var C=B.map(function(f){return f.slice()});P[p.k][r].forEach(function(q){if(y+q[1]>=0)C[y+q[1]][x+q[0]]=1});var l=0;C=C.filter(function(f){if(f.every(Boolean)){l++;return false}return true});while(C.length<H)C.unshift(Array(W).fill(0));return{h:huecos(C)-huecos(B),l:l,y:y,B:C}}
/* El costo de las dos opciones, calculado de verdad donde está la pieza. */
function costos(){if(!cur)return;var B=b,m;function f(r){return!r?'':r.l?'GANA '+r.l:r.h>0?'COSTO '+r.h:r.h<0?'DESTAPA '+-r.h:'SIN COSTO'}
var a=prueba(cur,cur.r,nx,B),z=null;alt.br=0;for(var r=0;r<4;r++){m=prueba(alt,r,cl(nx,-1,W-2),B);if(m&&(!z||m.h*3-m.l*5+(H-m.y)*.2<z.h*3-z.l*5+(H-z.y)*.2)){z=m;alt.br=r}}
cost=[f(a),f(z)];$('#oa').textContent=dib(cur);$('#ob').textContent=dib(alt);$('#ca').textContent=cost[0];$('#cb').textContent=cost[1];$('#na').textContent=(cur.n||'').toUpperCase();$('#nb').textContent=(alt.n||'').toUpperCase()}
function dib(p){var o='';for(var y=p.k===0?1:0;y<(p.k===0?2:2);y++){for(var x=0;x<4;x++)o+=P[p.k][0].some(function(q){return q[0]===x&&q[1]===y})?'[]':'  ';o+='\n'}return o}
/* En una tira de tres o cuatro cubos cabe el nombre de la tecnología. */
function letras(p,r){var g=P[p.k][r],m={};g.forEach(function(q){m[q]='[]'});for(var y=0;y<4;y++){var f=g.filter(function(q){return q[1]===y}).sort(function(a,z){return a[0]-z[0]});if(f.length>2){var s=(p.n||'').toUpperCase(),w=f.length*2-2;if(s&&s.length<=w){s=s.padStart((w+s.length)>>1).padEnd(w);s='['+s+']';f.forEach(function(q,i){m[q]=s.substr(i*2,2)})}}}return m}
function apunta(s){log.push(s);log=log.slice(-5);$('#rg').innerHTML=log.join('\n')}
function ponA(){cur=alt||nuevo();alt=nuevo();sale()}
function sale(){nx=3;ny=-1;cae=0;lock=0;cur.r=0;if(choca(cur,0,nx,ny)){ny=-2;if(choca(cur,0,nx,ny))return cayo()}costos()}
function vel(){return Math.max(.17,.72-.09*et-.004*num)}
function cambia(){if(st!=='juega')return no();var q=cur;var r=alt.br||0,x=nx,o=[0,1,-1,2,-2];for(var i=0;i<o.length;i++)if(!choca(alt,r,x+o[i],ny)){cur=alt;cur.r=r;nx=x+o[i];alt=q;alt.r=0;beep(520,.05);beep(780,.06,{e:.05});flash=.12;costos();return}no()}
function no(){beep(110,.07,{v:.08})}
function gira(){if(st!=='juega')return no();var r=(cur.r+1)%4,o=[[0,0],[-1,0],[1,0],[0,-1],[-2,0],[2,0],[-1,-1],[1,-1]];for(var i=0;i<o.length;i++)if(!choca(cur,r,nx+o[i][0],ny+o[i][1])){cur.r=r;nx+=o[i][0];ny+=o[i][1];lock=0;beep(660,.03,{v:.07});costos();return}no()}
function mueve(d){if(!choca(cur,cur.r,nx+d,ny)){nx+=d;lock=0;beep(330,.018,{v:.06});costos();return 1}return 0}
function suelta(){if(st!=='juega')return no();var y=fondo(cur,cur.r,nx,ny),d=y-ny;for(var i=ny;i<y;i+=1)P[cur.k][cur.r].forEach(function(q){part.push({x:nx+q[0]+.3,y:i+q[1],vx:0,vy:0,l:.16+.012*(i-ny),c:'|',g:0})});ny=y;sh=Math.min(5,1.5+d*.22);vib(12);fija()}
function fija(){var L=letras(cur,cur.r),g=P[cur.k][cur.r],fuera=false,pr=prueba(cur,cur.r,nx,b);
snaps.push({b:b.map(function(f){return f.slice()}),cur:{k:cur.k,r:0,n:cur.n},alt:{k:alt.k,r:0,n:alt.n},lin:lin});if(snaps.length>12)snaps.shift();
num++;g.forEach(function(q){var y=ny+q[1],x=nx+q[0];if(y<0)fuera=true;else b[y][x]={s:L[q],t:.18}});
beep(150,.09,{a:55,t:'triangle',v:.4});ruido(.07,{f:900,v:.18});
apunta('#'+num+' '+(cur.n||'PIEZA').toUpperCase().slice(0,12)+' → '+(pr&&pr.l?'+'+pr.l+' LÍNEA'+(pr.l>1?'S':''):pr&&pr.h>0?pr.h+' HUECO'+(pr.h>1?'S':''):'OK'));
if(fuera)return cayo();
/* Migración por partes: lo viejo que toca la pieza pasa a ser sistema nuevo. */
var v=[];g.forEach(function(q){[[0,1],[-1,0],[1,0]].forEach(function(d){var x=nx+q[0]+d[0],y=ny+q[1]+d[1];if(b[y]&&b[y][x]&&b[y][x].v&&!v.some(function(z){return z[0]===x&&z[1]===y}))v.push([x,y])})});
v.slice(0,et>1||demo?3:2).forEach(function(z,i){b[z[1]][z[0]]={s:'[]',t:.3,m:.12+i*.07};if(!demo)beep(880+i*220,.04,{e:.1+i*.07,v:.05})});
mira()}
function viejos(){var n=0;b.forEach(function(f){f.forEach(function(q){if(q&&q.v)n++})});return n}
function mira(){var F=[];b.forEach(function(f,y){if(f.every(Boolean))F.push(y)});pinta();if(F.length){lin+=F.length;st='linea';fila={y:F,t:0,i:F.map(function(){return pend.shift()||null}),d:0};cur=null;$('#li').textContent=lin;F.forEach(function(y,i){beep([523,659,784,1047][i%4],.12,{e:i*.05})});vib(25);sh=Math.max(sh,2+F.length)}else if(!demo&&!viejos())gana();else{ponA()}}
function entrega(p){if(!p||demo)return;ent++;var l=D.createElement('li'),a=D.createElement('a');a.href=p.u;a.textContent=p.n.toUpperCase();a.title=p.t;l.className='nu';l.appendChild(a);l.appendChild(D.createTextNode('  '+p.t));$('#en').appendChild(l);$('#en').scrollTop=1e5;$('#nn').textContent=$('#nm').textContent=ent;$('#sr').textContent='Entregado: '+p.n+'. '+p.t}
function finLinea(){fila.y.forEach(function(y){b.splice(y,1);b.unshift(Array(W).fill(0))});fila.i.forEach(entrega);if(!demo)absorbe(fila.y.length*3);beep(90,.12,{a:50,t:'triangle',v:.4});sh=2.5;fila=null;st='juega';if(!demo&&!viejos())gana();else ponA()}
/* Cada línea que se limpia deja lista otra parte de lo viejo, de arriba hacia abajo. */
function absorbe(n){var i=0;for(var y=0;y<H&&n;y++)for(var x=0;x<W&&n;x++)if(b[y][x]&&b[y][x].v){b[y][x]={s:'[]',t:.4+i*.07,m:.15+i*.07};beep(700+i*120,.04,{e:.15+i*.07,v:.05});i++;n--}}
function deshace(){if(st!=='juega')return no();if(!vuelve||!snaps.length){no();$('#va').classList.add('on');setTimeout(function(){$('#va').classList.remove('on')},200);return}var s=snaps.pop();vuelve--;b=s.b;cur=s.cur;alt=s.alt;lin=s.lin;for(var i=log.length-1;i>=0;i--)if(log[i].indexOf('<s>')<0){log[i]='<s>'+log[i]+'</s> ANULADA';break}apunta(log.pop());[880,660,440].forEach(function(f,i){beep(f,.05,{e:i*.05})});flash=.25;sale();pinta()}
function pinta(){$('#vi').textContent=viejos();$('#li').textContent=lin;$('#va').textContent='×'+vuelve;$('#cr').textContent=crN>0?Math.ceil(crece)+' S':'NO'}
/* El sistema que llega: filas viejas con un paso abierto por donde se puede entrar. */
function hereda(n){b=vacio();var w=2+R(2)|0,x=R(W-w+1)|0;for(var i=0;i<n;i++){var y=H-1-i;for(var z=0;z<W;z++)if(z<x||z>=x+w)b[y][z]={v:1,t:.5+i*.06,f:R(4)|0};x=cl(x+(R(3)|0)-1,0,W-w);if(R(1)<.35)w=2+R(2)|0;x=cl(x,0,W-w)}}
function sube(){var x=-1;for(var z=0;z<W;z++)if(b[H-1][z]===0)x=z;if(x<0)x=R(W)|0;var f=[];for(z=0;z<W;z++)f.push(z===x||z===(x+1)%W?0:{v:1,t:.4,f:R(4)|0});b.shift();b.push(f);if(cur&&choca(cur,cur.r,nx,ny))ny--;sh=5;ruido(.4,{f:300,v:.3});beep(70,.4,{a:110,v:.15});crN--;crece=25;apunta('EL SISTEMA VIEJO CRECIÓ');pinta();if(cur)costos()}
function etapa(i){et=i;demo=0;var e=ET[i];tec=e.tec;num=0;snaps=[];cola=[];alt=null;vuelve=3;crN=i<2?0:i-1;crece=20;log=[];apunta('SISTEMA '+e.org.toUpperCase()+' RECIBIDO');hereda(Math.min(9,3+Math.round(i*1.4)));pend=e.it.slice(reint?e.ya:0);e.ya=e.ya||0;$('#et').textContent=(i+1)+'/'+ET.length;$('#or').textContent=e.org.toUpperCase().slice(0,14);$('#mv').textContent='ETAPA '+(i+1)+'/'+ET.length+' '+e.org.toUpperCase();cierra();st='juega';ponA();pinta();[262,330,392,523].forEach(function(f,k){beep(f,.07,{e:k*.07})})}
function panel(h){pl=1;$('#pa').classList.remove('lado');$('#pa').innerHTML=h;$('#pa').hidden=false;$('#pa').scrollTop=0;var q=$('#pa .g');if(q)q.focus({preventScroll:true})}
function cierra(){pl=null;$('#pa').hidden=true;$('#de').classList.remove('ve');if(D.activeElement&&D.activeElement.blur)D.activeElement.blur()}
function intro(i){st='panel';et=i;var e=ET[i];panel('<p class="q">ETAPA '+(i+1)+' DE '+ET.length+' · '+e.p+'</p><h2>'+e.o+'</h2>'+e.r+(e.w?'<p class="n"><b>'+e.w[0]+'</b><br>'+e.w[1]+'<br><span class="q">'+e.w[2]+'</span></p>':'')+'<div class="bs"><button type="button" class="b g" data-g="etapa">Recibir el sistema</button></div>');beep(196,.08);beep(294,.12,{e:.08})}
function gana(){st='barre';fila={y:[],t:0,k:H-1};cur=null;beep(392,.1);beep(523,.1,{e:.1});beep(659,.1,{e:.2});beep(784,.3,{e:.3});$('#sr').textContent='Etapa superada'}
function finEtapa(){fila=null;b=vacio();while(pend.length)entrega(pend.shift());if(et+1<ET.length){var l=LID.length?LID[et%LID.length]:null;st='panel';panel('<p class="q">'+ET[et].o+'</p><h2>Sistema simplificado</h2><p>'+num+' piezas, '+(3-vuelve)+' vueltas atrás. '+ent+' de '+TOT+' entregas hechas.</p>'+(l?'<p class="n"><b>'+l[0]+'</b><br>'+l[1]+'</p>':'')+'<div class="bs"><button type="button" class="b g" data-g="sigue">Siguiente etapa</button></div>')}else final()}
function final(){st='final';t0=0;cur=null;$('#sr').textContent='Sistema en producción';fanfarria()}
function cierre(){panel(FIN.replace('%T',Math.floor(tt/60)+' min '+Math.round(tt%60)+' s').replace('%R',reint));$('#pa').classList.add('lado')}
function fanfarria(){[262,330,392,523,392,523,659,784].forEach(function(f,i){beep(f,.14,{e:i*.12,v:.1})})}
function cayo(){if(demo){inicioDemo();return}st='cae';fila={y:[],t:0,k:0};cur=null;reint++;beep(400,.7,{a:40});ruido(.6,{f:2000,a:100,v:.3});sh=9;vib(80);$('#sr').textContent='Se cayó el sistema'}
function inicioDemo(){demo=1;et=1;alt=null;tec=TEC;hereda(6);st='juega';ponA()}
/* Quien juega solo en la portada (y en las pruebas): prueba todas las jugadas con las dos opciones. */
function piensa(){var m=null;[cur,alt].forEach(function(p,o){for(var r=0;r<4;r++)for(var x=-2;x<W;x++){var q=prueba(p,r,x,b);if(!q)continue;var hs=[],s=0;for(var i=0;i<W;i++){var h=0;for(var y=0;y<H;y++)if(q.B[y][i]){h=H-y;break}hs.push(h);s+=h}var u=0;for(i=1;i<W;i++)u+=Math.abs(hs[i]-hs[i-1]);var v=-s*.51-q.h*4+q.l*7.6-u*.18-o*.01;if(!m||v>m.v)m={v:v,o:o,r:r,x:x}}});return m}
var bt=0,bm=null;function bot(d,ve){if(st!=='juega'||!cur){bm=null;return}bt-=d;if(bt>0)return;bt=ve;if(!bm){bm=piensa();if(bm&&bm.o){var q=cur;cur=alt;alt=q;cur.r=0}costos();return}if(!bm)return;if(cur.r!==bm.r){cur.r=(cur.r+1)%4;if(choca(cur,cur.r,nx,ny))ny--;return}if(nx!==bm.x){var s=nx<bm.x?1:-1;if(!choca(cur,cur.r,nx+s,ny)){nx+=s;return}}bm=null;if(ve<.1)suelta();else bajo=.2,ny=fondo(cur,cur.r,nx,ny),fija()}
/* ---------- dibujo: todo son caracteres ---------- */
var CW=6,CH=10,bl=D.createElement('canvas');
function mide(){var m=innerWidth<761,h=m?$('#t').clientHeight-42-$('#to').offsetHeight-26:Math.min(innerHeight-40,740),w=m?innerWidth-118:innerWidth-620;if(!m&&innerWidth<1021)w=innerWidth-420;var e=Math.max(1,Math.min(h/222,w/144)),dp=Math.min(2,window.devicePixelRatio||1);if(!m&&e>=2)e=Math.floor(e*2)/2;K=Math.max(1,Math.ceil(e*dp));c.width=144*K;c.height=222*K;c.style.width=144*e+'px';c.style.height=222*e+'px';bl.width=c.width>>3;bl.height=c.height>>3;X.fillStyle=BG;X.fillRect(0,0,c.width,c.height)}
function txt(s,x,y,col){X.fillStyle=col||TV;X.fillText(s,Math.round(x*CW*K),Math.round((y*CH+8)*K))}
function caja(x,y,w,h,col){X.fillStyle=col;X.fillRect(Math.round(x*CW*K),Math.round(y*CH*K),Math.round(w*CW*K),Math.round(h*CH*K))}
function vieja(x,y,q){var px=x*CW*K,py=y*CH*K,s=K;X.fillStyle=TM;for(var j=0;j<9;j++)for(var i=(j+q.f)%2;i<11;i+=2)if((i*7+j*3+q.f*5)%11>1)X.fillRect(px+i*s,py+j*s,s,s)}
function dibuja(d){X.setTransform(1,0,0,1,0,0);X.globalAlpha=RM?1:.55;X.fillStyle=BG;X.fillRect(0,0,c.width,c.height);X.globalAlpha=1;X.font=8*K+'px Punto,monospace';X.textBaseline='alphabetic';if(sh>0&&!RM)X.translate((R(2)-1)*sh*K*.5,(R(2)-1)*sh*K*.7);
var ox=2,y,x;for(y=0;y<H;y++){txt('<!',0,y,TM);txt('!>',22,y,TM);var s='';for(x=0;x<W;x++)s+=b[y][x]?'  ':' .';txt(s,ox,y,TO)}txt('<!====================!>',0,H,TM);txt('  \\/\\/\\/\\/\\/\\/\\/\\/\\/\\/  ',0,H+1,TM);
/* Inventario: los huecos tapados quedan señalados. */
if(inv&&!demo)for(x=0;x<W;x++){var tap=0;for(y=0;y<H;y++){if(b[y][x])tap=1;else if(tap&&(tt*3|0)%3)txt('××',ox+x*2,y,TM)}}
for(y=0;y<H;y++)for(x=0;x<W;x++){var q=b[y][x];if(!q)continue;if(q.t>0)q.t-=d;if(q.m>0){q.m-=d;vieja(ox+x*2,y,{f:x});continue}if(q.v){if(q.t>0&&R(1)<q.t*2)continue;vieja(ox+x*2,y,q)}else if(q.t>0){caja(ox+x*2,y,2,1,TV);txt(q.s,ox+x*2,y,BG)}else txt(q.s,ox+x*2,y,TV)}
if(cur&&st==='juega'){var L=letras(cur,cur.r),gy=fondo(cur,cur.r,nx,ny);if(!demo&&gy!==ny)P[cur.k][cur.r].forEach(function(q){if(gy+q[1]>=0)txt('··',ox+(nx+q[0])*2,gy+q[1],TM)});P[cur.k][cur.r].forEach(function(q){var a=ox+(nx+q[0])*2,o=ny+q[1];if(o<0)return;if(flash>0){caja(a,o,2,1,TV);txt(L[q],a,o,BG)}else{caja(a,o,2,.98,'#0d2b17');txt(L[q],a,o,'#d6ffdf')}})}
if(fila&&st==='linea')fila.y.forEach(function(y,i){var it=fila.i[i],s=(it?it.n.toUpperCase():'SIMPLE').slice(0,20),n=Math.floor(cl((fila.t-.1-i*.05)/.3,0,1)*20);s=s.padStart((20+s.length)>>1).padEnd(20);caja(ox,y,20,1,TV);var o='';for(var x=0;x<W;x++)o+=(b[y][x]&&b[y][x].s)||'##';txt(s.slice(0,n)+o.slice(n),ox,y,BG)});
if(fila&&st==='barre')for(y=H-1;y>fila.k;y--){caja(ox,y,20,1,y===fila.k+1?TV:BG);if(y>fila.k+1)txt('. . . . . . . . . .',ox+1,y,TO)}
if(fila&&st==='cae')for(y=0;y<fila.k;y++){caja(ox,y,20,1,BG);var z='';for(x=0;x<20;x++)z+='#%&*/\\=+?'[R(9)|0];txt(z,ox,y,y>fila.k-3?TV:TO)}
if(st==='cae'&&fila.t>.9){caja(3,7,18,5,BG);txt('SE CAYÓ EL SISTEMA',3,8);txt('VUELTA A LA ETAPA '+(et+1),2.5,10,TM)}
if(st==='final'){var a=t0;ciudad();if(a<4&&t0>=4)cierre()}
part=part.filter(function(p){p.l-=d;p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=p.g*d;if(p.l<=0)return false;txt(p.c,ox+p.x*2,p.y,p.l>.25?TV:TM);return true});
if(!RM){var q=bl.getContext('2d');q.clearRect(0,0,bl.width,bl.height);q.drawImage(c,0,0,bl.width,bl.height);X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='lighter';X.globalAlpha=.45;X.drawImage(bl,0,0,c.width,c.height);X.globalAlpha=1;X.globalCompositeOperation='source-over'}}
/* El final: Medellín en caracteres, con su metrocable. */
var LOMA=['                    ','  .      *        . ','        .     .     ',' *                  ','      .        *    '];
function ciudad(){t0+=1/60;var i,x;LOMA.forEach(function(l,i){txt(l,2,1+i,(tt*2+i|0)%3?TM:TV)});for(x=0;x<20;x++){var h=7+Math.round(2.2*Math.sin(x*.42)+1.6*Math.sin(x*.9+1));for(i=0;i<h;i++){if((x*7+i*5)%4<2)txt((x*5+i*3)%7===0&&(tt*1.3+x|0)%5?'o':'^',2+x,16-i,i>h-2?TV:TO)}}for(x=0;x<20;x++)txt('-',2+x,6+x*.25|0,TM);for(i=0;i<3;i++){var g=((tt*2.2+i*7)%21)-1;if(g>=0&&g<18){txt('|',3+g,(6+g*.25|0)+.6,TM);txt('[_]',2+g,(6+g*.25|0)+1.4,TV)}}for(x=0;x<10;x++){var k=1+(x*7%3);for(i=0;i<k;i++)txt((x+i+(tt|0))%4?'[]':'[:',2+x*2,19-i,TV)}}
/* ---------- tiempo ---------- */
function paso(d){if(sh>0)sh=Math.max(0,sh-d*22);if(flash>0)flash-=d;tt+=st==='juega'&&!demo?d:0;if(demo||st==='final'||st==='panel')tt+=demo||st==='final'?d:0;
if(st==='juega'&&cur){if(demo)bot(d,.13);else if(JUEGO.auto)bot(d,JUEGO.auto);if(st==='juega'&&cur){if(crN>0&&!demo){var a=Math.ceil(crece);crece-=d;if(Math.ceil(crece)!==a){pinta();if(crece<4)beep(220,.04)}if(crece<=0)sube()}
var dx=(down.l?-1:0)+(down.r?1:0);if(dx&&!demo){das-=d;if(das<=0){mueve(dx);das=.042}}var v=down.d&&!demo?Math.min(.04,vel()):demo?.5:vel();cae+=d;
if(choca(cur,cur.r,nx,ny+1)){lock+=d;if(lock>.42)fija()}else while(cae>=v){cae-=v;if(!choca(cur,cur.r,nx,ny+1)){ny++;if(down.d&&!demo)beep(200,.01,{v:.03})}else{cae=0;break}}}}
else if(st==='linea'){var f0=fila.t;fila.t+=d;if(!demo&&(fila.t*22|0)!==(f0*22|0)&&fila.t<.42)beep(1200+R(500),.012,{v:.035});if(fila.t>.42&&!fila.d){fila.d=1;fila.y.forEach(function(y){for(var i=0;i<14;i++)part.push({x:R(W),y:y,vx:R(10)-5,vy:-R(9),l:.3+R(.4),c:"[]*.'+"[R(6)|0],g:26})})}if(fila.t>(demo?.5:.74)+fila.y.length*.05)finLinea()}
else if(st==='barre'){fila.t+=d;if(fila.t>.045){fila.t=0;if(b[fila.k]&&b[fila.k].some(Boolean)){for(var i=0;i<8;i++)part.push({x:R(W),y:fila.k,vx:R(12)-6,vy:-R(8),l:.4,c:'[]*'[R(3)|0],g:20});beep(300+(H-fila.k)*60,.04,{v:.07})}fila.k--;if(fila.k<-6)finEtapa()}}
else if(st==='cae'){fila.t+=d;fila.k=Math.min(H,Math.floor(fila.t*28));if(fila.t>1.9)etapa(et)}
dibuja(d)}
function pausa(){if(st==='juega'&&!demo){st='pausa';panel('<h2>Pausa</h2><p>Los sistemas también descansan.</p><div class="bs"><button type="button" class="b g" data-g="vuelve">Seguir</button><button type="button" class="b" data-g="repite">Reiniciar la etapa</button><a class="b" style="display:flex;align-items:center;text-decoration:none" href="#todo">Ver sin jugar</a></div>');beep(300,.06)}else if(st==='pausa'){cierra();st='juega';beep(500,.06)}else no()}
var ACC={etapa:function(){etapa(et)},sigue:function(){intro(et+1)},empieza:function(){if(st==='juega'&&!demo||st==='linea')return;tt=0;ent=0;lin=0;reint=0;$('#en').innerHTML='';$('#nn').textContent=$('#nm').textContent=0;intro(0)},vuelve:pausa,repite:function(){etapa(et)},menu:function(){location.hash='#todo'}};
D.addEventListener('click',function(e){var q=e.target.closest('[data-g]');if(q){ac();ACC[q.dataset.g]()}});
function pulsa(a){if(st==='final'&&t0<3.9){t0=3.9;return beep(500,.05)}if(a==='p')return pausa();if(st==='panel'||st==='menu'||st==='final'||st==='pausa'||demo){if(a==='h'||a==='a'||a==='u'){var g=$('#pa .g');if(g&&!$('#pa').hidden)g.click()}else no();return}
if(a==='e'){$('#de').classList.toggle('ve');beep(440,.04);return}if(a==='i'){inv=!inv;beep(inv?700:350,.05);$('#sr').textContent=inv?'Inventario visible':'Inventario oculto';return}if(a==='n'){$('#ay').hidden=!$('#ay').hidden;beep(300,.03);return}
if(st==='linea'){fila.t=Math.max(fila.t,.42)}if(st!=='juega')return no();
if(a==='l'||a==='r'){das=.15;if(!mueve(a==='l'?-1:1))beep(90,.02,{v:.05})}else if(a==='u')gira();else if(a==='h')suelta();else if(a==='a')cambia();else if(a==='z')deshace();else if(a==='d')beep(180,.02,{v:.04})}
entrada({ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'d',Space:'h',Enter:'h',KeyC:'a',KeyX:'a',ShiftLeft:'a',ShiftRight:'a',KeyZ:'z',Backspace:'z',KeyI:'i',KeyP:'p',Escape:'p','7':'l','9':'r','8':'u','4':'d','5':'h','1':'a','0':'n'},{l:'l',r:'r',d:'d',0:'u',1:'h',2:'a',3:'z',4:'a',5:'z',9:'p',12:'h',13:'d',14:'l',15:'r'},pulsa);
silencio($('#mt'));
/* Dedo sobre el pozo: arrastrar mueve, tocar gira, deslizar abajo suelta. */
var g=null;c.addEventListener('pointerdown',function(e){ac();g={x:e.clientX,y:e.clientY,m:0,t:performance.now(),q:0};try{c.setPointerCapture(e.pointerId)}catch(z){}});c.addEventListener('pointermove',function(e){if(!g||st!=='juega'||demo)return;var u=c.clientWidth/12,n=Math.trunc((e.clientX-g.x)/u);while(n>g.m){mueve(1);g.m++;g.q=1}while(n<g.m){mueve(-1);g.m--;g.q=1}});c.addEventListener('pointerup',function(e){if(!g)return;var dy=e.clientY-g.y,dt=performance.now()-g.t;if(st==='juega'&&!demo){if(dy>50&&dt<350&&!g.q)suelta();else if(dy<-50&&dt<350&&!g.q)cambia();else if(!g.q&&Math.abs(dy)<12)gira()}g=null});
musica(132,[['a4.2 -.1 a4.1 c5.2 e5.2 d5.2 c5.1 d5.1 e5.4 b4.2 d5.2 c5.2 b4.2 a4.4 -.4 f4.2 a4.2 c5.4 b4.2 g#4.2 e4.4 a4.2 b4.1 c5.1 d5.2 b4.2 a4.6 -.2 e5.2 -.1 e5.1 d5.2 b4.2 g4.2 b4.2 d5.4 c5.2 -.1 c5.1 b4.2 a4.2 e4.4 -.4 f4.2 g4.2 a4.2 c5.2 b4.2 g#4.2 b4.4 a4.2 e4.2 c4.2 e4.2 a4.4 -.4',{v:.028,l:.7}],['a2.2 e3.2 a2.2 e3.2 d3.2 a3.2 d3.2 a3.2 e2.2 b2.2 e2.2 b2.2 a2.2 e3.2 c3.2 e3.2 f2.2 c3.2 f2.2 c3.2 e2.2 b2.2 e2.2 g#2.2 a2.2 e3.2 d3.2 e2.2 a2.2 e3.2 a2.4',{v:.05,t:'triangle',l:.6}]],function(){return st==='juega'&&!demo});
window.JUEGO={get s(){return{st:st,et:et,ent:ent,lin:lin,viejos:viejos(),tt:tt,reint:reint,num:num,demo:demo,vuelve:vuelve}},auto:0,plan:function(){return cur?{m:piensa(),r:cur.r,x:nx}:null},et:function(i){et=i;intro(i)}};
addEventListener('resize',mide);b=vacio();mide();inicioDemo();costos();pinta();st='juega';
(D.fonts&&D.fonts.load?D.fonts.load('8px Punto'):Promise.resolve()).then(function(){bucle(paso)});`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer & {lector: object}} */
export default {
  slug: 'tetris-1984',
  title: 'Tetris (1984) — Iván Santander',
  lector: { m: 'over', s: ['#t'], b: 'VOLVER AL TERMINAL', css: '.cz.ov{background:#06120a!important;color:#8dffa6;font:16px/1.5 Punto,"Courier New",monospace;z-index:80;padding:26px max(18px,calc(50% - 360px)) 80px}.cz a{color:#d6ffdf}.cz h2{font-size:24px;text-transform:uppercase}.cz h3,.cz h4{font-size:16px;color:#46c065;text-transform:uppercase}.cz button{font:inherit;background:#8dffa6;color:#06120a;border:0;padding:8px 12px}' },
  render(p) {
    const corto = (/** @type {string} */ n, /** @type {string} */ t) => (t.startsWith(`${n}: `) ? t[n.length + 2].toUpperCase() + t.slice(n.length + 3) : t);
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const dot = (/** @type {string} */ s) => esc(s.replace(/\.$/, ''));
    const uniq = (/** @type {string[]} */ a) => [...new Set(a.map(s => s.replace(/\s*\(.*/, '')))].filter(s => s.length < 13);
    const jobs = [...p.experience].reverse();
    /* Cada caso de empresa entra en la etapa de su trabajo; los proyectos se reparten en orden. */
    /** @type {{n:string,t:string,u:string,s:string[]}[][]} */ const box = jobs.map(() => []);
    /** @type {typeof box[0]} */ const libres = [];
    for (const c of p.cases) {
      const i = jobs.findIndex(e => `${c.name} ${c.meta}`.toLowerCase().includes(e.org.toLowerCase()));
      (i < 0 ? libres : box[i]).push({ n: c.name, t: c.meta, u: projectUrl(c), s: c.stack });
    }
    const all = [...libres, ...p.projects.map(x => ({ n: x.short, t: corto(x.short, x.title), u: projectUrl(x), s: x.stack }))];
    all.forEach((x, i) => box[Math.min(jobs.length - 1, Math.floor(i * jobs.length / all.length))].push(x));
    const total = box.flat().length;
    const how = [
      [/inventario/i, 'En el juego: los huecos tapados salen marcados con ××. Las filas rayadas son el sistema viejo; hay que acabar con todas.'],
      [/opciones/i, 'En el juego: siempre tienes dos piezas para escoger, y ves lo que cuesta cada una ahí mismo. Con C cambias.'],
      [/partes/i, 'En el juego: tu pieza absorbe lo viejo que toca. Ojo, que desde aquí el sistema viejo también crece.'],
      [/escrito/i, 'En el juego: cada jugada queda en el registro. Con Z anulas la última; tienes tres vueltas atrás por etapa.'],
    ];
    const ways = p.waysOfWorking.map(w => [dot(w.title), esc(w.desc), (how.find(h => /** @type {RegExp} */(h[0]).test(w.title)) || ['', ''])[1]]);
    const ET = jobs.map((e, i) => ({
      org: e.org.split(' /')[0], o: esc(e.org), p: esc(e.period), w: ways[i] || null, it: box[i].map(({ n, t, u }) => ({ n, t, u })),
      tec: uniq([...box[i].flatMap(x => x.s)]),
      r: `<ul>${e.roles.map(r => `<li>${dot(r.title)}. <span class="q">${esc(r.desc)}</span></li>`).join('')}</ul>`,
    }));
    const FIN = `<p class="q">ETAPA ${jobs.length} DE ${jobs.length}. TIEMPO: %T. CAÍDAS: %R</p><h2>Sistema en producción</h2><p>${esc(p.profile.name)}, ${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p>` +
      p.stackGroups.map(g => `<p><span class="q">${esc(g.label)}:</span> ${esc(g.items.join(', '))}</p>`).join('') +
      `<p class="n"><b>${esc(p.copy.contactHeading)}</b><br>${esc(p.copy.contactBody)}<br><a href="${esc(p.links.linkedin)}">LinkedIn</a> · <a href="${esc(p.links.github)}">GitHub</a></p>` +
      '<div class="bs"><a class="b g" style="display:flex;align-items:center;text-decoration:none" href="#todo">Ver todo el portafolio</a><button type="button" class="b" data-g="empieza">Jugar otra vez</button></div>';
    const btn = (/** @type {string} */ a, /** @type {string} */ t, /** @type {string} */ l) => `<button type="button" class="b" data-a="${a}" aria-label="${l}">${t}</button>`;
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio dentro de un Tetris de terminal</h1>
<main id="t">
<p id="mv">LÍNEAS QUE ACLARAN</p>
<aside id="iz" aria-label="Estado de la partida">
<dl><dt>LÍNEAS:</dt><dd id="li">0</dd><dt>ETAPA:</dt><dd id="et">-</dd><dt>SISTEMA:</dt><dd id="or">-</dd><dt>VIEJO:</dt><dd id="vi">0</dd><dt>CRECE EN:</dt><dd id="cr">NO</dd><dt>V. ATRÁS:</dt><dd id="va">×3</dd></dl>
<div class="op"><div class="ya"><small>OPCIÓN A</small><pre id="oa"></pre><small id="na"></small><small id="ca"></small></div><div><small>OPCIÓN B</small><pre id="ob"></pre><small id="nb"></small><small id="cb"></small></div></div>
<h3>REGISTRO</h3><div id="rg" aria-hidden="true"></div>
<div id="ay">7: IZQUIERDA 9:DERECHA
       8: GIRAR
4: BAJAR     5:SOLTAR
1: OPCIÓN B  Z:ANULAR
P: PAUSA
0: BORRAR ESTE TEXTO
  ESPACIO - SOLTAR</div>
</aside>
<canvas id="w" width="432" height="666" role="img" aria-label="Pozo del juego: diez columnas por veinte filas de caracteres"></canvas>
<aside id="de" aria-label="Entregas">
<h3>ENTREGADO <span id="nn">0</span>/${total}</h3>
<ul id="en"><li>TODAVÍA NADA</li></ul>
<p class="sm"><button type="button" class="b" data-a="e">Cerrar</button></p>
<p id="cf">Homenaje a Tetris, 1984, sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="#todo">Ver sin jugar</a></p>
</aside>
<div id="to">${btn('l', '←', 'Izquierda')}${btn('r', '→', 'Derecha')}${btn('u', 'Girar', 'Girar')}${btn('h', 'Soltar', 'Soltar')}${btn('d', '↓', 'Bajar')}${btn('a', 'Opc. B', 'Cambiar a la opción B')}${btn('z', 'Anular', 'Anular la última jugada')}<button type="button" class="b" data-a="e" aria-label="Ver entregas">▲ <span id="nm">0</span>/${total}</button></div>
<button type="button" class="b" id="mt" data-si="SONIDO" data-no="MUDO" aria-pressed="false"><span>SONIDO</span></button>
<section id="pa" class="lado" aria-label="Mensaje del terminal">
<p class="q">${esc(p.numbers[0].value)}. ALGUIEN EMPIEZA A ESCRIBIR SOFTWARE</p>
<h2>${esc(p.profile.name)}</h2><p>${esc(p.profile.roleFull)}.</p>
<p>${esc(p.profile.lead)}</p>
<p class="n">Cada etapa es un trabajo de verdad, y llega con un sistema viejo (▒▒). Encaja las piezas y complétalo: cada línea que limpias deja de ser enredo y se vuelve un proyecto.</p>
<div class="bs"><button type="button" class="b g" data-g="empieza">Jugar</button><a class="b" style="display:flex;align-items:center;text-decoration:none" href="#todo">Ver sin jugar</a></div>
<p class="q sm">Homenaje a Tetris, 1984, sin relación con la marca. <a href="/versions/">Todas las versiones</a></p>
</section>
<p id="sr" class="vh" aria-live="polite"></p>
</main>
<script>(function(){var ET=${j(ET)},LID=${j(p.leadership.map(l => [dot(l.title), esc(l.desc)]))},TEC=${j(uniq(p.stackGroups.flatMap(g => g.items)))},TOT=${total},FIN=${j(FIN)};${SCRIPT}})();</script>`;
  },
};
