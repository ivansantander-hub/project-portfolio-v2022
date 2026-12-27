// @ts-check
/** Aero: el cristal que comparten Windows Vista y 7, y el acople de ventanas (7, 10 y 11). */
import { esc, icon, file, linkIcon } from './_desktop.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

export const ORB = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 6q4.500-3 8 0v5.500q-3.500-3-8 0z" fill="#f0592a"/><path d="M12.500 6.500q4 3 8.500 0V12q-4.500 3-8.500 0z" fill="#8cc63e"/><path d="M3 13q4.500-3 8 0v5.500q-3.500-3-8 0z" fill="#3fa9f5"/><path d="M12.500 13.500q4 3 8.500 0V19q-4.500 3-8.500 0z" fill="#fcc419"/></svg>`;

export const CSS_AERO = `
body{font:12px/1.4 "Segoe UI","Open Sans",Tahoma,sans-serif;color:#111;background:#0a2a50}
.w{border-radius:7px;padding:0 7px 7px;border:1px solid #0009;box-shadow:inset 0 0 0 1px #fff9,0 6px 26px #0009;background:var(--glass);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}
.tb{height:29px;gap:7px;color:var(--tt)}.tb h2{text-shadow:0 0 8px #fff,0 0 8px #fff,0 0 5px #fff}
.ct{align-self:flex-start;border:1px solid #0008;border-top:0;border-radius:0 0 5px 5px;box-shadow:0 0 0 1px #fff6;overflow:hidden}.ct button{width:28px;height:18px;border:0;border-right:1px solid #0006;background:linear-gradient(#fff9,#fff3 48%,#0002 50%,#fff3);position:relative}
.ct .c-close{width:46px;border:0;background:linear-gradient(#eaa898,#d4604b 48%,#b8260c 50%,#d8623f)}.ct button:hover{filter:brightness(1.2) saturate(1.4)}
.ct button::before,.c-close::after{content:"";position:absolute;left:50%;top:50%;background:#fff;box-shadow:0 0 0 1px #3458}.c-min::before{width:10px;height:3px;margin:1px -5px}.c-max::before{width:9px;height:7px;margin:-4px -5px;background:none!important;border:2px solid #fff}.c-close::before,.c-close::after{width:12px;height:2px;margin:-1px -6px;transform:rotate(45deg)}.c-close::after{transform:rotate(-45deg)}
.bd,.mb,.nv,.sb{background:#fff}.bd{border:1px solid #0005}
.nv{display:flex;align-items:center;gap:6px;padding:4px 0 7px;background:none;flex:none}.nv .rd{width:27px;height:27px;border-radius:50%;border:1px solid #0b2f66;color:#fff;font-weight:700;background:radial-gradient(circle at 50% 10%,#cfe6ff,#3a77c8 48%,#0a3a86 52%,#3e8fe0)}
.bc{flex:1;min-width:0;display:flex;align-items:center;gap:2px;background:#fffd;border:1px solid #0006;height:24px;padding:0 6px;white-space:nowrap;overflow:hidden}.bc button{background:none;border:1px solid transparent;padding:1px 5px}.bc button:hover{border-color:#7ab4e0;background:#dff0fc}.bc input{flex:1;border:0;background:none;outline:0}.bc .i{width:16px;height:16px}
.mb{background:var(--mb);padding:3px 5px}.mn>button{padding:3px 9px;border-radius:3px;color:var(--mbt)}.mn.on>button,.mn>button:hover{background:#fff4;box-shadow:0 0 0 1px #fff8}
.dr{background:#f5f5f5;border:1px solid #979797;box-shadow:3px 3px 5px #0005;padding:3px;color:#111}.dr a,.dr button{padding:4px 24px;border-radius:3px}.dr a:hover,.dr button:hover{background:#d5e9fb;box-shadow:inset 0 0 0 1px #a8d2f3}hr{border:0;border-top:1px solid #ddd;margin:3px}
.sb{padding:5px 10px;background:var(--sb);border:1px solid #0005;border-top:0;gap:18px;min-height:30px;align-items:center}
.ex{display:flex;height:100%}.ex aside{width:158px;flex:none;border-right:1px solid #d6e5f5;padding:10px 6px;overflow:auto;background:var(--aside)}.ex aside h3{font:600 12px "Segoe UI",sans-serif;color:#1e395b;padding:6px}.ex aside button,.ex aside a{display:flex;gap:7px;align-items:center;width:100%;padding:3px 8px;border:1px solid transparent;border-radius:3px;background:none;text-decoration:none;color:#1e395b;text-align:left}.ex aside button:hover,.ex aside a:hover{border-color:#b8d6fb;background:#e5f3ff}.ex aside .i{width:16px;height:16px}
.ex .gp{flex:1;overflow:auto;padding:6px}.gp h3{font:400 15px "Segoe UI",sans-serif;color:#1e3287;margin:8px 10px 0}
.fi{border:1px solid transparent;border-radius:3px;width:100px}.fi .i{width:46px;height:46px}.fi:hover{border-color:#b8d6fb99;background:#e5f3ff66}.fi.sel{border-color:#7da2ce;background:linear-gradient(#dcebfccc,#c1dcfccc)}
.dk{color:#fff;text-shadow:0 1px 3px #000,0 0 3px #000}.dk .fi:hover{background:#fff3}
a{color:#0066cc}.vw{font-size:13px}.vw h3{font-weight:400;color:#1e3287}
.bar{position:fixed;left:0;right:0;bottom:0;height:var(--bot);z-index:1000;display:flex;align-items:center;color:#fff;border-top:1px solid #fff5;box-shadow:0 -1px #0007}
.orb{width:44px;height:44px;border-radius:50%;border:1px solid #0a2c50;display:grid;place-items:center;flex:none;box-shadow:0 0 6px #000a;background:radial-gradient(circle at 50% 8%,#d6efff,#5aa8dc 35%,#0d4b86 52%,#072c55 60%,#2aa0e0)}.orb:hover{filter:brightness(1.3)}
.tray{display:flex;align-items:center;gap:8px;padding:0 10px;text-align:center;font-size:12px;line-height:1.35;white-space:nowrap;margin-left:auto}
#start{left:0;bottom:var(--bot);width:min(410px,100vw);border-radius:8px 8px 0 0;padding:8px;background:var(--smenu);border:1px solid #000;box-shadow:inset 0 0 0 1px #fff5,0 0 14px #0009;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#fff}
#start.on{display:grid;grid-template-columns:1fr 145px;gap:8px}.sl{background:#fff;color:#111;border-radius:4px;padding:5px;min-height:330px;display:flex;flex-direction:column}.sl button,.sl a,.sr a,.sr button{display:flex;align-items:center;gap:9px;width:100%;padding:4px 7px;border:1px solid transparent;border-radius:3px;background:none;color:inherit;text-align:left;text-decoration:none}.sl button:hover,.sl a:hover{border-color:#aecff7;background:linear-gradient(#ebf4fd,#cfe4fc)}.sr button:hover,.sr a:hover{background:#fff3;border-color:#fff5}
.sl .i{width:28px;height:28px}.sl small{display:block;color:#667}.sl input{margin-top:auto;width:100%;border:1px solid #8aa4c0;border-radius:3px;padding:6px 8px}.sr .me{width:54px;height:54px;margin:-24px auto 6px;background:#cfe4ff;border:3px solid #ffffffb0;border-radius:6px}.sr>.i.me{display:block}
[data-results]{display:none}.finding [data-results]{display:block}.finding .nf{display:none}
#ghost{position:absolute;z-index:5;background:#bfe0ff44;border:1px solid #fff9;border-radius:6px;transition:all .15s;display:none}
@media (max-width:720px){.ex aside{display:none}#start.on{grid-template-columns:1fr 120px}}
`;

/** Explorador: migas, menú, panel lateral, contenido y panel de detalles. */
export function explorer(/** @type {{id:string,title:string,body:string,detail:string,box:[number,number,number,number],aside:string,crumbs:string,tools:string}} */ o) {
  return { id: o.id, title: o.title, icon: 'folder', path: o.id === 'pc' ? '' : o.id, box: o.box,
    menu: `<div class="nv"><button type="button" class="rd" data-do="prev" aria-label="Atrás">&#8592;</button><button type="button" class="rd" data-do="next" aria-label="Adelante">&#8594;</button><div class="bc">${icon('folder')}${o.crumbs}</div></div>${o.tools}`,
    body: `<div class="ex"><aside>${o.aside}</aside><div class="gp">${o.body}</div></div>`, status: `<span data-detail>${o.detail}</span>` };
}
export const go = (/** @type {string} */ id, /** @type {string} */ ic, /** @type {string} */ l, doc = '') => `<button type="button" data-open="${id}"${doc ? ` data-doc="${doc}"` : ''}>${icon(ic)}<span>${l}</span></button>`;

export const aeroStart = (/** @type {Portfolio} */ p, /** @type {string} */ left, /** @type {string} */ right) => `<div class="pop" id="start"><div class="sl"><div class="nf">${left}</div><div data-results></div><input type="search" data-search placeholder="Iniciar búsqueda" aria-label="Buscar en el portafolio"></div><div class="sr">${icon('user', 'me')}<button type="button" data-open="visor" data-doc="leeme"><b>${esc(p.profile.name)}</b></button>${right}</div></div>`;

export const SNAP = `
(function(){var C=window.OS,g=document.createElement('div'),d=document.getElementById('desk'),k='';g.id='ghost';d.appendChild(g);
var Z={l:['0','0','50%','100%'],r:['50%','0','50%','100%'],t:['0','0','100%','100%'],tl:['0','0','50%','50%'],tr:['50%','0','50%','50%'],bl:['0','50%','50%','50%'],br:['50%','50%','50%','50%'],l2:['0','0','66.6%','100%'],r1:['66.6%','0','33.4%','100%']};
function put(e,z){e.style.left=z[0];e.style.top=z[1];e.style.width=z[2];e.style.height=z[3]}
C.snap=function(w,q){w.classList.remove('max');if(q==='t')w.classList.add('max');else put(w,Z[q]);C.focus(w)};
C.drag=function(w,e){var r=d.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;k=x<8?(C.quad&&y<90?'tl':C.quad&&y>r.height-90?'bl':'l'):x>r.width-8?(C.quad&&y<90?'tr':C.quad&&y>r.height-90?'br':'r'):y<4?'t':'';g.style.display=k?'block':'none';if(k){put(g,Z[k]);g.style.zIndex=w.style.zIndex-1}};
C.drop=function(w){g.style.display='none';if(k)C.snap(w,k);k=''};
addEventListener('keydown',function(e){var w=C.cur();if(!e.altKey||!w)return;var m={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'t'}[e.key];if(m){e.preventDefault();C.snap(w,m)}});})();
`;
export { file, linkIcon };
