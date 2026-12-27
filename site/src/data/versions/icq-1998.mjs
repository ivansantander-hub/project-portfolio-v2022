// @ts-check
/**
 * ICQ 98: una lista angosta que flota, una flor que cambia con tu estado, mensajes que llegan de a uno y
 * parpadean hasta que los abres, búsqueda por número e historial. Los contactos son los casos, las
 * empresas y los proyectos; los proyectos no están en la lista: hay que buscarlos, como se hacía.
 * Fuente de fechas: en.wikipedia.org/wiki/ICQ. La flor está redibujada en SVG y los sonidos, sintetizados.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
const ul = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('')}</ul>`;
/** UIN inventado pero estable: sale del nombre. */
const uin = (/** @type {string} */ s) => { let h = 7; for (const c of s) h = (h * 131 + c.charCodeAt(0)) % 8899999; return 100000 + h; };

function contacts(/** @type {Portfolio} */ p) {
  /** @type {{id:string,u:number,n:string,g:string,s:string,i:[string,string][],k:string,m:string[]}[]} */
  const out = [];
  const add = (/** @type {string} */ id, /** @type {string} */ n, /** @type {string} */ g, /** @type {string} */ s, /** @type {[string,string][]} */ i, /** @type {string[]} */ m) =>
    out.push({ id, u: uin(id), n, g, s, i, m, k: (n + ' ' + i.map(x => x[1]).join(' ')).toLowerCase() });
  add('ivan', p.profile.name, 'on', 'ffc', [['Nombre', p.profile.name], ['Qué es', p.profile.roleFull], ['Lugar', p.profile.location], ...p.facts.map(f => /** @type {[string,string]} */ ([f.k, f.v]))], [
    `<p>¡Hola! Soy <b>${esc(p.profile.name)}</b>, ${esc(p.profile.roleFull)}.</p><p>${esc(p.profile.lead)}</p><p>Respóndeme y te cuento más.</p>`,
    `<p><b>${esc(p.copy.waysTitle)}</b></p>${ul(p.waysOfWorking)}`,
    `<p><b>${esc(p.copy.leadershipTitle)}</b></p>${ul(p.leadership)}`,
    `<p><b>${esc(p.copy.stackTitle)}</b></p><ul>${p.stackGroups.map(g => `<li><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</li>`).join('')}</ul>`,
    `<p><b>${esc(p.copy.hobbiesTitle)}</b></p>${ul(p.hobbies)}`,
    `<p><b>${esc(p.copy.numbersTitle)}</b></p><ul>${p.numbers.map(n => `<li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('')}</ul>`,
    `<p><b>${esc(p.copy.contactHeading)}</b> ${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')}<br>${ext(p.links.github, 'GitHub')}</p>`]);
  p.cases.forEach((c, n) => add(c.slug, c.name, 'on', ['on', 'away', 'on', 'occ', 'na'][n % 5], [['Nombre', c.name], ['Qué es', c.meta], ['Intereses', c.stack.join(', ')]], [
    `<p>¡Ey! Soy <b>${esc(c.name)}</b>: ${esc(c.meta)}.</p><p>${esc(c.description)}</p>`,
    `<p>Te mando una foto, espera que baje:</p><p>${shotImg(c.media)}</p>`,
    `<p>Estoy hecho con <b>${esc(c.stack.join(', '))}</b>.</p>${c.link ? `<p>Mi página: ${ext(c.link.href, c.link.label)}</p>` : '<p>No tengo página propia. Vivo en esta lista.</p>'}`]));
  p.experience.forEach((j, n) => add('job-' + n, `${j.org} (empresa)`, 'off', n ? 'off' : 'on', [['Nombre', j.org], ['Qué es', 'Empresa'], ['Periodo', j.period]], j.roles.map(r => `<p><b>${esc(j.org)}</b> (${esc(j.period)})</p><p><b>${esc(r.title)}</b> ${esc(r.desc)}</p>`)));
  p.projects.forEach((r, n) => add('p-' + r.slug, r.short, 'new', ['on', 'ffc', 'away', 'dnd'][n % 4], [['Nombre', r.short], ['Qué es', r.title], ['Intereses', r.note]], [
    `<p>¡Me encontraste! Soy <b>${esc(r.short)}</b>.</p><p>${esc(r.title)}.</p>`,
    `<p>${esc(r.note)}.</p><p>Mi historia completa: <a href="${projectUrl(r)}">leer el caso</a>.</p>`]));
  return out;
}

const ST = [['on', 'Disponible / Conectado', '#19c319'], ['ffc', 'Libre para charlar', '#19c319'], ['away', 'Ausente', '#19c319'], ['na', 'N/D (ausente hace rato)', '#19c319'], ['occ', 'Ocupado (solo urgente)', '#19c319'], ['dnd', 'No molestar', '#19c319'], ['inv', 'Invisible', '#d8dce0'], ['off', 'Desconectado', '#e02020']];
/** La flor: ocho pétalos, uno rojo cuando hay conexión, y una marca según el estado. */
const petals = (/** @type {string} */ k) => [0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M16 15C11 11 11.500 2 16 1.500 20.500 2 21 11 16 15z"${r === 315 && k !== 'off' && k !== 'inv' ? ' fill="#e81c1c"' : ''} transform="rotate(${r} 16 16)"/>`).join('');
const MARK = { away: '<path d="M17 18h13v12H17z" fill="#fffbd0"/><path d="M19 21h9M19 24h9M19 27h6" stroke-width="1"/>', na: '<path d="M17 18h13v12H17z" fill="#fffbd0"/><path d="M20 21l7 6M27 21l-7 6" stroke="#c00" stroke-width="2"/>', occ: '<path d="M17 19h13v10H17z" fill="#e02020"/><path d="M19 24h9" stroke="#fff" stroke-width="2.500"/>', dnd: '<circle cx="23" cy="23" r="7" fill="#e02020"/><path d="M19 23h8" stroke="#fff" stroke-width="2.500"/>', ffc: '<circle cx="23" cy="23" r="6.500" fill="#ffe14d"/><path d="M20 24c1.500 3 4.500 3 6 0M21 21v1M25 21v1" fill="none" stroke-width="1.400"/>' };
const sprites = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ST.map(([k, , c]) => `<symbol id="f-${k}" viewBox="0 0 32 32"><g fill="${c}" stroke="#123" stroke-width=".9">${petals(k)}<circle cx="16" cy="16" r="4" fill="#ffe81a"/>${/** @type {any} */ (MARK)[k] || ''}</g></symbol>`).join('')}<symbol id="f-msg" viewBox="0 0 32 32"><path d="M3 5h26v22H3z" fill="#ffef7a" stroke="#000" stroke-width="1.500"/><path d="M7 10h18M7 15h18M7 20h11" stroke="#444" stroke-width="2"/></symbol></svg>`;
const fl = (/** @type {string} */ k, c = '') => `<svg class="fl ${c}" viewBox="0 0 32 32" aria-hidden="true"><use href="#f-${k}"/></svg>`;

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
:root{--fsb:44px;--fsr:250px}*{box-sizing:border-box}
body{margin:0;height:100vh;overflow:hidden;background:#008080;font:11px "MS Sans Serif",Tahoma,Arial,sans-serif;color:#000}
.fl{width:16px;height:16px;flex:none;vertical-align:-4px}
button,select,input,textarea{font:inherit}
.b,.win select,.win input[type=text],textarea{border:2px solid;border-color:#fff #404040 #404040 #fff;background:#c0c0c0;color:#000}
.b{padding:3px 9px;cursor:pointer;min-height:24px}.b:active{border-color:#404040 #fff #fff #404040}.b:disabled{color:#808080;text-shadow:1px 1px #fff;cursor:default}
.win select,.win input[type=text],textarea{background:#fff;border-color:#808080 #fff #fff #808080;padding:3px}
.b:focus-visible,li button:focus-visible{outline:1px dotted #000;outline-offset:-4px}
.win{position:absolute;background:#c0c0c0;border:2px solid;border-color:#dfdfdf #404040 #404040 #dfdfdf;padding:2px;box-shadow:1px 1px 0 #000}.win[hidden]{display:none}
.tt{display:flex;align-items:center;gap:4px;height:20px;padding:0 2px 0 4px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-weight:700;cursor:default;user-select:none;touch-action:none}.tt h2{margin:0;font:inherit;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.tt button{width:16px;height:14px;padding:0;line-height:9px;font:700 11px Arial;background:#c0c0c0;border:1px solid;border-color:#fff #000 #000 #fff;cursor:pointer}
#cl{right:26px;top:26px;width:176px;height:min(610px,calc(100vh - 80px));display:flex;flex-direction:column}
#list{flex:1;overflow:auto;background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080;margin:2px 0;padding:0}
#list h3{margin:0;display:flex;align-items:center;gap:5px;font:700 11px Arial;color:#0000c0;padding:4px 3px 2px}#list h3.of{color:#c00000}#list h3:before,#list h3:after{content:"";flex:1;height:1px;background:currentColor;opacity:.5}
#list ul{list-style:none;margin:0;padding:0}#list li button{width:100%;display:flex;gap:5px;align-items:center;border:0;background:none;text-align:left;padding:2px 4px;color:#0000c0;font:11px Arial;cursor:pointer;min-height:20px}#list li.of button{color:#c00000}#list li button:hover{background:#dfe8f8}#list li b{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:400}#list li.un b{font-weight:700}
.bk{animation:bk .9s steps(2) infinite}@keyframes bk{50%{opacity:.1}}
#cl .b{width:100%;display:flex;align-items:center;justify-content:center;gap:6px;margin-top:2px;min-height:25px}#add{background:#fff2a8}
.pop{position:absolute;z-index:9999;background:#c0c0c0;border:2px solid;border-color:#fff #404040 #404040 #fff;padding:2px;min-width:186px}.pop[hidden]{display:none}.pop button,.pop a{display:flex;gap:7px;align-items:center;width:100%;text-align:left;background:none;border:0;padding:4px 8px;cursor:pointer;color:#000;text-decoration:none}.pop button:hover,.pop a:hover{background:#000080;color:#fff}.pop hr{margin:2px 0;border:0;border-top:1px solid #808080;border-bottom:1px solid #fff}.pop p{margin:0;background:#000080;color:#fff;font-weight:700;padding:3px 8px}
.row{display:flex;gap:6px;align-items:center;padding:6px;flex-wrap:wrap}.row label{display:flex;gap:4px;align-items:center}.row .g{flex:1}
.msg{background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080;margin:0 6px;padding:7px 9px;overflow:auto;font:12px/1.45 Arial,sans-serif;height:190px}.msg p{margin:0 0 8px}.msg ul{margin:0;padding-left:18px}.msg img{max-width:100%;height:auto}.msg .phones{display:flex;gap:5px}.msg .phones img{width:31%}
#inc,#snd{left:max(20px,calc(50vw - 420px));top:60px;width:400px}#snd{top:120px;left:max(40px,calc(50vw - 330px))}#snd textarea{width:calc(100% - 12px);margin:0 6px;height:110px;display:block;resize:none;font:12px Arial}
#srch{left:max(20px,calc(50vw - 480px));top:190px;width:470px}#res{height:150px;overflow:auto;background:#fff;margin:0 6px;border:2px solid;border-color:#808080 #fff #fff #808080}#res table{width:100%;border-collapse:collapse}#res th{background:#c0c0c0;border:1px solid;border-color:#fff #808080 #808080 #fff;text-align:left;font-weight:400;padding:2px 5px}#res td{padding:3px 5px}#res tbody tr{cursor:pointer}#res tr.s{background:#000080;color:#fff}
fieldset{border:1px solid #808080;margin:6px;padding:4px 8px 8px;box-shadow:1px 1px #fff}
#his{left:max(20px,calc(50vw - 440px));top:90px;width:460px}#his .msg{height:250px}#his article{border-bottom:1px dotted #999;padding:5px 0}#his .me{color:#c00000}#his .it{color:#0000c0}
#inf{left:max(20px,calc(50vw - 400px));top:150px;width:330px}#inf dl{margin:8px;display:grid;grid-template-columns:90px 1fr;gap:5px}#inf dt{color:#444}#inf dd{margin:0;background:#fff;border:1px solid #808080;padding:3px 5px}
#abo{left:max(20px,calc(50vw - 380px));top:110px;width:360px}#abo .in{padding:10px;line-height:1.5}#awy{left:max(20px,calc(50vw - 300px));top:200px;width:300px}#awy textarea{width:calc(100% - 12px);margin:6px;height:64px;resize:none}
.bar{position:fixed;left:0;right:0;bottom:0;height:30px;background:#c0c0c0;border-top:1px solid #fff;display:flex;align-items:center;gap:4px;padding:2px 4px;z-index:9000}.bar a{padding:4px 8px;color:#000;text-decoration:none}.bar a:hover{text-decoration:underline}.bar i{flex:1}.tray{border:1px solid;border-color:#808080 #fff #fff #808080;height:23px;display:flex;align-items:center;gap:6px;padding:0 7px}.tray button{all:unset;cursor:pointer;line-height:0}.tray button:focus-visible{outline:1px dotted}
.big{position:absolute;left:4vw;bottom:70px;width:min(46vh,34vw);opacity:.16;pointer-events:none}.big .fl{width:100%;height:auto;display:block}
.gira{animation:gi .8s steps(8) infinite}@keyframes gi{to{transform:rotate(360deg)}}
h1{position:absolute;left:28px;top:18px;margin:0;color:#fff;font:700 21px Arial}.sub{position:absolute;left:28px;top:46px;margin:0;color:#dbe9f7;font:12px Arial}
@media (max-width:760px){:root{--fsr:14px;--fsb:130px}h1{font-size:15px;left:10px;top:8px}.sub{display:none}#cl{left:8px;right:8px;top:32px;width:auto;height:calc(100dvh - 70px)}.win:not(#cl){left:6px!important;right:6px;top:44px!important;width:auto}.big{display:none}#list li button{min-height:34px;font-size:14px}.pop button,.pop a{padding:9px 10px;font-size:13px}.b{min-height:32px}}
@media (prefers-reduced-motion:reduce){.bk,.gira{animation:none}}
</style>`;

const w = (/** @type {string} */ id, /** @type {string} */ t, /** @type {string} */ body, hidden = true) => `<section class="win" id="${id}" aria-labelledby="${id}-t"${hidden ? ' hidden' : ''}><div class="tt">${fl('on')}<h2 id="${id}-t">${t}</h2><button type="button" data-x="${id}" aria-label="Cerrar">x</button></div>${body}</section>`;

function render(/** @type {Portfolio} */ p) {
  return `${STYLE}${sprites}
<main>
<h1>${esc(p.profile.name)}</h1><p class="sub">Tienes un mensaje sin leer. Parpadea en la lista.</p>
<div class="big">${fl('on')}</div>
${w('cl', 'ICQ', `<div id="list" aria-label="Contact list"></div>
<button type="button" class="b" id="add">${fl('ffc')}Agregar gente</button><button type="button" class="b" id="mn" aria-haspopup="true"><b>ICQ</b></button><button type="button" class="b" id="stb" aria-haspopup="true"></button>`, false)}
${w('inc', 'Mensaje recibido', `<div class="row"><label>De: <input type="text" readonly id="iF" size="16"></label><label>ICQ#: <input type="text" readonly id="iU" size="9"></label><span class="g"></span><span id="iT"></span></div><div class="msg" id="iM" tabindex="0" aria-live="polite"></div><div class="row"><button type="button" class="b" id="iC">Cerrar</button><span class="g"></span><button type="button" class="b" id="iH">Historial</button><button type="button" class="b" id="iN">Leer siguiente</button><button type="button" class="b" id="iR"><b>Responder</b></button></div>`)}
${w('snd', 'Enviar mensaje', `<div class="row"><label>Para: <input type="text" readonly id="sT" size="16"></label><label>ICQ#: <input type="text" readonly id="sU" size="9"></label></div><textarea id="sM" maxlength="450" aria-label="Enter message"></textarea><div class="row"><span id="sC">Letras: 0</span><label><input type="checkbox" id="sG"> Urgente</label></div><div class="row"><button type="button" class="b" id="sX">Cancelar</button><span class="g"></span><button type="button" class="b" id="sS"><b>Enviar</b></button></div>`)}
${w('srch', 'Buscar gente', `<form id="sf"><fieldset><legend>Buscar por</legend><div class="row" style="padding:2px"><label><input type="radio" name="by" value="u" checked> ICQ#</label><label><input type="radio" name="by" value="n"> Apodo</label><label><input type="radio" name="by" value="k"> Intereses</label></div><div class="row" style="padding:2px"><input type="text" id="q" aria-label="Search" value="${uin('p-' + p.projects[0].slug)}" autocomplete="off" style="flex:1"><button class="b"><b>Buscar</b></button><button type="button" class="b" id="rnd">Alguien al azar</button></div></fieldset></form>
<div id="res"><table><thead><tr><th>ICQ#</th><th>Apodo</th><th>Qué es</th></tr></thead><tbody></tbody></table></div><p class="row" id="rs" aria-live="polite">Pista: prueba con el número que ya está escrito, o busca «IA» o «juegos» por Intereses.</p><div class="row"><span class="g"></span><button type="button" class="b" id="rI">Ficha</button><button type="button" class="b" id="rA"><b>Agregar</b></button></div>`)}
${w('his', 'Historial', '<div class="msg" id="hM" tabindex="0"></div><div class="row"><label>Buscar: <input type="text" id="hQ" size="16" autocomplete="off"></label><span class="g"></span><button type="button" class="b" id="hD">Borrar todo</button></div>')}
${w('inf', 'Ficha', '<dl id="iD"></dl><div class="row"><span class="g"></span><button type="button" class="b" id="iS">Enviar mensaje</button></div>')}
${w('awy', 'Mensaje de ausencia', '<textarea id="aM" aria-label="Away message" maxlength="200"></textarea><div class="row"><span class="g"></span><button type="button" class="b" id="aO"><b>OK</b></button></div>')}
${w('abo', 'Acerca de ICQ', `<div class="in"><p>En 1998 uno no tenía usuario: tenía un número, y se lo aprendía. ICQ, de noviembre de 1996, los daba en orden desde el 100.000 y cerró el 26 de junio de 2024. (<a href="https://en.wikipedia.org/wiki/ICQ" target="_blank" rel="noopener noreferrer">fuente</a>)</p><p>El nombre se lee «I seek you»: te busco. Los números de esta página son inventados, y la flor y los sonidos se rehicieron aquí.</p><p>Recreación de época, sin relación con la marca. <a href="/versions/">Todas las versiones</a>, <a href="/">ivansantander.com</a>.</p></div>`)}
<div class="pop" id="pU" role="menu" aria-label="Contacto" hidden><p id="pN"></p><button type="button" data-u="msg">Escribirle</button><button type="button" data-u="his">Historial</button><button type="button" data-u="inf">Ficha</button><button type="button" data-u="away">Leer su estado</button><hr><button type="button" data-u="ren">Cambiar apodo</button><button type="button" data-u="del">Quitar de la lista</button></div>
<div class="pop" id="pS" role="menu" aria-label="Estado" hidden>${ST.map(([k, l]) => `<button type="button" data-st="${k}">${fl(k)}${l}</button>`).join('')}</div>
<div class="pop" id="pM" role="menu" aria-label="Menú" hidden><button type="button" id="mF">Buscar gente</button><button type="button" id="mS">Sonidos: sí</button><button type="button" id="mG">Ver desconectados: sí</button><button type="button" id="mA">Acerca de ICQ</button><hr><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><a href="/versions/">Todas las versiones</a></div>
</main>
<nav class="bar" aria-label="Barra de tareas"><a href="/versions/">Todas las versiones</a><a href="/">ivansantander.com</a><i></i><div class="tray"><button type="button" id="tr" aria-label="ICQ: abrir la lista o el siguiente mensaje"></button><span id="ck"></span></div></nav>
<script>(function(){
/* Ventanas: se arrastran por el título, suben al frente y se cierran con la X. */
var D=document,$=function(i){return D.getElementById(i)},zi=20;
function VW(){return D.documentElement.clientWidth}
function top_(w){w.style.zIndex=++zi}
function show(id){var w=$(id);w.hidden=false;top_(w);if(VW()>760){var r=w.getBoundingClientRect();if(r.left<0||r.right>VW())w.style.left=Math.max(4,VW()-r.width-20)+'px'}return w}
function hide(id){$(id).hidden=true}
D.querySelectorAll('.win').forEach(function(w){var h=w.querySelector('.tt'),s;w.addEventListener('pointerdown',function(){top_(w)});
h.addEventListener('pointerdown',function(e){if(e.target.closest('button')||VW()<=760)return;s=[e.clientX-w.offsetLeft,e.clientY-w.offsetTop];try{h.setPointerCapture(e.pointerId)}catch(_){}});
h.addEventListener('pointermove',function(e){if(!s)return;w.style.left=Math.max(60-w.offsetWidth,Math.min(VW()-60,e.clientX-s[0]))+'px';w.style.top=Math.max(0,Math.min(innerHeight-60,e.clientY-s[1]))+'px'});
h.addEventListener('pointerup',function(){s=null});h.addEventListener('pointercancel',function(){s=null})});
D.querySelectorAll('[data-x]').forEach(function(b){b.addEventListener('click',function(){hide(b.dataset.x)})});
function on(i,f){$(i).addEventListener('click',f)}
var C=${JSON.stringify(contacts(p)).replace(/</g, '\\u003c')},ST=${JSON.stringify(Object.fromEntries(ST.map(x => [x[0], x[1]])))};
function get(k,d){try{return JSON.parse(localStorage.getItem('icq-1998-'+k))||d}catch(e){return d}}function put(k,v){try{localStorage.setItem('icq-1998-'+k,JSON.stringify(v))}catch(e){}}
var by={};C.forEach(function(c){c.at=0;c.q=[];by[c.id]=c});
var mine=get('list',C.filter(function(c){return c.g!=='new'}).map(function(c){return c.id})).filter(function(i){return by[i]}),nick=get('nick',{}),H=get('hist',{}),st='on',snd=true,offs=true,cur=null,sel=null,uh=null,away='Fui por un tinto. Ya vuelvo.',AC;
function name(c){return nick[c.id]||c.n}
function flo(k,c){return '<svg class="fl '+(c||'')+'" viewBox="0 0 32 32" aria-hidden="true"><use href="#f-'+k+'"/></svg>'}
function now(){var d=new Date();return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
/* Aviso propio: tres toques de marimba que suben. */
function uhoh(){if(!AC||!snd)return;[523,659,988].forEach(function(f,i){[1,4].forEach(function(m){var t=AC.currentTime+i*.09,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(.16/m,t);g.gain.exponentialRampToValueAtTime(.001,t+.32/m);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.34)})})}
function tick(){if(!AC||!snd)return;for(var i=0;i<5;i++){var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.045;o.type='square';o.frequency.value=700+(i%2)*260;g.gain.setValueAtTime(.03,t);g.gain.exponentialRampToValueAtTime(.001,t+.03);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.04)}}
D.addEventListener('pointerdown',function(){if(!AC){var A=window.AudioContext||window.webkitAudioContext;if(A)AC=new A()}},{once:true});
function list(){var L=$('list'),y=L.scrollTop;L.textContent='';function sec(t,cls,a){if(!a.length)return;var h=D.createElement('h3'),u=D.createElement('ul');h.textContent=t;h.className=cls;a.forEach(function(c){var l=D.createElement('li'),b=D.createElement('button'),n=D.createElement('b'),off=st==='off'||c.s==='off';b.type='button';b.innerHTML=c.q.length?flo('msg','bk'):flo(off?'off':c.s);n.textContent=name(c);b.appendChild(n);b.title=c.q.length?c.q.length+' mensaje(s)':ST[off?'off':c.s];l.className=(cls+(c.q.length?' un':'')).trim();b.addEventListener('click',function(e){e.stopPropagation();c.q.length?read(c):menu(c,b)});l.appendChild(b);u.appendChild(l)});L.append(h,u)}
var a=mine.map(function(i){return by[i]}),up=function(c){return st!=='off'&&c.s!=='off'};sec('Conectados','',a.filter(up));if(offs||st==='off')sec('Desconectados','of',a.filter(function(c){return !up(c)}));L.scrollTop=y;
$('stb').innerHTML=flo(st);$('stb').append(ST[st].split(' (')[0].split('/')[0]);var n=a.filter(function(c){return c.q.length}).length;$('tr').innerHTML=n?flo('msg','bk'):flo(st)}
function log(c,who,h){(H[c.id]=H[c.id]||[]).push([who,now(),h]);H[c.id]=H[c.id].slice(-40);put('hist',H)}
/* Un mensaje llega: queda en cola, parpadea y suena. */
function send(c,h){if(st==='off')return;c.q.push(h);log(c,'it',h);if(st!=='dnd'&&st!=='occ')uhoh();if(!$('inc').hidden&&cur===c)$('iN').disabled=false;list()}
function next(c){send(c,c.m[c.at%c.m.length]);c.at++}
function read(c){cur=c;var h=c.q.shift();show('inc');$('iF').value=name(c);$('iU').value=c.u;$('iT').textContent=now();$('iM').innerHTML=h;$('iM').scrollTop=0;$('iN').disabled=!C.some(function(x){return x.q.length});list()}
function write(c){cur=c;show('snd');$('sT').value=name(c);$('sU').value=c.u;$('sM').value='';cnt();$('sM').focus()}
function menu(c,b){uh=c;var r=b.getBoundingClientRect(),m=$('pU');$('pN').textContent=name(c)+' ('+c.u+')';pops();m.hidden=false;m.style.left=Math.max(4,Math.min(r.left-120,VW()-196))+'px';m.style.top=Math.min(r.bottom,innerHeight-m.offsetHeight-34)+'px'}
function pops(){D.querySelectorAll('.pop').forEach(function(x){x.hidden=true})}D.addEventListener('click',pops);
function pop(m,b){return function(e){e.stopPropagation();var h=$(m).hidden;pops();$(m).hidden=!h;var r=$(b).getBoundingClientRect();$(m).style.left=Math.max(4,r.right-$(m).offsetWidth)+'px';$(m).style.top=r.top-$(m).offsetHeight+'px'}}
on('stb',pop('pS','stb'));on('mn',pop('pM','mn'));
function hist(c){cur=c;show('his');$('his-t').textContent='Historial: '+name(c);$('hQ').value='';hp()}
function hp(){var q=$('hQ').value.toLowerCase(),m=$('hM');m.textContent='';(H[cur.id]||[]).forEach(function(x){var a=D.createElement('article'),h=D.createElement('p');h.className=x[0];h.textContent=(x[0]==='me'?'Yo':name(cur))+' '+x[1];if(x[0]==='me'){var b=D.createElement('p');b.textContent=x[2];a.append(h,b)}else{a.innerHTML=x[2];a.prepend(h)}if(!q||a.textContent.toLowerCase().indexOf(q)>=0)m.appendChild(a)});if(!m.children.length)m.textContent=q?'Nada con «'+q+'».':'Todavía no se han escrito.'}
function info(c){cur=c;show('inf');var d=$('iD');d.textContent='';[['Número',c.u],['Apodo',name(c)],['Estado',ST[c.s]]].concat(c.i).forEach(function(x){var t=D.createElement('dt'),v=D.createElement('dd');t.textContent=x[0];v.textContent=x[1];d.append(t,v)})}
D.querySelectorAll('[data-u]').forEach(function(b){b.addEventListener('click',function(){var c=uh||by.ivan,k=b.dataset.u;if(k==='msg')write(c);if(k==='his')hist(c);if(k==='inf')info(c);if(k==='away')send(c,'<p>'+({on:'Estoy aquí mismo. Escríbeme.',ffc:'Con ganas de charlar. Pregunta lo que sea.',away:'Salí un momento, pero dejé la descripción pegada en la puerta: Info.',na:'Llevo rato lejos del teclado. El mensaje igual me llega.',occ:'En una reunión que pudo ser un mensaje.',dnd:'No molestar: estoy compilando.',off:'Esto es de otra época. Aun así, los mensajes viejos se conservan.'})[c.s]+'</p>');if(k==='del'){if(c.id==='ivan'){send(c,'<p>¿Borrarme a mí? Si el número lo sacamos juntos.</p>');return}mine=mine.filter(function(i){return i!==c.id});put('list',mine);list()}
if(k==='ren'){var i=D.createElement('input');i.type='text';i.value=name(c);i.maxLength=24;i.setAttribute('aria-label','New nickname');var r=[].slice.call($('list').querySelectorAll('li')).filter(function(l){return l.textContent===name(c)})[0];if(!r)return;r.textContent='';r.appendChild(i);i.focus();i.select();i.addEventListener('keydown',function(e){if(e.key==='Enter')i.blur()});i.addEventListener('blur',function(){nick[c.id]=i.value.trim()||c.n;put('nick',nick);list()})}})});
D.querySelectorAll('[data-st]').forEach(function(b){b.addEventListener('click',function(){var o=st;st=b.dataset.st;if(o==='off'&&st!=='off'){$('stb').innerHTML=flo('on','gira')+'Conectando...';$('tr').innerHTML=flo('on','gira');tick();setTimeout(list,1300)}else list();if(/away|na|occ|dnd/.test(st)){show('awy');$('awy-t').textContent='Mensaje para «'+ST[st]+'»';$('aM').value=st==='dnd'?'No molestar: estoy en producción.':away}if(st==='ffc')setTimeout(function(){next(by.ivan)},900)})});
on('aO',function(){away=$('aM').value;hide('awy');var m=away;setTimeout(function(){var c=by.ivan;var q=D.createElement('blockquote');q.textContent=m;send(c,'<p>Leí tu mensaje de ausencia:</p>'+q.outerHTML+'<p>Entendido, aquí te espero.</p>')},700)});
on('iC',function(){hide('inc')});on('iH',function(){hist(cur||by.ivan)});on('iR',function(){write(cur||by.ivan)});on('iN',function(){var c=(cur&&cur.q.length)?cur:C.filter(function(x){return x.q.length})[0];if(c)read(c)});
on('sX',function(){hide('snd')});function cnt(){$('sC').textContent='Letras: '+$('sM').value.length}$('sM').addEventListener('input',cnt);
$('sG').addEventListener('change',function(){$('snd-t').textContent=this.checked?'Enviar mensaje URGENTE':'Enviar mensaje'});
on('sS',function(){var v=$('sM').value.trim(),c=cur||by.ivan;if(!v){$('sC').textContent='Escribe algo primero';$('sM').focus();return}log(c,'me',v);tick();hide('snd');if(st==='off'){st='on';list()}setTimeout(function(){next(c)},$('sG').checked?500:1500)});
$('sM').addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))$('sS').click()});
function find(){show('srch');$('q').focus()}on('add',find);on('mF',find);
function res(a){var b=D.querySelector('#res tbody');b.textContent='';sel=null;a.forEach(function(c,i){var r=D.createElement('tr');[c.u,c.n,c.i[1][1]].forEach(function(x){var t=D.createElement('td');t.textContent=x;r.appendChild(t)});r.addEventListener('click',function(){b.querySelectorAll('tr').forEach(function(x){x.className=''});r.className='s';sel=c;$('rs').textContent=c.n+(mine.indexOf(c.id)>=0?' ya está en tu lista.':' todavía no está en tu lista.')});b.appendChild(r);if(!i)r.click()});if(!a.length)$('rs').textContent='No aparece nadie. Prueba con Alguien al azar: siempre hay alguien.'}
function nd(s){return String(s).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}
$('sf').addEventListener('submit',function(e){e.preventDefault();var q=nd($('q').value.trim()),k=D.querySelector('[name=by]:checked').value;tick();res(q?C.filter(function(c){return k==='u'?String(c.u).indexOf(q.replace(/\\D/g,'')||'x')===0:k==='n'?nd(c.n).indexOf(q)>=0:nd(c.k).indexOf(q)>=0}):[])});
D.querySelectorAll('[name=by]').forEach(function(r){r.addEventListener('change',function(){$('q').value='';$('rs').textContent={u:'Escribe el número o su comienzo.',n:'Escribe el nombre o una parte.',k:'Escribe un tema: videos, juegos, pagos, Angular...'}[r.value];$('q').focus()})});
on('rnd',function(){var n=C.filter(function(c){return mine.indexOf(c.id)<0});n=n.length?n:C;res([n[Math.floor(Math.random()*n.length)]]);tick()});
on('rI',function(){if(sel)info(sel);else $('rs').textContent='Primero busca y elige a alguien.'});
on('rA',function(){if(!sel){$('rs').textContent='Primero busca y elige a alguien.';return}if(mine.indexOf(sel.id)>=0){$('rs').textContent=sel.n+' ya estaba. Le mandé un saludo.'}else{mine.push(sel.id);put('list',mine);$('rs').textContent=sel.n+' aceptó tu solicitud.'}var c=sel;list();setTimeout(function(){next(c)},900)});
$('hQ').addEventListener('input',hp);on('hD',function(){delete H[(cur||by.ivan).id];put('hist',H);cur=cur||by.ivan;hp()});on('iS',function(){write(cur||by.ivan)});
on('mS',function(){snd=!snd;this.textContent='Sonidos: '+(snd?'sí':'no');uhoh()});on('mG',function(){offs=!offs;this.textContent='Ver desconectados: '+(offs?'sí':'no');list()});on('mA',function(){show('abo')});
on('tr',function(){var c=C.filter(function(x){return x.q.length})[0];if(c)read(c);else if($('cl').hidden)show('cl');else hide('cl')});
$('cl').querySelector('[data-x]').setAttribute('aria-label','Esconder la lista en la bandeja');
function ck(){if($('ck').textContent!==now())$('ck').textContent=now()}ck();setInterval(ck,5000);
/* Al entrar hay un mensaje esperando; los demás van llegando si la lista está quieta. */
by.ivan.q.push(by.ivan.m[0]);by.ivan.at=1;list();var auto=0,ord=C.filter(function(c){return c.g==='on'&&c.id!=='ivan'});
setInterval(function(){if(auto<ord.length&&st!=='off'&&st!=='dnd'&&!D.hidden&&!C.some(function(c){return c.q.length})){next(ord[auto]);auto++}},16000);
})();</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'icq-1998', title: 'ICQ (1998) — Iván Santander', render };
