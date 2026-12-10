// @ts-check
/**
 * Renderizador de la versión «Metro» (Microsoft Modern UI, 2010-2012) — PÁGINA ÚNICA.
 *
 * NO es un sitio con estética Metro: es una recreación fiel de la interfaz del SO,
 * al nivel al que la versión Windows XP recrea su escritorio. Dos piezas nativas:
 *   1. La pantalla de Inicio (Start screen) de Windows Phone 7 / Windows 8: fondo
 *      negro, cuadrícula de «live tiles» de color de acento sólido, un live tile que
 *      gira, barra de estado arriba con reloj real.
 *   2. Al tocar una tile se abre una app en patrón «Panorama» de Windows Phone:
 *      lienzo horizontal con un título gigante que se desborda del borde, paneles que
 *      se deslizan en horizontal (scroll-snap) con parallax en título y fondo, y una
 *      app bar inferior con el botón Inicio. Todo FUNCIONAL por JS (abrir/cerrar
 *      vistas, deslizar paneles), como la navegación real del XP.
 *
 * Aquí SÍ hay imágenes (usa `case.media`). GENERADA desde src/data/portfolio.mjs.
 *
 * Fuentes: «Metro (design language)», «Windows Phone 7», «Windows 8» (Wikipedia).
 * Metro se presentó con Windows Phone 7 (2010); raíces en el estilo suizo y la
 * señalética de transporte; tipografía Segoe; tema oscuro con colores de acento;
 * minúsculas en los títulos; «content before chrome». Panorama y pivot son sus
 * patrones de navegación nativos.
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

/** Panel de un panorama: columna angosta estilo Windows Phone. */
function panel(/** @type {string} */ label, /** @type {string} */ inner) {
  return `        <div class="panel"><p class="pl">${label}</p>${inner}</div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'metro',
  title: 'Metro (2010) — Iván Santander',
  render(p) {
    const n0 = p.numbers[0], n1 = p.numbers[1] ?? p.numbers[0];

    // ── App «trabajo»: un panel de intro + los casos en paneles de a dos ──
    const caseCard = c => `<article class="case">
            <div class="shotcell">${shotImg(c.media)}</div>
            <h3>${esc(c.name)}</h3>
            <p class="meta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</p>${c.link ? `
            <p><a class="mlink" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &rsaquo;</a></p>` : ''}
          </article>`;
    const casePanels = [];
    for (let i = 0; i < p.cases.length; i += 2) {
      casePanels.push(panel('casos', p.cases.slice(i, i + 2).map(caseCard).join('\n          ')));
    }
    const trabajo = [
      panel('resumen', `<p class="big-lead">${esc(p.copy.casesIntro)}</p>
          <p class="hint">Desliza &rarr; para ver cada caso</p>`),
      ...casePanels,
    ].join('\n');

    // ── App «sobre mí» ──
    const sobre = [
      panel('perfil', `<p class="big-lead">${esc(p.copy.aboutLead)}</p>
          <div class="facts">
${p.facts.map(f => `            <div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
          </div>`),
      panel('en números', `<div class="nums">
${p.numbers.map(n => `            <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
          </div>`),
      panel('trayectoria', `<ul class="list">
${p.experience.map(j => `            <li class="job"><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
        j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
          </ul>`),
      panel('cómo trabajo', `<ul class="list">
${p.waysOfWorking.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul>`),
      panel('cómo lidero', `<ul class="list">
${p.leadership.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul>`),
      panel('stack', p.stackGroups.map(g => `<p class="gk">${esc(g.label)}</p>
          <p class="tags">${g.items.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</p>`).join('\n          ')),
      panel('fuera del trabajo', p.hobbies.map(h => `<div class="hblock"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n          ')),
    ].join('\n');

    // ── App «proyectos» ──
    const proyectos = [
      panel('propios', `<p class="big-lead">${esc(p.copy.projectsIntro)}</p>
          <ul class="plist">
${p.projects.map(pr => `            <li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
          </ul>`),
    ].join('\n');

    // ── App «contacto» ──
    const contacto = [
      panel('hablemos', `<p class="big-lead">${esc(p.copy.contactBody)}</p>
          <p class="cbtns">
            <a class="mbtn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a class="mbtn g" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
          <p class="loc">${esc(p.profile.location)}</p>`),
    ].join('\n');

    /** Una app Panorama completa. */
    const hub = (id, title, accent, panels) => `  <section class="view hub" id="v-${id}" data-accent="${accent}" aria-hidden="true">
    <div class="hub-bg"></div>
    <div class="hub-scroll">
      <h2 class="hub-title">${title}</h2>
      <div class="hub-track">
${panels}
      </div>
    </div>
    <div class="appbar">
      <button class="ab home" title="Inicio"><span class="ab-ic">&#8962;</span><span class="ab-l">inicio</span></button>
      <span class="ab-app">${esc(p.profile.name)} &middot; portafolio</span>
    </div>
  </section>`;

    return `<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
<style>
/* ── /versions/metro/ — Metro / Modern UI (2010-2012): interfaz del SO ─────────
   Pantalla de Inicio con live tiles (Windows Phone 7 / Windows 8) + apps en
   patrón Panorama. Plano, tipografía protagonista, tiles de color, fondo oscuro.
   Sin brillos, sin degradados, sin esquinas redondeadas. Segoe UI si está; si no,
   Open Sans. GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  --magenta:#d80073; --teal:#00aba9; --lime:#a4c400; --orange:#f09609;
  --blue:#1ba1e2; --purple:#a200ff; --red:#e51400; --green:#60a917; --cobalt:#0050ef;
  --font:"Segoe UI","Segoe WP",-apple-system,"Open Sans","Helvetica Neue",Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#000}
body{color:#fff;font-family:var(--font);font-weight:400;line-height:1.5;-webkit-font-smoothing:antialiased;overflow:hidden}
a{color:#fff}

.wp{position:fixed;inset:0;background:#000;display:flex;flex-direction:column;overflow:hidden}

/* ── Barra de estado (Windows Phone) ── */
.statusbar{flex:0 0 auto;height:26px;display:flex;align-items:center;justify-content:flex-end;gap:12px;
  padding:0 12px;font-size:12px;color:#fff;letter-spacing:.02em;background:#000}
.statusbar .sig{display:inline-flex;align-items:flex-end;gap:2px;height:11px}
.statusbar .sig i{width:3px;background:#fff;display:inline-block}
.statusbar .sig i:nth-child(1){height:4px}.statusbar .sig i:nth-child(2){height:6px}
.statusbar .sig i:nth-child(3){height:8px}.statusbar .sig i:nth-child(4){height:11px}
.statusbar .bat{display:inline-flex;align-items:center}
.statusbar .bat b{width:17px;height:9px;border:1px solid #fff;display:inline-block;position:relative}
.statusbar .bat b::before{content:"";position:absolute;left:1px;top:1px;bottom:1px;width:11px;background:#fff}
.statusbar .bat b::after{content:"";position:absolute;right:-3px;top:2px;height:5px;width:2px;background:#fff}
.statusbar .clock{font-variant-numeric:tabular-nums}

/* ── Vistas (Inicio / apps) ── */
.view{position:absolute;inset:26px 0 0 0;overflow:hidden}
.view[aria-hidden="true"]{visibility:hidden;pointer-events:none}

/* ── Pantalla de Inicio ── */
.start{overflow-y:auto}
.start-head{display:flex;align-items:baseline;justify-content:space-between;padding:22px 26px 10px;flex-wrap:wrap;gap:8px}
.start-head .me{font-weight:300;font-size:clamp(1.4rem,3.4vw,2rem);line-height:1}
.start-head .me small{display:block;font-size:13px;color:#9a9a9a;font-weight:400;letter-spacing:.02em}
.start-head .ar{color:#777;font-size:30px;line-height:1;text-decoration:none}
.start-head .ar:hover{color:#fff}
.tiles{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;padding:6px 26px 40px;max-width:1120px}
.tile{display:flex;flex-direction:column;justify-content:flex-end;padding:14px;text-decoration:none;color:#fff;position:relative;
  overflow:hidden;cursor:pointer;border:0;text-align:left;font-family:var(--font);min-height:150px;
  transition:transform .12s ease}
.tile:active{transform:scale(.96)}
.tile .ic{font-size:34px;position:absolute;top:12px;left:14px;opacity:.95}
.tile b{font-weight:600;font-size:17px}
.tile span{font-size:12px;color:rgba(255,255,255,.8)}
.tile.wide{grid-column:span 4}
.tile.sq{grid-column:span 2}
.t-magenta{background:var(--magenta)}.t-teal{background:var(--teal)}.t-lime{background:var(--lime);color:#122}
.t-orange{background:var(--orange)}.t-blue{background:var(--blue)}.t-purple{background:var(--purple)}
.t-cobalt{background:var(--cobalt)}
.tile.lime span{color:rgba(0,20,10,.75)}
.tile:hover{outline:3px solid rgba(255,255,255,.65);outline-offset:-3px}
.tile:focus-visible{outline:3px solid #fff;outline-offset:-3px}
/* live tile que gira */
.livetile{background:var(--green);perspective:700px;cursor:default}
.livetile:active{transform:none}
.livetile .faces{position:absolute;inset:0;transform-style:preserve-3d;animation:flip 7s infinite}
.livetile .face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;backface-visibility:hidden}
.livetile .back{transform:rotateX(180deg)}
.livetile .face .big{font-weight:300;font-size:46px;line-height:1}
.livetile .face span{font-size:12px;color:rgba(255,255,255,.85)}
@keyframes flip{0%,42%{transform:rotateX(0)}50%,92%{transform:rotateX(180deg)}100%{transform:rotateX(360deg)}}

/* ── App en patrón Panorama ── */
.hub{background:#000}
.hub-bg{position:absolute;inset:0;z-index:0;opacity:.5;will-change:transform;
  background:radial-gradient(120% 140% at 0% 0%,currentColor 0%,transparent 55%);color:#111}
.hub[data-accent="magenta"]{color:var(--magenta)}.hub[data-accent="teal"]{color:var(--teal)}
.hub[data-accent="orange"]{color:var(--orange)}.hub[data-accent="blue"]{color:var(--blue)}
.hub-scroll{position:absolute;inset:0 0 54px 0;overflow-x:auto;overflow-y:hidden;z-index:1;
  scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}
.hub-scroll::-webkit-scrollbar{height:0}
.hub-title{position:absolute;top:6px;left:24px;z-index:2;color:#fff;font-weight:300;
  font-size:clamp(3.2rem,12vw,7rem);line-height:.9;white-space:nowrap;pointer-events:none;will-change:transform;opacity:.96}
.hub-track{display:flex;height:100%;padding-top:120px}
.panel{flex:0 0 clamp(320px,86vw,540px);scroll-snap-align:start;height:100%;overflow-y:auto;
  padding:0 24px 30px;display:flex;flex-direction:column}
.panel::-webkit-scrollbar{width:6px}.panel::-webkit-scrollbar-thumb{background:#2a2a2a}
.pl{color:#8a8a8a;font-size:13px;letter-spacing:.06em;margin-bottom:14px;flex:0 0 auto}
.big-lead{color:#eaeaea;font-size:1.2rem;font-weight:300;margin-bottom:14px}
.hint{color:#6a6a6a;font-size:13px}

/* contenido dentro de los paneles */
h3{font-weight:600;font-size:1.4rem;margin-bottom:2px}
.case{padding:0 0 18px;border-bottom:1px solid #1e1e1e;margin-bottom:18px}
.case:last-child{border-bottom:0}
.shotcell{margin-bottom:10px}
.shot{width:100%;max-width:280px;height:150px;object-fit:cover;object-position:top center;background:#111}
.phones{display:inline-flex;gap:4px}.shot.phone{width:52px;height:110px;max-width:none}
.meta{color:#8a8a8a;font-size:11px;text-transform:uppercase;letter-spacing:.1em;margin:2px 0 8px}
.panel p{color:#cfcfcf}
.tags{margin-top:8px}
.tag{display:inline-block;font-size:12px;color:#fff;background:#262626;padding:2px 10px;margin:2px 4px 2px 0}
.mlink{color:var(--blue);text-decoration:none;font-weight:600}.mlink:hover{text-decoration:underline}
.facts{display:flex;flex-direction:column;gap:12px}
.fact .k{color:#8a8a8a;font-size:11px;text-transform:uppercase;letter-spacing:.1em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.num b{display:block;font-weight:300;font-size:2.6rem;line-height:1;color:currentColor;filter:brightness(1.6)}
.num span{color:#9a9a9a;font-size:12px;display:block;margin-top:4px}
ul.list{list-style:none}ul.list li{padding:9px 0;border-top:1px solid #171717}ul.list li:first-child{border-top:0}
.job b,.list b{color:#fff;font-weight:600}.job .t,.list .t{color:#9a9a9a}.list .r{font-weight:600}
.gk{color:#8a8a8a;font-size:11px;text-transform:uppercase;letter-spacing:.1em;margin:10px 0 4px}
.hblock{padding:9px 0;border-top:1px solid #171717}.hblock:first-of-type{border-top:0}
.hk{font-weight:600}.hv{color:#9a9a9a;font-size:.95rem}
.plist{list-style:none}.plist li{padding:10px 0;border-top:1px solid #171717}.plist li:first-child{border-top:0}
.plist b{font-weight:600}.plist .t{color:#9a9a9a}
.mbtn{display:inline-block;text-decoration:none;color:#fff;font-weight:600;padding:12px 26px;margin:6px 10px 6px 0;background:var(--blue)}
.mbtn.g{background:var(--green)}
.mbtn:hover{outline:2px solid rgba(255,255,255,.6);outline-offset:-2px}
.cbtns{margin-top:10px}
.loc{color:#8a8a8a;margin-top:14px}

/* app bar inferior (Windows Phone) */
.appbar{position:absolute;left:0;right:0;bottom:0;height:54px;z-index:3;display:flex;align-items:center;gap:16px;
  padding:0 18px;background:#1f1f1f;border-top:1px solid #000}
.ab{display:flex;flex-direction:column;align-items:center;gap:1px;background:none;border:0;cursor:pointer;color:#fff;font-family:var(--font)}
.ab .ab-ic{width:34px;height:34px;border:2px solid #fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;line-height:1}
.ab .ab-l{font-size:10px;color:#cfcfcf}
.ab:hover .ab-ic{background:#fff;color:#1f1f1f}
.ab-app{color:#8a8a8a;font-size:12px;margin-left:auto;letter-spacing:.04em}

/* pie dentro del Inicio */
.start-foot{padding:0 26px 34px;color:#7a7a7a;font-size:13px;line-height:1.7;max-width:900px}
.start-foot a{color:var(--blue)}
.start-foot b{color:#fff;font-weight:600}

@media (prefers-reduced-motion:reduce){.livetile .faces{animation:none}.livetile .back{display:none}.tile{transition:none}}
@media (max-width:860px){
  .tiles{grid-template-columns:repeat(4,minmax(0,1fr))}
  .tile.wide{grid-column:span 4}.tile.sq{grid-column:span 2}
  .nums{grid-template-columns:1fr 1fr}
}
@media (max-width:520px){
  .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tile.wide{grid-column:span 2}.tile.sq{grid-column:span 1}
}
</style>

<div class="wp" id="wp">
  <div class="statusbar">
    <span class="sig" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    <span class="bat" aria-hidden="true"><b></b></span>
    <span class="clock" id="clock">12:00</span>
  </div>

  <!-- Pantalla de Inicio -->
  <section class="view start" id="v-start">
    <div class="start-head">
      <div class="me">${esc(p.profile.name)}<small>${esc(p.profile.roleShort)}</small></div>
      <a class="ar" href="#sobre" data-open="sobre" title="todas las apps">&rarr;</a>
    </div>
    <div class="tiles">
      <button class="tile t-magenta wide" data-open="trabajo"><span class="ic">&#128188;</span><b>trabajo en empresa</b><span>${esc(p.cases.length)} casos reales</span></button>
      <div class="tile sq livetile" aria-hidden="true">
        <div class="faces">
          <div class="face"><span class="big">${esc(n0.value)}</span><span>${esc(n0.label)}</span></div>
          <div class="face back"><span class="big">${esc(n1.value)}</span><span>${esc(n1.label)}</span></div>
        </div>
      </div>
      <button class="tile t-teal sq" data-open="sobre"><span class="ic">&#128100;</span><b>sobre mí</b><span>trayectoria y stack</span></button>
      <button class="tile t-orange sq" data-open="proyectos"><span class="ic">&#129520;</span><b>proyectos</b><span>${esc(p.projects.length)} propios</span></button>
      <button class="tile t-blue sq" data-open="contacto"><span class="ic">&#9993;</span><b>contacto</b><span>hablemos</span></button>
      <a class="tile t-purple sq" href="/versions/"><span class="ic">&#127760;</span><b>versions</b><span>todas las versiones</span></a>
      <a class="tile t-cobalt sq" href="/"><span class="ic">&#127968;</span><b>sitio actual</b><span>ivansantander.com</span></a>
    </div>
    <div class="start-foot">
      <p><b>Versión «Metro»</b> (Modern UI, 2010-2012). La interfaz de Microsoft estrenada con Windows Phone 7 y llevada
      a Windows 8: pantalla de Inicio con mosaicos (live tiles) de color sólido, tema oscuro, tipografía protagonista,
      minúsculas y «content before chrome», con raíces en el estilo suizo y la señalética de transporte. Toca una tile:
      la app se abre en patrón Panorama, el lienzo horizontal de Windows Phone.</p>
      <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
    </div>
  </section>

${hub('trabajo', 'trabajo', 'magenta', trabajo)}
${hub('sobre', 'sobre mí', 'teal', sobre)}
${hub('proyectos', 'proyectos', 'orange', proyectos)}
${hub('contacto', 'contacto', 'blue', contacto)}
</div>

<script>
(function(){
  // Reloj real en la barra de estado.
  function tick(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var hh=((h+11)%12)+1,mm=(m<10?'0':'')+m;
    var el=document.getElementById('clock'); if(el) el.textContent=hh+':'+mm;
  }
  tick(); setInterval(tick,15000);

  var views={};
  [].slice.call(document.querySelectorAll('.view')).forEach(function(v){ views[v.id.replace('v-','')]=v; });

  function show(id){
    Object.keys(views).forEach(function(k){
      var on=(k===id);
      views[k].setAttribute('aria-hidden', on?'false':'true');
    });
    // Al abrir una app, el panorama empieza desde la izquierda.
    var v=views[id]; if(v){ var sc=v.querySelector('.hub-scroll'); if(sc) sc.scrollLeft=0; parallax(v); }
    try{ history.replaceState(null,'', id==='start' ? '#' : '#'+id); }catch(e){}
    if(id!=='start'){ var t=views[id].querySelector('.hub-scroll'); if(t) t.focus&&t.focus(); }
  }

  function open(id){ if(views[id]) show(id); }

  // Tiles y flechas que abren apps.
  [].slice.call(document.querySelectorAll('[data-open]')).forEach(function(el){
    el.addEventListener('click', function(e){ e.preventDefault(); open(el.getAttribute('data-open')); });
  });
  // Botón Inicio de cada app bar.
  [].slice.call(document.querySelectorAll('.ab.home')).forEach(function(b){
    b.addEventListener('click', function(){ show('start'); });
  });
  // Escape → Inicio.
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') show('start'); });

  // Parallax del Panorama: título y fondo se mueven más lento que los paneles.
  function parallax(v){
    var sc=v.querySelector('.hub-scroll'), title=v.querySelector('.hub-title'), bg=v.querySelector('.hub-bg');
    if(!sc) return;
    var x=sc.scrollLeft, max=Math.max(1, sc.scrollWidth - sc.clientWidth);
    var ratio=x/max;
    if(title) title.style.transform='translateX('+(-x*0.32)+'px)';
    if(bg) bg.style.transform='translateX('+(-ratio*60)+'px)';
  }
  [].slice.call(document.querySelectorAll('.hub')).forEach(function(v){
    var sc=v.querySelector('.hub-scroll');
    if(sc) sc.addEventListener('scroll', function(){ parallax(v); }, {passive:true});
  });

  // Entrada por hash directo (#sobre, #trabajo…).
  var start=(location.hash||'').replace('#','');
  if(start && views[start] && start!=='start') show(start); else show('start');
})();
</script>`;
  },
};
