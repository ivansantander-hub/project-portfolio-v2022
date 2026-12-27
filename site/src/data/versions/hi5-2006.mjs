// @ts-check
/**
 * «hi5» (2006), la red que dominó en Latinoamérica antes de Facebook. Lo suyo:
 * regalar «Fives», el libro de visitas (Journal/Scrapbook) y, sobre todo, meterle
 * HTML al perfil hasta dejarlo irreconocible. Aquí el visitante puede hacerlo de
 * verdad y sin peligro (ver EDITOR en `_kit.mjs`).
 * Fuentes: Wikipedia, «Hi5»: fundada por Ramu Yalamanchi, muy popular en América
 * Latina; Tagged la compró en 2011. El diseño se recrea de memoria visual, sin
 * captura de archivo: puede diferir en detalles.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';
import { kit, EDITOR, EDITOR_CSS, editorPanel, editorData } from './_kit.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} P */
const BASE = '/versions/hi5-2006/';
const url = (/** @type {string} */ x) => (x ? `${BASE}${x}/` : BASE);
const FIVES = [['Pro', 'Le sabe', '#2f6fd0'], ['Parcero', 'Buena gente', '#2fa34a'], ['Crack', 'Resuelve', '#e2482d'], ['Genio', 'Piensa raro', '#8a45c9'], ['Firme', 'Siempre cumple', '#e08a00'], ['Friki', 'Con orgullo', '#0f9aa8']];
const hand = (/** @type {string} */ c) => `<svg viewBox="0 0 40 44" width="40" height="44" aria-hidden="true"><path d="M11 24V9a3 3 0 0 1 6 0v11V5a3 3 0 0 1 6 0v15V7a3 3 0 0 1 6 0v15-9a3 3 0 0 1 6 0v16c0 8-5 13-12 13-6 0-9-3-12-8L4 25c-2-4 3-6 5-3z" fill="${c}" stroke="#0003" stroke-width="1.500"/><text x="22" y="35" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#fff">5</text></svg>`;

const PCSS = `*{box-sizing:border-box}body{margin:0;padding:10px;font:12px/1.5 Verdana,Arial,sans-serif;color:#333;background:#fff}a{color:#0a57a4}h1{font-size:20px;margin:0;color:#0a57a4}.estado{color:#e06500;font-weight:700}.fila{display:flex;gap:12px;flex-wrap:wrap}.izq{flex:0 0 190px}.der{flex:1 1 300px;min-width:0}.foto{width:190px;height:190px;background:linear-gradient(135deg,#ffb23e,#f07800);color:#fff;font:700 76px/190px Arial;text-align:center;border:1px solid #ccc}.caja{border:1px solid #b7cde4;margin:0 0 10px}.caja h2{margin:0;background:#0a57a4;color:#fff;font-size:12px;padding:5px 8px}.caja .in{padding:8px}.caja ul{margin:0;padding-left:18px}table{width:100%;border-collapse:collapse}td{padding:4px 6px;border-bottom:1px solid #e3ecf5;vertical-align:top}td:first-child{font-weight:700;color:#0a57a4;width:32%}`;
const SKINS = {
  brillo: `body{background:#1a0030 radial-gradient(#fff 1px,transparent 1.500px) 0 0/34px 34px;color:#ffd9f6}
h1{color:#ff5fd2;text-shadow:0 0 8px #ff5fd2,0 0 18px #fff}
.caja{border:2px dotted #ff5fd2;background:#2b0a45}.caja h2{background:#ff2fb9}
a{color:#7df9ff}td:first-child{color:#ffb8ee}`,
  metal: `body{background:#0b0b0b;color:#c9c9c9;font-family:"Courier New",monospace}
h1{color:#e00000;letter-spacing:4px;text-transform:uppercase}
.caja{border:1px solid #600;background:#141414}.caja h2{background:#700;text-transform:uppercase}
a{color:#ff4b4b}td{border-color:#333}td:first-child{color:#f55}.foto{filter:grayscale(1) contrast(1.4)}`,
  verdolaga: `body{background:repeating-linear-gradient(90deg,#0a7a35 0 40px,#fff 40px 80px)}
.fila,h1,.estado{background:#fffe;padding:8px}
.caja{border:2px solid #0a7a35;background:#fff}.caja h2{background:#0a7a35}h1{color:#0a7a35}`,
  corazon: `body{background:#ffe3ee;font-family:"Comic Sans MS","Comic Neue",cursive;color:#a0205a}
h1{color:#ff2f7e}h1::before,h1::after{content:" \\2665 "}
.caja{border:3px double #ff7fb0;border-radius:14px;overflow:hidden;background:#fff}.caja h2{background:#ff7fb0;text-align:center}
a{color:#d0106a}td:first-child{color:#ff2f7e}`,
  matrix: `body{background:#000;color:#2bff5e;font-family:"Courier New",monospace}
h1{color:#b6ffc6}.caja{border:1px solid #0a5}.caja h2{background:#031;color:#2bff5e}
a{color:#9dffb4}td{border-color:#042}td:first-child{color:#8f8}.foto{background:#020;color:#2bff5e;border-color:#0a5}`,
};
const INS = {
  marq: '\n<marquee scrollamount="6"><b>~*~ GrAcIaS x PaSaR x Mi PeRfIl ~*~</b></marquee>\n',
  glit: '\n<p style="font:700 26px cursive;color:#ff2fb9;text-shadow:0 0 6px #fff,0 0 12px #ff2fb9;text-align:center">* FiRmEn Mi LiBrO *</p>\n',
  caja: '\n<div class="caja"><h2>Mi caja nueva</h2><div class="in">Escribe aquí lo tuyo.</div></div>\n',
  color: '\n<p style="background:#000;color:#0f0;padding:8px">Texto con fondo negro</p>\n',
  fondo: '\n<style>body{background:linear-gradient(45deg,#ff0,#0ff,#f0f)}</style>\n',
};

const profile = (/** @type {P} */ p) => `<h1>${esc(p.profile.name)}</h1>
<p class="estado">Estado: construyendo productos</p>
<div class="fila">
  <div class="izq">
    <div class="foto">IS</div>
    <p><b>${esc(p.profile.roleShort)}</b><br>${esc(p.profile.locationShort)}</p>
  </div>
  <div class="der">
    <div class="caja"><h2>Sobre mí</h2><div class="in">
      <p>${esc(p.profile.lead)}</p>
      <p>${esc(p.copy.aboutLead)}</p>
    </div></div>
    <div class="caja"><h2>Intereses</h2><div class="in"><table>
      <tr><td>Herramientas</td><td>${esc(p.stackGroups[0].items.join(', '))}</td></tr>
${p.hobbies.map(h => `      <tr><td>${esc(h.title)}</td><td>${esc(h.desc)}</td></tr>`).join('\n')}
    </table></div></div>
    <div class="caja"><h2>Mis números</h2><div class="in"><ul>
${p.numbers.map(n => `      <li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('\n')}
    </ul></div></div>
  </div>
</div>`;

const STYLE = `<style>${EDITOR_CSS}
*{box-sizing:border-box}body{margin:0;background:#e9eff6;font:12px/1.5 Verdana,Arial,sans-serif;color:#333}a{color:#0a57a4}
.pg{max-width:900px;margin:0 auto;background:#fff;border:1px solid #c4d3e3;border-top:0}
.hd{display:flex;align-items:center;gap:14px;padding:9px 14px;flex-wrap:wrap}.lg{font:700 38px/1 "Trebuchet MS",Arial,sans-serif;letter-spacing:-2px;color:#0a57a4;text-decoration:none}.lg b{color:#ff9a00}.hd form{margin-left:auto;display:flex;gap:4px}.hd input{border:1px solid #9bb4ce;padding:4px 6px;font:12px Verdana;min-width:0;width:170px}
button,.b{font:700 11px Verdana,Arial,sans-serif;cursor:pointer;border:1px solid #c96a00;background:linear-gradient(#ffb23e,#f58200);color:#fff;padding:5px 11px;border-radius:3px;text-decoration:none;display:inline-block}.b2{background:linear-gradient(#5b9be0,#0a57a4);border-color:#083f78}
.nv{display:flex;flex-wrap:wrap;background:#0a57a4}.nv a{color:#fff;text-decoration:none;font-weight:700;padding:8px 14px;border-right:1px solid #2f75bb}.nv a:hover,.nv a[aria-current]{background:#ff9a00}
main{padding:12px}.tw{display:grid;grid-template-columns:1fr 230px;gap:12px}.bx{border:1px solid #b7cde4;margin-bottom:12px}.bx>h2{margin:0;background:#dbe8f5;color:#0a57a4;font-size:12px;padding:5px 9px}.bx>div{padding:9px}
.fv{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.fv button{background:#fff;border:1px solid #c4d3e3;color:#333;display:grid;justify-items:center;font-weight:400;padding:6px 2px}.fv button:hover{background:#fff4dd;border-color:#ff9a00}.fv b{color:#0a57a4}
.gb{list-style:none;margin:0;padding:0}.gb li{display:grid;grid-template-columns:44px 1fr;gap:9px;padding:8px 0;border-bottom:1px solid #e3ecf5}.av{width:44px;height:44px;display:grid;place-items:center;color:#fff;font:700 17px Arial}.gb small{color:#888}.gb p{margin:2px 0;overflow-wrap:anywhere}
.gf textarea,.gf input{width:100%;border:1px solid #9bb4ce;padding:5px;font:12px Verdana;margin-bottom:5px}
.ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}.ph button{background:#fff;border:1px solid #c4d3e3;color:#0a57a4;padding:7px;text-align:center}.ph button:hover{border-color:#ff9a00}.ph .th{display:block;height:104px;overflow:hidden;margin-bottom:5px;background:#f2f6fa}.ph .shot{width:100%;height:104px;object-fit:cover;object-position:top}.ph .phones{display:flex;gap:3px}.big{border:1px solid #b7cde4;padding:12px;margin-bottom:12px}.big .shot{max-width:100%;height:auto;max-height:330px}.big .phones{display:flex;gap:6px}.big .phones .shot{max-width:31%}
.gr{list-style:none;margin:0;padding:0}.gr li{display:flex;gap:10px;align-items:center;padding:7px 0;border-bottom:1px solid #e3ecf5}.gr div{flex:1}.gr small{color:#777}
.ft{padding:12px;text-align:center;color:#777;font-size:11px;border-top:1px solid #dbe8f5}h1.t{font-size:18px;color:#0a57a4;margin:0 0 9px}
@media (max-width:700px){.tw{grid-template-columns:1fr}.hd form{margin:0;width:100%}.hd input{flex:1}.nv a{padding:8px 9px}}
</style>`;

const page = (/** @type {P} */ p, /** @type {string} */ at, /** @type {string} */ body) => `${STYLE}<div class="pg">
<header class="hd"><a class="lg" href="${BASE}" aria-label="hi5, inicio">hi<b>5</b></a><span>tu mundo, tu gente</span><form data-find role="search"><input name="q" aria-label="Buscar" placeholder="Buscar en el perfil"><button>Buscar</button></form></header>
<nav class="nv" aria-label="Secciones">${[['', 'Perfil'], ['trabajo', 'Fotos'], ['proyectos', 'Grupos'], ['sobre', 'Diario'], ['contacto', 'Libro de visitas']].map(([k, l]) => `<a href="${url(k)}"${k === at ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<a href="/versions/">Salir</a></nav>
<main>${body}</main>
<footer class="ft">Recreación de hi5 (2006), sin relación con la marca. Fue la red más usada en buena parte de Latinoamérica antes de Facebook; Tagged la compró en 2011. Tus cambios y firmas se quedan en tu navegador. <a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></footer></div>
${kit('hi5')}<script type="application/json" id="idx">${JSON.stringify([...p.cases.map(c => [c.name, `${c.meta} ${c.description} ${c.stack.join(' ')}`, url('trabajo') + '#' + c.slug]), ...p.projects.map(x => [x.short, `${x.title} ${x.note}`, url('proyectos') + '#' + x.slug]), ...p.experience.map(j => [j.org, `${j.period} ${j.roles.map(r => r.title + r.desc).join(' ')}`, url('sobre')]), ...p.stackGroups.map(g => [g.label, g.items.join(' '), url('sobre')])]).replace(/</g, '\\u003c')}</script>
<script>(function(){var I=JSON.parse(K.$('#idx').textContent);K.$('[data-find]').addEventListener('submit',function(e){e.preventDefault();var q=K.norm(this.q.value.trim());if(!q){K.toast('Escribe un nombre, una empresa o una tecnología');this.q.focus();return}var r=I.filter(function(x){return K.norm(x[0]+' '+x[1]).indexOf(q)>=0})[0];if(r)location.href=r[2];else K.toast('Nadie en tu red con «'+this.q.value+'»')})})();</script>`;

export default {
  slug: 'hi5-2006',
  title: 'hi5 (2006) — Iván Santander',
  pages(/** @type {P} */ p) {
    const n = p.profile.name;
    const home = `<h1 class="t">Perfil de ${esc(n)} <button type="button" data-ed="open" aria-expanded="false">Editar HTML del perfil</button></h1>
${editorPanel('Editor de perfil', [['', 'Original'], ['brillo', 'Brillitos'], ['metal', 'Metalero'], ['verdolaga', 'Verdolaga'], ['corazon', 'Corazones'], ['matrix', 'Matrix']], [['marq', 'Texto que corre'], ['glit', 'Letra con brillo'], ['caja', 'Caja nueva'], ['color', 'Fondo de color'], ['fondo', 'Arcoíris']])}
<div class="tw"><div class="bx"><iframe data-frame title="Perfil de ${esc(n)}"></iframe></div>
<aside><section class="bx"><h2>Dame un Five</h2><div><div class="fv">${FIVES.map(([k, d, c]) => `<button type="button" data-five="${k}" title="${d}">${hand(c)}<span>${k}</span><b data-n="${k}">0</b></button>`).join('')}</div><p data-fm>Elige uno. Solo puedes dar cinco.</p></div></section>
<section class="bx"><h2>Contactos</h2><div>${p.links ? `<p><a class="b" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Agregar en LinkedIn</a></p><p><a class="b b2" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a></p>` : ''}</div></section>
<section class="bx"><h2>Visitas al perfil</h2><div><b data-v style="font-size:20px;color:#f07800">1</b> desde este navegador</div></section></aside></div>
${editorData({ html: profile(p), css: PCSS, skins: SKINS, ins: INS })}`;
    const homeJs = `<script>${EDITOR}(function(){var f=K.mem('fives',{});function tot(){return Object.keys(f).reduce(function(a,k){return a+f[k]},0)}function dr(){K.$$('[data-n]').forEach(function(b){b.textContent=f[b.dataset.n]||0});var t=tot();K.$('[data-fm]').textContent=t>=5?'Diste tus cinco. Toca uno para quitarlo.':t?'Te quedan '+(5-t)+'.':'Elige uno. Solo puedes dar cinco.'}
K.on('five',function(b,k){if(tot()>=5){if(f[k]){f[k]--;K.toast('Quitaste un '+k)}else{K.toast('Se te acabaron los Fives. Quita uno para dar otro.');return}}else{f[k]=(f[k]||0)+1;K.toast('¡Le diste un Five de '+k+'!')}K.mem('fives',0,f);dr()});dr();
var v=K.mem('visitas',0)+1;K.mem('visitas',0,v);K.$('[data-v]').textContent=v})();</script>`;
    const fotos = `<h1 class="t">Fotos: ${esc(p.copy.casesTitle)}</h1><p>Haz clic en una foto para verla en grande.</p><div class="big" data-big aria-live="polite"></div><div class="ph">${p.cases.map(c => `<button type="button" data-ph="${c.slug}"><span class="th">${shotImg(c.media)}</span>${esc(c.name)}</button>`).join('')}</div>
${p.cases.map(c => `<template data-case="${c.slug}">${shotImg(c.media)}<h2>${esc(c.name)}</h2><p><b>${esc(c.meta)}</b></p><p>${esc(c.description)}</p><p>Etiquetas: ${esc(c.stack.join(', '))}</p>${c.link ? `<p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a></p>` : ''}</template>`).join('')}`;
    const fotosJs = `<script>(function(){var b=K.$('[data-big]');function sh(s,m){var t=K.$('[data-case="'+s+'"]');if(!t)return;b.innerHTML=t.innerHTML;if(m)b.scrollIntoView({block:'nearest'})}K.on('ph',function(x,s){history.replaceState(null,'','#'+s);sh(s,1)});sh(location.hash.slice(1)||'${p.cases[0].slug}');if(!b.firstChild)sh('${p.cases[0].slug}')})();</script>`;
    const grupos = `<h1 class="t">Grupos: ${esc(p.copy.projectsTitle)}</h1><p>${esc(p.copy.projectsIntro)}</p><p data-gc></p><ul class="gr">${p.projects.map((x, i) => `<li id="${x.slug}"><span class="av" style="background:hsl(${i * 47} 60% 42%)">${esc(x.short[0].toUpperCase())}</span><div><b><a href="${projectUrl(x)}">${esc(x.short)}</a></b><br>${esc(x.title)}<br><small>${esc(x.note)}</small></div><button type="button" class="b2" data-join="${x.slug}">Unirme</button></li>`).join('')}</ul>`;
    const gruposJs = `<script>(function(){var g=K.mem('grupos',[]);function dr(){K.$$('[data-join]').forEach(function(b){var y=g.indexOf(b.dataset.join)>=0;b.textContent=y?'Salir':'Unirme';b.setAttribute('aria-pressed',y)});K.$('[data-gc]').textContent=g.length?'Estás en '+g.length+' grupo(s).':'Todavía no estás en ningún grupo.'}K.on('join',function(b,s){var i=g.indexOf(s);if(i<0)g.push(s);else g.splice(i,1);K.mem('grupos',0,g);dr()});dr()})();</script>`;
    const diario = `<h1 class="t">Diario</h1>${[[p.copy.experienceTitle, p.experience.map(j => `<p><b>${esc(j.org)}</b> (${esc(j.period)})</p><ul>${j.roles.map(r => `<li><b>${esc(r.title)}</b> ${esc(r.desc)}</li>`).join('')}</ul>`).join(''), 'concentrado'], [p.copy.waysTitle, `<ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>`, 'ordenado'], [p.copy.leadershipTitle, `<ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>`, 'en equipo'], [p.copy.stackTitle, p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join(''), 'programando']].map(([t, h, m], i) => `<section class="bx"><h2>${esc(t)}</h2><div><p><small>Ánimo: ${m}</small></p>${h}<button type="button" class="b2" data-lk="${i}">Me gustó (<span>0</span>)</button></div></section>`).join('')}`;
    const diarioJs = `<script>(function(){var l=K.mem('diario',{});function dr(){K.$$('[data-lk]').forEach(function(b){var y=l[b.dataset.lk];b.setAttribute('aria-pressed',!!y);b.querySelector('span').textContent=y?1:0})}K.on('lk',function(b,k){l[k]=!l[k];K.mem('diario',0,l);dr()});dr()})();</script>`;
    const libro = `<h1 class="t">Libro de visitas</h1><div class="tw"><div><form class="bx gf" data-gb><h2>Firma el libro</h2><div><input name="n" maxlength="24" placeholder="Tu apodo" aria-label="Tu apodo"><textarea name="t" rows="3" maxlength="240" placeholder="PaSaBa a SaLuDaR..." aria-label="Mensaje"></textarea><label><input type="checkbox" name="m" checked style="width:auto"> eScRiBiR aSí</label> <button>Firmar</button></div></form><ul class="gb" data-list></ul></div>
<aside><section class="bx"><h2>${esc(p.copy.contactHeading)}</h2><div><p>${esc(p.copy.contactBody)}</p><p><a class="b" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></p><p><a class="b b2" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p><p>${esc(p.profile.location)}</p></div></section></aside></div>`;
    const libroJs = `<script>(function(){var F=[['LaFlaka_92','hOoOla pAsAbA a FiRmAr, fIrMaMe Tu TaMbIeN!!','#ff2fb9'],['ElBrayan','Buen perfil papi, +5','#0a7a35'],['xX_Emo_Xx','nadie entiende mi html','#222']],m=K.mem('firmas',[]),L=K.$('[data-list]');
function row(n,t,c,i){var li=K.el('li'),a=K.el('span','av',n[0].toUpperCase());a.style.background=c;var d=K.el('div');d.appendChild(K.el('b','',n));d.appendChild(K.el('p','',t));if(i!=null){var b=K.el('button','','Borrar');b.type='button';b.dataset.del=i;d.appendChild(b)}else d.appendChild(K.el('small','','visitante de mentira, firma de época'));li.appendChild(a);li.appendChild(d);L.appendChild(li)}
function dr(){L.textContent='';m.forEach(function(x,i){row(x[0],x[1],'#f07800',i)});F.forEach(function(x){row(x[0],x[1],x[2])})}
function alt(s){return s.split('').map(function(c,i){return i%2?c.toUpperCase():c.toLowerCase()}).join('')}
K.$('[data-gb]').addEventListener('submit',function(e){e.preventDefault();var t=this.t.value.trim();if(!t){K.toast('Escribe algo antes de firmar');this.t.focus();return}m.unshift([this.n.value.trim()||'Anónimo',this.m.checked?alt(t):t]);m=m.slice(0,30);K.mem('firmas',0,m);this.t.value='';dr();K.toast('¡Firmaste!')});
K.$('[name=m]').addEventListener('change',function(){var t=K.$('[name=t]');t.placeholder=this.checked?'PaSaBa a SaLuDaR...':'Pasaba a saludar...'});
K.on('del',function(b,i){m.splice(+i,1);K.mem('firmas',0,m);dr()});dr()})();</script>`;
    return [
      { path: '', title: `${n} en hi5`, body: page(p, '', home) + homeJs },
      { path: 'trabajo', title: `Fotos de ${n} (hi5)`, body: page(p, 'trabajo', fotos) + fotosJs },
      { path: 'proyectos', title: `Grupos de ${n} (hi5)`, body: page(p, 'proyectos', grupos) + gruposJs },
      { path: 'sobre', title: `Diario de ${n} (hi5)`, body: page(p, 'sobre', diario) + diarioJs },
      { path: 'contacto', title: `Libro de visitas de ${n} (hi5)`, body: page(p, 'contacto', libro) + libroJs },
    ];
  },
};
