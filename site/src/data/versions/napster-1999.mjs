// @ts-check
/**
 * Napster v2.0 beta (1999): chat, biblioteca,
 * búsqueda por artista y título, y una tabla donde se elige A QUIÉN bajarle el
 * archivo mirando bitrate, línea y ping. Los «mp3» son los casos, proyectos y etapas del portafolio;
 * hasta que no bajas uno no lo puedes leer. El reloj de las descargas va 120 veces más rápido.
 * Fuentes: en.wikipedia.org/wiki/Napster (junio de 1999) y reseñas de la época en evolt.org.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
const ul = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('')}</ul>`;

/** Cada archivo: artista, título, palabras para buscarlo y el contenido que trae dentro. */
function songs(/** @type {Portfolio} */ p) {
  const me = p.profile.name;
  /** @type {[string,string,string,string][]} */
  const s = [];
  for (const c of p.cases) s.push([me, c.name, `${c.meta} ${c.stack.join(' ')} casos trabajo`, `<h3>${esc(c.name)}</h3><p><b>${esc(c.meta)}</b></p>${shotImg(c.media)}<p>${esc(c.description)}</p><p>${esc(c.stack.join(', '))}</p>${c.link ? `<p>${ext(c.link.href, c.link.label)}</p>` : ''}`]);
  for (const r of p.projects) s.push([me, r.short, `${r.title} ${r.note} proyectos`, `<h3>${esc(r.short)}</h3><p><b>${esc(r.title)}</b></p><p>${esc(r.note)}</p><p><a href="${projectUrl(r)}">Leer el caso completo</a></p>`]);
  for (const j of p.experience) s.push([me, `En vivo en ${j.org} (${j.period})`, 'trayectoria empresa concierto', `<h3>${esc(j.org)} <small>${esc(j.period)}</small></h3>${ul(j.roles)}`]);
  s.push([me, p.copy.waysTitle, 'metodo forma de trabajar', `<h3>${esc(p.copy.waysTitle)}</h3>${ul(p.waysOfWorking)}`]);
  s.push([me, p.copy.leadershipTitle, 'liderazgo equipo', `<h3>${esc(p.copy.leadershipTitle)}</h3>${ul(p.leadership)}`]);
  s.push([me, `${p.copy.hobbiesTitle} (acoustic)`, 'aficiones hobbies blender 3d', `<h3>${esc(p.copy.hobbiesTitle)}</h3>${ul(p.hobbies)}`]);
  s.push([me, 'EXITAZO 2000 (remix) FINAL_v2', 'stack herramientas remix', `<p>El archivo venía mal nombrado, como casi todos. No era un remix: era el stack.</p><h3>${esc(p.copy.stackTitle)}</h3>${p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('')}`]);
  const own = [
    [me, 'Quién soy (intro)', '', `<h3>${esc(me)}</h3><p><b>${esc(p.profile.roleFull)}</b></p><p>${esc(p.profile.lead)}</p><ul>${p.facts.map(f => `<li><b>${esc(f.k)}:</b> ${esc(f.v)}</li>`).join('')}</ul>`],
    [me, `${p.copy.contactHeading} (bonus track)`, '', `<h3>${esc(p.copy.contactHeading)}</h3><p>${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')}<br>${ext(p.links.github, 'GitHub')}</p><p>${esc(p.profile.location)}</p>`]];
  const o = (/** @type {string[]} */ [a, t, k, h]) => ({ a, t, k, h });
  return { net: s.map(x => o(x)), own: own.map(x => o(x)) };
}

/** Iconos de la barra: 32×32, trazo negro, como los de un programa hecho por una sola persona. */
const I = {
  chat: '<path d="M3 6h17v11h-9l-5 5v-5H3z" fill="#fff"/><path d="M14 13h15v10h-2v5l-5-5h-8z" fill="#9fd0ff"/>',
  library: '<path d="M4 5h6v22H4zM11 5h5v22h-5z" fill="#e8c04a"/><path d="M18 7l5-2 6 21-5 2z" fill="#6fa8dc"/>',
  search: '<circle cx="13" cy="13" r="8.500" fill="#dff1ff"/><path d="M19 19l9 9" stroke-width="4"/>',
  hot: '<path d="M16 3c2 6 9 8 9 17a9 9 0 0 1-18 0c0-5 4-6 4-11 3 1 4 3 5 5 1-3 1-7 0-11z" fill="#ff8a2a"/><path d="M16 17c1 3 4 4 4 7a4 4 0 0 1-8 0c0-2 2-3 4-7z" fill="#ffe14d"/>',
  transfer: '<path d="M10 4v14H4l9 10 9-10h-6V4z" fill="#7ad06d" transform="translate(-2)"/><path d="M21 28V14h-5l8-10 8 10h-5v14z" fill="#ff8f7a" transform="translate(-2)"/>',
  discover: '<circle cx="16" cy="16" r="12" fill="#fff"/><circle cx="16" cy="16" r="4" fill="#c0c0c0"/><path d="M16 4a12 12 0 0 1 12 12h-8a4 4 0 0 0-4-4z" fill="#ffd76b"/>',
  help: '<circle cx="16" cy="16" r="12" fill="#9fd0ff"/><path d="M12 13c0-6 9-5 8 0-.500 2.500-4 3-4 6M16 22v3" fill="none" stroke-width="3"/>',
};
const ic = (/** @type {string} */ k) => `<svg viewBox="0 0 32 32" aria-hidden="true" stroke="#000" stroke-width="1.300">${/** @type {any} */ (I)[k]}</svg>`;
/** El gato con audífonos, redibujado. */
const pet = '<svg class="pet" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 27L8 8l10 7h12l10-7-1 19c0 10-7 15-15 15S9 37 9 27z" fill="#1c1c1c" stroke="#fff" stroke-width="1.500"/><path d="M12 13l5 5M36 13l-5 5" stroke="#777" stroke-width="2"/><path d="M14 24l8 4c-1 4-8 4-8-4zM34 24l-8 4c1 4 8 4 8-4z" fill="#59d23a"/><path d="M18.500 25.500v4M29.500 25.500v4" stroke="#000" stroke-width="1.800"/><path d="M22 32h4l-2 2.500z" fill="#ddd"/><path d="M18 36c4 3 8 3 12 0" stroke="#ddd" fill="none" stroke-width="1.500"/><path d="M6 26C5 2 43 2 42 26" fill="none" stroke="#9aa4b4" stroke-width="3.500"/><path d="M2 22h8v13H5c-2 0-3-2-3-5zM46 22h-8v13h5c2 0 3-2 3-5z" fill="#4a7fd8" stroke="#14305e" stroke-width="1.500"/></svg>';

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
:root{--fsb:34px;--fsr:20px}*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:#008080;font:11px "MS Sans Serif",Tahoma,Arial,sans-serif;color:#000;height:100vh;overflow:hidden}
button,input,select{font:inherit;color:#000}
.app{position:absolute;inset:14px;background:#c0c0c0;border:2px solid;border-color:#dfdfdf #000 #000 #dfdfdf;display:flex;flex-direction:column;padding:2px}
.tt{background:linear-gradient(90deg,#000080,#1084d0);color:#fff;height:20px;display:flex;align-items:center;gap:6px;padding:0 5px;font-weight:700;flex:none}.tt h1{font:inherit;margin:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tt .pet{width:16px;height:16px}
.tt a{color:#fff;font-weight:400}
.tb{display:flex;gap:2px;padding:4px;border-bottom:1px solid #808080;box-shadow:0 1px #fff;flex:none;overflow-x:auto;align-items:center}
.tb button{border:1px solid transparent;background:none;width:66px;padding:4px 2px;cursor:pointer;flex:none}.tb svg{width:30px;height:30px;display:block;margin:0 auto 2px}.tb button:hover{border-color:#fff #808080 #808080 #fff}.tb button.on{border-color:#808080 #fff #fff #808080;background:#dcdcdc}
.tb .lg{margin-left:auto;display:flex;align-items:center;gap:7px;font:italic 900 21px Arial,sans-serif;padding:0 8px}.lg .pet{width:42px;height:42px;margin:0}
.v{flex:1;min-height:0;padding:8px;display:flex;flex-direction:column;gap:7px;overflow:auto}.v[hidden]{display:none}
.b{border:2px solid;border-color:#fff #404040 #404040 #fff;background:#c0c0c0;padding:4px 11px;min-height:25px;cursor:pointer}.b:active{border-color:#404040 #fff #fff #404040}.b:focus-visible,.tb button:focus-visible{outline:1px dotted #000;outline-offset:-4px}
input[type=text],select{border:2px solid;border-color:#808080 #fff #fff #808080;background:#fff;padding:3px 4px;min-height:24px;max-width:100%}
fieldset{border:1px solid #808080;box-shadow:1px 1px #fff,inset 1px 1px #fff;margin:0;padding:6px 10px 9px}form .r,.r{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.r label{display:flex;align-items:center;gap:5px}
.f{display:grid;grid-template-columns:minmax(260px,430px) auto;gap:6px 22px;align-items:center;justify-content:start}.f>label{display:grid;grid-template-columns:70px 1fr;align-items:center}
.tw{flex:1;min-height:150px;overflow:auto;background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080}
table{border-collapse:collapse;width:100%;white-space:nowrap}th{position:sticky;top:0;background:#c0c0c0;padding:0;text-align:left;font-weight:400;z-index:1}th button{width:100%;text-align:left;border:1px solid;border-color:#fff #808080 #808080 #fff;background:#c0c0c0;padding:3px 6px;cursor:pointer}td{padding:2px 7px;height:19px}tbody tr{cursor:default}tbody tr.s td{background:#000080!important;color:#fff!important}
td.g{color:#007a00}td.y{color:#8a6d00}td.d{color:#c00000}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;border:1px solid #0006}.dot.g{background:#22c322}.dot.y{background:#f2d21b}.dot.d{background:#e03020}
.pg{width:170px;height:14px;border:1px solid #808080;background:#fff;position:relative}.pg i{position:absolute;inset:1px auto 1px 1px;background:repeating-linear-gradient(90deg,#000080 0 7px,#fff 7px 9px)}
.st{flex:none;border-top:1px solid #808080;box-shadow:inset 0 1px #fff;padding:4px 7px;display:flex;gap:8px}.st span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,42%);gap:8px;flex:1;min-height:0}.co{display:flex;flex-direction:column;gap:7px;min-height:0}
.bk{flex:1;overflow:auto;background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080;padding:9px 13px;font:13px/1.5 Arial,sans-serif;min-height:120px}.bk h3{margin:3px 0 6px}.bk h3 small{font-weight:400}.bk img{max-width:100%;height:auto}.bk .phones{display:flex;gap:6px}.bk .phones img{width:30%}.bk ul{padding-left:20px}
.ch{display:grid;grid-template-columns:150px 1fr 150px;gap:8px;flex:1;min-height:0}.ls{list-style:none;margin:0;padding:3px;background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080;overflow:auto}.ls button{border:0;background:none;width:100%;text-align:left;padding:4px 5px;cursor:pointer}.ls button.on,.ls button:hover{background:#000080;color:#fff}
#cl{white-space:normal}#cl p{margin:0 0 5px}#cl b{color:#000080}#cl .me b{color:#b00000}#cl .sy{color:#007a00}
.dis{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}.dis button{background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080;padding:9px;text-align:left;cursor:pointer;font:12px/1.4 Arial}.dis svg{width:100%;height:84px;display:block;margin-bottom:6px}.dis b{display:block;font-size:14px}
#off{position:absolute;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:350px;max-width:92vw;background:#c0c0c0;border:2px solid;border-color:#fff #000 #000 #fff;padding:2px;box-shadow:3px 3px 0 #0006}#off[hidden]{display:none}#off p{margin:12px;line-height:1.5}#off .r{justify-content:center;padding-bottom:12px}
@media (max-width:760px){.app{inset:0}.tb .lg{display:none}.tb button{width:58px}.f{grid-template-columns:1fr}.two{grid-template-columns:1fr;grid-template-rows:minmax(140px,1fr) minmax(150px,1fr)}.ch{grid-template-columns:1fr;grid-template-rows:auto minmax(170px,1fr)}.ch>.ls{display:flex;white-space:nowrap}#who{display:none}.b,input[type=text],select{min-height:32px;font-size:13px}td{height:30px}.tt a.o{display:none}:root{--fsb:70px}}
</style>`;

const TABS = [['chat', 'Chat'], ['library', 'Library'], ['search', 'Search'], ['hot', 'Hot List'], ['transfer', 'Transfer'], ['discover', 'Discover'], ['help', 'Help']];
const cover = (/** @type {number} */ i) => `<svg viewBox="0 0 200 84" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h200v84H0z" fill="hsl(${i * 67 + 200},55%,28%)"/>${Array.from({ length: 24 }, (_, k) => { const h = 12 + ((k * 37 + i * 53) % 60); return `<path d="M${k * 8 + 5} ${42 - h / 2}h5v${h}h-5z" fill="hsl(${i * 67 + 20},90%,${55 + (k % 4) * 6}%)"/>`; }).join('')}</svg>`;

function render(/** @type {Portfolio} */ p) {
  const S = songs(p);
  const th = (/** @type {string[]} */ xs, id = '') => `<thead><tr>${xs.map((x, i) => `<th>${id ? `<button type="button" data-sort="${i}">${x}</button>` : `<div style="padding:3px 6px;border:1px solid;border-color:#fff #808080 #808080 #fff">${x}</div>`}</th>`).join('')}</tr></thead>`;
  return `${STYLE}
<main class="app">
<div class="tt">${pet}<h1>Napster v2.0 BETA 7 - [${esc(p.profile.name)}]</h1><a href="/versions/">Versiones</a><a class="o" href="/">Inicio</a></div>
<nav class="tb" aria-label="Secciones">${TABS.map(([k, l]) => `<button type="button" data-t="${k}"${k === 'search' ? ' class="on"' : ''}>${ic(k)}${l}</button>`).join('')}<span class="lg" aria-hidden="true">${pet}napster</span></nav>
<section class="v" id="v-search" aria-label="Search">
<form id="sf"><fieldset><legend>Buscar archivos</legend><div class="f"><label>Artista: <input type="text" id="qa" value="${esc(p.profile.nameNoAccent)}" autocomplete="off"></label><span class="r"><button class="b"><b>Buscar</b></button><button type="button" class="b" id="clr">Limpiar</button><button type="button" class="b" id="adv" aria-expanded="false">Más filtros &gt;&gt;</button></span><label>Título: <input type="text" id="qt" autocomplete="off" placeholder="LearUp, videos, Angular..."></label></div>
<div class="r" id="ad" hidden style="margin-top:8px"><label>Bitrate mínimo <select id="fb"><option value="0">todos</option><option>96</option><option>128</option><option>160</option><option>192</option></select></label><label>Línea mínima <select id="fc"><option value="0">todos</option><option value="3">56K</option><option value="5">Cable</option><option value="7">T1</option></select></label><label>Ping máximo <select id="fp"><option value="9999">todos</option><option>800</option><option>300</option><option>100</option></select></label></div></fieldset></form>
<div class="tw"><table id="rt">${th(['Archivo', 'Tamaño', 'Bitrate', 'Frec.', 'Dura', 'Usuario', 'Línea', 'Ping'], 'r')}<tbody></tbody></table></div>
<div class="r"><button type="button" class="b" id="get"><b>Bajar el elegido</b></button><button type="button" class="b" id="hot">Usuario a Favoritos</button><span id="rn" aria-live="polite"></span></div></section>
<section class="v" id="v-transfer" aria-label="Transfer" hidden><div class="r"><label>Tu línea: <select id="ln"><option value="1">28.8K</option><option value="3" selected>56K</option><option value="5">Cable</option><option value="7">T1 (la de la universidad)</option></select></label><span>El tiempo va 120 veces más rápido. En 1999 no había ese botón.</span></div>
<div class="tw"><table id="tt">${th(['Archivo', 'Usuario', 'Línea', 'Estado', 'Progreso', 'Velocidad', 'Falta'])}<tbody></tbody></table></div><div class="r"><button type="button" class="b" id="can">Cancelar</button><button type="button" class="b" id="cln">Limpiar terminadas</button><span id="tn" aria-live="polite">Doble clic en un resultado para empezar.</span></div></section>
<section class="v" id="v-library" aria-label="Library" hidden><div class="two"><div class="co"><div class="tw"><table id="lt">${th(['Archivo', 'Tamaño', 'Bitrate', 'Dura'])}<tbody></tbody></table></div><div class="r"><button type="button" class="b" id="ply"><b>Tocar</b></button><button type="button" class="b" id="stp">Parar</button><button type="button" class="b" id="del">Borrar</button><div class="pg" style="flex:1;min-width:80px"><i id="pp" style="width:0"></i></div></div></div><div class="bk" id="bk" tabindex="0" aria-live="polite"></div></div></section>
<section class="v" id="v-chat" aria-label="Chat" hidden><div class="ch"><ul class="ls" id="rm" aria-label="Channels"></ul><div class="co"><div class="bk" id="cl" aria-live="polite"></div><form class="r" id="cf"><input type="text" id="ct" aria-label="Mensaje" maxlength="160" autocomplete="off" style="flex:1"><button class="b">Enviar</button></form></div><ul class="ls" id="who" aria-label="Users"></ul></div></section>
<section class="v" id="v-hot" aria-label="Favoritos" hidden><div class="two"><div class="co"><ul class="ls" id="hu" style="flex:1" aria-label="Favoritos"></ul><div class="r"><button type="button" class="b" id="hr">Quitar</button><button type="button" class="b" id="hb">Ver sus archivos</button></div></div><div class="co"><div class="tw"><table id="ht">${th(['Archivo', 'Bitrate', 'Dura'])}<tbody></tbody></table></div><button type="button" class="b" id="hg"><b>Bajar el elegido</b></button></div></div></section>
<section class="v" id="v-discover" aria-label="Discover" hidden><p style="margin:0">${esc(p.copy.projectsHeading)}. ${esc(p.copy.projectsIntro)} Elige una carátula y busca quién la comparte.</p><div class="dis">${[...p.cases.map(c => [c.name, c.meta]), ...p.projects.map(r => [r.short, r.title])].map(([n, t], i) => `<button type="button" data-find="${esc(n)}">${cover(i)}<b>${esc(n)}</b>${esc(t)}</button>`).join('')}</div></section>
<section class="v" id="v-help" aria-label="Help" hidden><div class="bk"><h3>Ayuda</h3><p><b>Verde, amarillo o rojo.</b> El punto dice qué tan buena es la línea de la otra persona. Un T1 en verde baja en un suspiro; un 28.8 en rojo te deja pensando.</p><p><b>Si alguien levanta el teléfono, se cae todo.</b> No es un error de esta página.</p><p><b>Si un archivo no llega,</b> búscalo donde otra persona. Esa era la gracia.</p><h3>Sobre esta versión</h3><p>En junio de 1999 apareció <a href="https://en.wikipedia.org/wiki/Napster" target="_blank" rel="noopener noreferrer">Napster</a> y bajar música se volvió costumbre; su red se apagó en julio de 2001 por orden judicial. Los usuarios, los pings y los archivos son inventados; lo que traen adentro sobre ${esc(p.profile.name)} es real. No se descarga nada a tu equipo.</p><p>Recreación de época, sin relación con la marca.</p><p>${ext(p.links.linkedin, 'LinkedIn')} | ${ext(p.links.github, 'GitHub')} | <a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></p></div></section>
<div class="st"><span id="ss" aria-live="polite"></span><span id="su" style="text-align:right;flex:none"></span></div>
<div id="off" role="alertdialog" aria-labelledby="ot" hidden><div class="tt" id="ot">Sin conexión</div><p>Alguien en la casa levantó el teléfono y se cayó la conexión. Tu descarga quedó donde iba.</p><div class="r"><button type="button" class="b" id="rec"><b>Reconectar</b></button><button type="button" class="b" id="gri">Gritar «¡estoy en internet!»</button></div></div>
</main>
<script>(function(){
var DB=${JSON.stringify(S).replace(/</g, '\\u003c')},D=document,$=function(i){return D.getElementById(i)},AC;
var CN=['14.4','28.8','33.6','56K','ISDN','Cable','DSL','T1','T3'],KB=[1.5,3,3.6,5.2,7.5,38,44,130,320];
var US=['tinto_frio','elprimo_T1','metro_linea_A','gato_99','sala_de_sistemas','walkman_roto','arepa_con_queso','dj_modem','la_vecina_56k','nocturno_','CDquemado','bajoelpuente'];
function on(i,f){$(i).addEventListener('click',f)}
function rnd(s){var h=2166136261;for(var i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return function(){h=Math.imul(h^(h>>>15),2246822519);h^=h>>>13;return((h>>>0)%10007)/10007}}
function nd(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}
function mm(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function mk(s,i,u,r){var len=120+Math.floor(r()*170),br=[96,128,128,128,160,192][Math.floor(r()*6)],c=[3,7,5,1,8,0,4,2,3,6,3,5][u],st=Math.floor(r()*4),n=[s.a+' - '+s.t,s.a.replace(/ /g,'_')+'_-_'+s.t.replace(/ /g,'_'),(i+1<10?'0':'')+(i+1)+' '+s.a+' - '+s.t,s.t.toLowerCase()+' ('+s.a.toLowerCase()+')'][st]+'.mp3';return{s:s,i:i,f:n,len:len,br:br,kb:Math.round(len*br/8),c:c,u:US[u],p:Math.round((c>4?25:140)+r()*(c>4?240:1300))}}
/* Cada archivo lo comparten entre dos y cuatro personas, cada una con su línea. */
var NET=[];DB.net.forEach(function(s,i){var r=rnd(s.t),n=2+Math.floor(r()*3),us=[];while(us.length<n){var u=Math.floor(r()*US.length);if(us.indexOf(u)<0){us.push(u);NET.push(mk(s,i,u,r))}}});
var LIB=DB.own.map(function(s,i){var r=rnd(s.t),x=mk(s,i,0,r);x.f=s.a+' - '+s.t+'.mp3';x.own=1;return x}),HOT=['elprimo_T1','sala_de_sistemas'],TR=[],sel=null,tsel=null,lsel=LIB[0],hsel=HOT[0],hf=null,off=false,fell=false;
try{(JSON.parse(localStorage.getItem('napster-1999-lib'))||[]).forEach(function(k){var x=NET.filter(function(n){return n.f+n.u===k})[0];if(x)LIB.push(x)});HOT=JSON.parse(localStorage.getItem('napster-1999-hot'))||HOT}catch(e){}
function save(){try{localStorage.setItem('napster-1999-lib',JSON.stringify(LIB.filter(function(x){return!x.own}).map(function(x){return x.f+x.u})));localStorage.setItem('napster-1999-hot',JSON.stringify(HOT))}catch(e){}}
function q(c){return c>=5?'g':c>=3?'y':'d'}
function row(tb,cells,pick,go){var r=D.createElement('tr');cells.forEach(function(c){var t=D.createElement('td');if(c&&c.nodeType)t.appendChild(c);else if(Array.isArray(c)){t.className=c[1];t.textContent=c[0]}else t.textContent=c;r.appendChild(t)});r.addEventListener('click',function(){[].forEach.call(tb.children,function(x){x.classList.remove('s')});r.classList.add('s');pick()});if(go)r.addEventListener('dblclick',go);tb.appendChild(r);return r}
function name(x){var s=D.createElement('span'),d=D.createElement('i');d.className='dot '+q(x.c);s.append(d,x.f);return s}
function status(){$('ss').textContent=off?'Sin conexión':'En línea (visitante). Compartes '+LIB.length+' archivos. Hay '+NET.length+' en '+US.length+' bibliotecas.';var a=TR.filter(function(t){return t.s==='down'}).length;$('su').textContent=a?a+' bajando':'En calma'}
/* --- Búsqueda --- */
var last=[],so=[-1,1];
function paint(){var b=$('rt').tBodies[0];b.textContent='';sel=null;last.forEach(function(x){row(b,[name(x),(x.kb/1024).toFixed(2)+' MB',x.br,'44100',mm(x.len),x.u,[CN[x.c],q(x.c)],x.p],function(){sel=x;$('rn').textContent=x.u+' tiene un '+CN[x.c]+': unos '+mm(x.kb/Math.min(KB[x.c],KB[$('ln').value]))+' de los de 1999.'},function(){get(x)})});}
function find(){var a=nd($('qa').value).split(/\\s+/),t=nd($('qt').value).split(/\\s+/),B=+$('fb').value,C=+$('fc').value,P=+$('fp').value;last=NET.filter(function(x){var h=nd(x.f.replace(/_/g,' ')+' '+x.s.a),k=h+' '+nd(x.s.t+' '+x.s.k)+' '+nd(x.u);return a.every(function(w){return h.indexOf(w)>=0||nd(x.u).indexOf(w)>=0})&&t.every(function(w){return k.indexOf(w)>=0})&&x.br>=B&&x.c>=C&&x.p<=P});so=[-1,1];last.sort(function(a,b){return b.c-a.c||a.p-b.p});paint();$('rn').textContent=last.length?last.length+' resultados.':'Nada por aquí. Aquí solo se comparte un artista.'}
$('sf').addEventListener('submit',function(e){e.preventDefault();$('rn').textContent='Buscando...';$('rt').tBodies[0].textContent='';setTimeout(find,450)});
on('clr',function(){$('qa').value='';$('qt').value='';$('qt').focus();last=[];paint();$('rn').textContent='Campos vacíos. Buscar sin filtros trae todo.'});
on('adv',function(){var h=$('ad').hidden=!$('ad').hidden;this.setAttribute('aria-expanded',!h);this.textContent=h?'Más filtros >>':'<< Menos'});['fb','fc','fp'].forEach(function(i){$(i).addEventListener('change',find)});
D.querySelectorAll('[data-sort]').forEach(function(b){b.addEventListener('click',function(){var k=+b.dataset.sort,K=['f','kb','br','','len','u','c','p'][k];so=[k,so[0]===k?-so[1]:1];if(K)last.sort(function(a,c){return(a[K]>c[K]?1:a[K]<c[K]?-1:0)*so[1]});paint();$('rn').textContent=K?'Ordenado por '+b.textContent+'.':'Todo está a 44100 Hz, como un CD. No hay mucho que ordenar.'})});
on('get',function(){sel?get(sel):$('rn').textContent='Primero elige un archivo de la lista.'});
on('hot',function(){if(!sel){$('rn').textContent='Primero elige un archivo: el usuario viene con él.';return}addHot(sel.u);$('rn').textContent=sel.u+' está en tus Favoritos.'});
function addHot(u){if(HOT.indexOf(u)<0)HOT.push(u);hsel=u;save();hot()}
/* --- Descargas --- */
function get(x){var t=TR.filter(function(t){return t.x===x&&t.s!=='bad'})[0];if(!t){t={x:x,k:0,s:'down',w:Date.now()+500,bad:x.c<2&&rnd(x.f+x.u)()<.5};TR.unshift(t)}tsel=t;tab('transfer');draw();run()}
var tm;function run(){if(!tm)tm=setInterval(step,200)}
function step(){if(off)return;var act=TR.filter(function(t){return t.s==='down'});if(!act.length){clearInterval(tm);tm=0;status();return}
act.forEach(function(t){if(Date.now()<t.w)return;t.r=Math.min(KB[t.x.c],KB[$('ln').value]/act.length)*(.75+Math.random()*.4);t.k=Math.min(t.x.kb,t.k+t.r*24);if(t.bad&&t.k>t.x.kb*.4){t.s='bad';beep(180,.3);return}
if(!fell&&$('ln').value<4&&t.k>t.x.kb*.55){fell=true;off=true;$('off').hidden=false;$('rec').focus();noise(.5);status();return}
if(t.k>=t.x.kb){t.s='ok';if(LIB.indexOf(t.x)<0)LIB.push(t.x);lsel=t.x;save();lib();beep(880,.12);$('tn').textContent='Listo: ya está en Biblioteca.'}});draw()}
var RW=new Map();function draw(){var b=$('tt').tBodies[0];if(b.children.length!==TR.length||TR.some(function(t){return!RW.has(t)})){b.textContent='';RW.clear();TR.forEach(function(t){var pg=D.createElement('div'),i=D.createElement('i');pg.className='pg';pg.appendChild(i);var r=row(b,[name(t.x),t.x.u,CN[t.x.c],'',pg,'',''],function(){tsel=t;$('tn').textContent=t.x.f},function(){if(t.s==='ok'){lsel=t.x;tab('library');play()}});if(t===tsel)r.className='s';RW.set(t,r)})}
TR.forEach(function(t){var r=RW.get(t).children;r[3].textContent={down:Date.now()<t.w?'Preguntando...':'Bajando',ok:'Completo',bad:'Falló',can:'Cancelado'}[t.s];r[4].firstChild.firstChild.style.width=(t.k/t.x.kb*98)+'%';r[5].textContent=t.s==='down'&&t.r?t.r.toFixed(2)+' k/s':'';r[6].textContent=t.s==='down'&&t.r?mm((t.x.kb-t.k)/t.r):t.s==='bad'?'Prueba con otra persona':''});status()}
on('can',function(){if(!tsel||tsel.s!=='down'){$('tn').textContent='No hay ninguna descarga en curso seleccionada.';return}tsel.s='can';draw()});on('cln',function(){TR=TR.filter(function(t){return t.s==='down'});tsel=TR[0];$('tn').textContent='Lista limpia.';draw()});
$('ln').addEventListener('change',function(){$('tn').textContent=['','Con 28.8 se bajaba una canción por noche.','','El 56K casi nunca llegaba a 56.','','Cable: el amigo al que todos visitaban.','','Un T1 en una residencia: el héroe del pasillo.'][this.value]});
on('rec',function(){$('off').hidden=true;$('ss').textContent='Marcando...';modem();setTimeout(function(){off=false;status();run()},2600)});on('gri',function(){this.textContent='...¿ya colgaste, mamá?';beep(520,.25)});
/* --- Biblioteca y reproductor --- */
function lib(){var b=$('lt').tBodies[0];b.textContent='';LIB.forEach(function(x){var r=row(b,[x.f,(x.kb/1024).toFixed(2)+' MB',x.br,mm(x.len)],function(){lsel=x;read()},function(){play()});if(x===lsel)r.className='s'});read();status()}
function read(){$('bk').innerHTML=lsel?lsel.s.h:'<p>No hay nada seleccionado.</p>';$('bk').scrollTop=0}
var osc=[],pt;function hush(){clearInterval(pt);osc.forEach(function(o){try{o.stop()}catch(e){}});osc=[];$('pp').style.width=0}
function ac(){if(!AC){var A=window.AudioContext||window.webkitAudioContext;AC=new A()}AC.resume();return AC}
function tone(f,t,d,g,w){var o=AC.createOscillator(),a=AC.createGain();o.type=w||'triangle';o.frequency.value=f;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(AC.destination);o.start(t);o.stop(t+d);osc.push(o)}
function beep(f,d){if(AC)tone(f,AC.currentTime,d,.08,'square')}
function noise(d){if(!AC)return;var b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),c=b.getChannelData(0);for(var i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*.12;var s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start()}
function modem(){ac();var t=AC.currentTime;[941,770,852,697,1209,770].forEach(function(f,i){tone(f,t+i*.11,.09,.05,'sine');tone(f*1.62,t+i*.11,.09,.04,'sine')});tone(2100,t+.9,.5,.04,'sine');tone(1200,t+1.4,.3,.04,'square');tone(2250,t+1.7,.4,.03,'sawtooth');setTimeout(function(){noise(.7)},2000)}
function play(){if(!lsel)return;ac();hush();read();var r=rnd(lsel.f),b=180+r()*90,sc=[1,1.125,1.25,1.5,1.667,2,2.25],t=AC.currentTime+.05,d=.14+r()*.08,s=Date.now(),L=d*48;for(var i=0;i<48;i++){if(r()<.8)tone(b*sc[Math.floor(r()*7)],t+i*d,d*1.6,.07);if(i%4===0)tone(b/2*[1,1.5,1.333,1.125][i/8%4|0],t+i*d,d*3.5,.1,'sine')}pt=setInterval(function(){var k=(Date.now()-s)/1000/L;$('pp').style.width=Math.min(98,k*98)+'%';if(k>=1)hush()},150)}
on('ply',play);on('stp',function(){hush();$('ss').textContent='En silencio.'});on('del',function(){if(!lsel)return;if(lsel.own){$('ss').textContent='Ese es de '+lsel.s.a+' y está en uso. Windows no deja borrarlo.';return}LIB=LIB.filter(function(x){return x!==lsel});TR=TR.filter(function(t){return t.x!==lsel});lsel=LIB[0];hush();save();lib();draw()});
/* --- Hot List --- */
function hot(){var u=$('hu');u.textContent='';HOT.forEach(function(n){var l=D.createElement('li'),b=D.createElement('button');b.type='button';b.textContent=n;b.className=n===hsel?'on':'';b.addEventListener('click',function(){hsel=n;hot()});l.appendChild(b);u.appendChild(l)});var b=$('ht').tBodies[0];b.textContent='';hf=null;NET.filter(function(x){return x.u===hsel}).forEach(function(x){row(b,[name(x),x.br,mm(x.len)],function(){hf=x},function(){get(x)})})}
on('hr',function(){HOT=HOT.filter(function(n){return n!==hsel});if(!HOT.length)HOT=[US[1]];hsel=HOT[0];save();hot()});on('hb',function(){tab('search');$('qa').value='';$('qt').value=hsel;find()});on('hg',function(){if(hf)get(hf);else{var f=$('ht').tBodies[0].firstChild;if(f)f.click();$('ss').textContent='Este fue el primero de la lista. Pulsa otra vez para bajarlo.'}});
/* --- Chat: gente inventada --- */
var RO={'#lobby':['alguien sabe por qué el archivo se llama FINAL_v2 si no es el final','hola a todos, alguien con T1?','no cierren el programa que voy en 93%'],'#trabajo':['busquen LearUp, son ensayos clínicos','el de BE4CARE trae tres pantallas','QR Access: la fila se acabó, ahora es un código'],'#proyectos':['bajen Modo 7, trae juegos en el navegador','el de Mark-1 se puede fabricar, no solo oír','eco-loop son dos IAs hablando. yo las entendí'],'#ayuda':['si falla la descarga, pídelo a otro','el punto verde es buena línea','no levanten el teléfono']},ro='#lobby',LG={};
function line(r,u,t,c){(LG[r]=LG[r]||[]).push([u,t,c||'']);if(r===ro)chat()}
function chat(){var r=$('rm'),l=$('cl'),w=$('who');r.textContent=l.textContent=w.textContent='';Object.keys(RO).forEach(function(k){var i=D.createElement('li'),b=D.createElement('button');b.type='button';b.textContent=k;b.className=k===ro?'on':'';b.addEventListener('click',function(){ro=k;join();chat()});i.appendChild(b);r.appendChild(i)});(LG[ro]||[]).forEach(function(x){var p=D.createElement('p'),b=D.createElement('b');p.className=x[2];b.textContent=x[0]?x[0]+': ':'';p.append(b,x[1]);l.appendChild(p)});l.scrollTop=1e6;US.slice(0,8).forEach(function(u){var i=D.createElement('li'),b=D.createElement('button');b.type='button';b.textContent=u;b.title='Agregar a Favoritos';b.addEventListener('click',function(){addHot(u);line(ro,'',u+' quedó en tus Favoritos.','sy')});i.appendChild(b);w.appendChild(i)})}
function join(){if(LG[ro])return;line(ro,'','Entraste a '+ro+'.','sy');RO[ro].forEach(function(t,i){line(ro,US[(i*5+ro.length)%8],t)})}
$('cf').addEventListener('submit',function(e){e.preventDefault();var v=$('ct').value.trim();if(!v){$('ct').focus();$('ct').placeholder='Escribe algo primero';return}$('ct').value='';line(ro,'visitante',v,'me');var r=ro,m=NET.filter(function(x){return v.length>2&&nd(v).split(/\\s+/).some(function(w){return w.length>3&&nd(x.s.t+' '+x.s.k).indexOf(w)>=0})})[0];setTimeout(function(){line(r,m?m.u:US[Math.floor(Math.random()*8)],m?'yo tengo «'+m.s.t+'», búscalo':['jaja','uno sabe que es tarde cuando suena el módem','busca '+DB.net[Math.floor(Math.random()*DB.net.length)].t+', está bueno'][Math.floor(Math.random()*3)])},900)});
function tab(k){D.querySelectorAll('.v').forEach(function(v){v.hidden=v.id!=='v-'+k});D.querySelectorAll('[data-t]').forEach(function(b){b.classList.toggle('on',b.dataset.t===k)});if(k==='chat'){join();chat()}}
D.querySelectorAll('[data-t]').forEach(function(b){b.addEventListener('click',function(){tab(b.dataset.t)})});D.querySelectorAll('[data-find]').forEach(function(b){b.addEventListener('click',function(){tab('search');$('qa').value='';$('qt').value=b.dataset.find;find()})});
D.addEventListener('pointerdown',function(){try{ac()}catch(e){}},{once:true});
find();lib();hot();status();
})();</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'napster-1999', title: 'Napster (1999) — Iván Santander', render };
