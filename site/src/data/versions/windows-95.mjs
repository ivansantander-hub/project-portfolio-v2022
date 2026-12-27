// @ts-check
/**
 * «Windows 95» (24 de agosto de 1995). El escritorio como lo estrenó: Mi PC con
 * carpetas que abren su propia ventana, WordPad, MS-DOS, Paint, Buscaminas
 * y el diálogo de bienvenida con «¿Sabía que…?», que aquí cuenta mis cifras.
 */
import { makeDesktop, esc, icon, file, files, linkIcon, stdMenu, view, winBar, terminal, minesBody, MINES, MINES_CSS } from './_desktop.mjs';
import { CSS_9X, FLAG, startMenu, si, paintBody, PAINT } from './_win9x.mjs';

const folder = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {[number,number,number,number]} */ box, n = 0) =>
  ({ id, title, icon: 'folder', body, box, menu: stdMenu('?'), status: `<span>${n} objeto(s)</span>`, path: id === 'pc' ? '' : id });

export default makeDesktop({
  slug: 'windows-95', name: 'Windows 95', title: 'Windows 95 (1995) — Iván Santander', palette: 'pixel',
  about: `<p>Windows 95 salió el 24 de agosto de 1995 y estrenó el botón Inicio, la barra de tareas y el escritorio tal como los conocemos. Cada carpeta abría su propia ventana, y al arrancar saludaba un diálogo con consejos.</p>`,
  css: CSS_9X + MINES_CSS + `
#w-dos .bd,#w-dos .tm{background:#000;color:#c0c0c0;font:14px/1.3 "Courier New",monospace}
#w-visor .vw{font:15px/1.45 "Times New Roman",serif}
#w-tip .bd{display:grid;grid-template-columns:1fr 116px;gap:10px}#w-tip h3{font:700 24px "Times New Roman",serif;grid-column:1/-1}#w-tip h3 em{font-style:normal;color:#fff;font-family:Arial Black,Arial,sans-serif}
.tp{background:#ffffe1;border:1px inset #fff;padding:14px;display:flex;gap:12px}.tp p{font-size:14px;margin-top:8px}.tx{display:flex;flex-direction:column;gap:6px}
`,
  config: { term: 'dos', ps: 'C:\\PORTAFOLIO{}>', uname: 'Windows 95 [Versión 4.00.950]', nf: 'Comando o nombre de archivo incorrecto' },
  bar: winBar,
  open: { '': ['pc', 'tip'], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre', ['visor', 'leeme']], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => [
    folder('pc', 'Mi PC', `<div class="fs">${file({ open: 'trabajo', label: 'Trabajo (C:)', icon: 'disk' })}${file({ open: 'proyectos', label: 'Proyectos (D:)', icon: 'disk' })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder' })}${file({ open: 'contacto', label: 'Contacto', icon: 'mail' })}${linkIcon('/versions/', 'Todas las versiones', 'net')}${linkIcon('/', 'Todo el portafolio', 'web')}</div>`, [120, 30, 470, 270], 6),
    folder('trabajo', 'Trabajo (C:)', files(d, 'trabajo', 'visor', '.doc'), [150, 60, 440, 260], p.cases.length),
    folder('proyectos', 'Proyectos (D:)', files(d, 'proyectos', 'visor', '.doc'), [180, 90, 560, 380], p.projects.length),
    folder('sobre', 'Sobre mí', files(d, 'sobre', 'visor', '.doc'), [170, 70, 460, 270], 7),
    { id: 'visor', title: 'Léeme - WordPad', tp: '{} - WordPad', icon: 'note', doc: 'leeme', menu: stdMenu('?'), body: view(d, 'leeme'), box: [520, 120, 560, 480] },
    { id: 'contacto', title: 'Mensaje nuevo - Microsoft Exchange', icon: 'mail', cls: 'gr', path: 'contacto', menu: stdMenu('?'), box: [260, 90, 520, 360], body: `<div class="fd"><b>Para:</b><span>${esc(p.profile.name)}</span><b>Asunto:</b><span>${esc(p.copy.contactHeading)}</span></div>${view(d, 'contacto')}` },
    { id: 'dos', title: 'MS-DOS', icon: 'term', body: terminal('Microsoft(R) Windows 95\n   (C)Copyright Microsoft Corp 1981-1995.\n\nEscribe HELP para ver las órdenes.\n'), box: [200, 140, 640, 380] },
    { id: 'minas', title: 'Buscaminas', icon: 'mine', cls: 'fix gr', body: minesBody, box: [420, 120, 250, 312] },
    { id: 'paint', title: 'sin título - Paint', icon: 'paint', cls: 'gr', body: paintBody, box: [230, 60, 660, 480] },
    { id: 'tip', title: 'Bienvenido', icon: 'info', cls: 'fix gr', box: [470, 210, 520, 270], body: `<h3>Bienvenido a <em>Windows</em>95</h3><div class="tp">${icon('info')}<div><b>¿Sabía que...</b><p data-tip>${esc(p.numbers[0].value)}: ${esc(p.numbers[0].label)}.</p></div></div><div class="tx"><button type="button" class="btn" data-do="tip">Otro dato</button><button type="button" class="btn" data-open="visor" data-doc="leeme">Quién soy</button><button type="button" class="btn" data-open="trabajo">Ver trabajo</button><button type="button" class="btn" data-do="close">Cerrar</button></div>` },
  ],
  desk: () => `<div class="dk">${file({ open: 'pc', label: 'Mi PC', icon: 'pc' })}${file({ open: 'trabajo', label: 'Trabajo', icon: 'folder' })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder' })}${file({ open: 'proyectos', label: 'Proyectos', icon: 'folder' })}${file({ open: 'contacto', label: 'Bandeja de entrada', icon: 'mail' })}${file({ open: 'dos', label: 'MS-DOS', icon: 'term' })}${file({ open: 'minas', label: 'Buscaminas', icon: 'mine' })}${file({ open: 'paint', label: 'Paint', icon: 'paint' })}${linkIcon('/versions/', 'Otras versiones', 'net')}</div>`,
  shell: (p) => startMenu('Windows95', si('data-open="trabajo"', 'folder', 'Trabajo') + si('data-open="proyectos"', 'folder', 'Proyectos') + si('data-open="sobre"', 'user', 'Sobre mí') + si('data-open="contacto"', 'mail', 'Contacto') + '<hr>' + si('data-open="dos"', 'term', 'MS-DOS') + si('data-open="minas"', 'mine', 'Buscaminas') + si('data-open="paint"', 'paint', 'Paint') + si('data-open="visor" data-doc="version"', 'help', 'Ayuda') + '<hr>' + si('data-do="off"', 'power', 'Apagar el sistema...')) +
    `<nav class="bar" aria-label="Barra de tareas"><button type="button" class="start" data-pop="start" aria-expanded="false">${FLAG}Inicio</button><div data-tasks></div><div class="tray"><span data-clock="h24"></span></div></nav>
<div id="off" hidden><p>Ahora puede apagar el equipo.</p><small><button type="button" data-do="off">Volver a encender</button> &nbsp; <a href="/versions/" style="color:inherit">Salir a /versions/</a></small></div>
<script type="application/json" id="tips">${JSON.stringify(p.numbers.map(n => `${n.value}: ${n.label}.`).concat(p.waysOfWorking.map(w => `${w.title} ${w.desc}`), p.hobbies.map(h => `${h.title}: ${h.desc}`))).replace(/</g, '\\u003c')}</script>`,
  script: MINES + PAINT + `(function(){var t=JSON.parse(document.getElementById('tips').textContent),i=0;window.OS.on.tip=function(){i=(i+1)%t.length;document.querySelector('[data-tip]').textContent=t[i]}})();`,
});
