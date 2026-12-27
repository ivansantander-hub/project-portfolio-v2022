// @ts-check
/** Piezas de cliente que comparten los sitios interactivos: DOM, memoria local, avisos y editor de HTML. */

/** `K`: utilidades mínimas. `K.mem(clave, defecto)` lee; `K.mem(clave, null, valor)` guarda. */
export const kit = (/** @type {string} */ slug) => `<div id="kt" role="status"></div><style>[hidden]{display:none!important}#kt{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:900;background:#111e;color:#fff;font:13px/1.4 Verdana,Arial,sans-serif;padding:9px 15px;border-radius:5px;opacity:0;pointer-events:none;transition:opacity .2s;max-width:88vw}#kt.on{opacity:1}</style>
<script>
var K=(function(){var P='${slug}-';
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function mem(k,d,v){try{if(arguments.length>2){localStorage.setItem(P+k,JSON.stringify(v));return v}var x=localStorage.getItem(P+k);return x==null?d:JSON.parse(x)}catch(e){return arguments.length>2?v:d}}
function toast(t){var e=$('#kt');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('on')},2800)}
function on(a,f){document.addEventListener('click',function(e){var b=e.target.closest('[data-'+a+']');if(b){if(b.tagName==='A')e.preventDefault();f(b,b.getAttribute('data-'+a),e)}})}
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}
return {$:$,$$:$$,el:el,mem:mem,toast:toast,on:on,norm:norm}})();
</script>`;

/**
 * Editor de HTML del perfil, como en MySpace y hi5, sin riesgo:
 *  - el código se pinta en un marco `sandbox` SIN permiso de scripts ni formularios
 *    y con una CSP que solo deja estilos e imágenes;
 *  - se guarda únicamente en el navegador de quien lo escribe: nadie más lo ve.
 * El marcado debe traer: textarea[data-code], iframe[data-frame] y los botones data-ed.
 */
export const EDITOR = `
(function(){var ta=K.$('[data-code]'),fr=K.$('[data-frame]');if(!fr)return;var base=JSON.parse(K.$('#ed-base').textContent),SK=base.skins,t;
var CSP="default-src 'none'; img-src https: data: "+location.origin+"; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:";
fr.setAttribute('sandbox','allow-same-origin allow-popups allow-popups-to-escape-sandbox');
function size(){try{var d=fr.contentDocument;fr.style.height=Math.min(6000,Math.max(420,d.documentElement.scrollHeight,d.body?d.body.scrollHeight:0))+'px'}catch(e){}}
function show(code){fr.srcdoc='<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="Content-Security-Policy" content="'+CSP+'"><base target="_blank"><style>'+base.css+'</style></head><body>'+code+'</body></html>'}
fr.addEventListener('load',function(){size();setTimeout(size,500);try{fr.contentDocument.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;e.preventDefault();var h=a.getAttribute('href');if(h[0]!=='#'&&a.origin===location.origin&&/^\\/versions\\//.test(a.pathname))location.href=a.href;else window.open(h)})}catch(e){}});
addEventListener('resize',size);
var cur=K.mem('html',null)||base.html;ta.value=cur;show(cur);
ta.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){show(ta.value)},250)});
function put(s){var i=ta.selectionStart==null?ta.value.length:ta.selectionStart;ta.value=ta.value.slice(0,i)+s+ta.value.slice(ta.selectionEnd||i);ta.dispatchEvent(new Event('input'));ta.focus()}
K.on('ed',function(b,v){
  if(v==='open'){var p=K.$('[data-panel]');p.hidden=!p.hidden;K.$$('[data-ed=open]').forEach(function(x){x.setAttribute('aria-expanded',!p.hidden)});if(!p.hidden){p.scrollIntoView({block:'nearest'});ta.focus({preventScroll:true})}size()}
  else if(v==='save'){K.mem('html',null,ta.value);K.toast('Guardado en este navegador. Solo lo ves tú.')}
  else if(v==='reset'){K.mem('html',null,null);ta.value=base.html;show(base.html);K.toast('Perfil original de vuelta')}
  else if(v==='copy'){if(navigator.clipboard)navigator.clipboard.writeText(ta.value);K.toast('Código copiado')}
  else if(v.indexOf('skin:')===0){var c=ta.value.replace(/<style data-skin>[\\s\\S]*?<\\/style>\\n?/,'');ta.value=(SK[v.slice(5)]?'<style data-skin>\\n'+SK[v.slice(5)]+'\\n</style>\\n':'')+c;show(ta.value);K.toast('Tema puesto: '+b.textContent.trim())}
  else if(v.indexOf('ins:')===0)put(base.ins[v.slice(4)]);
});})();
`;
export const EDITOR_CSS = `
.edp{background:#fffbe6;border:2px dashed #d9a400;padding:10px;margin:0 0 10px;color:#222;font:12px/1.45 Verdana,Arial,sans-serif}.edp h2{font-size:14px;margin:0 0 5px}.edp textarea{width:100%;height:230px;font:12px/1.45 "Courier New",monospace;border:1px solid #888;padding:6px;resize:vertical;background:#fff;color:#111}.edp .r{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0;align-items:center}.edp button{font:11px Verdana,Arial,sans-serif;padding:4px 9px;border:1px solid #888;background:linear-gradient(#fff,#ddd);color:#222;cursor:pointer;border-radius:3px}.edp button.p{background:linear-gradient(#ffb23e,#f07800);color:#fff;font-weight:700;border-color:#b85a00}
iframe[data-frame]{width:100%;border:0;display:block;min-height:420px;background:#fff}
`;
/** Panel del editor. `skins` e `ins`: [clave, rótulo]. */
export const editorPanel = (/** @type {string} */ title, /** @type {string[][]} */ skins, /** @type {string[][]} */ ins) => `<section class="edp" data-panel hidden aria-label="Editor de HTML"><h2>${title}</h2><p>Cambia lo que quieras: HTML y CSS. Se ve al instante, se guarda solo en tu navegador y los scripts no corren.</p>
<div class="r"><b>Temas:</b>${skins.map(([k, l]) => `<button type="button" data-ed="skin:${k}">${l}</button>`).join('')}</div>
<textarea data-code aria-label="Código HTML del perfil" spellcheck="false"></textarea>
<div class="r"><b>Insertar:</b>${ins.map(([k, l]) => `<button type="button" data-ed="ins:${k}">${l}</button>`).join('')}</div>
<div class="r"><button type="button" class="p" data-ed="save">Guardar cambios</button><button type="button" data-ed="copy">Copiar código</button><button type="button" data-ed="reset">Volver al original</button><button type="button" data-ed="open">Cerrar editor</button></div></section>`;
export const editorData = (/** @type {unknown} */ o) => `<script type="application/json" id="ed-base">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
