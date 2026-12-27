// @ts-check
/**
 * Homenaje a «Pong» (1972): dos paletas, una red punteada y una pelota cuadrada. Aquí el
 * peloteo es una conversación: cada devolución tuya es una pregunta y cada golpe del otro
 * lado trae la respuesta, escrita letra por letra en la estela de la pelota. Si se te va,
 * es un silencio, y se retoma en la misma frase. Cuando se habla de una forma de trabajar,
 * la pelota juega con esa regla: el inventario dibuja a dónde va, las dos opciones son dos
 * pelotas con su costo, la migración cambia tu paleta por pedazos sin dejar de jugar, lo
 * escrito permite devolverse, y la operación cubierta es una segunda paleta que te respalda.
 * Al lado queda la transcripción, con los casos enlazados. Letra propia, de 5 x 7 puntos.
 */
import { esc, projectUrl } from './_shared.mjs';

const STYLE = `<style>
@font-face{font-family:Punto;src:url(data:font/woff2;base64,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)}
@font-face{font-family:PuntoP;src:url(data:font/woff2;base64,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)}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
body{--fsr:12px;--fsb:12px;background:#17120d;color:#eee;font:16px/21px PuntoP,Verdana,sans-serif;overflow:hidden;-webkit-text-size-adjust:none}
#t{position:relative;height:100vh;height:100dvh;overflow:hidden;display:grid;grid-template-columns:auto minmax(240px,360px);justify-content:center;align-items:center;gap:36px;padding:0 24px;background:repeating-linear-gradient(92deg,#0000 0 7px,#0002 7px 9px,#0000 9px 23px),linear-gradient(#5a3a1e,#2e1c0d)}
#ca{position:relative;border-radius:26px/22px;overflow:hidden;background:#0a0a0a;box-shadow:0 0 0 12px #141210,0 0 0 15px #c9a227,0 18px 40px #000a}
#ca:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0004 2px 4px),radial-gradient(#fff0 55%,#0009)}
#w{display:block;touch-action:none;image-rendering:pixelated;cursor:none}
aside{height:min(620px,calc(100dvh - 120px));display:flex;flex-direction:column;gap:12px;background:#0d0b09;border:2px solid #c9a227;border-radius:6px;padding:18px 18px 14px;min-width:0}
h2,h3{font:16px/20px Punto,monospace;text-transform:uppercase}h3{color:#c9a227}
#tr{list-style:none;flex:1;min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:#c9a227 #0000}#tr li{margin:0 0 9px;line-height:19px}#tr .p{color:#8d8472;text-align:right;padding-left:30px}#tr .p:before{content:"— "}
a{color:#ffe08a;text-underline-offset:3px}a:hover{color:#fff}.q{color:#a3997f}
.b{font:16px/20px Punto,monospace;text-transform:uppercase;color:#fff;background:#0d0b09;border:2px solid #eee;min-height:46px;padding:0 16px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}.b:hover,.b.on{background:#eee;color:#000}.b.g{background:#eee;color:#000}.b.g:hover{background:#ffe08a}.b:focus-visible,a:focus-visible{outline:3px solid #ffe08a;outline-offset:2px}
#pa{position:absolute;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:min(540px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;background:#050505f5;border:4px solid #eee;padding:22px 26px;scrollbar-width:thin;scrollbar-color:#eee #0000}
#pa h2{font-size:32px;line-height:36px;margin-bottom:6px}#pa p{margin:9px 0}
.bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
#mt{position:absolute;right:62px;bottom:12px;z-index:40;min-height:38px;border-color:#a3997f;color:#c9bf9f}
#to{display:none}
@media (max-width:1000px) and (min-width:761px){#t{grid-template-columns:auto;}aside{display:none}}
@media (max-width:760px){body{--fsr:8px;--fsb:8px}#t{display:flex;flex-direction:column;justify-content:flex-start;gap:10px;padding:10px 10px 60px}#ca{border-radius:12px;box-shadow:0 0 0 4px #141210,0 0 0 6px #c9a227}aside{width:100%;flex:1;height:auto;min-height:0;padding:10px 12px;gap:6px}aside .fi{display:none}#tr li{margin-bottom:5px}
#to{display:grid;width:100%;grid-template-columns:1fr 1fr;gap:10px}#to .b{min-height:74px;font-size:24px}
#mt{right:auto;left:10px;bottom:10px}#pi{display:inline-flex!important}
#pa{top:10px;transform:translate(-50%,0);max-height:calc(100% - 70px);padding:16px}#pa h2{font-size:24px;line-height:28px}}
#pi{display:none;position:absolute;left:50%;transform:translateX(-50%);bottom:10px;min-height:38px;border-color:#a3997f;color:#c9bf9f}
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
var W=320,H=240,c=$('#w'),X=c.getContext('2d'),K=3,st='menu',iz,de,pe=[],es=[],ti=0,si=0,gol=[0,0],sil=0,tt=0,sh=0,fre=0,demo=1,dev=0,pa=[],sub='',subN=0,pre='',preT=0,py=null,his=[],vt=0,pau=0,tm=0,car=null,par=[1,1,1],seg=null,fl=[0,0],avi=null,cola=null,dic=null,efe=0;
/* ---------- la conversación ---------- */
function tema(){return TEMAS[ti]}function regla(){return demo?'':tema().k||''}
function empieza(){ti=0;si=0;gol=[0,0];sil=0;dev=0;demo=0;TEMAS.forEach(function(t){t.z=0});$('#tr').innerHTML='';iz={y:H/2-15,h:30,v:0};de={y:H/2-15,h:30,v:0};pe=[];es=[];par=[1,1,1];seg=null;cierra();st='juega';pregunta();saca(1.3)}
function pregunta(){var t=tema();pre=t.q;preT=0;linea(t.q,'p');efe=0;if(!demo)$('#sr').textContent=t.q;par=[1,1,1];seg=regla()==='cub'?{y:H/2-11,h:22}:null;if(AVISO[t.k])avi={s:AVISO[t.k],t:4.2}}
function linea(s,cl_,html){if(demo)return;var l=D.createElement('li');l.className=cl_;if(html)l.innerHTML=s;else l.textContent=s;$('#tr').appendChild(l);while($('#tr').children.length>60)$('#tr').firstChild.remove();$('#tr').scrollTop=1e5}
/* El otro lado golpea: la respuesta sale en la estela. */
function responde(b){if(demo)return;var t=tema(),r=t.a[si];if(!r)return;b.tx=r.s.toUpperCase();b.n=0;b.di=0;sub=r.s;subN=0;if(!r.z){r.z=1}}
function anota(){var t=tema(),r=t.a[si];if(r.j&&$('#tr').lastChild&&$('#tr').lastChild.className==='r')$('#tr').lastChild.textContent+=' '+r.s;else linea(r.h||esc_(r.s),'r',1);$('#tr').scrollTop=1e5;si++;efe=0;if(si>=t.a.length){t.z=1;ti++;si=0;if(ti>=TEMAS.length){ti=TEMAS.length-1;adios();return true}pregunta();[660,880].forEach(function(f,i){beep(f,.06,{e:.05+i*.06,v:.08})})}return false}
function esc_(s){var e=D.createElement('i');e.textContent=s;return e.innerHTML}
function saca(e){pe=[];car={t:e||1};es=es.slice(-1)}
function lanza(){var a=(R(.7)-.35),v=vel();pe=[bola(20,cl(iz.y+iz.h/2,20,H-34),Math.cos(a)*v,Math.sin(a)*v)];responde(pe[0]);beep(480,.05,{v:.14});if(regla()==='dos')parteB()}
function bola(x,y,vx,vy){return{x:x,y:y,vx:vx,vy:vy,s:regla()==='peq'?3:6,tx:'',n:0,di:0,l:''}}
function vel(){return 168+Math.min(95,dev*2.6)}
function parteB(){var b=pe[0];if(!b||b.vx<0)return;b.l='B';var z=bola(b.x,b.y,b.vx*1.35,-b.vy+(R(60)-30));z.l='A';pe.push(z)}
/* ---------- un paso ---------- */
function paleta(p,d,obj,mx){var v=cl((obj-(p.y+p.h/2))*9,-mx,mx);p.v+=(v-p.v)*Math.min(1,d*16);p.y=cl(p.y+p.v*d,4,H-26-p.h)}
function predice(b){var x=b.x,y=b.y,vy=b.vy,P=[],n=0;while(x<298&&x>18&&n++<400){x+=b.vx*.012;y+=vy*.012;if(y<5){y=5;vy=-vy}if(y>H-28-b.s){y=H-28-b.s;vy=-vy}P.push([x,y])}return P}
function juega(d){/* tu paleta */var mx=235;de.h=30+(par[0]+par[1]+par[2]-3)*7;if(demo||JUEGO.auto){var b=pe.filter(function(q){return q.vx>0}).sort(function(a,z){return z.x-a.x})[0];paleta(de,d,b?b.y+3+Math.sin(tt*3)*9:H/2-10,demo?150:300)}else if(py!==null)paleta(de,d,py,900);else{var u=(down.d?1:0)-(down.u?1:0);de.v+=(u*mx-de.v)*Math.min(1,d*20);de.y=cl(de.y+de.v*d,4,H-26-de.h)}
/* la del otro lado llega casi siempre */
var q=pe.filter(function(z){return z.vx<0})[0];if(q&&q.er==null)q.er=(R(1)<.5?-1:1)*(4+Math.abs(q.vy)*.05*R(1));var ob=q?q.y+q.s/2+q.er*(q.x<110?1:.3):H/2-10;paleta(iz,d,ob,118+dev*1.1+(q?0:-60));if(seg){var s2=pe[0];if(s2)seg.y=cl(seg.y+cl(s2.y-seg.y-8,-150*d,150*d),4,H-50)}
if(car){car.t-=d;if(car.t<=0){car=null;lanza()}return}
if(vt>0){/* vuelta atrás: la jugada se rebobina */vt-=d;for(var k=0;k<2;k++){var h=his.pop();if(h&&pe[0]){pe[0].x=h[0];pe[0].y=h[1];pe[0].vx=h[2];pe[0].vy=h[3]}}if(vt<=0||!his.length){vt=0;his=[];pau=.35}return}if(pau>0){pau-=d;return}
if(regla()==='esc'&&pe[0]&&pe[0].vx>0){his.push([pe[0].x,pe[0].y,pe[0].vx,pe[0].vy]);if(his.length>95)his.shift()}
pe=pe.filter(function(b){if(regla()==='peq')b.s=Math.min(12,b.s+d*1.1);b.x+=b.vx*d;b.y+=b.vy*d;var ab=H-26-b.s;if(b.y<4){b.y=4;b.vy=Math.abs(b.vy);muro(b)}if(b.y>ab){b.y=ab;b.vy=-Math.abs(b.vy);muro(b)}
/* la estela va soltando la respuesta */
if(b.tx){b.di+=Math.hypot(b.vx,b.vy)*d;while(b.di>6.6&&b.n<b.tx.length){b.di-=6.6;var ch=b.tx[b.n++];if(b.l!=='A'){var u=b.di/Math.hypot(b.vx,b.vy);es.push({c:ch,x:b.x-3-b.vx*u,y:b.y+4-b.vy*u,t:0})};if(ch!==' '&&!demo&&b.n%2)beep(1500+R(200),.008,{v:.02})}}
if(b.vx<0&&b.x<18&&b.x>8&&b.y+b.s>iz.y-1&&b.y<iz.y+iz.h+1){golpea(b,iz,1);dev++;if(!demo){if(efe&&anota())return false;efe=0;responde(b);if(regla()==='dos')pend=1}return true}
if(b.vx>0&&b.x+b.s>302&&b.x<312&&b.y+b.s>de.y-1&&b.y<de.y+de.h+1){golpea(b,de,-1);dev++;efe=1;b.tx='';subN=999;if(b.l){var o=pe.filter(function(z){return z!==b})[0];if(o){for(var i=0;i<10;i++)chis(o.x,o.y);o.x=999}dice(b.l==='A'?'OPCIÓN A: MÁS RÁPIDA, MÁS RIESGO':'OPCIÓN B: MÁS LENTA, MÁS SEGURA');b.l=''}if(regla()==='par'){var j=par.indexOf(1);if(j>=0){par[j]=2;dice(['UNA PARTE NUEVA','DOS PARTES NUEVAS','MIGRADA, Y NUNCA PARÓ'][j]);beep(330+j*110,.12,{e:.05,v:.1})}}return true}
if(seg&&b.vx>0&&b.x+b.s>314&&b.y+b.s>seg.y&&b.y<seg.y+seg.h){b.x=300;golpea(b,seg,-1);b.x=304;dev++;efe=1;b.tx='';dice('TE CUBRIERON');return true}
if(b.x>W+6){if(b.x>900)return false;return pierde(b)}if(b.x<-12){return gana()}return true});if(pend){pend=0;parteB()}}
var pend=0;
function muro(b){beep(240,.03,{v:.12});sh=Math.max(sh,1)}
function golpea(b,p,s){var o=cl((b.y+b.s/2-p.y-p.h/2)/(p.h/2+3),-1,1),v=vel()*(1+Math.abs(o)*.22),a=o*.85+p.v*.0007;b.vx=Math.cos(a)*v*s;b.vy=Math.sin(a)*v;b.x=s>0?18:302-b.s;b.er=null;fl[s>0?0:1]=.12;sh=2;fre=.018;beep(480,.045,{v:.16});if(!demo&&s<0)vib(10);for(var i=0;i<5;i++)chis(b.x,b.y,s)}
function chis(x,y,s){pa.push({x:x,y:y,vx:(s||R(2)-1)*R(90),vy:R(120)-60,t:.15+R(.2)})}
function pierde(b){if(pe.length>1){b.x=999;return false}if(demo){car={t:.6};return false}if(regla()==='esc'&&his.length>20){b.x=W-12;vt=.8;dice('ESTABA ESCRITO: VUELTA ATRÁS');beep(200,.5,{a:900,v:.1});return true}gol[0]++;sil++;sh=6;beep(120,.35,{v:.2});vib(50);dice(['¿SIGUES AHÍ?','SE CORTÓ LA LLAMADA','SILENCIO INCÓMODO','PERDÓN, ¿ME REPITES?'][sil%4]);efe=0;car={t:1.1};return false}
function gana(){if(demo){car={t:.6};return false}gol[1]++;sh=6;[523,659,784].forEach(function(f,i){beep(f,.08,{e:i*.07,v:.12})});dice(['BUENA PREGUNTA. LA REVISO','PUNTO TUYO','ESA NO LA VI VENIR'][gol[1]%3]);if(efe&&anota())return false;efe=0;car={t:1.1};return false}
function dice(s){dic={s:s,t:1.7}}
function adios(){st='fin';tm=0;pe=[bola(W/2-3,H/2-12,0,0)];es=[];[523,659,784,1047].forEach(function(f,i){beep(f,.15,{e:i*.13,v:.12})})}
function paso(d){tt+=d;preT+=d;if(sh>0)sh=Math.max(0,sh-d*20);[0,1].forEach(function(i){if(fl[i]>0)fl[i]-=d});if(dic){dic.t-=d;if(dic.t<=0)dic=null}if(avi){avi.t-=d;if(avi.t<=0)avi=null}pa=pa.filter(function(p){p.t-=d;p.x+=p.vx*d;p.y+=p.vy*d;return p.t>0});es.forEach(function(e){e.t+=d});es=es.filter(function(e){return e.t<3.4});subN+=d*34;if(fre>0){fre-=d;dibuja();return}if(st==='juega')juega(d);else if(st==='fin'){tm+=d;if(tm>2.6&&$('#pa').hidden)final()}dibuja()}
/* ---------- pantallas ---------- */
function panel(h){$('#pa').innerHTML=h;$('#pa').hidden=false;$('#pa').scrollTop=0;var q=$('#pa .g');if(q)q.focus({preventScroll:true})}
function cierra(){$('#pa').hidden=true;if(D.activeElement)D.activeElement.blur()}
function final(){st='panel';panel(FINAL.replace('%D',dev).replace('%S',sil===1?'1 silencio':sil+' silencios'))}
function pausa(){if(st==='juega'&&!demo){st='pausa';panel('<h2>Pausa</h2><p>Quedamos en: «'+tema().q+'»</p><div class="bs"><button type="button" class="b g" data-g="vuelve">Seguir hablando</button><a class="b" href="#todo">Ver sin jugar</a></div><p><a href="/versions/">Todas las versiones</a></p>');beep(300,.06)}else if(st==='pausa'){cierra();st='juega';beep(500,.06)}else beep(120,.05)}
var ACC={jugar:empieza,vuelve:pausa};D.addEventListener('click',function(e){var q=e.target.closest('[data-g]');if(q){ac();ACC[q.dataset.g]()}});
/* ---------- dibujo ---------- */
function mide(){var m=innerWidth<761,w=m?innerWidth-20:innerWidth>1000?innerWidth-460:innerWidth-60,h=m?innerHeight*.46:innerHeight-70,e=Math.min(w/W,h/H,3.4),dp=Math.min(3,window.devicePixelRatio||1);if(!m&&e>2)e=Math.floor(e*4)/4;K=Math.max(2,Math.ceil(e*dp-.02));c.width=W*K;c.height=H*K;c.style.width=W*e+'px';c.style.height=H*e+'px'}
function C(x,y,w,h,co){X.fillStyle=co||'#f2f2ee';X.fillRect(Math.round(x*K),Math.round(y*K),Math.round(w*K),Math.round(h*K))}
function T(s,x,y,co,al,fo,k){X.font=8*(k||K)+'px '+(fo||'Punto');X.textAlign=al||'left';X.fillStyle=co||'#f2f2ee';X.fillText(s,Math.round(x*K),Math.round(y*K))}
/* Números de siete segmentos, como los que dibujaba el circuito. */
var SG=['1110111','0010010','1011101','1011011','0111010','1101011','1101111','1010010','1111111','1111011'];
function num(n,x,y,al){var s=String(n);if(al==='r')x-=s.length*20-4;for(var i=0;i<s.length;i++){var g=SG[s[i]],a=x+i*20;if(+g[0])C(a,y,16,4);if(+g[1])C(a,y,4,14);if(+g[2])C(a+12,y,4,14);if(+g[3])C(a,y+12,16,4);if(+g[4])C(a,y+12,4,16);if(+g[5])C(a+12,y+12,4,16);if(+g[6])C(a,y+24,16,4)}}
function parte(s,w){X.font=8*K+'px PuntoP';var o=[],l='';String(s).split(' ').forEach(function(q){if(l&&X.measureText(l+' '+q).width>w*K){o.push(l);l=q}else l=l?l+' '+q:q});o.push(l);return o}
function dibuja(){X.setTransform(1,0,0,1,0,0);X.globalAlpha=RM?1:.6;X.fillStyle='#070707';X.fillRect(0,0,c.width,c.height);X.globalAlpha=1;if(sh>0&&!RM)X.translate(Math.round((R(2)-1)*sh*K*.3),Math.round((R(2)-1)*sh*K*.3));
for(var y=5;y<H-24;y+=10)C(W/2-1,y,2,5,'#f2f2eeb0');C(0,0,W,3);C(0,H-24,W,3);
X.globalAlpha=.55;num(gol[0],W/2-22,14,'r');num(gol[1],W/2+26,14);X.globalAlpha=1;
/* la respuesta, en el camino que hizo la pelota */
es.forEach(function(e){if(e.t<2.2)C(e.x-1,e.y-7.5,8,10,'#070707')});es.forEach(function(e){var a=e.t<2.2?1:1-(e.t-2.2)/1.2;X.globalAlpha=Math.max(0,a);T(e.c,e.x,e.y,e.t<.12?'#ffe08a':'#f2f2ee')});X.globalAlpha=1;
if(regla()==='inv'&&pe[0]&&pe[0].vx>0)predice(pe[0]).forEach(function(p,i){if((i+(tt*30|0))%9<3)C(p[0]+2,p[1]+2,1.5,1.5,'#ffe08a')});
if(iz){C(12,iz.y,5,iz.h,fl[0]>0?'#ffe08a':'#f2f2ee');T('IVÁN',14,H-29>iz.y+iz.h+11?iz.y+iz.h+10:iz.y-4,'#a3997f','left','PuntoP')}
if(de){if(regla()==='par'){var y0=de.y;par.forEach(function(p,i){var h=p===2?17:10;C(303,y0,5,h-1,fl[1]>0?'#fff':p===2?'#ffe08a':'#8d8472');y0+=h})}else C(303,de.y,5,de.h,fl[1]>0?'#ffe08a':'#f2f2ee');T('TÚ',311,H-29>de.y+de.h+11?de.y+de.h+10:de.y-4,'#a3997f','right','PuntoP')}if(seg)C(315,seg.y,3,seg.h,'#8d8472');
pe.forEach(function(b){if(b.x>W)return;C(b.x,b.y,b.s,b.s,b.l==='A'?'#ff9a6a':vt>0?'#ffe08a':'#fff');if(b.l)T(b.l,b.x+b.s/2,b.y-4,b.l==='A'?'#ff9a6a':'#fff','center')});if(car&&!pe.length&&!demo&&(tt*8|0)%2)C(20,iz.y+iz.h/2-3,6,6);
pa.forEach(function(p){C(p.x,p.y,1.5,1.5)});
if(!demo&&pre&&st!=='fin'){var a2=preT<4.5?1:Math.max(.0,1-(preT-4.5));if(a2>0){X.globalAlpha=a2;var s=pre.toUpperCase().slice(0,Math.floor(preT*34)),L=parte(s,142);L.forEach(function(l,i){T(l,W-18,58+i*11,'#ffe08a','right','PuntoP')});X.globalAlpha=1}}
if(avi&&preT>1.2){X.globalAlpha=Math.min(1,avi.t);parte(avi.s,134).forEach(function(l,i,q){T(l,W-18,H-34-(q.length-1-i)*11,'#a3997f','right','PuntoP')});X.globalAlpha=1}
if(dic){X.font=8*K+'px PuntoP';var w=X.measureText(dic.s).width/K+14;C(W/2-w/2,H/2-20,w,17,'#070707');C(W/2-w/2,H/2-20,w,1);C(W/2-w/2,H/2-4,w,1);T(dic.s,W/2,H/2-8,'#ffe08a','center','PuntoP')}
if(!demo&&st!=='fin'){T('TEMA '+(ti+1)+'/'+TEMAS.length,8,H-8,'#a3997f','left','PuntoP');for(var i=0;i<TEMAS.length;i++)C(70+i*9,H-14,6,5,TEMAS[i].z?'#f2f2ee':i===ti&&(tt*3|0)%2?'#ffe08a':'#3a352b')}
if(st==='fin'){var q=Math.min(1,tm/.8);if(tm>.5)T(CIERRE.toUpperCase().slice(0,Math.floor((tm-.5)*18)),W/2,H/2+18,'#fff','center')}}
/* ---------- entrada ---------- */
function pulsa(a){if(a==='p')return pausa();if(!$('#pa').hidden){var q=$('#pa .g');if(a==='ok'&&q)q.click();else beep(140,.03,{v:.05});return}if(a==='u'||a==='d')py=null;if(st==='fin')tm=9;beep(1,.01,{v:.001})}
entrada({ArrowUp:'u',ArrowDown:'d',KeyW:'u',KeyS:'d',Space:'ok',Enter:'ok',KeyP:'p',Escape:'p'},{u:'u',d:'d',0:'ok',9:'p',12:'u',13:'d'},pulsa);silencio($('#mt'));$('#pi').addEventListener('click',function(){ac();pausa()});
/* Dedo o ratón: la paleta va a la altura del puntero. */
function donde(e){var q=c.getBoundingClientRect();py=(e.clientY-q.top)/q.height*H}c.addEventListener('pointermove',function(e){if(st==='juega'&&!demo)donde(e)});c.addEventListener('pointerdown',function(e){ac();try{c.setPointerCapture(e.pointerId)}catch(z){}donde(e)});c.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){}});
window.JUEGO={get s(){return{st:st,ti:ti,si:si,de:TEMAS.length,k:regla(),dev:dev,sil:sil,gol:gol,demo:demo,y:de.y+de.h/2,b:pe.filter(function(q){return q.vx>0}).map(function(q){var P=predice(q);return P.length?P[P.length-1][1]+q.s/2:q.y})}},auto:0,ir:function(n){ti=n;si=0;pregunta()}};
addEventListener('resize',mide);mide();iz={y:100,h:30,v:0};de={y:100,h:30,v:0};car={t:.4};st='juega';(D.fonts&&D.fonts.load?Promise.all([D.fonts.load('8px Punto'),D.fonts.load('8px PuntoP')]):Promise.resolve()).then(function(){bucle(paso)});`;

/** Parte un texto en tandas de hasta `n` letras, sin cortar palabras. */
const tandas = (/** @type {string} */ s, n = 40) => {
  /** @type {string[]} */ const o = []; let l = '';
  for (const w of s.split(' ')) { if (l && (l + ' ' + w).length > n) { o.push(l); l = w; } else l = l ? `${l} ${w}` : w; }
  return [...o, l];
};

/** @type {import('../portfolio.types.d.ts').VersionRenderer & {lector: object}} */
export default {
  slug: 'pong-1972',
  title: 'Pong (1972) — Iván Santander',
  lector: { m: 'over', s: ['#t'], b: 'VOLVER A LA CONVERSACIÓN', css: '.cz.ov{background:#0a0a0a!important;color:#f2f2ee;font:16px/1.55 PuntoP,Verdana,sans-serif;z-index:80;padding:26px max(18px,calc(50% - 350px)) 80px}.cz a{color:#ffe08a}.cz h2{font:24px/1.25 Punto,monospace;text-transform:uppercase}.cz h3,.cz h4{font:16px/1.3 Punto,monospace;color:#c9a227;text-transform:uppercase}.cz button{font:inherit;background:#f2f2ee;color:#000;border:0;padding:9px 14px}' },
  render(p) {
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const dot = (/** @type {string} */ s) => s.replace(/\.$/, '');
    const seg = (/** @type {string} */ s) => tandas(s).map((t, i) => (i ? { s: t, j: 1 } : { s: t }));
    const link = (/** @type {{n:string,u:string}[]} */ a) => a.map(x => `<a href="${x.u}">${esc(x.n)}</a>`).join(', ');
    /* Los nombres viajan de a tandas cortas; en la transcripción quedan enlazados. */
    const nombres = (/** @type {{n:string,u:string}[]} */ a) => {
      /** @type {{n:string,u:string}[][]} */ const g = [[]];
      for (const x of a) { const u = g[g.length - 1]; if ([...u, x].map(q => q.n).join(', ').length > 38) g.push([x]); else u.push(x); }
      return g.map(q => ({ s: q.map(x => x.n).join(', '), h: link(q) }));
    };
    const reglas = /** @type {[RegExp,string,string,string][]} */([
      [/inventario/i, 'inv', '¿Por dónde empiezas?', 'Inventario: ves a dónde va la pelota.'],
      [/opciones/i, 'dos', '¿Y si hay que decidir?', 'Llegan dos pelotas. Responde una: la A corre más.'],
      [/partes/i, 'par', '¿Se cambia todo de una vez?', 'Cada golpe cambia una parte de tu paleta.'],
      [/escrito/i, 'esc', '¿Y si algo sale mal?', 'Si se te va, la jugada se devuelve.'],
      [/cubierta/i, 'cub', '¿Quién atiende mientras tanto?', 'Tienes a alguien cubriéndote la espalda.'],
      [/compromisos/i, 'com', '¿Qué va primero?', ''],
      [/grande/i, 'peq', '¿Por dónde se arranca?', 'La pelota empieza pequeña y va creciendo.'],
      [/revisi/i, 'rev', '¿Qué no delegas?', ''],
    ]);
    const modo = (/** @type {{title:string,desc:string}} */ w) => { const r = reglas.find(q => q[0].test(w.title)) || [/./, '', '¿Algo más de cómo trabajas?', '']; return { q: r[2], k: r[1], a: [{ s: `${dot(w.title)}.` }, ...seg(w.desc)] }; };
    const w = p.waysOfWorking.map(modo), l = p.leadership.map(modo);
    const TEMAS = [
      { q: '¿Quién eres?', a: [{ s: `${p.profile.name}.` }, ...seg(p.profile.roleFull + '.'), ...seg(p.profile.lead)] },
      ...w.slice(0, 1),
      { q: '¿Dónde has trabajado?', a: p.experience.map(e => ({ s: `${e.org}, ${e.period}.`, h: `${esc(e.org)}, ${esc(e.period)}. <span class="q">${e.roles.map(r => esc(dot(r.title))).join('; ')}.</span>` })) },
      ...w.slice(1, 2),
      { q: '¿Qué has hecho en empresas?', a: nombres(p.cases.map(c => ({ n: c.name, u: projectUrl(c) }))) },
      ...w.slice(2, 3), ...l.slice(0, 1),
      { q: '¿Y por tu cuenta?', a: nombres(p.projects.map(x => ({ n: x.short, u: projectUrl(x) }))) },
      ...w.slice(3), ...l.slice(1),
      { q: '¿Con qué lo haces?', a: p.stackGroups.flatMap(g => seg(`${g.label}: ${g.items.join(', ')}.`)) },
      { q: '¿Y cuando no trabajas?', a: p.hobbies.map(h => ({ s: `${h.title}.` })) },
      { q: '¿Y ahora qué?', a: seg(p.copy.contactBody) },
    ];
    const FINAL = `<p class="q">%D golpes y %S</p><h2>${esc(p.copy.contactHeading)}</h2><p>Hasta aquí fue una buena conversación. La que sigue puede ser de verdad.</p><p>${esc(p.copy.contactBody)}</p><p><a href="${esc(p.links.linkedin)}">LinkedIn</a> · <a href="${esc(p.links.github)}">GitHub</a></p><div class="bs"><a class="b g" href="#todo">Ver todo el portafolio</a><button type="button" class="b" data-g="jugar">Hablar otra vez</button></div>`;
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio dentro de un partido de Pong</h1>
<main id="t">
<div id="ca"><canvas id="w" width="960" height="720" role="img" aria-label="Dos paletas y una pelota; las respuestas se escriben en el camino que hace"></canvas></div>
<aside aria-label="Transcripción de la conversación"><h3>Lo que va dicho</h3><ul id="tr"><li class="q">Nada todavía. Te toca preguntar.</li></ul>
<p class="q fi">Homenaje a Pong, 1972, sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="#todo">Ver sin jugar</a></p></aside>
<div id="to"><button type="button" class="b" data-a="u" aria-label="Subir">↑</button><button type="button" class="b" data-a="d" aria-label="Bajar">↓</button></div>
<button type="button" class="b" id="mt" data-si="Sonido" data-no="Mudo" aria-pressed="false"><span>Sonido</span></button>
<button type="button" class="b" id="pi">Pausa</button>
<section id="pa" aria-label="Mensaje del juego">
<p class="q">${esc(p.profile.name)} · ${esc(p.profile.roleShort)}</p>
<h2>Peloteo</h2>
<p>Una conversación es esto: tú preguntas, el otro responde, y nadie deja caer la pelota.</p>
<p>Tú vas a la derecha. Cada respuesta viene escrita detrás de la pelota: devuélvela para oír la siguiente.</p>
<p class="q">Flechas arriba y abajo, el ratón o el dedo.</p>
<div class="bs"><button type="button" class="b g" data-g="jugar">Preguntar</button><a class="b" href="#todo">Ver sin jugar</a></div>
<p class="q sm">Homenaje a Pong, 1972, sin relación con la marca. <a href="/versions/">Todas las versiones</a></p>
</section>
<p id="sr" class="vh" aria-live="polite"></p>
</main>
<script>(function(){var TEMAS=${j(TEMAS)},AVISO=${j(Object.fromEntries(reglas.filter(r => r[3]).map(r => [r[1], r[3]])))},CIERRE=${j(p.copy.contactHeading)},FINAL=${j(FINAL)};${SCRIPT}})();</script>`;
  },
};
