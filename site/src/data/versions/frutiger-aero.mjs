// @ts-check
/**
 * Renderizador de la versión «Frutiger Aero» (~2006-2010) — MULTIPÁGINA.
 *
 * El look glassy y naturalista de la era Windows Vista/7: vidrio esmerilado
 * (backdrop-blur), translucidez, brillos, cielos azules que bajan a hierba
 * verde, bokeh y lens flare, colores vibrantes azul-verde. Varias páginas
 * reales con URL propia. Aquí SÍ hay imágenes (usa `case.media`).
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Frutiger Aero» y «Windows Aero» (Wikipedia). Nombre = fuente
 * Frutiger + Windows Aero; Aero salió en Windows Vista (2006) y Windows 7
 * (2009); la UI usaba Segoe UI (la Frutiger nunca se usó en una UI mayor).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/frutiger-aero/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── Contenido por página ──────────────────────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <section class="glass hero">
        <h1>${esc(p.profile.name)}</h1>
        <p class="role">${esc(p.profile.roleFull)}</p>
        <p class="lead">${esc(p.profile.lead)}</p>
        <p class="cta"><a class="aero-btn" href="${url('trabajo')}">Ver mi trabajo</a> <a class="aero-btn alt" href="${url('contacto')}">Hablemos</a></p>
      </section>
      <div class="stats">
${p.numbers.map(n => `        <div class="glass stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
      </div>
      <h2 class="h2">Explora</h2>
      <div class="feat">
        <a class="glass card" href="${url('trabajo')}"><span class="fi">&#128188;</span><b>Trabajo en empresa</b><span>${esc(p.cases.length)} casos con pantallas reales</span></a>
        <a class="glass card" href="${url('sobre')}"><span class="fi">&#128100;</span><b>Sobre m&iacute;</b><span>Trayectoria, forma de trabajar y stack</span></a>
        <a class="glass card" href="${url('proyectos')}"><span class="fi">&#129520;</span><b>Proyectos propios</b><span>${esc(p.projects.length)} cosas que construyo por fuera</span></a>
        <a class="glass card" href="${url('contacto')}"><span class="fi">&#9993;</span><b>Contacto</b><span>Arquitectura, liderazgo y producto</span></a>
      </div>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const cards = p.cases.map(c => `      <article class="glass wcard">
        <div class="shotcell">${shotImg(c.media)}</div>
        <div class="wbody">
          <h3>${esc(c.name)}</h3>
          <p class="meta">${esc(c.meta)}</p>
          <p>${esc(c.description)}</p>
          <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join(' ')}</p>${c.link ? `
          <p><a class="aero-btn sm" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)}</a></p>` : ''}
        </div>
      </article>`).join('\n');
  return `      <div class="glass titlecard"><h1>${esc(p.copy.casesTitle)}</h1><p class="lead">${esc(p.copy.casesIntro)}</p></div>
${cards}`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <div class="glass titlecard"><h1>${esc(p.copy.aboutHeading)}</h1><p class="lead">${esc(p.copy.aboutLead)}</p></div>
      <div class="facts">
${p.facts.map(f => `        <div class="glass fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
      </div>
      <h2 class="h2">${esc(p.copy.numbersTitle)}</h2>
      <div class="stats">
${p.numbers.map(n => `        <div class="glass stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
      </div>
      <h2 class="h2">${esc(p.copy.experienceTitle)}</h2>
      <div class="glass block"><ul class="tl">
${p.experience.map(j => `        <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
      </ul></div>
      <h2 class="h2">C&oacute;mo trabajo y lidero</h2>
      <div class="cols">
        <div class="glass panel"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
        </ul></div>
        <div class="glass panel"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
        </ul></div>
      </div>
      <h2 class="h2">${esc(p.copy.stackTitle)}</h2>
      <div class="glass block">
${p.stackGroups.map(g => `        <p class="gk"><b>${esc(g.label)}</b></p>
        <div class="tags">${g.items.map(x => `<span class="tag">${esc(x)}</span>`).join(' ')}</div>`).join('\n')}
      </div>
      <h2 class="h2">${esc(p.copy.hobbiesTitle)}</h2>
      <div class="feat">
${p.hobbies.map(h => `        <div class="glass card"><b>${esc(h.title)}</b><span>${esc(h.desc)}</span></div>`).join('\n')}
      </div>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <div class="glass titlecard"><h1>${esc(p.copy.projectsTitle)}</h1><p class="lead">${esc(p.copy.projectsIntro)}</p></div>
      <div class="glass block"><ul class="plist">
${p.projects.map(pr => `        <li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
      </ul></div>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <section class="glass hero">
        <h1>${esc(p.copy.contactHeading)}</h1>
        <p class="lead">${esc(p.copy.contactBody)}</p>
        <p class="cta">
          <a class="aero-btn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a>
          <a class="aero-btn alt" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </p>
        <p class="locf">${esc(p.profile.location)}</p>
      </section>`;
}

/* ── Chrome ────────────────────────────────────────────────────────────────── */

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ content) {
  const nav = NAV.map(n => `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
  return STYLE +
`<div class="sky"><span class="bokeh b1"></span><span class="bokeh b2"></span><span class="bokeh b3"></span><span class="bokeh b4"></span><span class="flare"></span></div>
<div class="page">
  <header class="glass bar">
    <a class="logo" href="${url('')}">${esc(p.profile.name)}</a>
    <nav class="nav">
${nav}
    </nav>
  </header>

  <main class="main">
${content}
  </main>

  <footer class="glass foot">
    <p><b>Versi&oacute;n &laquo;Frutiger Aero&raquo;.</b> El look glassy y naturalista de la era de Windows Vista (2006) y 7
    (2009): vidrio translúcido, brillos, cielos azules que bajan a hierba verde, bokeh y colores vibrantes. El nombre une
    la tipograf&iacute;a Frutiger y el lenguaje Windows Aero. Un sitio multip&aacute;gina, como entonces.</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
  </footer>
</div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'frutiger-aero',
  title: 'Frutiger Aero (2006) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Frutiger Aero (2006)`, body: chrome(p, '', homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Frutiger Aero)`, body: chrome(p, 'trabajo', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Frutiger Aero)`, body: chrome(p, 'sobre', sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Frutiger Aero)`, body: chrome(p, 'proyectos', proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Frutiger Aero)`, body: chrome(p, 'contacto', contactoMain(p)) },
    ];
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,400;0,600;0,700;0,800;0,900&display=swap" rel="stylesheet">
<style>
/* ── /versions/frutiger-aero/ — Frutiger Aero (2006), multipágina ────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{ --ink:#0d3b52; --aero:#1a8fd0; --aero2:#0f6fab; --green:#4e9c2a; --font:"Mulish","Segoe UI","Helvetica Neue",Arial,sans-serif; }
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--font);color:var(--ink);line-height:1.55;min-height:100vh;position:relative;
  background:linear-gradient(180deg,#3aa0e6 0%,#7cc8f0 26%,#b7e6d6 50%,#9fd36a 70%,#5aa52c 100%) fixed,#7cc8f0}
/* cielo: bokeh + lens flare, fijos */
.sky{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.bokeh{position:absolute;border-radius:50%;filter:blur(3px);opacity:.55;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.95),rgba(255,255,255,0) 70%)}
.b1{width:220px;height:220px;left:8%;top:14%}
.b2{width:120px;height:120px;left:68%;top:26%;opacity:.4}
.b3{width:80px;height:80px;left:40%;top:8%;opacity:.5}
.b4{width:160px;height:160px;left:82%;top:52%;background:radial-gradient(circle at 35% 30%,rgba(190,255,170,.9),rgba(190,255,170,0) 70%);opacity:.45}
.flare{position:absolute;right:-60px;top:-80px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.85),rgba(255,255,255,0) 60%)}

.page{max-width:940px;margin:0 auto;padding:22px 18px 40px}
a{color:var(--aero2)}

/* vidrio Aero */
.glass{background:rgba(255,255,255,.34);-webkit-backdrop-filter:blur(16px) saturate(1.35);backdrop-filter:blur(16px) saturate(1.35);
  border:1px solid rgba(255,255,255,.65);border-radius:18px;box-shadow:0 10px 34px rgba(8,48,78,.22),inset 0 1px 0 rgba(255,255,255,.85);position:relative;overflow:hidden}
.glass::before{content:"";position:absolute;left:0;right:0;top:0;height:42%;background:linear-gradient(rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}

/* barra superior */
.bar{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:12px 18px;margin-bottom:16px}
.logo{font-weight:900;font-size:1.5rem;letter-spacing:-.01em;color:#0d3b52;text-decoration:none;text-shadow:0 1px 0 rgba(255,255,255,.6)}
.nav{display:flex;gap:6px;flex-wrap:wrap;position:relative;z-index:1}
.nav a{text-decoration:none;font-weight:800;color:#0d4f6e;padding:.42em 1em;border-radius:20px;
  background:linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,.2));border:1px solid rgba(255,255,255,.7)}
.nav a:hover{background:linear-gradient(rgba(255,255,255,.8),rgba(255,255,255,.4))}
.nav a.on{color:#fff;border-color:rgba(255,255,255,.8);background:linear-gradient(#49b7f0,var(--aero) 55%,var(--aero2));text-shadow:0 1px 1px rgba(0,0,0,.3)}

.main>*+*{margin-top:16px}
h1{font-weight:900;font-size:clamp(1.9rem,4.6vw,2.9rem);line-height:1.08;letter-spacing:-.02em;color:#0d3b52;text-shadow:0 1px 0 rgba(255,255,255,.5)}
.hero{padding:30px 32px}
.hero .role{color:#15688f;font-weight:700;font-size:1.1rem;margin-top:4px}
.lead{color:#1b4f6b;font-size:1.12rem;max-width:62ch;margin:10px 0 2px}
h2.h2{font-weight:900;font-size:1.5rem;color:#fff;text-shadow:0 2px 6px rgba(10,60,90,.5);margin:6px 2px}
.titlecard{padding:22px 26px}
.cta{margin-top:18px;position:relative;z-index:1}

.aero-btn{display:inline-block;text-decoration:none;color:#fff;font-weight:800;padding:.7em 1.5em;border-radius:24px;margin:4px 6px 4px 0;
  background:linear-gradient(#5cc0f3,var(--aero) 52%,var(--aero2));border:1px solid rgba(255,255,255,.6);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 4px 10px rgba(10,80,130,.35);text-shadow:0 1px 1px rgba(0,0,0,.3);position:relative}
.aero-btn.alt{background:linear-gradient(#8ed466,var(--green) 52%,#3a7d18)}
.aero-btn.sm{padding:.45em 1em;font-size:.95rem}
.aero-btn:hover{filter:brightness(1.06)}

.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.stat{text-align:center;padding:16px 8px}
.stat b{display:block;font-size:2rem;font-weight:900;color:#0f6fab}
.stat span{font-size:.82rem;color:#2a5f7a;display:block;margin-top:3px;line-height:1.3;position:relative;z-index:1}

.feat{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.card{display:block;text-decoration:none;color:inherit;padding:16px 18px}
.card:hover{background:rgba(255,255,255,.5)}
.card .fi{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;font-size:24px;margin-bottom:8px;
  background:linear-gradient(#6fd0a0,#2f9c6a);box-shadow:inset 0 2px 3px rgba(255,255,255,.7),0 2px 5px rgba(0,0,0,.2)}
.card b{display:block;font-size:1.12rem;color:#0d3b52;position:relative;z-index:1}
.card span{color:#2a5f7a;font-size:.92rem;position:relative;z-index:1}

.wcard{display:flex;gap:18px;padding:18px 20px}
.shotcell{flex:0 0 190px;text-align:center}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:12px;border:3px solid rgba(255,255,255,.85);box-shadow:0 4px 14px rgba(0,0,0,.28)}
.phones{display:inline-flex;gap:5px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:52px;height:108px;border-width:2px}
.wbody{position:relative;z-index:1}
.wbody h3{font-size:1.4rem;font-weight:900;color:#0d3b52}
.meta{color:#4a7f98;font-size:.82rem;text-transform:uppercase;letter-spacing:.06em;margin:1px 0 7px}
.tags{margin-top:8px}
.tag{display:inline-block;font-size:.82rem;font-weight:700;color:#0f5a7e;background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,.35));border:1px solid rgba(255,255,255,.8);border-radius:12px;padding:1px 10px;margin:2px}

.facts{display:flex;flex-wrap:wrap;gap:10px}
.fact{padding:8px 14px}
.fact .k{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#4a7f98;position:relative;z-index:1}
.fact .v{font-weight:800;color:#0d3b52;position:relative;z-index:1}
.block{padding:16px 20px;position:relative}
.block>*{position:relative;z-index:1}
ul.tl{list-style:none}ul.tl li{padding:5px 0 5px 18px;position:relative}
ul.tl li::before{content:"";position:absolute;left:2px;top:11px;width:8px;height:8px;border-radius:50%;background:linear-gradient(#6fd0a0,#2f9c6a)}
.tl .r{font-weight:800;color:#0d3b52}.tl .t{color:#2a5f7a}
.gk{color:#0f6fab;font-weight:800;margin:8px 0 4px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{padding:16px 18px}
.panel h4{color:#0f6fab;margin-bottom:6px;position:relative;z-index:1}
.panel ul{position:relative;z-index:1}.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#0d3b52}
ul.plist{list-style:none}ul.plist li{padding:7px 0;border-bottom:1px solid rgba(255,255,255,.5)}ul.plist li:last-child{border-bottom:0}
ul.plist b{color:#0d3b52}ul.plist .t{color:#2a5f7a}
.locf{color:#2a5f7a;margin-top:12px;position:relative;z-index:1}

.foot{padding:20px 24px;color:#1b4f6b;font-size:.9rem;line-height:1.6;margin-top:18px}
.foot>*{position:relative;z-index:1}

@media (max-width:640px){
  .stats{grid-template-columns:repeat(2,1fr)}
  .feat,.cols{grid-template-columns:1fr}
  .wcard{flex-direction:column}.shotcell{flex:none}
}
</style>

`;
