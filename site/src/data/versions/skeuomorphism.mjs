// @ts-check
/**
 * Renderizador de la versión «Esqueumorfismo» (iOS 6 clásico) — MULTIPÁGINA.
 *
 * Mundo visual de escritorio físico: cuero, fieltro, latón grabado, aluminio,
 * vidrio y pantallas reales en biseles. Ahora como sitio de varias páginas
 * reales con URL propia (/versions/skeuomorphism/, /trabajo/, /sobre/,
 * /proyectos/, /contacto/), unidas por la placa de navegación. Aquí SÍ se
 * muestran `case.media`. GENERADA desde src/data/portfolio.mjs — no editar a mano.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NUM_ES = ['Cero', 'Una', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'];
const numEs = (/** @type {number} */ n) => NUM_ES[n] ?? String(n);

const BASE = '/versions/skeuomorphism/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

function mediaHtml(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `        <div class="phones">\n` +
      m.images.map(im =>
        `          <div class="bezel phone"><img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" width="${im.w}" height="${im.h}"></div>`
      ).join('\n') + `\n        </div>`;
  }
  const im = m.images[0];
  return `        <div class="bezel"><img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" width="${im.w}" height="${im.h}"></div>`;
}

/* ── Contenido por página ──────────────────────────────────────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <section class="hero" aria-label="Presentación">
    <div class="hero-grid">
      <div class="card-emboss">
        <div class="eyebrow">Producto · Desarrollo · IA</div>
        <h1>${esc(p.profile.name)}</h1>
        <div class="statement">${esc(p.profile.statement)}</div>
        <p class="lead">${esc(p.profile.lead)}</p>
        <div class="actions">
          <a class="btn btn-glass" href="${url('trabajo')}">Ver casos</a>
          <a class="btn btn-metal" href="${url('contacto')}">Escríbeme</a>
        </div>
      </div>
      <div class="gauges">
${p.stats.map(s => `        <div class="gauge"><div class="num">${esc(s.value)}</div><div class="lbl">${esc(s.label)}</div></div>`).join('\n')}
      </div>
    </div>
  </section>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const caseCards = p.cases.map(c => `      <article class="case"><span class="pin"></span>
${mediaHtml(c.media)}
        <h3>${esc(c.name)}</h3>
        <div class="meta">${esc(c.meta)}</div>
        <p>${esc(c.description)}</p>
        <div class="chips">${c.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div>${c.link ? `
        <a class="visit" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &rarr;</a>` : ''}
      </article>`).join('\n');
  return `  <section>
    <div class="sec-head">
      <span class="brass">Casos</span>
      <h2>${esc(p.copy.casesTitle)}</h2>
      <p>${esc(p.copy.casesIntro)}</p>
    </div>
    <div class="cases">
${caseCards}
      <article class="case" style="justify-content:center;text-align:center">
        <span class="pin"></span>
        <h3 style="margin-top:10px">De developer a TPO</h3>
        <p>${numEs(p.experience.length)} empresas, de desarrollador a Technical Product Owner. La historia completa está en «Sobre mí», con la trayectoria rol por rol.</p>
        <a class="btn btn-metal" href="${url('sobre')}" style="align-self:center">Ver trayectoria</a>
      </article>
    </div>
  </section>`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <section>
    <div class="sec-head">
      <span class="brass">Sobre mí</span>
      <h2>${esc(p.copy.aboutHeading)}</h2>
    </div>
    <div class="about">
      <div class="about-inner">
        <div class="facts">
${p.facts.map(f => `          <div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
        </div>
        <p class="lead-big">${esc(p.copy.aboutLead)}</p>

        <h3 class="block">${esc(p.copy.numbersTitle)}</h3>
        <div class="metrics">
${p.numbers.map(n => `          <div class="metric"><div class="num">${esc(n.value)}</div><div class="lbl">${esc(n.label)}</div></div>`).join('\n')}
        </div>

        <h3 class="block">${esc(p.copy.experienceTitle)}</h3>
        <div class="timeline">
${p.experience.map(j => `          <div class="job"><div class="org"><b>${esc(j.org)}</b><span>${esc(j.period)}</span></div>
${j.roles.map(r => `            <div class="role-line"><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span></div>`).join('\n')}
          </div>`).join('\n')}
        </div>

        <h3 class="block">Cómo trabajo y lidero</h3>
        <div class="cols2">
          <div class="note"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `            <li><b>${esc(w.title)}</b><span>${esc(w.desc)}</span></li>`).join('\n')}
          </ul></div>
          <div class="note"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `            <li><b>${esc(w.title)}</b><span>${esc(w.desc)}</span></li>`).join('\n')}
          </ul></div>
        </div>

        <h3 class="block">${esc(p.copy.stackTitle)}</h3>
${p.stackGroups.map(g => `        <div class="stack-group"><div class="gk">${esc(g.label)}</div><div class="keys">${g.items.map(x => `<span class="key">${esc(x)}</span>`).join('')}</div></div>`).join('\n')}

        <h3 class="block">${esc(p.copy.hobbiesTitle)}</h3>
        <div class="hobbies">
${p.hobbies.map(h => `          <div class="hobby"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
        </div>
      </div>
    </div>
  </section>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <section>
    <div class="sec-head">
      <span class="brass">Proyectos propios</span>
      <h2>${esc(p.copy.projectsHeading)}</h2>
      <p>${esc(p.copy.projectsIntro)}</p>
    </div>
    <div class="projects">
${p.projects.map(pr => `      <div class="tag"><div class="tt">${esc(pr.title)}</div><div class="rr">${esc(pr.note)}</div></div>`).join('\n')}
    </div>
  </section>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <section class="contact" style="margin-top:34px">
    <h2>${esc(p.copy.contactHeading)}</h2>
    <p>${esc(p.copy.contactBody)}</p>
    <div class="actions">
      <a class="btn btn-glass" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escríbeme en LinkedIn</a>
      <a class="btn btn-metal" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
    </div>
    <div class="loc">${esc(p.profile.location)}</div>
  </section>`;
}

/* ── Chrome ────────────────────────────────────────────────────────────────── */

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ content) {
  const nav = NAV.map(n => `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
  return STYLE +
`<header class="topbar">
  <div class="nameplate">
    <div class="engraved">${esc(p.profile.name)}<small>${esc(p.profile.roleShort)}</small></div>
    <nav class="menu">
${nav}
      <a href="${esc(p.links.versions)}">&larr; Versions</a>
    </nav>
  </div>
</header>

<div class="wrap">

${content}

  <footer>
    Versión esqueumórfica (iOS 6) del portafolio · un sitio multipágina, como en 2007 · <a href="${esc(p.links.versions)}">ver todas las versiones</a> · <a href="${esc(p.links.site)}">sitio actual</a>
  </footer>

</div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'skeuomorphism',
  title: 'Esqueumorfismo (2007) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Esqueumorfismo (2007)`, body: chrome(p, '', homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Esqueumorfismo)`, body: chrome(p, 'trabajo', trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Esqueumorfismo)`, body: chrome(p, 'sobre', sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Esqueumorfismo)`, body: chrome(p, 'proyectos', proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Esqueumorfismo)`, body: chrome(p, 'contacto', contactoMain(p)) },
    ];
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;1,600&family=Spline+Sans:wght@400;500;600;700&family=Cutive+Mono&display=swap" rel="stylesheet">
<style>
/* ── /versions/skeuomorphism/ — esqueumorfismo clásico (iOS 6), multipágina ──
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  color-scheme: dark;
  --felt-1:#1f3d2f;--felt-2:#162c22;--leather:#3a2a1c;
  --brass:#c9a25a;--ink:#2a2018;--paper-ink:#3b332a;--cream:#f4eedd;
  --metal-1:#e8eaed;--metal-2:#b9bfc6;--metal-3:#8e969f;
  --glass:#2f7bd8;--glass-2:#1b57a8;--screen:#0e1116;
  --font-display:"Playfair Display",Georgia,serif;
  --font-body:"Spline Sans",system-ui,sans-serif;
  --font-mono:"Cutive Mono",ui-monospace,monospace;
  --shadow-deep:0 22px 44px rgba(0,0,0,.45),0 6px 14px rgba(0,0,0,.35);
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{min-height:100%}
body{font-family:var(--font-body);color:var(--cream);line-height:1.55;-webkit-font-smoothing:antialiased;
  background:radial-gradient(120% 90% at 50% -10%,#2a5340 0%,var(--felt-1) 42%,var(--felt-2) 100%),var(--felt-2);
  background-attachment:fixed;position:relative}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.5;
  background-image:radial-gradient(rgba(255,255,255,.035) .5px,transparent .5px),radial-gradient(rgba(0,0,0,.14) .5px,transparent .5px);
  background-size:4px 4px,5px 5px;background-position:0 0,2px 2px}
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;box-shadow:inset 0 0 220px rgba(0,0,0,.55)}
.wrap{position:relative;z-index:1;max-width:1040px;margin:0 auto;padding:0 20px 90px}
a{color:inherit}
h1,h2,h3{font-family:var(--font-display);line-height:1.1;text-wrap:balance}
.brass{display:inline-block;padding:.5rem 1.1rem;border-radius:7px;color:var(--ink);font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;font-size:.74rem;
  background:linear-gradient(180deg,#e7cf94 0%,var(--brass) 45%,#9a7730 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -2px 3px rgba(0,0,0,.35),0 2px 4px rgba(0,0,0,.4);
  text-shadow:0 1px 0 rgba(255,255,255,.45),0 -1px 0 rgba(0,0,0,.25)}
header.topbar{position:relative;z-index:1;max-width:1040px;margin:26px auto 0;padding:0 20px}
.nameplate{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;
  padding:16px 22px;border-radius:12px;position:relative;
  background:linear-gradient(180deg,var(--metal-1),var(--metal-2) 55%,var(--metal-3));
  box-shadow:var(--shadow-deep),inset 0 1px 0 rgba(255,255,255,.9),inset 0 -3px 6px rgba(0,0,0,.25)}
.nameplate::before,.nameplate::after{content:"";position:absolute;top:50%;width:11px;height:11px;border-radius:50%;
  transform:translateY(-50%);background:radial-gradient(circle at 35% 30%,#fff,#9aa0a6 60%,#5c6166);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.9),0 1px 2px rgba(0,0,0,.4)}
.nameplate::before{left:12px}.nameplate::after{right:12px}
.nameplate .engraved{font-family:var(--font-display);font-weight:800;font-size:1.25rem;color:#20242a;
  letter-spacing:.01em;padding-left:16px;text-shadow:0 1px 0 rgba(255,255,255,.85)}
.nameplate .engraved small{display:block;font-family:var(--font-body);font-weight:500;font-size:.68rem;
  letter-spacing:.22em;text-transform:uppercase;color:#596069}
nav.menu{display:flex;gap:6px;padding-right:16px;flex-wrap:wrap}
nav.menu a{font-size:.78rem;font-weight:600;color:#3a3f46;text-decoration:none;padding:.4rem .7rem;border-radius:7px;
  background:linear-gradient(180deg,#f3f5f7,#cfd4da);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 1px 2px rgba(0,0,0,.3);
  transition:transform .08s ease}
nav.menu a:hover{transform:translateY(1px)}
nav.menu a:active{box-shadow:inset 0 2px 4px rgba(0,0,0,.35)}
nav.menu a.on{color:#20242a;background:linear-gradient(180deg,#d4dae1,#aeb6bf);box-shadow:inset 0 2px 4px rgba(0,0,0,.35)}
section{margin-top:40px}
.hero{margin-top:34px;padding:34px;border-radius:16px;position:relative;overflow:hidden;
  background:linear-gradient(180deg,#4a3524,var(--leather) 60%,#2b1d12),var(--leather);
  box-shadow:var(--shadow-deep),inset 0 2px 0 rgba(255,255,255,.1),inset 0 -8px 20px rgba(0,0,0,.4)}
.hero::before{content:"";position:absolute;inset:12px;border-radius:11px;pointer-events:none;border:2px dashed rgba(201,162,90,.5)}
.hero-grid{position:relative;display:grid;grid-template-columns:1.4fr .9fr;gap:30px;align-items:center}
.card-emboss{padding:28px;border-radius:12px;color:var(--paper-ink);
  background:linear-gradient(180deg,#f7f1e2,#e7dcc3);
  box-shadow:0 10px 22px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.9),inset 0 -4px 8px rgba(0,0,0,.08)}
.card-emboss .eyebrow{font-family:var(--font-mono);font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:#8a7c5f}
.card-emboss h1{font-size:clamp(2.3rem,5vw,3.4rem);margin:.3rem 0 .1rem;color:#241c12;text-shadow:0 1px 0 rgba(255,255,255,.9),0 2px 1px rgba(0,0,0,.08)}
.card-emboss .statement{font-family:var(--font-display);font-style:italic;font-size:1.35rem;color:#43372a}
.card-emboss .role{margin-top:.5rem;font-weight:600;letter-spacing:.02em;color:#6a5b41}
.card-emboss .lead{margin-top:1rem;font-size:1.02rem;color:#4a4134;max-width:52ch}
.actions{display:flex;gap:14px;margin-top:1.5rem;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:.5rem;cursor:pointer;border:none;font-family:var(--font-body);
  font-weight:700;font-size:.95rem;letter-spacing:.02em;padding:.85rem 1.5rem;border-radius:11px;text-decoration:none;
  transition:transform .09s ease,filter .09s}
.btn:active{transform:translateY(2px)}
.btn-glass{color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.4);position:relative;overflow:hidden;
  background:linear-gradient(180deg,#5aa0f0 0%,var(--glass) 48%,var(--glass-2) 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -3px 6px rgba(0,0,0,.3),0 4px 10px rgba(16,52,120,.5)}
.btn-glass::after{content:"";position:absolute;left:0;right:0;top:0;height:46%;
  background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,0));border-radius:11px 11px 40% 40%/11px 11px 100% 100%}
.btn-glass:hover{filter:brightness(1.05)}
.btn-metal{color:#2d3137;text-shadow:0 1px 0 rgba(255,255,255,.8);
  background:linear-gradient(180deg,#f3f5f7,#c6ccd3 60%,#a7aeb6);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -2px 4px rgba(0,0,0,.2),0 4px 9px rgba(0,0,0,.35)}
.gauges{display:flex;flex-direction:column;gap:16px}
.gauge{padding:16px 18px;border-radius:12px;text-align:center;border:1px solid #05070a;
  background:radial-gradient(130% 100% at 50% 0%,#20242a,#0f1216);
  box-shadow:inset 0 2px 6px rgba(0,0,0,.6),inset 0 -1px 0 rgba(255,255,255,.05),0 1px 0 rgba(255,255,255,.08)}
.gauge .num{font-family:var(--font-display);font-weight:800;font-size:2rem;color:var(--brass);text-shadow:0 0 10px rgba(201,162,90,.4)}
.gauge .lbl{font-family:var(--font-mono);font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:#8f99a4;margin-top:.15rem}
.sec-head{display:flex;align-items:baseline;gap:16px;margin:0 4px 20px;flex-wrap:wrap}
.sec-head h2{font-size:2rem;color:var(--cream);text-shadow:0 2px 3px rgba(0,0,0,.5)}
.sec-head p{color:#cdddd2;opacity:.85;font-size:.95rem;max-width:60ch}
.cases{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.case{padding:20px;border-radius:16px;color:var(--paper-ink);display:flex;flex-direction:column;gap:14px;position:relative;
  background:linear-gradient(180deg,#f6f1e5,#e6dcc6);box-shadow:var(--shadow-deep),inset 0 1px 0 rgba(255,255,255,.9)}
.case .pin{position:absolute;top:-9px;left:50%;transform:translateX(-50%);width:18px;height:18px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#fff,#c0433a 55%,#7e221c);box-shadow:0 3px 6px rgba(0,0,0,.4),inset 0 1px 1px rgba(255,255,255,.6)}
.bezel{border-radius:14px;padding:12px;background:linear-gradient(145deg,#2a2d31,#121316);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 -2px 6px rgba(0,0,0,.7),0 6px 14px rgba(0,0,0,.4)}
.bezel img{display:block;width:100%;height:auto;border-radius:7px;background:var(--screen)}
.phones{display:flex;gap:10px;justify-content:center}
.phones .bezel.phone{max-width:120px;border-radius:20px;padding:7px;margin:0}
.phones .bezel.phone img{border-radius:14px}
.case h3{font-family:var(--font-display);font-size:1.25rem;color:#241c12}
.case .meta{font-family:var(--font-mono);font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:#8a7c5f}
.case p{font-size:.92rem;color:#51473a}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
.chip{font-family:var(--font-mono);font-size:.68rem;color:#3a3f46;padding:.25rem .55rem;border-radius:6px;
  background:linear-gradient(180deg,#eef0f3,#cdd3d9);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 1px 1px rgba(0,0,0,.25)}
.case a.visit{align-self:flex-start;font-weight:700;font-size:.82rem;color:#1b57a8;text-decoration:none;border-bottom:1px solid rgba(27,87,168,.4)}
.about{padding:30px;border-radius:16px;color:var(--paper-ink);position:relative;
  background:linear-gradient(180deg,#f7f2e7,#eadfca);box-shadow:var(--shadow-deep),inset 0 1px 0 rgba(255,255,255,.9)}
.about::before{content:"";position:absolute;top:18px;bottom:18px;left:46px;width:2px;background:rgba(192,67,58,.35)}
.about-inner{padding-left:30px}
.facts{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:20px}
.fact{background:#fffdf7;border-radius:9px;padding:.7rem 1rem;box-shadow:0 2px 5px rgba(0,0,0,.12),inset 0 0 0 1px rgba(0,0,0,.05)}
.fact .k{font-family:var(--font-mono);font-size:.64rem;letter-spacing:.14em;text-transform:uppercase;color:#9a8a6a}
.fact .v{font-weight:600;color:#3b332a;font-size:.95rem}
.about h3.block{font-family:var(--font-display);font-size:1.4rem;color:#241c12;margin:26px 0 12px}
.lead-big{font-size:1.1rem;color:#43372a;max-width:60ch}
.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:8px 0 4px}
.metric{text-align:center;padding:14px 8px;border-radius:11px;background:radial-gradient(130% 100% at 50% 0%,#20242a,#0f1216);box-shadow:inset 0 2px 6px rgba(0,0,0,.6)}
.metric .num{font-family:var(--font-display);font-weight:800;font-size:1.7rem;color:var(--brass)}
.metric .lbl{font-size:.7rem;color:#9aa4ae;line-height:1.3;margin-top:.2rem}
.timeline{display:flex;flex-direction:column;gap:12px}
.job{background:#fffdf7;border-radius:11px;padding:16px 18px;box-shadow:0 3px 8px rgba(0,0,0,.14),inset 0 0 0 1px rgba(0,0,0,.05);position:relative}
.job::before{content:"";position:absolute;left:-39px;top:20px;width:12px;height:12px;border-radius:50%;background:var(--brass);box-shadow:0 0 0 3px #eadfca,0 1px 2px rgba(0,0,0,.4)}
.job .org{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.job .org b{font-size:1.1rem;color:#241c12}
.job .org span{font-family:var(--font-mono);font-size:.74rem;color:#9a8a6a}
.job .role-line{margin-top:.5rem}
.job .role-line .r{font-weight:700;color:#3b332a}
.job .role-line .t{color:#5a5143;font-size:.92rem}
.stack-group{margin-bottom:12px}
.stack-group .gk{font-family:var(--font-mono);font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:#9a8a6a;margin-bottom:6px}
.keys{display:flex;flex-wrap:wrap;gap:7px}
.key{font-family:var(--font-mono);font-size:.78rem;color:#2b2016;padding:.4rem .7rem;border-radius:8px;
  background:linear-gradient(180deg,#fdfaf2,#ddd2b8);box-shadow:inset 0 1px 0 rgba(255,255,255,.95),0 3px 0 #b9ac8c,0 4px 5px rgba(0,0,0,.25);transition:transform .06s,box-shadow .06s}
.key:hover{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 1px 0 #b9ac8c,0 2px 3px rgba(0,0,0,.25)}
.cols2{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.note{background:#fffdf7;border-radius:11px;padding:18px;box-shadow:0 3px 8px rgba(0,0,0,.14),inset 0 0 0 1px rgba(0,0,0,.05)}
.note h4{font-family:var(--font-display);font-size:1.15rem;color:#241c12;margin-bottom:10px}
.note li{list-style:none;margin-bottom:10px}
.note li b{color:#3b332a}
.note li span{display:block;color:#5a5143;font-size:.9rem}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.hobby{background:#fffdf7;border-radius:11px;padding:16px;box-shadow:0 3px 8px rgba(0,0,0,.14);transform:rotate(-.6deg)}
.hobby:nth-child(2){transform:rotate(.7deg)}
.hobby:nth-child(3){transform:rotate(-.3deg)}
.hobby .hk{font-weight:700;color:#241c12;margin-bottom:.3rem}
.hobby .hv{color:#5a5143;font-size:.9rem}
.projects{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.tag{background:linear-gradient(180deg,#f3e9d2,#e2d3b2);border-radius:10px;padding:18px 16px 16px;color:var(--paper-ink);position:relative;
  box-shadow:0 8px 18px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.7)}
.tag::before{content:"";position:absolute;top:12px;left:14px;width:12px;height:12px;border-radius:50%;background:#0f1216;box-shadow:inset 0 0 0 3px #b9ac8c,0 1px 1px rgba(255,255,255,.4)}
.tag .tt{font-family:var(--font-display);font-size:1.02rem;color:#241c12;padding-left:26px;min-height:30px}
.tag .rr{font-family:var(--font-mono);font-size:.68rem;color:#8a7c5f;margin-top:10px;letter-spacing:.04em}
.contact{margin-top:40px;padding:40px 30px;border-radius:16px;text-align:center;position:relative;overflow:hidden;
  background:linear-gradient(180deg,#4a3524,var(--leather) 60%,#2b1d12);box-shadow:var(--shadow-deep),inset 0 -8px 20px rgba(0,0,0,.4)}
.contact::before{content:"";position:absolute;inset:12px;border-radius:11px;border:2px dashed rgba(201,162,90,.5);pointer-events:none}
.contact h2{font-size:2.4rem;color:var(--cream);text-shadow:0 2px 4px rgba(0,0,0,.5)}
.contact p{color:#e6dcc6;max-width:48ch;margin:.8rem auto 0}
.contact .actions{justify-content:center}
.contact .loc{margin-top:1.4rem;font-family:var(--font-mono);font-size:.76rem;letter-spacing:.1em;color:#c9b58b}
footer{margin-top:30px;text-align:center;color:#9bb3a4;font-size:.78rem;opacity:.75}
footer a{color:var(--brass)}
@media (max-width:840px){
  .hero-grid{grid-template-columns:1fr}
  .cases{grid-template-columns:1fr}
  .metrics{grid-template-columns:repeat(2,1fr)}
  .cols2{grid-template-columns:1fr}
  .hobbies{grid-template-columns:1fr}
  .projects{grid-template-columns:repeat(2,1fr)}
}
@media (max-width:480px){
  .projects{grid-template-columns:1fr}
  .about::before,.job::before{display:none}
  .about-inner{padding-left:0}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

`;
