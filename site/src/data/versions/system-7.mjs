// @ts-check
/**
 * «Mac System 7» (13 de mayo de 1991). Finder con vista por iconos o por lista,
 * una pila de HyperCard para «Sobre mí», ayuda en globos, el rompecabezas del
 * menú Apple, ventanas que se pliegan y la bomba.
 */
import { makeDesktop, esc, icon, view, ctl, menu, file, inDir } from './_desktop.mjs';

const APPLE = `<svg viewBox="0 0 20 24" width="14" height="17" aria-label="Menú Apple" role="img"><path d="M10 7c2-2 7-1.500 8.500 1.500-3 2-2.500 6.500.7 8C17.500 21 15 23.500 12.500 22.500c-1.800-.7-3-.7-4.800 0C4 23.700.700 17 1 12.500 1.300 7.500 6 5 10 7zM10 6c0-3 2-5 4-5.500C14.300 3 12.500 5.700 10 6z"/></svg>`;

export default makeDesktop({
  slug: 'system-7', name: 'Mac System 7', title: 'Mac System 7 (1991) — Iván Santander', palette: 'mono',
  about: `<p>System 7 salió el 13 de mayo de 1991. Trajo la multitarea siempre activa, los alias, la ayuda en globos y las carpetas con vista por lista. HyperCard, de 1987, venía con cada Mac: pilas de tarjetas enlazadas, varios años antes de la web.</p>`,
  css: `
body{--fsr:116px;--fsb:12px}
body{--top:21px;background:#b9b9b9 repeating-conic-gradient(#8c8c8c 0 25%,#c9c9c9 0 50%) 0/2px 2px;font:12px/1.4 Geneva,"Helvetica Neue",Verdana,sans-serif;color:#000;cursor:default}
.w{background:#fff;border:1px solid #000;box-shadow:1px 1px #000}
.tb,.top,.dr,.btn,.sb b{font-family:Chicago,ChicagoFLF,"Charcoal","Geneva",Verdana,sans-serif;font-weight:700}
.tb{height:20px;padding:0 6px;border-bottom:1px solid #000;color:#999;position:relative;justify-content:space-between}.act>.tb{color:#000;background:repeating-linear-gradient(#fff 0 1px,#9a9ab8 1px 2px) 0 4px/100% 12px no-repeat}.tb h2{flex:0 1 auto;order:1;background:#fff;padding:0 9px;font-size:12px}.tb button{width:13px;height:13px;border:1px solid #000;background:#fff;outline:1px solid #fff;padding:0;visibility:hidden}.act .tb button{visibility:visible;box-shadow:inset 1px 1px #ccc}.c-close{order:0}.c-max{order:2;position:relative}.c-max::before{content:"";position:absolute;left:0;top:0;width:6px;height:6px;border:solid #000;border-width:0 1px 1px 0}.tb button:active{background:#000}
.bd{scrollbar-color:#aaa #eee}.sb{justify-content:space-between;padding:2px 12px;border-bottom:3px double #000;order:-1}.w .tb{order:-2}
.top{position:fixed;inset:0 0 auto;height:21px;z-index:1000;background:#fff;border-bottom:1px solid #000;display:flex;align-items:center;padding:0 10px;font-size:12px}.top>.mn>button,.top>button{padding:2px 9px;height:20px;border:0;background:none;font-weight:700}.mn.on>button{background:#000;color:#fff;fill:#fff}.top .r{margin-left:auto;padding-right:8px}
.dr{background:#fff;border:1px solid #000;box-shadow:1px 1px #000}.dr a,.dr button{padding:3px 22px 3px 18px;font-weight:700}.dr a:hover,.dr button:hover{background:#000;color:#fff}hr{border:0;border-top:1px dotted #000;margin:3px 0}
.fi span{background:#fff;padding:0 3px}.fi.sel span{background:#000;color:#fff}.fi.sel .i{filter:invert(1)}.dk{left:auto;flex-flow:column;right:4px;width:100px}.dk .bin{margin-top:auto}
.ls{display:none;width:100%;border-collapse:collapse}.ls th{text-align:left;border-bottom:1px solid #000;padding:2px 10px;font-weight:400;text-decoration:underline}.ls td{padding:2px 10px}.ls tr:hover td{background:#000;color:#fff}.ls button{border:0;background:none;display:flex;gap:6px;align-items:center;text-align:left}.ls .i{width:16px;height:16px}.lista .ls{display:table}.lista .fs{display:none}
.vw{font:13px/1.5 Geneva,Verdana,sans-serif}.vw h3{font-family:"New York",Palatino,Georgia,serif}a{color:#000}.shot{filter:grayscale(1) contrast(1.15)}
.btn,.hc nav button{border:1px solid #000;border-radius:8px;background:#fff;padding:3px 16px;font-weight:700}.btn:active,.hc nav button:active{background:#000;color:#fff}.btn.def{outline:3px solid #000;outline-offset:2px}
.hc{height:100%;display:flex;flex-direction:column;background:#fff}.hc .cd{flex:1;margin:10px;border:1px solid #000;box-shadow:3px 3px #000;overflow:auto;min-height:0}.hc nav{display:flex;align-items:center;justify-content:center;gap:14px;padding:4px 10px 12px}
.pz{display:grid;grid-template-columns:repeat(4,1fr);background:#888;gap:1px;height:100%}.pz button{border:0;background:#fff;font:700 17px Chicago,Geneva,sans-serif}.pz button:active{background:#000;color:#fff}.pz .e{background:#888}
.mem{padding:14px}.mem .hd{display:flex;gap:14px;align-items:center;margin-bottom:12px}.mem .hd .i{width:48px;height:48px}.mem dl{display:grid;grid-template-columns:120px 1fr;gap:7px 12px;border-top:1px solid #000;padding-top:10px}.mem dd{border:1px solid #000;height:12px;background:linear-gradient(#777,#777) 0/var(--v) 100% no-repeat}
#w-bomba{border-width:1px;outline:2px solid #000;outline-offset:-5px;padding:6px}#w-bomba .tb{display:none}.bm{display:grid;grid-template-columns:58px 1fr;gap:14px;padding:14px}.bm .i{width:54px;height:54px}.bm nav{grid-column:1/-1;display:flex;justify-content:flex-end;gap:16px}
#gl{position:fixed;z-index:3000;max-width:220px;background:#ffffcc;border:1px solid #000;border-radius:10px;padding:8px 11px;pointer-events:none;box-shadow:1px 1px #000}#gl::after{content:"";position:absolute;left:14px;top:-9px;border:5px solid transparent;border-bottom-color:#000;border-top:0;border-bottom-width:9px}
@media (max-width:720px){.dk{left:0;right:0;width:auto;flex-flow:row wrap}.dk .bin{margin-top:0}.top{padding:0 2px}.top>.mn>button{padding:2px 6px}.top .r{padding-right:3px}.top>.mn:nth-child(4){display:none}}
`,
  config: { dbl: 'shade' },
  bar: w => `${ctl('close', 'Cerrar')}<h2 id="t-${w.id}">${esc(w.title)}</h2>${ctl('max', 'Ampliar')}`,
  open: { '': ['pc'], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre'], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => {
    const F = (/** @type {string} */ id, /** @type {string} */ title, /** @type {{open:string,doc?:string,label:string,icon:string,info?:string}[]} */ xs, /** @type {[number,number,number,number]} */ box, cls = '') => ({ id, title, icon: 'folder', cls, path: id === 'pc' ? '' : id, status: `<span>${xs.length} elementos</span><span>38,2 MB en disco</span><span>1,8 MB disponibles</span>`, box,
      body: `<div class="fs">${xs.map(file).join('')}</div><table class="ls"><thead><tr><th>Nombre</th><th>Clase</th></tr></thead><tbody>${xs.map(x => `<tr><td><button type="button" data-open="${x.open}"${x.doc ? ` data-doc="${x.doc}"` : ''}>${icon(x.icon)}${esc(x.label)}</button></td><td>${esc(x.info || 'carpeta')}</td></tr>`).join('')}</tbody></table>` });
    const L = (/** @type {string} */ dir) => inDir(d, dir).map(x => ({ open: 'visor', doc: x.id, label: x.name, icon: x.icon, info: x.info }));
    return [
      F('pc', 'Macintosh HD', [{ open: 'trabajo', label: 'Trabajo', icon: 'folder' }, { open: 'proyectos', label: 'Proyectos', icon: 'folder' }, { open: 'sobre', label: 'Pila «Sobre mí»', icon: 'cards', info: 'pila de HyperCard' }, { open: 'visor', doc: 'leeme', label: 'Léeme', icon: 'doc', info: 'documento SimpleText' }, { open: 'contacto', label: 'Contacto', icon: 'mail', info: 'documento' }], [40, 30, 460, 250]),
      F('trabajo', 'Trabajo', L('trabajo'), [70, 70, 440, 260]),
      F('proyectos', 'Proyectos', L('proyectos'), [90, 60, 560, 380], 'lista'),
      { id: 'sobre', title: 'Sobre mí', icon: 'cards', path: 'sobre', cls: 'fix', box: [250, 60, 580, 420], doc: 'leeme', body: `<div class="hc"><div class="cd">${view(d, 'leeme')}</div><nav><button type="button" data-do="card" data-n="-1" aria-label="Tarjeta anterior">&#8592;</button><button type="button" data-open="sobre" data-doc="leeme">Inicio</button><span data-cn>1 de 7</span><button type="button" data-do="card" data-n="1" aria-label="Tarjeta siguiente">&#8594;</button></nav></div>` },
      { id: 'visor', title: 'Léeme', tp: '{}', icon: 'doc', doc: 'leeme', body: view(d, 'leeme'), box: [470, 80, 560, 520] },
      { id: 'contacto', title: 'Contacto', icon: 'mail', path: 'contacto', body: view(d, 'contacto'), box: [280, 90, 500, 330] },
      { id: 'mac', title: 'Acerca de este Macintosh', icon: 'pc', cls: 'fix', box: [330, 110, 440, 300], body: `<div class="mem"><div class="hd">${icon('pc')}<div><b>${esc(p.profile.name)}</b><br>Software de sistema 7.0<br>${esc(p.profile.roleShort)}</div></div><dl>${p.stackGroups[0].items.map((s, i) => `<dt>${esc(s)}</dt><dd style="--v:${92 - i * 9}%"></dd>`).join('')}</dl></div>` },
      { id: 'puzzle', title: 'Rompecabezas', icon: 'cards', cls: 'fix', box: [610, 240, 190, 210], body: '<div class="pz"></div>' },
      { id: 'bomba', title: 'Error del sistema', icon: 'mine', cls: 'fix', box: [330, 160, 440, 210], body: `<div class="bm">${icon('mine')}<div><p>Lo sentimos, se ha producido un error del sistema.</p><p>La Papelera estaba vacía: aquí no se bota nada, se versiona.</p></div><nav><button type="button" class="btn" data-do="close">Continuar</button><button type="button" class="btn def" data-do="boot">Reiniciar</button></nav></div>` },
    ];
  },
  desk: () => `<div class="dk">${file({ open: 'pc', label: 'Macintosh HD', icon: 'disk' })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'cards' })}${file({ open: 'contacto', label: 'Contacto', icon: 'mail' })}<div class="bin">${file({ open: 'bomba', label: 'Papelera', icon: 'trash' })}</div></div>`,
  shell: (p) => `<header class="top">${menu(APPLE, [['Acerca de este Macintosh…', 'data-open="mac"'], '-', ['Rompecabezas', 'data-open="puzzle"'], ['HyperCard', 'data-open="sobre"'], ['Todas las versiones', 'href="/versions/"'], ['Todo el portafolio', 'href="/"']])}${menu('Archivo', [['Abrir disco', 'data-open="pc"'], ['Cerrar ventana', 'data-do="close"'], ['Cerrar todas', 'data-do="closeall"']])}${menu('Edición', [['Seleccionar todo', 'data-do="selall"'], ['Copiar dirección', 'data-do="copy"']])}${menu('Visualización', [['por icono', 'data-do="icons"'], ['por nombre', 'data-do="list"']])}${menu('Especial', [['Vaciar Papelera…', 'data-open="bomba"'], ['LinkedIn', `href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"`], ['GitHub', `href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"`], '-', ['Reiniciar', 'data-do="boot"'], ['Apagar equipo', 'href="/versions/"']])}<span class="r" data-clock="h12"></span>${menu('?', [['Mostrar globos', 'data-do="glob"'], ['Acerca de esta versión', 'data-open="visor" data-doc="version"']]).replace('class="dr"', 'class="dr" style="left:auto;right:0"')}</header><div id="gl" role="tooltip" hidden></div>`,
  script: `
(function(){var C=window.OS,$=C.$,s=C.docs.filter(function(d){return d.d==='sobre'}).map(function(d){return d.id}),w=$('#w-sobre');
C.on.card=function(x,b){var i=s.indexOf(w._doc||s[0]);C.load(w,s[(i+ +b.dataset.n+s.length)%s.length])};C.hooks.load.push(function(x){if(x===w)$('[data-cn]').textContent=s.indexOf(w._doc)+1+' de '+s.length});
C.on.list=function(x){if(x&&$('.ls',x))x.classList.add('lista');else C.toast('Elige primero una carpeta')};C.on.icons=function(x){if(x)x.classList.remove('lista')};C.on.boot=function(){location.href=C.base};
/* Rompecabezas de 15 piezas, barajado con movimientos válidos. */
var z=$('.pz'),t=[],e=15,i;for(i=0;i<16;i++)t.push(i<15?i+1:0);function near(a,b){var x=Math.abs(a%4-b%4),y=Math.abs((a>>2)-(b>>2));return x+y===1}function mv(k){t[e]=t[k];t[k]=0;e=k}
for(i=0;i<240;i++){var o=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].filter(function(k){return near(k,e)});mv(o[Math.floor(Math.random()*o.length)])}
function dr(){z.textContent='';t.forEach(function(n,k){var b=document.createElement('button');b.type='button';b.textContent=n||'';b.className=n?'':'e';b.setAttribute('aria-label',n?'Pieza '+n:'Hueco');b.addEventListener('click',function(){if(near(k,e)){mv(k);dr();if(t.slice(0,15).every(function(q,j){return q===j+1}))C.toast('¡Resuelto!')}});z.appendChild(b)})}dr();
/* Ayuda en globos. */
var g=$('#gl'),on=false;C.on.glob=function(x,b){on=!on;b.textContent=on?'Ocultar globos':'Mostrar globos';g.hidden=true;C.toast(on?'Pasa el cursor sobre las cosas':'Globos ocultos')};
document.addEventListener('mousemove',function(v){if(!on)return;var a=v.target,m='',q;if((q=a.closest('.fi')))m=q.textContent+(q.dataset.info?': '+q.dataset.info+'.':'.')+' Haz doble clic para abrirlo.';else if(a.closest('.c-close'))m='Casilla de cierre. Haz clic para cerrar la ventana.';else if(a.closest('.c-max'))m='Casilla de ampliación. Cambia el tamaño de la ventana.';else if(a.closest('.tb'))m='Barra de título. Arrástrala para mover la ventana o haz doble clic para plegarla.';else if(a.closest('.top'))m='Barra de menús. Aquí están las órdenes.';else if(a.id==='desk')m='El escritorio. Aquí viven los discos y la Papelera.';
g.hidden=!m;if(m){g.textContent=m;g.style.left=Math.min(innerWidth-230,v.clientX+4)+'px';g.style.top=Math.min(innerHeight-90,v.clientY+24)+'px'}})})();`,
});
