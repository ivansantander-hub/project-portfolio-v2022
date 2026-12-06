// @ts-check
/**
 * Renderizador de la versión «Web 2.0 Gloss» (~2004-2008) — MULTIPÁGINA.
 *
 * La estética glossy de la Web 2.0: botones «gel» brillantes, reflejos,
 * degradados, esquinas muy redondeadas, tipografía grande, colores saturados
 * (verde como color estrella), badge «BETA» en estrella ladeado, tag cloud del
 * stack, búsqueda instantánea real en proyectos y un «fat footer». Varias
 * páginas reales con URL propia. Aquí SÍ hay imágenes (usa `case.media`).
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Web 2.0» (Wikipedia; término de Darcy DiNucci 1999, popularizado por
 * O'Reilly y Dale Dougherty en la Web 2.0 Conference de 2004); guía de estilo
 * Web 2.0 de Ben Hunt (2006) y análisis de la época.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/web-2-0/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Puntos de una estrella/destello (para el badge BETA y los flashes). */
function starburst(cx, cy, spikes, outer, inner) {
  const pts = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = Math.PI * i / spikes - Math.PI / 2;
    pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
  }
  return pts.join(' ');
}

const BETA = `<svg class="beta" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${starburst(50, 50, 16, 49, 38)}" fill="#ff5a3c" stroke="#fff" stroke-width="3"/><text x="50" y="58" text-anchor="middle" fill="#fff" font-size="26" font-weight="800" font-family="Nunito,Arial,sans-serif">beta</text></svg>`;

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

const TAG_SIZES = ['t1', 't2', 't3', 't4', 't2', 't3', 't1', 't4', 't2'];

/* ── Contenido por página ──────────────────────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <section class="welcome">
        <h1 class="big">Construyo producto con IA todos los d&iacute;as.</h1>
        <p class="sub">${esc(p.profile.lead)}</p>
        <p class="cta"><a class="gel green" href="${url('trabajo')}">Ver mi trabajo</a> <a class="gel blue" href="${url('contacto')}">Hablemos</a></p>
      </section>
      <div class="stats">
${p.numbers.map(n => `        <div class="stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
      </div>
      <h2 class="h2">Explora</h2>
      <div class="feat">
        <a class="card" href="${url('trabajo')}"><span class="fi green">&#128188;</span><b>Trabajo en empresa</b><span>${esc(p.cases.length)} casos con pantallas reales</span></a>
        <a class="card" href="${url('sobre')}"><span class="fi blue">&#128100;</span><b>Sobre m&iacute;</b><span>Trayectoria, forma de trabajar y stack</span></a>
        <a class="card" href="${url('proyectos')}"><span class="fi orange">&#129520;</span><b>Proyectos propios</b><span>${esc(p.projects.length)} cosas que construyo por fuera</span></a>
        <a class="card" href="${url('contacto')}"><span class="fi pink">&#9993;</span><b>Contacto</b><span>Arquitectura, liderazgo y producto</span></a>
      </div>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const cards = p.cases.map(c => `      <article class="wcard">
        <div class="shotcell">${shotImg(c.media)}</div>
        <div class="wbody">
          <h3>${esc(c.name)}</h3>
          <p class="meta">${esc(c.meta)}</p>
          <p>${esc(c.description)}</p>
          <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join(' ')}</p>${c.link ? `
          <p><a class="gel green sm" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)}</a></p>` : ''}
        </div>
      </article>`).join('\n');
  return `      <h1 class="big">${esc(p.copy.casesTitle)}</h1>
      <p class="sub">${esc(p.copy.casesIntro)}</p>
${cards}`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const tags = p.stackGroups.flatMap(g => g.items);
  const cloud = tags.map((x, i) => `<span class="cl ${TAG_SIZES[i % TAG_SIZES.length]}">${esc(x)}</span>`).join(' ');
  return `      <h1 class="big">${esc(p.copy.aboutHeading)}</h1>
      <p class="sub">${esc(p.copy.aboutLead)}</p>
      <div class="facts">
${p.facts.map(f => `        <div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
      </div>
      <h2 class="h2">${esc(p.copy.numbersTitle)}</h2>
      <div class="stats">
${p.numbers.map(n => `        <div class="stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
      </div>
      <h2 class="h2">${esc(p.copy.experienceTitle)}</h2>
      <ul class="tl">
${p.experience.map(j => `        <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
      </ul>
      <h2 class="h2">C&oacute;mo trabajo y lidero</h2>
      <div class="cols">
        <div class="panel"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
        </ul></div>
        <div class="panel"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
        </ul></div>
      </div>
      <h2 class="h2">${esc(p.copy.stackTitle)}</h2>
      <div class="cloud">${cloud}</div>
      <h2 class="h2">${esc(p.copy.hobbiesTitle)}</h2>
      <div class="feat">
${p.hobbies.map(h => `        <div class="card"><b>${esc(h.title)}</b><span>${esc(h.desc)}</span></div>`).join('\n')}
      </div>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <h1 class="big">${esc(p.copy.projectsTitle)}</h1>
      <p class="sub">${esc(p.copy.projectsIntro)}</p>
      <div class="searchbox"><input type="search" id="filter" placeholder="Filtra mis proyectos&hellip;" autocomplete="off"></div>
      <ul class="plist" id="plist">
${p.projects.map(pr => `        <li class="pitem"><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
      </ul>
      <p class="noresult" id="noresult" hidden>No hay proyectos que coincidan.</p>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <h1 class="big">${esc(p.copy.contactHeading)}</h1>
      <p class="sub">${esc(p.copy.contactBody)}</p>
      <p class="cta">
        <a class="gel green" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a>
        <a class="gel blue" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
      </p>
      <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome ────────────────────────────────────────────────────────────────── */

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ content) {
  const nav = NAV.map(n => `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
  return STYLE +
`<div class="page">
  <header class="masthead">
    <div class="brand">
      <a class="logo" href="${url('')}" data-text="${esc(p.profile.name)}">${esc(p.profile.name)}</a>
      ${BETA}
      <p class="tagline">${esc(p.profile.roleFull)}</p>
    </div>
    <nav class="nav">
${nav}
    </nav>
  </header>

  <main class="main">
${content}
  </main>

  <footer class="fatfoot">
    <div class="cols">
      <div><h5>Secciones</h5><a href="${url('')}">Inicio</a><a href="${url('trabajo')}">Trabajo</a><a href="${url('sobre')}">Sobre m&iacute;</a><a href="${url('proyectos')}">Proyectos</a><a href="${url('contacto')}">Contacto</a></div>
      <div><h5>Otros sitios</h5><a href="/versions/">Todas las versiones</a><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><a href="/">ivansantander.com</a></div>
      <div class="about"><h5>Versi&oacute;n &laquo;Web 2.0 Gloss&raquo;</h5>
        <p>El look brillante de la Web 2.0: gel, reflejos, degradados, esquinas redondeadas, tipograf&iacute;a grande y badges &laquo;beta&raquo;. El t&eacute;rmino es de Darcy DiNucci (1999); O'Reilly y Dale Dougherty lo popularizaron en la Web 2.0 Conference de 2004. Un sitio multip&aacute;gina, como entonces.</p>
      </div>
    </div>
    <p class="copy">${esc(p.profile.name)} &middot; Hecho con &#10084; y mucho degradado.</p>
  </footer>
</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'web-2-0',
  title: 'Web 2.0 Gloss (2004) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Web 2.0 Gloss (2004)`, body: chrome(p, '', homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Web 2.0)`, body: chrome(p, 'trabajo', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Web 2.0)`, body: chrome(p, 'sobre', sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Web 2.0)`, body: chrome(p, 'proyectos', proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Web 2.0)`, body: chrome(p, 'contacto', contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>
/* ── /versions/web-2-0/ — Web 2.0 Gloss (2004), multipágina ──────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  --green:#7ab800; --green2:#5a9200; --blue:#2d8fdd; --blue2:#1b6fc0;
  --orange:#ff8a00; --pink:#ff4d9d; --ink:#223; --sky1:#eaf4ff; --sky2:#ffffff;
  --font:"Nunito","Helvetica Neue",Helvetica,Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--font);color:var(--ink);line-height:1.55;font-size:16px;
  background:linear-gradient(180deg,#cfe8ff 0%,#eaf4ff 220px,#f6fbff 460px,#ffffff 760px) fixed,#ffffff}
.page{max-width:920px;margin:0 auto;padding:0 18px 0}
a{color:var(--blue2)}

/* masthead */
.masthead{padding:26px 6px 0;position:relative}
.brand{position:relative;padding-bottom:10px}
.logo{display:inline-block;font-weight:900;font-size:clamp(2rem,6vw,3.2rem);letter-spacing:-.02em;text-decoration:none;color:#1a2b3c;position:relative}
/* reflejo bajo el logo */
.logo::after{content:attr(data-text);position:absolute;left:0;top:102%;transform:scaleY(-1);
  background:linear-gradient(#9fb3c6,transparent 70%);-webkit-background-clip:text;background-clip:text;color:transparent;opacity:.4;pointer-events:none}
.beta{position:absolute;width:62px;height:62px;top:-6px;transform:rotate(-14deg);margin-left:6px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}
.tagline{color:#4a5a6a;font-weight:700;font-size:1.05rem;margin-top:14px}

/* nav gel */
.nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 6px}
.nav a{text-decoration:none;font-weight:800;color:#2a4a66;padding:.5em 1.1em;border-radius:22px;border:1px solid #bcd6ee;
  background:linear-gradient(#ffffff,#e4f0fb);box-shadow:inset 0 1px 0 #fff,0 1px 2px rgba(0,0,0,.12)}
.nav a:hover{background:linear-gradient(#ffffff,#d2e7fa)}
.nav a.on{color:#fff;border-color:var(--green2);background:linear-gradient(#a4d94a,var(--green) 52%,var(--green2));text-shadow:0 1px 1px rgba(0,0,0,.25)}

.main{background:#fff;border:1px solid #d6e6f3;border-radius:18px;box-shadow:0 10px 30px rgba(30,80,140,.12);padding:28px 30px 34px;margin-top:8px}
h1.big{font-weight:900;font-size:clamp(1.8rem,4.5vw,2.8rem);line-height:1.08;letter-spacing:-.02em;color:#17344f}
.sub{font-size:1.15rem;color:#48596a;max-width:60ch;margin:10px 0 18px}
h2.h2{font-weight:800;font-size:1.4rem;color:#1c6fb0;margin:26px 0 12px}
.h2::after,h1.big::after{}

/* botones gel */
.gel{display:inline-block;text-decoration:none;color:#fff;font-weight:800;padding:.7em 1.5em;border-radius:26px;position:relative;
  text-shadow:0 1px 1px rgba(0,0,0,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 3px 6px rgba(0,0,0,.2);margin:4px 6px 4px 0}
.gel::before{content:"";position:absolute;left:5px;right:5px;top:3px;height:44%;border-radius:22px;background:linear-gradient(rgba(255,255,255,.75),rgba(255,255,255,0))}
.gel.sm{padding:.45em 1em;font-size:.95rem}
.gel.green{background:linear-gradient(#a4d94a,var(--green) 52%,var(--green2))}
.gel.blue{background:linear-gradient(#73bdf0,var(--blue) 52%,var(--blue2))}
.gel:hover{filter:brightness(1.05)}
.cta{margin-top:18px}

/* stats glossy */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:6px 0 4px}
.stat{text-align:center;border-radius:14px;padding:16px 8px;border:1px solid #cfe4f5;background:linear-gradient(#ffffff,#eaf4ff);box-shadow:inset 0 1px 0 #fff}
.stat b{display:block;font-size:2rem;font-weight:900;color:var(--green2)}
.stat span{font-size:.82rem;color:#5a6a79;line-height:1.3;display:block;margin-top:3px}

/* feature cards */
.feat{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:6px}
.card{display:block;text-decoration:none;color:inherit;border-radius:16px;border:1px solid #d6e6f3;padding:16px 18px;
  background:linear-gradient(#ffffff,#f3f9ff);box-shadow:0 2px 6px rgba(30,80,140,.08)}
.card:hover{background:linear-gradient(#ffffff,#e7f2ff);border-color:#aacdee}
.card .fi{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;font-size:24px;margin-bottom:8px;
  box-shadow:inset 0 2px 3px rgba(255,255,255,.7),0 2px 4px rgba(0,0,0,.18)}
.fi.green{background:linear-gradient(#a4d94a,var(--green2))}
.fi.blue{background:linear-gradient(#73bdf0,var(--blue2))}
.fi.orange{background:linear-gradient(#ffc061,#e07c00)}
.fi.pink{background:linear-gradient(#ff8dc0,#e23a85)}
.card b{display:block;font-size:1.15rem;color:#17344f}
.card span{color:#5a6a79;font-size:.92rem}

/* casos */
.wcard{display:flex;gap:18px;padding:18px 0;border-bottom:1px solid #eaf0f6}
.wcard:last-child{border-bottom:0}
.shotcell{flex:0 0 190px;text-align:center}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:12px;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.2)}
.phones{display:inline-flex;gap:5px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:52px;height:108px;border-width:2px}
.wbody h3{font-size:1.4rem;font-weight:900;color:#17344f}
.meta{color:#7a8a99;font-size:.82rem;text-transform:uppercase;letter-spacing:.06em;margin:1px 0 7px}
.tags{margin-top:8px}
.tag{display:inline-block;font-size:.82rem;font-weight:700;color:#2a6a2a;background:linear-gradient(#f0fbe0,#dcf0c0);border:1px solid #bfe08f;border-radius:12px;padding:1px 10px;margin:2px}

.facts{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 4px}
.fact{border-radius:12px;border:1px solid #d6e6f3;background:linear-gradient(#fff,#f3f9ff);padding:8px 13px}
.fact .k{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#8aa0b4}
.fact .v{font-weight:800;color:#17344f}
ul.tl{list-style:none}ul.tl li{padding:5px 0 5px 18px;position:relative}
ul.tl li::before{content:"";position:absolute;left:2px;top:11px;width:8px;height:8px;border-radius:50%;background:linear-gradient(#a4d94a,var(--green2))}
.tl .r{font-weight:800;color:#17344f}.tl .t{color:#58687a}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{border-radius:14px;border:1px solid #d6e6f3;background:linear-gradient(#fff,#f3f9ff);padding:14px 16px}
.panel h4{color:#1c6fb0;margin-bottom:6px}.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#17344f}

/* tag cloud */
.cloud{line-height:2.1;padding:6px 2px}
.cloud .cl{display:inline-block;margin:2px 8px;font-weight:800;text-decoration:none}
.cloud .t1{font-size:.95rem;color:#7a8a99}
.cloud .t2{font-size:1.2rem;color:var(--blue)}
.cloud .t3{font-size:1.55rem;color:var(--green2)}
.cloud .t4{font-size:1.95rem;color:var(--orange)}

.hob,.feat .card span{}
/* proyectos + búsqueda */
.searchbox{margin:6px 0 14px}
.searchbox input{width:100%;max-width:420px;font:inherit;font-size:1.05rem;padding:.6em 1.1em;border-radius:24px;border:2px solid #bcd6ee;
  background:linear-gradient(#f3f9ff,#fff);box-shadow:inset 0 2px 4px rgba(0,0,0,.06);outline:none}
.searchbox input:focus{border-color:var(--green)}
ul.plist{list-style:none}
.pitem{border-radius:12px;border:1px solid #e3edf6;background:linear-gradient(#fff,#f6fbff);padding:11px 15px;margin-bottom:8px}
.pitem b{color:#17344f}.pitem .t{color:#6a7a89}
.noresult{color:#8a4a4a;font-weight:700;padding:8px 2px}
.loc{color:#7a8a99;margin-top:10px}

/* fat footer */
.fatfoot{margin:26px 0 40px;border-radius:18px;color:#dce9f5;padding:26px 30px 18px;
  background:linear-gradient(#2a3d52,#16263a)}
.fatfoot .cols{display:grid;grid-template-columns:1fr 1fr 2fr;gap:22px}
.fatfoot h5{color:#9fd04a;font-size:1rem;margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em}
.fatfoot a{display:block;color:#bcd0e4;text-decoration:none;padding:2px 0;font-weight:700}
.fatfoot a:hover{color:#fff;text-decoration:underline}
.fatfoot .about p{color:#aec3d8;font-weight:400;font-size:.9rem;line-height:1.6}
.fatfoot .copy{margin-top:16px;border-top:1px solid #33475c;padding-top:12px;color:#8ba1b6;font-size:.85rem;text-align:center}

@media (max-width:640px){
  .stats{grid-template-columns:repeat(2,1fr)}
  .feat,.cols{grid-template-columns:1fr}
  .fatfoot .cols{grid-template-columns:1fr}
  .wcard{flex-direction:column}.shotcell{flex:none}
  .beta{position:static;display:inline-block;transform:rotate(-8deg)}
}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Búsqueda instantánea (muy «Web 2.0 / AJAX») en la página de proyectos.
  var f=document.getElementById('filter');
  if(f){
    var items=[].slice.call(document.querySelectorAll('#plist .pitem'));
    var none=document.getElementById('noresult');
    f.addEventListener('input', function(){
      var q=f.value.trim().toLowerCase(), shown=0;
      items.forEach(function(li){
        var ok=li.textContent.toLowerCase().indexOf(q)>=0;
        li.style.display=ok?'':'none'; if(ok) shown++;
      });
      if(none) none.hidden=shown>0;
    });
  }
})();
</script>`;
