// @ts-check
/**
 * «Neubrutalismo» (~2021) — página única, bespoke.
 *
 * Colores planos y chillones, bordes negros gruesos, sombras duras sin
 * desenfoque, tipografía grande. Interacción estrella (juguetona, muy del
 * estilo): STICKERS ARRASTRABLES que se mueven con el ratón, botones de
 * presión dura (la sombra colapsa) y un botón que REMEZCLA los colores.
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
  slug: 'neubrutalism',
  title: 'Neubrutalismo (2021) — Iván Santander',
  render(p) {
    const cases = p.cases.map(c => `
      <article class="box case">
        <div class="case-shot">${shotImg(c.media)}</div>
        <div class="case-b"><h3>${esc(c.name)}</h3><p class="meta">${esc(c.meta)}</p><p>${esc(c.description)}</p>
          <p class="chips">${c.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</p>
          ${c.link ? `<a class="nbtn" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">VISITAR ${esc(c.link.label).toUpperCase()}</a>` : ''}
        </div>
      </article>`).join('\n');

    return `${STYLE}
<div class="wrap">
  <span class="sticker drag s1" style="left:8px;top:10px">&#9733; ARRÁSTRAME</span>
  <span class="sticker drag s2" style="right:14px;top:120px">¡NUEVO!</span>

  <header class="box hero">
    <span class="eyebrow">${esc(p.profile.roleShort)}</span>
    <h1>${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
    <nav>${['trabajo', 'sobre', 'proyectos', 'contacto'].map((id, i) => `<a href="#${id}" class="nav n${i}">${['TRABAJO', 'SOBRE MÍ', 'PROYECTOS', 'CONTACTO'][i]}</a>`).join('')}</nav>
    <p class="cta"><a class="nbtn big" href="#trabajo">VER MI TRABAJO</a> <button class="nbtn remix" id="remix">🎨 REMEZCLAR COLORES</button></p>
  </header>

  <div class="stats">
${p.numbers.map((n, i) => `    <div class="box stat c${i}"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
  </div>

  <section id="trabajo"><h2 class="tag">${esc(p.copy.casesTitle)}</h2><p class="sub">${esc(p.copy.casesIntro)}</p>
${cases}
  </section>

  <section id="sobre"><h2 class="tag">${esc(p.copy.aboutHeading)}</h2>
    <div class="box pad"><p class="lead">${esc(p.copy.aboutLead)}</p>
      <div class="facts">${p.facts.map(f => `<div class="fpit"><span class="k">${esc(f.k)}</span> <b>${esc(f.v)}</b></div>`).join('')}</div>
      <h4>TRAYECTORIA</h4><ul class="exp">${p.experience.map(j => `<li><b>${esc(j.org)}</b> (${esc(j.period)}) — ${esc(j.roles[0].title)}</li>`).join('')}</ul>
      <h4>CÓMO TRABAJO</h4><ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
      <h4>CÓMO LIDERO</h4><ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
      <h4>STACK</h4><p class="chips">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</p>
      <h4>FUERA DEL TRABAJO</h4><ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}</b> ${esc(h.desc)}</li>`).join('')}</ul>
    </div>
  </section>

  <section id="proyectos"><h2 class="tag">${esc(p.copy.projectsTitle)}</h2><p class="sub">${esc(p.copy.projectsIntro)}</p>
    <div class="box pad"><ul class="big">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> — ${esc(pr.note)}</li>`).join('')}</ul></div>
  </section>

  <section id="contacto"><h2 class="tag">${esc(p.copy.contactHeading)}</h2>
    <div class="box pad center"><p class="lead">${esc(p.copy.contactBody)}</p>
      <p class="cta"><a class="nbtn big" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
      <a class="nbtn big" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GITHUB</a></p>
      <p class="loc">${esc(p.profile.location)}</p>
    </div>
  </section>

  <footer class="box foot">VERSIÓN «NEUBRUTALISMO» (~2021): colores planos y chillones, bordes negros gruesos, sombras duras sin desenfoque y tipografía grande. El brutalismo, pero divertido. Arrastra los stickers y pulsa REMEZCLAR.<br>
  Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></footer>
</div>

<script>
(function(){
  // Stickers arrastrables.
  [].slice.call(document.querySelectorAll('.drag')).forEach(function(el){
    var ox,oy,sx,sy,drag=false;
    el.addEventListener('pointerdown',function(e){ drag=true; el.setPointerCapture(e.pointerId);
      var r=el.getBoundingClientRect(); sx=e.clientX; sy=e.clientY; ox=r.left; oy=r.top;
      el.style.left=ox+'px'; el.style.top=oy+'px'; el.style.right='auto'; el.style.position='fixed'; el.style.zIndex=99; el.classList.add('grab'); });
    el.addEventListener('pointermove',function(e){ if(!drag) return; el.style.left=(ox+e.clientX-sx)+'px'; el.style.top=(oy+e.clientY-sy)+'px'; });
    function up(){ drag=false; el.classList.remove('grab'); }
    el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
  });

  // Remezclar colores.
  var PAL=['#ffe14d','#4d8bff','#ff7eb6','#7be06a','#ff9f45','#b78bff','#ff5a5a','#43e0d0'];
  var targets=[].slice.call(document.querySelectorAll('.tag, .stat, .nav, .sticker, .remix'));
  document.getElementById('remix').addEventListener('click',function(){
    targets.forEach(function(el){ el.style.background=PAL[Math.floor(Math.random()*PAL.length)]; });
    document.body.style.background=PAL[Math.floor(Math.random()*PAL.length)];
  });
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/neubrutalism/ — Neubrutalismo (~2021). GENERADA — no editar. */
:root{--yellow:#ffe14d;--blue:#4d8bff;--pink:#ff7eb6;--green:#7be06a;--orange:#ff9f45}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Space Grotesk","Helvetica Neue",Arial,sans-serif;color:#111;background:var(--yellow);line-height:1.5;font-weight:500}
.wrap{max-width:960px;margin:0 auto;padding:28px 22px 80px;position:relative}
a{color:#0033cc}
.box{background:#fff;border:3px solid #000;box-shadow:7px 7px 0 #000}
.sticker{display:inline-block;background:var(--pink);border:3px solid #000;box-shadow:4px 4px 0 #000;padding:7px 13px;font-weight:700;transform:rotate(-5deg);cursor:grab;user-select:none;touch-action:none;position:absolute;font-size:.9rem}
.sticker.s2{transform:rotate(6deg);background:var(--green)}
.sticker.grab{cursor:grabbing;transform:rotate(0) scale(1.05)}
.hero{padding:30px 32px;margin-bottom:22px;margin-top:40px}
.eyebrow{display:inline-block;background:var(--blue);color:#fff;border:3px solid #000;padding:3px 12px;font-weight:700;text-transform:uppercase;font-size:.76rem}
h1{font-weight:700;font-size:clamp(2.6rem,8vw,4.6rem);line-height:.98;margin:10px 0}
.lead{max-width:58ch;font-size:1.1rem}
nav{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 0}
.nav{text-decoration:none;color:#000;font-weight:700;border:3px solid #000;box-shadow:3px 3px 0 #000;padding:6px 14px}
.nav.n0{background:var(--pink)}.nav.n1{background:var(--green)}.nav.n2{background:var(--blue);color:#fff}.nav.n3{background:var(--orange)}
.nav:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 #000}
.cta{margin-top:18px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.nbtn{display:inline-block;font-family:inherit;text-decoration:none;color:#000;font-weight:700;background:var(--green);border:3px solid #000;box-shadow:5px 5px 0 #000;padding:10px 20px;cursor:pointer;font-size:.95rem}
.nbtn.big{font-size:1rem}
.nbtn.remix{background:#fff}
.nbtn:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 #000}
.nbtn:active{transform:translate(0,0);box-shadow:1px 1px 0 #000}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:22px 0}
.stat{padding:18px 12px;text-align:center}
.stat.c0{background:var(--pink)}.stat.c1{background:var(--blue);color:#fff}.stat.c2{background:var(--green)}.stat.c3{background:var(--orange)}
.stat b{display:block;font-weight:700;font-size:2.1rem}.stat span{font-size:.78rem;display:block;margin-top:3px}
section{margin-bottom:22px}
.tag{display:inline-block;font-weight:700;font-size:1.7rem;background:var(--blue);color:#fff;border:3px solid #000;padding:4px 16px;box-shadow:5px 5px 0 #000;margin:4px 0 14px}
.sub{max-width:60ch;margin:0 0 16px;font-weight:500}
.pad{padding:24px 28px}
.center{text-align:center}
h4{font-weight:700;font-size:.9rem;background:var(--yellow);border:2px solid #000;display:inline-block;padding:2px 10px;margin:18px 0 10px}
.case{display:flex;gap:20px;padding:16px;margin-bottom:18px;align-items:flex-start}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border:3px solid #000}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px;border-width:2px}
.case-b h3{font-weight:700;font-size:1.4rem}
.meta{font-size:.72rem;text-transform:uppercase;color:#555;margin:2px 0 8px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{font-size:.78rem;font-weight:700;background:var(--pink);border:2px solid #000;padding:2px 10px}
.facts{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}
.fpit{padding:7px 13px;border:2px solid #000;box-shadow:3px 3px 0 #000}.fpit .k{font-size:.68rem;text-transform:uppercase;color:#555}
.exp{list-style:none}.exp li{padding:9px 0;border-top:2px solid #000}.exp li:first-child{border-top:0}
ul{list-style:none}ul li{margin-bottom:9px}ul li b{font-weight:700}
ul.big li{padding:9px 0;border-top:2px solid #000}ul.big li:first-child{border-top:0}
.loc{margin-top:14px;font-weight:700}
.foot{padding:18px 22px;margin-top:6px;font-size:.86rem;line-height:1.6;background:#fff}
@media (max-width:700px){.stats{grid-template-columns:repeat(2,1fr)}.case{flex-direction:column}.case-shot{flex:none}.sticker{display:none}}
</style>`;
