// @ts-check
/**
 * «Neumorfismo» / Soft UI (2019) — página única, bespoke.
 *
 * Formas extruidas del mismo fondo, con una sombra clara y otra oscura, bajo
 * contraste y monocromo suave. Interacción estrella: controles neumórficos de
 * verdad — un CONTROL SEGMENTADO que cambia de panel (el activo se hunde), un
 * INTERRUPTOR de modo oscuro y botones que se presionan (sombra interior).
 * Término popularizado por Michał Malewicz a finales de 2019.
 * GENERADA desde src/data/portfolio.mjs.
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

const TABS = [{ id: 'trabajo', label: 'Trabajo' }, { id: 'sobre', label: 'Sobre mí' }, { id: 'proyectos', label: 'Proyectos' }, { id: 'contacto', label: 'Contacto' }];

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'neumorphism',
  title: 'Neumorfismo (2019) — Iván Santander',
  render(p) {
    const seg = TABS.map((t, i) => `<button class="seg${i === 0 ? ' on' : ''}" data-tab="${t.id}">${t.label}</button>`).join('');
    const trabajo = p.cases.map(c => `
      <div class="soft case">
        <div class="case-shot">${shotImg(c.media)}</div>
        <div class="case-b"><h3>${esc(c.name)}</h3><p class="meta">${esc(c.meta)}</p><p>${esc(c.description)}</p>
          <p class="chips">${c.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</p>
          ${c.link ? `<a class="nbtn" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)}</a>` : ''}
        </div>
      </div>`).join('');
    const sobre = `
      <div class="soft pad"><p class="lead">${esc(p.copy.aboutLead)}</p>
        <div class="facts">${p.facts.map(f => `<div class="pit"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('')}</div></div>
      <div class="nums">${p.numbers.map(n => `<div class="soft num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('')}</div>
      <div class="soft pad"><h3>${esc(p.copy.experienceTitle)}</h3><ul class="exp">${p.experience.map(j => `<li><b>${esc(j.org)}</b> <span class="t">${esc(j.period)}</span><br><span class="r">${esc(j.roles[0].title)}</span> ${esc(j.roles[0].desc)}</li>`).join('')}</ul></div>
      <div class="twocol">
        <div class="soft pad"><h3>${esc(p.copy.waysTitle)}</h3><ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul></div>
        <div class="soft pad"><h3>${esc(p.copy.leadershipTitle)}</h3><ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul></div>
      </div>
      <div class="soft pad"><h3>${esc(p.copy.stackTitle)}</h3><p class="chips">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</p></div>
      <div class="soft pad"><h3>${esc(p.copy.hobbiesTitle)}</h3><ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}</b> ${esc(h.desc)}</li>`).join('')}</ul></div>`;
    const proyectos = `<div class="soft pad"><p class="lead">${esc(p.copy.projectsIntro)}</p><ul class="big">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> <span class="t">— ${esc(pr.note)}</span></li>`).join('')}</ul></div>`;
    const contacto = `<div class="soft pad center"><p class="lead">${esc(p.copy.contactBody)}</p>
      <p class="acts"><a class="nbtn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a class="nbtn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
      <p class="loc">${esc(p.profile.location)}</p></div>`;
    const panels = { trabajo, sobre, proyectos, contacto };
    const panelsHtml = TABS.map((t, i) => `<section class="panel${i === 0 ? ' on' : ''}" data-panel="${t.id}">${panels[t.id]}</section>`).join('');

    return `${STYLE}
<div class="neu" id="neu">
  <div class="wrap">
    <header class="soft head">
      <div><p class="eyebrow">${esc(p.profile.roleShort)}</p><h1>${esc(p.profile.name)}</h1></div>
      <label class="nswitch" title="Modo oscuro"><input type="checkbox" id="dark"><span class="ns-track"><span class="ns-knob">&#9680;</span></span></label>
    </header>
    <p class="lead-top">${esc(p.profile.lead)}</p>

    <div class="segment soft">${seg}</div>

    <main class="content">
${panelsHtml}
    </main>

    <footer class="nfoot">Versión «Neumorfismo» / Soft UI (2019): las formas parecen extruidas del mismo fondo, con una sombra clara y otra oscura, bajo contraste y monocromo suave. Término popularizado por Michał Malewicz a finales de 2019.<br>
    Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></footer>
  </div>
</div>

<script>
(function(){
  var neu=document.getElementById('neu');
  var tabs=[].slice.call(document.querySelectorAll('.seg'));
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.toggle('on',x===t);});
    var id=t.getAttribute('data-tab');
    panels.forEach(function(x){x.classList.toggle('on',x.getAttribute('data-panel')===id);});
  });});
  var dark=document.getElementById('dark');
  dark.addEventListener('change',function(){neu.classList.toggle('dark',dark.checked);});
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/neumorphism/ — Neumorfismo / Soft UI (2019). GENERADA — no editar. */
:root{--bg:#e4e9f2;--d:#bcc2cf;--l:#ffffff;--ink:#5a6377;--ink2:#3c4559;--acc:#6d7cff}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Poppins","Helvetica Neue",Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.6}
.neu{background:var(--bg);min-height:100vh;transition:background .3s}
.neu.dark{--bg:#2b2f3a;--d:#23262f;--l:#34394899;--ink:#aeb6c8;--ink2:#e6ebf5}
.neu.dark{color:#aeb6c8}
.neu.dark .neu,.neu.dark{background:#2b2f3a}
a{color:var(--acc)}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 80px}
.soft{background:var(--bg);border-radius:22px;box-shadow:9px 9px 18px var(--d),-9px -9px 18px var(--l)}
.neu.dark .soft{box-shadow:7px 7px 16px #202530,-7px -7px 16px #363c4b}
.head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 28px;margin-bottom:22px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.72rem;color:#97a0b5}
h1{font-weight:700;font-size:clamp(1.8rem,5vw,2.6rem);color:var(--ink2)}
.lead-top{max-width:62ch;margin:0 0 24px;padding:0 6px}

/* interruptor */
.nswitch input{position:absolute;opacity:0;width:0;height:0}
.ns-track{display:flex;align-items:center;width:64px;height:34px;border-radius:17px;padding:0 5px;box-shadow:inset 3px 3px 7px var(--d),inset -3px -3px 7px var(--l);cursor:pointer}
.ns-knob{width:24px;height:24px;border-radius:50%;background:var(--bg);box-shadow:3px 3px 6px var(--d),-3px -3px 6px var(--l);display:flex;align-items:center;justify-content:center;color:#f0b429;font-size:13px;transition:transform .25s}
.nswitch input:checked + .ns-track .ns-knob{transform:translateX(30px);color:#8ea2ff}

/* control segmentado */
.segment{display:flex;gap:6px;padding:8px;margin-bottom:24px}
.seg{flex:1;border:0;background:none;font-family:inherit;font-weight:600;font-size:.92rem;color:var(--ink);padding:11px 8px;border-radius:14px;cursor:pointer}
.seg.on{color:var(--acc);box-shadow:inset 4px 4px 9px var(--d),inset -4px -4px 9px var(--l)}

.panel{display:none}.panel.on{display:block;animation:fade .3s}
@keyframes fade{from{opacity:0}to{opacity:1}}
.pad{padding:24px 28px;margin-bottom:20px}
.center{text-align:center}
h3{font-weight:600;color:var(--ink2);margin-bottom:8px}
.lead{color:var(--ink);max-width:62ch}
.case{display:flex;gap:22px;padding:18px;margin-bottom:20px;align-items:flex-start}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:16px;box-shadow:5px 5px 11px var(--d),-5px -5px 11px var(--l)}
.phones{display:inline-flex;gap:6px}.shot.phone{width:52px;height:108px}
.case-b h3{font-size:1.3rem}
.meta{color:#97a0b5;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{font-size:.8rem;padding:5px 13px;border-radius:12px;color:var(--ink);box-shadow:inset 3px 3px 6px var(--d),inset -3px -3px 6px var(--l)}
.nbtn{display:inline-block;margin:12px 8px 0 0;padding:11px 22px;border-radius:14px;color:var(--acc);font-weight:600;text-decoration:none;box-shadow:5px 5px 11px var(--d),-5px -5px 11px var(--l);cursor:pointer}
.nbtn:active{box-shadow:inset 4px 4px 9px var(--d),inset -4px -4px 9px var(--l)}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin-top:12px}
.pit{padding:9px 15px;border-radius:12px;box-shadow:inset 3px 3px 7px var(--d),inset -3px -3px 7px var(--l)}
.pit .k{display:block;color:#97a0b5;font-size:.66rem;text-transform:uppercase;letter-spacing:.07em}
.pit .v{font-weight:600;color:var(--ink2)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:20px}
.num{text-align:center;padding:18px 10px}.num b{display:block;font-weight:700;font-size:1.8rem;color:var(--acc)}.num span{font-size:.72rem;color:#97a0b5}
.exp{list-style:none}.exp li{padding:11px 0;border-top:1px solid rgba(120,130,160,.14)}.exp li:first-child{border-top:0}.exp .r{font-weight:600;color:var(--ink2)}.exp .t{color:#8a93a8}
.twocol{display:grid;grid-template-columns:1fr 1fr;gap:20px}
ul{list-style:none}ul li{margin-bottom:9px}ul li b{color:var(--ink2)}
ul.big li{padding:11px 0;border-top:1px solid rgba(120,130,160,.14)}ul.big li:first-child{border-top:0}
.t{color:#8a93a8}.loc{color:#97a0b5;margin-top:14px}.acts{margin-top:14px}
.nfoot{color:#97a0b5;font-size:.84rem;line-height:1.7;text-align:center;margin-top:10px;padding:0 10px}
@media (max-width:700px){.nums,.twocol{grid-template-columns:1fr}.case{flex-direction:column}.case-shot{flex:none}.segment{flex-wrap:wrap}.seg{flex:1 1 40%}}
</style>`;
