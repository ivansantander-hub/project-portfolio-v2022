// @ts-check
/**
 * «Aurora / Mesh gradient» (~2021) — página única, bespoke.
 *
 * El degradado de malla oscuro que definió la web SaaS moderna. Interacción
 * estrella: el degradado está VIVO — manchas de color a la deriva animadas, y un
 * RESPLANDOR que sigue al cursor. Titulares con degradado.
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
  slug: 'aurora',
  title: 'Aurora / Mesh (2021) — Iván Santander',
  render(p) {
    const cases = p.cases.map(c => `
      <article class="panel case">
        <div class="case-shot">${shotImg(c.media)}</div>
        <div class="case-b"><h3>${esc(c.name)}</h3><p class="meta">${esc(c.meta)}</p><p>${esc(c.description)}</p>
          <p class="chips">${c.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</p>
          ${c.link ? `<a class="abtn" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)} →</a>` : ''}
        </div>
      </article>`).join('\n');

    return `${STYLE}
<div class="aurora" id="aurora"><span class="blob a1"></span><span class="blob a2"></span><span class="blob a3"></span><span class="blob a4"></span></div>
<div class="glow" id="glow"></div>

<main class="wrap">
  <header class="hero">
    <p class="eyebrow">${esc(p.profile.roleShort)}</p>
    <h1>${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
    <p class="cta"><a class="abtn solid" href="#trabajo">Ver mi trabajo</a> <a class="abtn" href="#contacto">Hablemos</a></p>
  </header>

  <div class="stats panel">
${p.numbers.map(n => `    <div class="stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
  </div>

  <section id="trabajo"><h2>${esc(p.copy.casesTitle)}</h2><p class="sub">${esc(p.copy.casesIntro)}</p>
${cases}
  </section>

  <section id="sobre"><h2>${esc(p.copy.aboutHeading)}</h2>
    <div class="panel pad"><p class="lead">${esc(p.copy.aboutLead)}</p>
      <div class="facts">${p.facts.map(f => `<div class="fpit"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('')}</div>
      <h4>Trayectoria</h4><ul class="exp">${p.experience.map(j => `<li><b>${esc(j.org)}</b> <span class="t">${esc(j.period)}</span> — ${esc(j.roles[0].title)}</li>`).join('')}</ul>
      <h4>Cómo trabajo</h4><ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
      <h4>Cómo lidero</h4><ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
      <h4>Stack</h4><p class="chips">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</p>
      <h4>Fuera del trabajo</h4><ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}</b> ${esc(h.desc)}</li>`).join('')}</ul>
    </div>
  </section>

  <section id="proyectos"><h2>${esc(p.copy.projectsTitle)}</h2><p class="sub">${esc(p.copy.projectsIntro)}</p>
    <div class="panel pad"><ul class="big">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> <span class="t">— ${esc(pr.note)}</span></li>`).join('')}</ul></div>
  </section>

  <section id="contacto"><h2>${esc(p.copy.contactHeading)}</h2>
    <div class="panel pad center"><p class="lead">${esc(p.copy.contactBody)}</p>
      <p class="cta"><a class="abtn solid" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a class="abtn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
      <p class="loc">${esc(p.profile.location)}</p>
    </div>
  </section>

  <footer class="foot">Versión «Aurora / Mesh gradient» (~2021): fondo oscuro con manchas de color difusas (una aurora animada), brillos vivos y titulares con degradado. La estética SaaS que dominó la web moderna. Mueve el ratón.<br>
  Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></footer>
</main>

<script>
(function(){
  var glow=document.getElementById('glow'),gx=window.innerWidth/2,gy=200,tx=gx,ty=gy;
  window.addEventListener('mousemove',function(e){ tx=e.clientX; ty=e.clientY; });
  function raf(){ gx+=(tx-gx)*.08; gy+=(ty-gy)*.08; glow.style.transform='translate('+(gx-250)+'px,'+(gy-250)+'px)'; requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap" rel="stylesheet">
<style>
/* /versions/aurora/ — Aurora / Mesh (~2021). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Sora","Helvetica Neue",Arial,sans-serif;color:#e8e9f3;background:#06060e;line-height:1.6;min-height:100vh;overflow-x:hidden}
.aurora{position:fixed;inset:-15%;z-index:-2;pointer-events:none;overflow:hidden}
.blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.75;will-change:transform}
.a1{width:620px;height:620px;left:2%;top:0;background:#7b61ff;animation:d1 24s ease-in-out infinite}
.a2{width:560px;height:560px;right:4%;top:6%;background:#ff61dc;animation:d2 30s ease-in-out infinite}
.a3{width:640px;height:640px;left:30%;bottom:-6%;background:#21d4fd;animation:d3 28s ease-in-out infinite}
.a4{width:480px;height:480px;right:16%;bottom:8%;background:#ffaa50;opacity:.5;animation:d1 34s ease-in-out infinite reverse}
@keyframes d1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(90px,70px) scale(1.15)}}
@keyframes d2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-80px,100px) scale(.9)}}
@keyframes d3{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-90px) scale(1.1)}}
.glow{position:fixed;width:500px;height:500px;border-radius:50%;z-index:-1;pointer-events:none;
  background:radial-gradient(circle,rgba(150,120,255,.28),transparent 60%);mix-blend-mode:screen;will-change:transform}
.wrap{max-width:900px;margin:0 auto;padding:44px 24px 90px;position:relative;z-index:1}
a{color:#b9a9ff}
.panel{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.1);border-radius:20px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.hero{text-align:center;padding:60px 20px 40px}
.eyebrow{text-transform:uppercase;letter-spacing:.16em;font-size:.74rem;color:#9a9ab8}
h1{font-weight:800;font-size:clamp(2.8rem,8vw,5rem);letter-spacing:-.02em;margin:.1em 0;
  background:linear-gradient(90deg,#b9a9ff,#ff8ad4 55%,#7fe8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{max-width:58ch;margin:10px auto 0;color:#c4c6dc;font-size:1.12rem}
.cta{margin-top:24px}
.abtn{display:inline-block;text-decoration:none;color:#fff;font-weight:600;padding:12px 26px;margin:6px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16)}
.abtn.solid{background:linear-gradient(90deg,#7b61ff,#ff61dc);border:0;box-shadow:0 8px 26px rgba(123,97,255,.4)}
.abtn:hover{filter:brightness(1.1)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:30px 0;padding:0}
.stat{text-align:center;padding:22px 10px;border-left:1px solid rgba(255,255,255,.08)}
.stat:first-child{border-left:0}
.stat b{display:block;font-weight:700;font-size:2rem;background:linear-gradient(90deg,#b9a9ff,#7fe8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat span{font-size:.76rem;color:#9a9ab8;display:block;margin-top:3px}
section{margin-bottom:28px}
h2{font-weight:700;font-size:1.8rem;margin:10px 2px 6px}
.sub{color:#b2b4cc;max-width:60ch;margin:0 2px 16px}
.pad{padding:28px 30px}.center{text-align:center}
h4{font-size:.95rem;text-transform:uppercase;letter-spacing:.06em;color:#b9a9ff;margin:20px 0 10px;font-weight:600}
.case{display:flex;gap:20px;padding:18px;margin-bottom:16px;align-items:flex-start}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:12px;border:1px solid rgba(255,255,255,.14)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-b h3{font-weight:700;font-size:1.3rem}
.meta{color:#8e8fb0;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{font-size:.78rem;padding:4px 12px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#d8d9ec}
.abtn[href^="http"]{margin-top:12px}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}
.fpit{padding:10px 15px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
.fpit .k{display:block;color:#8e8fb0;font-size:.66rem;text-transform:uppercase;letter-spacing:.07em}.fpit .v{font-weight:600}
.exp{list-style:none}.exp li{padding:9px 0;border-top:1px solid rgba(255,255,255,.08)}.exp li:first-child{border-top:0}.exp .t{color:#9a9ab8}
ul{list-style:none}ul li{margin-bottom:9px;color:#c4c6dc}ul li b{color:#fff}
ul.big li{padding:10px 0;border-top:1px solid rgba(255,255,255,.08)}ul.big li:first-child{border-top:0}
.t{color:#9a9ab8}.loc{color:#8e8fb0;margin-top:14px}
.foot{color:#8e8fb0;font-size:.84rem;line-height:1.7;text-align:center;margin-top:10px}
@media (max-width:700px){.stats{grid-template-columns:repeat(2,1fr)}.stat{border-left:0}.case{flex-direction:column}.case-shot{flex:none}}
@media (prefers-reduced-motion:reduce){.blob{animation:none}}
</style>`;
