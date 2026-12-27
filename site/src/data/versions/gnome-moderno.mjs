// @ts-check
/**
 * «GNOME moderno» (GNOME 40 en adelante, marzo de 2021). Se arranca en la vista
 * de Actividades: escribir es buscar. Ventanas con un solo botón —cerrar—, sin
 * iconos en el escritorio y con el dock dentro de la vista general.
 */
import { makeDesktop, esc, icon, files, view, ctl, terminal } from './_desktop.mjs';
import { go } from './_fluent.mjs';
import { GNOME } from './_walls.mjs';

const pin = (/** @type {string} */ id, /** @type {string} */ ic, /** @type {string} */ l) => `<button type="button" data-pin="${id}" data-open="${id}" aria-label="${l}">${icon(ic)}</button>`;

export default makeDesktop({
  slug: 'gnome-moderno', name: 'GNOME', title: 'GNOME Shell (2021) — Iván Santander', palette: 'flat', wall: GNOME,
  about: `<p>GNOME 40 salió en marzo de 2021 y puso los espacios de trabajo en horizontal. La vista de Actividades lo concentra todo: ventanas, dock y búsqueda. Las ventanas traen solo el botón de cerrar, no hay iconos en el escritorio y las apps comparten el estilo de libadwaita.</p>`,
  css: `
body{--top:30px;background:#241f31;font:14px/1.45 Cantarell,"Adwaita Sans",Inter,system-ui,sans-serif;color:#2a2a2e}
.w{background:#fafafa;border-radius:13px;box-shadow:0 0 0 1px #0002,0 10px 36px #0008;overflow:hidden}.w.max{border-radius:0}
.tb{height:46px;padding:0 9px;background:#ebebed;border-bottom:1px solid #0001}.tb h2{text-align:center;font-weight:700;padding-left:30px}.w:not(.act)>.tb{background:#f6f6f7;color:#999}.tb>.i{display:none}
.ct button{width:25px;height:25px;border:0;border-radius:50%;background:#0000001a;position:relative}.ct button:hover{background:#0003}.ct button::before,.ct button::after{content:"";position:absolute;left:50%;top:50%;width:11px;margin:-1px -5.500px;border-top:2px solid;transform:rotate(45deg)}.ct button::after{transform:rotate(-45deg)}
.fl{display:flex;height:100%}.fl nav{width:190px;flex:none;background:#ebebed;padding:7px;overflow:auto}.fl nav button,.fl nav a{display:flex;align-items:center;gap:11px;width:100%;border:0;background:none;border-radius:8px;padding:8px 11px;text-align:left;text-decoration:none;color:inherit}.fl nav button:hover,.fl nav a:hover{background:#0001}.fl nav .i{width:18px;height:18px}.fl .fs{flex:1;overflow:auto;gap:10px;padding:18px}
.fi{width:108px;border-radius:10px;padding:10px 5px}.fi .i{width:60px;height:60px}.fi:hover{background:#0000000d}.fi.sel{background:#3584e433}
.vw{padding:26px 32px;font-size:15px}.vw p,.vw ul{margin-inline:auto}.vw h3{max-width:47ch;margin-inline:auto;font-weight:800}.vw h4{max-width:64ch;margin-inline:auto}a{color:#1c71d8}.shots{text-align:center}.shots .shot{border-radius:10px}
.edt{display:flex;gap:8px;padding:0 10px 8px;background:#ebebed;border-bottom:1px solid #0001;flex:none}.edt button{border:0;border-radius:7px;background:#0001;padding:5px 14px}.edt button:hover{background:#0002}
#w-term{background:#1e1e1e}#w-term .tb{background:#2b2b2d;color:#eee}#w-term .tm{color:#eee;font:14px/1.4 "Source Code Pro",ui-monospace,monospace}
.top{position:fixed;inset:0 0 auto;height:30px;z-index:1000;background:#000;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 4px;font-weight:700;font-size:13px}.top button{border:0;background:none;height:26px;padding:0 13px;border-radius:13px;font-weight:700}.top button:hover,.top button[aria-expanded=true]{background:#fff3}.top .dots{display:flex;gap:5px;align-items:center;min-width:86px;height:26px}.top .dots i{width:8px;height:8px;border-radius:4px;background:#fff7}.top .dots i:first-child{width:28px;background:#fff}
#cal,#qk{top:36px;background:#36363a;color:#fff;border-radius:18px;padding:16px;box-shadow:0 6px 26px #0008}#cal{left:50%;translate:-50% 0;width:min(480px,94vw)}#cal p{font-size:22px;margin:0 8px 12px}#cal button{display:block;width:100%;border:0;background:#48484d;border-radius:12px;padding:12px 14px;text-align:left;margin-top:8px}#cal button:hover{background:#56565c}#qk{right:6px;width:min(330px,94vw)}#qk.on{display:grid;grid-template-columns:1fr 1fr;gap:10px}#qk>*{border:0;border-radius:24px;background:#4b4b50;color:#fff;padding:13px 16px;text-align:left;text-decoration:none;font-weight:700}#qk>*:first-child{background:#3584e4}
#ov{position:fixed;inset:30px 0 0;z-index:800;display:none;flex-direction:column;align-items:center;pointer-events:none;color:#fff}.expo #ov{display:flex}#ov>*{pointer-events:auto}#ov input{margin-top:16px;width:min(350px,86vw);height:40px;border:0;border-radius:20px;background:#ffffff26;color:#fff;padding:0 20px;text-align:center;outline-offset:0}#ov input::placeholder{color:#ffffffb0}
.expo #desk{top:118px;bottom:108px;overflow:visible;transition:none}.expo .wall{filter:brightness(.42) blur(3px)}.expo .w{cursor:pointer}
#ov [data-results]{display:none;width:min(720px,94vw);margin-top:16px;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;background:#36363af2;border-radius:18px;padding:12px}#ov.finding [data-results]{display:grid}#ov [data-results] button{display:flex;gap:12px;align-items:center;border:0;border-radius:12px;background:none;padding:10px;text-align:left}#ov [data-results] button:hover,#ov [data-results] button:first-child{background:#fff2}#ov small{display:block;opacity:.7}
.dash{margin-top:auto;margin-bottom:14px;display:flex;gap:6px;background:#ffffff1f;border-radius:22px;padding:9px}.dash button,.dash a{width:62px;height:62px;border:0;border-radius:14px;background:none;display:grid;place-items:center;position:relative}.dash button:hover,.dash a:hover{background:#fff2}.dash .i{width:46px;height:46px}.dash .run::after{content:"";position:absolute;bottom:0;width:5px;height:5px;border-radius:50%;background:#fff}
@media (max-width:720px){.fl nav{display:none}.dash{max-width:97vw;gap:0;padding:6px}.dash button,.dash a{width:48px;height:50px}.dash .i{width:36px;height:36px}.top [data-clock=dia]{display:none}.vw{padding:18px 16px}}
`,
  config: { ps: 'ivan@portafolio:~{}$ ', uname: 'Linux portafolio 6.x GNOME', nf: 'bash: {}: orden no encontrada' },
  bar: w => `${icon(w.icon)}<h2 id="t-${w.id}">${esc(w.title)}</h2><span class="ct">${ctl('close', 'Cerrar')}</span>`,
  open: { '': ['pc', ['visor', 'leeme']], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre', ['visor', 'leeme']], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => {
    const side = `<nav aria-label="Lugares">${go('pc', 'star', 'Carpeta personal')}${go('trabajo', 'pic', 'Trabajo')}${go('proyectos', 'doc', 'Proyectos')}${go('sobre', 'user', 'Sobre mí')}${go('contacto', 'mail', 'Contacto')}<a href="/versions/">${icon('net')}Versiones</a><a href="/">${icon('web')}Todo el portafolio</a></nav>`;
    const F = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {[number,number,number,number]} */ box) => ({ id, title, icon: 'folder', path: id === 'pc' ? '' : id, body: `<div class="fl">${side}${body}</div>`, box });
    const f = (/** @type {string} */ o, /** @type {string} */ l, /** @type {string} */ ic, doc = '') => `<a class="fi" href="#w-${o}" data-open="${o}"${doc ? ` data-doc="${doc}"` : ''}>${icon(ic)}<span>${l}</span></a>`;
    return [
      F('pc', 'Carpeta personal', `<div class="fs">${f('trabajo', 'Trabajo', 'folder')}${f('proyectos', 'Proyectos', 'folder')}${f('sobre', 'Sobre mí', 'folder')}${f('contacto', 'Contacto', 'mail')}${f('visor', 'Trayectoria', 'doc', 'trayectoria')}${f('visor', 'Stack', 'gear', 'stack')}</div>`, [60, 60, 720, 470]),
      F('trabajo', 'Trabajo', files(d, 'trabajo', 'visor'), [60, 60, 720, 470]),
      F('proyectos', 'Proyectos', files(d, 'proyectos', 'visor'), [140, 60, 800, 560]),
      F('sobre', 'Sobre mí', files(d, 'sobre', 'visor'), [60, 60, 720, 470]),
      { id: 'visor', title: 'Léeme - Editor de texto', tp: '{} - Editor de texto', icon: 'note', doc: 'leeme', menu: '<div class="edt"><button type="button" data-do="prev">Anterior</button><button type="button" data-do="next">Siguiente</button><button type="button" data-do="copy">Copiar dirección</button></div>', body: view(d, 'leeme'), box: [560, 110, 660, 560] },
      { id: 'contacto', title: 'Contacto', icon: 'mail', path: 'contacto', body: view(d, 'contacto'), box: [340, 100, 560, 390] },
      { id: 'term', title: 'Consola', icon: 'term', body: terminal('Escribe help para ver las órdenes.\n'), box: [280, 120, 720, 430] },
    ];
  },
  shell: (p) => `<header class="top"><button type="button" class="dots" data-do="act" aria-label="Actividades"><i></i><i></i></button><button type="button" data-pop="cal" aria-expanded="false"><span data-clock="dia"></span> &nbsp;<span data-clock="h24"></span></button><button type="button" data-pop="qk" aria-expanded="false" aria-label="Menú del sistema">100 % &#9662;</button></header>
<div class="pop" id="cal"><p data-clock="larga"></p><button type="button" data-open="visor" data-doc="trayectoria"><b>Ahora</b><br>${esc(p.facts[0].v)}</button><button type="button" data-open="contacto"><b>${esc(p.copy.contactHeading)}</b><br>${esc(p.copy.contactBody)}</button></div>
<div class="pop" id="qk"><button type="button" data-open="visor" data-doc="version">Acerca de</button><button type="button" data-open="contacto">Contacto</button><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="/">Todo el portafolio</a><a href="/versions/">Apagar</a></div>
<div id="ov"><input type="search" data-search placeholder="Escribe para buscar" aria-label="Buscar en el portafolio"><div data-results></div><nav class="dash" aria-label="Dock">${pin('pc', 'folder', 'Archivos')}${pin('trabajo', 'pic', 'Trabajo')}${pin('visor', 'note', 'Editor de texto')}${pin('contacto', 'mail', 'Contacto')}${pin('term', 'term', 'Consola')}<a href="/versions/" aria-label="Todas las versiones">${icon('store')}</a></nav></div>`,
  script: `
(function(){var C=window.OS,$=C.$,o=$('#ov'),i=$('input',o),B=document.body;
function on(){B.classList.add('expo');void B.offsetWidth;C.expo(true);if(!C.small.matches)i.focus({preventScroll:true})}
function off(){B.classList.add('expo');C.expo();i.value='';o.classList.remove('finding');$('[data-results]',o).textContent=''}
C.on.act=function(){B.classList.contains('expo')?off():on()};
/* La vista general vive fuera del gestor: aquí se atienden sus clics antes que él. */
document.addEventListener('click',function(e){if(!B.classList.contains('expo'))return;var a=e.target.closest('[data-open]'),w=e.target.closest('.w'),t=e.target.closest('.top,input,a[href]');
if(w){e.preventDefault();e.stopImmediatePropagation();off();C.focus(w);return}
if(a&&o.contains(a)){e.preventDefault();e.stopImmediatePropagation();off();C.open(a.dataset.open,a.dataset.doc);return}
if(t){if(e.target.closest('[data-do=act]')){e.stopImmediatePropagation();off()}else if(!e.target.closest('a[href]'))e.stopImmediatePropagation();return}
e.stopImmediatePropagation();off()},true);
o.addEventListener('input',function(){var f=!!i.value.trim();o.classList.toggle('finding',f);C.wins.forEach(function(w){w.style.opacity=f?0:''})});
i.addEventListener('keydown',function(e){if(e.key==='Enter'){var b=$('[data-results] button',o);if(b)b.click()}});
var off0=off;off=function(){C.wins.forEach(function(w){w.style.opacity=''});off0()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&B.classList.contains('expo')){e.stopImmediatePropagation();off()}},true);
i.addEventListener('input',function(e){e.stopPropagation();var r=$('[data-results]',o);r.textContent='';C.find(i.value).slice(0,9).forEach(function(d){var b=document.createElement('button');b.type='button';b.dataset.open='visor';b.dataset.doc=d.id;b.innerHTML='<svg class="i" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-'+d.ic+'"/></svg>';var s=document.createElement('span'),g=document.createElement('small');s.textContent=d.n;g.textContent=d.i;s.appendChild(g);b.appendChild(s);r.appendChild(b)});if(!r.firstChild)r.textContent='Sin resultados'});
if(location.pathname===C.base&&!C.small.matches)setTimeout(on,350)})();`,
});
