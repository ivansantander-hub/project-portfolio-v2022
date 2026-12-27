// @ts-check
/**
 * «GNOME 2» (~2004, versión 2.6). Dos paneles, el menú Aplicaciones · Lugares ·
 * Sistema y, sobre todo, Nautilus ESPACIAL: cada carpeta abre su propia ventana,
 * que recuerda su sitio. Cuatro escritorios virtuales que funcionan.
 */
import { makeDesktop, esc, icon, files, view, ctl, menu, terminal, file, linkIcon } from './_desktop.mjs';

const FOOT = `<svg viewBox="0 0 24 28" width="18" height="21" aria-hidden="true" fill="#3b4a5e"><ellipse cx="12" cy="19" rx="7" ry="8"/><ellipse cx="18.500" cy="7" rx="3.300" ry="5" transform="rotate(12 18 7)"/><ellipse cx="11.500" cy="6" rx="2.300" ry="3.600"/><ellipse cx="6.500" cy="8" rx="1.900" ry="2.900"/><ellipse cx="2.800" cy="11" rx="1.500" ry="2.300"/></svg>`;
const M = (/** @type {string} */ x) => `<div class="mb">${menu(x === 'gedit' ? 'Archivo' : 'Archivo', [['Abrir carpeta personal', 'data-open="pc"'], ['Todas las versiones', 'href="/versions/"'], '-', ['Cerrar ventana', 'data-do="close"'], ['Cerrar todas', 'data-do="closeall"']])}${menu('Editar', [['Seleccionar todo', 'data-do="selall"'], ['Copiar dirección', 'data-do="copy"']])}${menu('Lugares', [['Trabajo', 'data-open="trabajo"'], ['Proyectos', 'data-open="proyectos"'], ['Sobre mí', 'data-open="sobre"'], ['Contacto', 'data-open="contacto"']])}${menu('Ayuda', [['Acerca de esta versión', 'data-open="visor" data-doc="version"']])}</div>`;

export default makeDesktop({
  slug: 'gnome-2', name: 'GNOME 2', title: 'GNOME 2 (~2004) — Iván Santander', palette: 'gloss',
  about: `<p>GNOME 2.6 (marzo de 2004) puso Nautilus en modo «espacial»: cada carpeta era una ventana propia que recordaba su tamaño y su lugar, como si fuera un objeto. Con sus dos paneles y Metacity fue el escritorio de Fedora, Debian y las primeras Ubuntu.</p>`,
  css: `
body{--top:26px;--bot:26px;background:linear-gradient(#4f79a8,#2f537c);font:13px/1.4 "Bitstream Vera Sans","DejaVu Sans",Verdana,sans-serif;color:#1a1a1a}
.w{background:#edeae5;border:1px solid #2f3b49;border-radius:6px 6px 0 0;box-shadow:0 3px 12px #0005;padding:0 3px 3px}
.tb{height:23px;margin:0 -3px 3px;padding:0 4px;gap:6px;border-radius:5px 5px 0 0;background:linear-gradient(#e6e2dc,#c6c0b7);color:#777;font-weight:700;font-size:12px}.act>.tb{background:linear-gradient(#8db0d8,#4f7fb5 50%,#41709f);color:#fff;text-shadow:1px 1px #2c4e74}.tb h2{text-align:center}
.ct{gap:3px}.ct button{width:18px;height:17px;border:1px solid #0006;border-radius:3px;background:linear-gradient(#fff8,#fff1);position:relative}.ct button::before,.c-close::after{content:"";position:absolute;left:50%;top:50%}.c-min::before{width:8px;margin:3px -4px;border-top:2px solid}.c-max::before{width:8px;height:7px;margin:-4px;border:1px solid;border-top-width:2px}.c-close::before,.c-close::after{width:11px;margin:-1px -5.500px;border-top:2px solid;transform:rotate(45deg)}.c-close::after{transform:rotate(-45deg)}
.mn>button{padding:3px 9px;border-radius:3px}.mn.on>button{background:#4b7ab0;color:#fff}.dr{background:#f7f5f2;border:1px solid #9b958c;box-shadow:2px 2px 6px #0004;padding:2px}.dr a,.dr button{padding:5px 24px 5px 12px;color:#1a1a1a}.dr a:hover,.dr button:hover{background:#4b7ab0;color:#fff}hr{border:0;border-top:1px solid #cfc9bf;margin:3px}
.bd{background:#fff;border:1px solid #9b958c}.sb{padding:4px 4px 1px;font-size:12px}.sb button{border:1px solid #a9a297;border-radius:3px;background:linear-gradient(#fbfaf8,#dcd7cf);padding:1px 10px;margin-right:10px}
.fi .i{width:46px;height:46px}.fi.sel span{background:#4b7ab0;color:#fff;border-radius:3px}.fi.sel .i{filter:brightness(.8) hue-rotate(10deg)}.dk{color:#fff;text-shadow:0 1px 2px #000}
.tl{display:flex;gap:4px;padding:3px;border-top:1px solid #fff;border-bottom:1px solid #c5bfb5}.tl button{display:grid;justify-items:center;border:1px solid transparent;border-radius:4px;background:none;padding:2px 9px;font-size:11px}.tl button:hover{border-color:#a9a297;background:#fff8}.tl .i{width:22px;height:22px}
.vw{font-size:13px}a{color:#2a5b93}#w-term .bd,#w-term .tm{background:#fff;color:#000;font:13px/1.35 "Bitstream Vera Sans Mono","DejaVu Sans Mono",monospace}
.pa{position:fixed;left:0;right:0;height:26px;z-index:1000;display:flex;align-items:center;gap:2px;padding:0 5px;background:linear-gradient(#f6f4f1,#dcd8d1);border:solid #a49d92;border-width:0 0 1px}.pa.b{bottom:0;border-width:1px 0 0}.pa .mn>button{display:flex;gap:6px;align-items:center;height:24px}.pa .i{width:18px;height:18px}.pa .r{margin-left:auto;display:flex;align-items:center;gap:10px;padding-right:5px}.pa .q{border:0;background:none;padding:2px 4px}
.pa .dr button,.pa .dr a{display:block}[data-tasks]{flex:1;display:flex;gap:3px;min-width:0}.task{display:flex;gap:6px;align-items:center;flex:0 1 180px;min-width:0;height:21px;border:1px solid #a9a297;border-radius:3px;background:linear-gradient(#fbfaf8,#e0dcd5);padding:0 7px;font-size:12px}.task.act{background:#cbc5bb;box-shadow:inset 0 1px 3px #0003}.task span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.task .i{width:16px;height:16px}
.wsw{display:flex;border:1px solid #7d776d}.wsw button{width:30px;height:18px;border:0;border-right:1px solid #7d776d;background:#b9b3a9;font-size:10px}.wsw button.on{background:#4b7ab0;color:#fff}
@media (max-width:720px){.task{flex:0 1 32px}.task span{display:none}.pa .mn>button{padding:3px 5px}.wsw button{width:22px}.tl{overflow-x:auto}.pa .q{display:none}.pa .r{gap:4px}.pa [data-clock=dia]{display:none}}
`,
  config: { ps: '[ivan@portafolio {}]$ ', sep: '', uname: 'Linux portafolio 2.6.5 GNOME 2.6', nf: 'bash: {}: command not found' },
  bar: w => `${ctl('shade', 'Enrollar')}${icon(w.icon)}<h2 id="t-${w.id}">${esc(w.title)}</h2><span class="ct">${ctl('min', 'Minimizar')}${ctl('max', 'Maximizar')}${ctl('close', 'Cerrar')}</span>`.replace(/<button[^>]*c-shade.*?<\/button>/, ''),
  open: { '': ['pc'], trabajo: ['pc', 'trabajo', ['visor', 'caso-learup']], sobre: ['pc', 'sobre', ['visor', 'leeme']], proyectos: ['pc', 'proyectos'], contacto: ['contacto'] },
  windows: (p, d) => {
    const F = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {number} */ n, /** @type {[number,number,number,number]} */ box) => ({ id, title, icon: 'folder', path: id === 'pc' ? '' : id, menu: M(''), body, box, status: `<button type="button" data-open="pc">${title}</button><span data-detail>${n} elementos</span>` });
    return [
      F('pc', 'Carpeta de Iván', `<div class="fs">${file({ open: 'trabajo', label: 'Trabajo', icon: 'folder' })}${file({ open: 'proyectos', label: 'Proyectos', icon: 'folder' })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder' })}${file({ open: 'visor', doc: 'leeme', label: 'LEEME', icon: 'note' })}${file({ open: 'contacto', label: 'Contacto', icon: 'mail' })}</div>`, 5, [130, 20, 420, 290]),
      F('trabajo', 'Trabajo', files(d, 'trabajo', 'visor'), p.cases.length, [90, 340, 400, 280]),
      F('proyectos', 'Proyectos', files(d, 'proyectos', 'visor'), p.projects.length, [580, 40, 520, 420]),
      F('sobre', 'Sobre mí', files(d, 'sobre', 'visor'), 7, [90, 340, 440, 280]),
      { id: 'visor', title: 'LEEME - gedit', tp: '{} - gedit', icon: 'note', doc: 'leeme', menu: M('gedit') + `<div class="tl"><button type="button" data-open="pc">${icon('folder')}Abrir</button><button type="button" data-do="prev">${icon('doc')}Anterior</button><button type="button" data-do="next">${icon('doc')}Siguiente</button><button type="button" data-do="copy">${icon('cards')}Copiar</button></div>`, body: view(d, 'leeme'), box: [570, 90, 600, 540] },
      { id: 'contacto', title: 'Evolution - Correo', icon: 'mail', path: 'contacto', menu: M(''), body: view(d, 'contacto'), box: [300, 90, 560, 370] },
      { id: 'term', title: 'ivan@portafolio:~', icon: 'term', body: terminal('Escribe help para ver las órdenes.\n'), box: [260, 160, 640, 380] },
    ];
  },
  desk: () => `<div class="dk">${file({ open: 'pc', label: 'Equipo', icon: 'pc' })}${file({ open: 'pc', label: 'Carpeta de Iván', icon: 'folder' })}${file({ open: 'term', label: 'Terminal', icon: 'term' })}${linkIcon('/versions/', 'Otras versiones', 'net')}</div>`,
  shell: (p) => `<nav class="pa" aria-label="Panel superior">${menu(FOOT + 'Aplicaciones', [['Editor de textos', 'data-open="visor" data-doc="leeme"'], ['Correo', 'data-open="contacto"'], ['Terminal', 'data-open="term"'], ['Navegador de archivos', 'data-open="pc"']])}${menu('Lugares', [['Carpeta personal', 'data-open="pc"'], ['Trabajo', 'data-open="trabajo"'], ['Proyectos', 'data-open="proyectos"'], ['Sobre mí', 'data-open="sobre"'], '-', ['LinkedIn', `href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"`], ['GitHub', `href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"`]])}${menu('Sistema', [['Acerca de GNOME', 'data-open="visor" data-doc="version"'], ['Todo el portafolio', 'href="/"'], '-', ['Cerrar sesión', 'href="/versions/"']])}<button type="button" class="q" data-open="term" aria-label="Terminal">${icon('term')}</button><button type="button" class="q" data-open="contacto" aria-label="Correo">${icon('mail')}</button><span class="r"><span data-clock="dia"></span><span data-clock="h24"></span></span></nav>
<nav class="pa b" aria-label="Panel inferior"><button type="button" class="q" data-do="showdesk" aria-label="Mostrar escritorio">${icon('pc')}</button><div data-tasks></div><div class="wsw" aria-label="Escritorios">${[1, 2, 3, 4].map(n => `<button type="button" data-ws="${n}"${n === 1 ? ' class="on"' : ''} aria-label="Escritorio ${n}">${n}</button>`).join('')}</div></nav>`,
  script: '',
});
