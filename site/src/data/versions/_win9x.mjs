// @ts-check
/** Lo que comparten Windows 95 y 98: relieve gris, barra de tareas, Paint. */
import { esc, icon } from './_desktop.mjs';

export const FLAG = `<svg viewBox="0 0 16 14" width="18" height="16" aria-hidden="true" shape-rendering="crispEdges"><path d="M1 2l6-1v5l-6 1z" fill="#e02020"/><path d="M8 1l7 1v5l-7-1z" fill="#00a030"/><path d="M1 8l6-1v5l-6 1z" fill="#1040d0"/><path d="M8 7l7 1v5l-7-1z" fill="#f0c000"/></svg>`;

export const CSS_9X = `
body{--bot:28px;background:#008080;color:#000;font:11px/1.35 "MS Sans Serif","Microsoft Sans Serif",Tahoma,Arial,sans-serif;font-size:12px}
.w,.task,.start,.up,.dr,.pop{background:#c0c0c0;border:1px solid;border-color:#fff #000 #000 #fff;box-shadow:inset -1px -1px #808080,inset 1px 1px #dfdfdf}
.w{padding:3px}
.tb{background:#808080;color:#c0c0c0;font-weight:700;padding:2px 2px 2px 3px;gap:4px;height:20px}
.act>.tb{background:#000080;color:#fff}
.ct button{width:16px;height:14px;background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;box-shadow:inset -1px -1px #808080;position:relative}
.ct .c-close{margin-left:2px}
.ct button::before{content:"";position:absolute;left:3px;top:2px;width:7px;height:7px}
.c-min::before{border-bottom:2px solid}.c-max::before{border:1px solid;border-top-width:2px}
.c-close::before{background:linear-gradient(45deg,transparent 42%,#000 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,#000 42% 58%,transparent 58%)}
button:active:not(:disabled),.start[aria-expanded=true]{border-color:#000 #fff #fff #000;box-shadow:inset 1px 1px #808080}
.mb{padding:1px 0}.mn>button{padding:2px 7px}.mn.on>button{background:#000080;color:#fff}
.dr{padding:2px}.dr a,.dr button{padding:3px 20px;box-shadow:none!important}.dr a:hover,.dr button:hover{background:#000080;color:#fff}
hr{border:0;border-top:1px solid #808080;border-bottom:1px solid #fff;margin:3px 1px}
.bd{background:#fff;border:1px solid;border-color:#808080 #fff #fff #808080;box-shadow:inset 1px 1px #000;padding:1px}
.gr>.bd{background:#c0c0c0;border:0;box-shadow:none;padding:8px}
.sb{padding:2px 2px 0;gap:2px}.sb span{border:1px solid;border-color:#808080 #fff #fff #808080;padding:1px 6px;flex:1}
.fi.sel .i{filter:sepia(1) hue-rotate(190deg) saturate(5) brightness(.75)}.fi.sel span{background:#000080;color:#fff}
.dk{color:#fff}.dk .fi span{padding:0 2px}
.btn,.bt{display:inline-block;background:#c0c0c0;color:#000;text-decoration:none;min-width:76px;text-align:center;padding:4px 12px;border:1px solid;border-color:#fff #000 #000 #fff;box-shadow:inset -1px -1px #808080}
a{color:#0000ff}
.bar{position:fixed;left:0;right:0;bottom:0;height:28px;background:#c0c0c0;border-top:1px solid #fff;box-shadow:0 -1px #dfdfdf;display:flex;gap:4px;padding:2px;z-index:1000}
.start{display:flex;align-items:center;gap:4px;font-weight:700;padding:0 6px}
[data-tasks]{flex:1;display:flex;gap:3px;min-width:0;overflow:hidden}
.task{display:flex;align-items:center;gap:4px;flex:0 1 160px;min-width:0;padding:0 5px}.task .i{width:16px;height:16px}.task span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.task.act{font-weight:700;background:repeating-conic-gradient(#fff 0 25%,#c0c0c0 0 50%) 0/2px 2px;border-color:#000 #fff #fff #000;box-shadow:inset 1px 1px #808080}
.tray{border:1px solid;border-color:#808080 #fff #fff #808080;padding:3px 9px;white-space:nowrap;display:flex;gap:6px;align-items:center}.tray .i{width:16px;height:16px}
#start{left:2px;bottom:27px;padding:3px 3px 3px 27px;min-width:210px}
#start::before{content:attr(data-side);position:absolute;left:3px;top:3px;bottom:3px;width:21px;background:#808080;color:#fff;font:700 15px/21px Arial,sans-serif;writing-mode:vertical-rl;transform:rotate(180deg);padding-top:6px}
#start a,#start button{display:flex;align-items:center;gap:10px;width:100%;padding:4px 10px 4px 6px;border:0;background:none;box-shadow:none!important;text-decoration:none;color:#000;text-align:left}
#start a:hover,#start button:hover{background:#000080;color:#fff}#start .i{width:24px;height:24px}
#off{position:fixed;inset:0;z-index:3000;background:#000;color:#f08020;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;text-align:center;font-size:24px;font-weight:700;padding:20px}#off small{font-size:13px;color:#999}
.fd{display:grid;grid-template-columns:auto 1fr;gap:5px 8px;align-items:center;margin-bottom:8px}.fd b{font-weight:400}.fd span{background:#fff;border:1px inset #fff;padding:2px 4px}
.pt{display:flex;flex-direction:column;height:100%;gap:4px}.pt canvas{background:#fff;border:2px inset #fff;flex:1;min-height:0;width:100%;touch-action:none;cursor:crosshair}
.pl{display:flex;flex-wrap:wrap;gap:2px}.pl button{width:22px;height:22px}.pl [aria-pressed=true]{outline:2px solid #000;outline-offset:1px}.pl .txt{width:auto;padding:0 8px}
@media (max-width:720px){.task{flex:0 1 42px}.task span{display:none}}
`;

export const startMenu = (/** @type {string} */ side, /** @type {string} */ items) => `<div class="pop" id="start" data-side="${esc(side)}">${items}</div>`;
export const si = (/** @type {string} */ attrs, /** @type {string} */ ic, /** @type {string} */ label) =>
  /href=/.test(attrs) ? `<a ${attrs}>${icon(ic)}${label}</a>` : `<button type="button" ${attrs}>${icon(ic)}${label}</button>`;

export const paintBody = `<div class="pt" data-paint><canvas width="620" height="360" aria-label="Lienzo para dibujar"></canvas><div class="pl">${['#000000', '#808080', '#800000', '#ff0000', '#808000', '#ffff00', '#008000', '#00ff00', '#008080', '#00ffff', '#000080', '#0000ff', '#800080', '#ff00ff', '#ffffff'].map(c => `<button type="button" data-do="ink" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}<button type="button" class="txt" data-do="wipe">Borrar todo</button></div></div>`;
export const PAINT = `
(function(){var C=window.OS,P=document.querySelector('[data-paint]');if(!P)return;var c=P.querySelector('canvas'),x=c.getContext('2d'),ink='#000000',l=null;
x.lineCap='round';x.lineWidth=4;x.font='italic bold 40px "Times New Roman",serif';x.fillStyle='#000080';x.fillText('Hola, soy Iván',30,70);x.strokeStyle='#ff0000';x.beginPath();x.moveTo(30,88);x.bezierCurveTo(100,70,200,105,292,84);x.stroke();
function at(e){var r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]}
c.addEventListener('pointerdown',function(e){l=at(e);c.setPointerCapture(e.pointerId);x.fillStyle=ink;x.beginPath();x.arc(l[0],l[1],2,0,7);x.fill()});
c.addEventListener('pointermove',function(e){if(!l)return;var p=at(e);x.strokeStyle=ink;x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(p[0],p[1]);x.stroke();l=p});
c.addEventListener('pointerup',function(){l=null});C.on.ink=function(w,b){ink=b.dataset.c;[].forEach.call(P.querySelectorAll('[data-c]'),function(x){x.setAttribute('aria-pressed',x===b)})};C.on.wipe=function(){x.clearRect(0,0,c.width,c.height)}})();
`;
