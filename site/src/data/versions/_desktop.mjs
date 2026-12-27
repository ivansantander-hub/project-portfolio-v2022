// @ts-check
/**
 * Motor común de los escritorios de `/versions/` (Windows, Mac, Linux, Amiga…).
 *
 * Aquí vive lo que todos comparten: el gestor de ventanas, los documentos del
 * portafolio, la terminal y las piezas de interfaz sin estilo. Lo que hace
 * distinto a cada sistema —su aspecto, sus aplicaciones y su gesto propio— va
 * en su renderizador, que llama a `makeDesktop()`.
 *
 * Vocabulario de atributos que entiende el script:
 *   data-open="id"      abre la ventana `#w-id` (con data-doc, carga ese documento)
 *   data-do="acción"    close, min, max, shade, back (al fondo), prev/next (historial)…
 *   data-pop="id"       muestra u oculta el panel `#id` (menú Inicio, dash…)
 *   data-menu           un menú desplegable: <button> + .dr
 *   data-pin="id"       icono fijo de la barra o el dock; recibe .run y .act
 *   data-tasks          contenedor donde se pintan los botones de ventanas abiertas
 *   data-clock="fmt"    reloj (h12, h24, hms, dia, corta, larga)
 *   data-search         buscador sobre todos los documentos; pinta en [data-results]
 *   data-ws="n"         escritorio virtual n
 */

import { esc, shotImg } from './_shared.mjs';
import { icon, sprite } from './_icons.mjs';

export { esc, icon };

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
/** @typedef {{ id:string, title:string, name:string, info:string, icon:string, html:string, dir:string }} Doc */
/**
 * @typedef {object} Win
 * @property {string} id
 * @property {string} title
 * @property {string} icon
 * @property {string} body
 * @property {[number|string, number, number, number]} box  x, y, ancho, alto (x admite un `calc()`)
 * @property {string} [menu]    barra de menús o herramientas, ya en HTML
 * @property {string} [status]  barra de estado
 * @property {string} [cls]
 * @property {string} [path]    sección con URL propia: '', 'trabajo', 'sobre'…
 * @property {string} [tp]      patrón del título al cargar un documento: «{} - Bloc de notas»
 * @property {string} [doc]     documento que carga al construir la página
 */
/**
 * @typedef {object} System
 * @property {string} slug
 * @property {string} name     «Windows XP»
 * @property {string} title    título por defecto
 * @property {string} palette  paleta de iconos
 * @property {string} css
 * @property {string} [head]   enlaces a tipografías
 * @property {string} [wall]
 * @property {string} [script]
 * @property {Record<string, unknown>} [config]
 * @property {string} about    nota histórica (HTML)
 * @property {(w: Win) => string} bar                 barra de título
 * @property {(p: Portfolio, d: Doc[]) => Win[]} windows
 * @property {(p: Portfolio, d: Doc[]) => string} shell  barras, menús y paneles del sistema
 * @property {(p: Portfolio, d: Doc[]) => string} [desk] lo que hay sobre el escritorio
 * @property {Record<string, (string|[string,string])[]>} open  ventanas abiertas por página
 */

const ul = (/** @type {{title:string,desc:string}[]} */ xs) =>
  `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('')}</ul>`;

/** Todo el portafolio, troceado en documentos que cualquier app puede abrir. */
export function docs(/** @type {Portfolio} */ p, /** @type {string} */ about = '') {
  /** @type {Doc[]} */
  const out = [];
  const add = (/** @type {string} */ dir, /** @type {string} */ id, /** @type {string} */ name, /** @type {string} */ title, /** @type {string} */ info, /** @type {string} */ ic, /** @type {string} */ html) =>
    out.push({ dir, id, name, title, info, icon: ic, html: `<h3>${esc(title)}</h3>${html}` });

  for (const c of p.cases) {
    add('trabajo', 'caso-' + c.slug, c.name, c.name, c.meta, 'pic',
      `<p class="meta">${esc(c.meta)}</p><p class="shots">${shotImg(c.media)}</p><p>${esc(c.description)}</p>` +
      `<p><b>Hecho con:</b> ${esc(c.stack.join(', '))}</p>` +
      (c.link ? `<p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a></p>` : ''));
  }
  for (const pr of p.projects) {
    add('proyectos', 'proy-' + pr.slug, pr.short, pr.title, pr.note, 'doc',
      `<p class="meta">${esc(pr.note)}</p><p><b>${esc(pr.headline)}</b></p>`);
  }
  add('sobre', 'leeme', 'Léeme', p.profile.name, 'Presentación', 'note',
    `<p class="meta">${esc(p.profile.roleFull)}</p><p>${esc(p.profile.lead)}</p><ul>${p.facts.map(f => `<li><b>${esc(f.k)}:</b> ${esc(f.v)}</li>`).join('')}</ul>`);
  add('sobre', 'trayectoria', 'Trayectoria', p.copy.experienceTitle, `${p.experience.length} empresas`, 'doc',
    p.experience.map(j => `<h4>${esc(j.org)} <small>${esc(j.period)}</small></h4><ul>${j.roles.map(r => `<li><b>${esc(r.title)}</b> ${esc(r.desc)}</li>`).join('')}</ul>`).join(''));
  add('sobre', 'como-trabajo', 'Cómo trabajo', p.copy.waysTitle, `${p.waysOfWorking.length} principios`, 'doc', ul(p.waysOfWorking));
  add('sobre', 'como-lidero', 'Cómo lidero', p.copy.leadershipTitle, `${p.leadership.length} principios`, 'doc', ul(p.leadership));
  add('sobre', 'stack', 'Stack', p.copy.stackTitle, 'Herramientas', 'gear',
    p.stackGroups.map(g => `<h4>${esc(g.label)}</h4><p>${esc(g.items.join(', '))}</p>`).join(''));
  add('sobre', 'numeros', 'En números', p.copy.numbersTitle, 'Cifras', 'doc',
    `<ul>${p.numbers.map(n => `<li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('')}</ul>`);
  add('sobre', 'fuera', 'Fuera del trabajo', p.copy.hobbiesTitle, 'Aficiones', 'star', ul(p.hobbies));
  add('contacto', 'contacto', 'Contacto', p.copy.contactHeading, 'LinkedIn y GitHub', 'mail',
    `<p>${esc(p.copy.contactBody)}</p><p><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escríbeme en LinkedIn</a></p>` +
    `<p><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver mi GitHub</a></p><p>${esc(p.profile.location)}</p>`);
  add('', 'version', 'Acerca de', 'Acerca de esta versión', 'Notas históricas', 'info',
    `${about}<p><a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p>`);
  return out;
}

export const inDir = (/** @type {Doc[]} */ d, /** @type {string} */ dir) => d.filter(x => x.dir === dir);

/** Un archivo o acceso directo: se selecciona con un clic y se abre con dos. */
export function file(/** @type {{open:string,doc?:string,label:string,icon:string,info?:string,href?:string}} */ f) {
  return `<a class="fi" href="${esc(f.href || '#w-' + f.open)}" data-open="${esc(f.open)}"${f.doc ? ` data-doc="${esc(f.doc)}"` : ''} data-info="${esc(f.info || '')}">${icon(f.icon)}<span>${esc(f.label)}</span></a>`;
}

/** Un enlace real con aspecto de icono (LinkedIn, el todo el portafolio…). */
export const linkIcon = (/** @type {string} */ href, /** @type {string} */ label, /** @type {string} */ ic) =>
  `<a class="fi" href="${esc(href)}"${/^http/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''} data-info="Enlace">${icon(ic)}<span>${esc(label)}</span></a>`;

/** Carpeta: los documentos de un directorio como iconos. `open` es la app que los abre. */
export const files = (/** @type {Doc[]} */ d, /** @type {string} */ dir, /** @type {string} */ open, ext = '', cls = '') =>
  `<div class="fs ${cls}">${inDir(d, dir).map(x => file({ open, doc: x.id, label: x.name + ext, icon: x.icon, info: x.info })).join('')}</div>`;

/** Menú desplegable. Cada opción: [texto, atributos] o '-' para un separador. */
export function menu(/** @type {string} */ label, /** @type {([string,string]|'-')[]} */ items) {
  return `<div class="mn" data-menu><button type="button" aria-haspopup="true" aria-expanded="false">${label}</button><div class="dr">${items.map(i =>
    i === '-' ? '<hr>' : /href=/.test(i[1]) && !/data-open/.test(i[1]) ? `<a ${i[1]}>${i[0]}</a>` : `<button type="button" ${i[1]}>${i[0]}</button>`).join('')}</div></div>`;
}

/** Los menús estándar de una ventana. */
export const stdMenu = (help = 'Ayuda') => `<div class="mb">${menu('Archivo', [['Todas las versiones', 'href="/versions/"'], ['Todo el portafolio', 'href="/"'], '-', ['Cerrar', 'data-do="close"']])}${menu('Edición', [['Seleccionar todo', 'data-do="selall"'], ['Copiar dirección', 'data-do="copy"']])}${menu('Ver', [['Trabajo', 'data-open="trabajo"'], ['Sobre mí', 'data-open="sobre"'], ['Proyectos', 'data-open="proyectos"'], ['Contacto', 'data-open="contacto"']])}${menu(help, [['Acerca de esta versión', 'data-open="visor" data-doc="version"']])}</div>`;

export const ctl = (/** @type {string} */ a, /** @type {string} */ label, inner = '') =>
  `<button type="button" class="c-${a}" data-do="${a}" aria-label="${label}">${inner}</button>`;

/** Barra de título al estilo Windows: icono, texto, minimizar, maximizar y cerrar. */
export const winBar = (/** @type {Win} */ w, g = ['', '', '']) =>
  `${icon(w.icon)}<h2 id="t-${w.id}">${esc(w.title)}</h2><span class="ct">${ctl('min', 'Minimizar', g[0])}${ctl('max', 'Maximizar', g[1])}${ctl('close', 'Cerrar', g[2])}</span>`;

/** Cuerpo de un visor (bloc de notas, navegador…), con un documento ya cargado. */
export const view = (/** @type {Doc[]} */ d, /** @type {string} */ id, cls = '') =>
  `<div class="vw ${cls}" data-view tabindex="0">${d.find(x => x.id === id)?.html || ''}</div>`;

export const terminal = (/** @type {string} */ greet) =>
  `<div class="tm" data-term><pre aria-live="polite">${greet}</pre><form><label><span class="ps"></span><input type="text" aria-label="Orden" autocomplete="off" autocapitalize="off" spellcheck="false"></label></form></div>`;

function winHtml(/** @type {System} */ sys, /** @type {Win} */ w, /** @type {Doc[]} */ d, /** @type {boolean} */ shown, /** @type {number} */ z, /** @type {string|undefined} */ doc) {
  const [x, y, ww, h] = w.box;
  let t = w.title, body = w.body;
  const D = d.find(k => k.id === (doc || w.doc));
  if (D && /data-view/.test(body)) {
    if (w.tp) t = w.tp.replace('{}', D.name);
    body = body.replace(/(<div class="vw[^>]*>)[\s\S]*?<\/div>/, (_, tag) => `${tag}${D.html}</div>`);
  }
  return `<section class="w ${w.cls || ''}${shown ? ' act' : ''}" id="w-${w.id}" role="region" aria-labelledby="t-${w.id}"${shown ? '' : ' hidden'}${w.path != null ? ` data-path="${w.path}"` : ''}${w.tp ? ` data-tp="${esc(w.tp)}"` : ''}${D ? ` data-doc0="${D.id}"` : ''} data-icon="${w.icon}" style="--x:${typeof x === 'number' ? x + 'px' : x};--y:${y}px;--w:${ww}px;--h:${h}px;z-index:${z}">
<header class="tb">${sys.bar({ ...w, title: t })}</header>${w.menu || ''}<div class="bd">${body}</div>${w.status ? `<footer class="sb">${w.status}</footer>` : ''}<i class="rz" aria-hidden="true"></i></section>`;
}

const SECTIONS = [['', ''], ['trabajo', 'Trabajo — '], ['sobre', 'Sobre mí — '], ['proyectos', 'Proyectos — '], ['contacto', 'Contacto — ']];

/** @returns {import('../portfolio.types.d.ts').VersionRenderer} */
export function makeDesktop(/** @type {System} */ sys) {
  return {
    slug: sys.slug,
    title: sys.title,
    pages(p) {
      const d = docs(p, sys.about);
      const wins = sys.windows(p, d);
      const known = new Set(wins.map(w => w.id));
      const shell = sys.shell(p, d);
      const desk = sys.desk ? sys.desk(p, d) : '';
      for (const [, id] of (shell + desk + wins.map(w => w.body + (w.menu || '')).join('')).matchAll(/data-open="([^"]+)"/g)) {
        if (!known.has(id)) throw new Error(`[${sys.slug}] data-open="${id}" no tiene ventana`);
      }
      const base = `/versions/${sys.slug}/`;
      const conf = { base, name: p.profile.name, ...(sys.config || {}) };
      const tpl = d.map(x => `<template id="d-${x.id}" data-name="${esc(x.name)}" data-title="${esc(x.title)}" data-info="${esc(x.info)}" data-dir="${x.dir}" data-icon="${x.icon}">${x.html}</template>`).join('\n');
      return SECTIONS.map(([path, pre]) => {
        const open = (sys.open[path] || [path]).map(o => (Array.isArray(o) ? o : [o, undefined]));
        const html = wins.map(w => {
          const k = open.findIndex(o => o[0] === w.id);
          return winHtml(sys, w, d, k >= 0, k >= 0 ? 11 + k : 10, k >= 0 ? open[k][1] : undefined);
        }).join('\n');
        return {
          path,
          title: `${pre}${p.profile.name} (${sys.name})`,
          body: `${sys.head || ''}<style>
/* GENERADA: el contenido sale de src/data/portfolio.mjs y el diseño de src/data/versions/${sys.slug}.mjs */
${BASE_CSS}${sys.css}</style>
${sprite(sys.palette)}${sys.wall || ''}
<h1 class="vh">${esc(pre)}${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio en ${esc(sys.name)}</h1>
<main id="desk">
${desk}
${html}
</main>
${shell}
<div id="toast" role="status"></div>
${tpl}
<script>window.OS=${JSON.stringify(conf).replace(/</g, '\\u003c')};</script>
<script>${WM}${sys.script || ''}</script>`,
        };
      });
    },
  };
}

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden}
body{--top:0px;--bot:0px;--left:0px;--right:0px;-webkit-text-size-adjust:100%}
button,input,select{font:inherit;color:inherit}
button{cursor:inherit}
[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.i{width:32px;height:32px;flex:none;display:block}
.wall{position:fixed;inset:0;z-index:0;overflow:hidden}.wall svg{width:100%;height:100%;display:block}
#desk{position:fixed;top:var(--top);bottom:var(--bot);left:var(--left);right:var(--right);z-index:1;overflow:hidden}
.w{position:absolute;left:min(var(--x),max(0px,100% - var(--w)));top:min(var(--y),max(0px,100% - var(--h)));width:min(var(--w),100%);height:min(var(--h),100%);display:flex;flex-direction:column;min-width:160px}
.w.minz{display:none}
.w.max{left:0!important;top:0!important;width:100%!important;height:100%!important}
.w.shade{height:auto!important}.w.shade>:not(.tb){display:none}
.tb{display:flex;align-items:center;user-select:none;-webkit-user-select:none;touch-action:none;flex:none}
.tb h2{font:inherit;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tb .i{width:16px;height:16px}
.ct{display:flex;flex:none}
.bd{flex:1;min-height:0;overflow:auto;position:relative}
.rz{position:absolute;right:0;bottom:0;width:16px;height:16px;cursor:nwse-resize;touch-action:none}
.w.fix .rz,.w.max .rz{display:none}
.mb,.sb{display:flex;flex:none}.sb{overflow:hidden;white-space:nowrap}
.mn{position:relative}.mn>button{background:none;border:0}
.dr{display:none;position:absolute;top:100%;left:0;z-index:50;min-width:180px}
.mn.on .dr{display:block}
.dr a,.dr button{display:block;width:100%;text-align:left;background:none;border:0;color:inherit;text-decoration:none;white-space:nowrap}
.pop{display:none;position:fixed;z-index:900}.pop.on{display:block}
.fs{display:flex;flex-wrap:wrap;align-content:flex-start;gap:6px;padding:10px}
.fi{display:flex;flex-direction:column;align-items:center;gap:3px;width:90px;padding:5px 2px;text-align:center;text-decoration:none;color:inherit;overflow-wrap:break-word;line-height:1.2;user-select:none;-webkit-user-select:none}
.dk{position:absolute;inset:0;display:flex;flex-flow:column wrap;align-content:flex-start;gap:8px;padding:8px}
.vw{padding:14px 16px;overflow:auto;height:100%;line-height:1.5}
.vw h3{font-size:1.45em;line-height:1.2;margin-bottom:.35em}.vw h4{margin:1em 0 .25em}.vw h4 small{font-weight:400;opacity:.75}
.vw p,.vw ul{margin-bottom:.75em;max-width:68ch}.vw ul{padding-left:1.3em}.vw li{margin-bottom:.35em}.vw .meta{opacity:.75}
.shot{max-width:100%;height:auto;max-height:240px;width:auto}.phones{display:flex;gap:8px}.phones .shot{width:auto;max-width:31%}
.vw img,.vw video{max-width:100%;height:auto}.vw .cz-i{max-width:760px}.vw .cz-u{font-weight:700;overflow-wrap:anywhere}
.tm{height:100%;overflow:auto;padding:8px;font-size:13px;line-height:1.35}
.tm pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}.tm label{display:flex}.tm .ps{white-space:pre}
.tm input{flex:1;min-width:0;background:none;border:0;outline:0;color:inherit}
#toast{position:fixed;left:50%;bottom:calc(var(--bot) + 14px);transform:translateX(-50%);z-index:2000;background:#222d;color:#fff;font-size:13px;padding:8px 14px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .2s;max-width:90vw}
#toast.on{opacity:1}
:focus-visible{outline:2px dotted currentColor;outline-offset:-2px}
.expo .w{transition:transform .28s ease;pointer-events:auto}.expo .w *{pointer-events:none}
@media (max-width:720px){
  .w{left:0!important;width:100%!important;top:auto!important;bottom:0;height:66%!important}
  .w.max{top:0!important;height:100%!important}
  .w.fix:not(.max){left:50%!important;transform:translateX(-50%);width:min(var(--w),100%)!important;height:min(var(--h),100%)!important;bottom:auto;top:6%!important}
  .rz{display:none}
  .dk{flex-flow:row wrap;gap:4px}.dk .fi{width:76px}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

/* El gestor de ventanas. Sin dependencias; una sola vez por página. */
const WM = `
(function(){
var C=window.OS,D=document,on={},hooks=C.hooks={open:[],load:[],focus:[]};
C.on=on;
function $(s,r){return (r||D).querySelector(s)}
function $$(s,r){return [].slice.call((r||D).querySelectorAll(s))}
C.$=$;C.$$=$$;
var desk=$('#desk'),wins=$$('.w'),z=40,ws=1,cur=null,tip=0;
var small=matchMedia('(max-width:720px)'),coarse=matchMedia('(pointer:coarse)');
function id(w){return w.id.slice(2)}
function vis(w){return !w.hidden&&!w.classList.contains('minz')&&(w._ws||1)===ws}
function run(f,a,b){f.forEach(function(x){x(a,b)})}
function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('on')},2600)}
C.toast=toast;
function name(w){return $('.tb h2',w).textContent}
function sync(){
  $$('[data-pin]').forEach(function(b){var w=$('#w-'+b.dataset.pin);b.classList.toggle('run',!!w&&!w.hidden);b.classList.toggle('act',!!w&&w===cur)});
  $$('[data-tasks]').forEach(function(t){t.textContent='';wins.forEach(function(w){
    if(w.hidden||(w._ws||1)!==ws||$('[data-pin="'+id(w)+'"]'))return;
    var b=D.createElement('button');b.type='button';b.className='task'+(w===cur?' act':'');b.dataset.task=id(w);
    b.innerHTML='<svg class="i" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-'+w.dataset.icon+'"/></svg>';
    var s=D.createElement('span');s.textContent=name(w);b.appendChild(s);t.appendChild(b)})});
  $$('[data-active]').forEach(function(e){e.textContent=cur?name(cur):e.dataset.active});
}
function focus(w){
  cur=w;wins.forEach(function(x){x.classList.toggle('act',x===w)});
  if(w){w.style.zIndex=++z;if(w.dataset.path!=null)try{history.replaceState(null,'',C.base+(w.dataset.path?w.dataset.path+'/':''))}catch(e){}}
  sync();run(hooks.focus,w);
}
function top(){var v=wins.filter(vis).sort(function(a,b){return b.style.zIndex-a.style.zIndex});focus(v[0]||null)}
function load(w,doc,skip,keep){
  var t=$('#d-'+doc),v=$('[data-view]',w);if(!t||!v)return;
  if(!keep){v.innerHTML=t.innerHTML;v.scrollTop=0}w._doc=doc;
  if(w.dataset.tp)$('.tb h2',w).textContent=w.dataset.tp.replace('{}',t.dataset.name);
  var a=$('[data-addr]',w);if(a){var s='http://www.ivansantander.com/'+(t.dataset.dir?t.dataset.dir+'/':'')+doc.replace(/^(caso|proy)-/,'');if('value' in a)a.value=s;else a.textContent=s}
  if(!skip){w._h=(w._h||[]).slice(0,(w._i==null?-1:w._i)+1);w._h.push(doc);w._i=w._h.length-1}
  run(hooks.load,w,t);
}
function open(i,doc){
  var w=$('#w-'+i);if(!w)return;
  if(C.guard&&C.guard(i,doc))return;
  if(w.hidden){w._ws=ws;if(small.matches&&!w.classList.contains('fix'))w.classList.add('max')}
  if((w._ws||1)!==ws)go(w._ws||1);
  w.hidden=false;w.style.visibility='';w.classList.remove('minz','shade');
  if(doc)load(w,doc);focus(w);run(hooks.open,w);return w;
}
function close(w){if(!w)return;w.hidden=true;w.classList.remove('max','minz');top()}
function min(w){if(!w)return;w.classList.add('minz');top()}
function go(n){ws=n;$$('[data-ws]').forEach(function(b){b.classList.toggle('on',+b.dataset.ws===n)});wins.forEach(function(w){w.style.visibility=(w._ws||1)===n?'':'hidden'});top()}
C.open=open;C.close=close;C.go=go;C.load=load;C.focus=focus;C.vis=vis;C.wins=wins;C.small=small;
C.cur=function(){return cur};
function pops(k){$$('.pop.on').forEach(function(e){if(e!==k)e.classList.remove('on')});$$('[data-pop]').forEach(function(b){b.setAttribute('aria-expanded',!!k&&b.dataset.pop===k.id&&k.classList.contains('on'))})}
C.pops=pops;
function menus(k){$$('.mn.on').forEach(function(m){if(m!==k){m.classList.remove('on');m.firstElementChild.setAttribute('aria-expanded',false)}})}
function select(a){$$('.fi.sel').forEach(function(x){x.classList.remove('sel')});if(!a)return;a.classList.add('sel');
  var w=a.closest('.w');if(w)$$('[data-detail]',w).forEach(function(d){d.textContent='';var b=D.createElement('b');b.textContent=a.textContent;d.appendChild(b);d.appendChild(D.createElement('br'));d.appendChild(D.createTextNode(a.dataset.info||''))})}
C.expo=function(f){
  if(D.body.classList.contains('expo')&&f!==true){D.body.classList.remove('expo');wins.forEach(function(w){w.style.transform=''});return}
  var v=wins.filter(vis);if(!v.length)return;D.body.classList.add('expo');
  var r=desk.getBoundingClientRect(),n=Math.ceil(Math.sqrt(v.length)),m=Math.ceil(v.length/n),cw=r.width/n,ch=r.height/m;
  v.forEach(function(w,k){var b=w.getBoundingClientRect(),s=Math.min(.86,(cw-40)/b.width,(ch-40)/b.height),x=(k%n)*cw+cw/2,y=Math.floor(k/n)*ch+ch/2;
    w.style.transform='translate('+(x-(b.left-r.left)-b.width/2)+'px,'+(y-(b.top-r.top)-b.height/2)+'px) scale('+s+')'});
};
on.close=close;on.min=min;
on.max=function(w){w.classList.toggle('max');focus(w)};
on.shade=function(w){w.classList.toggle('shade')};
on.back=function(w){w.style.zIndex=Math.max(2,Math.min.apply(null,wins.filter(vis).map(function(x){return +x.style.zIndex}))-1);top()};
on.prev=function(w){if(w._i>0)load(w,w._h[--w._i],1);else toast('No hay página anterior')};
on.next=function(w){if(w._h&&w._i<w._h.length-1)load(w,w._h[++w._i],1);else toast('No hay página siguiente')};
on.expo=function(){C.expo()};
on.showdesk=function(){var v=wins.filter(vis);if(v.length)v.forEach(function(w){w.classList.add('minz')});else wins.forEach(function(w){if(!w.hidden)w.classList.remove('minz')});top()};
on.closeall=function(){wins.forEach(function(w){w.hidden=true});top()};
on.selall=function(w){var e=$('[data-view],.bd',w),r=D.createRange();r.selectNodeContents(e);var s=getSelection();s.removeAllRanges();s.addRange(r)};
on.copy=function(){var u=location.href;if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast('Dirección copiada')},function(){toast(u)});else toast(u)};
on.off=function(){var o=$('#off');if(o)o.hidden=!o.hidden};
D.addEventListener('click',function(e){
  if(D.body.classList.contains('expo')){var p=e.target.closest('.w');C.expo();if(p){e.preventDefault();focus(p);return}}
  var t=e.target,m=t.closest('[data-menu]'),b,a;
  if(m&&t.closest('button')===m.firstElementChild){var o=!m.classList.contains('on');menus();m.classList.toggle('on',o);m.firstElementChild.setAttribute('aria-expanded',o);return}
  menus();
  if((b=t.closest('[data-pop]'))){var q=$('#'+b.dataset.pop);q.classList.toggle('on');pops(q);if(q.classList.contains('on')){var s=$('[data-search]',q);if(s)s.focus({preventScroll:true})}return}
  if((b=t.closest('[data-task]'))){var w=$('#w-'+b.dataset.task);if(w===cur&&!w.classList.contains('minz'))min(w);else{w.classList.remove('minz');focus(w)}return}
  if((b=t.closest('[data-ws]'))){go(+b.dataset.ws);return}
  if((b=t.closest('[data-do]'))){e.preventDefault();var f=on[b.dataset.do];if(f)f(b.closest('.w')||cur,b,e);if(b.closest('.pop'))pops();return}
  a=t.closest('[data-open],.fi');
  if(a){
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    if(a.classList.contains('fi')&&!C.single&&e.detail===1&&!small.matches&&!coarse.matches){e.preventDefault();select(a);if(!tip){tip=setTimeout(function(){if(tip!==-1)toast('Haz doble clic para abrir')},700)}return}
    if(!a.dataset.open)return;
    e.preventDefault();
    var pin=a.dataset.pin&&$('#w-'+a.dataset.pin);
    if(pin&&pin===cur&&!pin.hidden){min(pin);return}
    pops();open(a.dataset.open,a.dataset.doc);return}
  if(!t.closest('.pop'))pops();
  if(!t.closest('.fi'))select();
});
D.addEventListener('dblclick',function(e){
  var a=e.target.closest('.fi');
  if(a&&!C.single&&!small.matches&&!coarse.matches){e.preventDefault();clearTimeout(tip);tip=-1;if(a.dataset.open)open(a.dataset.open,a.dataset.doc);else if(a.target)window.open(a.href,'_blank','noopener');else location.href=a.href;return}
  var t=e.target.closest('.tb');if(t&&!e.target.closest('button')&&!t.parentNode.classList.contains('fix'))on[C.dbl||'max'](t.parentNode);
});
D.addEventListener('mouseover',function(e){var m=e.target.closest('[data-menu]');if(m&&!m.classList.contains('on')&&$('.mn.on')&&m.parentNode===$('.mn.on').parentNode){menus();m.classList.add('on')}});
D.addEventListener('keydown',function(e){if(e.key==='Escape'){menus();pops();if(D.body.classList.contains('expo'))C.expo()}
  if(e.key===' '&&e.target.classList&&e.target.classList.contains('fi')){e.preventDefault();e.target.click()}});
/* El arrastre nativo de enlaces o texto cancelaría el de la ventana. */
D.addEventListener('dragstart',function(e){if(e.target.closest&&e.target.closest('.tb,.fi,.rz'))e.preventDefault()});
D.addEventListener('pointerdown',function(e){
  var w=e.target.closest('.w');if(!w||D.body.classList.contains('expo'))return;if(w!==cur&&!e.target.closest('[data-do]'))focus(w);
  if(small.matches||e.button)return;
  var tb=e.target.closest('.tb'),rz=e.target.closest('.rz');if(!(tb&&!e.target.closest('button'))&&!rz)return;
  var r=w.getBoundingClientRect(),k=desk.getBoundingClientRect(),x=e.clientX,y=e.clientY,mv=false;
  getSelection().removeAllRanges();
  function move(v){
    var dx=v.clientX-x,dy=v.clientY-y;if(!mv&&Math.abs(dx)+Math.abs(dy)<4)return;
    if(!mv&&tb&&w.classList.contains('max')){w.classList.remove('max');r=w.getBoundingClientRect();r={left:v.clientX-r.width/2,top:k.top,width:r.width,height:r.height}}
    mv=true;
    if(rz){w.style.width=Math.max(200,r.width+dx)+'px';w.style.height=Math.max(120,r.height+dy)+'px'}
    else{w.style.left=Math.max(60-r.width,Math.min(k.width-60,r.left-k.left+dx))+'px';w.style.top=Math.max(0,Math.min(k.height-24,r.top-k.top+dy))+'px';if(C.drag)C.drag(w,v)}
  }
  function up(v){removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(mv&&!rz&&C.drop)C.drop(w,v,k)}
  addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
});
var F={h12:{hour:'numeric',minute:'2-digit',hour12:true},h24:{hour:'2-digit',minute:'2-digit',hourCycle:'h23'},hms:{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'},dia:{weekday:'short',day:'numeric',month:'short'},corta:{day:'2-digit',month:'2-digit',year:'numeric'},larga:{weekday:'long',day:'numeric',month:'long'}};
function tick(){var n=new Date();$$('[data-clock]').forEach(function(e){e.textContent=n.toLocaleString('es-CO',F[e.dataset.clock])})}
tick();setInterval(tick,1000);
var all=$$('template[id^="d-"]').map(function(t){return {id:t.id.slice(2),n:t.dataset.name,t:t.dataset.title,i:t.dataset.info,d:t.dataset.dir,ic:t.dataset.icon,x:(t.dataset.name+' '+t.dataset.title+' '+t.dataset.info+' '+t.content.textContent).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}});
C.docs=all;
C.find=function(q){q=q.trim().toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');return q?all.filter(function(d){return d.x.indexOf(q)>=0}):[]};
D.addEventListener('input',function(e){
  if(!e.target.matches('[data-search]'))return;var box=e.target.closest('.pop')||e.target.closest('.w'),r=$('[data-results]',box),f=C.find(e.target.value);
  box.classList.toggle('finding',!!e.target.value.trim());r.textContent='';
  f.slice(0,9).forEach(function(d){var b=D.createElement('button');b.type='button';b.dataset.open=C.app||'visor';b.dataset.doc=d.id;b.innerHTML='<svg class="i" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-'+d.ic+'"/></svg>';var s=D.createElement('span');s.textContent=d.n;var g=D.createElement('small');g.textContent=d.i;s.appendChild(g);b.appendChild(s);r.appendChild(b)});
  if(!f.length&&e.target.value.trim())r.textContent='Sin resultados';
});
D.addEventListener('submit',function(e){var s=$('[data-search]',e.target);if(s){e.preventDefault();var f=$('[data-results] button',e.target.closest('.pop')||e.target.closest('.w'));if(f)f.click()}});

/* Casos completos: llegan una vez (ver _lector.mjs) y reemplazan el resumen de cada proyecto. */
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}
function down(h){return h.replace(/<(\\/?)h([2-5])/g,function(_,c,n){return '<'+c+'h'+(+n+1)})}
window.LECTOR.load().then(function(j){
  $$('template[id^="d-proy-"]').forEach(function(t){var i=t.id.slice(2),c=j.casos[i.slice(5)];if(!c)return;t.innerHTML=down(c.h);
    all.forEach(function(x){if(x.id===i)x.x=norm(t.dataset.name+' '+t.content.textContent)});
    wins.forEach(function(w){if(w._doc===i&&$('[data-view]',w))load(w,i,1)})})},function(){});
C.lector=function(k,d){
  var s=k.replace(/^caso-/,''),i=D.getElementById('d-proy-'+s)?'proy-'+s:D.getElementById('d-'+k)?k:'enlace';
  if(i==='enlace'){var t=$('#d-enlace');if(!t){t=D.createElement('template');t.id='d-enlace';t.dataset.dir='';t.dataset.icon='web';t.dataset.info='';D.body.appendChild(t)}
    t.dataset.name=t.dataset.title=d.t;t.innerHTML=down(d.h)}
  menus();pops();
  var b=wins.filter(function(w){return $('[data-view]',w)&&$('[data-addr]',w)})[0];
  if(C.nav)C.nav(i);else if(b)open(id(b),i);else if(cur&&!cur.hidden&&$('[data-view]',cur)){load(cur,i);focus(cur)}else open(C.app||'visor',i)};
D.addEventListener('click',function(e){var b=e.target.closest('[data-copia]');if(!b)return;var u=b.dataset.copia;if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast('Dirección copiada')},function(){toast(u)});else toast(u)});

/* Terminal: el portafolio como sistema de archivos. */
$$('[data-term]').forEach(function(T){
  var out=$('pre',T),f=$('form',T),inp=$('input',T),dir='',hist=[],hi=0,dos=C.term==='dos';
  function ps(){var p=C.ps||'$ ';$('.ps',T).textContent=p.replace('{}',dir?(dos?'\\\\'+dir.toUpperCase():(C.sep==null?'/':C.sep)+dir):'')}
  function say(t){out.appendChild(D.createTextNode(t+'\\n'))}
  function ls(d){if(!d)return all.map(function(x){return x.d}).filter(function(x,i,a){return x&&a.indexOf(x)===i}).map(function(x){return dos?x.toUpperCase().padEnd(16)+'<DIR>':x+(C.sep===''?' (dir)':'/')}).join('\\n');
    return all.filter(function(x){return x.d===d}).map(function(x){return x.id.replace(/^(caso|proy)-/,'').padEnd(18)+x.i}).join('\\n')}
  function get(n){n=(n||'').toLowerCase().replace(/^.*[\\/\\\\:]/,'').replace(/\\.\\w+$/,'');return all.filter(function(x){return x.id===n||x.id==='caso-'+n||x.id==='proy-'+n})[0]}
  function text(d){return [].map.call($('#d-'+d.id).content.querySelectorAll('h3,h4,p,li'),function(e){return (e.tagName==='LI'?' * ':e.tagName[0]==='H'?'\\n':'')+e.textContent.trim()}).join('\\n').trim()+'\\n'}
  var alias={dir:'ls',list:'ls',type:'cat',more:'cat',cls:'clear',endcli:'exit',start:'open',run:'open',assign:'ls',ver:'uname',version:'uname'};
  function exec(l){
    var a=l.trim().split(/\\s+/),c=(a[0]||'').toLowerCase(),x=a.slice(1).join(' ').replace(/["']/g,'');c=alias[c]||c;
    if(!c)return;
    if(C.cmd&&C.cmd[c]){var r=C.cmd[c](x,T);if(r)say(r);return}
    if(c==='help'||c==='?')say((dos?'DIR  CD  TYPE archivo  START archivo  CLS  VER  EXIT':C.sep===''?'list  cd  type archivo  run archivo  clear  endcli':'ls  cd  cat archivo  open archivo  whoami  clear  uname  exit')+'\\nPrueba: '+(dos?'CD TRABAJO':'cd trabajo'));
    else if(c==='ls')say(ls(x?x.toLowerCase().replace(/[\\/\\\\:]/g,''):dir)||'(vacío)');
    else if(c==='cd'){x=x.toLowerCase().replace(/[\\/\\\\:]+$/,'').replace(/^[\\/\\\\~]+/,'');if(!x||x==='..')dir='';else if(all.some(function(d){return d.d===x}))dir=x;else say('No existe el directorio: '+x)}
    else if(c==='cat'){var d=get(x);say(d?text(d):'No existe el archivo: '+(x||'(ninguno)'))}
    else if(c==='open'){var o=get(x);if(o)open(C.app||'visor',o.id);else say('No existe: '+x)}
    else if(c==='whoami')say(C.name);
    else if(c==='uname')say(C.uname||D.title);
    else if(c==='clear')out.textContent='';
    else if(c==='exit')close(T.closest('.w'));
    else say(C.nf?C.nf.replace('{}',a[0]):a[0]+': orden no encontrada. Escribe help.');
  }
  f.addEventListener('submit',function(e){e.preventDefault();var v=inp.value;say($('.ps',T).textContent+v);if(v.trim()){hist.push(v);hi=hist.length}inp.value='';exec(v);ps();T.scrollTop=T.scrollHeight});
  inp.addEventListener('keydown',function(e){if(e.key==='ArrowUp'&&hi>0){inp.value=hist[--hi];e.preventDefault()}else if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||''}
    else if(e.key==='Tab'&&inp.value){var p=inp.value.split(' '),l=p.pop().toLowerCase(),m=all.map(function(x){return x.id.replace(/^(caso|proy)-/,'')}).concat(['trabajo','sobre','proyectos','contacto']).filter(function(n){return n.indexOf(l)===0});if(l&&m.length){e.preventDefault();inp.value=p.concat(m[0]).join(' ')}}});
  T.addEventListener('click',function(){if(!String(getSelection()))inp.focus({preventScroll:true})});ps();
});
hooks.open.push(function(w){var t=$('[data-term] input',w);if(t&&!coarse.matches)t.focus({preventScroll:true})});
/* Estado inicial: el servidor ya dejó abiertas las ventanas de esta página. */
wins.forEach(function(w){if(w.dataset.doc0)load(w,w.dataset.doc0,0,1)});
if(small.matches&&location.pathname!==C.base)wins.forEach(function(w){if(!w.hidden&&!w.classList.contains('fix'))w.classList.add('max')});
var first=location.href;setTimeout(function(){top();try{history.replaceState(null,'',first)}catch(e){}},0);
})();
`;

/* ── Aplicaciones compartidas ──────────────────────────────────────────────── */

export const minesBody = `<div class="ms" data-mines><div class="mh"><output class="mc">010</output><button type="button" class="mf" aria-label="Juego nuevo">:)</button><output class="mt">000</output></div><div class="mg"></div></div>`;
export const MINES = `
(function(){var C=window.OS,M=document.querySelector('[data-mines]');if(!M)return;var g=M.querySelector('.mg'),c=M.querySelector('.mc'),t=M.querySelector('.mt'),f=M.querySelector('.mf'),N=9,B=10,cell,end,sec,iv,left;
function p3(n){return ('00'+Math.max(0,n)).slice(-3)}
function near(i){var r=[],x=i%N,y=(i-x)/N;for(var a=-1;a<2;a++)for(var b=-1;b<2;b++)if((a||b)&&x+a>=0&&x+a<N&&y+b>=0&&y+b<N)r.push((y+b)*N+x+a);return r}
function init(){clearInterval(iv);iv=0;sec=0;end=false;left=N*N-B;f.textContent=':)';c.textContent=p3(B);t.textContent='000';g.textContent='';cell=[];
for(var i=0;i<N*N;i++){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Casilla '+(i%N+1)+', '+(Math.floor(i/N)+1));b._i=i;g.appendChild(b);cell.push({b:b})}}
function lay(s){var k=0;while(k<B){var i=Math.floor(Math.random()*N*N);if(i!==s&&!cell[i].m){cell[i].m=1;k++}}iv=setInterval(function(){t.textContent=p3(++sec)},1000)}
function open(i){var q=[i];while(q.length){var k=q.pop(),o=cell[k];if(o.o||o.f)continue;o.o=1;o.b.className='op';if(o.m){end=true;clearInterval(iv);f.textContent='X(';cell.forEach(function(x){if(x.m){x.b.className='op bo';x.b.textContent='*'}});return}
var n=near(k).filter(function(j){return cell[j].m}).length;left--;if(n){o.b.textContent=n;o.b.dataset.n=n}else q=q.concat(near(k))}if(!left){end=true;clearInterval(iv);f.textContent='B)';C.toast('Ganaste en '+sec+' segundos')}}
function flag(i){var o=cell[i];if(o.o||end)return;o.f=!o.f;o.b.textContent=o.f?'P':'';o.b.classList.toggle('fl',o.f);c.textContent=p3(B-cell.filter(function(x){return x.f}).length)}
g.addEventListener('click',function(e){var b=e.target;if(b._i==null||end)return;if(e.shiftKey)return flag(b._i);if(!iv)lay(b._i);open(b._i)});
g.addEventListener('contextmenu',function(e){if(e.target._i!=null){e.preventDefault();flag(e.target._i)}});f.addEventListener('click',init);init()})();
`;
export const MINES_CSS = `
.ms{background:#c0c0c0;color:#000;padding:8px;border:3px outset #fff;height:100%;display:flex;flex-direction:column;align-items:center;gap:8px}
.mh{display:flex;justify-content:space-between;align-items:center;width:204px;border:2px inset #fff;padding:4px 6px}
.mh output{background:#000;color:#f00;font:700 20px/1 "Courier New",monospace;padding:2px 3px}
.mf{width:30px;height:28px;background:#ff0;border:2px outset #fff;font:700 13px monospace}
.mg{display:grid;grid-template-columns:repeat(9,22px);border:3px inset #fff}
.mg button{width:22px;height:22px;background:#c0c0c0;border:2px outset #fff;font:700 14px/1 "Courier New",monospace;padding:0}
.mg .op{border:1px solid #999}.mg .bo{background:#f55}.mg .fl{color:#d00}
.mg [data-n="1"]{color:#00f}.mg [data-n="2"]{color:#080}.mg [data-n="3"]{color:#e00}.mg [data-n="4"]{color:#008}.mg [data-n="5"]{color:#800}
`;

/** Conversación guiada (Messenger, correo…): el visitante elige y el sistema responde. */
export const chatBody = (/** @type {Portfolio} */ p) => `<div class="ch"><div class="cl" data-log aria-live="polite"><p><b>${esc(p.profile.name)} dice:</b><br>${esc(p.copy.contactHeading)} ${esc(p.copy.contactBody)}</p></div>
<div class="cq"><button type="button" data-do="ask" data-a="${esc(p.facts[0].v)}.">¿En qué andas ahora?</button><button type="button" data-do="ask" data-a="${esc(p.stackGroups[0].items.join(', '))}.">¿Con qué trabajas?</button><button type="button" data-do="ask" data-a="${esc(p.profile.location)}.">¿Dónde estás?</button></div>
<p class="cn">Respuestas automáticas. Para hablar de verdad: <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> o <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>.</p></div>`;
export const CHAT = `
(function(){var C=window.OS;C.on.ask=function(w,b){var l=C.$('[data-log]',w);function add(n,t){var p=document.createElement('p'),s=document.createElement('b');s.textContent=n+' dice:';p.appendChild(s);p.appendChild(document.createElement('br'));p.appendChild(document.createTextNode(t));l.appendChild(p);l.scrollTop=l.scrollHeight}
b.disabled=true;add('Tú',b.textContent);setTimeout(function(){add(C.name,b.dataset.a)},700)}})();
`;
export const CHAT_CSS = `
.ch{height:100%;display:flex;flex-direction:column;gap:8px;padding:10px}.cl{flex:1;overflow:auto;background:#fff;color:#111;border:1px solid #8aa0c0;padding:8px}.cl p{margin-bottom:8px}
.cq{display:flex;flex-wrap:wrap;gap:6px}.cq button{padding:4px 10px;border:1px solid #8aa0c0;background:#f4f7fc;color:#123;border-radius:3px}.cq button:disabled{opacity:.45}.cn{font-size:.92em}
`;
