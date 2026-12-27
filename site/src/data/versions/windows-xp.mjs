// @ts-check
/**
 * «Windows XP» (25 de octubre de 2001, estilo Luna). Explorador con panel de
 * tareas azul, Visor de imágenes, Internet Explorer 6 y el contacto donde
 * tocaba en 2001: en Messenger, con zumbido incluido.
 * Fuentes: Wikipedia, «Windows XP visual styles» y «Bliss (photograph)».
 */
import { makeDesktop, esc, icon, file, files, linkIcon, stdMenu, view, winBar, minesBody, MINES, MINES_CSS, chatBody, CHAT, CHAT_CSS } from './_desktop.mjs';
import { BLISS } from './_walls.mjs';

const FLAG = `<svg viewBox="0 0 20 18" width="21" height="19" aria-hidden="true"><path d="M1 4q4-3 8 0v6q-4-3-8 0z" fill="#f0592a"/><path d="M10 4.500q4 3 8 0v6q-4 3-8 0z" fill="#7cbb2a"/><path d="M1 11q4-3 8 0v6q-4-3-8 0z" fill="#2f8fea"/><path d="M10 11.500q4 3 8 0v6q-4 3-8 0z" fill="#fcc419"/></svg>`;
const pane = (/** @type {string} */ t, /** @type {string} */ b) => `<details open><summary>${t}</summary><div>${b}</div></details>`;
const go = (/** @type {string} */ id, /** @type {string} */ ic, /** @type {string} */ l, doc = '') => `<button type="button" data-open="${id}"${doc ? ` data-doc="${doc}"` : ''}>${icon(ic)}${l}</button>`;
const nav = (/** @type {string} */ a) => `<div class="tl"><button type="button" class="rd" data-do="prev" aria-label="Atrás">&#8592;</button><span>Atrás</span><button type="button" class="rd" data-do="next" aria-label="Adelante">&#8594;</button><i></i><button type="button" data-open="pc">${icon('pc')}Mi PC</button></div><div class="ad"><span>Dirección</span><input readonly data-addr value="${esc(a)}" aria-label="Dirección"><button type="button" data-do="copy">Ir</button></div>`;

export default makeDesktop({
  slug: 'windows-xp', name: 'Windows XP', title: 'Windows XP (Luna, 2001) — Iván Santander', palette: 'gloss', wall: BLISS,
  about: `<p>Windows XP llegó al público el 25 de octubre de 2001 con el estilo Luna: botón Inicio verde, barras azules y cierre rojo. El fondo es <i>Bliss</i>, la foto que Charles O'Rear tomó en Sonoma (California) en enero de 1996; aquí está redibujada con código.</p>`,
  css: MINES_CSS + CHAT_CSS + `
body{--bot:30px;background:#5b9bd5;font:12px/1.4 Tahoma,"Segoe UI",Verdana,sans-serif;color:#111}
.w{background:#ece9d8;border:3px solid #7a96df;border-top:0;border-radius:8px 8px 0 0;box-shadow:2px 3px 10px #0006}
.w.act{border-color:#0831d9}
.tb{height:29px;padding:0 5px 0 6px;gap:6px;margin:0 -3px;border-radius:7px 7px 0 0;color:#d8e4f8;font:700 13px "Trebuchet MS",Tahoma,sans-serif;background:linear-gradient(#9db9eb,#7a96df 10%,#7a96df 85%,#8fa9e6)}
.act>.tb{color:#fff;text-shadow:1px 1px 1px #0f1089;background:linear-gradient(#0997ff,#0053ee 8%,#0050ee 40%,#06f 88%,#06f 93%,#005bff 95%,#003dd7)}
.ct{gap:2px}.ct button{width:21px;height:21px;border:1px solid #fff;border-radius:3px;position:relative;background:radial-gradient(circle at 90% 90%,#0054e9,#2263d5 55%,#4479e4 70%,#a3bbec)}
.ct .c-close{background:radial-gradient(circle at 90% 90%,#cc4600,#dc6527 55%,#cd7546 70%,#ffccb2)}.ct button:hover{filter:brightness(1.2)}
.ct button::before,.c-close::after{content:"";position:absolute;background:#fff}.c-min::before{left:4px;bottom:4px;width:8px;height:3px}.c-max::before{inset:4px;background:none!important;border:1px solid #fff;border-top-width:3px}
.c-close::before,.c-close::after{left:4px;top:8.500px;width:12px;height:2px;transform:rotate(45deg)}.c-close::after{transform:rotate(-45deg)}
.mb{border-bottom:1px solid #d8d2bd;padding:1px 2px}.mn>button{padding:3px 8px}.mn.on>button,.mn>button:hover{background:#316ac5;color:#fff}
.dr{background:#fff;border:1px solid #aca899;box-shadow:2px 2px 4px #0005;padding:2px}.dr a,.dr button{padding:4px 22px}.dr a:hover,.dr button:hover{background:#316ac5;color:#fff}hr{border:0;border-top:1px solid #d0ccba;margin:3px}
.tl{display:flex;align-items:center;gap:6px;padding:3px 7px;border-bottom:1px solid #d8d2bd}.tl .i{width:20px;height:20px}.tl button:not(.rd){display:flex;gap:5px;align-items:center;background:none;border:1px solid transparent;border-radius:3px;padding:2px 6px}.tl button:not(.rd):hover{border-color:#c0bca8;background:#fff8}
.rd{width:27px;height:27px;border-radius:50%;border:1px solid #1d7a17;color:#fff;font-weight:700;background:radial-gradient(circle at 35% 25%,#b6f29a,#3fae2f 50%,#1f7f17)}.tl i{border-left:1px solid #c5c0aa;height:22px}
.ad{display:flex;align-items:center;gap:6px;padding:2px 7px}.ad input{flex:1;min-width:0;border:1px solid #7f9db9;background:#fff;padding:2px 5px}.ad button{background:none;border:0;color:#111}
.bd{background:#fff}.sb{padding:3px 8px;border-top:1px solid #fff;gap:20px}
.ex{display:flex;height:100%}.ex aside{width:196px;flex:none;overflow:auto;padding:12px;background:linear-gradient(#7ba2e7,#6375d6)}
details{margin-bottom:13px;background:#d6dff7;border:1px solid #fff;border-radius:4px 4px 0 0}summary{cursor:pointer;list-style:none;padding:5px 10px;font-weight:700;color:#215dc6;background:linear-gradient(90deg,#fff,#c6d3f7);border-radius:3px 3px 0 0}summary::-webkit-details-marker{display:none}summary::after{content:"\\2303";float:right}details:not([open]) summary::after{content:"\\2304"}
details div{padding:8px 10px}details button,details a{display:flex;gap:6px;align-items:center;width:100%;border:0;background:none;color:#215dc6;text-align:left;padding:2px 0;text-decoration:none}details button:hover,details a:hover{color:#428eff;text-decoration:underline}details .i{width:16px;height:16px}
.ex .gp{flex:1;overflow:auto}.gp h3{font-size:12px;margin:12px 14px 0;padding-bottom:3px;border-bottom:1px solid;border-image:linear-gradient(90deg,#7090d8,transparent) 1}
.gp .fi{flex-direction:row;width:200px;text-align:left;gap:8px;padding:6px}.gp .i{width:44px;height:44px}
.fi.sel span{background:#316ac5;color:#fff}.fi.sel .i{filter:brightness(.7) sepia(.3) hue-rotate(170deg)}
.dk{color:#fff;text-shadow:1px 1px 2px #000}
.iv{background:#eef2fb;text-align:center}.iv .shots{display:flex;justify-content:center}.iv .vw p,.iv.vw p{margin-inline:auto}.it{display:flex;justify-content:center;gap:4px;padding:5px;background:#ece9d8}.it button{border:1px solid #b8b39c;border-radius:3px;background:#f7f6f0;padding:4px 14px}.it button:hover{border-color:#316ac5;background:#dce8fb}
a{color:#0033cc}
.ms7{display:flex;height:100%;background:linear-gradient(#c7d8f5,#eef4ff)}.ms7 aside{width:120px;padding:10px;text-align:center;flex:none}.ms7 aside .i{width:84px;height:84px;margin:0 auto 6px;background:#fff;border:1px solid #6a86c0;border-radius:6px;padding:8px}.ms7 .ch{flex:1;min-width:0}.nz{margin-top:8px;padding:4px 10px;border:1px solid #6a86c0;border-radius:4px;background:linear-gradient(#fff,#cfdcf5);color:#123}
@keyframes nz{25%{translate:-9px 4px}50%{translate:8px -6px}75%{translate:-6px -4px}}.buzz{animation:nz .09s 8}
.bar{position:fixed;left:0;right:0;bottom:0;height:30px;z-index:1000;display:flex;background:linear-gradient(#1f2f86,#3165c4 3%,#3682e5 6%,#4490e6 10%,#3883e5 12%,#2b71e0 15%,#2663da 18%,#235bd6 20%,#2157d6 54%,#245ddb 86%,#2562df 89%,#245fdc 92%,#2158d4 95%,#1d4ec0 98%,#1941a5)}
.start{display:flex;align-items:center;gap:6px;border:0;color:#fff;font:italic 700 18px "Trebuchet MS",sans-serif;text-shadow:1px 1px 2px #0008;padding:0 22px 2px 9px;border-radius:0 9px 9px 0;box-shadow:inset 0 5px 10px #79ce71,inset 0 -5px 8px #1c6b16,3px 0 6px #0f61cb;background:#3c873c}.start:hover{filter:brightness(1.1)}
[data-tasks]{flex:1;display:flex;gap:3px;padding:3px 10px;min-width:0}.task{display:flex;align-items:center;gap:6px;flex:0 1 165px;min-width:0;color:#fff;border:0;border-radius:3px;padding:0 8px;background:#3c81f3;box-shadow:inset -1px 0 #0003,inset 1px 1px 1px #fff4}.task.act{background:#1e52b7;box-shadow:inset 0 0 3px 1px #0008}.task .i{width:16px;height:16px}.task span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tray{display:flex;align-items:center;gap:7px;color:#fff;padding:0 12px;background:linear-gradient(#0c59b9,#139ee9 4%,#18b5f2 8%,#139beb 12%,#1290e8 16%,#0d8dea 60%,#0f9eed 90%,#095bc9);border-left:1px solid #1042af}.tray .i{width:16px;height:16px}.tray button{background:none;border:0}
#start{left:0;bottom:30px;width:min(390px,100vw);background:#4282d6;border-radius:8px 8px 0 0;box-shadow:2px 2px 8px #0008;border:1px solid #0831d9}
.sh{display:flex;align-items:center;gap:10px;color:#fff;font:700 17px "Trebuchet MS",sans-serif;text-shadow:1px 1px 2px #0008;padding:7px 9px;border-bottom:2px solid #f0a040;border-radius:7px 7px 0 0;background:linear-gradient(#1868ce,#0e60cb 12%,#1164cf 50%,#2989e4)}.sh .i{width:46px;height:46px;background:#cfe4ff;border:2px solid #fff;border-radius:4px}
.sc{display:grid;grid-template-columns:1fr 1fr}.sc>div{background:#fff;padding:7px 6px}.sc>div+div{background:#cbe3ff;border-left:1px solid #a3c3ec;color:#0a246a}.sc a,.sc button{display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;padding:5px 6px;text-align:left;text-decoration:none;color:inherit}.sc a:hover,.sc button:hover{background:#2f71cd;color:#fff}.sc .i{width:26px;height:26px}
.sf{display:flex;justify-content:flex-end;gap:14px;padding:7px 12px;color:#fff;background:linear-gradient(#4282d6,#3b85e0 10%,#418ade 50%,#2768c4)}.sf button,.sf a{display:flex;gap:6px;align-items:center;background:none;border:0;color:#fff;text-decoration:none}.sf .i{width:22px;height:22px}
.bl{position:fixed;right:14px;bottom:42px;z-index:1001;width:min(300px,88vw);background:#ffffe1;border:1px solid #000;border-radius:7px;padding:10px 28px 10px 12px;box-shadow:2px 2px 4px #0005}.bl::after{content:"";position:absolute;right:30px;bottom:-11px;border:6px solid transparent;border-top-color:#000}.bl>button{position:absolute;right:5px;top:4px;background:none;border:0}.bl a{display:inline-block;margin-top:4px}
#off{position:fixed;inset:0;z-index:3000;background:linear-gradient(#00309c 12%,#5a7edc 12% 88%,#00309c 88%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-size:22px}#off button,#off a{display:flex;align-items:center;gap:12px;background:none;border:0;color:#fff;text-decoration:none;font-size:18px}#off .i{width:52px;height:52px;border:2px solid #fff;border-radius:5px;background:#cfe4ff}
@media (max-width:720px){.ex aside{display:none}.task{flex:0 1 38px}.task span{display:none}.gp .fi{width:46%}.ms7 aside{width:88px}.ms7 aside .i{width:60px;height:60px}.bl{display:none}}
`,
  bar: w => winBar(w),
  open: { '': ['pc'], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre', ['visor', 'leeme']], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => {
    const ex = (/** @type {string} */ body, /** @type {string} */ detail) => `<div class="ex"><aside>${pane('Tareas del portafolio', go('ie', 'note', 'Ver quién soy', 'leeme') + go('contacto', 'chat', 'Hablar por Messenger') + `<a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">${icon('web')}Abrir GitHub</a>`)}${pane('Otros sitios', go('trabajo', 'folder', 'Trabajo') + go('proyectos', 'folder', 'Mis proyectos') + go('sobre', 'folder', 'Sobre mí') + `<a href="/versions/">${icon('net')}Todas las versiones</a>`)}${pane('Detalles', `<p data-detail>${detail}</p>`)}</aside><div class="gp">${body}</div></div>`;
    const F = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {string} */ det, /** @type {[number,number,number,number]} */ box) => ({ id, title, icon: 'folder', path: id === 'pc' ? '' : id, menu: stdMenu() + nav(title), body: ex(body, det), box });
    return [
      F('pc', 'Mi PC', `<h3>Archivos almacenados en este equipo</h3><div class="fs">${file({ open: 'proyectos', label: `Proyectos de ${p.profile.name.split(' ')[0]}`, icon: 'folder', info: p.copy.projectsIntro })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder', info: p.copy.aboutLead })}</div><h3>Unidades de disco duro</h3><div class="fs">${file({ open: 'trabajo', label: 'Trabajo (C:)', icon: 'disk', info: `${p.cases.length} casos con pantallas reales` })}</div><h3>Dispositivos de comunicación</h3><div class="fs">${file({ open: 'contacto', label: 'Messenger', icon: 'chat', info: p.copy.contactBody })}${linkIcon(p.links.linkedin, 'LinkedIn', 'net')}</div>`, `<b>${esc(p.profile.name)}</b><br>${esc(p.profile.roleShort)}<br>${esc(p.profile.locationShort)}`, [150, 40, 720, 500]),
      F('trabajo', 'Trabajo', `<h3>Imágenes de casos</h3>` + files(d, 'trabajo', 'visor', '.jpg'), `${p.cases.length} imágenes`, [120, 40, 680, 460]),
      F('proyectos', 'Mis proyectos', `<h3>Proyectos propios</h3>` + files(d, 'proyectos', 'ie'), `${p.projects.length} proyectos`, [150, 40, 740, 540]),
      F('sobre', 'Sobre mí', `<h3>Documentos</h3>` + files(d, 'sobre', 'ie'), '7 documentos', [130, 40, 680, 460]),
      { id: 'visor', title: 'LearUp - Visor de imágenes y fax de Windows', tp: '{} - Visor de imágenes y fax de Windows', icon: 'pic', doc: 'caso-learup', body: view(d, 'caso-learup', 'iv'), status: '', menu: '', box: [470, 110, 600, 540], cls: 'ivw' },
      { id: 'ie', title: 'Léeme - Microsoft Internet Explorer', tp: '{} - Microsoft Internet Explorer', icon: 'web', doc: 'leeme', menu: stdMenu() + nav('http://www.ivansantander.com/'), body: view(d, 'leeme'), status: '<span>Listo</span><span>Internet</span>', box: [440, 90, 680, 540] },
      { id: 'contacto', title: `${p.profile.name} - Conversación`, icon: 'chat', path: 'contacto', box: [330, 80, 600, 460], body: `<div class="ms7">${chatBody(p)}<aside>${icon('user')}<b>${esc(p.profile.name)}</b><br>(Conectado)<br><button type="button" class="nz" data-do="nudge">Zumbido</button></aside></div>` },
      { id: 'minas', title: 'Buscaminas', icon: 'mine', cls: 'fix', body: minesBody, box: [420, 120, 256, 300] },
    ];
  },
  desk: () => `<div class="dk">${file({ open: 'pc', label: 'Mi PC', icon: 'pc' })}${file({ open: 'trabajo', label: 'Trabajo', icon: 'folder' })}${file({ open: 'proyectos', label: 'Mis proyectos', icon: 'folder' })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder' })}${file({ open: 'ie', doc: 'leeme', label: 'Internet Explorer', icon: 'web' })}${file({ open: 'contacto', label: 'Messenger', icon: 'chat' })}${file({ open: 'minas', label: 'Buscaminas', icon: 'mine' })}</div>`,
  shell: (p) => `<div class="pop" id="start"><div class="sh">${icon('user')}${esc(p.profile.name)}</div><div class="sc"><div>${go('ie', 'web', '<b>Internet</b>', 'leeme')}${go('contacto', 'chat', '<b>Messenger</b>')}<hr>${go('trabajo', 'folder', 'Trabajo')}${go('proyectos', 'folder', 'Mis proyectos')}${go('sobre', 'user', 'Sobre mí')}${go('minas', 'mine', 'Buscaminas')}</div><div>${go('pc', 'pc', '<b>Mi PC</b>')}<a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">${icon('net')}LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">${icon('web')}GitHub</a><hr><a href="/versions/">${icon('net')}Otras versiones</a>${go('ie', 'help', 'Ayuda', 'version')}</div></div><div class="sf"><button type="button" data-do="off">${icon('user')}Cerrar sesión</button><a href="/">${icon('power')}Apagar</a></div></div>
<nav class="bar" aria-label="Barra de tareas"><button type="button" class="start" data-pop="start" aria-expanded="false">${FLAG}inicio</button><div data-tasks></div><div class="tray"><button type="button" data-open="contacto" aria-label="Messenger">${icon('chat')}</button><span data-clock="h12"></span></div></nav>
<div class="bl" id="bl" hidden><button type="button" data-do="bl" aria-label="Cerrar aviso">&#10005;</button><b>${esc(p.profile.name)} ha iniciado sesión</b><br>${esc(p.facts[0].v)}.<br><a href="/versions/windows-xp/contacto/" data-open="contacto">Haz clic aquí para escribirme</a></div>
<div id="off" hidden><p>Para comenzar, haz clic en tu nombre de usuario</p><button type="button" data-do="off">${icon('user')}${esc(p.profile.name)}</button><a href="/versions/">${icon('net')}Salir a /versions/</a></div>`,
  script: MINES + CHAT + `
(function(){var C=window.OS,b=document.getElementById('bl');C.on.bl=function(){b.hidden=true};
C.on.nudge=function(w){w.classList.remove('buzz');void w.offsetWidth;w.classList.add('buzz');C.toast('Acabas de enviar un zumbido')};
if(location.pathname===C.base){setTimeout(function(){b.hidden=false},2200);setTimeout(function(){b.hidden=true},11000)}
C.hooks.open.push(function(w){if(w.id==='w-contacto')b.hidden=true});
/* Visor: botones anterior y siguiente entre los casos. */
var v=document.getElementById('w-visor'),t=document.createElement('div'),ids=C.docs.filter(function(d){return d.d==='trabajo'}).map(function(d){return d.id});t.className='it';
t.innerHTML='<button type="button" data-do="img" data-n="-1">Imagen anterior</button><button type="button" data-do="img" data-n="1">Imagen siguiente</button>';v.insertBefore(t,v.querySelector('.rz'));
C.on.img=function(w,k){var i=ids.indexOf(w._doc);C.load(w,ids[(i+ +k.dataset.n+ids.length)%ids.length])}})();`,
});
