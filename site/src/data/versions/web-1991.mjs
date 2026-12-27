// @ts-check
/**
 * Renderizador de la versión «Web temprana» (1991) — CERN Line-Mode Browser.
 * MULTIPÁGINA: cada documento es una página real con URL propia
 * (/versions/web-1991/, /trabajo/, /sobre/, /proyectos/, /contacto/), como en
 * 1991. Los enlaces numerados [n] navegan entre documentos y el comando Back
 * vuelve al anterior. Solo texto, sin imágenes (la etiqueta <img> llegó con
 * Mosaic en 1993). GENERADA desde src/data/portfolio.mjs — no editar a mano.
 */

import { esc, plainUrl, projectUrl } from './_shared.mjs';
const lowerFirst = (/** @type {string} */ s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const noDot = (/** @type {string} */ s) => s.replace(/\.$/, '');
const handle = (/** @type {string} */ u) => (u.replace(/\/+$/, '').split('/').pop() || u);

const BASE = '/versions/web-1991/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);
const addr = (/** @type {string} */ path) => 'http://info.ivansantander.com/portafolio' + (path ? '/' + path : '');

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo en empresa' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos propios' },
  { path: 'contacto', label: 'Contacto' },
];

const liRef = (/** @type {number} */ n, /** @type {string} */ label, /** @type {string} */ href, ext = false) =>
  `      <li><a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''} data-ref="${n}">${esc(label)}</a><span class="ref"> [${n}]</span></li>`;

/** Bloque de navegación entre documentos, numerado desde `start`. */
function navBlock(/** @type {string} */ active, /** @type {number} */ start) {
  const others = NAV.filter(n => n.path !== active);
  let r = start;
  const lines = others.map(n => liRef(r++, n.label, url(n.path))).join('\n');
  const vRef = r++, sRef = r++;
  const html = `    <span class="rule">-----------------------------------------------------</span>
    <p class="dim">Ir a otro documento:</p>
    <ul>
${lines}
    </ul>
    <p class="dim">Todas las versiones: <a href="/versions/" data-ref="${vRef}">/versions/</a><span class="ref"> [${vRef}]</span>
    &nbsp;·&nbsp; Todo el portafolio: <a href="/" data-ref="${sRef}">ivansantander.com</a><span class="ref"> [${sRef}]</span></p>`;
  return { html, count: r - start };
}

/* ── Documentos ────────────────────────────────────────────────────────────── */

function homeDoc(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const inner = `    <p class="title">${esc(p.profile.name).toUpperCase()}</p>
    <span class="rule">=====================================================</span>
    <p class="sub">${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p>

    <p class="dim">Índice del documento:</p>
    <ul>
${liRef(1, p.copy.casesTitle, url('trabajo'))}
${liRef(2, p.copy.aboutTitle, url('sobre'))}
${liRef(3, p.copy.projectsTitle, url('proyectos'))}
${liRef(4, p.copy.contactTitle, url('contacto'))}
    </ul>

    <p class="stat">${esc(p.stats[0].value)} vistas/mes <span class="dim">·</span> desde ${esc(p.stats[1].value)} escribiendo software <span class="dim">·</span> ${esc(p.stats[2].value)} sectores: salud, fintech y SaaS</p>

    <p class="dim">Este portafolio se lee documento por documento, como en 1991: teclea
    el número de un enlace y pulsa &lt;RETURN&gt;, o usa un comando (escribe Help).</p>

    <span class="rule">=====================================================</span>
    <p class="dim">Todas las versiones: <a href="/versions/" data-ref="5">/versions/</a><span class="ref"> [5]</span>
    &nbsp;·&nbsp; Todo el portafolio: <a href="/" data-ref="6">ivansantander.com</a><span class="ref"> [6]</span></p>`;
  return { inner, total: 6 };
}

function trabajoDoc(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  let ref = 0;
  const caseRef = p.cases.map(c => (c.link ? ++ref : 0));
  const blocks = p.cases.map((c, i) => {
    const enlace = c.link
      ? `<br>\n    <span class="dim">Enlace:</span> <a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer" data-ref="${caseRef[i]}">${esc(c.link.label)}</a><span class="ref"> [${caseRef[i]}]</span>`
      : '';
    return `    <h3>${esc(c.name)} &mdash; ${esc(c.meta)}</h3>
    <p class="ind">${esc(c.description)}<br>
    <span class="dim">Stack:</span> ${esc(c.stack.join(', '))}.${enlace}</p>`;
  }).join('\n\n');
  const nav = navBlock('trabajo', ref + 1);
  const inner = `    <p class="title">${esc(p.copy.casesTitle).toUpperCase()}</p>
    <span class="rule">=====================================================</span>
    <p class="dim">Pantallas reales en el todo el portafolio; aquí, la web de 1991 no
    mostraba imágenes. Cada caso, con su enlace cuando lo hay.</p>

${blocks}

${nav.html}`;
  return { inner, total: ref + nav.count };
}

function sobreDoc(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const nav = navBlock('sobre', 1);
  const inner = `    <p class="title">${esc(p.copy.aboutTitle).toUpperCase()}</p>
    <span class="rule">=====================================================</span>

    <dl>
${p.facts.map(f => `      <dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join('\n')}
    </dl>

    <h3>${esc(p.copy.numbersTitle)}</h3>
    <ul>
${p.numbers.map(n => `      <li><span class="stat">${esc(n.value)}</span> &mdash; ${esc(n.label)}</li>`).join('\n')}
    </ul>

    <h3>${esc(p.copy.experienceTitle)}</h3>
    <dl>
${p.experience.map(j =>
    `      <dt>${esc(j.org)} &mdash; ${esc(j.period)}</dt>\n` +
    j.roles.map(r => `      <dd>${esc(r.title)} ${esc(r.desc)}</dd>`).join('\n')).join('\n')}
    </dl>

    <h3>${esc(p.copy.waysTitle)}</h3>
    <ul>
${p.waysOfWorking.map(w => `      <li>${esc(noDot(w.title))}: ${esc(lowerFirst(w.desc))}</li>`).join('\n')}
    </ul>

    <h3>${esc(p.copy.leadershipTitle)}</h3>
    <ul>
${p.leadership.map(w => `      <li>${esc(noDot(w.title))}: ${esc(lowerFirst(w.desc))}</li>`).join('\n')}
    </ul>

    <h3>${esc(p.copy.stackTitle)}</h3>
    <dl>
${p.stackGroups.map(g => `      <dt>${esc(g.label)}</dt><dd>${esc(g.items.join(', '))}</dd>`).join('\n')}
    </dl>

    <h3>${esc(p.copy.hobbiesTitle)}</h3>
    <ul>
${p.hobbies.map(h => `      <li>${esc(noDot(h.title))}: ${esc(lowerFirst(h.desc))}</li>`).join('\n')}
    </ul>

${nav.html}`;
  return { inner, total: nav.count };
}

function proyectosDoc(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const nav = navBlock('proyectos', p.projects.length + 1);
  const inner = `    <p class="title">${esc(p.copy.projectsTitle).toUpperCase()}</p>
    <span class="rule">=====================================================</span>
    <p class="dim">${esc(p.copy.projectsIntro)}</p>
    <ul>
${p.projects.map((pr, i) => `      <li><a href="${projectUrl(pr)}" data-ref="${i + 1}">${esc(pr.title)}</a><span class="ref"> [${i + 1}]</span> <span class="dim">— ${esc(pr.note)}</span></li>`).join('\n')}
    </ul>

${nav.html}`;
  return { inner, total: nav.count };
}

function contactoDoc(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const nav = navBlock('contacto', 3);
  const inner = `    <p class="title">${esc(p.copy.contactTitle).toUpperCase()}</p>
    <span class="rule">=====================================================</span>
    <p>${esc(p.copy.contactBody)}</p>
    <ul>
${liRef(1, 'LinkedIn — ' + handle(plainUrl(p.links.linkedin)), p.links.linkedin, true)}
${liRef(2, 'GitHub — ' + handle(plainUrl(p.links.github)), p.links.github, true)}
    </ul>
    <p class="dim">${esc(p.profile.location)}</p>

${nav.html}`;
  return { inner, total: 2 + nav.count };
}

/* ── Chrome ────────────────────────────────────────────────────────────────── */

function chrome(/** @type {string} */ active, /** @type {string} */ inner, /** @type {number} */ total) {
  return STYLE +
`<div class="crt">

  <div class="mast">
    <div class="line"><b>WWW</b> <small>LineMode Browser  ·  CERN</small></div>
    <div class="line"><small>$ www ${addr(active)}</small></div>
    <div class="line"><small>conectado  ·  solo texto, sin imágenes  ·  escribe «Help» para la ayuda</small></div>
  </div>

  <div class="doc">
${inner}
  </div>
</div>

<div class="prompt">
  <div class="line">
    <span class="q">1&ndash;${total},&nbsp; Back,&nbsp; List,&nbsp; &lt;RETURN&gt; para más,&nbsp; Quit,&nbsp; o Help:</span>
    <span class="echo" id="echo"></span><span class="cur" aria-hidden="true"></span>
  </div>
</div>

<div class="help" id="help">
  <div class="box">
    <h4>Comandos</h4>
    <p class="x" style="margin-top:0;margin-bottom:12px">Escribe el comando y pulsa &lt;RETURN&gt;. Se pueden abreviar. No distingue mayúsculas.</p>
    <dl>
      <dt>&lt;número&gt;</dt><dd>seguir esa referencia</dd>
      <dt>&lt;RETURN&gt;</dt><dd>mostrar la página siguiente</dd>
      <dt>Up, u</dt><dd>una página hacia arriba</dd>
      <dt>Down, d</dt><dd>una página hacia abajo</dd>
      <dt>Top, t</dt><dd>al principio del documento</dd>
      <dt>Bottom</dt><dd>al final del documento</dd>
      <dt>Back, b</dt><dd>volver al documento anterior</dd>
      <dt>List, l</dt><dd>lista numerada de los enlaces</dd>
      <dt>Help, h</dt><dd>esta ayuda</dd>
      <dt>Quit, q</dt><dd>salir (volver al todo el portafolio)</dd>
    </dl>
    <p class="x">Reporta errores a www-bug@info.cern.ch · &lt;RETURN&gt; o Esc para cerrar.</p>
  </div>
</div>

<div class="help" id="list">
  <div class="box">
    <h4>Referencias del documento</h4>
    <div class="reflist" id="reflist"></div>
    <p class="x">Teclea un número y &lt;RETURN&gt; para seguir una · &lt;RETURN&gt; o Esc para cerrar.</p>
  </div>
</div>

${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'web-1991',
  title: 'Web temprana (1991) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const home = homeDoc(p), tra = trabajoDoc(p), sob = sobreDoc(p), pro = proyectosDoc(p), con = contactoDoc(p);
    return [
      { path: '', title: `${name} — Web temprana (1991)`, body: chrome('', home.inner, home.total) },
      { path: 'trabajo', title: `Trabajo — ${name} (1991)`, body: chrome('trabajo', tra.inner, tra.total) },
      { path: 'sobre', title: `Sobre mí — ${name} (1991)`, body: chrome('sobre', sob.inner, sob.total) },
      { path: 'proyectos', title: `Proyectos — ${name} (1991)`, body: chrome('proyectos', pro.inner, pro.total) },
      { path: 'contacto', title: `Contacto — ${name} (1991)`, body: chrome('contacto', con.inner, con.total) },
    ];
  },
};

/* ── Estilo y script (iguales en todas las páginas) ────────────────────────── */

const STYLE = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet">
<style>
/* ── /versions/web-1991/ — CERN Line-Mode Browser (1991), multipágina ────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{ --amber:#ffb64a; --amber-dim:#c77f22; --amber-bright:#ffd79a; --bg:#140d04; --bg-2:#0c0802;
  --mono:"VT323",ui-monospace,"Courier New",monospace; color-scheme:dark; }
*{box-sizing:border-box;margin:0;padding:0}
html,body{min-height:100%}
body{background:var(--bg);color:var(--amber);font-family:var(--mono);font-size:22px;line-height:1.32;letter-spacing:.01em;
  -webkit-font-smoothing:none;text-rendering:geometricPrecision;padding:0 0 92px;position:relative;min-height:100vh}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:40;background:repeating-linear-gradient(0deg,rgba(0,0,0,.22) 0 1px,transparent 1px 3px);mix-blend-mode:multiply;opacity:.5}
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:41;box-shadow:inset 0 0 160px 20px rgba(0,0,0,.75);background:radial-gradient(120% 120% at 50% 50%,transparent 60%,rgba(0,0,0,.5))}
@keyframes flick{0%,100%{opacity:1}92%{opacity:1}93%{opacity:.86}94%{opacity:1}}
.crt{animation:flick 7s infinite steps(1)}
.mast{border-bottom:1px solid var(--amber-dim);padding:14px 0 10px;margin-bottom:6px}
.mast .line{max-width:82ch;margin:0 auto;padding:0 24px}
.mast b{color:var(--amber-bright);font-weight:400}
.mast small{color:var(--amber-dim)}
.doc{max-width:82ch;margin:0 auto;padding:18px 24px 40px;position:relative;z-index:1}
.doc,.doc *{text-shadow:0 0 1px rgba(255,182,74,.55),0 0 7px rgba(255,150,30,.14)}
.doc p{margin:0 0 14px}
.doc .title{color:var(--amber-bright);font-size:30px;line-height:1.05;margin:4px 0 0;letter-spacing:.04em}
.doc .rule{color:var(--amber-dim);white-space:pre;overflow:hidden;display:block;margin:0 0 14px}
.doc .sub{color:var(--amber);margin:0 0 16px}
.doc h3{color:var(--amber);font-size:22px;font-weight:400;margin:22px 0 4px;letter-spacing:.04em}
.doc ul{list-style:none;margin:0 0 14px;padding:0}
.doc li{margin:0 0 4px;padding-left:2.4ch;text-indent:-2.4ch}
.doc li::before{content:"* ";color:var(--amber-dim)}
.doc .ind{padding-left:2.4ch}
.doc .dim{color:var(--amber-dim)}
.doc .stat{color:var(--amber-bright)}
.doc dl{margin:0 0 10px}
.doc dt{color:var(--amber-dim);margin-top:8px}
.doc dd{margin:0 0 2px;padding-left:2.4ch}
.doc a{color:var(--amber-bright);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.doc a:hover,.doc a:focus{background:var(--amber);color:var(--bg);text-decoration:none;outline:none}
.doc a:hover *,.doc a:focus *{color:var(--bg)}
.ref{color:var(--amber-dim);letter-spacing:0}
.prompt{position:fixed;left:0;right:0;bottom:0;z-index:45;background:var(--bg-2);border-top:1px solid var(--amber-dim);padding:16px 0}
.prompt .line{max-width:82ch;margin:0 auto;padding:0 24px;color:var(--amber);display:flex;align-items:baseline;gap:0;flex-wrap:wrap}
.prompt .q{color:var(--amber-dim)}
.prompt .echo{color:var(--amber-bright);margin-left:.6ch;min-width:1ch}
.cur{display:inline-block;width:.62ch;height:1.05em;background:var(--amber);transform:translateY(.18em);margin-left:.1ch;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.help{position:fixed;inset:0;z-index:50;display:none;place-items:center;background:rgba(10,7,2,.82);padding:24px}
.help.on{display:grid}
.help .box{max-width:66ch;width:100%;border:1px solid var(--amber-dim);background:var(--bg-2);padding:22px 26px;color:var(--amber)}
.help h4{color:var(--amber-bright);font-weight:400;font-size:24px;letter-spacing:.06em;margin:0 0 12px}
.help dl{display:grid;grid-template-columns:12ch 1fr;gap:4px 1ch}
.help dt{color:var(--amber-bright)}
.help .x{color:var(--amber-dim);margin-top:14px}
.help .reflist{display:grid;grid-template-columns:4.5ch 1fr;gap:5px 1ch;margin:2px 0}
.help .reflist .n{color:var(--amber-bright)}
.help .reflist .d{color:var(--amber-dim)}
@media (prefers-reduced-motion:reduce){.crt{animation:none}.cur{animation:none}}
@media (max-width:620px){body{font-size:20px}.doc .title{font-size:26px}}
</style>

`;

const SCRIPT = `<script>
(function(){
  var refs={};
  document.querySelectorAll('[data-ref]').forEach(function(a){
    var n=a.getAttribute('data-ref'); if(refs[n]) return;
    var href=a.getAttribute('href');
    refs[n]={href:href,external:/^(https?:|#(caso-|todo|sitio=))/.test(href),anchor:/^#(?!caso-|todo|sitio=)/.test(href),label:a.textContent.trim()};
  });
  var echo=document.getElementById('echo'), help=document.getElementById('help'), list=document.getElementById('list'), buf='';
  function render(){ echo.textContent=buf; }
  function screen(dir){ window.scrollBy({top:dir*Math.round(window.innerHeight*0.88),behavior:'smooth'}); }
  function closeOverlays(){ help.classList.remove('on'); list.classList.remove('on'); }
  function overlayOpen(){ return help.classList.contains('on')||list.classList.contains('on'); }
  var rl=document.getElementById('reflist');
  Object.keys(refs).sort(function(a,b){return a-b;}).forEach(function(n){
    var r=refs[n];
    var cn=document.createElement('span'); cn.className='n'; cn.textContent='['+n+']';
    var cd=document.createElement('span'); cd.textContent=r.label+'  ';
    var dest=document.createElement('span'); dest.className='d'; dest.textContent=r.anchor?'— en este documento':'— '+window.LECTOR.pretty(r.href);
    cd.appendChild(dest); rl.appendChild(cn); rl.appendChild(cd);
  });
  function follow(n){
    var r=refs[n]; closeOverlays();
    if(!r){ echo.textContent='['+n+']: no existe esa referencia'; buf=''; return; }
    if(r.anchor){ var el=document.querySelector(r.href); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); }
    else if(r.external){ window.open(r.href,'_blank','noopener'); }
    else { window.location.href=r.href; }
    buf=''; render();
  }
  var COMMANDS=[['help','h'],['quit','q'],['list','l'],['back','b'],['up','u'],['down','d'],['top','t'],['bottom','bot']];
  function resolve(tok){
    if(/^\\d+$/.test(tok)) return {follow:tok};
    var t=tok.toLowerCase();
    for(var i=0;i<COMMANDS.length;i++){ if(COMMANDS[i].indexOf(t)>=0) return {name:COMMANDS[i][0]}; }
    for(var j=0;j<COMMANDS.length;j++){ if(COMMANDS[j][0].indexOf(t)===0) return {name:COMMANDS[j][0]}; }
    return null;
  }
  function run(name){
    switch(name){
      case 'help': help.classList.add('on'); break;
      case 'list': list.classList.add('on'); break;
      case 'quit': window.location.href='/versions/'; break;
      case 'back': if(history.length>1) history.back(); break;
      case 'up': screen(-1); break;
      case 'down': screen(1); break;
      case 'top': window.scrollTo({top:0,behavior:'smooth'}); break;
      case 'bottom': window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'}); break;
    }
  }
  function submit(){
    var tok=buf.trim().split(/\\s+/)[0];
    if(overlayOpen()){ closeOverlays(); if(/^\\d+$/.test(tok)){ follow(tok); } else { buf=''; render(); } return; }
    if(tok===''){ screen(1); buf=''; render(); return; }
    var c=resolve(tok);
    if(!c){ echo.textContent='«'+tok+'»: comando no reconocido — escribe Help'; buf=''; return; }
    if(c.follow){ follow(c.follow); return; }
    run(c.name); buf=''; render();
  }
  document.addEventListener('keydown',function(e){
    var k=e.key;
    if(k==='Enter'){ submit(); e.preventDefault(); return; }
    if(k==='Escape'){ closeOverlays(); buf=''; render(); e.preventDefault(); return; }
    if(k==='Backspace'){ buf=buf.slice(0,-1); render(); e.preventDefault(); return; }
    if(k==='ArrowDown'){ screen(1); e.preventDefault(); return; }
    if(k==='ArrowUp'){ screen(-1); e.preventDefault(); return; }
    if(k.length===1&&/[a-zA-Z0-9 ]/.test(k)){ buf=(buf+k).slice(0,24); render(); e.preventDefault(); return; }
  });
})();
</script>`;
