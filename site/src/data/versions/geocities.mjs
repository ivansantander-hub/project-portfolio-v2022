// @ts-check
/**
 * Renderizador de la versión «Web amateur» (GeoCities, 1994-1999) — MULTIPÁGINA.
 *
 * Como los sitios personales de la época: varias páginas reales con URL propia
 * (/versions/geocities/, /trabajo/, /sobre/, /proyectos/, /contacto/), unidas
 * por su barra de botones. En cada página: fondo estrellado, marquee, cartel
 * «En construcción», WordArt, contador de visitas real, webring funcional y
 * música MIDI real (Web Audio). Aquí SÍ hay imágenes (usa `case.media`).
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: GeoCities y Webring (Wikipedia); Olia Lialina, «A Vernacular Web»;
 * Cameron's World.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const spaced = (/** @type {string} */ s) => s.toUpperCase().split('').join(' ');

const BASE = '/versions/geocities/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Mi trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Mis proyectos' },
  { path: 'contacto', label: 'Contáctame' },
];

/** El anillo de versiones, en orden cronológico. El webring navega de verdad. */
const RING = [
  'web-1991', 'geocities', 'aqua', 'windows-xp', 'web-2-0', 'frutiger-aero', 'skeuomorphism',
  'metro', 'flat', 'material', 'brutalism', 'minimalism', 'neumorphism',
  'glassmorphism', 'neubrutalism', 'aurora', 'claymorphism', 'bento', 'y2k', 'ai-spatial',
];

function shots(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── Contenido por página ──────────────────────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <div class="profile">
    <p><b>Nombre:</b> ${esc(p.profile.name)}</p>
    <p><b>Trabajo:</b> ${esc(p.facts[0].v)}</p>
    <p><b>Ciudad:</b> ${esc(p.facts[1].v)}</p>
    <p><b>Me dedico a:</b> ${esc(p.facts[2].v)}</p>
    <p><b>Visto en la red:</b> ${esc(p.stats[0].value)} veces al mes &middot; desde ${esc(p.stats[1].value)}</p>
  </div>

  <hr class="hr">

  <h2 class="section">${spaced('Explora mi sitio')}</h2>
  <div class="box center">
    <p>&iexcl;Esta es mi casa en la red! Pasa a ver cada parte:</p>
    <ul class="gc" style="display:inline-block;text-align:left">
      <li><a href="${url('trabajo')}">Mi trabajo en empresa</a> <span class="blink new">¡NUEVO!</span> &mdash; ${esc(p.cases.length)} proyectos con pantallas reales</li>
      <li><a href="${url('sobre')}">Sobre mí</a> &mdash; mi trayectoria, c&oacute;mo trabajo y mi stack</li>
      <li><a href="${url('proyectos')}">Mis proyectos propios</a> &mdash; ${esc(p.projects.length)} cosas que construyo por fuera</li>
      <li><a href="${url('contacto')}">Cont&aacute;ctame</a> &mdash; &iexcl;firma mi libro de visitas!</li>
    </ul>
  </div>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const rows = p.cases.map(c => `      <tr>
        <td class="shotcell">${shots(c.media)}</td>
        <td class="casecell">
          <p class="casename">${esc(c.name)} <span class="blink new">¡NUEVO!</span></p>
          <p class="casemeta">${esc(c.meta)}</p>
          <p>${esc(c.description)}</p>
          <p class="stackline"><b>Hecho con:</b> ${esc(c.stack.join(' + '))}</p>${c.link ? `
          <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">&raquo; Visita ${esc(c.link.label)} &laquo;</a></p>` : ''}
        </td>
      </tr>`).join('\n');
  return `  <h2 class="section">${spaced(p.copy.casesTitle)}</h2>
  <p>${esc(p.copy.casesIntro)}</p>
  <div class="box">
    <table>
${rows}
    </table>
  </div>`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h2 class="section">${spaced(p.copy.aboutTitle)}</h2>
  <div class="box">
    <p class="net-home">${esc(p.copy.aboutLead)}</p>

    <h3 style="color:var(--yellow)">${esc(p.copy.numbersTitle)}</h3>
    <ul class="gc">
${p.numbers.map(n => `      <li><b style="color:var(--cyan)">${esc(n.value)}</b> &mdash; ${esc(n.label)}</li>`).join('\n')}
    </ul>

    <h3 style="color:var(--yellow)">${esc(p.copy.experienceTitle)}</h3>
    <ul class="gc">
${p.experience.map(j => `      <li class="job"><b>${esc(j.org)}</b> <span style="color:#9fe3ff">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n')}
    </ul>

    <h3 style="color:var(--yellow)">${esc(p.copy.waysTitle)}</h3>
    <ul class="gc">
${p.waysOfWorking.map(w => `      <li><b style="color:#fff">${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
    </ul>

    <h3 style="color:var(--yellow)">${esc(p.copy.leadershipTitle)}</h3>
    <ul class="gc">
${p.leadership.map(w => `      <li><b style="color:#fff">${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
    </ul>

    <h3 style="color:var(--yellow)">${esc(p.copy.stackTitle)}</h3>
${p.stackGroups.map(g => `    <p style="margin:6px 0 2px;color:var(--cyan)"><b>${esc(g.label)}:</b></p>
    <div class="keys">${g.items.map(x => `<span class="key">${esc(x)}</span>`).join('')}</div>`).join('\n')}

    <h3 style="color:var(--yellow)">${esc(p.copy.hobbiesTitle)}</h3>
    <ul class="gc">
${p.hobbies.map(h => `      <li><b style="color:#fff">${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n')}
    </ul>
  </div>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h2 class="section">${spaced(p.copy.projectsTitle)}</h2>
  <p>${esc(p.copy.projectsIntro)}</p>
  <div class="box">
    <ul class="gc">
${p.projects.map(pr => `      <li>${esc(pr.title)} <span style="color:#9fe3ff">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
    </ul>
  </div>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h2 class="section">${spaced(p.copy.contactTitle)}</h2>
  <div class="box center">
    <p>${esc(p.copy.contactBody)}</p>
    <p>
      <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">&#9993; Escr&iacute;beme en LinkedIn</a>
      &nbsp;&middot;&nbsp;
      <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Mira mi GitHub</a>
    </p>
    <p><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" class="blink" style="color:var(--yellow)">&raquo;&raquo; &iexcl;Firma mi libro de visitas! &laquo;&laquo;</a></p>
    <p style="color:#9fe3ff;font-size:.85rem">${esc(p.profile.location)}</p>
  </div>`;
}

/* ── Chrome (igual en todas las páginas) ───────────────────────────────────── */

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ content) {
  const navbar = NAV.map(n => `    <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
  return STYLE +
`<div class="page">

  <div class="marquee"><span>&#9733; &#9733; &#9733;  &iexcl;Bienvenido a mi p&aacute;gina en la red!  &middot;  Mejor visto a 800&times;600 con Netscape Navigator  &middot;  Esta p&aacute;gina est&aacute; SIEMPRE en construcci&oacute;n  &middot;  &iexcl;Firma mi libro de visitas!  &#9733; &#9733; &#9733;</span></div>

  <div class="construction"><b>&#9888;</b> EN CONSTRUCCI&Oacute;N <b>&#9888;</b></div>

  <h1 class="wordart">La p&aacute;gina de ${esc(p.profile.name)}</h1>
  <p class="net-home">&iexcl;Hola! Bienvenido a mi casa en la red.</p>
  <p>${esc(p.profile.roleFull)}</p>

  <p>
    <span class="counter" title="Contador de visitas (real, guardado en tu navegador)">
      <b>0</b><b>0</b><b>0</b><b>0</b><b>0</b><b id="hit">1</b>
    </span><br>
    <small>Eres el visitante n&uacute;mero <span id="hitnum">1</span> de esta p&aacute;gina.</small>
  </p>

  <div class="navbar">
${navbar}
  </div>

  <button class="midi" id="midi" type="button">&#9835; Encender la m&uacute;sica</button>

  <hr class="hr">

${content}

  <hr class="hr">

  <div class="ring">
    <p class="title">&#9901; Este sitio es parte del anillo VERSIONS &#9901;</p>
    <p class="nav">
      <a id="ring-prev" href="/versions/">[ &laquo; Anterior ]</a>
      <a id="ring-rand" href="/versions/">[ Aleatorio ]</a>
      <a id="ring-next" href="/versions/">[ Siguiente &raquo; ]</a>
      <a href="/versions/">[ Lista ]</a>
    </p>
    <p style="font-size:.8rem;color:#8f8">20 versiones del mismo portafolio, una por cada estilo de la historia del dise&ntilde;o web.</p>
  </div>

  <div class="badges">
    <span class="badge ns">Netscape&nbsp;Now!</span>
    <span class="badge res">Best viewed 800&times;600</span>
    <span class="badge made">Made with Notepad</span>
    <span class="badge css-off">Times New Roman</span>
  </div>

  <p class="updated">&#9998; &Uacute;ltima actualizaci&oacute;n: diciembre de 2026</p>

  <hr class="hr">

  <div class="foot">
    <p><b style="color:#fff">Versi&oacute;n &laquo;Web amateur&raquo;.</b> GeoCities naci&oacute; en noviembre de 1994
    (primero como &laquo;Beverly Hills Internet&raquo;); en 1995 reg&aacute;l&oacute; p&aacute;ginas a sus
    &laquo;homesteaders&raquo;, que eleg&iacute;an un barrio (Hollywood, RodeoDrive, SiliconValley&hellip;)
    para su URL. Yahoo! lo compr&oacute; en 1999 y lo cerr&oacute; en 2009. Esta es la est&eacute;tica
    &laquo;brillante, personal, lenta y en construcci&oacute;n&raquo; que Olia Lialina llam&oacute;
    <i>web vernacular</i>, hoy preservada por Lialina y Dragan Espenschied. Un sitio de la &eacute;poca
    era de varias p&aacute;ginas, enlazadas por su barra de botones &mdash; como esta.</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual:
    <a href="/">ivansantander.com</a></p>
  </div>

</div>
${script()}`;
}

function script() {
  return `<script>
(function(){
  try{
    var key='gc-visits-ivan';
    var n=(parseInt(localStorage.getItem(key)||'0',10)||0)+1;
    localStorage.setItem(key,String(n));
    var s=String(n), hit=document.getElementById('hit'), counter=hit?hit.parentNode:null;
    if(counter){ var padded=('000000'+s).slice(-6); counter.querySelectorAll('b').forEach(function(b,i){ b.textContent=padded.charAt(i); }); }
    var hn=document.getElementById('hitnum'); if(hn) hn.textContent=s;
  }catch(e){}

  var RING=${JSON.stringify(RING)}, here='geocities', i=RING.indexOf(here);
  var prev=RING[(i-1+RING.length)%RING.length], next=RING[(i+1)%RING.length], base='/versions/';
  var ep=document.getElementById('ring-prev'); if(ep) ep.href=base+prev+'/';
  var en=document.getElementById('ring-next'); if(en) en.href=base+next+'/';
  var er=document.getElementById('ring-rand');
  if(er) er.addEventListener('click',function(ev){ ev.preventDefault();
    var pool=RING.filter(function(x){return x!==here;}); window.location.href=base+pool[Math.floor(Math.random()*pool.length)]+'/'; });

  var btn=document.getElementById('midi'), ctx=null, timer=null, playing=false, step=0;
  var MELODY=[392,0,523,0,659,523,659,784,0,659,523,587,0,523,440,0,392,0,440,523,659,523,440,392,0,0], TEMPO=160;
  function note(freq){ if(!freq) return; var o=ctx.createOscillator(), g=ctx.createGain();
    o.type='square'; o.frequency.value=freq;
    g.gain.setValueAtTime(0.0001,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.08,ctx.currentTime+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+TEMPO/1000*0.9);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+TEMPO/1000); }
  function tk(){ note(MELODY[step%MELODY.length]); step++; }
  function start(){ try{ var AC=window.AudioContext||window.webkitAudioContext; ctx=new AC();
    playing=true; step=0; tk(); timer=setInterval(tk,TEMPO); btn.innerHTML='\\u25A0 Apagar la m\\u00FAsica'; }catch(e){} }
  function stop(){ playing=false; if(timer){clearInterval(timer);timer=null;} if(ctx){ctx.close();ctx=null;} btn.innerHTML='\\u266B Encender la m\\u00FAsica'; }
  if(btn) btn.addEventListener('click',function(){ playing?stop():start(); });
})();
</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'geocities',
  title: 'Web amateur (GeoCities, 1994) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Web amateur (GeoCities, 1994)`, body: chrome(p, '', homeMain(p)) },
      { path: 'trabajo', title: `Mi trabajo — ${name} (GeoCities)`, body: chrome(p, 'trabajo', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (GeoCities)`, body: chrome(p, 'sobre', sobreMain(p)) },
      { path: 'proyectos', title: `Mis proyectos — ${name} (GeoCities)`, body: chrome(p, 'proyectos', proyectosMain(p)) },
      { path: 'contacto', title: `Contáctame — ${name} (GeoCities)`, body: chrome(p, 'contacto', contactoMain(p)) },
    ];
  },
};

/* ── Estilo (igual en todas las páginas) ───────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap" rel="stylesheet">
<style>
/* ── /versions/geocities/ — página personal de GeoCities, multipágina ────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{ --lime:#00ff00; --cyan:#00ffff; --magenta:#ff00ff; --yellow:#ffff00; --link:#3b5bff; }
*{box-sizing:border-box}
body{margin:0;color:#ffffff;text-align:center;line-height:1.5;
  font-family:"Comic Neue","Comic Sans MS",cursive,system-ui;
  background:#000011 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' fill='%23000011'/%3E%3Ccircle cx='8' cy='12' r='1' fill='%23ffffff'/%3E%3Ccircle cx='41' cy='27' r='1.2' fill='%23ffffff'/%3E%3Ccircle cx='54' cy='50' r='1' fill='%23cceeff'/%3E%3Ccircle cx='22' cy='47' r='.8' fill='%23ffffff'/%3E%3Ccircle cx='31' cy='6' r='.9' fill='%23ffffcc'/%3E%3Ccircle cx='60' cy='15' r='.7' fill='%23ffffff'/%3E%3Ccircle cx='14' cy='34' r='.7' fill='%23ffffff'/%3E%3C/svg%3E");}
.page{max-width:780px;margin:0 auto;padding:10px 12px 60px}
a{color:var(--link);text-decoration:underline}
a:visited{color:#9b59ff}
a:hover{color:#ff2a2a;background:var(--yellow)}
p{margin:.5em 0}
.marquee{overflow:hidden;white-space:nowrap;border-top:2px ridge var(--cyan);border-bottom:2px ridge var(--cyan);background:#000;padding:4px 0;margin:0 0 8px}
.marquee span{display:inline-block;padding-left:100%;animation:scroll 18s linear infinite;color:var(--yellow);font-weight:700;letter-spacing:.04em}
@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-100%)}}
.blink{animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.new{color:#ff0000;font-weight:700;font-family:"Times New Roman",serif}
.construction{display:inline-block;margin:8px auto;padding:7px 16px;color:#000;font-weight:700;letter-spacing:.06em;border:3px solid #000;background:repeating-linear-gradient(45deg,#ffcc00 0 16px,#111 16px 32px);background-size:45px 45px;animation:barber 1s linear infinite}
.construction b{background:#ffcc00;padding:2px 8px;border:1px solid #000}
@keyframes barber{from{background-position:0 0}to{background-position:45px 0}}
h1.wordart{font-size:clamp(2rem,7vw,3.4rem);margin:10px 0 2px;line-height:1.05;font-weight:700;
  background:linear-gradient(#fff 10%,var(--yellow) 35%,#ff8a00 55%,#ff0062 80%);-webkit-background-clip:text;background-clip:text;color:transparent;
  -webkit-text-stroke:1px #40005a;filter:drop-shadow(2px 2px 0 #000) drop-shadow(0 0 6px rgba(255,0,180,.5))}
.net-home{color:var(--cyan);font-style:italic}
.counter{display:inline-flex;gap:2px;padding:4px;background:#000;border:3px inset #888;margin:2px}
.counter b{font-family:"Courier New",monospace;font-weight:700;background:#111;color:var(--lime);padding:2px 5px;border:1px solid #333;font-size:1.1rem;text-shadow:0 0 5px var(--lime)}
.navbar{margin:12px auto}
.navbar a{display:inline-block;margin:3px;padding:5px 12px;color:#000;background:#c0c0c0;text-decoration:none;font-weight:700;border:3px outset #e8e8e8}
.navbar a:hover{background:var(--yellow);border-style:inset;color:#000}
.navbar a:visited{color:#000}
.navbar a.on{background:var(--yellow);border-style:inset}
button.midi{font-family:inherit;font-weight:700;cursor:pointer;margin:6px;padding:5px 14px;color:#000;background:#c0c0c0;border:3px outset #e8e8e8}
button.midi:active{border-style:inset}
.hr{height:5px;border:0;margin:16px 0;background:linear-gradient(90deg,#ff0000,#ff9900,#ffee00,#33cc33,#0099ff,#9933ff,#ff0000);background-size:200% 100%;animation:rb 6s linear infinite}
@keyframes rb{from{background-position:0 0}to{background-position:200% 0}}
.box{border:4px ridge var(--magenta);background:rgba(0,0,40,.72);padding:14px;margin:14px auto;max-width:720px;text-align:left}
.box.center{text-align:center}
h2.section{font-family:"Times New Roman",Georgia,serif;color:var(--cyan);font-size:1.5rem;margin:6px 0;letter-spacing:.14em;text-shadow:2px 2px 0 #4a004a}
table{border-collapse:collapse;margin:8px auto;width:100%}
td{border:2px groove #6a6a9a;padding:10px;vertical-align:top;color:#eaf6ff}
.shotcell{width:200px;text-align:center;background:rgba(0,0,0,.35)}
.casecell{background:rgba(10,10,40,.5)}
.casename{font-weight:700;color:var(--yellow);font-size:1.1rem;margin:0 0 2px}
.casemeta{color:#9fe3ff;font-size:.85rem;margin:0 0 6px;text-transform:uppercase;letter-spacing:.06em}
.stackline{color:#c9ffd0;font-size:.9rem}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border:4px ridge #c0c0c0;background:#000}
.phones{display:inline-flex;gap:4px;flex-wrap:wrap;justify-content:center}
.shot.phone{width:50px;height:100px;object-fit:cover;object-position:top center;border-width:3px}
.profile{display:inline-block;text-align:left;border:4px ridge var(--yellow);background:#00003a;padding:10px 18px;margin:8px auto}
.profile b{color:var(--yellow)}
ul.gc{list-style:none;padding:0;margin:8px 0;text-align:left}
ul.gc li{padding:3px 0 3px 22px;position:relative}
ul.gc li::before{content:"\\25BA";color:var(--magenta);position:absolute;left:4px}
.job b{color:var(--yellow)}.job .r{color:#fff;font-weight:700}
.keys{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-start;margin:4px 0 10px}
.keys .key{background:#c0c0c0;color:#000;border:2px outset #e8e8e8;padding:1px 7px;font-size:.85rem;font-weight:700}
.ring{border:4px ridge var(--lime);background:#001500;padding:12px;margin:14px auto;max-width:560px}
.ring .title{color:var(--lime);font-weight:700;letter-spacing:.04em}
.ring .nav a{margin:3px;display:inline-block;padding:4px 10px;background:#c0c0c0;color:#000;border:3px outset #e8e8e8;text-decoration:none;font-weight:700}
.ring .nav a:hover{background:var(--lime)}
.badges{margin:12px auto}
.badge{display:inline-block;margin:4px;padding:5px 9px;font-size:.72rem;font-weight:700;border:2px solid #000;font-family:"Courier New",monospace}
.badge.ns{background:#000;color:#fff;border-color:#888}
.badge.res{background:#0000aa;color:#fff}
.badge.made{background:#dddddd;color:#000}
.badge.css-off{background:#c0c0c0;color:#000}
.foot{max-width:680px;margin:18px auto 0;color:#aab;font-size:.8rem;line-height:1.6;text-align:center}
.foot a{color:var(--cyan)}
.updated{color:var(--yellow);font-size:.82rem}
@media (prefers-reduced-motion:reduce){*{animation:none !important}}
@media (max-width:560px){ table,td{display:block;width:auto} .shotcell{width:auto} }
</style>

`;
