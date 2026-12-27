// @ts-check
/**
 * «Windows 98» (25 de junio de 1998). Lo suyo fue meter la web en el escritorio:
 * carpetas «como página web» con panel de detalles, Internet Explorer 4, barra
 * de canales, inicio rápido… y ver desfragmentar el disco.
 */
import { makeDesktop, esc, icon, file, files, linkIcon, stdMenu, view, winBar, terminal, minesBody, MINES, MINES_CSS } from './_desktop.mjs';
import { CSS_9X, FLAG, startMenu, si } from './_win9x.mjs';

const TOOLS = `<div class="tl">${[['prev', 'Atrás', '&#9668;'], ['next', 'Adelante', '&#9658;'], ['copy', 'Copiar', '&#9112;']].map(([a, l, g]) => `<button type="button" data-do="${a}"><b>${g}</b>${l}</button>`).join('')}<button type="button" data-open="visor" data-doc="leeme"><b>&#8962;</b>Inicio</button></div>`;
const addr = (/** @type {string} */ v) => `<div class="ad"><span>Dirección</span><input readonly data-addr value="${esc(v)}" aria-label="Dirección"></div>`;

const folder = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {[number,number,number,number]} */ box, /** @type {string} */ hint) =>
  ({ id, title, icon: 'folder', path: id === 'pc' ? '' : id, menu: stdMenu('?') + addr('C:\\' + title), box, status: `<span>${hint}</span><span>Mi PC</span>`,
    body: `<div class="wv"><aside><h3>${esc(title)}</h3><p data-detail>Seleccione un elemento para ver su descripción.</p></aside>${body}</div>` });

export default makeDesktop({
  slug: 'windows-98', name: 'Windows 98', title: 'Windows 98 (1998) — Iván Santander', palette: 'pixel',
  about: `<p>Windows 98 salió el 25 de junio de 1998 con Internet Explorer 4 integrado: Active Desktop, barra de canales, inicio rápido y carpetas que podían verse como páginas web, con un panel que describía lo que seleccionabas.</p>`,
  css: CSS_9X + MINES_CSS + `
.act>.tb{background:linear-gradient(90deg,#000080,#1084d0)}.tb{background:linear-gradient(90deg,#808080,#c0c0c0)}
#start::before{background:linear-gradient(#1084d0,#000080)}
.wv{display:flex;height:100%}.wv aside{width:150px;flex:none;padding:14px 12px;background:linear-gradient(90deg,#d6e4f8,#fff);border-right:1px solid #b8c8e0}.wv aside h3{font:700 19px Verdana,Arial,sans-serif;padding-bottom:7px;margin-bottom:9px;border-bottom:3px solid;border-image:linear-gradient(90deg,#e02020,#f0c000,#00a030,#1084d0) 1}.wv .fs{flex:1;overflow:auto}
.tl{display:flex;border-top:1px solid #fff;padding:2px}.tl button{border:1px solid transparent;background:none;padding:2px 9px;display:grid;justify-items:center}.tl button:hover{border-color:#fff #808080 #808080 #fff}.tl b{font-size:17px;line-height:19px;color:#1040a0}
.ad{display:flex;gap:6px;align-items:center;padding:2px 4px;flex:none}.ad input{flex:1;min-width:0;border:2px inset #fff;background:#fff;padding:1px 5px}
#w-visor .vw{font:15px/1.5 "Times New Roman",serif}
.ch98{position:absolute;right:14px;top:14px;width:116px;background:#000;border:1px solid #888;color:#fff;padding:3px;display:grid;gap:2px}.ch98 h2{font:700 11px Arial;padding:3px}.ch98 a{color:#fff;text-decoration:none;font:700 12px Verdana,Arial,sans-serif;padding:7px 8px;border:1px solid #444}.ch98 a:nth-of-type(1){background:#a02020}.ch98 a:nth-of-type(2){background:#205aa0}.ch98 a:nth-of-type(3){background:#207a40}.ch98 a:nth-of-type(4){background:#a06a10}.ch98 a:nth-of-type(5){background:#5a3090}.ch98 a:hover{border-color:#fff}
.ql{display:flex;gap:2px;border-left:2px groove #fff;border-right:2px groove #fff;padding:0 4px}.ql button{background:none;border:1px solid transparent;padding:1px 3px}.ql button:hover{border-color:#fff #808080 #808080 #fff}.ql .i{width:17px;height:17px}
.dg{display:grid;grid-template-columns:repeat(auto-fill,11px);gap:1px;background:#fff;border:2px inset #fff;padding:4px;height:200px;overflow:hidden;align-content:start}.dg i{height:13px;border:1px solid #0008;background:#fff}.dg .u{background:#00a8a8}.dg .f{background:#e02020}.dg .d{background:#0000c0}.dg .n{background:#ff0}
.pr{height:18px;border:2px inset #fff;background:#fff;margin:10px 0}.pr b{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,#000080 0 9px,#fff 9px 11px)}
#w-dos .bd,#w-dos .tm{background:#000;color:#c0c0c0;font:14px/1.3 "Courier New",monospace}
#w-contacto .bd{display:grid;grid-template-columns:130px 1fr;grid-template-rows:auto 1fr;background:#fff}#w-contacto .fo{grid-row:1/3;border-right:2px groove #fff;padding:8px}.fo b,.fo span{display:block;padding:2px}.he{background:#c0c0c0;padding:6px 8px}
@media (max-width:720px){.ch98{display:none}.wv aside{width:112px}.ql{display:none}#w-contacto .bd{grid-template-columns:1fr}#w-contacto .fo{display:none}}
`,
  config: { term: 'dos', ps: 'C:\\WINDOWS{}>', uname: 'Windows 98 [Versión 4.10.1998]', nf: 'Comando o nombre de archivo incorrecto' },
  bar: winBar,
  open: { '': ['pc'], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre', ['visor', 'trayectoria']], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => [
    folder('pc', 'Mi PC', `<div class="fs">${file({ open: 'trabajo', label: 'Trabajo', icon: 'folder', info: `${p.cases.length} casos con pantallas reales.` })}${file({ open: 'proyectos', label: 'Proyectos', icon: 'folder', info: p.copy.projectsIntro })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder', info: p.copy.aboutLead })}${file({ open: 'contacto', label: 'Contacto', icon: 'mail', info: p.copy.contactBody })}${file({ open: 'visor', doc: 'leeme', label: 'Internet Explorer', icon: 'web', info: 'Presentación' })}${file({ open: 'desfrag', label: 'Disco local (C:)', icon: 'disk', info: 'Necesita desfragmentarse.' })}</div>`, [130, 40, 600, 380], '6 objeto(s)'),
    folder('trabajo', 'Trabajo', files(d, 'trabajo', 'visor', '.htm'), [140, 50, 600, 380], `${p.cases.length} objeto(s)`),
    folder('proyectos', 'Proyectos', files(d, 'proyectos', 'visor', '.htm'), [170, 60, 680, 440], `${p.projects.length} objeto(s)`),
    folder('sobre', 'Sobre mí', files(d, 'sobre', 'visor', '.htm'), [140, 50, 600, 380], '7 objeto(s)'),
    { id: 'visor', title: 'Léeme - Microsoft Internet Explorer', tp: '{} - Microsoft Internet Explorer', icon: 'web', doc: 'leeme', menu: stdMenu('?') + TOOLS + addr('http://www.ivansantander.com/'), body: view(d, 'leeme'), status: '<span>Listo</span><span>Internet</span>', box: [430, 100, 640, 540] },
    { id: 'contacto', title: 'Bandeja de entrada - Outlook Express', icon: 'mail', path: 'contacto', menu: stdMenu('?'), box: [230, 80, 660, 420], body: `<div class="fo"><b>Outlook Express</b><span>Bandeja de entrada (1)</span><span>Enviados</span></div><div class="he"><b>De:</b> ${esc(p.profile.name)}<br><b>Asunto:</b> ${esc(p.copy.contactHeading)}</div>${view(d, 'contacto')}` },
    { id: 'desfrag', title: 'Desfragmentando la unidad C', icon: 'defrag', cls: 'gr fix', box: [330, 130, 520, 330], body: `<div class="dg" aria-hidden="true"></div><div class="pr"><b></b></div><p data-dg>0% completado</p>` },
    { id: 'dos', title: 'MS-DOS', icon: 'term', body: terminal('Microsoft(R) Windows 98\n   (C)Copyright Microsoft Corp 1981-1998.\n\nEscribe HELP para ver las órdenes.\n'), box: [200, 140, 640, 380] },
    { id: 'minas', title: 'Buscaminas', icon: 'mine', cls: 'fix gr', body: minesBody, box: [420, 120, 250, 312] },
  ],
  desk: () => `<div class="dk">${file({ open: 'pc', label: 'Mi PC', icon: 'pc' })}${file({ open: 'trabajo', label: 'Trabajo', icon: 'folder' })}${file({ open: 'proyectos', label: 'Proyectos', icon: 'folder' })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder' })}${file({ open: 'visor', doc: 'leeme', label: 'Internet Explorer', icon: 'web' })}${file({ open: 'contacto', label: 'Outlook Express', icon: 'mail' })}${file({ open: 'desfrag', label: 'Desfragmentador', icon: 'defrag' })}${file({ open: 'minas', label: 'Buscaminas', icon: 'mine' })}${linkIcon('/versions/', 'Otras versiones', 'net')}</div>
<nav class="ch98" aria-label="Barra de canales"><h2>Canales</h2>${[['trabajo', 'Trabajo'], ['proyectos', 'Proyectos'], ['sobre', 'Sobre mí'], ['contacto', 'Contacto']].map(([i, l]) => `<a href="/versions/windows-98/${i}/" data-open="${i}">${l}</a>`).join('')}<a href="/versions/">Versiones</a></nav>`,
  shell: () => startMenu('Windows98', si('data-open="trabajo"', 'folder', 'Trabajo') + si('data-open="proyectos"', 'folder', 'Proyectos') + si('data-open="sobre"', 'user', 'Sobre mí') + si('data-open="contacto"', 'mail', 'Outlook Express') + si('data-open="visor" data-doc="leeme"', 'web', 'Internet Explorer') + '<hr>' + si('data-open="desfrag"', 'defrag', 'Desfragmentador') + si('data-open="minas"', 'mine', 'Buscaminas') + si('data-open="dos"', 'term', 'MS-DOS') + si('data-open="visor" data-doc="version"', 'help', 'Ayuda') + '<hr>' + si('data-do="off"', 'power', 'Apagar el sistema...')) +
    `<nav class="bar" aria-label="Barra de tareas"><button type="button" class="start" data-pop="start" aria-expanded="false">${FLAG}Inicio</button><div class="ql"><button type="button" data-open="visor" data-doc="leeme" aria-label="Internet Explorer">${icon('web')}</button><button type="button" data-open="contacto" aria-label="Outlook Express">${icon('mail')}</button><button type="button" data-do="showdesk" aria-label="Mostrar escritorio">${icon('pc')}</button></div><div data-tasks></div><div class="tray"><span data-clock="h24"></span></div></nav>
<div id="off" hidden><p>Ahora puede apagar el equipo con seguridad.</p><small><button type="button" data-do="off">Volver a encender</button> &nbsp; <a href="/versions/" style="color:inherit">Salir a /versions/</a></small></div>`,
  script: MINES + `
(function(){var C=window.OS,g=document.querySelector('.dg'),b=document.querySelector('.pr b'),t=document.querySelector('[data-dg]'),iv,k=0,N=540,c=[];
for(var i=0;i<N;i++){var e=document.createElement('i'),r=Math.random();e.className=r<.5?'u':r<.62?'f':'';g.appendChild(e);c.push(e)}
C.hooks.open.push(function(w){if(w.id!=='w-desfrag'||iv)return;iv=setInterval(function(){if(w.hidden)return;if(k>=N){clearInterval(iv);t.textContent='100% completado. La unidad C quedó ordenada, como me gusta dejar los sistemas.';return}
for(var q=0;q<3&&k<N;q++,k++){if(k)c[k-1].className=k<N*.62?'d':'';c[k].className='n'}if(k>=N)c[N-1].className='';b.style.width=k/N*100+'%';t.textContent=Math.floor(k/N*100)+'% completado'},60)})})();`,
});
