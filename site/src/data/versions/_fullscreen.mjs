// @ts-check
/**
 * Botón de pantalla completa de `/versions/`. El build lo añade a la portada, a
 * cada versión y al juego.
 *
 * El navegador sale de pantalla completa al cambiar de documento. Para que dure
 * mientras se navega, la página se abre dentro de un marco a pantalla completa y
 * al salir (botón o Esc) la pestaña queda en la última página visitada. Los
 * escritorios de `_desktop.mjs` y el juego son un solo documento: se amplían sin marco, para
 * no perder las ventanas abiertas.
 *
 * En iPhone no existe la API para páginas: ahí el botón no aparece. Cada versión
 * puede moverlo con `--fsr` (derecha) y `--fsb` (abajo).
 */
export const FULLSCREEN = `<style>
#fs{position:fixed;right:var(--fsr,12px);bottom:var(--fsb,56px);z-index:1500;width:38px;height:38px;padding:9px;margin:0;border:1px solid #ffffff80;border-radius:8px;background:#000000a6;color:#fff;cursor:pointer;opacity:.6;transition:opacity .15s;box-shadow:none;line-height:0;min-width:0}
#fs:hover,#fs:focus-visible{opacity:1}#fs[hidden]{display:none}#fs svg{width:100%;height:100%;display:block}
#fsm{position:fixed;inset:0;z-index:99999;background:#000}#fsm iframe{width:100%;height:100%;border:0;display:block}
</style>
<button type="button" id="fs" hidden></button>
<script>
(function(){
  var D=document,b=D.getElementById('fs'),up=null,host,ctx=[];
  try{if(parent!==window&&parent.document.getElementById('fsm'))up=parent.document}catch(e){}
  if(!up&&!D.fullscreenEnabled)return;
  function paint(on){
    b.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="'+(on?'M7 1v6H1M13 1v6h6M7 19v-6H1M13 19v-6h6':'M1 7V1h6M19 7V1h-6M1 13v6h6M19 13v6h-6')+'"/></svg>';
    b.title=on?'Salir de pantalla completa (Esc)':'Pantalla completa';b.setAttribute('aria-label',b.title);
  }
  paint(!!up);b.hidden=false;
  if(up){b.addEventListener('click',function(e){e.stopPropagation();up.exitFullscreen()});return}
  /* La música de esta página se pausa mientras se ve la del marco. */
  ['AudioContext','webkitAudioContext'].forEach(function(n){var A=window[n];if(A)window[n]=function(){var c=new A();ctx.push(c);return c}});
  b.addEventListener('click',function(e){
    e.stopPropagation();
    if(D.fullscreenElement){D.exitFullscreen();return}
    if(window.OS){D.documentElement.requestFullscreen().catch(function(){});return}
    host=D.createElement('div');host.id='fsm';var f=D.createElement('iframe');f.title=D.title;f.allow='fullscreen; autoplay';host.appendChild(f);D.body.appendChild(host);
    host.requestFullscreen().then(function(){ctx.forEach(function(c){c.suspend()});f.src=location.href;f.addEventListener('load',function(){f.contentWindow.focus()})},function(){host.remove();host=null});
  });
  D.addEventListener('fullscreenchange',function(){
    var on=!!D.fullscreenElement;if(!host){paint(on);return}
    if(on)return;
    var u='';try{u=host.firstChild.contentWindow.location.href}catch(e){}
    host.remove();host=null;
    if(/^http/.test(u)&&u!==location.href)location.href=u;else{ctx.forEach(function(c){c.resume()});b.focus()}
  });
})();
</script>`;
