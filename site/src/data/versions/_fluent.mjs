// @ts-check
/** Piezas comunes de Windows 10 y 11: Explorador, navegador, Configuración. */
import { esc, icon, inDir, view } from './_desktop.mjs';
/** @typedef {import('./_desktop.mjs').Doc} Doc */
/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

export const go = (/** @type {string} */ id, /** @type {string} */ ic, /** @type {string} */ l, doc = '', cls = '') => `<button type="button" class="${cls}" data-open="${id}"${doc ? ` data-doc="${doc}"` : ''}>${icon(ic)}<span>${l}</span></button>`;

export const arrows = `<button type="button" data-do="prev" aria-label="Atrás">&#8592;</button><button type="button" data-do="next" aria-label="Adelante">&#8594;</button>`;

/** Configuración: las secciones de «Sobre mí» a la izquierda, su contenido a la derecha. */
export const settings = (/** @type {Portfolio} */ p, /** @type {Doc[]} */ d) => `<div class="stg"><nav aria-label="Secciones"><div class="who">${icon('user')}<span><b>${esc(p.profile.name)}</b><br><small>${esc(p.profile.roleShort)}</small></span></div>${inDir(d, 'sobre').map(x => `<button type="button" data-open="sobre" data-doc="${x.id}">${icon(x.icon)}<span>${esc(x.name)}</span></button>`).join('')}</nav>${view(d, 'leeme')}</div>`;

export const CSS_FLUENT = `
body{font:13px/1.45 "Segoe UI Variable","Segoe UI","Selawik",system-ui,sans-serif;color:#1b1b1b}
.ct button{width:46px;border:0;background:none;position:relative}.ct button:hover{background:#0001}.ct .c-close:hover{background:#c42b1c;color:#fff}
.ct button::before,.c-close::after{content:"";position:absolute;left:50%;top:50%}.c-min::before{width:10px;margin-left:-5px;border-top:1px solid}.c-max::before{width:9px;height:9px;margin:-5px;border:1px solid}.c-close::before,.c-close::after{width:13px;margin-left:-6.500px;border-top:1px solid;transform:rotate(45deg)}.c-close::after{transform:rotate(-45deg)}
.nv{display:flex;align-items:center;gap:4px;padding:5px 8px;flex:none}.nv button{border:0;background:none;width:32px;height:30px}.nv button:hover{background:#0001}.nv .bc{flex:1;min-width:0;display:flex;align-items:center;gap:6px;padding:0 9px;height:30px;overflow:hidden;white-space:nowrap}.nv .bc .i{width:16px;height:16px}.nv .bc button{width:auto;padding:0 6px}.nv input{flex:1;min-width:0;border:0;background:none;outline:0}
.ex{display:flex;height:100%}.ex aside{width:180px;flex:none;padding:8px 4px;overflow:auto}.ex aside button,.ex aside a{display:flex;align-items:center;gap:9px;width:100%;padding:6px 12px;border:0;background:none;text-align:left;text-decoration:none;color:inherit}.ex aside .i{width:18px;height:18px}.ex .fs{flex:1;overflow:auto}
.stg{display:flex;height:100%}.stg nav{width:230px;flex:none;padding:10px 6px;overflow:auto}.stg nav button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:9px 12px;text-align:left}.stg .i{width:20px;height:20px}.stg .who{display:flex;gap:10px;align-items:center;padding:8px 10px 16px}.stg .who .i{width:44px;height:44px;background:#dce8f5;border-radius:50%}.stg .vw{flex:1;min-width:0;padding:22px 28px}
.vw h3{font-weight:600;font-size:22px}.sb{padding:4px 12px;font-size:12px}
hr{border:0;border-top:1px solid #0002;margin:4px 0}
.fi{border:1px solid transparent}.fi .i{width:48px;height:48px}.dk{color:#fff;text-shadow:0 1px 3px #000}
.bar{position:fixed;left:0;right:0;bottom:0;height:var(--bot);z-index:1000;display:flex;align-items:center}
.pn{border:0;background:none;position:relative;height:100%;display:grid;place-items:center;flex:none}
.tray{display:flex;align-items:center;height:100%;margin-left:auto}.tray button{border:0;background:none;height:100%;padding:0 10px;text-align:right;font-size:12px;line-height:1.35}
[data-results]{display:none}.finding [data-results]{display:block}.finding .nf{display:none!important}[data-results] button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:8px 12px;text-align:left;color:inherit}[data-results] .i{width:26px;height:26px}[data-results] small{display:block;opacity:.7}
#ghost{position:absolute;z-index:5;background:#fff3;border:1px solid #fff8;transition:all .15s;display:none}
.expo #desk{background:#0008}.expo .w{cursor:pointer}
.edge .nv{background:#fff}
@media (max-width:720px){.ex aside{display:none}.stg{flex-direction:column}.stg nav{width:100%;display:flex;overflow-x:auto;padding:6px}.stg nav button{width:auto;white-space:nowrap;padding:6px 9px;gap:6px}.stg .who{display:none}}
`;
