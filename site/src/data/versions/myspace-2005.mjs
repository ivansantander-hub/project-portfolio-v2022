// @ts-check
/**
 * «MySpace» (2005). Lo que la hizo única: canción de perfil, Top 8 que rompía
 * amistades, y CSS pegado en «About Me». Las canciones están en `_songs.mjs` y
 * suenan con el reproductor de YouTube; el visitante puede pegar su propio enlace.
 * Fuentes: Wikipedia, «Myspace» (lanzada en agosto de 2003; News Corporation la
 * compró en 2005). El amigo por defecto era Tom; aquí es un personaje inventado.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';
import { kit, EDITOR, EDITOR_CSS, editorPanel, editorData } from './_kit.mjs';
import { SONGS } from './_songs.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} P */
const BASE = '/versions/myspace-2005/';
const url = (/** @type {string} */ x) => (x ? `${BASE}${x}/` : BASE);
const GENRES = [...new Set(SONGS.map(s => s.g))];

const PCSS = `*{box-sizing:border-box}body{margin:0;padding:8px;font:11px/1.45 Verdana,Arial,sans-serif;color:#000;background:#fff}a{color:#039}.ext{border:1px solid #6698cb;text-align:center;font-weight:700;font-size:14px;padding:12px;margin-bottom:12px}.caja{border:1px solid #6698cb;margin-bottom:12px}.caja h2{margin:0;font-size:12px;padding:4px 7px;background:#fc9;color:#f60}.caja .in{padding:7px}table{width:100%;border-spacing:2px;border-collapse:separate}td{background:#d5e8fb;padding:5px;vertical-align:top}td:first-child{background:#b1d0f0;color:#336699;font-weight:700;width:30%}`;
const SKINS = {
  emo: `body{background:#000 repeating-linear-gradient(45deg,#111 0 10px,#000 10px 20px);color:#ddd}
.caja,.ext{border:2px solid #f06;background:#111d}.caja h2{background:#f06;color:#000}
td{background:#222}td:first-child{background:#400020;color:#ff6fa5}a{color:#ff6fa5}`,
  banda: `body{background:#2a1a08 radial-gradient(#5a3a14,#140b02);color:#ffe9c4;font-family:Georgia,serif}
.caja,.ext{border:3px double #d8a23c;background:#3a250dcc}.caja h2{background:#8a1c1c;color:#ffe08a;text-align:center;letter-spacing:2px}
td{background:#4a3012}td:first-child{background:#6a1616;color:#ffd97a}a{color:#ffd97a}`,
  rap: `body{background:#c9c9c9 repeating-linear-gradient(0deg,#0001 0 2px,transparent 2px 5px);color:#111;font-family:Impact,"Arial Narrow",sans-serif;font-size:14px}
.caja,.ext{border:4px solid #111;background:#fff;box-shadow:6px 6px #e8b400}.caja h2{background:#111;color:#ffd400;text-transform:uppercase}
td{background:#eee}td:first-child{background:#ffd400;color:#111}`,
  tumbado: `body{background:linear-gradient(#0e0a2a,#5b1a6e 60%,#ff7a3c);color:#fff}
.caja,.ext{border:1px solid #ffffff55;background:#0006;border-radius:12px;overflow:hidden}.caja h2{background:#fff2;color:#ffd9b0}
td{background:#fff1}td:first-child{background:#fff2;color:#ffb27a}a{color:#ffcf9e}`,
};
const INS = {
  marq: '\n<marquee behavior="alternate"><b>Gracias por el add!!</b></marquee>\n',
  bold: '\n<h1 style="font:900 34px Impact;color:#f60;text-align:center">MI ESPACIO</h1>\n',
  tran: '\n<style>table,td,.caja{background:transparent!important}</style>\n',
  cur: '\n<style>*{cursor:crosshair!important}a:hover{background:#ff0;letter-spacing:3px}</style>\n',
};
const profile = (/** @type {P} */ p) => `<div class="ext">${esc(p.profile.name)} está en tu red extendida</div>
<div class="caja"><h2>Blurbs de ${esc(p.profile.name)}</h2><div class="in">
  <p><b style="color:#f60">Sobre mí:</b></p>
  <p>${esc(p.profile.lead)}</p>
  <p><b style="color:#f60">A quién me gustaría conocer:</b></p>
  <p>${esc(p.copy.contactBody)}</p>
</div></div>
<div class="caja"><h2>Intereses de ${esc(p.profile.name)}</h2><div class="in"><table>
  <tr><td>General</td><td>${esc(p.hobbies.map(h => h.title).join(', '))}</td></tr>
  <tr><td>Música</td><td>${esc(GENRES.join(', '))}</td></tr>
${p.stackGroups.map(g => `  <tr><td>${esc(g.label)}</td><td>${esc(g.items.join(', '))}</td></tr>`).join('\n')}
</table></div></div>
<div class="caja"><h2>Detalles</h2><div class="in"><table>
${p.facts.map(f => `  <tr><td>${esc(f.k)}</td><td>${esc(f.v)}</td></tr>`).join('\n')}
${p.numbers.map(n => `  <tr><td>${esc(n.value)}</td><td>${esc(n.label)}</td></tr>`).join('\n')}
</table></div></div>`;

const STYLE = `<style>${EDITOR_CSS}
*{box-sizing:border-box}body{margin:0;background:#e5e5e5;font:11px/1.45 Verdana,Arial,sans-serif;color:#000}a{color:#039}
.pg{max-width:820px;margin:0 auto;background:#fff}.hd{background:#039;color:#fff;display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:8px 12px}.lg{font:700 24px/1 Arial,sans-serif;color:#fff;text-decoration:none;letter-spacing:-1px}.lg small{display:block;font:11px Arial;letter-spacing:0}.hd form{margin-left:auto;display:flex;gap:4px;align-items:center}.hd input{border:1px solid #fff;padding:3px 5px;font:11px Verdana;width:150px}
.nv{background:#6698cb;display:flex;flex-wrap:wrap}.nv a{color:#fff;text-decoration:none;padding:5px 11px;font-weight:700}.nv a:hover,.nv a[aria-current]{background:#036}
button{font:11px Verdana,Arial,sans-serif;cursor:pointer;border:1px solid #888;background:linear-gradient(#fff,#ddd);padding:3px 9px;color:#111}
main{padding:10px;display:grid;grid-template-columns:300px 1fr;gap:14px}main.one{display:block}main>*{min-width:0}h1{font-size:16px;margin:0 0 6px}
.ph{display:flex;gap:10px;margin-bottom:10px}.pic{width:150px;height:150px;background:linear-gradient(135deg,#6698cb,#036);color:#fff;font:700 60px/150px Arial;text-align:center;flex:none}.on{color:#0a0;font-weight:700}
.bl{border:1px solid #6698cb;margin-bottom:12px}.bl>h2{margin:0;background:#6698cb;color:#fff;font-size:11px;padding:4px 7px}.bl>div{padding:7px}.or{border:0}.or>h2{background:#fc9;color:#f60;font-size:12px}
.ct{display:grid;grid-template-columns:1fr 1fr;gap:4px}.ct>*{border:0;background:none;color:#039;text-align:left;font-weight:700;padding:4px;text-decoration:none}.ct>*:hover{background:#ffe5c7}
.pl{background:#1b1b1b;color:#eee;border:2px solid #444;border-radius:5px;padding:8px}.pl .sc{background:#0a1f0a;color:#6f6;font:12px "Courier New",monospace;padding:6px 8px;border:1px inset #555;overflow:hidden;white-space:nowrap}.pl .gs,.pl .tr{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.pl button{background:linear-gradient(#666,#333);color:#fff;border-color:#222}.pl button[aria-pressed=true]{background:#f60}.pl ol{margin:6px 0;padding-left:22px}.pl ol button{background:none;border:0;color:#9cf;text-align:left;padding:3px 0}.pl ol button[aria-pressed=true]{color:#fd4;background:none;font-weight:700}.pl .vd{aspect-ratio:16/9;background:#000;display:grid;place-items:center;text-align:center}.pl iframe{width:100%;height:100%;border:0}.pl form{display:flex;gap:4px;margin-top:6px}.pl input{flex:1;min-width:0;font:11px Verdana;padding:4px}
.t8{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;list-style:none;margin:8px 0;padding:0}.t8 li{text-align:center;touch-action:none;user-select:none;cursor:grab}.t8 li.dg{opacity:.4;outline:2px dashed #f60}.t8 .av{display:grid;place-items:center;aspect-ratio:1;color:#fff;font:700 21px Arial;margin-top:3px}.t8 a{font-weight:700;overflow-wrap:anywhere}.t8 .mv{display:flex;justify-content:center;gap:3px;margin-top:3px}.t8 .mv button{padding:0 7px}
.cm{list-style:none;margin:0;padding:0}.cm li{display:grid;grid-template-columns:120px 1fr;gap:3px}.cm li>*{background:#fce6cf;padding:8px;margin-bottom:3px;text-align:center;overflow-wrap:anywhere}.cm li>:last-child{text-align:left;background:#f9d6b4}
textarea{width:100%;font:11px Verdana;padding:5px}.sh{border-bottom:1px solid #6698cb;padding:10px 0;display:grid;grid-template-columns:210px 1fr;gap:12px}.sh .shot{max-width:100%;height:auto}.phones{display:flex;gap:4px}.phones .shot{max-width:32%}
.ft{text-align:center;color:#555;padding:12px;border-top:1px solid #ccc}
@media (max-width:720px){main{grid-template-columns:1fr}.hd form{margin:0;width:100%}.hd input{flex:1}.cm li{grid-template-columns:86px 1fr}.sh{grid-template-columns:1fr}.pic{width:110px;height:110px;line-height:110px}}
</style>`;
const page = (/** @type {string} */ at, /** @type {string} */ body, one = true) => `${STYLE}<div class="pg"><header class="hd"><a class="lg" href="${BASE}">myspace<small>un lugar para amigos</small></a><form data-find role="search"><label for="q">Buscar</label><input id="q" name="q"><button>Ir</button></form></header>
<nav class="nv" aria-label="Secciones">${[['', 'Inicio'], ['trabajo', 'Fotos'], ['proyectos', 'Videos y grupos'], ['sobre', 'Blog'], ['contacto', 'Mensajes']].map(([k, l]) => `<a href="${url(k)}"${k === at ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<a href="/versions/">Salir</a></nav>
<main${one ? ' class="one"' : ''}>${body}</main><footer class="ft">Recreación de MySpace (2005), sin relación con la marca. La música suena desde YouTube solo si le das play. Lo que escribas se queda en tu navegador. <a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer></div>${kit('myspace')}
<script>K.$('[data-find]').addEventListener('submit',function(e){e.preventDefault();var q=K.norm(this.q.value.trim());if(!q){K.toast('¿A quién buscas?');this.q.focus();return}
var m=[['trabajo','trabajo caso foto learup be4care qr irocket be4tech'],['proyectos','proyecto grupo video kinora astro super mark modo megabyte talonaria english eco scrum blog plataforma avatar'],['sobre','blog trayectoria cogentech cielum newo stack react python lidero docker'],['contacto','mensaje contacto linkedin github']].filter(function(x){return x[1].split(' ').some(function(w){return w.indexOf(q)>=0||q.indexOf(w)>=0})})[0];if(m)location.href='${BASE}'+m[0]+'/';else K.toast('0 resultados. Seguro es que tiene el perfil privado.')});</script>`;

export default {
  slug: 'myspace-2005',
  title: 'MySpace (2005) — Iván Santander',
  pages(/** @type {P} */ p) {
    const n = p.profile.name;
    const top = [['Tomás', url('contacto'), '#8a8a8a'], ...p.projects.slice(0, 7).map((x, i) => [x.short, projectUrl(x), `hsl(${i * 51 + 10} 55% 42%)`])];
    const home = `<div><h1>${esc(n)}</h1><div class="ph"><div class="pic">IS</div><div><p>"${esc(p.profile.statement)}"</p><p>${esc(p.profile.locationShort)}</p><p class="on">¡En línea!</p><p>Ánimo: <button type="button" data-mood>productivo</button></p></div></div>
<section class="bl"><h2>Contactar a ${esc(n)}</h2><div class="ct"><a href="${url('contacto')}">Enviar mensaje</a><button type="button" data-add>Agregar a amigos</button><button type="button" data-fav>Agregar a favoritos</button><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><button type="button" data-ed="open" aria-expanded="false">Editar perfil (HTML)</button></div></section>
<section class="pl" aria-label="Canción del perfil"><div class="sc" data-sc>Elige una canción</div><div class="vd" data-vd><button type="button" data-play>&#9658; Reproducir</button></div><div class="tr"><button type="button" data-step="-1">Anterior</button><button type="button" data-step="1">Siguiente</button><button type="button" data-stop>Parar</button><button type="button" data-rnd>Al azar</button></div>
<div class="gs" role="group" aria-label="Género">${GENRES.map(g => `<button type="button" data-g="${g}">${g}</button>`).join('')}</div><ol data-ls></ol><form data-yt><input name="u" aria-label="Enlace de YouTube" placeholder="Pega un enlace de YouTube"><button>Poner</button></form></section></div>
<div>${editorPanel('Edita tu MySpace', [['', 'Original'], ['rap', 'Rap'], ['tumbado', 'Tumbado'], ['banda', 'Ranchero'], ['emo', 'Emo']], [['marq', 'Marquesina'], ['bold', 'Título enorme'], ['tran', 'Tablas transparentes'], ['cur', 'Cursor en cruz']])}
<iframe data-frame title="Perfil de ${esc(n)}"></iframe>
<section class="bl or"><h2>Espacio de amigos de ${esc(n)}</h2><div><p><b>${esc(n)} tiene <span style="color:#c00">${p.projects.length + 1}</span> amigos.</b> Arrastra para cambiar tu Top 8 (y perder amistades).</p><ol class="t8" data-t8>${top.map(([l, h, c]) => `<li data-id="${esc(l)}"><a href="${h}" draggable="false">${esc(l)}</a><span class="av" style="background:${c}">${esc(l[0].toUpperCase())}</span><span class="mv"><button type="button" data-mv="-1" aria-label="Subir a ${esc(l)}">&#9668;</button><button type="button" data-mv="1" aria-label="Bajar a ${esc(l)}">&#9658;</button></span></li>`).join('')}</ol></div></section>
<section class="bl or"><h2>Comentarios de amigos</h2><div><ul class="cm" data-cm></ul><form data-cf><textarea name="t" rows="2" maxlength="200" aria-label="Comentario" placeholder="Gracias por el add!"></textarea><button>Comentar</button></form></div></section></div>
${editorData({ html: profile(p), css: PCSS, skins: SKINS, ins: INS })}<script type="application/json" id="songs">${JSON.stringify(SONGS)}</script>`;
    const homeJs = `<script>${EDITOR}(function(){var S=JSON.parse(K.$('#songs').textContent),i=0,g=K.mem('genero','Rap'),own=K.mem('mia',null),vd=K.$('[data-vd]'),sc=K.$('[data-sc]'),ls=K.$('[data-ls]'),playing=false,PB=vd.innerHTML;
function L(){return S.filter(function(s){return s.g===g})}
function cur(){return own||L()[i]}
function dr(){ls.textContent='';if(own){var o=K.el('li'),ob=K.el('button','','Tu canción');ob.type='button';ob.setAttribute('aria-pressed',true);ob.dataset.own='1';o.appendChild(ob);ls.appendChild(o)}L().forEach(function(s,k){var li=K.el('li'),b=K.el('button','',s.a+' - '+s.t);b.type='button';b.dataset.s=k;b.setAttribute('aria-pressed',!own&&k===i);li.appendChild(b);ls.appendChild(li)});
K.$$('[data-g]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===g)});var c=cur();sc.textContent=(playing?'\\u25BA ':'|| ')+(c.t?c.a+' - '+c.t:'Tu canción')}
function play(){var c=cur(),f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+c.id+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; fullscreen';f.title='Reproductor de YouTube: '+(c.t||'tu canción');f.referrerPolicy='strict-origin-when-cross-origin';vd.textContent='';vd.appendChild(f);playing=true;dr()}
function stop(){vd.innerHTML=PB;playing=false;dr()}
K.on('play',play);K.on('stop',function(){if(!playing)K.toast('Ya está en silencio');stop()});
K.on('step',function(b,d){own=null;var n=L().length;i=(i+ +d+n)%n;playing?play():dr();if(!playing)K.toast(cur().a+' - '+cur().t)});
K.on('rnd',function(){own=null;var s=S[Math.floor(Math.random()*S.length)];g=s.g;i=L().indexOf(s);play()});
K.on('g',function(b,v){g=v;i=0;own=null;K.mem('genero',0,g);if(playing)play();else dr()});K.on('s',function(b,k){own=null;i=+k;play()});K.on('own',play);
K.$('[data-yt]').addEventListener('submit',function(e){e.preventDefault();var m=this.u.value.match(/(?:v=|youtu\\.be\\/|embed\\/|shorts\\/)([\\w-]{11})/);if(!m){K.toast('Ese enlace no parece de YouTube');this.u.focus();return}own={id:m[1]};K.mem('mia',0,own);this.u.value='';play();K.toast('Es tu canción de perfil')});dr();
var M=['productivo','con sueño','inspirado','caffeinado','en modo ranchero','compilando','nostálgico'],mi=0;K.on('mood',function(b){mi=(mi+1)%M.length;b.textContent=M[mi]});
K.on('add',function(b){var y=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',y);b.textContent=y?'Solicitud enviada':'Agregar a amigos';K.toast(y?'Tomás aprobó tu solicitud. Tomás aprueba a todo el mundo.':'Solicitud cancelada')});
K.on('fav',function(b){var y=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',y);b.textContent=y?'En tus favoritos':'Agregar a favoritos'});
var t=K.$('[data-t8]'),o=K.mem('top8',[]);o.forEach(function(id){var l=[].filter.call(t.children,function(x){return x.dataset.id===id})[0];if(l)t.appendChild(l)});function sv(){K.mem('top8',0,[].map.call(t.children,function(x){return x.dataset.id}))}
K.on('mv',function(b,d){var l=b.closest('li'),s=+d<0?l.previousElementSibling:l.nextElementSibling;if(!s){t.insertBefore(l,+d<0?null:t.firstChild)}else t.insertBefore(l,+d<0?s:s.nextSibling);sv();K.toast(l.dataset.id+' quedó de número '+([].indexOf.call(t.children,l)+1))});
t.addEventListener('pointerdown',function(e){var l=e.target.closest('li');if(!l||e.target.closest('button,a'))return;l.classList.add('dg');function mv(v){var x=document.elementFromPoint(v.clientX,v.clientY),q=x&&x.closest('[data-t8] li');if(q&&q!==l){var a=[].indexOf.call(t.children,l),z=[].indexOf.call(t.children,q);t.insertBefore(l,a<z?q.nextSibling:q)}}function up(){l.classList.remove('dg');removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);sv()}addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
var C=K.mem('coment',[]),F=[['Tomás','Gracias por el add! Soy el amigo de todos, aunque nadie me agregó.'],['~*Leidy*~','kien puso esa cancion?? me encantaaa'],['DJ Fercho','firma mi perfil, tengo mixtape nuevo']],cl=K.$('[data-cm]');
function dc(){cl.textContent='';C.map(function(x,k){return ['Tú',x,k]}).concat(F).forEach(function(x){var li=K.el('li'),a=K.el('b','',x[0]),d=K.el('div','',x[1]);if(x[2]!=null){var b=K.el('button','','Borrar');b.type='button';b.dataset.dc=x[2];d.appendChild(document.createElement('br'));d.appendChild(b)}li.appendChild(a);li.appendChild(d);cl.appendChild(li)})}dc();
K.$('[data-cf]').addEventListener('submit',function(e){e.preventDefault();var v=this.t.value.trim();if(!v){K.toast('Escribe un comentario');this.t.focus();return}C.unshift(v);C=C.slice(0,20);K.mem('coment',0,C);this.t.value='';dc()});K.on('dc',function(b,k){C.splice(+k,1);K.mem('coment',0,C);dc()})})();</script>`;
    const fotos = `<h1>Fotos: ${esc(p.copy.casesTitle)}</h1><p>${esc(p.copy.casesIntro)}</p>${p.cases.map(c => `<section class="sh"><div>${shotImg(c.media)}</div><div><h2>${esc(c.name)}</h2><p><b>${esc(c.meta)}</b></p><p>${esc(c.description)}</p><p>${esc(c.stack.join(', '))}</p>${c.link ? `<p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a></p>` : ''}<p>Calificación: <span data-rt="${c.slug}">${[1, 2, 3, 4, 5].map(k => `<button type="button" data-star="${k}" aria-label="${k} de 5">&#9734;</button>`).join('')}</span></p></div></section>`).join('')}`;
    const fotosJs = `<script>(function(){var r=K.mem('estrellas',{});function dr(){K.$$('[data-rt]').forEach(function(s){K.$$('button',s).forEach(function(b,i){b.textContent=i<(r[s.dataset.rt]||0)?'\\u2605':'\\u2606'})})}K.on('star',function(b,k){var s=b.parentNode.dataset.rt;r[s]=r[s]===+k?0:+k;K.mem('estrellas',0,r);dr()});dr()})();</script>`;
    const grupos = `<h1>${esc(p.copy.projectsHeading)}</h1><p>${esc(p.copy.projectsIntro)}</p><p>Ordenar: <button type="button" data-so="az">A-Z</button> <button type="button" data-so="or">Original</button> <button type="button" data-so="rnd">Barajar</button></p><ul class="cm" data-gl>${p.projects.map((x, i) => `<li data-i="${i}" data-n="${esc(x.short)}"><b><a href="${projectUrl(x)}">${esc(x.short)}</a></b><div>${esc(x.title)}<br><small>${esc(x.note)}</small></div></li>`).join('')}</ul>`;
    const gruposJs = `<script>K.on('so',function(b,v){var l=K.$('[data-gl]');[].slice.call(l.children).map(function(x){return [v==='az'?x.dataset.n.toLowerCase():v==='or'?+x.dataset.i:Math.random(),x]}).sort(function(a,c){return a[0]>c[0]?1:-1}).forEach(function(x){l.appendChild(x[1])});K.$$('[data-so]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})});</script>`;
    const blog = `<h1>Blog de ${esc(n)}</h1>${[[p.copy.experienceTitle, p.experience.map(j => `<p><b>${esc(j.org)}</b>, ${esc(j.period)}</p><ul>${j.roles.map(r => `<li><b>${esc(r.title)}</b> ${esc(r.desc)}</li>`).join('')}</ul>`).join('')], [p.copy.waysTitle, `<ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>`], [p.copy.leadershipTitle, `<ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>`], [p.copy.hobbiesTitle, `<ul>${p.hobbies.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>`]].map(([t, h], i) => `<section class="bl"><h2>${esc(t)}</h2><div>${h}<p><b data-kn="${i}">0</b> kudos <button type="button" data-ku="${i}">Dar kudos</button></p></div></section>`).join('')}`;
    const blogJs = `<script>(function(){var k=K.mem('kudos',{});function dr(){K.$$('[data-kn]').forEach(function(b){b.textContent=k[b.dataset.kn]||0})}K.on('ku',function(b,i){k[i]=(k[i]||0)+2;K.mem('kudos',0,k);dr();K.toast('+2 kudos')});dr()})();</script>`;
    const msg = `<h1>Mensaje para ${esc(n)}</h1><p>${esc(p.copy.contactHeading)} ${esc(p.copy.contactBody)}</p><form class="bl" data-ms><h2>Redactar</h2><div><p><label>Asunto: <input name="s" value="Gracias por el add"></label></p><textarea name="t" rows="5" aria-label="Mensaje" placeholder="Escribe aquí. Se copia para que lo pegues en LinkedIn."></textarea><button>Copiar y abrir LinkedIn</button></div></form><p><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> | <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a> | ${esc(p.profile.location)}</p>`;
    const msgJs = `<script>K.$('[data-ms]').addEventListener('submit',function(e){e.preventDefault();var t=this.t.value.trim();if(!t){K.toast('El mensaje está vacío');this.t.focus();return}if(navigator.clipboard)navigator.clipboard.writeText(this.s.value+'\\n\\n'+t);K.toast('Mensaje copiado. Pégalo en LinkedIn.');window.open(${JSON.stringify(p.links.linkedin)},'_blank','noopener')});K.$('[name=s]').addEventListener('input',function(){K.$('[data-ms] h2').textContent=this.value||'Redactar'});</script>`;
    return [
      { path: '', title: `${n} en MySpace`, body: page('', home, false) + homeJs },
      { path: 'trabajo', title: `Fotos de ${n} (MySpace)`, body: page('trabajo', fotos) + fotosJs },
      { path: 'proyectos', title: `Grupos de ${n} (MySpace)`, body: page('proyectos', grupos) + gruposJs },
      { path: 'sobre', title: `Blog de ${n} (MySpace)`, body: page('sobre', blog) + blogJs },
      { path: 'contacto', title: `Mensaje a ${n} (MySpace)`, body: page('contacto', msg) + msgJs },
    ];
  },
};
