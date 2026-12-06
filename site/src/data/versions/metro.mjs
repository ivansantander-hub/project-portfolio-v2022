// @ts-check
/**
 * Renderizador de la versión «Metro» (Microsoft Modern UI, 2010) — PÁGINA ÚNICA.
 *
 * El lenguaje Metro de Windows Phone 7: plano, tipografía protagonista,
 * «content before chrome», mosaicos (tiles) de color de acento sólido, un «live
 * tile» que gira, fondo oscuro, nada de brillos ni degradados ni esquinas
 * redondeadas. Pivot horizontal que navega por las secciones. Una sola vista,
 * que es su patrón nativo (la pantalla de inicio en mosaico). Aquí SÍ hay
 * imágenes (usa `case.media`). GENERADA desde src/data/portfolio.mjs.
 *
 * Fuentes: «Metro (design language)» y «Windows Phone 7» (Wikipedia). Metro se
 * presentó con Windows Phone 7 (2010); raíces en el estilo suizo y la
 * señalética de transporte; tipografía Segoe; tema oscuro con colores de acento.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'metro',
  title: 'Metro (2010) — Iván Santander',
  render(p) {
    const cases = p.cases.map(c => `      <article class="case">
        <div class="shotcell">${shotImg(c.media)}</div>
        <div class="cbody">
          <h3>${esc(c.name)}</h3>
          <p class="meta">${esc(c.meta)}</p>
          <p>${esc(c.description)}</p>
          <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</p>${c.link ? `
          <p><a class="mlink" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &rsaquo;</a></p>` : ''}
        </div>
      </article>`).join('\n');

    return `<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
<style>
/* ── /versions/metro/ — Metro / Modern UI (2010), página única ───────────────
   Plano, tipografía protagonista, tiles de color, fondo oscuro. Sin brillos,
   sin degradados, sin esquinas redondeadas. Segoe UI si está; si no, Open Sans.
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  --magenta:#d80073; --teal:#00aba9; --lime:#a4c400; --orange:#f09609;
  --blue:#1ba1e2; --purple:#a200ff; --red:#e51400; --green:#339933;
  --font:"Segoe UI","Segoe WP",-apple-system,"Open Sans","Helvetica Neue",Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#000;color:#fff;font-family:var(--font);font-weight:400;line-height:1.5;-webkit-font-smoothing:antialiased}
a{color:#fff}
.metro{max-width:1000px;margin:0 auto;padding:0 24px 80px}

/* cabecera panorama */
.phead{padding:34px 0 6px}
.phead .kicker{font-size:15px;color:#9a9a9a;letter-spacing:.02em}
.phead h1{font-weight:300;font-size:clamp(3rem,11vw,6rem);line-height:.98;letter-spacing:-.01em;margin-top:-4px}

/* pivot */
.pivot{display:flex;gap:26px;flex-wrap:wrap;margin:14px 0 26px;font-size:20px;font-weight:300}
.pivot a{color:#6e6e6e;text-decoration:none}
.pivot a:hover{color:#fff}
.pivot a.on{color:#fff}

/* tiles */
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;grid-auto-rows:150px;margin-bottom:40px}
.tile{display:flex;flex-direction:column;justify-content:flex-end;padding:14px;text-decoration:none;color:#fff;position:relative;overflow:hidden}
.tile .ic{font-size:34px;position:absolute;top:12px;left:14px;opacity:.95}
.tile b{font-weight:600;font-size:17px}
.tile span{font-size:12px;color:rgba(255,255,255,.8)}
.tile.wide{grid-column:span 2}
.t-magenta{background:var(--magenta)}.t-teal{background:var(--teal)}.t-lime{background:var(--lime);color:#122}
.t-orange{background:var(--orange)}.t-blue{background:var(--blue)}.t-purple{background:var(--purple)}
.tile.lime span{color:rgba(0,20,10,.75)}
.tile:hover{outline:2px solid rgba(255,255,255,.6);outline-offset:-2px}

/* live tile que gira */
.livetile{background:var(--green);position:relative;perspective:600px}
.livetile .faces{position:absolute;inset:0;transform-style:preserve-3d;animation:flip 7s infinite}
.livetile .face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;backface-visibility:hidden}
.livetile .back{transform:rotateX(180deg)}
.livetile .face .big{font-weight:300;font-size:44px;line-height:1}
.livetile .face span{font-size:12px;color:rgba(255,255,255,.85)}
@keyframes flip{0%,42%{transform:rotateX(0)}50%,92%{transform:rotateX(180deg)}100%{transform:rotateX(360deg)}}
@media (prefers-reduced-motion:reduce){.livetile .faces{animation:none}.livetile .back{display:none}}

/* secciones */
.sec{padding:34px 0 10px;border-top:1px solid #1e1e1e;margin-top:30px}
.sec>h2{font-weight:300;font-size:clamp(2rem,6vw,3.2rem);line-height:1;color:#fff;margin-bottom:4px}
.sec>.lead{color:#b9b9b9;max-width:60ch;margin-bottom:18px;font-size:1.05rem}
h3{font-weight:600;font-size:1.5rem}

/* casos */
.case{display:flex;gap:22px;padding:22px 0;border-top:1px solid #1e1e1e}
.case:first-of-type{border-top:0}
.shotcell{flex:0 0 200px}
.shot{width:190px;height:142px;object-fit:cover;object-position:top center;background:#111}
.phones{display:inline-flex;gap:4px}
.shot.phone{width:52px;height:110px}
.meta{color:#8a8a8a;font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin:2px 0 8px}
.cbody p{color:#cfcfcf}
.tags{margin-top:8px}
.tag{display:inline-block;font-size:12px;color:#fff;background:#262626;padding:2px 10px;margin:2px 4px 2px 0}
.mlink{color:var(--blue);text-decoration:none;font-weight:600}
.mlink:hover{text-decoration:underline}

/* sobre mí */
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:4px 0 10px}
.num b{display:block;font-weight:300;font-size:3rem;line-height:1;color:var(--teal)}
.num span{color:#9a9a9a;font-size:12px;display:block;margin-top:4px}
.facts{display:flex;flex-wrap:wrap;gap:24px;margin-bottom:14px}
.fact .k{color:#8a8a8a;font-size:11px;text-transform:uppercase;letter-spacing:.1em}
.fact .v{font-weight:600}
ul.list{list-style:none}ul.list li{padding:6px 0;border-top:1px solid #171717}ul.list li:first-child{border-top:0}
.job b{color:#fff}.job .t{color:#9a9a9a}.list .r{font-weight:600}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:6px}
.cols h4{font-weight:600;color:var(--lime);margin-bottom:6px}
.cols li{list-style:none;margin-bottom:9px;color:#cfcfcf}.cols li b{color:#fff}
.hblock{margin-top:16px}
.hk{font-weight:600}.hv{color:#9a9a9a;font-size:.95rem}
.plist{list-style:none}.plist li{padding:9px 0;border-top:1px solid #171717}.plist li:first-child{border-top:0}
.plist b{font-weight:600}.plist .t{color:#9a9a9a}

/* botones metro */
.mbtn{display:inline-block;text-decoration:none;color:#fff;font-weight:600;padding:12px 26px;margin:6px 10px 6px 0;background:var(--blue)}
.mbtn.g{background:var(--green)}
.mbtn:hover{outline:2px solid rgba(255,255,255,.6);outline-offset:-2px}
.loc{color:#8a8a8a;margin-top:14px}

.foot{border-top:1px solid #1e1e1e;margin-top:40px;padding-top:18px;color:#7a7a7a;font-size:13px;line-height:1.7}
.foot a{color:var(--blue)}

@media (max-width:760px){
  .tiles{grid-template-columns:repeat(2,1fr)}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cols{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
}
</style>

<div class="metro">
  <header class="phead">
    <p class="kicker">${esc(p.profile.name)} &nbsp;&middot;&nbsp; ${esc(p.profile.roleShort)}</p>
    <h1>portafolio</h1>
  </header>

  <nav class="pivot" id="pivot">
    <a href="#trabajo">trabajo</a>
    <a href="#sobre">sobre mí</a>
    <a href="#proyectos">proyectos</a>
    <a href="#contacto">contacto</a>
  </nav>

  <div class="tiles">
    <a class="tile t-magenta wide" href="#trabajo"><span class="ic">&#128188;</span><b>Trabajo en empresa</b><span>${esc(p.cases.length)} casos reales</span></a>
    <div class="tile livetile">
      <div class="faces">
        <div class="face"><span class="big">${esc(p.stats[0].value)}</span><span>${esc(p.stats[0].label)}</span></div>
        <div class="face back"><span class="big">${esc(p.numbers[1].value)}</span><span>${esc(p.numbers[1].label)}</span></div>
      </div>
    </div>
    <a class="tile t-teal" href="#sobre"><span class="ic">&#128100;</span><b>Sobre mí</b><span>trayectoria y stack</span></a>
    <a class="tile t-orange" href="#proyectos"><span class="ic">&#129520;</span><b>Proyectos</b><span>${esc(p.projects.length)} propios</span></a>
    <a class="tile t-blue" href="#contacto"><span class="ic">&#9993;</span><b>Contacto</b><span>hablemos</span></a>
    <a class="tile t-purple" href="/versions/"><span class="ic">&#127760;</span><b>Versions</b><span>todas las versiones</span></a>
  </div>

  <section class="sec" id="trabajo">
    <h2>trabajo</h2>
    <p class="lead">${esc(p.copy.casesIntro)}</p>
${cases}
  </section>

  <section class="sec" id="sobre">
    <h2>sobre mí</h2>
    <p class="lead">${esc(p.copy.aboutLead)}</p>
    <div class="facts">
${p.facts.map(f => `      <div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
    </div>
    <div class="nums">
${p.numbers.map(n => `      <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
    </div>
    <h3 style="margin:22px 0 6px">${esc(p.copy.experienceTitle)}</h3>
    <ul class="list">
${p.experience.map(j => `      <li class="job"><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
      j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
    </ul>
    <div class="cols">
      <div><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `        <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
      </ul></div>
      <div><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `        <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
      </ul></div>
    </div>
    <h3 style="margin:22px 0 6px">${esc(p.copy.stackTitle)}</h3>
${p.stackGroups.map(g => `    <p style="color:#9a9a9a;font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin:8px 0 4px">${esc(g.label)}</p>
    <p class="tags">${g.items.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</p>`).join('\n')}
    <h3 style="margin:22px 0 6px">${esc(p.copy.hobbiesTitle)}</h3>
${p.hobbies.map(h => `    <div class="hblock"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
  </section>

  <section class="sec" id="proyectos">
    <h2>proyectos</h2>
    <p class="lead">${esc(p.copy.projectsIntro)}</p>
    <ul class="plist">
${p.projects.map(pr => `      <li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
    </ul>
  </section>

  <section class="sec" id="contacto">
    <h2>contacto</h2>
    <p class="lead">${esc(p.copy.contactBody)}</p>
    <p>
      <a class="mbtn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a class="mbtn g" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
    </p>
    <p class="loc">${esc(p.profile.location)}</p>
  </section>

  <footer class="foot">
    <p><b style="color:#fff;font-weight:600">Versión «Metro»</b> (Modern UI, 2010). El lenguaje de Microsoft estrenado con
    Windows Phone 7: plano, tipografía protagonista, «content before chrome», mosaicos de color sólido y «live tiles»,
    con raíces en el estilo suizo y la señalética de transporte. Lo contrario del brillo de Aero. Una sola vista en
    mosaico, su patrón nativo.</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
  </footer>
</div>

<script>
(function(){
  // Pivot: marca la sección visible (como el pivote de Windows Phone).
  var links=[].slice.call(document.querySelectorAll('#pivot a'));
  var map={}; links.forEach(function(a){ map[a.getAttribute('href').slice(1)]=a; });
  if('IntersectionObserver' in window){
    var obs=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ links.forEach(function(x){ x.classList.remove('on'); }); var a=map[e.target.id]; if(a) a.classList.add('on'); } });
    },{rootMargin:'-45% 0px -50% 0px'});
    ['trabajo','sobre','proyectos','contacto'].forEach(function(id){ var el=document.getElementById(id); if(el) obs.observe(el); });
  }
})();
</script>`;
  },
};
