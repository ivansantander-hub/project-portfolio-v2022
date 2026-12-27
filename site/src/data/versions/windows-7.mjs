// @ts-check
/**
 * «Windows 7» (22 de octubre de 2009). La superbarra: iconos anclados con vista
 * previa y listas de accesos, Aero Snap al arrastrar a un borde, Aero Peek,
 * Bibliotecas y notas rápidas.
 */
import { makeDesktop, esc, icon, files, view, winBar, stdMenu, menu } from './_desktop.mjs';
import { CSS_AERO, ORB, explorer, go, aeroStart, SNAP, file, linkIcon } from './_aero.mjs';
import { WIN7 } from './_walls.mjs';

const TOOLS = `<div class="mb">${menu('Organizar', [['Seleccionar todo', 'data-do="selall"'], ['Copiar dirección', 'data-do="copy"'], '-', ['Cerrar', 'data-do="close"']])}${menu('Incluir en biblioteca', [['Trabajo', 'data-open="trabajo"'], ['Proyectos', 'data-open="proyectos"'], ['Sobre mí', 'data-open="sobre"']])}${menu('Ayuda', [['Acerca de esta versión', 'data-open="visor" data-doc="version"']])}</div>`;
const pin = (/** @type {string} */ id, /** @type {string} */ ic, /** @type {string} */ l) => `<button type="button" class="pn" data-pin="${id}" data-open="${id}" aria-label="${l}">${icon(ic)}</button>`;

export default makeDesktop({
  slug: 'windows-7', name: 'Windows 7', title: 'Windows 7 (Aero, 2009) — Iván Santander', palette: 'gloss', wall: WIN7,
  about: `<p>Windows 7 salió el 22 de octubre de 2009 y arregló la mala fama de Vista. Su superbarra unió accesos directos y ventanas abiertas, con vistas previas y listas de accesos; Aero Snap acomodaba ventanas al arrastrarlas a un borde, y las Bibliotecas juntaban carpetas.</p>`,
  css: CSS_AERO + `
body{--bot:40px;--glass:linear-gradient(#dcecfbb8,#a9cbe9a8 30px,#b9d5eea6);--tt:#0a1a2c;--mb:linear-gradient(#fdfeff,#e3edf9 50%,#d3e2f3);--mbt:#1e395b;--sb:#f1f5fb;--aside:#fcfdff;--smenu:linear-gradient(#5b86b3d9,#1c4676e0 40%,#0d2c52e6)}
.mb{border:1px solid #0004;border-bottom:0}.mn>button:hover,.mn.on>button{background:#fff;box-shadow:0 0 0 1px #7da2ce}
.bar{background:linear-gradient(#a7c8e455,#33618c88 3%,#16406ba8 50%,#0d2f55b8);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}.orb{width:38px;height:38px;margin:0 9px 0 7px}
.pn{width:58px;height:39px;display:grid;place-items:center;border:1px solid transparent;background:none;border-radius:3px;margin-right:2px;position:relative}.pn .i{width:28px;height:28px}.pn:hover{background:linear-gradient(#fff6,#fff2);border-color:#fff5}.pn.run{border-color:#0007;box-shadow:inset 0 0 0 1px #fff5;background:linear-gradient(#fff3,#fff1)}.pn.act{background:linear-gradient(#fffa,#fff4)}
.pk{width:15px;align-self:stretch;border:1px solid #0006;border-width:0 0 0 1px;background:linear-gradient(90deg,#fff5,#fff1);box-shadow:inset 1px 0 #fff5}.pk:hover{background:#fff8}
.peek .w{opacity:0;transition:opacity .2s}.peek #desk{outline:0}
#pv,#jl{position:fixed;bottom:45px;z-index:1100;border-radius:6px;padding:9px;background:linear-gradient(#cfe3f5cc,#6e9cc8cc);border:1px solid #0009;box-shadow:inset 0 0 0 1px #fff7,0 4px 14px #0009;backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}
#pv b{display:block;width:190px;font-weight:400;color:#fff;text-shadow:0 0 3px #000;margin-bottom:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#pv div{width:190px;height:126px;overflow:hidden;background:#fff}#pv .w{position:static;transform-origin:0 0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
#jl{padding:0;width:230px;background:#f1f6fc;overflow:hidden}#jl h3{font:400 12px "Segoe UI",sans-serif;color:#1e3287;padding:9px 14px 3px}#jl button{display:flex;gap:8px;align-items:center;width:100%;border:0;background:none;padding:5px 14px;text-align:left}#jl button:hover{background:#d5e9fb}#jl .i{width:16px;height:16px}#jl p{border-top:1px solid #cdd9ea;background:#e3ecf7}
.st{position:absolute;right:24px;top:24px;width:200px;background:#fdf7a8;border-top:18px solid #f6ec7e;box-shadow:2px 3px 9px #0007;font:16px/1.35 "Segoe Print","Comic Sans MS",cursive;color:#333;padding:10px 12px 16px}.st+.st{top:216px;right:48px;background:#c9e7f5;border-color:#aed8ec}
@media (max-width:720px){.st{display:none}.pn{width:42px}.orb{margin:0 3px}.tray{padding:0 5px}.tray [data-clock=corta]{display:none}}
`,
  bar: w => winBar(w),
  open: { '': ['pc'], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre', ['visor', 'leeme']], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => {
    const aside = `<h3>Favoritos</h3>${go('pc', 'folder', 'Bibliotecas')}<h3>Bibliotecas</h3>${go('trabajo', 'pic', 'Trabajo')}${go('proyectos', 'doc', 'Proyectos')}${go('sobre', 'user', 'Sobre mí')}<h3>Red</h3><a href="/versions/">${icon('net')}Versiones</a><a href="/">${icon('web')}Todo el portafolio</a>`;
    const X = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {string} */ detail, /** @type {[number,number,number,number]} */ box) => explorer({ id, title, body, detail, box, aside, tools: TOOLS, crumbs: `<button type="button" data-open="pc">Bibliotecas</button>${id === 'pc' ? '' : `&#9656;<button type="button" data-open="${id}">${title}</button>`}` });
    return [
      X('pc', 'Bibliotecas', `<h3>Bibliotecas</h3><p style="margin:2px 10px;color:#556">Abra una biblioteca para ver sus archivos.</p><div class="fs">${file({ open: 'trabajo', label: 'Trabajo', icon: 'pic', info: `Biblioteca · ${p.cases.length} casos con pantallas reales` })}${file({ open: 'proyectos', label: 'Proyectos', icon: 'doc', info: `Biblioteca · ${p.copy.projectsIntro}` })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'user', info: `Biblioteca · ${p.copy.aboutLead}` })}${file({ open: 'contacto', label: 'Contacto', icon: 'mail', info: p.copy.contactBody })}</div>`, '4 elementos', [150, 40, 720, 450]),
      X('trabajo', 'Trabajo', files(d, 'trabajo', 'visor'), `${p.cases.length} elementos`, [130, 40, 700, 440]),
      X('proyectos', 'Proyectos', files(d, 'proyectos', 'visor'), `${p.projects.length} elementos`, [150, 50, 740, 500]),
      X('sobre', 'Sobre mí', files(d, 'sobre', 'visor'), '7 elementos', [130, 40, 700, 440]),
      { id: 'visor', title: 'Léeme - Windows Internet Explorer', tp: '{} - Windows Internet Explorer', icon: 'web', doc: 'leeme', menu: `<div class="nv"><button type="button" class="rd" data-do="prev" aria-label="Atrás">&#8592;</button><button type="button" class="rd" data-do="next" aria-label="Adelante">&#8594;</button><div class="bc">${icon('web')}<input readonly data-addr aria-label="Dirección" value="http://www.ivansantander.com/"></div></div>${stdMenu()}`, body: view(d, 'leeme'), box: [410, 90, 650, 540] },
      { id: 'contacto', title: 'Windows Live Mail', icon: 'mail', path: 'contacto', menu: TOOLS, body: view(d, 'contacto'), box: [260, 90, 540, 360] },
    ];
  },
  desk: (p) => `<div class="dk">${linkIcon('/versions/', 'Otras versiones', 'net')}${linkIcon(p.links.github, 'GitHub', 'web')}${linkIcon(p.links.linkedin, 'LinkedIn', 'user')}</div>
<div class="st">${esc(p.waysOfWorking[0].title)} ${esc(p.waysOfWorking[1].title)}</div><div class="st">${esc(p.numbers[2].value)} ${esc(p.numbers[2].label)}</div>`,
  shell: (p) => aeroStart(p, go('visor', 'web', 'Internet Explorer', 'leeme') + go('pc', 'folder', 'Bibliotecas') + go('contacto', 'mail', 'Windows Live Mail') + '<hr>' + go('visor', 'doc', 'Trayectoria', 'trayectoria') + go('visor', 'gear', 'Stack', 'stack') + go('visor', 'doc', 'Cómo trabajo', 'como-trabajo'),
    `${go('trabajo', 'pic', 'Trabajo')}${go('proyectos', 'doc', 'Proyectos')}<hr><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><hr><button type="button" data-open="visor" data-doc="version">Ayuda</button><a href="/versions/">Apagar</a>`) +
    `<nav class="bar" aria-label="Barra de tareas"><button type="button" class="orb" data-pop="start" aria-label="Iniciar" aria-expanded="false">${ORB}</button>${pin('visor', 'web', 'Internet Explorer')}${pin('pc', 'folder', 'Bibliotecas')}${pin('trabajo', 'pic', 'Trabajo')}${pin('proyectos', 'doc', 'Proyectos')}${pin('contacto', 'mail', 'Correo')}<div data-tasks hidden></div><div class="tray"><span><span data-clock="h12"></span><br><span data-clock="corta"></span></span></div><button type="button" class="pk" data-do="showdesk" aria-label="Mostrar escritorio"></button></nav><div id="pv" hidden aria-hidden="true"></div><div id="jl" hidden></div>`,
  script: SNAP + `
(function(){var C=window.OS,$=C.$,pv=$('#pv'),jl=$('#jl'),t,pk=$('.pk');
/* Aero Peek: al pasar por el extremo de la barra las ventanas se vuelven cristal. */
pk.addEventListener('mouseenter',function(){document.body.classList.add('peek')});pk.addEventListener('mouseleave',function(){document.body.classList.remove('peek')});
function at(e,b){var r=b.getBoundingClientRect();e.style.left=Math.max(4,Math.min(innerWidth-e.offsetWidth-4,r.left+r.width/2-e.offsetWidth/2))+'px'}
C.$$('.pn').forEach(function(b){
  b.addEventListener('mouseenter',function(){clearTimeout(t);var w=$('#w-'+b.dataset.pin);if(C.small.matches||w.hidden||!jl.hidden){pv.hidden=true;return}t=setTimeout(function(){
    var mn=w.classList.contains('minz');w.classList.remove('minz');var W=w.offsetWidth,c=w.cloneNode(true);if(mn)w.classList.add('minz');
    c.removeAttribute('id');C.$$('[id]',c).forEach(function(x){x.removeAttribute('id')});c.inert=true;c.style.cssText='width:'+W+'px;height:'+Math.round(W*.66)+'px;transform:scale('+190/W+')';c.className='w act';
    pv.innerHTML='<b></b><div></div>';pv.firstChild.textContent=$('.tb h2',w).textContent;pv.lastChild.appendChild(c);pv.hidden=false;at(pv,b)},280)});
  b.addEventListener('mouseleave',function(){clearTimeout(t);pv.hidden=true});b.addEventListener('click',function(){clearTimeout(t);pv.hidden=true});
  /* Lista de accesos con el botón derecho. */
  b.addEventListener('contextmenu',function(e){e.preventDefault();pv.hidden=true;var id=b.dataset.pin,l=C.docs.filter(function(d){return id==='visor'||id==='pc'?d.d==='sobre':d.d===id});jl.innerHTML='<h3>Frecuente</h3>';
    l.slice(0,7).forEach(function(d){var k=document.createElement('button');k.type='button';k.dataset.open='visor';k.dataset.doc=d.id;k.innerHTML='<svg class="i" viewBox="0 0 32 32"><use href="#i-'+d.ic+'"/></svg>';k.appendChild(document.createTextNode(d.n));jl.appendChild(k)});
    var p=document.createElement('p'),o=document.createElement('button');o.type='button';o.dataset.open=id;o.textContent=b.getAttribute('aria-label');p.appendChild(o);jl.appendChild(p);jl.hidden=false;at(jl,b)});
});
document.addEventListener('click',function(){jl.hidden=true});
if(location.pathname===C.base&&!C.small.matches)setTimeout(function(){C.toast('Arrastra una ventana a un borde para acomodarla')},1800)})();`,
});
