// @ts-check
/**
 * «Claymorphism» (2022) — página única, bespoke.
 *
 * Formas de plastilina: muy redondeadas, infladas, con sombra exterior suave y
 * luces interiores; pastel y juguetón. Interacción estrella: REBOTE — un control
 * por pestañas con transición elástica, botones que se APLASTAN al pulsar y
 * mosaicos que FLOTAN suavemente. GENERADA desde src/data/portfolio.mjs.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`;
}

const TABS = [{ id: 'trabajo', label: 'Trabajo', e: '💼' }, { id: 'sobre', label: 'Sobre mí', e: '🙂' }, { id: 'proyectos', label: 'Proyectos', e: '🧩' }, { id: 'contacto', label: 'Contacto', e: '✉️' }];

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'claymorphism',
  title: 'Claymorphism (2022) — Iván Santander',
  render(p) {
    const tabs = TABS.map((t, i) => `<button class="ctab${i === 0 ? ' on' : ''}" data-tab="${t.id}"><span class="ce">${t.e}</span>${t.label}</button>`).join('');
    const trabajo = p.cases.map(c => `
      <div class="clay case">
        <div class="case-shot">${shotImg(c.media)}</div>
        <div class="case-b"><h3>${esc(c.name)}</h3><p class="meta">${esc(c.meta)}</p><p>${esc(c.description)}</p>
          <p class="chips">${c.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</p>
          ${c.link ? `<a class="cbtn" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)}</a>` : ''}
        </div>
      </div>`).join('');
    const sobre = `<div class="clay pad"><p class="lead">${esc(p.copy.aboutLead)}</p>
      <div class="facts">${p.facts.map(f => `<div class="cpit"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('')}</div></div>
      <div class="nums">${p.numbers.map(n => `<div class="clay num float"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('')}</div>
      <div class="clay pad"><h3>${esc(p.copy.experienceTitle)}</h3><ul class="exp">${p.experience.map(j => `<li><b>${esc(j.org)}</b> <span class="t">${esc(j.period)}</span> — ${esc(j.roles[0].title)}</li>`).join('')}</ul></div>
      <div class="twocol">
        <div class="clay pad"><h3>${esc(p.copy.waysTitle)}</h3><ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul></div>
        <div class="clay pad"><h3>${esc(p.copy.leadershipTitle)}</h3><ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul></div>
      </div>
      <div class="clay pad"><h3>${esc(p.copy.stackTitle)}</h3><p class="chips">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</p></div>
      <div class="clay pad"><h3>${esc(p.copy.hobbiesTitle)}</h3><ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}</b> ${esc(h.desc)}</li>`).join('')}</ul></div>`;
    const proyectos = `<div class="clay pad"><p class="lead">${esc(p.copy.projectsIntro)}</p><ul class="big">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> <span class="t">— ${esc(pr.note)}</span></li>`).join('')}</ul></div>`;
    const contacto = `<div class="clay pad center"><p class="lead">${esc(p.copy.contactBody)}</p>
      <p class="cta"><a class="cbtn solid" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a class="cbtn solid g" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
      <p class="loc">${esc(p.profile.location)}</p></div>`;
    const panels = { trabajo, sobre, proyectos, contacto };
    const panelsHtml = TABS.map((t, i) => `<section class="panel${i === 0 ? ' on' : ''}" data-panel="${t.id}">${panels[t.id]}</section>`).join('');

    return `${STYLE}
<div class="wrap">
  <header class="clay head float">
    <p class="eyebrow">${esc(p.profile.roleShort)}</p>
    <h1>${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
  </header>

  <div class="ctabs">${tabs}</div>

  <main class="content">${panelsHtml}</main>

  <footer class="cfoot">Versión «Claymorphism» (2022): todo parece de plastilina —muy redondeado, inflado, con sombra exterior suave y luces interiores— en tonos pastel y con aire juguetón. Pulsa las pestañas y verás el rebote.<br>
  Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></footer>
</div>

<script>
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.ctab'));
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.toggle('on',x===t);});
    var id=t.getAttribute('data-tab');
    panels.forEach(function(x){ var on=x.getAttribute('data-panel')===id; x.classList.toggle('on',on);
      if(on){ x.style.animation='none'; void x.offsetWidth; x.style.animation=''; } });
  });});
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
/* /versions/claymorphism/ — Claymorphism (2022). GENERADA — no editar. */
:root{--bg:#e9e5ff;--clay:#fff;--ink:#4b3fb0;--mut:#8b84c8;--a1:#a99bff;--a2:#8fd8c0;--a3:#ffc48f}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Baloo 2","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.55}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 90px}
a{color:#6b5ce0}
.clay{background:var(--clay);border-radius:30px;box-shadow:0 16px 28px rgba(120,100,220,.28),inset 6px 6px 12px rgba(255,255,255,.9),inset -6px -8px 14px rgba(120,100,220,.18)}
.float{animation:float 6s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.head{padding:36px 36px;text-align:center;margin-bottom:22px}
.eyebrow{text-transform:uppercase;letter-spacing:.1em;font-size:.76rem;color:var(--mut);font-weight:600}
h1{font-weight:800;font-size:clamp(2.4rem,6vw,3.6rem);color:var(--ink);margin:.06em 0}
.lead{max-width:56ch;margin:6px auto 0;color:#5a51a0}

.ctabs{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-bottom:26px}
.ctab{display:flex;align-items:center;gap:8px;border:0;font-family:inherit;font-weight:700;font-size:.95rem;color:var(--ink);background:var(--clay);
  padding:12px 20px;border-radius:22px;cursor:pointer;
  box-shadow:0 10px 18px rgba(120,100,220,.25),inset 4px 4px 8px rgba(255,255,255,.9),inset -4px -5px 10px rgba(120,100,220,.22);
  transition:transform .18s cubic-bezier(.34,1.56,.64,1)}
.ctab .ce{font-size:1.1rem}
.ctab:active{transform:scale(.92)}
.ctab.on{color:#fff;background:var(--a1);box-shadow:0 12px 20px rgba(140,120,230,.45),inset 3px 3px 8px rgba(255,255,255,.4),inset -3px -5px 10px rgba(90,70,200,.4);transform:scale(1.05)}

.panel{display:none}
.panel.on{display:block;animation:pop .45s cubic-bezier(.34,1.56,.64,1)}
@keyframes pop{0%{opacity:0;transform:scale(.94)}60%{transform:scale(1.02)}100%{opacity:1;transform:scale(1)}}
.pad{padding:28px 32px;margin-bottom:20px}
.center{text-align:center}
h3{font-weight:800;color:var(--ink);margin-bottom:8px}
.case{display:flex;gap:22px;padding:20px;margin-bottom:18px;align-items:flex-start}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:22px;box-shadow:0 10px 18px rgba(120,100,220,.3)}
.phones{display:inline-flex;gap:6px}.shot.phone{width:52px;height:108px;border-radius:14px}
.case-b h3{font-size:1.3rem}
.meta{color:var(--mut);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;margin:2px 0 8px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{font-size:.8rem;font-weight:600;padding:5px 14px;border-radius:14px;background:var(--bg);color:var(--ink);box-shadow:inset 3px 3px 6px rgba(120,100,220,.2),inset -3px -3px 6px rgba(255,255,255,.9)}
.cbtn{display:inline-block;margin:12px 8px 0 0;padding:12px 24px;border-radius:20px;color:#fff;font-weight:700;text-decoration:none;cursor:pointer;background:var(--a1);
  box-shadow:0 10px 16px rgba(140,120,230,.4),inset 3px 3px 7px rgba(255,255,255,.5),inset -3px -4px 8px rgba(90,70,200,.4);transition:transform .16s cubic-bezier(.34,1.56,.64,1)}
.cbtn.solid{background:var(--a2)}.cbtn.solid.g{background:var(--a3)}
.cbtn:active{transform:scale(.92)}
.facts{display:flex;flex-wrap:wrap;gap:14px;margin:12px 0}
.cpit{padding:12px 18px;border-radius:20px;background:var(--bg);box-shadow:inset 3px 3px 7px rgba(120,100,220,.2),inset -3px -3px 7px rgba(255,255,255,.9)}
.cpit .k{display:block;color:var(--mut);font-size:.68rem;text-transform:uppercase;letter-spacing:.06em}.cpit .v{font-weight:700;color:var(--ink)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:20px}
.num{text-align:center;padding:18px}.num b{display:block;font-weight:800;font-size:1.8rem;color:#6b5ce0}.num span{font-size:.72rem;color:var(--mut)}
.num.float:nth-child(2){animation-delay:.4s}.num.float:nth-child(3){animation-delay:.8s}.num.float:nth-child(4){animation-delay:1.2s}
.exp{list-style:none}.exp li{padding:10px 0;border-top:2px solid rgba(140,120,230,.14)}.exp li:first-child{border-top:0}.exp .t{color:#7a72bb}
.twocol{display:grid;grid-template-columns:1fr 1fr;gap:18px}
ul{list-style:none}ul li{margin-bottom:9px;color:#6a62ad}ul li b{color:var(--ink)}
ul.big li{padding:10px 0;border-top:2px solid rgba(140,120,230,.14)}ul.big li:first-child{border-top:0}
.t{color:#7a72bb}.loc{color:var(--mut);margin-top:14px}.cta{margin-top:14px}
.cfoot{color:var(--mut);font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px;padding:0 10px}
@media (max-width:700px){.nums,.twocol{grid-template-columns:1fr}.case{flex-direction:column}.case-shot{flex:none}}
@media (prefers-reduced-motion:reduce){.float{animation:none}}
</style>`;
