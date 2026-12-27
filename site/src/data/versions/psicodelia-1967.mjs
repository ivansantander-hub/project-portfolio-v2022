// @ts-check
/**
 * «Psicodelia, 1967» — un cartel de concierto que es el menú.
 *
 * Se recrea el cartel de rock de San Francisco (1966-1967): letras gordas que se
 * derriten hasta llenar la forma, tintas complementarias que vibran y las luces
 * líquidas de los bailes. Wes Wilson, que hacía los del Fillmore, partió del bloque
 * de letra de Alfred Roller. Aquí cada renglón se dibuja en un lienzo y se estira
 * entre dos curvas; el puntero empuja las curvas y tocar un renglón entra en él.
 * Hay una lectura cómoda con todo el contenido. Fuente: Wikipedia, «Wes Wilson».
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Chango&family=Gabriela&display=swap');
:root{--a:#ff3d14;--b:#14d6a0;--c:#ffd21f;--d:#3a0a5e}
*{box-sizing:border-box}html,body{height:100%}body{margin:0;background:var(--d);color:#fff4d8;font:400 18px/1.42 Gabriela,Georgia,serif;overflow-x:hidden}
button,input{font:inherit;color:inherit}a{color:inherit}
#st{position:relative;height:100vh;height:100svh;min-height:560px;overflow:hidden;background:repeating-radial-gradient(ellipse at 28% 34%,var(--d) 0 9%,color-mix(in srgb,var(--a) 60%,var(--d)) 11% 17%,var(--d) 19% 26%)}#st canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#hits{position:absolute;inset:0}#hits button{position:absolute;border:0;background:none;padding:0;cursor:pointer;color:#0000;font-size:1px;overflow:hidden}#hits button:focus-visible{outline:5px dashed #fff;outline-offset:-10px;border-radius:40px}
.hid{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.bar{position:fixed;left:14px;bottom:12px;z-index:20;display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-width:calc(100vw - 76px)}.bar button,.bar label{border:0;background:var(--d);color:#fff4d8;border-radius:22px 22px 22px 5px;padding:9px 16px;cursor:pointer;display:flex;gap:8px;align-items:center}.bar button:nth-child(even){border-radius:22px 5px 22px 22px}.bar button:hover{background:var(--c);color:var(--d)}.bar button[aria-pressed=true]{background:var(--c);color:var(--d)}.bar input{width:84px;accent-color:var(--c)}:focus-visible{outline:3px solid #fff;outline-offset:2px}
/* Burbuja: el texto se acomoda al círculo. */
#bub{position:absolute;z-index:10;left:50%;top:50%;width:min(700px,calc(100vh - 90px),96vw);aspect-ratio:1;translate:-50% -53%;border-radius:50%;background:var(--d);display:none;isolation:isolate}
#bub::before,#bub::after{content:"";position:absolute;inset:-26px;border-radius:47% 53% 55% 45%/52% 46% 54% 48%;background:var(--c);z-index:-1;animation:rot 16s linear infinite}#bub::after{inset:-13px;background:var(--a);animation-direction:reverse;animation-duration:11s}@keyframes rot{to{rotate:360deg}}
#bub.on{display:block;animation:pop .6s cubic-bezier(.2,1.5,.4,1)}@keyframes pop{from{scale:.2;opacity:0}}
#bub .core{position:absolute;inset:0;border-radius:50%;background:var(--d);overflow:hidden}
#bub .sh{float:left;width:50%;height:100%;shape-outside:polygon(0 0,100% 0,60% 4%,34% 12%,16% 24%,6% 38%,4% 50%,6% 62%,16% 76%,34% 88%,60% 96%,100% 100%,0 100%)}#bub .sh.r{float:right;shape-outside:polygon(100% 0,0 0,40% 4%,66% 12%,84% 24%,94% 38%,96% 50%,94% 62%,84% 76%,66% 88%,40% 96%,0 100%,100% 100%)}
#bub .tx{font-size:clamp(17px,2.5vh,21px);line-height:1.36;height:100%;text-align:center;padding-top:9%}#bub h2{font:400 clamp(24px,4.6vh,38px)/1 Chango,serif;color:var(--c);margin:0 0 6px}#bub p{margin:0 0 7px}#bub b{color:#fff}#bub img{height:25vh;max-height:215px;width:auto;max-width:74%;object-fit:cover;object-position:top;border-radius:14px;display:inline-block}#bub .phones{display:inline-flex;gap:8px;justify-content:center}#bub .phones img{width:auto;max-width:none}
#bub button{position:absolute;right:7%;top:7%;z-index:3;width:50px;height:50px;border-radius:50%;border:0;background:var(--b);color:var(--d);cursor:pointer;padding:14px}
.go{display:inline-block;background:var(--b);color:var(--d);padding:9px 20px;border-radius:22px;text-decoration:none;font:400 17px/1.1 Chango,serif}.go:hover{background:var(--c)}
/* Lectura cómoda */
#rd{display:none;max-width:44em;margin:0 auto;padding:40px 22px 130px;font-size:19px;line-height:1.6}.calm #rd{display:block}.calm #st{display:none}.calm{background:#fbf3df;color:#2b1238}.calm #rd h1{font:400 clamp(38px,8vw,66px)/1 Chango,serif;color:#b3260c;margin:0 0 10px}#rd h2{font:400 31px/1.1 Chango,serif;color:#7a1f86;margin:46px 0 12px}#rd h3{margin:22px 0 4px;font-size:21px}#rd p{margin:0 0 10px}#rd img{max-width:100%;height:auto;border-radius:18px}#rd .phones{display:flex;gap:10px}#rd .phones img{width:30%}#rd li{margin-bottom:7px}
@media (max-width:640px){#bub{width:94vw;aspect-ratio:auto;height:calc(100svh - 190px);border-radius:60px;translate:-50% -56%}#bub .core{border-radius:60px;overflow:auto}#bub::before,#bub::after{border-radius:70px 90px 60px 100px;inset:-9px;animation:none}#bub::after{inset:-5px}#bub .sh{display:none}#bub .tx{height:auto;padding:58px 20px 26px}#bub button{right:12px;top:12px;width:44px;height:44px;padding:12px}.bar{left:8px;gap:6px}.bar button,.bar label{padding:9px 12px;font-size:15px}.bar label{order:9}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'psicodelia-1967',
  title: 'Psicodelia, 1967 — Iván Santander',
  render(p) {
    const up = (/** @type {string} */ s) => s.toUpperCase();
    /** Hojas: texto de la burbuja por clave. @type {Record<string,string>} */
    const leaf = {};
    p.cases.forEach((c, i) => { leaf[`c${i}`] = `<h2>${esc(c.name)}</h2><p><b>${esc(c.meta)}</b></p><p>${shotImg(c.media)}</p><p>${esc(c.description)}</p><p>${esc(c.stack.join(' · '))}</p>${c.link ? `<p>${ext(c.link.href, c.link.label)}</p>` : ''}`; });
    p.projects.forEach((x, i) => { leaf[`p${i}`] = `<div style="height:22%"></div><h2>${esc(x.short)}</h2><p style="font-size:1.25em">${esc(x.title)}</p><p><b>${esc(x.note)}</b></p><p><a class="go" href="${projectUrl(x)}">Entrar al proyecto</a></p>`; });
    p.experience.forEach((j, i) => { leaf[`j${i}`] = `<div style="height:${j.roles.length > 1 ? 9 : 24}%"></div><h2>${esc(j.org)}</h2><p><b>${esc(j.period)}</b></p>${j.roles.map(r => `<p>${esc(r.title)}<br>${esc(r.desc)}</p>`).join('')}`; });
    const ways = [...p.waysOfWorking, ...p.leadership];
    ways.forEach((w, i) => { leaf[`w${i}`] = `<div style="height:26%"></div><p><b>${esc(i < 4 ? p.copy.waysTitle : p.copy.leadershipTitle)}</b></p><h2>${esc(w.title)}</h2><p style="font-size:1.12em">${esc(w.desc)}</p>`; });
    p.stackGroups.forEach((g, i) => { leaf[`s${i}`] = `<div style="height:24%"></div><h2>${esc(g.label)}</h2><p style="font-size:1.3em">${esc(g.items.join(' · '))}</p>`; });
    p.hobbies.forEach((h, i) => { leaf[`h${i}`] = `<div style="height:27%"></div><h2>${esc(h.title)}</h2><p style="font-size:1.12em">${esc(h.desc)}</p>`; });
    leaf.yo = `<div style="height:11%"></div><h2>${esc(p.profile.name)}</h2><p><b>${esc(p.profile.roleFull)}</b></p><p style="font-size:1.1em">${esc(p.profile.lead)}</p><p>${esc(p.profile.location)}</p>${p.numbers.map(n => `<p style="margin:0"><b>${esc(n.value)}</b> ${esc(n.label)}</p>`).join('')}`;
    leaf.hola = `<div style="height:22%"></div><h2>${esc(p.copy.contactHeading)}</h2><p>${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')} · ${ext(p.links.github, 'GitHub')}</p>`;
    leaf.nota = `<div style="height:17%"></div><h2>De qué va</h2><p>Recreación del cartel de rock de San Francisco, 1966-1967, sin relación con ninguna sala ni artista. Wes Wilson quería letras que obligaran a detenerse para leerlas. Si ya se detuvo bastante, use la lectura cómoda.</p><p><a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p>`;
    /** Carteles: renglones de celdas [texto, destino]. */
    const back = ['VOLVER', '@inicio'];
    const S = {
      inicio: [[['IVÁN', 'yo']], [['SANTANDER', 'yo']], [['TRABAJO', '@trabajo'], ['CAMINO', '@camino']], [['PROYECTOS', '@proyectos']], [['MÉTODO', '@metodo'], ['STACK', '@stack']], [['HABLEMOS', 'hola'], ['¿QUÉ ES?', 'nota']]],
      trabajo: [...p.cases.map((c, i) => [[up(c.name), `c${i}`]]), [back]],
      camino: [...p.experience.map((j, i) => [[up(j.org), `j${i}`]]), [back]],
      proyectos: [...p.projects.reduce((/** @type {string[][][]} */ r, x, i) => { const c = [up(x.short), `p${i}`]; if (i % 2 && r[r.length - 1].length < 2) r[r.length - 1].push(c); else r.push([c]); return r; }, []), [back]],
      metodo: [[0, 1], [2, 3], [4, 5], [6, 7]].map(r => r.map(i => [['INVENTARIO', 'OPCIONES', 'POR PARTES', 'POR ESCRITO', 'OPERACIÓN', 'COMPROMISOS', 'DE A POCO', 'EN PERSONA'][i], `w${i}`])).concat([[back]]),
      stack: [...p.stackGroups.map((g, i) => [[up(g.label), `s${i}`]]), [['BLENDER', 'h0'], ['PIEZAS', 'h1'], ['PLACAS', 'h2']], [back]],
    };
    const list = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('')}</ul>`;
    return `${STYLE}
<main><div id="st"><h1 class="hid">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}</h1><canvas id="oil" aria-hidden="true"></canvas><canvas id="let" aria-hidden="true"></canvas><nav id="hits" aria-label="Cartel"></nav><div id="bub" role="dialog" aria-label="Detalle"><div class="core"><div class="sh"></div><div class="sh r"></div><div class="tx" id="tx"></div></div><button id="cl" aria-label="Cerrar"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2l16 16M18 2L2 18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button></div></div>
<article id="rd"><p class="h" style="font:400 1em Gabriela,serif">Lectura cómoda</p><h2 style="margin-top:0;font-size:clamp(38px,8vw,62px);color:#b3260c">${esc(p.profile.name)}</h2><p><b>${esc(p.profile.roleFull)}.</b> ${esc(p.profile.lead)} ${esc(p.profile.location)}.</p>
<h2>${esc(p.copy.casesTitle)}</h2>${p.cases.map(c => `<h3>${esc(c.name)}</h3><p>${esc(c.meta)}. ${esc(c.description)} ${esc(c.stack.join(', '))}. ${c.link ? ext(c.link.href, c.link.label) : ''}</p>${shotImg(c.media).replace(/height="\d+"/g, '')}`).join('')}
<h2>${esc(p.copy.projectsTitle)}</h2><ul>${p.projects.map(x => `<li><a href="${projectUrl(x)}">${esc(x.short)}</a>. ${esc(x.title)}</li>`).join('')}</ul>
<h2>${esc(p.copy.experienceTitle)}</h2>${p.experience.map(j => `<h3>${esc(j.org)}, ${esc(j.period)}</h3>${j.roles.map(r => `<p>${esc(r.title)} ${esc(r.desc)}</p>`).join('')}`).join('')}
<h2>${esc(p.copy.waysTitle)}</h2>${list(p.waysOfWorking)}<h2>${esc(p.copy.leadershipTitle)}</h2>${list(p.leadership)}<h2>${esc(p.copy.stackTitle)}</h2><ul>${p.stackGroups.map(g => `<li><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</li>`).join('')}</ul><h2>${esc(p.copy.hobbiesTitle)}</h2>${list(p.hobbies)}
<h2>${esc(p.copy.contactHeading)}</h2><p>${esc(p.copy.contactBody)} ${ext(p.links.linkedin, 'LinkedIn')}, ${ext(p.links.github, 'GitHub')}.</p><p>${leaf.nota.replace(/.*<\/h2><p>|<\/p>$/g, '')}</p></article></main>
<div class="bar" role="group" aria-label="Controles del cartel"><button id="calm" aria-pressed="false">Lectura cómoda</button><button id="ink">Otras tintas</button><button id="str">Rasguear</button><button id="liq" aria-pressed="true">Luces</button><label>Ondas <input type="range" id="amp" min="0" max="100" value="46"></label></div>
<script>(function(){
var S=${JSON.stringify(S)},LF=${JSON.stringify(leaf)};
var INK=[['#ff3d14','#14d6a0','#ffd21f','#3a0a5e'],['#ff2e93','#00c2d6','#ffe14a','#1b1464'],['#ff7a00','#5b3bff','#ff4fa3','#0c3b2e'],['#00b050','#ff3a2f','#ffc400','#12206b']];
var D=document,$=function(i){return D.getElementById(i)},st=$('st'),L=$('let'),x=L.getContext('2d'),W,H,cur='inicio',rows=[],ink=0,amp=.46,mx=-999,my=-999,px=-999,py=-999,push=0,melt=1,hov=-1,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,live=1,AC,low=78;
/* Cada letra se recorta a su tinta y se estira hasta llenar el renglón. */
function strip(cells){var hh=220,c=D.createElement('canvas'),k=c.getContext('2d');c.width=W;c.height=hh;var tot=0,G=[];k.font='200px Chango, "Cooper Black", Impact, serif';cells.forEach(function(ce,ci){ce[0].split('').forEach(function(ch){if(ch===' '){G.push({w:46,s:1});tot+=46;return}var m=k.measureText(ch),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;if(ch==='-'){m=k.measureText('H');m={actualBoundingBoxLeft:-20,actualBoundingBoxAscent:m.actualBoundingBoxAscent,actualBoundingBoxDescent:0};w=80}G.push({ch:ch,w:Math.max(w,60),rw:w,l:m.actualBoundingBoxLeft,a:m.actualBoundingBoxAscent,d:m.actualBoundingBoxDescent,ci:ci});tot+=Math.max(w,60)+13});if(ci<cells.length-1){G.push({w:70,s:1});tot+=70}});
var sc=(W-18)/tot,X=9,B=[];cells.forEach(function(){B.push([1e9,0])});G.forEach(function(g){if(g.s){X+=g.w*sc;return}var h=g.a+g.d;k.save();k.translate(X+(g.w-g.rw)/2*sc,0);k.scale(sc,hh/h);k.fillStyle=INK[ink][g.ci%2?2:1];k.fillText(g.ch,g.l,g.a);k.restore();B[g.ci][0]=Math.min(B[g.ci][0],X);X+=g.w*sc;B[g.ci][1]=Math.max(B[g.ci][1],X);X+=13*sc});return{c:c,b:B}}
function build(){low=D.querySelector('.bar').offsetHeight+26;var r=st.getBoundingClientRect();W=L.width=Math.max(320,Math.round(r.width));H=L.height=Math.max(400,Math.round(r.height));rows=S[cur].map(strip);var h=$('hits');h.textContent='';var n=rows.length;S[cur].forEach(function(cs,k){cs.forEach(function(ce,i){var b=D.createElement('button'),q=rows[k].b[i],t=top(k),u=top(k+1);b.textContent=ce[0].charAt(0)+ce[0].slice(1).toLowerCase();b.style.cssText='left:'+q[0]+'px;width:'+(q[1]-q[0])+'px;top:'+t+'px;height:'+(u-t)+'px';b.onclick=function(){hit(ce[1])};b.onpointerenter=b.onfocus=function(){hov=k};b.onpointerleave=b.onblur=function(){hov=-1};h.appendChild(b)})})}
function top(k){var n=rows.length||S[cur].length,f=S[cur].map(function(c,i){return cur==='inicio'?[1.25,1.65,1,1.1,1,.8][i]:c[0][1]==='@inicio'?.6:1}),s=f.reduce(function(a,b){return a+b},0),q=0;for(var i=0;i<k;i++)q+=f[i];return 8+(H-low)*q/s}
/* Curva entre renglones: ondas lentas, más el empujón del puntero. */
function edge(k,X,t){var n=rows.length,y=top(k),e=k===0||k===n?.35:1,a=H/n*.62*amp*e*(1+melt*2.2);y+=Math.sin(X/W*6.2+k*1.9+t*.5)*a*.55+Math.sin(X/W*13+k*3.1-t*.33)*a*.28;var dx=(X-px)/(W*.13+60),dy=y-py,g=Math.exp(-dx*dx);y+=g*push*(dy<0?-1:1)*Math.exp(-Math.abs(dy)/(H*.22))*H*.075*(1+amp);if(hov===k)y-=H*.012;if(hov===k-1)y+=H*.012;return y}
function draw(ms){var t=calm?1:ms/1000;px+=(mx-px)*.12;py+=(my-py)*.12;push+=((mx>-900?1:0)-push)*.08;melt*=.93;x.clearRect(0,0,W,H);var st2=3;for(var k=0;k<rows.length;k++){var c=rows[k].c;for(var X=0;X<W;X+=st2){var a=edge(k,X,t)+5,b=edge(k+1,X,t)-5;if(b-a>2)x.drawImage(c,X,0,st2,220,X,a,st2+.6,b-a)}}if(gl&&live)oil(t)}
function loop(ms){if(!D.body.classList.contains('calm'))draw(ms);requestAnimationFrame(loop)}
/* Luces líquidas: aceite de color entre dos vidrios. */
var gl=$('oil').getContext('webgl'),U;if(!gl)$('oil').hidden=true;(function(){if(!gl)return;function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}var P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,'precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 a,c,d;void main(){vec2 u=gl_FragCoord.xy/r.y*2.2;vec2 q=u+vec2(sin(u.y*2.+t*.4),cos(u.x*1.7-t*.3))*.6;q+=vec2(sin(q.y*3.1-t*.5),cos(q.x*2.6+t*.45))*.35;float v=sin(q.x*2.4+sin(q.y*2.2+t*.3))+sin(length(q-m*vec2(r.x/r.y,1.)*2.2)*4.-t*.8);float s=smoothstep(.1,.16,v),e=smoothstep(1.02,1.1,v);vec3 k=mix(d,a*.86,s);k=mix(k,mix(a,c,.16),e);gl_FragColor=vec4(k,1.);}'));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){gl=null;return}gl.useProgram(P);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);U=function(n){return gl.getUniformLocation(P,n)}})();
function rgb(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)/255})}
function oil(t){var o=$('oil'),w=Math.round(W/2),h=Math.round(H/2);if(o.width!==w||o.height!==h){o.width=w;o.height=h}gl.viewport(0,0,w,h);gl.uniform2f(U('r'),w,h);gl.uniform1f(U('t'),t);gl.uniform2f(U('m'),Math.max(0,px)/W,1-Math.max(0,py)/H);gl.uniform3fv(U('a'),rgb(INK[ink][0]));gl.uniform3fv(U('c'),rgb(INK[ink][2]));gl.uniform3fv(U('d'),rgb(INK[ink][3]));gl.drawArrays(gl.TRIANGLES,0,3)}
function paint(){['--a','--b','--c','--d'].forEach(function(v,i){D.documentElement.style.setProperty(v,INK[ink][i])});build()}
function hit(d){pluck([d.length*7%12]);if(d[0]==='@'){cur=d.slice(1);close();melt=calm?0:1;build();try{history.replaceState(null,'','#'+cur)}catch(e){}var f=$('hits').firstChild;if(f)f.focus({preventScroll:true});hov=-1}else{$('tx').innerHTML=LF[d];var b=$('bub');b.classList.remove('on');void b.offsetWidth;b.classList.add('on');$('cl').focus({preventScroll:true})}}
function close(){$('bub').classList.remove('on')}$('cl').onclick=close;D.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(px<-900){px=mx;py=my}});st.addEventListener('pointerleave',function(){mx=my=-999});st.addEventListener('click',function(e){if(e.target===$('hits')||e.target===L)close()});
/* Cuerda pulsada (Karplus-Strong) con un bajo que se queda sonando. */
function pluck(ns){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();ns.forEach(function(n,i){var f=146.8*Math.pow(2,n/12),N=Math.round(AC.sampleRate/f),len=AC.sampleRate*2.2,b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0),r=[];for(var j=0;j<N;j++)r[j]=Math.random()*2-1;for(j=0;j<len;j++){var q=j%N,v=r[q];d[j]=v*.5;r[q]=(v+r[(q+1)%N])*.4985}var s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=.24;s.playbackRate.setValueAtTime(.97,AC.currentTime+i*.09);s.playbackRate.linearRampToValueAtTime(1,AC.currentTime+i*.09+.12);s.connect(g);g.connect(AC.destination);s.start(AC.currentTime+i*.09)})}catch(e){}}
$('str').onclick=function(){pluck([[0,7,12,16,19,22],[-2,5,10,14,17,21],[3,7,10,15,19,26]][Math.floor(Math.random()*3)]);melt=calm?0:.8};
$('ink').onclick=function(){ink=(ink+1)%INK.length;paint();try{localStorage.setItem('psicodelia-1967-ink',ink)}catch(e){}};
$('liq').onclick=function(){live=!live;$('oil').style.visibility=live?'':'hidden';st.style.background=live?'':'var(--d)';this.setAttribute('aria-pressed',!!live)};
$('amp').oninput=function(){amp=this.value/100;this.setAttribute('aria-valuetext',amp<.2?'Mar en calma':amp<.6?'Marea':'Tormenta')};
$('calm').onclick=function(){var on=D.body.classList.toggle('calm');this.setAttribute('aria-pressed',on);scrollTo(0,0);if(!on)build()};
try{ink=(+localStorage.getItem('psicodelia-1967-ink')||0)%INK.length}catch(e){}
if(S[location.hash.slice(1)])cur=location.hash.slice(1);
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(build,120)});paint();if(D.fonts)D.fonts.load('200px Chango').then(build,function(){});requestAnimationFrame(loop);
})();</script>`;
  },
};
