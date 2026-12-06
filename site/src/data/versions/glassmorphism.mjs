// @ts-check
/**
 * «Glassmorphism» (2020) — página única, bespoke.
 *
 * Vidrio esmerilado translúcido sobre un degradado vivo. Interacción estrella:
 * PROFUNDIDAD de verdad — manchas de color con PARALLAX que siguen el ratón a
 * distintas velocidades, y tarjetas de cristal que se INCLINAN en 3D al pasar el
 * cursor. Término popularizado por Michał Malewicz en 2020.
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

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'glassmorphism',
  title: 'Glassmorphism (2020) — Iván Santander',
  render(p) {
    const cases = p.cases.map(c => `
      <article class="glass tilt case">
        <div class="case-shot">${shotImg(c.media)}</div>
        <div class="case-b"><h3>${esc(c.name)}</h3><p class="meta">${esc(c.meta)}</p><p>${esc(c.description)}</p>
          <p class="chips">${c.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</p>
          ${c.link ? `<a class="gbtn" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)} →</a>` : ''}
        </div>
      </article>`).join('\n');

    return `${STYLE}
<div class="bg" id="bg"><span class="blob b1" data-depth="26"></span><span class="blob b2" data-depth="-18"></span><span class="blob b3" data-depth="34"></span><span class="blob b4" data-depth="-28"></span></div>

<main class="wrap">
  <header class="glass tilt hero">
    <p class="eyebrow">${esc(p.profile.roleShort)}</p>
    <h1>${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
    <p class="cta"><a class="gbtn solid" href="#trabajo">Ver mi trabajo</a> <a class="gbtn" href="#contacto">Hablemos</a></p>
  </header>

  <div class="stats">
${p.numbers.map(n => `    <div class="glass tilt stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
  </div>

  <section id="trabajo"><h2>${esc(p.copy.casesTitle)}</h2><p class="sub">${esc(p.copy.casesIntro)}</p>
${cases}
  </section>

  <section id="sobre"><h2>${esc(p.copy.aboutHeading)}</h2>
    <div class="glass tilt pad"><p class="lead">${esc(p.copy.aboutLead)}</p>
      <div class="facts">${p.facts.map(f => `<div class="fpit"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('')}</div>
      <h4>Trayectoria</h4><ul class="exp">${p.experience.map(j => `<li><b>${esc(j.org)}</b> <span class="t">${esc(j.period)}</span> — ${esc(j.roles[0].title)}</li>`).join('')}</ul>
      <h4>Cómo trabajo</h4><ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
      <h4>Cómo lidero</h4><ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
      <h4>Stack</h4><p class="chips">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</p>
      <h4>Fuera del trabajo</h4><ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}</b> ${esc(h.desc)}</li>`).join('')}</ul>
    </div>
  </section>

  <section id="proyectos"><h2>${esc(p.copy.projectsTitle)}</h2><p class="sub">${esc(p.copy.projectsIntro)}</p>
    <div class="glass tilt pad"><ul class="big">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> <span class="t">— ${esc(pr.note)}</span></li>`).join('')}</ul></div>
  </section>

  <section id="contacto"><h2>${esc(p.copy.contactHeading)}</h2>
    <div class="glass tilt pad center"><p class="lead">${esc(p.copy.contactBody)}</p>
      <p class="cta"><a class="gbtn solid" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a class="gbtn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
      <p class="loc">${esc(p.profile.location)}</p>
    </div>
  </section>

  <footer class="foot">Versión «Glassmorphism» (2020): tarjetas de vidrio esmerilado translúcidas sobre un degradado vivo, con bordes claros y sensación de profundidad. Término popularizado por Michał Malewicz. Mueve el ratón para ver el parallax.<br>
  Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></footer>
</main>

<script>
(function(){
  var bg=document.getElementById('bg'),blobs=[].slice.call(document.querySelectorAll('.blob'));
  var tilts=[].slice.call(document.querySelectorAll('.tilt'));
  var mx=0,my=0,cx=0,cy=0;
  window.addEventListener('mousemove',function(e){ mx=(e.clientX/window.innerWidth-.5); my=(e.clientY/window.innerHeight-.5); });
  function raf(){ cx+=(mx-cx)*.06; cy+=(my-cy)*.06;
    blobs.forEach(function(b){ var d=parseFloat(b.getAttribute('data-depth')); b.style.transform='translate('+(cx*d)+'px,'+(cy*d)+'px)'; });
    requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  // Inclinación 3D de las tarjetas al pasar el ratón.
  tilts.forEach(function(el){
    el.addEventListener('mousemove',function(e){ var r=el.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
      el.style.transform='perspective(900px) rotateY('+(px*7)+'deg) rotateX('+(-py*7)+'deg) translateY(-3px)'; });
    el.addEventListener('mouseleave',function(){ el.style.transform=''; });
  });
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/glassmorphism/ — Glassmorphism (2020). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter","Helvetica Neue",Arial,sans-serif;color:#fff;line-height:1.6;min-height:100vh;overflow-x:hidden;
  background:linear-gradient(135deg,#5b2cff 0%,#a438ff 38%,#ff4d8d 72%,#ff8a3c 100%) fixed}
.bg{position:fixed;inset:-10%;z-index:-1;pointer-events:none}
.blob{position:absolute;border-radius:50%;filter:blur(40px);will-change:transform}
.b1{width:440px;height:440px;left:8%;top:10%;background:rgba(0,255,220,.55)}
.b2{width:380px;height:380px;right:10%;top:18%;background:rgba(90,120,255,.6)}
.b3{width:420px;height:420px;left:38%;bottom:6%;background:rgba(255,220,80,.45)}
.b4{width:340px;height:340px;right:22%;bottom:16%;background:rgba(255,80,160,.5)}
.wrap{max-width:900px;margin:0 auto;padding:44px 24px 90px}
a{color:#fff}
.glass{background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);
  border:1px solid rgba(255,255,255,.3);border-radius:22px;box-shadow:0 10px 36px rgba(20,0,60,.22);transition:transform .15s ease,box-shadow .2s}
.tilt{transform-style:preserve-3d}
.tilt:hover{box-shadow:0 20px 50px rgba(20,0,60,.32)}
.hero{padding:42px 38px;text-align:center;margin-bottom:24px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.74rem;opacity:.85}
h1{font-weight:700;font-size:clamp(2.4rem,6vw,3.6rem);letter-spacing:-.01em;margin:.08em 0}
.lead{opacity:.95;max-width:58ch;margin:8px auto 0}
.cta{margin-top:20px}
.gbtn{display:inline-block;text-decoration:none;color:#fff;font-weight:600;padding:12px 26px;margin:6px;border-radius:16px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.4)}
.gbtn.solid{background:rgba(255,255,255,.26)}
.gbtn:hover{background:rgba(255,255,255,.34)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:28px}
.stat{padding:18px 10px;text-align:center}
.stat b{display:block;font-weight:700;font-size:2rem}.stat span{font-size:.76rem;opacity:.85;display:block;margin-top:3px}
section{margin-bottom:28px}
h2{font-weight:700;font-size:1.8rem;margin:10px 2px 6px;text-shadow:0 2px 12px rgba(20,0,50,.3)}
.sub{opacity:.9;max-width:60ch;margin:0 2px 16px}
.pad{padding:26px 28px}
.center{text-align:center}
h4{font-size:.95rem;text-transform:uppercase;letter-spacing:.06em;opacity:.9;margin:20px 0 10px;font-weight:600}
.case{display:flex;gap:20px;padding:18px;margin-bottom:16px;align-items:flex-start}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:14px;border:1px solid rgba(255,255,255,.4)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-b h3{font-weight:700;font-size:1.3rem}
.meta{opacity:.75;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{font-size:.78rem;padding:4px 12px;border-radius:12px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.35)}
.gbtn[href^="http"]{margin-top:12px}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}
.fpit{padding:10px 15px;border-radius:14px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28)}
.fpit .k{display:block;opacity:.75;font-size:.66rem;text-transform:uppercase;letter-spacing:.07em}.fpit .v{font-weight:600}
.exp{list-style:none}.exp li{padding:9px 0;border-top:1px solid rgba(255,255,255,.2)}.exp li:first-child{border-top:0}.exp .t{opacity:.8}
ul{list-style:none}ul li{margin-bottom:9px;opacity:.95}ul li b{opacity:1}
ul.big li{padding:10px 0;border-top:1px solid rgba(255,255,255,.18)}ul.big li:first-child{border-top:0}
.t{opacity:.8}.loc{opacity:.78;margin-top:14px}
.foot{opacity:.85;font-size:.84rem;line-height:1.7;text-align:center;margin-top:10px}
@media (max-width:700px){.stats{grid-template-columns:repeat(2,1fr)}.case{flex-direction:column}.case-shot{flex:none}}
</style>`;
