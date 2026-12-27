// @ts-check
/**
 * «Photoshop 3.0» para Macintosh (septiembre de 1994; Windows, noviembre): la versión que trajo las capas.
 * Se recrea el uso: herramientas sobre un lienzo real, paletas con pestañas, capas con modo, opacidad y
 * orden, filtros que calculan los píxeles y un solo nivel de deshacer. Cada caso es una capa.
 * Fuente: en.wikipedia.org/wiki/Adobe_Photoshop_version_history.
 */
import { esc, projectUrl } from './_shared.mjs';
import { kit } from './_kit.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;

/** Documentos: cada capa trae su dibujo (`k`) y su ficha, como la de File Info. */
function docs(/** @type {Portfolio} */ p) {
  const COL = ['#d8432f', '#e9a820', '#2f7f4f', '#2a62b8', '#7a3f9a', '#c8347a', '#1c8a92'];
  const pos = [[24, 92, 300, 200, -4], [410, 78, 78, 166, 5], [270, 226, 250, 156, 3], [22, 268, 232, 144, 5], [352, 268, 236, 147, -5]];
  return {
    'Portafolio.psd': [
      { n: 'Background', k: 'bg', a: '#20305e', b: '#c25a3a', i: `<b>${esc(p.profile.name)}</b><p>${esc(p.profile.roleFull)}</p><p>${esc(p.profile.lead)}</p>` },
      ...p.cases.map((c, i) => ({ n: c.name, k: 'img', s: c.media.images.map(m => m.src), p: pos[i % 5], i: `<b>${esc(c.name)}</b><p>${esc(c.meta)}</p><p>${esc(c.description)}</p><p>Keywords: ${esc(c.stack.join(', '))}</p>${c.link ? `<p>${ext(c.link.href, c.link.label)}</p>` : ''}` })),
      { n: 'Título', k: 'txt', t: p.profile.name, x: 26, y: 62, z: 50, c: '#ffffff', sh: 1, i: `<b>${esc(p.copy.contactHeading)}</b><p>${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')} · ${ext(p.links.github, 'GitHub')}</p>` },
    ],
    'Trayectoria.psd': [
      { n: 'Background', k: 'bg', a: '#f3ead2', b: '#b9cbd6', i: `<b>${esc(p.copy.experienceTitle)}</b><p>Una capa por empresa. Apaga las de arriba y retrocedes en el tiempo.</p>` },
      ...[...p.experience].reverse().map((j, i) => ({ n: j.org, k: 'card', x: 26 + i * 62, y: 330 - i * 72, w: 300, h: 74, c: COL[i % 7], t: j.org, d: j.period, i: `<b>${esc(j.org)}</b> (${esc(j.period)})${j.roles.map(r => `<p><b>${esc(r.title)}</b> ${esc(r.desc)}</p>`).join('')}` })),
    ],
    'Proyectos.psd': [
      { n: 'Background', k: 'bg', a: '#111111', b: '#4b4b5c', i: `<b>${esc(p.copy.projectsHeading)}</b><p>${esc(p.copy.projectsIntro)}</p>` },
      ...p.projects.map((x, i) => ({ n: x.short, k: 'card', x: 16 + (i % 3) * 194, y: 20 + Math.floor(i / 3) * 79, w: 180, h: 66, c: COL[i % 7], t: x.short, d: '', i: `<b>${esc(x.short)}</b><p>${esc(x.title)}</p><p>${esc(x.note)}</p><p><a href="${projectUrl(x)}">Ver el caso</a></p>` })),
    ],
    'Metodo.psd': [
      { n: 'Background', k: 'bg', a: '#e8e8e8', b: '#8aa0a8', i: `<b>${esc(p.copy.waysTitle)}</b><p>Lo de encima es cómo trabajo y cómo lidero. Lo que hago fuera del trabajo quedó en las capas de abajo.</p>` },
      ...p.hobbies.map((x, i) => ({ n: x.title, k: 'card', x: 14 + i * 195, y: 336, w: 180, h: 70, c: '#59636b', t: x.title.split(' ')[0], d: p.copy.hobbiesTitle, i: `<b>${esc(x.title)}</b><p>${esc(x.desc)}</p>` })),
      ...p.stackGroups.map((g, i) => ({ n: 'Stack: ' + g.label, k: 'card', x: 14 + i * 146, y: 250, w: 136, h: 72, c: '#2a62b8', t: g.label.split(' ')[0], d: `${g.items.length} herramientas`, i: `<b>${esc(g.label)}</b><p>${esc(g.items.join(', '))}</p>` })),
      ...[...p.waysOfWorking, ...p.leadership].map((x, i) => ({ n: x.title.replace(/\.$/, ''), k: 'card', x: 14 + (i % 2) * 292, y: 14 + Math.floor(i / 2) * 57, w: 280, h: 48, c: i < 4 ? '#d8432f' : '#2f7f4f', t: x.title.replace(/\.$/, ''), d: '', i: `<b>${esc(x.title)}</b><p>${esc(x.desc)}</p>` })),
    ],
  };
}

/** @type {[string,string,string][]} */
const TOOLS = [
  ['marquee', 'Marquee (M)', '<path d="M3 4h14v12H3z" fill="none" stroke-dasharray="2.500 2"/>'],
  ['move', 'Move (V)', '<path d="M10 1l3 4h-2v4h4V7l4 3-4 3v-2h-4v4h2l-3 4-3-4h2v-4H5v2l-4-3 4-3v2h4V5H7z" fill="#000" stroke="none"/>'],
  ['zoom', 'Zoom (Z)', '<circle cx="8" cy="8" r="5" fill="#fff"/><path d="M12 12l6 6" stroke-width="3"/><path d="M8 5.500v5M5.500 8h5"/>'],
  ['type', 'Type (T)', '<path d="M4 3h12v4h-1c0-2-1-2-3-2v10c0 1 1 1 2 1v1H6v-1c1 0 2 0 2-1V5C6 5 5 5 5 7H4z" fill="#000" stroke="none"/>'],
  ['bucket', 'Paint bucket (K)', '<path d="M4 9l6-6 7 7-6 6z" fill="#fff"/><path d="M10 3V1M17 10c2 3 2 6 1 7s-2-2-1-7z" fill="#000"/>'],
  ['gradient', 'Gradient (G)', '<path d="M2 5h16v10H2z" fill="#fff"/><path d="M3 6h3v8H3z" fill="#000"/><path d="M6 6h3v8H6z" fill="#555" stroke="none"/><path d="M9 6h3v8H9z" fill="#999" stroke="none"/>'],
  ['line', 'Line (N)', '<path d="M3 17L17 3" stroke-width="1.500"/>'],
  ['eyedropper', 'Eyedropper (I)', '<path d="M3 17l1-4 7-7 3 3-7 7zM11 4l2-2c2-1 5 2 4 4l-2 2z" fill="#fff"/><path d="M10 4l6 6" stroke-width="2"/>'],
  ['eraser', 'Eraser (E)', '<path d="M3 13L11 4h6l-8 9z" fill="#fff"/><path d="M3 13h6v4H3zM9 13l8-9v4l-8 9z" fill="#bbb"/>'],
  ['pencil', 'Pencil (Y)', '<path d="M3 17l2-5L14 3l3 3-9 9z" fill="#fff"/><path d="M3 17l1-3 2 2z" fill="#000"/>'],
  ['airbrush', 'Airbrush (A)', '<path d="M8 12l7-9 3 2-7 9z" fill="#fff"/><path d="M8 12l3 2-4 1zM5 15h1M3 17h1M3 14h1M6 18h1" stroke-width="1.300"/>'],
  ['brush', 'Paintbrush (B)', '<path d="M9 10l7-8 2 2-7 8z" fill="#fff"/><path d="M9 10l2 2c0 4-4 6-8 5 3-1 2-6 6-7z" fill="#000"/>'],
  ['smudge', 'Smudge (U)', '<path d="M4 17c0-5 2-6 5-7L16 3c2 0 2 2 1 3l-4 4c2 2 0 6-3 7z" fill="#fff"/>'],
  ['flare', 'Lens flare: el filtro de 1994', '<circle cx="10" cy="10" r="3" fill="#000"/><path d="M10 1v5M10 14v5M1 10h5M14 10h5M4 4l3 3M13 13l3 3M16 4l-3 3M7 13l-3 3"/>'],
];
/** @type {[string,[string,string][]][]} */
const MENUS = [
  ['File', [...['Portafolio.psd', 'Trayectoria.psd', 'Proyectos.psd', 'Metodo.psd'].map(n => /** @type {[string,string]} */ (['open:' + n, 'Open ' + n])), ['-', ''], ['revert', 'Revert'], ['export', 'Export PNG...'], ['info', 'File Info...']]],
  ['Edit', [['undo', 'Undo'], ['-', ''], ['fill', 'Fill with foreground'], ['clear', 'Clear'], ['swap', 'Exchange colors']]],
  ['Image', [['f:invert', 'Invert'], ['f:gray', 'Desaturate'], ['f:post', 'Posterize'], ['bc', 'Brightness/Contrast...'], ['-', ''], ['flip', 'Flip Horizontal'], ['rot', 'Rotate 15°']]],
  ['Filter', [['last', 'Last Filter'], ['-', ''], ['f:blur', 'Gaussian Blur'], ['f:sharp', 'Sharpen'], ['f:noise', 'Add Noise'], ['f:mosaic', 'Mosaic'], ['f:edges', 'Find Edges'], ['f:emboss', 'Emboss'], ['f:twirl', 'Twirl'], ['f:flare', 'Lens Flare']]],
  ['Select', [['all', 'All'], ['none', 'None']]],
  ['Window', [['pal', 'Hide Palettes'], ['z:1', 'Zoom 1:1'], ['z:2', 'Zoom 2:1'], ['-', ''], ['about', 'About Photoshop...']]],
];

const CSS = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
*{box-sizing:border-box}body{--fsr:10px;--fsb:8px;margin:0;height:100vh;overflow:hidden;background:#6b6b9b repeating-conic-gradient(#6b6b9b 0 25%,#7a7aa8 0 50%) 0/4px 4px;font:11px/1.35 Geneva,"Lucida Grande",Verdana,sans-serif;color:#000}
button,input,select{font:inherit;color:#000}h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.mb{position:relative;z-index:50;height:21px;background:#fff;border-bottom:1px solid #000;display:flex;padding:0 10px;font:700 12px Chicago,Charcoal,"Lucida Grande",Verdana,sans-serif}.mn{position:relative}.mn>button{border:0;background:none;height:20px;padding:0 9px;font:inherit;cursor:default}.mn>button[aria-expanded=true]{background:#000;color:#fff}
.dd{position:absolute;left:0;top:20px;background:#fff;border:1px solid #000;box-shadow:2px 2px 0 #0009;min-width:180px;padding:3px 0}.dd button{display:block;width:100%;border:0;background:none;text-align:left;padding:3px 18px;font:inherit;white-space:nowrap}.dd button:hover,.dd button:focus{background:#000;color:#fff;outline:0}.dd hr{border:0;border-top:1px dotted #000;margin:3px 0}
.mb a{margin-left:auto;color:#000;align-self:center;font-weight:400}.mb a+a{margin-left:12px}
.ws{position:absolute;inset:21px 0 0;display:grid;grid-template-columns:62px minmax(0,1fr) 218px;gap:8px;padding:8px}
.w{background:#ddd;border:1px solid #000;box-shadow:1px 1px 0 #0008,inset 1px 1px #fff,inset -1px -1px #999;min-width:0}
.tb{height:17px;border-bottom:1px solid #000;background:repeating-linear-gradient(#fff 0 1px,#8d8d8d 1px 2px) content-box,#ddd;padding:3px 4px;text-align:center;line-height:11px}.tb b{background:#ddd;padding:0 8px;font:700 11px/11px Chicago,Charcoal,"Lucida Grande",Verdana,sans-serif}
.tl{display:grid;grid-template-columns:1fr 1fr;gap:0;background:#000;border-top:0}.tl button{height:27px;border:1px solid;border-color:#fff #888 #888 #fff;background:#ddd;padding:3px;margin:0 1px 1px 0;cursor:default}.tl button[aria-pressed=true]{background:#555;border-color:#000}.tl button[aria-pressed=true] svg{filter:invert(1)}.tl svg{width:19px;height:19px;display:block;margin:auto}
.cl{position:relative;height:58px}.cl button,.cl input{position:absolute;padding:0;border:1px solid #000;outline:1px solid #fff;outline-offset:-2px}#fg{left:6px;top:7px;width:28px;height:28px;z-index:1;background:none}#fg::-webkit-color-swatch-wrapper{padding:0}#fg::-webkit-color-swatch{border:0}#bgc{left:24px;top:24px;width:28px;height:28px}.cl .sw{right:3px;top:3px;width:18px;height:18px;border:0;outline:0;background:none;font-size:14px;line-height:1}
.dw{display:flex;flex-direction:column;align-self:start;max-height:100%;justify-self:center;max-width:100%}.cw{overflow:auto;background:#9a9a9a;line-height:0;position:relative;touch-action:none}#cv{background:#fff;image-rendering:auto;touch-action:none;display:block}
#cv[data-t=move]{cursor:move}#cv[data-t=type]{cursor:text}#cv[data-t=zoom]{cursor:zoom-in}#cv{cursor:crosshair}
#ants{position:absolute;pointer-events:none;border:1px dashed #000;outline:1px dashed #fff;outline-offset:-1px;animation:an .5s infinite alternate}@keyframes an{to{border-color:#fff;outline-color:#000}}
.st{display:flex;gap:8px;padding:2px 6px;border-top:1px solid #000;line-height:14px;white-space:nowrap;overflow:hidden}.st span{border-right:1px solid #888;padding-right:8px}.st span:last-child{border:0;flex:1;overflow:hidden;text-overflow:ellipsis}
.ps{display:flex;flex-direction:column;gap:8px;min-height:0}.pl .hd{height:11px;border-bottom:1px solid #000;background:repeating-linear-gradient(#fff 0 1px,#999 1px 2px)}.tabs{display:flex;background:#aaa;padding:3px 3px 0;border-bottom:1px solid #fff}.tabs button{border:1px solid #000;border-bottom:0;border-radius:5px 5px 0 0;background:#bbb;padding:1px 8px 2px;margin-bottom:-1px}.tabs button[aria-selected=true]{background:#ddd;padding-bottom:3px}.pb{padding:6px}
.pb label{display:flex;align-items:center;gap:5px;margin:2px 0}.pb input[type=range]{flex:1;min-width:0;height:14px;accent-color:#444}.pb select{border:1px solid #000;background:#fff;max-width:100px;box-shadow:1px 1px 0 #000}
.br{display:grid;grid-template-columns:repeat(6,1fr);border:1px solid #000;background:#000;gap:1px}.br button{height:27px;border:0;background:#fff;display:grid;place-items:center;padding:0}.br button[aria-pressed=true]{outline:2px solid #000;outline-offset:-3px}.br i{background:#000;border-radius:50%;display:block}
.sws{display:grid;grid-template-columns:repeat(12,1fr);gap:1px;background:#000;border:1px solid #000}.sws button{height:15px;border:0;padding:0}
.ly{flex:1;min-height:120px;display:flex;flex-direction:column}.ly .pb{flex:1;min-height:0;display:flex;flex-direction:column}#ll{list-style:none;margin:4px 0;padding:0;border:1px solid #000;background:#fff;overflow:auto;flex:1;min-height:70px}
#ll li{display:flex;align-items:center;gap:5px;border-bottom:1px solid #999;height:34px;padding:0 4px;background:#ddd;touch-action:pan-y;user-select:none}#ll li.s{background:#fff;font-weight:700}#ll li.dr{box-shadow:inset 0 3px #000}#ll canvas{width:40px;height:28px;border:1px solid #000;background:#fff repeating-conic-gradient(#ccc 0 25%,#fff 0 50%) 0/6px 6px;flex:none}#ll .e{width:20px;height:24px;padding:0;border:1px solid #999;background:#eee;flex:none}#ll .e svg{width:16px;display:block;margin:auto}#ll .nm{flex:1;min-width:0;text-align:left;border:0;background:none;font:inherit;height:100%;padding:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt{display:flex;gap:3px;flex-wrap:wrap}.bt button,.d button{border:1px solid #000;border-radius:4px;background:#eee;padding:2px 8px;box-shadow:inset 1px 1px #fff,inset -1px -1px #aaa}.bt button:active,.d button:active{background:#555;color:#fff}
#inf{max-height:150px;overflow:auto;font-size:11px;background:#fff;border:1px solid #000;padding:6px;overflow-wrap:anywhere}#inf p{margin:3px 0}#inf a{color:#00c}
.d{position:absolute;z-index:60;left:50%;top:22%;transform:translateX(-50%);width:350px;max-width:94vw;background:#ddd;border:1px solid #000;box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 3px #888,3px 3px 0 #0006;padding:16px}.d h2{font:700 12px Chicago,Charcoal,"Lucida Grande",Verdana,sans-serif;margin:0 0 8px}.d p{margin:6px 0}.d .r{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}.d .r button:last-child{outline:2px solid #000;outline-offset:2px;border-radius:5px}.d label{display:flex;gap:8px;align-items:center;margin:7px 0}.d label>:last-child{flex:1;min-width:0}.d input,.d select{border:1px solid #000;background:#fff;padding:3px}.bar{height:12px;border:1px solid #000;background:#fff}.bar i{display:block;height:100%;width:0;background:#444}.d a{color:#00c}
:focus-visible{outline:2px solid #226;outline-offset:1px}
body.np .ps{display:none}body.np .ws{grid-template-columns:62px minmax(0,1fr)}
@media (max-width:760px){body{height:auto;overflow:auto;--fsb:12px}.ws{position:static;grid-template-columns:minmax(0,1fr)!important;padding:5px;gap:6px}.tl{grid-template-columns:repeat(7,1fr)}.tl button{height:36px}.tbx{display:grid;grid-template-columns:1fr 62px}.tbx .tb{display:none}.mb{overflow:visible;padding:0;font-size:11px;height:30px}.mn>button{padding:0 6px;height:29px}.dd{top:29px}.dd button{padding:8px 16px}.mb a{font-size:10px;margin-right:4px}.mb a+a{display:none}.mn:nth-child(n+5) .dd{left:auto;right:0}#ll{max-height:250px}#ll li{height:40px}.ps{display:grid}.br button{height:36px}.sws button{height:26px}}
@media (prefers-reduced-motion:reduce){#ants{animation:none}}
</style>`;

const JS = String.raw`
(function(){var $=K.$,el=K.el,D=JSON.parse($('#dat').textContent),EX={},W=720,H=504,cv=$('#cv'),X=cv.getContext('2d'),L=[],cur=0,prev=null,undone=false,tool='move',fg='#d8432f',bg='#ffffff',size=13,op=1,sel=null,zoom=1,name='',last=null,nf=0,img={},drag=null;
function C(){var c=document.createElement('canvas');c.width=W;c.height=H;return c}
function copy(c){var d=C();d.getContext('2d').drawImage(c,0,0);return d}
function load(s){if(img[s])return img[s];return img[s]=new Promise(function(r){var i=new Image();i.onload=i.onerror=function(){r(i)};i.src=s})}
function draw(l,ims){var c=C(),x=c.getContext('2d'),g,i;x.imageSmoothingQuality='high';x.scale(1.2,1.2);
 if(l.k==='bg'){g=x.createLinearGradient(0,0,600,420);g.addColorStop(0,l.a);g.addColorStop(1,l.b);x.fillStyle=g;x.fillRect(0,0,W,H)}
 if(l.k==='img'){var p=l.p;x.translate(p[0]+p[2]/2,p[1]+p[3]/2);x.rotate(p[4]*Math.PI/180);ims.forEach(function(m,i){var o=ims.length>1?(i-1)*p[2]*.8:0;x.save();x.translate(o,Math.abs(i-1)*(ims.length>1?14:0));x.shadowColor='#000a';x.shadowBlur=14;x.shadowOffsetY=7;x.fillStyle='#fff';x.fillRect(-p[2]/2-5,-p[3]/2-5,p[2]+10,p[3]+10);x.shadowColor='transparent';if(m.width){var q=Math.min(m.width/p[2],m.height/p[3]);x.drawImage(m,(m.width-p[2]*q)/2,0,p[2]*q,p[3]*q,-p[2]/2,-p[3]/2,p[2],p[3])}x.restore()})}
 if(l.k==='txt'){x.font='italic 700 '+l.z+'px "Times New Roman",serif';if(l.sh){x.shadowColor='#000c';x.shadowBlur=7;x.shadowOffsetX=5;x.shadowOffsetY=5}x.fillStyle=l.c;String(l.t).split('\n').forEach(function(t,i){x.fillText(t,l.x,l.y+i*l.z*1.1)})}
 if(l.k==='card'){x.shadowColor='#0008';x.shadowBlur=9;x.shadowOffsetX=4;x.shadowOffsetY=5;g=x.createLinearGradient(0,l.y,0,l.y+l.h);g.addColorStop(0,l.c);g.addColorStop(1,'#000');x.globalAlpha=1;x.fillStyle=l.c;x.fillRect(l.x,l.y,l.w,l.h);x.shadowColor='transparent';x.fillStyle='#fff3';x.fillRect(l.x,l.y,l.w,4);x.fillStyle='#fff';var z=l.d?21:l.h<50?15:20;x.font='700 '+z+'px Helvetica,Arial,sans-serif';while(x.measureText(l.t).width>l.w-20&&z>9){z--;x.font='700 '+z+'px Helvetica,Arial,sans-serif'}x.fillText(l.t,l.x+11,l.y+(l.d?l.h/2:l.h/2+z*.35));x.font='12px Helvetica,Arial,sans-serif';x.fillText(l.d,l.x+11,l.y+l.h/2+20)}
 return c}
function open(n){var d=D[n];name=n;$('#dt').textContent=n+' (RGB, 1:1)';msg('Leyendo '+n+'...');return Promise.all(d.map(function(l){return Promise.all((l.s||[]).map(load))})).then(function(ims){L=d.map(function(l,i){return {n:l.n,c:draw(l,ims[i]),o:1,m:'source-over',v:true,i:l.i,bg:!i}});cur=L.length-1;prev=null;sel=null;nf=0;ants();ui();msg('Abierto. '+L.length+' capas')})}
function comp(){X.clearRect(0,0,W,H);X.fillStyle='#fff';X.fillRect(0,0,W,H);L.forEach(function(l){if(!l.v)return;X.globalAlpha=l.o;X.globalCompositeOperation=l.m;X.drawImage(l.c,0,0)});X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function msg(t){$('#ms').textContent=t}
function ui(){comp();var u=$('#ll');u.textContent='';for(var i=L.length-1;i>=0;i--)(function(i){var l=L[i],li=el('li',i===cur?'s':''),e=el('button','e'),t=document.createElement('canvas'),b=el('button','nm',l.n);li.dataset.i=i;e.type=b.type='button';e.setAttribute('aria-label',(l.v?'Ocultar ':'Mostrar ')+l.n);e.innerHTML=l.v?'<svg viewBox="0 0 16 10"><path d="M1 5c4-6 10-6 14 0-4 5-10 5-14 0z" fill="#fff" stroke="#000"/><circle cx="8" cy="5" r="2.500"/></svg>':'';t.width=40;t.height=28;t.getContext('2d').drawImage(l.c,0,0,40,28);
  e.onclick=function(v){v.stopPropagation();l.v=!l.v;ui()};b.setAttribute('aria-pressed',i===cur);b.onclick=function(){cur=i;ui();msg('Capa activa: '+l.n)};li.appendChild(e);li.appendChild(t);li.appendChild(b);u.appendChild(li)})(i);
 var l=L[cur];$('#mo').value=l.m;$('#lo').value=Math.round(l.o*100);$('#lv').textContent=Math.round(l.o*100)+'%';$('#inf').innerHTML=l.i||'<p>Capa sin ficha. La hiciste tú.</p>';$('#kb').textContent=Math.round(W*H*3/1024*1)+'K/'+Math.round(W*H*3/1024*L.length)+'K'}
/* Un solo nivel de deshacer: el segundo Undo rehace. */
function snap(){prev={L:L.map(function(l,i){var o={};for(var k in l)o[k]=l[k];if(i===cur)o.c=copy(l.c);return o}),cur:cur};undone=false}
function undo(){if(!prev)return msg('No hay nada que deshacer');var p=prev;prev={L:L,cur:cur};L=p.L;cur=p.cur;undone=!undone;ui();msg(undone?'Undo. Ojo: solo hay un nivel; otro Undo lo rehace.':'Redo')}
function ctx(){var x=L[cur].c.getContext('2d');x.save();if(sel){x.beginPath();x.rect(sel.x,sel.y,sel.w,sel.h);x.clip()}return x}
function ants(){var a=$('#ants');if(!sel||sel.w<2){sel=null;a.hidden=true;return}var k=cv.clientWidth/W;a.hidden=false;a.style.cssText='left:'+sel.x*k+'px;top:'+sel.y*k+'px;width:'+sel.w*k+'px;height:'+sel.h*k+'px'}
function rgb(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function setFg(c){fg=c;$('#fg').value=c}
function dab(x,a,b){var r=size/2,g;if(tool==='pencil'){x.fillStyle=fg;x.fillRect(Math.round(a-r),Math.round(b-r),Math.max(1,size),Math.max(1,size));return}
 if(tool==='eraser'&&!L[cur].bg)x.globalCompositeOperation='destination-out';var c=tool==='eraser'?bg:fg;
 if(tool==='airbrush'){g=x.createRadialGradient(a,b,0,a,b,r*1.6+1);g.addColorStop(0,c);g.addColorStop(1,c+'00');x.globalAlpha=.16*op;x.fillStyle=g;x.fillRect(a-r*2-2,b-r*2-2,r*4+4,r*4+4)}
 else{x.globalAlpha=op;x.fillStyle=c;x.beginPath();x.arc(a,b,Math.max(.6,r),0,7);x.fill()}x.globalAlpha=1;x.globalCompositeOperation='source-over'}
function seg(a,b,c,d){var x=ctx(),n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/Math.max(1,size/6))),i;if(tool==='smudge'){x.globalAlpha=.55;x.drawImage(L[cur].c,a-size,b-size,size*2,size*2,c-size,d-size,size*2,size*2)}else for(i=0;i<=n;i++)dab(x,a+(c-a)*i/n,b+(d-b)*i/n);x.restore();comp()}
function bucket(px,py){var x=L[cur].c.getContext('2d'),I=x.getImageData(0,0,W,H),d=I.data,s=(py*W+px)*4,t=[d[s],d[s+1],d[s+2],d[s+3]],c=rgb(fg),Q=[py*W+px],seen=new Uint8Array(W*H),n=0;while(Q.length){var q=Q.pop();if(seen[q])continue;seen[q]=1;var i=q*4,a=q%W,b=q/W|0;if(sel&&(a<sel.x||b<sel.y||a>=sel.x+sel.w||b>=sel.y+sel.h))continue;if(Math.abs(d[i]-t[0])+Math.abs(d[i+1]-t[1])+Math.abs(d[i+2]-t[2])+Math.abs(d[i+3]-t[3])>90)continue;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255;n++;if(a)Q.push(q-1);if(a<W-1)Q.push(q+1);if(b)Q.push(q-W);if(b<H-1)Q.push(q+W)}x.putImageData(I,0,0);msg('Paint bucket: '+n+' píxeles')}
/* Filtros: cada uno recorre los píxeles de la capa. */
function conv(d,w,h,k,add){var s=new Uint8ClampedArray(d),x,y,i,j,c;for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=(y*w+x)*4;for(c=0;c<3;c++){var v=0;for(j=0;j<9;j++)if(k[j])v+=k[j]*s[i+((j/3|0)-1)*w*4+(j%3-1)*4+c];d[i+c]=v+add}}}
var F={invert:function(d){for(var i=0;i<d.length;i+=4){d[i]=255-d[i];d[i+1]=255-d[i+1];d[i+2]=255-d[i+2]}},gray:function(d){for(var i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=d[i]*.3+d[i+1]*.59+d[i+2]*.11},post:function(d){for(var i=0;i<d.length;i++)if(i%4<3)d[i]=Math.round(d[i]/85)*85},
 noise:function(d){for(var i=0;i<d.length;i+=4){var n=Math.random()*90-45;d[i]+=n;d[i+1]+=n;d[i+2]+=n}},sharp:function(d,w,h){conv(d,w,h,[0,-1,0,-1,5,-1,0,-1,0],0)},emboss:function(d,w,h){conv(d,w,h,[-2,-1,0,-1,0,1,0,1,2],128);F.gray(d)},edges:function(d,w,h){conv(d,w,h,[-1,-1,-1,-1,8,-1,-1,-1,-1],0);F.invert(d)},
 mosaic:function(d,w,h){for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=(y*w+x)*4,j=((y-y%10)*w+x-x%10)*4;d[i]=d[j];d[i+1]=d[j+1];d[i+2]=d[j+2];d[i+3]=d[j+3]}},
 twirl:function(d,w,h){var s=new Uint8ClampedArray(d),R=Math.min(w,h)/2;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var a=x-w/2,b=y-h/2,r=Math.hypot(a,b);if(r>=R)continue;var t=Math.pow(1-r/R,2)*3.2,u=Math.round(w/2+a*Math.cos(t)-b*Math.sin(t)),v=Math.round(h/2+a*Math.sin(t)+b*Math.cos(t)),i=(y*w+x)*4,j=(v*w+u)*4;for(var c=0;c<4;c++)d[i+c]=s[j+c]}}};
var NM={invert:'Invert',gray:'Desaturate',post:'Posterize',blur:'Gaussian Blur',sharp:'Sharpen',noise:'Add Noise',mosaic:'Mosaic',edges:'Find Edges',emboss:'Emboss',twirl:'Twirl',flare:'Lens Flare'};
function flare(fx,fy){var x=L[cur].c.getContext('2d'),g;x.save();if(L[cur].bg)x.globalCompositeOperation='screen';function b(a,c,r,s){g=x.createRadialGradient(a,c,0,a,c,r);s.forEach(function(q){g.addColorStop(q[0],q[1])});x.fillStyle=g;x.fillRect(a-r,c-r,2*r,2*r)}
 b(fx,fy,130,[[0,'#ffffffff'],[.12,'#fff2c0ee'],[.3,'#ff9a3c66'],[1,'#ff600000']]);b(fx,fy,86,[[.86,'#ff800000'],[.93,'#ff804455'],[1,'#ff800000']]);[[.5,16,'#7fd0ff55'],[.8,9,'#8fff9a55'],[1.25,34,'#ffb06038'],[1.6,22,'#a08cff44'],[2,52,'#66a0ff30']].forEach(function(q){var a=fx+(W/2-fx)*q[0],c=fy+(H/2-fy)*q[0];b(a,c,q[1],[[0,q[2]],[.9,q[2]],[1,q[2].slice(0,7)+'00']])});x.restore()}
function filter(k){if(++nf===7){nf=0;return dlg('Could not complete the '+NM[k]+' command because the scratch disks are full.',[el('p',0,'El mensaje más temido de la agencia. Borra algo (o dale OK: aquí el disco sí tiene espacio).')],[['OK',shut]])}
 snap();last=k;var b=el('div','bar'),i=el('i');b.appendChild(i);dlg(NM[k],[b,el('p',0,'Capa: '+L[cur].n)],[]);var t=0,z=setInterval(function(){t+=20;i.style.width=t+'%';if(t<100)return;clearInterval(z);shut();
  if(k==='flare')flare(420,110);else{var x=L[cur].c.getContext('2d'),r=sel||{x:0,y:0,w:W,h:H};if(k==='blur'){var c=copy(L[cur].c),y=ctx();y.clearRect(r.x,r.y,r.w,r.h);y.filter='blur(4px)';y.drawImage(c,0,0);y.restore();if(L[cur].bg){y=L[cur].c.getContext('2d');y.globalCompositeOperation='destination-over';y.drawImage(c,0,0);y.globalCompositeOperation='source-over'}}else{var I=x.getImageData(r.x,r.y,r.w,r.h);F[k](I.data,I.width,I.height);x.putImageData(I,r.x,r.y)}}
  ui();msg(NM[k]+' aplicado a «'+L[cur].n+'»')},55)}
function dlg(t,kids,btns){var d=$('#dlg');d.textContent='';d.hidden=false;d.appendChild(el('h2',0,t));kids.forEach(function(k){d.appendChild(k)});var r=el('div','r');btns.forEach(function(b){var q=el('button',0,b[0]);q.type='button';q.onclick=b[1];r.appendChild(q)});d.appendChild(r);var f=d.querySelector('input,textarea')||r.lastChild;if(f)f.focus()}
function shut(){$('#dlg').hidden=true}
function fld(t,c){var l=el('label',0,t);l.appendChild(c);return l}
function add(n,c){snap();L.push({n:n,c:c,o:1,m:'source-over',v:true,i:''});cur=L.length-1;ui()}
function type(x,y){var t=el('input'),f=el('select'),s=el('select');t.value='Hola';t.maxLength=60;['Times New Roman','Helvetica','Courier New','Comic Sans MS','Impact'].forEach(function(q){f.appendChild(el('option',0,q))});[72,48,36,24,18].forEach(function(q){s.appendChild(el('option',0,q))});function up(){t.style.fontFamily=f.value;t.style.fontSize=Math.min(30,s.value)+'px'}f.onchange=s.onchange=up;t.oninput=function(){msg('Texto: '+t.value)};
 dlg('Type Tool',[fld('Font:',f),fld('Size:',s),fld('Text:',t)],[['Cancel',shut],['OK',function(){var c=C(),q=c.getContext('2d');q.font=s.value+'px "'+f.value+'"';q.fillStyle=fg;q.fillText(t.value,x,y);shut();add(t.value.slice(0,18)||'Texto',c)}]])}
function bc(){var o=copy(L[cur].c),a=el('input'),b=el('input');snap();[a,b].forEach(function(q){q.type='range';q.min=-100;q.max=100;q.value=0;q.oninput=function(){var x=ctx(),r=sel||{x:0,y:0,w:W,h:H};x.clearRect(r.x,r.y,r.w,r.h);x.filter='brightness('+(1+a.value/100)+') contrast('+(1+b.value/100)+')';x.drawImage(o,0,0);x.restore();comp()}});dlg('Brightness/Contrast',[fld('Brightness:',a),fld('Contrast:',b)],[['Cancel',function(){L[cur].c=o;shut();ui()}],['OK',function(){shut();ui();msg('Ajuste aplicado')}]])}
function xform(f){snap();var c=C(),x=c.getContext('2d');x.translate(W/2,H/2);f(x);x.drawImage(L[cur].c,-W/2,-H/2);L[cur].c=c;ui()}
function setZoom(z){zoom=z;cv.style.width=z===1?'min(100%,720px)':W*z+'px';$('#dt').textContent=name+' (RGB, '+z+':1)';$('#zz').textContent=z*100+'%';ants()}
function tl(t){tool=t;cv.dataset.t=t;K.$$('[data-tool]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.tool===t)});msg($('[data-tool='+t+']').getAttribute('aria-label'))}
var A={revert:function(){open(name)},undo:undo,swap:function(){var t=fg;setFg(bg);bg=t;$('#bgc').style.background=bg;msg('Colores intercambiados')},fill:function(){snap();var x=ctx();x.fillStyle=fg;x.globalAlpha=op;x.fillRect(0,0,W,H);x.restore();ui();msg('Relleno')},clear:function(){snap();var x=ctx();if(L[cur].bg){x.fillStyle=bg;x.fillRect(0,0,W,H)}else x.clearRect(0,0,W,H);x.restore();ui();msg('Borrado')},
 'export':function(){comp();cv.toBlob(function(b){var a=el('a');a.href=URL.createObjectURL(b);a.download=name.replace('.psd','.png');a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)});msg('Exportado como '+name.replace('.psd','.png'))},
 info:function(){var d=el('div');d.innerHTML=L[cur].i||'Sin ficha';dlg('File Info: '+L[cur].n,[d],[['OK',shut]])},bc:bc,flip:function(){xform(function(x){x.scale(-1,1)});msg('Volteada')},rot:function(){xform(function(x){x.rotate(Math.PI/12)});msg('Girada 15°')},last:function(){last?filter(last):msg('Todavía no has usado ningún filtro. Empieza por Lens Flare.')},
 all:function(){sel={x:0,y:0,w:W,h:H};ants();msg('Todo seleccionado')},none:function(){sel=null;ants();msg('Sin selección')},pal:function(b){var h=document.body.classList.toggle('np');b.textContent=h?'Show Palettes':'Hide Palettes'},
 about:function(){var d=el('div');d.innerHTML=$('#ab').innerHTML;dlg('About Photoshop',[d],[['OK',shut]])},
 add:function(){add('Layer '+L.length,C());msg('Capa nueva, transparente')},dup:function(){var l=L[cur],c=copy(l.c),i=l.i;add(l.n+' copy',c);L[cur].i=i;ui()},del:function(){if(L[cur].bg||L.length<2)return msg('La capa Background no se borra: es el piso');snap();var n=L[cur].n;L.splice(cur,1);cur=Math.max(0,cur-1);ui();msg('«'+n+'» borrada. Con Undo vuelve.')},
 up:function(){mv(1)},down:function(){mv(-1)},flat:function(){snap();var c=C();c.getContext('2d').drawImage(cv,0,0);L=[{n:'Background',c:c,o:1,m:'source-over',v:true,bg:true,i:L[0].i}];cur=0;ui();msg('Flatten Image: todo quedó en una capa. Así llegaban los archivos del cliente.')}};
function mv(d){var j=cur+d;if(L[cur].bg||j<1||j>=L.length)return msg(L[cur].bg?'Background no se mueve':'No hay más arriba ni más abajo');snap();var t=L[cur];L[cur]=L[j];L[j]=t;cur=j;ui();msg('Orden cambiado')}
K.on('m',function(b,v){var o=b.getAttribute('aria-expanded')==='true';menus();if(!o){b.setAttribute('aria-expanded',true);b.nextElementSibling.hidden=false}});
function menus(){K.$$('[data-m]').forEach(function(b){b.setAttribute('aria-expanded',false);b.nextElementSibling.hidden=true})}
document.addEventListener('click',function(e){if(!e.target.closest('.mn'))menus()});
K.on('a',function(b,v){menus();if(v.indexOf('open:')===0)return open(v.slice(5));if(v.indexOf('f:')===0)return filter(v.slice(2));if(v.indexOf('z:')===0)return setZoom(+v.slice(2));A[v](b)});
K.on('tool',function(b,v){tl(v)});K.on('sz',function(b,v){size=+v;K.$$('[data-sz]').forEach(function(q){q.setAttribute('aria-pressed',q===b)});msg('Pincel de '+v+' píxeles')});K.on('co',function(b,v){setFg(v);msg('Color frontal '+v)});
K.on('tab',function(b,v){var w=b.closest('.pl');K.$$('[data-tab]',w).forEach(function(q){q.setAttribute('aria-selected',q===b);$('#t-'+q.dataset.tab).hidden=q!==b})});
$('#fg').oninput=function(){setFg(this.value);msg('Color frontal '+this.value)};$('#bo').oninput=function(){op=this.value/100;$('#bv').textContent=this.value+'%'};
$('#lo').oninput=function(){L[cur].o=this.value/100;$('#lv').textContent=this.value+'%';comp()};$('#mo').onchange=function(){L[cur].m=this.value;comp();msg('Modo: '+this.options[this.selectedIndex].text)};
function at(e){var r=cv.getBoundingClientRect();return [Math.max(0,Math.min(W-1,(e.clientX-r.left)*W/r.width)),Math.max(0,Math.min(H-1,(e.clientY-r.top)*H/r.height))]}
cv.addEventListener('pointerdown',function(e){if(!L.length)return;var p=at(e),x=p[0]|0,y=p[1]|0;try{cv.setPointerCapture(e.pointerId)}catch(q){}
 if(tool==='eyedropper'){var d=X.getImageData(x,y,1,1).data;setFg('#'+[d[0],d[1],d[2]].map(function(v){return ('0'+v.toString(16)).slice(-2)}).join(''));return msg('Color tomado: '+fg)}
 if(tool==='zoom')return setZoom(zoom===1?2:1);if(tool==='type')return type(x,y);if(tool==='bucket'){snap();bucket(x,y);return ui()}if(tool==='flare'){snap();flare(x,y);ui();return msg('Lens flare sobre «'+L[cur].n+'». Nadie se resistía.')}
 if(tool!=='marquee')snap();drag={x:p[0],y:p[1],lx:p[0],ly:p[1],c:copy(L[cur].c)};if('pencil brush airbrush eraser'.indexOf(tool)>=0)seg(p[0],p[1],p[0],p[1])});
cv.addEventListener('pointermove',function(e){var p=at(e);$('#xy').textContent='X: '+(p[0]|0)+' Y: '+(p[1]|0);if(!drag)return;var x;
 if(tool==='marquee'){sel={x:Math.min(drag.x,p[0])|0,y:Math.min(drag.y,p[1])|0,w:Math.abs(p[0]-drag.x)|0,h:Math.abs(p[1]-drag.y)|0};ants()}
 else if(tool==='move'){x=L[cur].c.getContext('2d');x.clearRect(0,0,W,H);x.drawImage(drag.c,p[0]-drag.x,p[1]-drag.y);comp()}
 else if(tool==='line'||tool==='gradient'){x=L[cur].c.getContext('2d');x.clearRect(0,0,W,H);x.drawImage(drag.c,0,0);x=ctx();x.globalAlpha=op;if(tool==='line'){x.strokeStyle=fg;x.lineWidth=Math.max(1,size/3);x.beginPath();x.moveTo(drag.x,drag.y);x.lineTo(p[0],p[1]);x.stroke()}else{var g=x.createLinearGradient(drag.x,drag.y,p[0]+.1,p[1]);g.addColorStop(0,fg);g.addColorStop(1,bg);x.fillStyle=g;x.fillRect(0,0,W,H)}x.restore();comp()}
 else{seg(drag.lx,drag.ly,p[0],p[1]);drag.lx=p[0];drag.ly=p[1]}});
function end(){if(!drag)return;drag=null;if(tool==='marquee')ants();else ui()}cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
/* Arrastrar una capa sobre otra cambia el orden. */
var dg=null;$('#ll').addEventListener('pointerdown',function(e){var l=e.target.closest('li');if(l&&!e.target.closest('.e'))dg=+l.dataset.i});$('#ll').addEventListener('pointermove',function(e){if(dg==null)return;var t=document.elementFromPoint(e.clientX,e.clientY),l=t&&t.closest('#ll li');K.$$('#ll li').forEach(function(q){q.classList.toggle('dr',q===l&&+q.dataset.i!==dg)})});
addEventListener('pointerup',function(e){if(dg==null)return;var t=document.elementFromPoint(e.clientX,e.clientY),l=t&&t.closest&&t.closest('#ll li'),j=l?+l.dataset.i:dg,i=dg;dg=null;if(i===j||L[i].bg||j<1)return;cur=i;snap();var m=L.splice(i,1)[0];L.splice(j,0,m);cur=j;ui();msg('«'+m.n+'» cambió de lugar')});
document.addEventListener('keydown',function(e){if(/^(INPUT|SELECT)$/.test(e.target.tagName))return;if((e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();return undo()}if(e.metaKey||e.ctrlKey)return;if(e.key==='Escape'){menus();shut()}if(e.key==='Delete'||e.key==='Backspace')return A.clear();var t={m:'marquee',v:'move',z:'zoom',t:'type',k:'bucket',g:'gradient',n:'line',i:'eyedropper',e:'eraser',y:'pencil',a:'airbrush',b:'brush',u:'smudge'}[e.key];if(t)tl(t);if(e.key==='x')A.swap()});
addEventListener('resize',ants);setZoom(1);tl('move');open('Portafolio.psd').then(function(){cur=1;ui()});
})();`;

const SW = ['#000000', '#444444', '#888888', '#bbbbbb', '#ffffff', '#7a1410', '#d8432f', '#ff8a3c', '#e9a820', '#ffe95c', '#9ad04a', '#2f7f4f', '#0c4a34', '#1c8a92', '#6fd3e8', '#2a62b8', '#1a2a78', '#5a3ab0', '#7a3f9a', '#c8347a', '#ff9ac0', '#f1c9a5', '#a8683a', '#5a3418'];

function render(/** @type {Portfolio} */ p) {
  return `${CSS}
<nav class="mb" aria-label="Menú de la aplicación">${MENUS.map(([n, it]) => `<div class="mn"><button type="button" data-m aria-expanded="false" aria-haspopup="true">${n}</button><div class="dd" hidden>${it.map(([a, l]) => a === '-' ? '<hr>' : `<button type="button" data-a="${esc(a)}">${esc(l)}</button>`).join('')}</div></div>`).join('')}<a href="/versions/">Versiones</a><a href="/">Inicio</a></nav>
<main class="ws"><h1>Photoshop 3.0: el portafolio de ${esc(p.profile.name)} por capas</h1>
<div class="w tbx" style="align-self:start"><div class="tb"></div><div class="tl" role="group" aria-label="Herramientas">${TOOLS.map(([k, l, d]) => `<button type="button" data-tool="${k}" aria-pressed="false" aria-label="${l}" title="${l}"><svg viewBox="0 0 20 20" fill="none" stroke="#000" aria-hidden="true">${d}</svg></button>`).join('')}</div><div class="cl"><input type="color" id="fg" value="#d8432f" aria-label="Color frontal"><button type="button" id="bgc" data-a="swap" style="background:#fff" aria-label="Color de fondo: tócalo para intercambiar"></button><button type="button" class="sw" data-a="swap" aria-label="Intercambiar colores">&#8644;</button></div></div>
<section class="w dw" aria-label="Documento"><div class="tb"><b id="dt">Portafolio.psd</b></div><div class="cw"><canvas id="cv" width="720" height="504" aria-label="Lienzo del documento"></canvas><div id="ants" hidden></div></div><div class="st"><span id="zz">100%</span><span id="kb"></span><span id="xy">X: 0 Y: 0</span><span id="ms" role="status"></span></div></section>
<div class="ps"><section class="w pl"><div class="hd"></div><div class="tabs" role="tablist"><button type="button" role="tab" data-tab="br" aria-selected="true">Brushes</button><button type="button" role="tab" data-tab="sw" aria-selected="false">Swatches</button></div><div class="pb"><div id="t-br"><div class="br">${[1, 3, 5, 9, 13, 19].map(n => `<button type="button" data-sz="${n}" aria-pressed="${n === 13}" aria-label="Pincel de ${n} píxeles"><i style="width:${n}px;height:${n}px"></i></button>`).join('')}${[27, 35, 45, 65, 90, 120].map(n => `<button type="button" data-sz="${n}" aria-pressed="false" aria-label="Pincel de ${n} píxeles">${n}</button>`).join('')}</div><label>Opacity <input type="range" id="bo" min="5" max="100" value="100"><span id="bv">100%</span></label></div><div id="t-sw" hidden><div class="sws">${SW.map(c => `<button type="button" data-co="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}</div></div></div></section>
<section class="w pl ly"><div class="hd"></div><div class="tabs" role="tablist"><button type="button" role="tab" data-tab="ly" aria-selected="true">Layers</button><button type="button" role="tab" data-tab="in" aria-selected="false">File Info</button></div><div class="pb"><div id="t-ly" style="display:contents"><label><select id="mo" aria-label="Modo de fusión">${[['source-over', 'Normal'], ['multiply', 'Multiply'], ['screen', 'Screen'], ['overlay', 'Overlay'], ['darken', 'Darken'], ['lighten', 'Lighten'], ['difference', 'Difference'], ['luminosity', 'Luminosity']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select><input type="range" id="lo" min="0" max="100" value="100" aria-label="Opacidad de la capa"><span id="lv">100%</span></label><ul id="ll" aria-label="Capas"></ul><div class="bt"><button type="button" data-a="add">New</button><button type="button" data-a="dup">Copy</button><button type="button" data-a="up" aria-label="Subir capa">&#9650;</button><button type="button" data-a="down" aria-label="Bajar capa">&#9660;</button><button type="button" data-a="flat">Flatten</button><button type="button" data-a="del">Trash</button></div></div><div id="t-in" hidden><p>Escribe tu obra en una capa nueva, ponla en Difference y exporta el PNG desde File. La ficha de cada capa está aquí abajo.</p></div></div></section>
<section class="w pl"><div class="hd"></div><div id="inf" aria-label="Ficha de la capa activa" tabindex="0"></div></section></div></main>
<div class="d" id="dlg" role="dialog" aria-label="Diálogo" hidden></div>
<template id="ab"><p>Recreación del uso de Photoshop 3.0, que salió para Macintosh en septiembre de 1994 y para Windows en noviembre. Fue la primera versión con capas.</p><p>Los iconos, los filtros y el código son propios. Recreación sin relación con la marca.</p><p><a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p></template>
<script type="application/json" id="dat">${JSON.stringify(docs(p)).replace(/</g, '\\u003c')}</script>${kit('photoshop-1994')}<script>${JS}</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'photoshop-1994', title: 'Photoshop 3.0 (1994) — Iván Santander', render };
