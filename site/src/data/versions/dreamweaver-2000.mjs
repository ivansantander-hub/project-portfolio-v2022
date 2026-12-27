// @ts-check
/**
 * «Dreamweaver 4» — el editor de páginas de Macromedia que salió a finales de 2000 (anunciado en noviembre,
 * con envíos en diciembre). Trajo la vista de Código y Diseño en una misma ventana: aquí las dos están
 * sincronizadas de verdad. Panel de objetos, inspector de propiedades, selector de etiquetas, panel de
 * sitio y una subida por FTP simulada. El HTML se pinta en un marco `sandbox` sin permiso de scripts y con
 * una CSP que solo deja estilos e imágenes; lo escrito se queda en el navegador de quien lo escribe.
 * Fuentes: nota de prensa en whattheythink.com (nov. de 2000) y «Dreamweaver in a Nutshell», O'Reilly.
 */
import { esc, plainUrl, projectUrl } from './_shared.mjs';
import { kit } from './_kit.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}">${esc(l)}</a>`;
const F = '<font face="Verdana, Arial" size="2">';

/** Las páginas del sitio, con el HTML que se escribía en 2000: tablas, font y bgcolor. */
function site(/** @type {Portfolio} */ p) {
  const nav = [['index.htm', 'Inicio'], ['trabajo.htm', 'Trabajo'], ['proyectos.htm', 'Proyectos'], ['sobre.htm', 'Sobre mí'], ['contacto.htm', 'Contacto']];
  const page = (/** @type {string} */ t, /** @type {string} */ body, bg = '#336699') => `<html>
<head>
<title>${esc(t)}</title>
</head>
<body bgcolor="#ffffff" text="#333333" link="#cc6600">
<table width="100%" border="0" cellpadding="8" cellspacing="0">
  <tr bgcolor="${bg}">
    <td><font face="Verdana, Arial" size="5" color="#ffffff"><b>${esc(t)}</b></font></td>
  </tr>
  <tr bgcolor="#ffcc66">
    <td>${F}${nav.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join(' | ')}</font></td>
  </tr>
</table>
${body}
<hr noshade size="1">
<p align="center"><font face="Verdana, Arial" size="1">Se ve mejor a 800 x 600. <a href="/versions/">Todas las versiones</a></font></p>
</body>
</html>`;
  const li = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>\n${xs.map(x => `  <li>${F}<b>${esc(x.title)}</b> ${esc(x.desc)}</font></li>`).join('\n')}\n</ul>`;
  return {
    'index.htm': page(p.profile.name, `<h2><font face="Georgia" color="#336699">${esc(p.profile.roleFull)}</font></h2>
<p>${F}${esc(p.profile.lead)}</font></p>
<table width="80%" border="1" cellpadding="6" cellspacing="2" bordercolor="#336699" align="center">
${p.facts.map(f => `  <tr>\n    <td bgcolor="#e6eef5">${F}<b>${esc(f.k)}</b></font></td>\n    <td>${F}${esc(f.v)}</font></td>\n  </tr>`).join('\n')}
</table>
<p>${F}${p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`).join('<br>\n')}</font></p>`),
    'trabajo.htm': page(p.copy.casesTitle, `<p>${F}${esc(p.copy.casesIntro)}</font></p>
<table width="100%" border="0" cellpadding="10" cellspacing="0">
${p.cases.map((c, i) => `  <tr bgcolor="${i % 2 ? '#ffffff' : '#f0f4f8'}">\n    <td width="${c.media.kind === 'phones' ? 100 : 210}" valign="top"><img src="${c.media.images[0].src}" width="${c.media.kind === 'phones' ? 90 : 200}" border="1" alt="${esc(c.media.images[0].alt)}"></td>\n    <td valign="top"><h3><font face="Georgia" color="#336699">${esc(c.name)}</font></h3>\n      <p>${F}<i>${esc(c.meta)}</i><br>${esc(c.description)}<br><b>${esc(c.stack.join(', '))}</b>${c.link ? `<br>${ext(plainUrl(c.link.href), c.link.label)}` : ''}</font></p></td>\n  </tr>`).join('\n')}
</table>`),
    'proyectos.htm': page(p.copy.projectsTitle, `<p>${F}${esc(p.copy.projectsIntro)}</font></p>
<table width="100%" border="1" cellpadding="5" cellspacing="0" bordercolor="#cccccc">
${p.projects.map(x => `  <tr>\n    <td>${F}<a href="${projectUrl(x)}">${esc(x.short)}</a></font></td>\n    <td>${F}${esc(x.title)}. <i>${esc(x.note)}</i></font></td>\n  </tr>`).join('\n')}
</table>`, '#663366'),
    'sobre.htm': page(p.copy.aboutTitle, `<h3><font face="Georgia" color="#336699">${esc(p.copy.experienceTitle)}</font></h3>
${p.experience.map(j => `<p>${F}<b>${esc(j.org)}</b> (${esc(j.period)})<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</font></p>`).join('\n')}
<h3><font face="Georgia" color="#336699">${esc(p.copy.waysTitle)}</font></h3>
${li(p.waysOfWorking)}
<h3><font face="Georgia" color="#336699">${esc(p.copy.leadershipTitle)}</font></h3>
${li(p.leadership)}
<h3><font face="Georgia" color="#336699">${esc(p.copy.stackTitle)}</font></h3>
<p>${F}${p.stackGroups.map(g => `<b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}`).join('<br>\n')}</font></p>
<h3><font face="Georgia" color="#336699">${esc(p.copy.hobbiesTitle)}</font></h3>
${li(p.hobbies)}`, '#336633'),
    'contacto.htm': page(p.copy.contactTitle, `<h2 align="center"><font face="Georgia" color="#cc6600">${esc(p.copy.contactHeading)}</font></h2>
<p align="center">${F}${esc(p.copy.contactBody)}<br><br>${ext(plainUrl(p.links.linkedin), 'LinkedIn')} | ${ext(plainUrl(p.links.github), 'GitHub')}<br><br>${esc(p.profile.location)}</font></p>`, '#993300'),
  };
}

const g = (/** @type {string} */ d) => `<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="#000">${d}</svg>`;
/** @type {[string,string,string][]} */
const OBJ = [
  ['img', 'Imagen', '<path d="M2 3h16v13H2z" fill="#fff"/><path d="M3 15l5-7 4 4 2-2 4 5z" fill="#3a3" stroke="none"/><circle cx="14" cy="6.500" r="1.700" fill="#fc0"/>'],
  ['table', 'Tabla', '<path d="M2 3h16v14H2zM2 7.500h16M2 12h16M7.500 3v14M13 3v14" fill="#fff"/>'],
  ['hr', 'Línea horizontal', '<path d="M2 9h16v2H2z" fill="#888"/>'],
  ['layer', 'Capa', '<path d="M4 6h13v11H4z" fill="#cfe4ff"/><path d="M2 3h5v5H2z" fill="#ff6"/>'],
  ['date', 'Fecha', '<path d="M3 4h14v13H3z" fill="#fff"/><path d="M3 4h14v4H3z" fill="#c33"/><path d="M6 11h2M9 11h2M12 11h2M6 14h2M9 14h2"/>'],
  ['nav', 'Botones con relieve', '<path d="M2 3h16v5H2zM2 11h16v5H2z" fill="#69c"/><path d="M6 5.500h8M6 13.500h8" stroke="#fff"/>'],
  ['count', 'Contador de visitas', '<path d="M1 6h18v9H1z" fill="#000"/><path d="M4 8v5M8 8h2v5H8zM13 8h3l-2 5" stroke="#3f3"/>'],
  ['cons', 'En construcción', '<path d="M10 2l8 15H2z" fill="#fc0"/><path d="M10 7v5M10 14v1" stroke-width="2"/>'],
  ['marq', 'Marquesina', '<path d="M1 6h18v8H1z" fill="#ff9"/><path d="M4 10h9M10 7l4 3-4 3"/>'],
];
/** @type {[string,[string,string][]][]} */
const MENUS = [
  ['Archivo', [['new', 'Nuevo'], ['save', 'Guardar'], ['orig', 'Volver a la versión guardada en el sitio'], ['word', 'Importar HTML de Word...'], ['prev', 'Vista previa en el navegador (F12)']]],
  ['Edición', [['undo', 'Deshacer'], ['redo', 'Rehacer'], ['copy', 'Copiar HTML']]],
  ['Ver', [['v:code', 'Código'], ['v:split', 'Código y diseño'], ['v:design', 'Diseño'], ['bord', 'Bordes de tabla']]],
  ['Insertar', OBJ.map(([k, l]) => /** @type {[string,string]} */ (['o:' + k, l]))],
  ['Comandos', [['cw', 'Limpiar HTML de Word...'], ['ch', 'Limpiar HTML...'], ['album', 'Crear álbum de fotos web...'], ['scheme', 'Cambiar esquema de color']]],
  ['Sitio', [['conn', 'Conectar'], ['put', 'Colocar (subir)'], ['get', 'Obtener (bajar)'], ['map', 'Mapa del sitio']]],
  ['Ayuda', [['about', 'Acerca de Dreamweaver']]],
];

const CSS = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
*{box-sizing:border-box}body{--fsr:14px;--fsb:150px;margin:0;height:100vh;height:100dvh;overflow:hidden;background:#3a6ea5;font:11px/1.35 Tahoma,"MS Sans Serif",Arial,sans-serif;color:#000}button,input,select{font:inherit;color:#000}
main{position:absolute;inset:6px;display:grid;grid-template:minmax(0,1fr) auto/62px minmax(0,1fr) 270px;gap:6px}
.w{background:#d4d0c8;border:1px solid;border-color:#d4d0c8 #404040 #404040 #d4d0c8;box-shadow:inset 1px 1px #fff,inset -1px -1px #808080;padding:3px;min-width:0;min-height:0;display:flex;flex-direction:column}
.tt{background:linear-gradient(90deg,#0a246a,#a6caf0);color:#fff;font-weight:700;height:18px;line-height:18px;padding:0 5px;display:flex;gap:8px;flex:none;white-space:nowrap;overflow:hidden}.tt h1,.tt h2{font:inherit;margin:0;flex:1;overflow:hidden;text-overflow:ellipsis}.tt a{color:#fff;font-weight:400}.sm .tt{height:15px;line-height:15px;font-size:10px}
.mb{display:flex;flex:none}.mn{position:relative}.mn>button{border:1px solid transparent;background:none;padding:3px 7px}.mn>button:hover{border-color:#fff #808080 #808080 #fff}.mn>button[aria-expanded=true]{border-color:#808080 #fff #fff #808080}.dd{position:absolute;left:0;top:100%;z-index:40;background:#d4d0c8;border:1px solid;border-color:#fff #404040 #404040 #fff;padding:2px;min-width:170px;box-shadow:2px 2px 3px #0005}.dd button{display:block;width:100%;border:0;background:none;text-align:left;padding:4px 18px;white-space:nowrap}.dd button:hover,.dd button:focus{background:#0a246a;color:#fff;outline:0}
.bar{display:flex;gap:2px;align-items:center;padding:3px;border-top:1px solid #fff;border-bottom:1px solid #808080;flex:none}.b{border:1px solid transparent;background:none;height:24px;min-width:25px;padding:2px 4px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.b svg{width:18px;height:18px}.b:hover{border-color:#fff #808080 #808080 #fff}.b[aria-pressed=true],.b:active{border-color:#808080 #fff #fff #808080;background:#efece6}.bar label{display:flex;align-items:center;gap:5px;margin:0 6px;min-width:0}.bar input{width:210px;min-width:0}
input,select{border:1px solid;border-color:#808080 #fff #fff #808080;background:#fff;height:20px;padding:0 3px}input[type=checkbox]{height:auto}
.vw{flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) minmax(0,1.25fr);gap:4px;border:1px solid;border-color:#808080 #fff #fff #808080;background:#d4d0c8}.vw.code .ds,.vw.design .cd{display:none}.vw.code,.vw.design{grid-template-rows:minmax(0,1fr)}
.cd{position:relative;background:#fff;overflow:hidden}.cd pre,.cd textarea{position:absolute;inset:0;margin:0;padding:7px 9px 7px 40px;font:12px/16px "Courier New",Courier,monospace;white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;border:0;letter-spacing:0;tab-size:2}.cd textarea{background:none;color:transparent;caret-color:#000;resize:none;outline:0;width:100%;height:100%;overflow-y:scroll}.cd pre{overflow:hidden;overflow-y:scroll;pointer-events:none;background:linear-gradient(90deg,#e8e4da 32px,#b8b4aa 32px 33px,#fff 33px)}.cd textarea::selection{background:#0a246a55}
pre .t{color:#000080}pre .a{color:#007000}pre .i{color:#800080}pre .q{color:#006a6a}pre .s{color:#0000ff}pre .f{color:#000080}pre .c{color:#808080;font-style:italic}
.ds{overflow:auto;background:#8a8a8a}.ds iframe{border:0;background:#fff;display:block;width:100%;height:100%;margin:0 auto}
.st{display:flex;align-items:center;gap:4px;flex:none;padding:2px 0 0;overflow:hidden}.tg{flex:1;display:flex;gap:1px;overflow:hidden}.tg button{border:0;background:none;padding:2px 4px}.tg button:hover,.tg button:last-child{font-weight:700}.st select{height:18px}.st>span{border:1px solid;border-color:#808080 #fff #fff #808080;padding:1px 6px;white-space:nowrap}
.ob{display:grid;grid-template-columns:1fr 1fr;gap:1px;padding-top:3px}.ob .b{min-width:0;height:27px;padding:2px}.ob select,.ob small{grid-column:1/-1}.ob small{text-align:center;color:#555;border-top:1px solid #808080;padding-top:3px;margin-top:3px}
.si{grid-row:1/3;grid-column:3}.cols{display:grid;grid-template-columns:1fr 1fr;gap:3px;flex:1;min-height:130px}.cols section{background:#fff;border:1px solid;border-color:#808080 #fff #fff #808080;overflow:auto;padding:3px}.cols h3{font:inherit;background:#d4d0c8;margin:-3px -3px 3px;padding:2px 5px;border-bottom:1px solid #808080;position:sticky;top:-3px}.fi{display:flex;width:100%;border:0;background:none;text-align:left;padding:3px;gap:4px;align-items:center;white-space:nowrap;overflow:hidden}.fi.on{background:#0a246a;color:#fff}.fi::before{content:"";width:10px;height:12px;background:linear-gradient(225deg,#0000 3px,#fff 0) padding-box,#fff;border:1px solid #000;border-top:3px solid #36c;flex:none}.log{height:150px;background:#fff;border:1px solid;border-color:#808080 #fff #fff #808080;font:11px/1.4 "Courier New",monospace;overflow:auto;padding:4px;margin-top:4px;overflow-wrap:anywhere}.log div:last-child{color:#0a246a}.pg{height:13px;border:1px solid #808080;background:#fff;margin-top:4px}.pg i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,#0a246a 0 7px,#fff 7px 9px)}
.pr{grid-column:1/3;min-height:112px}#pi{display:flex;flex-wrap:wrap;gap:6px 12px;padding:7px 6px 5px;align-items:center}#pi label{display:flex;align-items:center;gap:4px}#pi input[type=text]{width:120px}#pi input[type=number]{width:54px}#pi input[type=color]{width:26px;padding:1px}#pi strong{min-width:70px;display:flex;gap:5px;align-items:center}
.d{position:fixed;z-index:70;left:50%;top:16%;transform:translateX(-50%);width:390px;max-width:95vw;background:#d4d0c8;border:1px solid;border-color:#fff #404040 #404040 #fff;box-shadow:2px 2px 6px #0007;padding:3px}.d>div{padding:12px;line-height:1.5}.d p{margin:5px 0}.r{display:flex;gap:7px;justify-content:flex-end;margin-top:10px}.bt{border:1px solid;border-color:#fff #404040 #404040 #fff;box-shadow:inset -1px -1px #808080;background:#d4d0c8;padding:4px 14px}
#pv{position:fixed;inset:24px;z-index:80;background:#c0c0c0;border:2px solid;border-color:#fff #404040 #404040 #fff;display:flex;flex-direction:column;padding:2px}#pv iframe{flex:1;border:2px inset #fff;background:#fff;min-height:0}#pv .bar input{flex:1;width:auto}
.mp{display:grid;grid-template-columns:repeat(4,1fr);gap:26px 8px;text-align:center;position:relative;padding-top:4px}.mp button{border:1px solid #000;background:#fff;padding:7px 3px;font-size:10px;position:relative}.mp button:first-child{grid-column:1/-1;justify-self:center}.mp button:not(:first-child)::before{content:"";position:absolute;left:50%;top:-14px;height:13px;border-left:1px solid #000}.mp button:not(:first-child)::after{content:"";position:absolute;left:-6px;right:-6px;top:-14px;border-top:1px solid #000}
:focus-visible{outline:1px dotted #000;outline-offset:1px}
@media (max-width:860px){body{height:auto;overflow:auto;--fsb:12px}main{position:static;display:flex;flex-direction:column;padding:4px;gap:5px}.dw{height:76vh}.mb{flex-wrap:wrap}.mn>button{padding:6px}.mn:nth-child(n+4) .dd{left:auto;right:-40px}.dd button{padding:8px 14px}.ob{grid-template-columns:repeat(9,1fr)}.ob .b{height:34px}.ob small{display:none}.b{height:32px;min-width:32px}.bar label span{display:none}.bar input{width:110px}.cols{height:190px}.fi{padding:7px 4px}#pi{align-items:flex-start}input,select{height:28px}.tt a+a{display:none}#pv{inset:4px}.pr{order:2}.si{order:3}}
</style>`;

const JS = String.raw`
(function(){var $=K.$,el=K.el,D=JSON.parse($('#dat').textContent),L={},R={},cur='index.htm',ta=$('#ta'),hl=$('#hl'),fr=$('#fr'),pick=null,U=[],V=[],t,ot,conn=false,busy=false,dirty={},bord=true,sc=0,ii=0;
var CSP="default-src 'none'; img-src data: "+location.origin+"; style-src 'unsafe-inline'";
for(var f in D.site){R[f]=D.site[f];L[f]=K.mem('f-'+f,null)||D.site[f]}
function msg(m){$('#ms').textContent=m}
/* El código del visitante nunca se ejecuta: marco sandbox sin scripts, CSP y sin etiquetas meta ni script. */
function wrap(code,ed){var d=new DOMParser().parseFromString(code,'text/html');K.$$('script,meta,base,link,iframe,object,embed,form',d).forEach(function(n){n.remove()});var b=d.body.cloneNode(false).outerHTML.replace(/<\/body>$/i,'');return '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+CSP+'"><base target="_blank">'+d.head.innerHTML+'<style>img{max-width:100%;height:auto}body{overflow-wrap:break-word}'+(ed?'[data-dw]{outline:2px solid #000!important;outline-offset:1px}'+(bord?'table[border="0"],table[border="0"] td{outline:1px dotted #999}':''):'')+'</style></head>'+b+d.body.innerHTML+'</body></html>'}
fr.setAttribute('sandbox','allow-same-origin');
function doc(){return fr.contentDocument}
function hi(){var s=ta.value,o='',re=/<!--[\s\S]*?-->|<\/?([a-zA-Z][\w]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g,m,i=0;function e(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;')}while(m=re.exec(s)){o+=e(s.slice(i,m.index));i=re.lastIndex;if(!m[1])o+='<span class="c">'+e(m[0])+'</span>';else{var n=m[1].toLowerCase(),c=n==='a'?'a':n==='img'?'i':/^(table|tr|td|th)$/.test(n)?'q':'t';o+='<span class="'+c+'">'+e(m[0]).replace(/"[^"]*"/g,function(q){return '<span class="s">'+q+'</span>'})+'</span>'}}hl.innerHTML=o+e(s.slice(i))+'\n';hl.scrollTop=ta.scrollTop}
function size(){var k=Math.max(1,Math.round(ta.value.length/1024*10)/10),im=K.$$('img',doc()).length*14;$('#sz').textContent=Math.round(k+im)+' K / '+Math.max(1,Math.round((k+im)/3.4))+' s a 28.8'}
function design(){clearTimeout(t);fr.srcdoc=wrap(ta.value,1)}
fr.addEventListener('load',function(){try{var d=doc();d.designMode='on';d.addEventListener('mousedown',function(e){sel(e.target)});d.addEventListener('mouseup',function(){var s=d.getSelection();if(s.anchorNode&&!s.isCollapsed)sel(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement)});d.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){push();sync()},200)});d.addEventListener('keydown',function(e){if(e.key==='F12'){e.preventDefault();A.prev()}});if(pick){var e=find(pick);if(e)return sel(e,1)}sel(d.body.querySelector('p')||d.body,1)}catch(x){}size()});
function path(e){var p=[],b=doc().body;while(e&&e!==b&&e.parentNode){p.unshift([].indexOf.call(e.parentNode.childNodes,e));e=e.parentNode}return p}function find(p){var e=doc().body;for(var i=0;i<p.length&&e;i++)e=e.childNodes[p[i]];return e&&e.nodeType===1?e:null}
/* Diseño -> código: se conserva la cabecera escrita y se reemplaza el cuerpo. */
function sync(){var b=doc().body.cloneNode(true);K.$$('[data-dw]',b).forEach(function(e){e.removeAttribute('data-dw')});b.removeAttribute('data-dw');var m=/^[\s\S]*?<body[^>]*>/i.exec(ta.value);ta.value=(m?m[0]:'<html>\n<head>\n<title>Sin título</title>\n</head>\n<body>')+b.innerHTML.replace(/\s+$/,'')+'\n</body>\n</html>';L[cur]=ta.value;mark();hi();size()}
function push(){U.push(L[cur]);if(U.length>60)U.shift();V=[]}
function mark(){dirty[cur]=true;$('#tt').textContent=title()+' ('+cur+'*) - Dreamweaver';files()}
function title(){var m=/<title>([^<]*)/i.exec(ta.value);return m?m[1].replace(/&amp;/g,'&'):'Sin título'}
function open(f){cur=f;pick=null;U=[];V=[];ta.value=L[f];$('#ti').value=title();$('#tt').textContent=title()+' ('+f+(dirty[f]?'*':'')+') - Dreamweaver';ta.scrollTop=0;hi();design();files();msg('Abierto '+f)}
function code(){L[cur]=ta.value;mark();hi();$('#ti').value=title();clearTimeout(t);t=setTimeout(design,300)}
ta.addEventListener('beforeinput',function(){if(!ot)push();clearTimeout(ot);ot=setTimeout(function(){ot=0},600)});ta.addEventListener('input',code);ta.addEventListener('scroll',function(){hl.scrollTop=ta.scrollTop});ta.addEventListener('keydown',function(e){if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();ta.setRangeText('  ',ta.selectionStart,ta.selectionEnd,'end');code()}});
$('#ti').addEventListener('input',function(){push();var v=this.value.replace(/[<>&]/g,''),s=ta.value;ta.value=/<title>/i.test(s)?s.replace(/<title>[^<]*/i,function(){return '<title>'+v}):s;L[cur]=ta.value;mark();hi()});
var S=null;function sel(e,quiet){if(!e||!e.ownerDocument||e.nodeType!==1)return;if(e===doc().documentElement)e=doc().body;S=e;K.$$('[data-dw]',doc()).forEach(function(x){x.removeAttribute('data-dw')});if(!quiet&&/^(IMG|TABLE|TD|HR|A)$/.test(e.tagName))e.setAttribute('data-dw','1');pick=path(e);var g=$('#tg'),b=e,l=[];g.textContent='';while(b&&b.tagName!=='HTML'){l.unshift(b);b=b.parentElement}l.slice(-7).forEach(function(x){var q=el('button',0,'<'+x.tagName.toLowerCase()+'>');q.type='button';q.onclick=function(){sel(x);x.scrollIntoView({block:'nearest'});if(x!==doc().body)x.setAttribute('data-dw','1');msg('Seleccionado <'+x.tagName.toLowerCase()+'>')};g.appendChild(q)});props();if(!quiet)locate(e)}
function locate(e){var h=e.tagName.toLowerCase(),n=K.$$(h,doc()).indexOf(e),re=new RegExp('<'+h+'\\b','gi'),m,i=-1;while((m=re.exec(ta.value))&&++i<n);if(m){var y=ta.value.slice(0,m.index).split('\n').length*16;ta.scrollTop=hl.scrollTop=Math.max(0,y-60)}}
/* Inspector de propiedades: cambia según lo que esté seleccionado. */
function props(){var p=$('#pi'),e=S,T=e.tagName,h;p.textContent='';
 function fld(l,ty,v,f){var a=el('label',0,l),i=el('input');i.type=ty;if(v!=null&&v!=='')i.value=v;i.oninput=function(){push();f(i.value,i);sync()};a.appendChild(i);p.appendChild(a);return i}
 function ch(l,o,v,f){var a=el('label',0,l),s=el('select');o.forEach(function(x){var q=el('option',0,x[1]);q.value=x[0];s.appendChild(q)});s.value=v;s.onchange=function(){push();f(s.value);sync()};a.appendChild(s);p.appendChild(a)}
 function bt(l,n,f){var b=el('button','b');b.type='button';b.innerHTML=l;b.setAttribute('aria-label',n);b.title=n;b.onclick=function(){push();f();sync();msg(n)};p.appendChild(b)}
 function at(n){return function(v){v===''?e.removeAttribute(n):e.setAttribute(n,v)}}var AL=[['','Predet.'],['left','Izquierda'],['center','Centro'],['right','Derecha']];
 function ti(s){p.appendChild(el('strong',0,s))}
 if(T==='IMG'){ti('Imagen');fld('An','number',e.getAttribute('width')||e.width,at('width'));fld('Al','number',e.getAttribute('height')||'',at('height'));fld('Alt','text',e.alt,at('alt'));fld('Borde','number',e.getAttribute('border')||0,at('border'));ch('Alinear',AL,e.getAttribute('align')||'',at('align'));var im=el('label',0,'Orig'),s=el('select');D.imgs.forEach(function(x){var o=el('option',0,x[1]);o.value=x[0];s.appendChild(o)});s.value=e.getAttribute('src');s.onchange=function(){push();e.setAttribute('src',s.value);e.alt=D.imgs[s.selectedIndex][1];sync()};im.appendChild(s);p.appendChild(im);return}
 var tb=e.closest('table'),td=e.closest('td,th');
 if(T==='TABLE'){ti('Tabla');var rows=function(){return K.$$('tr',e)};fld('Filas','number',rows().length,function(v){v=Math.max(1,Math.min(40,v|0));while(rows().length>v)rows().pop().remove();while(rows().length<v){var c=rows().pop().cloneNode(true);K.$$('td',c).forEach(function(x){x.innerHTML='&nbsp;'});rows().pop().after(c)}});fld('An','text',e.getAttribute('width')||'',at('width'));fld('Rell. celda','number',e.getAttribute('cellpadding')||1,at('cellpadding'));fld('Esp. celda','number',e.getAttribute('cellspacing')||2,at('cellspacing'));fld('Borde','number',e.getAttribute('border')||0,at('border'));ch('Alinear',AL,e.getAttribute('align')||'',at('align'));fld('Fondo','color',e.getAttribute('bgcolor')||'#ffffff',at('bgcolor'));return}
 if(T==='HR'){ti('Regla');fld('An','text',e.getAttribute('width')||'100%',at('width'));fld('Al','number',e.getAttribute('size')||1,at('size'));fld('Color','color',e.getAttribute('color')||'#808080',at('color'));return}
 if(T==='BODY'){ti('Página');fld('Fondo','color',e.getAttribute('bgcolor')||'#ffffff',bodyAt('bgcolor'));fld('Texto','color',e.getAttribute('text')||'#333333',bodyAt('text'));fld('Vínculos','color',e.getAttribute('link')||'#cc6600',bodyAt('link'));return}
 function bodyAt(n){return function(v){e.setAttribute(n,v);ta.value=ta.value.replace(/<body[^>]*>/i,function(b){return new RegExp('\\b'+n+'=','i').test(b)?b.replace(new RegExp(n+'="[^"]*"','i'),n+'="'+v+'"'):b.replace(/>$/,' '+n+'="'+v+'">')})}}
 ti('Texto');var bl=e.closest('p,h1,h2,h3,h4,li,div')||e,fo=e.closest('font')||e.querySelector('font');
 function font(n,v){var d=doc(),q=d.getSelection();if(q&&!q.isCollapsed){d.execCommand('styleWithCSS',false,false);d.execCommand({face:'fontName',size:'fontSize',color:'foreColor'}[n],false,v);return}if(!fo){fo=d.createElement('font');while(e.firstChild)fo.appendChild(e.firstChild);e.appendChild(fo)}fo.setAttribute(n,v)}
 ch('Formato',[['P','Párrafo'],['H1','Encabezado 1'],['H2','Encabezado 2'],['H3','Encabezado 3']],/^(P|H[123])$/.test(bl.tagName)?bl.tagName:'P',function(v){if(!/^(P|H[1-4]|DIV)$/.test(bl.tagName)||bl===doc().body)return;var n=doc().createElement(v);while(bl.firstChild)n.appendChild(bl.firstChild);if(bl.align)n.setAttribute('align',bl.align);bl.replaceWith(n);S=bl=n;pick=path(n)});
 ch('Fuente',[['Verdana, Arial','Verdana, Arial'],['Georgia','Georgia, Times'],['Courier New','Courier New'],['Comic Sans MS','Comic Sans MS'],['Arial','Arial']],fo&&fo.face||'Verdana, Arial',function(v){font('face',v)});ch('Tam.',['1','2','3','4','5','6','7'].map(function(x){return [x,x]}),fo&&fo.size||'3',function(v){font('size',v)});fld('Color','color',fo&&/^#/.test(fo.color)?fo.color:'#333333',function(v){font('color',v)});
 function ex(c,tag){return function(){var d=doc(),q=d.getSelection();if(q&&!q.isCollapsed)return d.execCommand(c);var w=e.closest(tag);if(w&&w!==e){while(w.firstChild)w.before(w.firstChild);w.remove()}else{w=d.createElement(tag);while(e.firstChild)w.appendChild(e.firstChild);e.appendChild(w)}}}bt('<b>B</b>','Negrita',ex('bold','b'));bt('<i>I</i>','Cursiva',ex('italic','i'));
 [['left','M2 4h14M2 8h8M2 12h14M2 16h8'],['center','M2 4h14M5 8h8M2 12h14M5 16h8'],['right','M2 4h14M8 8h8M2 12h14M8 16h8']].forEach(function(x){bt('<svg viewBox="0 0 18 18" stroke="#000"><path d="'+x[1]+'"/></svg>','Alinear: '+x[0],function(){(td&&!e.closest('p,h1,h2,h3')?td:bl).setAttribute('align',x[0])})});
 var a=e.closest('a');fld('Vínculo','text',a?a.getAttribute('href'):'',function(v){if(!/^(https?:\/\/|\/|#|[\w-]+\.htm)/.test(v)){if(!v&&a){while(a.firstChild)a.before(a.firstChild);a.remove();a=null}return}if(!a){a=doc().createElement('a');while(e.firstChild)a.appendChild(e.firstChild);e.appendChild(a)}a.setAttribute('href',v)}).placeholder='https:// o trabajo.htm';
 if(td)fld('Fondo celda','color',td.getAttribute('bgcolor')||'#ffffff',function(v){td.setAttribute('bgcolor',v)})}
/* Insertar objetos */
var UC="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"><rect width="120" height="60" fill="#fc0"/><path d="M0 0h20L0 20zM40 0h20L0 60V40zM80 0h20L40 60H20zM120 0v20L80 60H60zM120 40v20h-20z"/><rect x="14" y="17" width="92" height="26" fill="#fc0" stroke="#000"/><text x="60" y="34" font-family="Arial" font-weight="bold" font-size="10" text-anchor="middle">EN CONSTRUCCION<animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></text></svg>');
function put(h,m){push();var n=doc().createElement('div');n.innerHTML=h;var a=S&&S!==doc().body?S.closest('body>*')||S:null,last=null;while(n.firstChild){last=n.firstChild;a?a.after(last):doc().body.appendChild(last);a=last}if(last.nodeType===1){sel(last);last.scrollIntoView({block:'center'})}sync();msg(m)}
var OB={img:function(){var x=D.imgs[ii++%D.imgs.length];put('<img src="'+x[0]+'" width="220" border="1" alt="'+x[1].replace(/"/g,'')+'">','Imagen insertada: '+x[1]+'. Cámbiala en Propiedades.')},table:function(){put('<table width="75%" border="1" cellpadding="4" cellspacing="2">'+Array(3).fill('\n  <tr>\n    <td>&nbsp;</td>\n    <td>&nbsp;</td>\n    <td>&nbsp;</td>\n  </tr>').join('')+'\n</table>','Tabla de 3 x 3')},hr:function(){put('<hr noshade size="3" width="80%">','Línea horizontal')},layer:function(){put('<div id="Layer1" style="position:absolute; left:60px; top:70px; width:180px; background-color:#ffff99; border:1px solid #000000; padding:6px">Capa: flota sobre todo y en Netscape 4 aparece donde quiere</div>','Capa insertada')},date:function(){put('<p align="right"><font size="1" face="Verdana">Última actualización: '+new Date().toLocaleDateString('es-CO')+'</font></p>','Fecha insertada')},nav:function(){put('<table border="0" cellspacing="3" align="center"><tr>'+Object.keys(D.site).map(function(f){return '<td bgcolor="#6699cc" style="border:2px outset #99ccff; padding:4px 10px"><a href="'+f+'" style="color:#ffffff"><b>'+f.replace('.htm','')+'</b></a></td>'}).join('')+'</tr></table>','Botones con relieve')},count:function(){var n=('00000'+(K.mem('vis',null,(K.mem('vis',0)|0)+1))).slice(-6);put('<p align="center"><font face="Courier New" size="5" color="#33ff33" style="background:#000000">&nbsp;'+n+'&nbsp;</font><br><font size="1" face="Verdana">Eres el visitante '+n+' (los demás también)</font></p>','Contador: solo cuenta tus propias visitas')},cons:function(){put('<p align="center"><img src="'+UC+'" width="120" height="60" alt="Página en construcción"></p>','En construcción, para siempre')},marq:function(){put('<marquee bgcolor="#ffff99" scrollamount="5">Bienvenidos a mi página web. Firmen el libro de visitas.</marquee>','<marquee>: ni en Dreamweaver estaba bien visto')}};
var WORD='<p class="MsoNormal" style="mso-margin-top-alt:auto;mso-pagination:widow-orphan"><span lang="ES-CO" style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;;mso-fareast-language:ES"><o:p>&nbsp;</o:p></span></p>\n<p class="MsoNormal"><b style="mso-bidi-font-weight:normal"><span lang="ES-CO" style="mso-ansi-language:ES-CO"><font face="Times New Roman"><font size="3">El jefe mandó este texto en Word para la página.</font></font><o:p></o:p></span></b></p>\n<p class="MsoNormal"><span lang="ES-CO" style="mso-spacerun:yes"><span><span>'+D.quote+'</span></span></span><o:p></o:p></p>';
function dlg(h,kids,btns){var d=$('#dlg'),q=el('div'),t=el('div','tt');d.textContent='';d.hidden=false;t.appendChild(el('h2',0,h));d.appendChild(t);kids.forEach(function(k){q.appendChild(typeof k==='string'?el('p',0,k):k)});var r=el('div','r');(btns||[['Aceptar',shut]]).forEach(function(b){var x=el('button','bt',b[0]);x.type='button';x.onclick=b[1];r.appendChild(x)});q.appendChild(r);d.appendChild(q);r.firstChild.focus()}function shut(){$('#dlg').hidden=true}
function setCode(s,m){push();ta.value=s;pick=null;code();design();msg(m)}
/* Sitio y FTP simulado */
function files(){[['#lo',L],['#re',conn?R:{}]].forEach(function(x){var b=$(x[0]),h=b.firstElementChild;b.textContent='';b.appendChild(h);Object.keys(x[1]).forEach(function(f){var q=el('button','fi'+(f===cur?' on':''),f+(x[0]==='#lo'&&L[f]!==R[f]?' *':''));q.type='button';q.onclick=function(){if(x[0]==='#re'){cur=f;open(f);msg(f+' en el servidor: '+R[f].length+' bytes')}else open(f)};b.appendChild(q)});if(x[0]==='#re'&&!conn)b.appendChild(el('p',0,'Pulsa Conectar para ver los archivos remotos.'))});$('#cn').textContent=conn?'Desconectar':'Conectar'}
function log(s){var d=$('#log');d.appendChild(el('div',0,s));while(d.children.length>60)d.firstChild.remove();d.scrollTop=9e9}
function connect(cb){if(conn)return cb&&cb();if(busy)return;busy=true;var l=['> Conectando con ftp.ejemplo.invalid...','< 220 Servidor listo. Por favor no suba canciones.','> USER invitado','< 331 Contraseña no requerida: esto es de mentira','> PASV','< 227 Entering Passive Mode','< 230 Conectado'],i=0,z=setInterval(function(){log(l[i++]);if(i===l.length){clearInterval(z);busy=false;conn=true;files();msg('Conectado al servidor');cb&&cb()}},110)}
function xfer(up){connect(function(){if(busy)return msg('Hay otra transferencia en curso');busy=true;var f=cur,b=$('#pg'),n=0,s=(up?L:R)[f]||'',z;log('> '+(up?'STOR ':'RETR ')+f);z=setInterval(function(){n=Math.min(100,n+7+Math.random()*12);b.style.width=n+'%';if(n<100)return;clearInterval(z);busy=false;if(up){R[f]=s;dirty[f]=false;K.mem('f-'+f,null,s);log('< 226 '+f+' subido ('+s.length+' bytes). Solo en tu navegador.');msg(f+' está «en línea» a las '+new Date().toLocaleTimeString('es-CO'))}else{R[f]=R[f]||s;if(R[f]){L[f]=R[f];dirty[f]=false;open(f)}log('< 226 '+f+' descargado')}files();setTimeout(function(){b.style.width=0},700)},70)})}
function view(v){$('#vw').className='vw '+v;K.$$('[data-a^="v:"].b').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.a==='v:'+v)});hi();msg({code:'Vista de Código',split:'Código y diseño a la vez: cambia uno y mira el otro',design:'Vista de Diseño'}[v])}
function pv(f){var p=$('#pv'),i=$('#pf');p.hidden=false;$('#pu').value='http://localhost/portafolio/'+f;i.setAttribute('sandbox','allow-same-origin allow-popups allow-popups-to-escape-sandbox');i.onload=function(){i.contentDocument.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(/^[\w-]+\.htm$/.test(h)){e.preventDefault();L[h]?pv(h):($('#pu').value='404: '+h)}else{e.preventDefault();if(h[0]==='/')location.href=h;else window.open(h)}})};i.srcdoc=wrap(L[f])}
var SCH=[['#336699','#ffcc66','#ffffff'],['#000000','#ffff00','#111122'],['#cc3399','#ccffff','#ffeef8'],['#336633','#ccff99','#f4fff0']];
var A={'new':function(){var n=1;while(L['sin_titulo-'+n+'.htm'])n++;var f='sin_titulo-'+n+'.htm';L[f]='<html>\n<head>\n<title>Documento sin título</title>\n</head>\n<body bgcolor="#ffffff" text="#000000">\n<p>Escribe aquí o usa el panel Objetos.</p>\n</body>\n</html>';open(f)},save:function(){K.mem('f-'+cur,null,ta.value);dirty[cur]=false;$('#tt').textContent=title()+' ('+cur+') - Dreamweaver';msg('Guardado en este navegador')},orig:function(){K.mem('f-'+cur,null,null);if(D.site[cur])R[cur]=D.site[cur];setCode(D.site[cur]||L[cur],'Página original')},
 word:function(){setCode(ta.value.replace(/<\/body>/i,function(){return WORD+'\n</body>'}),'HTML de Word importado. Mira el código y corre a Comandos, Limpiar HTML de Word.');ta.scrollTop=9e9},prev:function(){pv(cur)},closepv:function(){$('#pv').hidden=true;msg('De vuelta al editor')},undo:function(){if(!U.length)return msg('No hay nada que deshacer');V.push(ta.value);ta.value=U.pop();code();msg('Deshecho')},redo:function(){if(!V.length)return msg('No hay nada que rehacer');U.push(ta.value);ta.value=V.pop();code();msg('Rehecho')},copy:function(){if(navigator.clipboard)navigator.clipboard.writeText(ta.value);msg('HTML copiado: '+ta.value.length+' caracteres')},
 bord:function(){bord=!bord;design();msg('Bordes de tabla '+(bord?'visibles':'ocultos'))},cw:function(){var s=ta.value,a=s.length,n=0;['</?o:p>',' class="Mso\\w*"',' style="[^"]*mso-[^"]*"',' lang="ES-CO"','</?span>'].forEach(function(q){s=s.replace(new RegExp(q,'g'),function(){n++;return ''})});s=s.replace(/<p>(&nbsp;|\s)*<\/p>\n?/g,'');if(!n)return dlg('Limpiar HTML de Word',['Este documento está limpio. Primero importa algo de Word desde Archivo, que es lo que haría el cliente.']);setCode(s,'HTML de Word limpio');dlg('Limpiar HTML de Word',['Se quitaron '+n+' restos de Word.','El archivo bajó de '+a+' a '+s.length+' caracteres. El texto útil era el mismo.'])},
 ch:function(){var a=ta.value,s=a.replace(/<(b|i|font|span|p)[^>]*>\s*<\/\1>/gi,'').replace(/<!--[\s\S]*?-->/g,'').replace(/\n{3,}/g,'\n\n');dlg('Limpiar HTML',[a===s?'No había etiquetas vacías ni comentarios. Buen código para el año 2000.':'Se quitaron '+(a.length-s.length)+' caracteres de etiquetas vacías y comentarios.']);if(a!==s)setCode(s,'HTML limpio')},
 album:function(){L['album.htm']='<html>\n<head>\n<title>Álbum de fotos</title>\n</head>\n<body bgcolor="#333333" text="#ffffff" link="#ffcc66">\n<h2 align="center"><font face="Verdana">Pantallas de los casos</font></h2>\n<table align="center" border="0" cellpadding="10">\n<tr>\n'+D.imgs.map(function(x,i){return '<td align="center" valign="top"><img src="'+x[0]+'" width="140" border="3" alt="'+x[1]+'"><br><font face="Verdana" size="1">'+x[1]+'</font></td>'+(i%3===2?'\n</tr>\n<tr>':'')}).join('\n')+'\n</tr>\n</table>\n<p align="center"><a href="trabajo.htm">Volver a Trabajo</a></p>\n</body>\n</html>';open('album.htm');view('design')},
 scheme:function(){sc=(sc+1)%SCH.length;var c=SCH[sc],s=ta.value,k=0;s=s.replace(/<tr bgcolor="#[0-9a-f]{6}"/gi,function(m){k++;return k===1?'<tr bgcolor="'+c[0]+'"':k===2?'<tr bgcolor="'+c[1]+'"':m}).replace(/(<body[^>]*bgcolor=")[^"]*/i,'$1'+c[2]).replace(/(<body[^>]*text=")[^"]*/i,'$1'+(sc===1?'#ffffff':'#333333'));setCode(s,'Esquema de color '+(sc+1)+' de '+SCH.length)},
 conn:function(){if(conn){conn=false;log('> QUIT');log('< 221 Hasta luego');files();msg('Desconectado')}else connect()},put:function(){xfer(1)},get:function(){xfer(0)},
 map:function(){var m=el('div','mp');Object.keys(L).forEach(function(f){var b=el('button',0,f);b.type='button';b.onclick=function(){shut();open(f)};m.appendChild(b)});dlg('Mapa del sitio',[m],[['Cerrar',shut]])},about:function(){var d=el('div');d.innerHTML=$('#ab').innerHTML;dlg('Acerca de Dreamweaver',[d])},close:shut};
function menus(){K.$$('[data-m]').forEach(function(b){b.setAttribute('aria-expanded',false);b.nextElementSibling.hidden=true})}
K.on('m',function(b){var o=b.getAttribute('aria-expanded')==='true';menus();if(!o){b.setAttribute('aria-expanded',true);b.nextElementSibling.hidden=false}});document.addEventListener('click',function(e){if(!e.target.closest('.mn'))menus()});
K.on('a',function(b,v){menus();if(v.slice(0,2)==='v:')return view(v.slice(2));if(v.slice(0,2)==='o:')return OB[v.slice(2)]();A[v]()});
$('#ws').onchange=function(){fr.style.width=this.value==='0'?'100%':this.value+'px';msg('Tamaño de ventana: '+this.options[this.selectedIndex].text)};
document.addEventListener('keydown',function(e){if(e.key==='F12'){e.preventDefault();A.prev()}if(e.key==='Escape'){menus();shut();$('#pv').hidden=true}if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();A.save()}});
log('Sitio «Portafolio» listo. Cambia algo y pulsa Colocar.');open(cur);view('split');
})();`;

function render(/** @type {Portfolio} */ p) {
  const imgs = p.cases.flatMap(c => c.media.images.map(m => [m.src, m.alt]));
  const bt = (/** @type {string} */ a, /** @type {string} */ l, /** @type {string} */ d) => `<button type="button" class="b" data-a="${a}" title="${l}" aria-label="${l}">${g(d)}</button>`;
  return `${CSS}
<main>
<section class="w sm" aria-label="Objetos" style="align-self:start"><div class="tt"><h2>Objetos</h2></div><div class="ob">${OBJ.map(([k, l, d]) => bt('o:' + k, l, d)).join('')}<small>Comunes</small></div></section>
<section class="w dw" aria-label="Documento"><div class="tt"><h1 id="tt">Dreamweaver</h1><a href="/versions/">Versiones</a><a href="/">Inicio</a></div>
<nav class="mb" aria-label="Menús">${MENUS.map(([n, it]) => `<div class="mn"><button type="button" data-m aria-expanded="false" aria-haspopup="true">${n}</button><div class="dd" hidden>${it.map(([a, l]) => `<button type="button" data-a="${a}">${l}</button>`).join('')}</div></div>`).join('')}</nav>
<div class="bar">${bt('v:code', 'Mostrar vista de Código', '<path d="M2 2h16v16H2z" fill="#fff"/><path d="M8 6l-4 4 4 4M12 6l4 4-4 4" stroke="#00c" stroke-width="1.600"/>')}${bt('v:split', 'Mostrar Código y diseño', '<path d="M2 2h16v16H2zM2 10h16" fill="#fff"/><path d="M8 4L6 6l2 2M12 4l2 2-2 2" stroke="#00c"/><path d="M5 13h10M5 15h6"/>')}${bt('v:design', 'Mostrar vista de Diseño', '<path d="M2 2h16v16H2z" fill="#fff"/><path d="M4 4h6v5H4z" fill="#3a3"/><path d="M12 5h4M12 8h4M4 12h12M4 15h9"/>')}<label><span>Título:</span><input id="ti" aria-label="Título de la página"></label>${bt('put', 'Colocar archivo (subir por FTP)', '<path d="M10 2l6 7h-4v7H8V9H4z" fill="#36f"/>')}${bt('get', 'Obtener archivo', '<path d="M10 17l6-7h-4V3H8v7H4z" fill="#3a3"/>')}${bt('prev', 'Vista previa en el navegador', '<circle cx="10" cy="10" r="8" fill="#9cf"/><path d="M5 5c4-1 6 2 4 5s-4 1-4 4M13 4c4 3 5 7 2 10" fill="#3a3"/>')}${bt('undo', 'Deshacer', '<path d="M5 11a5 5 0 1 1 5 5" stroke="#00c" stroke-width="2"/><path d="M1 8l4 6 4-6z" fill="#00c"/>')}</div>
<div class="vw split" id="vw"><div class="cd"><pre id="hl" aria-hidden="true"></pre><textarea id="ta" aria-label="Código HTML" spellcheck="false"></textarea></div><div class="ds"><iframe id="fr" title="Vista de diseño"></iframe></div></div>
<div class="st"><div class="tg" id="tg" role="group" aria-label="Selector de etiquetas"></div><select id="ws" aria-label="Tamaño de ventana"><option value="0">ajustado</option><option value="592">592 x 217</option><option value="536">536 x 196</option><option value="760">760 x 420</option><option value="544">544 (WebTV)</option></select><span id="sz">4 K</span></div></section>
<aside class="w sm si" aria-label="Sitio"><div class="tt"><h2>Sitio: Portafolio</h2></div><div class="bar"><button type="button" class="b" data-a="conn" id="cn">Conectar</button><button type="button" class="b" data-a="get">Obtener</button><button type="button" class="b" data-a="put">Colocar</button><button type="button" class="b" data-a="map">Mapa</button></div><div class="cols"><section id="re" aria-label="Sitio remoto"><h3>Sitio remoto</h3></section><section id="lo" aria-label="Carpeta local"><h3>Carpeta local</h3></section></div><div class="pg"><i id="pg"></i></div><div class="log" id="log" aria-label="Registro FTP" tabindex="0"></div></aside>
<section class="w sm pr" aria-label="Propiedades"><div class="tt"><h2>Propiedades</h2></div><div id="pi"></div><div id="ms" role="status" style="margin-top:auto;padding:3px 6px;color:#333"></div></section></main>
<div id="pv" hidden role="dialog" aria-label="Vista previa en el navegador"><div class="tt"><h2>Vista previa en el navegador</h2></div><div class="bar"><button type="button" class="b" data-a="closepv">Volver al editor</button><input id="pu" readonly aria-label="Dirección"></div><iframe id="pf" title="Página terminada"></iframe></div>
<div class="d" id="dlg" role="dialog" aria-label="Diálogo" hidden></div>
<template id="ab"><p>Recreación de Dreamweaver 4, de Macromedia, anunciado en noviembre de 2000 con envíos desde diciembre. Fue la versión de la vista Código y diseño.</p><p>El servidor FTP es de mentira y nada sale de tu navegador. Recreación sin relación con la marca.</p><p><a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></p></template>
<script type="application/json" id="dat">${JSON.stringify({ site: site(p), imgs, quote: `${p.waysOfWorking[3].title} ${p.waysOfWorking[3].desc}` }).replace(/</g, '\\u003c')}</script>${kit('dreamweaver-2000')}<script>${JS}</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'dreamweaver-2000', title: 'Dreamweaver 4 (2000) — Iván Santander', render };
