// @ts-check
/**
 * «Windows Vista» (30 de enero de 2007). Lo que la gente recuerda: la barra
 * lateral con gadgets, el Centro de bienvenida, Flip 3D, el Control de cuentas
 * que preguntaba por todo… y el «(No responde)».
 */
import { makeDesktop, esc, icon, files, view, winBar, stdMenu, menu } from './_desktop.mjs';
import { CSS_AERO, ORB, explorer, go, aeroStart, file, linkIcon } from './_aero.mjs';
import { VISTA } from './_walls.mjs';

const TOOLS = `<div class="mb">${menu('Organizar', [['Seleccionar todo', 'data-do="selall"'], ['Copiar dirección', 'data-do="copy"'], '-', ['Cerrar', 'data-do="close"']])}${menu('Vistas', [['Trabajo', 'data-open="trabajo"'], ['Proyectos', 'data-open="proyectos"'], ['Sobre mí', 'data-open="sobre"']])}${menu('Ayuda', [['Acerca de esta versión', 'data-open="visor" data-doc="version"']])}</div>`;

export default makeDesktop({
  slug: 'windows-vista', name: 'Windows Vista', title: 'Windows Vista (Aero, 2007) — Iván Santander', palette: 'gloss', wall: VISTA,
  about: `<p>Windows Vista salió al público el 30 de enero de 2007. Trajo Aero Glass, la barra lateral con gadgets, Flip 3D y el Control de cuentas de usuario, que pedía permiso tan seguido que se volvió un chiste. También se ganó fama de pesado: de ahí el «(No responde)».</p>`,
  css: CSS_AERO + `
body{--bot:32px;--glass:linear-gradient(#cfe3f3aa,#6f95b4aa 30px,#7ea3c0a0);--tt:#0a1a2c;--mb:linear-gradient(#0c4a63,#0a6a78 48%,#074a5c 50%,#0f7f86);--mbt:#fff;--sb:linear-gradient(#e4f2f4,#c3dfe6);--aside:linear-gradient(#f2f9fc,#dceef4);--smenu:linear-gradient(115deg,#1b2b38ee,#0a141deb 60%,#28414fee)}
.bar{background:linear-gradient(#5a6a75d9,#1d2830e6 46%,#05090de6 50%,#142029e0)}.orb{width:40px;height:40px;margin:-10px 6px 0 4px}
.ql{display:flex;gap:2px;padding:0 6px;border-right:1px solid #fff3}.ql button{background:none;border:1px solid transparent;border-radius:3px;padding:2px 3px}.ql button:hover{border-color:#fff6;background:#fff3}.ql .i{width:18px;height:18px}
[data-tasks]{display:flex;gap:3px;flex:1;min-width:0;padding:0 6px}.task{display:flex;align-items:center;gap:6px;flex:0 1 165px;min-width:0;height:25px;color:#fff;border:1px solid #0009;border-radius:3px;padding:0 8px;background:linear-gradient(#fff5,#fff2 48%,#0003 50%,#fff2);box-shadow:inset 0 0 0 1px #fff3}.task.act{background:linear-gradient(#0008,#0005)}.task .i{width:16px;height:16px}.task span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gd{position:absolute;right:0;top:0;bottom:0;width:150px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;gap:16px;background:linear-gradient(90deg,transparent,#0006)}
.gd svg.ck{width:122px;height:122px;filter:drop-shadow(0 3px 5px #0009)}.sld{width:128px;border:0;background:#111;padding:5px;box-shadow:0 2px 8px #000a}.sld img{width:100%;height:84px;object-fit:cover;display:block}.sld span{color:#fff;font-size:11px;display:block;padding-top:4px}.nt{width:124px;background:linear-gradient(#fff7ae,#f5e26c);color:#333;padding:12px 10px;font:14px/1.3 "Segoe Print","Comic Sans MS",cursive;box-shadow:0 2px 6px #0008}
.wc{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:10px}.wc button{display:flex;align-items:center;gap:10px;padding:8px;border:1px solid transparent;border-radius:3px;background:none;text-align:left}.wc button:hover{border-color:#9ad;background:#e4f3fc}.wh{padding:18px 20px;color:#fff;background:linear-gradient(100deg,#0b3c5c,#178a94 60%,#8fd6b0)}.wh h3{font:400 22px "Segoe UI",sans-serif}
#uac{position:fixed;inset:0;z-index:2500;background:#000b;display:grid;place-items:center;padding:14px}#uac>div{width:min(430px,100%);background:#f4f7fa;border:1px solid #000;box-shadow:0 0 20px #000}#uac h2{font:600 14px "Segoe UI",sans-serif;padding:12px 16px;color:#fff;background:linear-gradient(90deg,#0d5c69,#2f9aa2)}#uac p{padding:12px 16px}#uac nav{display:flex;gap:10px;justify-content:flex-end;padding:12px 16px;border-top:1px solid #d5dde5}#uac button{padding:5px 18px;border:1px solid #707070;border-radius:3px;background:linear-gradient(#f2f2f2,#ddd)}
.hang>.bd,.hang>.menu,.hang>.nv,.hang>.mb{filter:brightness(1.05) contrast(.7);opacity:.75;cursor:wait}.hang *{cursor:wait}
.f3d #desk{perspective:1500px;overflow:visible}.f3d .w:not([hidden]){transition:transform .4s;cursor:pointer}.f3d .w *{pointer-events:none}.f3d .bar,.f3d .gd{opacity:.4}
@media (max-width:720px){.gd{display:none}.ql{display:none}.task{flex:0 1 38px}.task span{display:none}.wc{grid-template-columns:1fr}}
`,
  bar: w => winBar(w),
  open: { '': ['pc'], trabajo: ['trabajo', ['visor', 'caso-learup']], sobre: ['sobre', ['visor', 'leeme']], proyectos: ['proyectos'], contacto: ['contacto'] },
  windows: (p, d) => {
    const aside = `<h3>Vínculos favoritos</h3>${go('trabajo', 'folder', 'Trabajo')}${go('proyectos', 'folder', 'Proyectos')}${go('sobre', 'folder', 'Sobre mí')}${go('contacto', 'mail', 'Contacto')}<h3>Más</h3><a href="/versions/">${icon('net')}Versiones</a><a href="/">${icon('web')}Sitio actual</a>`;
    const X = (/** @type {string} */ id, /** @type {string} */ title, /** @type {string} */ body, /** @type {string} */ detail, /** @type {[number,number,number,number]} */ box) => explorer({ id, title, body, detail, box, aside, tools: TOOLS, crumbs: `<button type="button" data-open="pc">Iván</button>&#9656;<button type="button" data-open="${id}">${title}</button>` });
    return [
      { id: 'pc', title: 'Centro de bienvenida', icon: 'info', path: '', box: [150, 40, 680, 470], body: `<div class="wh"><h3>${esc(p.profile.name)}</h3><p>${esc(p.profile.roleFull)}</p><p>${esc(p.profile.lead)}</p></div><div class="wc">${go('trabajo', 'pic', `Ver el trabajo<br><small>${p.cases.length} casos con pantallas reales</small>`)}${go('proyectos', 'folder', `Proyectos propios<br><small>${p.projects.length} proyectos</small>`)}${go('visor', 'user', 'Trayectoria<br><small>Dónde he trabajado</small>', 'trayectoria')}${go('visor', 'gear', 'Stack<br><small>Con qué trabajo</small>', 'stack')}${go('visor', 'star', 'Fuera del trabajo<br><small>3D, mecánica y electrónica</small>', 'fuera')}${go('contacto', 'mail', 'Contacto<br><small>Requiere permiso</small>')}</div>`, status: '<span>Se muestra al iniciar. Era Vista: había que darle la bienvenida.</span>' },
      X('trabajo', 'Trabajo', files(d, 'trabajo', 'visor'), `${p.cases.length} elementos`, [130, 40, 690, 440]),
      X('proyectos', 'Proyectos', files(d, 'proyectos', 'visor'), `${p.projects.length} elementos`, [150, 50, 740, 500]),
      X('sobre', 'Sobre mí', files(d, 'sobre', 'visor'), '7 elementos', [130, 40, 690, 440]),
      { id: 'visor', title: 'Léeme - Windows Internet Explorer', tp: '{} - Windows Internet Explorer', icon: 'web', doc: 'leeme', menu: `<div class="nv"><button type="button" class="rd" data-do="prev" aria-label="Atrás">&#8592;</button><button type="button" class="rd" data-do="next" aria-label="Adelante">&#8594;</button><div class="bc">${icon('web')}<input readonly data-addr aria-label="Dirección" value="http://www.ivansantander.com/"></div></div>${stdMenu()}`, body: view(d, 'leeme'), status: '<span>Listo</span><span>Internet | Modo protegido: activado</span>', box: [380, 80, 650, 540] },
      { id: 'contacto', title: 'Windows Mail', icon: 'mail', path: 'contacto', menu: TOOLS, body: view(d, 'contacto'), box: [260, 90, 540, 360] },
    ];
  },
  desk: (p) => `<div class="dk">${file({ open: 'pc', label: 'Centro de bienvenida', icon: 'info' })}${file({ open: 'trabajo', label: 'Trabajo', icon: 'folder' })}${file({ open: 'proyectos', label: 'Proyectos', icon: 'folder' })}${file({ open: 'sobre', label: 'Sobre mí', icon: 'folder' })}${file({ open: 'contacto', label: 'Windows Mail', icon: 'mail' })}${linkIcon('/versions/', 'Otras versiones', 'net')}</div>
<aside class="gd" aria-label="Windows Sidebar"><svg class="ck" viewBox="0 0 100 100" role="img" aria-label="Reloj"><circle cx="50" cy="50" r="47" fill="#222" stroke="#ddd" stroke-width="3"/><circle cx="50" cy="50" r="41" fill="#f7f7f4"/>${Array.from({ length: 12 }, (_, i) => `<path d="M50 12v${i % 3 ? 4 : 8}" stroke="#333" stroke-width="2" transform="rotate(${i * 30} 50 50)"/>`).join('')}<path data-h d="M50 54V27" stroke="#111" stroke-width="4"/><path data-m d="M50 56V17" stroke="#111" stroke-width="2.500"/><path data-s d="M50 60V15" stroke="#c22" stroke-width="1"/><circle cx="50" cy="50" r="3"/></svg>
<button type="button" class="sld" data-open="visor" data-doc="caso-${p.cases[0].slug}"><img src="${esc(p.cases[0].media.images[0].src)}" alt=""><span>${esc(p.cases[0].name)}</span></button><div class="nt">${esc(p.numbers[2].value)} ${esc(p.numbers[2].label)}</div></aside>`,
  shell: (p) => aeroStart(p, go('visor', 'web', 'Internet<small>Internet Explorer</small>', 'leeme') + go('contacto', 'mail', 'Correo<small>Windows Mail</small>') + '<hr>' + go('pc', 'info', 'Centro de bienvenida') + go('trabajo', 'folder', 'Trabajo') + go('proyectos', 'folder', 'Proyectos') + go('sobre', 'folder', 'Sobre mí'),
    `<a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><hr><button type="button" data-open="visor" data-doc="version">Ayuda</button><a href="/">Sitio actual</a><a href="/versions/">Apagar</a>`) +
    `<nav class="bar" aria-label="Barra de tareas"><button type="button" class="orb" data-pop="start" aria-label="Iniciar" aria-expanded="false">${ORB}</button><div class="ql"><button type="button" data-do="showdesk" aria-label="Mostrar escritorio">${icon('pc')}</button><button type="button" data-do="flip" aria-label="Cambiar de ventana (Flip 3D)">${icon('cards')}</button><button type="button" data-open="visor" data-doc="leeme" aria-label="Internet Explorer">${icon('web')}</button></div><div data-tasks></div><div class="tray"><span data-clock="h12"></span></div></nav>
<div id="uac" hidden role="dialog" aria-modal="true" aria-labelledby="uact"><div><h2 id="uact">Windows necesita su permiso para continuar</h2><p>Si inició esta acción, continúe.</p><p><b>${esc(p.copy.contactHeading)}</b><br>${esc(p.profile.name)} · editor verificado</p><nav><button type="button" data-do="uacok">Continuar</button><button type="button" data-do="uacno">Cancelar</button></nav></div></div>
<script type="application/json" id="sld">${JSON.stringify(p.cases.map(c => [c.slug, c.name, c.media.images[0].src]))}</script>`,
  script: `
(function(){var C=window.OS,$=C.$,u=$('#uac'),ok=false,S=JSON.parse($('#sld').textContent),i=0,hung=false;
/* Control de cuentas: Contacto pide permiso, una vez. */
C.guard=function(id){if(id==='contacto'&&!ok){u.hidden=false;$('button',u).focus();return true}};
C.on.uacok=function(){ok=true;u.hidden=true;C.open('contacto')};C.on.uacno=function(){u.hidden=true;C.toast('Acción cancelada. Puedes volver a intentarlo.')};
/* «(No responde)»: la primera carpeta de proyectos se cuelga dos segundos. */
C.hooks.open.push(function(w){if(w.id!=='w-proyectos'||hung)return;hung=true;var t=$('.tb h2',w),o=t.textContent;w.classList.add('hang');t.textContent=o+' (No responde)';setTimeout(function(){w.classList.remove('hang');t.textContent=o;C.focus(w)},2000)});
/* Flip 3D */
function flat(){document.body.classList.remove('f3d');C.wins.forEach(function(w){w.style.transform='';w.style.transition=''})}
C.on.flip=function(){if(document.body.classList.contains('f3d'))return flat();var v=C.wins.filter(C.vis).sort(function(a,b){return b.style.zIndex-a.style.zIndex});if(v.length<2){C.toast('Abre dos o más ventanas para usar Flip 3D');return}document.body.classList.add('f3d');v.forEach(function(w,k){w.style.transform='translate3d('+(120-k*110)+'px,'+(60-k*45)+'px,'+(-k*170)+'px) rotateY(32deg)'})};
document.addEventListener('click',function(e){if(!document.body.classList.contains('f3d')||e.target.closest('[data-do=flip]'))return;var w=e.target.closest('.w');flat();if(w)C.focus(w)});
function tk(){var n=new Date(),s=n.getSeconds(),m=n.getMinutes(),h=n.getHours()%12;[['h',h*30+m/2],['m',m*6],['s',s*6]].forEach(function(a){$('[data-'+a[0]+']').setAttribute('transform','rotate('+a[1]+' 50 50)')})}tk();setInterval(tk,1000);
setInterval(function(){i=(i+1)%S.length;var b=$('.sld');b.dataset.doc='caso-'+S[i][0];$('img',b).src=S[i][2];$('span',b).textContent=S[i][1]},5000)})();`,
});
