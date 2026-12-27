// @ts-check
/**
 * «Vaporwave, 2012» — un centro comercial soñado, con ventanas y música lenta.
 *
 * Se recrea la estética vaporwave de 2011-2012: degradado rosa y cian, rejilla en
 * fuga, busto de mármol, letra de ancho completo, japonés y ventanas de los noventa.
 * Floral Shoppe (Macintosh Plus) salió en diciembre de 2011 y el género se conoció
 * más en 2012; su técnica es bajarle la velocidad a música de ascensor. Aquí el
 * busto está dibujado en SVG, la pieza es propia, se sintetiza en vivo y la perilla
 * cambia tempo y tono a la vez, como una cinta. Fuente: Wikipedia, «Vaporwave».
 */
import { esc, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
/** Letra de ancho completo. */
const wide = (/** @type {string} */ s) => s.replace(/[!-~]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xfee0)).replace(/ /g, '　');

/** Busto propio: rizos en espiral, nariz recta, ojos sin pupila y manto. */
function bust() {
  const curl = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#mh)"/><path d="M${-r * .6} ${r * .1}a${r * .6} ${r * .6} 0 1 1 ${r * .75} ${r * .55}a${r * .36} ${r * .36} 0 1 1 ${-r * .35} ${-r * .6}" fill="none" stroke="#6b5a9c" stroke-width="2.600" stroke-linecap="round" opacity=".75"/></g>`;
  let c = '';
  for (let i = 0; i <= 12; i++) { const a = Math.PI * (1.12 - i * 1.24 / 12); c += curl(200 + Math.cos(a) * 96, 172 - Math.sin(a) * 112, 25 - (i % 2) * 4); }
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 - i / 8); c += curl(200 + Math.cos(a) * 68, 146 - Math.sin(a) * 70, 20 + (i % 2) * 4); }
  for (let i = 0; i < 4; i++) c += curl(158 + i * 28, 76 + (i % 3 ? 0 : 9), 20);
  return `<svg id="bust" viewBox="0 0 400 560" role="img" aria-label="Busto de mármol dibujado en SVG"><defs><linearGradient id="mf" x1="0" x2="1"><stop offset="0" stop-color="#fff6fb"/><stop offset=".48" stop-color="#f1d5ea"/><stop offset=".8" stop-color="#a597d6"/><stop offset="1" stop-color="#6f7fd0"/></linearGradient><radialGradient id="mh" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#dcc3e6"/><stop offset="1" stop-color="#8a80c6"/></radialGradient></defs>
<g id="bb"><path d="M40 560c-4-92 34-128 104-146l12-140h90l12 140c74 18 110 58 106 146z" fill="url(#mf)"/><path d="M157 290c20 44 66 46 88 0l5 62c-28 30-70 28-97 0z" fill="#7a6cb4" opacity=".55"/><path d="M58 560c10-74 52-104 100-124 34 30 60 74 72 124zM250 424c44 24 82 70 92 136h-60c-2-46-14-96-32-136z" fill="#d9bfe6"/><path d="M88 560c8-54 34-88 74-112M124 560c4-44 22-76 48-98M162 560c2-30 10-56 24-78M300 560c-2-40-14-84-36-118" stroke="#7a6cb4" stroke-width="4" fill="none" opacity=".7"/>
<path d="M122 170c0-70 36-100 78-100s80 30 80 100c0 50-10 92-32 122-14 20-30 32-48 32s-34-12-47-32c-21-30-31-72-31-122z" fill="url(#mf)"/><path d="M212 96c44 12 62 60 58 112-4 48-24 92-62 114 12-34 4-52-2-68 14-6 18-14 12-26l-12-52c12-20 14-46 6-80z" fill="#8073c0" opacity=".33"/>
<path d="M140 176c14-12 34-13 50-3l6 4 8-4c16-10 36-9 52 4" fill="none" stroke="#6b5a9c" stroke-width="5" stroke-linecap="round"/><path d="M148 194c12-11 28-11 40 0-12 9-28 9-40 0zM212 194c12-11 28-11 40 0-12 9-28 9-40 0z" fill="#fff" stroke="#6b5a9c" stroke-width="2.500"/><path d="M146 191c12-12 30-12 43 0M211 191c12-12 30-12 43 0" fill="none" stroke="#6b5a9c" stroke-width="4"/>
<path d="M196 178c2 26-4 46-12 62 4 9 14 10 18 10s12-2 16-9" fill="none" stroke="#6b5a9c" stroke-width="3.500" stroke-linecap="round"/><path d="M172 276c10-8 20-9 28-4 8-5 20-4 30 4-12 5-46 5-58 0z" fill="#b98fc4"/><path d="M172 276c14 18 44 18 58 0-14 4-44 4-58 0z" fill="#d7aede"/><path d="M186 303c10 5 20 5 28 0" stroke="#6b5a9c" stroke-width="3" fill="none" opacity=".6"/>${c}</g></svg>`;
}

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=DotGothic16&family=Shippori+Mincho+B1:wght@800&display=swap');
:root{--pk:#ff71ce;--cy:#01cdfe;--mi:#05ffa1;--li:#b967ff;--dk:#2a1056}
*{box-sizing:border-box}body{margin:0;background:#2a1056;color:var(--dk);font:400 16px/1.45 DotGothic16,"MS Gothic","Osaka-Mono",monospace;overflow-x:hidden;min-height:100vh}
a{color:#8a1fb8}button,input{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px dashed #fff;outline-offset:2px}
#sc{position:fixed;inset:0;width:100%;height:100%;z-index:-3}
.bw{position:fixed;left:50%;bottom:0;height:min(76vh,680px);aspect-ratio:400/560;translate:-50% 0;z-index:-1}.bw svg{height:100%;width:100%;display:block;overflow:visible}.bw button{position:absolute;inset:0;border:0;background:none;padding:0;width:100%;height:100%}.bw.gl svg:nth-of-type(1){animation:g1 .5s steps(5)}@keyframes g1{20%{transform:translateX(-26px) skewX(9deg);filter:hue-rotate(90deg)}40%{transform:translateX(30px) scaleY(1.05);filter:hue-rotate(-120deg) saturate(3)}60%{transform:translateX(-12px);filter:invert(1)}80%{transform:skewX(-14deg)}}
.t{position:relative;margin:0;padding:22px 26px 0;pointer-events:none}h1{margin:0;font:800 clamp(30px,6.7vw,98px)/1.02 "Shippori Mincho B1","Hiragino Mincho ProN","Times New Roman",serif;color:#fff;letter-spacing:.02em;word-break:keep-all;text-shadow:3px 3px 0 var(--pk),6px 6px 0 var(--cy)}.t p{margin:9px 0 0;color:#fff;font-size:clamp(16px,1.700vw,22px);text-shadow:0 1px 6px #2a1056}
/* Ventanas rosas */
.dk{position:relative;min-height:620px}.wn{position:absolute;width:var(--w,360px);background:#ffd6f0;border:2px solid;border-color:#fff #7a2a92 #7a2a92 #fff;box-shadow:1px 1px 0 #2a1056,10px 12px 0 #2a105655;display:none}.wn.on{display:block}.wn>.tb{display:flex;align-items:center;gap:8px;background:linear-gradient(90deg,var(--li),var(--pk) 55%,var(--cy));color:#fff;padding:3px 4px 3px 9px;cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}.wn h2{font:400 16px/1.2 DotGothic16,monospace;margin:0;flex:1;white-space:nowrap;overflow:hidden}
.tb button{width:26px;height:24px;border:2px solid;border-color:#fff #7a2a92 #7a2a92 #fff;background:#ffd6f0;color:var(--dk);padding:0;line-height:1}.tb button:active,.b:active{border-color:#7a2a92 #fff #fff #7a2a92}.bd{padding:13px 14px 15px;max-height:min(60vh,470px);overflow:auto}#w-guia .bd{max-height:none;padding-bottom:12px}.bd h3{margin:12px 0 2px;font:400 18px/1.25 DotGothic16,monospace;color:#8a1fb8}.bd h3:first-child{margin-top:0}.bd p{margin:0 0 8px}
.b{border:2px solid;border-color:#fff #7a2a92 #7a2a92 #fff;background:#ffb8e6;padding:7px 13px}.b:hover{background:#c8fff0}.b[aria-pressed=true]{background:var(--mi)}
.vt{position:relative;height:200px;background:linear-gradient(var(--pk),var(--cy));display:flex;gap:4px;overflow:hidden;margin-bottom:10px}.vt img{flex:1;min-width:0;width:100%;height:100%;object-fit:cover;object-position:top;filter:grayscale(1) contrast(1.2);mix-blend-mode:screen}.vt:hover img{filter:none;mix-blend-mode:normal}
.dir{list-style:none;margin:0;padding:0;background:#160a35;padding:5px}.dir button{line-height:1.2;display:grid;grid-template-columns:52px 1fr auto;gap:8px;width:100%;border:0;border-bottom:1px solid #b967ff66;background:none;color:#bffcff;text-align:left;padding:8px 9px;text-shadow:0 0 8px var(--cy)}.dir button:hover{background:#3b1b78;color:#fff}.dir span:first-child{color:var(--pk)}.dir span:last-child{color:var(--mi)}
.pl a{display:block;padding:5px 7px;text-decoration:none;border-bottom:1px dotted #8a1fb8}.pl a:hover{background:var(--dk);color:var(--mi)}.pl b{font-weight:400}.pl small{display:block;color:var(--dk);font-size:14px}.pl a:hover small{color:#fff}
/* Reproductor */
.mz{position:fixed;left:14px;bottom:14px;z-index:900;background:#ffd6f0;border:2px solid;border-color:#fff #7a2a92 #7a2a92 #fff;padding:9px 11px;display:flex;align-items:center;gap:12px;box-shadow:6px 7px 0 #2a105688;max-width:calc(100vw - 80px)}.reel{width:86px;height:42px;background:#160a35;border-radius:5px;flex:none}.reel g{transform-box:fill-box;transform-origin:center;animation:sp calc(3.4s/var(--v,.7)) linear infinite;animation-play-state:paused}.mz.pl2 .reel g{animation-play-state:running}@keyframes sp{to{transform:rotate(-360deg)}}.mz label{display:block;font-size:14px;line-height:1.2}.mz input{width:150px;accent-color:#b03ae0;display:block}
.gho{position:absolute;pointer-events:none;border:2px solid #fff;border-right-color:#7a2a92;border-bottom-color:#7a2a92;background:#ffd6f0}.gho i{display:block;height:29px;background:linear-gradient(90deg,var(--li),var(--pk) 55%,var(--cy))}
@media (max-width:820px){.dk{min-height:0;padding:8px 12px 130px;display:flex;flex-direction:column;gap:14px}.wn{position:relative;left:auto!important;top:auto!important;width:100%;transform:none!important}.bd{max-height:none}.wn>.tb{cursor:default;touch-action:auto}.bw{height:54vh;opacity:.9;left:62%}.t{padding:16px 14px 46vh}h1{font-size:9.6vw}.mz{gap:9px;padding:8px}.mz input{width:118px}.reel{display:none}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'vaporwave-2012',
  title: 'Vaporwave, 2012 — Iván Santander',
  render(p) {
    const notes = (/** @type {{title:string,desc:string}[]} */ xs) => xs.map(w => `<h3>${esc(w.title)}</h3><p>${esc(w.desc)}</p>`).join('');
    /** id, japonés, español, piso, x%, y px, ancho, contenido. @type {[string,string,string,string,number,number,number,string][]} */
    const W = [
      ['guia', '案内所', 'Información', '1階', 2, 6, 356, ''],
      ['perfil', 'プロフィール', 'Perfil', '1階', 69, 10, 352, `<p style="font-size:19px">イバン・サンタンデル</p><p>${esc(p.profile.roleFull)}</p><p>${esc(p.profile.lead)}</p>${p.facts.map(f => `<p style="margin:0">${esc(f.k)}: ${esc(f.v)}</p>`).join('')}<h3>${esc(p.copy.numbersTitle)}</h3>${p.numbers.map(n => `<p style="margin:0">${esc(wide(n.value))} ${esc(n.label)}</p>`).join('')}`],
      ['trabajo', '仕事', 'Trabajo', '2階', 30, 60, 430, '<div id="cs" aria-live="polite"></div><button class="b" id="cn">次へ · Siguiente vitrina</button>'],
      ['obras', '作品', 'Proyectos', '2階', 40, 20, 400, `<p>${esc(p.copy.projectsIntro)}</p><div class="pl">${p.projects.map(x => `<a href="${projectUrl(x)}"><b>${esc(x.short)}</b><small>${esc(x.title)}</small></a>`).join('')}</div>`],
      ['camino', '経歴', 'Trayectoria', '3階', 24, 96, 440, p.experience.map(j => `<h3>${esc(j.org)} (${esc(j.period)})</h3>${j.roles.map(r => `<p>${esc(r.title)} ${esc(r.desc)}</p>`).join('')}`).join('')],
      ['metodo', '方法', 'Método', '3階', 46, 70, 410, `<p>${esc(p.copy.waysTitle)}</p>${notes(p.waysOfWorking)}<p style="margin-top:14px">${esc(p.copy.leadershipTitle)}</p>${notes(p.leadership)}`],
      ['gustos', '技術と趣味', 'Stack y aficiones', '4階', 34, 130, 390, `${p.stackGroups.map(g => `<h3>${esc(g.label)}</h3><p>${esc(g.items.join(', '))}</p>`).join('')}${notes(p.hobbies)}`],
      ['contacto', '連絡先', 'Contacto', '屋上', 52, 180, 360, `<p>${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')}</p><p>${ext(p.links.github, 'GitHub')}</p>`],
      ['nota', 'お知らせ', 'Acerca de', '1階', 22, 210, 400, `<p>Recreación de la estética vaporwave de 2011-2012, sin relación con ningún artista, sello ni sistema. El género le bajó la velocidad a la música de ascensor; esta pieza es propia y se sintetiza en su navegador.</p><p><a href="/versions/">Todas las versiones</a><br><a href="/">ivansantander.com</a></p>`],
    ];
    W[0][7] = `<p>いらっしゃいませ. Bienvenido. El centro comercial está abierto siempre: 営業中.</p><ul class="dir">${W.slice(1).map(w => `<li><button data-o="${w[0]}"><span>${w[3]}</span><span>${esc(w[2])}</span><span lang="ja">${w[1]}</span></button></li>`).join('')}</ul><p style="margin:10px 0 0"><button class="b" id="aes" aria-pressed="false">ＡＥＳＴＨＥＴＩＣ</button> <button class="b" id="cer">Cerrar todo</button></p>`;
    return `${STYLE}
<canvas id="sc" aria-hidden="true"></canvas><div class="bw" id="bw">${bust()}<button id="bt" aria-label="Tocar el busto"></button></div>
<main><header class="t"><h1 aria-label="${esc(p.profile.name)}">${p.profile.nameNoAccent.toUpperCase().split(' ').map(w => esc(wide(w))).join(' <wbr>')}</h1><p lang="ja">夢の中のショッピングセンター</p></header>
<nav class="dk" id="dk" aria-label="Centro comercial">${W.map((w, i) => `<section class="wn${i < 2 ? ' on' : ''}" id="w-${w[0]}" style="left:${w[4]}%;top:${w[5]}px;--w:${w[6]}px;z-index:${10 + i}" aria-label="${esc(w[2])}"><div class="tb"><h2><span lang="ja">${w[1]}</span> · ${esc(w[2])}</h2><button data-x="${w[0]}" aria-label="Cerrar ${esc(w[2])}">×</button></div><div class="bd">${w[7]}</div></section>`).join('\n')}</nav></main>
<div class="mz" id="mz" role="group" aria-label="Música ambiental"><svg class="reel" viewBox="0 0 86 42" aria-hidden="true">${[24, 62].map(x => `<g><circle cx="${x}" cy="21" r="14" fill="#ff71ce"/><path d="M${x} 9v24M${x - 11} 15l22 12M${x - 11} 27l22-12" stroke="#160a35" stroke-width="3"/></g>`).join('')}<path d="M24 36h38" stroke="#01cdfe" stroke-width="2"/></svg><button class="b" id="pl" aria-pressed="false">再生 · Oír</button><label for="ve">Velocidad: <output id="vo"></output><input type="range" id="ve" min="35" max="110" value="70"></label></div>
<script>(function(){
var C=${JSON.stringify(p.cases)},D=document,$=function(i){return D.getElementById(i)},Q=function(s){return [].slice.call(D.querySelectorAll(s))},z=40,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=matchMedia('(max-width:820px)');
/* Escenario: cielo, sol cortado y rejilla en fuga. */
var c=$('sc'),x=c.getContext('2d'),W,H,vel=.7,play=false,ph=0,last=0,mx=0;
function size(){W=c.width=innerWidth;H=c.height=innerHeight;if(calm)scene(0)}
function scene(t){var dt=Math.min(60,t-last);last=t;ph=(ph+dt/2600*vel*(play?1.6:.6))%1;var h=H*.63,g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a1a78');g.addColorStop(.42,'#b14bd8');g.addColorStop(.75,'#ff71ce');g.addColorStop(1,'#ffd1a8');x.fillStyle=g;x.fillRect(0,0,W,h);
x.fillStyle='#fff';for(var i=0;i<46;i++){var a=(i*97.3)%W,b=(i*53.9)%(h*.55);x.globalAlpha=.25+.5*Math.abs(Math.sin(t/900+i));x.fillRect(a,b,2,2)}x.globalAlpha=1;
var R=Math.min(W,H)*.33,cx=W*.5-mx*18,cy=h*.6,s=x.createLinearGradient(0,cy-R,0,cy+R);s.addColorStop(0,'#fff59b');s.addColorStop(.5,'#ff9a6b');s.addColorStop(1,'#ff2fa8');x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();x.beginPath();x.rect(cx-R,cy-R,R*2,R*2);for(i=0;i<8;i++){var y=cy+R*(.08+i*.12);x.rect(cx-R,y,2*R,R*(.018+i*.009))}x.fillStyle=s;x.fill('evenodd');x.restore();
g=x.createLinearGradient(0,h,0,H);g.addColorStop(0,'#5a1f9c');g.addColorStop(1,'#130830');x.fillStyle=g;x.fillRect(0,h,W,H-h);x.strokeStyle='#01cdfe';x.lineWidth=1.6;x.shadowColor='#01cdfe';x.shadowBlur=calm?0:6;x.beginPath();for(i=-22;i<=22;i++){x.moveTo(W/2+i*W*.022-mx*10,h);x.lineTo(W/2+i*W*.17-mx*90,H)}for(i=0;i<16;i++){var k=(i+ph)/16;y=h+(H-h)*Math.pow(k,2.6);x.moveTo(0,y);x.lineTo(W,y)}x.stroke();x.shadowBlur=0;if(!calm)requestAnimationFrame(scene)}
addEventListener('resize',size);addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;$('bb').style.transform='translateX('+(mx*7).toFixed(1)+'px)'});size();if(!calm)requestAnimationFrame(scene);
/* Ventanas. Si se arrastran rápido dejan rastro, como cuando se colgaba el equipo. */
function front(w){w.style.zIndex=++z}function open(id){var w=$('w-'+id);w.classList.add('on');front(w);if(mob.matches)w.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});blip(660)}
Q('[data-o]').forEach(function(b){b.onclick=function(){open(b.dataset.o)}});Q('[data-x]').forEach(function(b){b.onclick=function(){$('w-'+b.dataset.x).classList.remove('on');if(b.dataset.x==='guia'&&!D.querySelector('.wn.on'))lost();blip(330)}});
function lost(){setTimeout(function(){var w=$('w-guia');w.classList.add('on');front(w)},1400)}
$('cer').onclick=function(){Q('.wn').forEach(function(w){if(w.id!=='w-guia')w.classList.remove('on')});Q('.gho').forEach(function(g){g.remove()});blip(220)};
Q('.wn').forEach(function(w){var p=null,n=0,t=w.querySelector('.tb');w.addEventListener('pointerdown',function(){front(w)});t.addEventListener('pointerdown',function(e){if(e.target.closest('button')||mob.matches)return;p={x:e.clientX-w.offsetLeft,y:e.clientY-w.offsetTop,lx:e.clientX,ly:e.clientY};try{t.setPointerCapture(e.pointerId)}catch(_){}});
t.addEventListener('pointermove',function(e){if(!p)return;if(Math.hypot(e.clientX-p.lx,e.clientY-p.ly)>22){p.lx=e.clientX;p.ly=e.clientY;var g=D.createElement('div');g.className='gho';g.appendChild(D.createElement('i'));g.style.cssText='left:'+w.offsetLeft+'px;top:'+w.offsetTop+'px;width:'+w.offsetWidth+'px;height:'+w.offsetHeight+'px;z-index:'+(w.style.zIndex-1);$('dk').appendChild(g);setTimeout(function(){g.remove()},900+n++%14*90)}w.style.left=Math.max(-w.offsetWidth+90,Math.min($('dk').clientWidth-70,e.clientX-p.x))+'px';w.style.top=Math.max(-110,e.clientY-p.y)+'px'});
t.addEventListener('pointerup',function(){p=null});t.addEventListener('pointercancel',function(){p=null})});
/* Vitrina */
var ci=0;function el(t,s,h){var e=D.createElement(t);if(s)e.textContent=s;h.appendChild(e);return e}
function shop(){var k=C[ci],h=$('cs');h.textContent='';var v=el('div','',h);v.className='vt';k.media.images.forEach(function(m){var i=el('img','',v);i.src=m.src;i.alt=m.alt});el('h3',k.name,h);el('p',k.meta,h);el('p',k.description,h);var s=el('p',k.stack.join(' + '),h);if(k.link){s.appendChild(D.createTextNode(' · '));var a=el('a',k.link.label,s);a.href=k.link.href;a.target='_blank';a.rel='noopener noreferrer'}}
$('cn').onclick=function(){ci=(ci+1)%C.length;shop();blip(880)};shop();
/* Todo el texto a ancho completo, y de vuelta. */
var on=false,memo=[];$('aes').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);if(on){Q('.bd').forEach(function(b){var w=D.createTreeWalker(b,4),n;while(n=w.nextNode())if(n.data.trim()&&!n.parentNode.closest('#aes')){memo.push([n,n.data]);n.data=n.data.replace(/[!-~]/g,function(q){return String.fromCharCode(q.charCodeAt(0)+65248)})}})}else{memo.forEach(function(m){m[0].data=m[1]});memo=[]}};
$('bt').onclick=function(){var b=$('bw');b.classList.remove('gl');void b.offsetWidth;b.classList.add('gl');blip(140);blip(196,.12);$('bt').setAttribute('aria-label','Tocar el busto otra vez')};
/* Música propia: cuatro acordes con séptima, bajo y caja, por una reverberación de centro comercial vacío. */
var A,out,rev,tm,nx=0,st=0;function ac(){if(!A){A=new (window.AudioContext||window.webkitAudioContext)();out=A.createGain();out.gain.value=.5;out.connect(A.destination);rev=A.createConvolver();var n=A.sampleRate*3,b=A.createBuffer(2,n,A.sampleRate);for(var q=0;q<2;q++){var d=b.getChannelData(q);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}rev.buffer=b;var g=A.createGain();g.gain.value=.3;rev.connect(g);g.connect(out)}return A}
function note(f,t,d,v,ty,cut){var o=A.createOscillator(),q=A.createBiquadFilter(),g=A.createGain();o.type=ty;o.frequency.value=f*vel;o.detune.value=Math.random()*14-7;q.type='lowpass';q.frequency.value=cut*vel;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.04/vel);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(q);q.connect(g);g.connect(out);g.connect(rev);o.start(t);o.stop(t+d+.05)}
function hit(t,f,d,v){var n=Math.ceil(A.sampleRate*d),b=A.createBuffer(1,n,A.sampleRate),y=b.getChannelData(0);for(var i=0;i<n;i++)y[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);var s=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();s.buffer=b;s.playbackRate.value=vel;q.type='bandpass';q.frequency.value=f*vel;g.gain.value=v;s.connect(q);q.connect(g);g.connect(out);g.connect(rev);s.start(t)}
function blip(f,w){try{ac();note(f/vel,A.currentTime+(w||0),.35,.12,'sine',4000)}catch(e){}}
var CH=[[53,57,60,64,67],[52,55,59,62,66],[50,53,57,60,64],[55,59,62,65,69]],BA=[41,40,38,43],ML=[76,0,72,0,0,74,71,0,69,0,0,67,0,71,0,0];function hz(m){return 440*Math.pow(2,(m-69)/12)}
function tick(){while(nx<A.currentTime+.3){var s16=60/104/4/vel,b=st%16,k=Math.floor(st/16)%4;if(b===0||b===10)CH[k].forEach(function(m,i){note(hz(m),nx+i*.012,s16*(b?6:10),.055,'sawtooth',1500)});if(b===0||b===6||b===11)note(hz(BA[k]),nx,s16*3.4,.22,'triangle',500);if(b===4||b===12)hit(nx,1700,.24,.4);if(b===0||b===7)note(52,nx,.2/vel,.42,'sine',300);if(b%2===0)hit(nx,8200,.05,.13);var m=ML[(st+Math.floor(st/64)*3)%16];if(m&&k%2===Math.floor(st/64)%2)note(hz(m),nx,s16*5,.07,'square',1900);nx+=s16;st++}}
$('pl').onclick=function(){try{ac();A.resume()}catch(e){return}play=!play;if(play){nx=A.currentTime+.08;tm=setInterval(tick,60)}else clearInterval(tm);$('mz').classList.toggle('pl2',play);this.setAttribute('aria-pressed',play);this.textContent=play?'停止 · Parar':'再生 · Oír'};
function speed(){vel=$('ve').value/100;$('mz').style.setProperty('--v',vel);$('vo').textContent=$('ve').value+' % '+(vel>1?'(eso ya es pop)':vel>.88?'(música de ascensor)':vel>.55?'(vaporwave)':'(bajo el agua)')}$('ve').oninput=function(){speed();try{localStorage.setItem('vaporwave-2012-v',this.value)}catch(e){}};try{var sv=+localStorage.getItem('vaporwave-2012-v');if(sv)$('ve').value=sv}catch(e){}speed();
})();</script>`;
  },
};
