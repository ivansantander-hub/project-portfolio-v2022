// @ts-check
/**
 * «Amiga Workbench 1.3» (1988). Cuatro colores, cajones en lugar de carpetas,
 * la demo de la pelota (Boing Ball), el programa «Say» que de verdad habla, la
 * CLI y la Guru Meditation.
 */
import { makeDesktop, esc, icon, view, ctl, menu, terminal, file, inDir } from './_desktop.mjs';

export default makeDesktop({
  slug: 'amiga-workbench', name: 'Amiga Workbench', title: 'Amiga Workbench 1.3 (1988) — Iván Santander', palette: 'amiga',
  about: `<p>Workbench 1.3 salió en 1988 para los Amiga 500 y 2000. Usaba cuatro colores —azul, blanco, negro y naranja—, llamaba «cajones» a las carpetas y permitía enviar una ventana al fondo con un botón. La pelota que rebota fue la demo que Commodore-Amiga mostró en enero de 1984, y el sistema traía un sintetizador de voz. Sus fallos graves mostraban la «Guru Meditation».</p>`,
  css: `
body{--top:22px;background:#05a;font:700 15px/1.3 "Topaz","Topaz New","Courier New",monospace;color:#fff;-webkit-font-smoothing:none}
.w{background:#05a;border:2px solid #fff}
.tb{height:22px;background:repeating-linear-gradient(#fff 0 2px,#05a 2px 4px);color:#05a;gap:2px}.act>.tb{background:#fff}.tb h2{padding:0 6px;background:#fff;flex:0 1 auto;font-size:15px}.tb .ct{margin-left:auto}.tb button{width:26px;height:22px;border:0;border-left:2px solid #05a;background:#fff;position:relative;flex:none;padding:0}.tb .c-close{border-left:0;border-right:2px solid #05a}.c-close::before{content:"";position:absolute;inset:4px 7px;background:#05a;border:3px solid #002;outline:0}.c-back::before,.c-front::before,.c-back::after,.c-front::after{content:"";position:absolute;width:12px;height:9px;border:2px solid #002}.c-back::before,.c-front::after{left:3px;top:3px;background:#002}.c-back::after,.c-front::before{left:9px;top:8px;background:#fff}.tb button:active{background:#f80}
.bd{scrollbar-color:#fff #05a}.gz{display:flex;height:100%}.gz .fs{flex:1;overflow:auto}
.fi{width:104px;padding:6px 0}.fi .i{width:52px;height:40px}.fi.sel .i{filter:invert(1)}.fi.sel span{background:#f80;color:#002}.dk{left:auto;right:2px;width:112px;flex-flow:column}
.vw{background:#fff;color:#002;font-weight:400}.vw h3,.vw h4,.vw b{font-weight:700}a{color:#05a}.shot{image-rendering:pixelated;filter:grayscale(1) contrast(1.4)}
.top{position:fixed;inset:0 0 auto;height:22px;z-index:1000;background:#fff;color:#05a;display:flex;align-items:center;padding:0 8px;white-space:nowrap;overflow:visible}.top>b{margin-right:18px}.mn>button{height:22px;padding:0 11px}.mn.on>button{background:#002;color:#fff}.dr{background:#fff;color:#05a;border:2px solid #05a}.dr a,.dr button{padding:2px 14px}.dr a:hover,.dr button:hover{background:#002;color:#f80}hr{border:0;border-top:2px dotted #05a;margin:3px 0}.top .r{margin-left:auto}
#w-cli .bd,#w-cli .tm{background:#05a;color:#fff;font:700 15px/1.3 "Topaz","Courier New",monospace}
#w-boing .bd{background:#aaa;overflow:hidden}#w-boing canvas{width:100%;height:100%;display:block;object-fit:contain;image-rendering:pixelated}
.sy{padding:12px;display:grid;gap:10px;align-content:start;height:100%}.sy textarea{width:100%;height:92px;background:#fff;color:#002;border:0;padding:8px;font:inherit;resize:none}.sy nav{display:flex;gap:8px;flex-wrap:wrap}.sy button{background:#fff;color:#05a;border:0;padding:5px 12px}.sy button:hover{background:#f80;color:#002}
#gu{position:fixed;inset:0;z-index:3000;background:#000;color:#f00;border:0;padding:0;width:100%;display:block;text-align:center;font:700 clamp(13px,2.200vw,20px)/1.7 "Topaz","Courier New",monospace}#gu span{display:block;margin:0;padding:18px;border:8px solid #f00;animation:gu 1.4s steps(1) infinite}@keyframes gu{50%{border-color:#000}}
@media (max-width:720px){.dk{left:0;right:0;width:auto;flex-flow:row wrap}.top>b,.top .r{display:none}.mn>button{padding:0 8px}.fi{width:88px}}
`,
  config: { sep: '', ps: '1.SYS:{}> ', uname: 'Kickstart 34.5, Workbench 34.20', nf: 'Unknown command {}' },
  bar: w => `${ctl('close', 'Cerrar')}<h2 id="t-${w.id}">${esc(w.title)}</h2><span class="ct"><button type="button" class="c-back" data-do="back" aria-label="Enviar al fondo"></button><button type="button" class="c-front" data-do="max" aria-label="Ampliar"></button></span>`,
  open: { '': ['pc', 'boing'], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre', ['visor', 'leeme']], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => {
    const F = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {[number,number,number,number]} */ box) => ({ id, title, icon: 'drawer', path: id === 'pc' ? '' : id, body: `<div class="gz"><div class="fs">${body}</div></div>`, box });
    const L = (/** @type {string} */ dir) => inDir(d, dir).map(x => file({ open: 'visor', doc: x.id, label: x.name, icon: x.icon === 'pic' ? 'pic' : 'doc', info: x.info })).join('');
    return [
      F('pc', 'Portafolio', file({ open: 'trabajo', label: 'Trabajo', icon: 'drawer' }) + file({ open: 'proyectos', label: 'Proyectos', icon: 'drawer' }) + file({ open: 'sobre', label: 'Sobre mí', icon: 'drawer' }) + file({ open: 'contacto', label: 'Contacto', icon: 'mail' }) + file({ open: 'boing', label: 'Boing', icon: 'ball' }) + file({ open: 'say', label: 'Say', icon: 'talk' }) + file({ open: 'cli', label: 'CLI', icon: 'term' }), [30, 24, 480, 300]),
      F('trabajo', 'Trabajo', L('trabajo'), [50, 40, 470, 280]), F('proyectos', 'Proyectos', L('proyectos'), [60, 40, 600, 440]), F('sobre', 'Sobre mí', L('sobre'), [50, 40, 470, 300]),
      { id: 'visor', title: 'Notepad: Léeme', tp: 'Notepad: {}', icon: 'doc', doc: 'leeme', body: view(d, 'leeme'), box: [440, 90, 620, 540] },
      { id: 'contacto', title: 'Contacto', icon: 'mail', path: 'contacto', body: view(d, 'contacto'), box: [260, 90, 560, 340] },
      { id: 'boing', title: 'Boing!', icon: 'ball', body: '<canvas width="320" height="200" role="img" aria-label="Una pelota de cuadros rojos y blancos que rebota"></canvas>', box: [560, 200, 480, 330] },
      { id: 'say', title: 'Say', icon: 'talk', cls: 'fix', box: [370, 150, 480, 240], body: `<div class="sy"><label for="say">Frase para decir en voz alta:</label><textarea id="say">${esc(`Hola. Soy ${p.profile.name}. ${p.profile.lead}`)}</textarea><nav><button type="button" data-do="say">Decir</button><button type="button" data-do="hush">Callar</button></nav></div>` },
      { id: 'cli', title: 'AmigaDOS', icon: 'term', body: terminal('Escribe help para ver las órdenes.\n'), box: [180, 180, 660, 360] },
    ];
  },
  desk: () => `<div class="dk">${file({ open: 'pc', label: 'Portafolio', icon: 'floppy' })}${file({ open: 'boing', label: 'Boing', icon: 'ball' })}${file({ open: 'say', label: 'Say', icon: 'talk' })}${file({ open: 'cli', label: 'CLI', icon: 'term' })}</div>`,
  shell: (p) => `<header class="top"><b>Workbench release 1.3</b>${menu('Workbench', [['Abrir', 'data-open="pc"'], ['Cerrar', 'data-do="close"'], ['Todas las versiones', 'href="/versions/"'], ['Todo el portafolio', 'href="/"']])}${menu('Disco', [['Trabajo', 'data-open="trabajo"'], ['Proyectos', 'data-open="proyectos"'], ['Sobre mí', 'data-open="sobre"'], ['Contacto', 'data-open="contacto"']])}${menu('Especial', [['LinkedIn', `href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"`], ['GitHub', `href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"`], ['Acerca de', 'data-open="visor" data-doc="version"'], '-', ['Error grave…', 'data-do="guru"']])}<span class="r" data-clock="h24"></span></header>
<button type="button" id="gu" data-do="guru" hidden><span>Software Failure. &nbsp; Haz clic para continuar.<br>Guru Meditation #00002019.0000CAFE</span></button>`,
  script: `
(function(){var C=window.OS,$=C.$,c=$('#w-boing canvas'),x=c.getContext('2d'),w=$('#w-boing'),px=90,vx=1.300,py=60,vy=0,rot=0,R=46,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
C.on.guru=function(){var g=$('#gu');g.hidden=!g.hidden};
C.on.say=function(){var s=window.speechSynthesis;if(!s){C.toast('Este navegador no tiene voz');return}s.cancel();var u=new SpeechSynthesisUtterance($('#say').value);u.lang='es-CO';u.pitch=.35;u.rate=.85;s.speak(u)};C.on.hush=function(){if(window.speechSynthesis)speechSynthesis.cancel()};
/* La pelota: 16 gajos y 8 franjas, inclinada, girando y rebotando sobre la cuadrícula. */
function draw(){x.fillStyle='#aaa';x.fillRect(0,0,320,200);x.strokeStyle='#a0a';x.lineWidth=1;x.beginPath();var i,j;for(i=0;i<=15;i++){x.moveTo(40.500+i*16,8);x.lineTo(40.500+i*16,176);x.lineTo(20.500+i*18.670,196)}for(i=0;i<=12;i++){x.moveTo(40,8.500+i*14);x.lineTo(280,8.500+i*14)}for(i=1;i<4;i++){x.moveTo(40-i*5,176.500+i*5);x.lineTo(280+i*5,176.500+i*5)}x.stroke();
x.fillStyle='#0004';x.beginPath();x.ellipse(px+18,py+6,R,R,0,0,7);x.fill();x.save();x.translate(px,py);x.rotate(.28);
for(j=0;j<8;j++){var a=Math.PI*(j/8-.5),b=Math.PI*((j+1)/8-.5);for(i=-1;i<9;i++){var l=(i*22.500+rot%45)*Math.PI/180-Math.PI/2,m=l+22.500*Math.PI/180;l=Math.max(-Math.PI/2,Math.min(Math.PI/2,l));m=Math.max(-Math.PI/2,Math.min(Math.PI/2,m));if(m<=l)continue;x.fillStyle=(i+j)&1?'#fff':'#e00000';x.beginPath();x.moveTo(R*Math.cos(a)*Math.sin(l),R*Math.sin(a));x.lineTo(R*Math.cos(a)*Math.sin(m),R*Math.sin(a));x.lineTo(R*Math.cos(b)*Math.sin(m),R*Math.sin(b));x.lineTo(R*Math.cos(b)*Math.sin(l),R*Math.sin(b));x.fill()}}x.restore()}
draw();if(!still)(function f(){requestAnimationFrame(f);if(!C.vis(w)||document.hidden)return;px+=vx;if(px<R+6||px>314-R){vx=-vx;px+=vx}vy+=.090;py+=vy;if(py>192-R){py=192-R;vy=-4.700}rot+=vx>0?2.200:-2.200;if(rot<0)rot+=360;draw()})()})();`,
});
