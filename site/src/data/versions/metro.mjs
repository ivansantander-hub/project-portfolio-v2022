// @ts-check
/**
 * Renderizador de la versión «Metro» (Windows 8, 2012) — PÁGINA ÚNICA.
 *
 * NO es un sitio con estética Metro: es una recreación fiel de la interfaz de
 * Windows 8, al nivel al que la versión Windows XP recrea su escritorio. Piezas
 * nativas del SO:
 *   1. Pantalla de Inicio (Start screen) a pantalla completa: fondo oscuro,
 *      cuadrícula de «live tiles» de color de acento sólido, un live tile que gira,
 *      el usuario (avatar + nombre) arriba a la derecha, barra de estado con reloj.
 *   2. Barra de Charms (derecha): Buscar, Compartir, Inicio, Dispositivos y
 *      Configuración, con el reloj/fecha grande en la esquina inferior izquierda al
 *      abrirla — como Windows 8.
 *   3. App bar inferior que aparece con clic derecho (o el botón «⋯»), con los
 *      comandos de navegación.
 *   4. Hot corner inferior-izquierdo: miniatura de Inicio para volver.
 *      Al abrir una tile, la sección se muestra como una app Modern de scroll
 *      horizontal (título grande, paneles con parallax). Todo FUNCIONAL por JS.
 *
 * Aquí SÍ hay imágenes (usa `case.media`). GENERADA desde src/data/portfolio.mjs.
 *
 * Fuentes: «Metro (design language)», «Windows 8» (Wikipedia). Metro nació con
 * Windows Phone 7 (2010) y llegó al escritorio con Windows 8 (26-oct-2012): Start
 * de mosaicos, charms, app bars, hot corners; tipografía Segoe; tema oscuro con
 * colores de acento; minúsculas; «content before chrome».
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

/** Logo de 4 cuadros de Windows 8 (ligeramente en perspectiva). */
const WINLOGO = `<svg class="winlogo" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><g transform="skewY(-6)"><rect x="0" y="1" width="7" height="6.6" fill="currentColor"/><rect x="8" y="1" width="7" height="6.6" fill="currentColor"/><rect x="0" y="8.6" width="7" height="6.6" fill="currentColor"/><rect x="8" y="8.6" width="7" height="6.6" fill="currentColor"/></g></svg>`;

/** Panel de una app: columna angosta estilo Modern UI. */
function panel(/** @type {string} */ label, /** @type {string} */ inner) {
  return `        <div class="panel"><p class="pl">${label}</p>${inner}</div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'metro',
  title: 'Metro — Windows 8 (2012) — Iván Santander',
  render(p) {
    const n0 = p.numbers[0], n1 = p.numbers[1] ?? p.numbers[0];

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

    const proyectos = [
      panel('propios', `<p class="big-lead">${esc(p.copy.projectsIntro)}</p>
          <ul class="plist">
${p.projects.map(pr => `            <li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
          </ul>`),
    ].join('\n');

    const contacto = [
      panel('hablemos', `<p class="big-lead">${esc(p.copy.contactBody)}</p>
          <p class="cbtns">
            <a class="mbtn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a class="mbtn g" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
          <p class="loc">${esc(p.profile.location)}</p>`),
    ].join('\n');

    const hub = (id, title, accent, panels) => `  <section class="view hub" id="v-${id}" data-accent="${accent}" data-app="${title}" aria-hidden="true">
    <div class="hub-bg"></div>
    <div class="hub-scroll">
      <h2 class="hub-title">${title}</h2>
      <div class="hub-track">
${panels}
      </div>
    </div>
  </section>`;

    // Destinos para el charm Buscar.
    const searchItems = [
      { t: 'trabajo', g: 'app', go: 'trabajo' },
      { t: 'sobre mí', g: 'app', go: 'sobre' },
      { t: 'proyectos', g: 'app', go: 'proyectos' },
      { t: 'contacto', g: 'app', go: 'contacto' },
      ...p.cases.map(c => ({ t: c.name, g: c.meta, go: 'trabajo' })),
    ];
    const SEARCH = JSON.stringify(searchItems).replace(/</g, '\\u003c');

    return `<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
<style>
/* ── /versions/metro/ — Metro / Windows 8 (2012): interfaz del SO ──────────────
   Start screen con live tiles + charms + app bar + hot corners, como Windows 8.
   Apps Modern de scroll horizontal. Fondo oscuro, tipografía protagonista, tiles
   de color, minúsculas. Segoe UI si está; si no, Open Sans. GENERADA — no editar. */
:root{
  --magenta:#d80073; --teal:#00aba9; --lime:#a4c400; --orange:#f09609;
  --blue:#1ba1e2; --purple:#a200ff; --red:#e51400; --green:#60a917; --cobalt:#0050ef;
  --font:"Segoe UI","Segoe WP",-apple-system,"Open Sans","Helvetica Neue",Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#1d1d1d}
body{color:#fff;font-family:var(--font);font-weight:400;line-height:1.5;-webkit-font-smoothing:antialiased;overflow:hidden}
a{color:#fff}

.wp{position:fixed;inset:0;background:#1d1d1d;display:flex;flex-direction:column;overflow:hidden}

/* barra de estado */
.statusbar{flex:0 0 auto;height:26px;display:flex;align-items:center;justify-content:flex-end;gap:12px;
  padding:0 12px;font-size:12px;color:#fff;letter-spacing:.02em;background:#111}
.statusbar .sig{display:inline-flex;align-items:flex-end;gap:2px;height:11px}
.statusbar .sig i{width:3px;background:#fff;display:inline-block}
.statusbar .sig i:nth-child(1){height:4px}.statusbar .sig i:nth-child(2){height:6px}
.statusbar .sig i:nth-child(3){height:8px}.statusbar .sig i:nth-child(4){height:11px}
.statusbar .bat b{width:17px;height:9px;border:1px solid #fff;display:inline-block;position:relative}
.statusbar .bat b::before{content:"";position:absolute;left:1px;top:1px;bottom:1px;width:11px;background:#fff}
.statusbar .bat b::after{content:"";position:absolute;right:-3px;top:2px;height:5px;width:2px;background:#fff}
.statusbar .clock{font-variant-numeric:tabular-nums}

.view{position:absolute;inset:26px 0 0 0;overflow:hidden}
.view[aria-hidden="true"]{visibility:hidden;pointer-events:none}

/* ── Pantalla de Inicio (Windows 8) ── */
.start{overflow-y:auto;background:
  radial-gradient(120% 120% at 100% 0%,rgba(0,80,239,.18),transparent 55%),
  radial-gradient(90% 90% at 0% 100%,rgba(216,0,115,.14),transparent 55%),#1d1d1d}
.start-head{display:flex;align-items:center;justify-content:space-between;padding:22px 40px 6px;flex-wrap:wrap;gap:10px}
.start-head .grp{font-weight:300;font-size:clamp(1.5rem,3.4vw,2rem);line-height:1;color:#fff}
.start-head .user{display:flex;align-items:center;gap:10px}
.start-head .user .un{font-weight:400;font-size:15px}
.start-head .user .av{width:34px;height:34px;background:linear-gradient(#f3a847,#d47f1e);display:flex;align-items:center;justify-content:center;font-size:18px}
.tiles{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;padding:10px 40px 44px;max-width:1160px}
.tile{display:flex;flex-direction:column;justify-content:flex-end;padding:14px;text-decoration:none;color:#fff;position:relative;
  overflow:hidden;cursor:pointer;border:0;text-align:left;font-family:var(--font);min-height:150px;transition:transform .1s ease}
.tile:active{transform:scale(.97)}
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
.livetile{background:var(--green);perspective:700px;cursor:default}
.livetile:active{transform:none}
.livetile .faces{position:absolute;inset:0;transform-style:preserve-3d;animation:flip 7s infinite}
.livetile .face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;backface-visibility:hidden}
.livetile .back{transform:rotateX(180deg)}
.livetile .face .big{font-weight:300;font-size:46px;line-height:1}
.livetile .face span{font-size:12px;color:rgba(255,255,255,.85)}
@keyframes flip{0%,42%{transform:rotateX(0)}50%,92%{transform:rotateX(180deg)}100%{transform:rotateX(360deg)}}
.start-hint{padding:0 40px 30px;color:#6a6a6a;font-size:12px}

/* ── App Modern (scroll horizontal) ── */
.hub{background:#1d1d1d}
.hub-bg{position:absolute;inset:0;z-index:0;opacity:.55;will-change:transform;
  background:radial-gradient(120% 140% at 0% 0%,currentColor 0%,transparent 55%);color:#111}
.hub[data-accent="magenta"]{color:var(--magenta)}.hub[data-accent="teal"]{color:var(--teal)}
.hub[data-accent="orange"]{color:var(--orange)}.hub[data-accent="blue"]{color:var(--blue)}
.hub-scroll{position:absolute;inset:0;overflow-x:auto;overflow-y:hidden;z-index:1;
  scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}
.hub-scroll::-webkit-scrollbar{height:0}
.hub-title{position:absolute;top:10px;left:40px;z-index:2;color:#fff;font-weight:300;
  font-size:clamp(3rem,11vw,6.4rem);line-height:.9;white-space:nowrap;pointer-events:none;will-change:transform;opacity:.96}
.hub-track{display:flex;height:100%;padding:130px 0 20px}
.panel{flex:0 0 clamp(320px,84vw,520px);scroll-snap-align:start;height:100%;overflow-y:auto;
  padding:0 40px 20px;display:flex;flex-direction:column}
.panel::-webkit-scrollbar{width:6px}.panel::-webkit-scrollbar-thumb{background:#2a2a2a}
.pl{color:#8a8a8a;font-size:13px;letter-spacing:.06em;margin-bottom:14px;flex:0 0 auto}
.big-lead{color:#eaeaea;font-size:1.2rem;font-weight:300;margin-bottom:14px}
.hint{color:#6a6a6a;font-size:13px}
h3{font-weight:600;font-size:1.4rem;margin-bottom:2px}
.case{padding:0 0 18px;border-bottom:1px solid #2a2a2a;margin-bottom:18px}
.case:last-child{border-bottom:0}
.shotcell{margin-bottom:10px}
.shot{width:100%;max-width:280px;height:150px;object-fit:cover;object-position:top center;background:#111}
.phones{display:inline-flex;gap:4px}.shot.phone{width:52px;height:110px;max-width:none}
.meta{color:#8a8a8a;font-size:11px;text-transform:uppercase;letter-spacing:.1em;margin:2px 0 8px}
.panel p{color:#cfcfcf}
.tags{margin-top:8px}
.tag{display:inline-block;font-size:12px;color:#fff;background:#2a2a2a;padding:2px 10px;margin:2px 4px 2px 0}
.mlink{color:#4ac0ff;text-decoration:none;font-weight:600}.mlink:hover{text-decoration:underline}
.facts{display:flex;flex-direction:column;gap:12px}
.fact .k{color:#8a8a8a;font-size:11px;text-transform:uppercase;letter-spacing:.1em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.num b{display:block;font-weight:300;font-size:2.6rem;line-height:1;color:currentColor;filter:brightness(1.7)}
.num span{color:#9a9a9a;font-size:12px;display:block;margin-top:4px}
ul.list{list-style:none}ul.list li{padding:9px 0;border-top:1px solid #262626}ul.list li:first-child{border-top:0}
.job b,.list b{color:#fff;font-weight:600}.job .t,.list .t{color:#9a9a9a}.list .r{font-weight:600}
.gk{color:#8a8a8a;font-size:11px;text-transform:uppercase;letter-spacing:.1em;margin:10px 0 4px}
.hblock{padding:9px 0;border-top:1px solid #262626}.hblock:first-of-type{border-top:0}
.hk{font-weight:600}.hv{color:#9a9a9a;font-size:.95rem}
.plist{list-style:none}.plist li{padding:10px 0;border-top:1px solid #262626}.plist li:first-child{border-top:0}
.plist b{font-weight:600}.plist .t{color:#9a9a9a}
.mbtn{display:inline-block;text-decoration:none;color:#fff;font-weight:600;padding:12px 26px;margin:6px 10px 6px 0;background:var(--blue)}
.mbtn.g{background:var(--green)}
.mbtn:hover{outline:2px solid rgba(255,255,255,.6);outline-offset:-2px}
.cbtns{margin-top:10px}
.loc{color:#8a8a8a;margin-top:14px}

/* ── Barra de Charms (derecha) ── */
.charms{position:fixed;top:0;right:0;bottom:0;width:88px;z-index:60;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:30px;background:rgba(12,12,12,.92);
  transform:translateX(100%);transition:transform .18s ease;backdrop-filter:blur(2px)}
.charms.on{transform:translateX(0)}
.charm{background:none;border:0;cursor:pointer;color:#fff;font-family:var(--font);display:flex;flex-direction:column;align-items:center;gap:6px}
.charm .ci{width:42px;height:42px;display:flex;align-items:center;justify-content:center;border:2px solid #fff;font-size:20px;line-height:1}
.charm .cl{font-size:11px;color:#dcdcdc}
.charm:hover .ci{background:#fff;color:#111}
.charm:hover .ci .winlogo{color:#111}
.winlogo{color:#fff}
/* reloj grande al abrir charms (esquina inf-izq) */
.charmclock{position:fixed;left:40px;bottom:40px;z-index:59;color:#fff;opacity:0;pointer-events:none;transition:opacity .2s}
.charmclock.on{opacity:1}
.charmclock .ct{font-weight:200;font-size:5rem;line-height:.9;font-variant-numeric:tabular-nums}
.charmclock .cd{font-weight:300;font-size:1.4rem;color:#e6e6e6;margin-top:4px}
.charmclock .cmeta{display:flex;gap:10px;align-items:center;margin-top:14px;color:#cfcfcf;font-size:12px}
/* trigger de charms: franja a la derecha + botón */
.charms-trigger{position:fixed;top:0;right:0;bottom:0;width:6px;z-index:40}
.corner-btn{position:fixed;z-index:45;width:40px;height:40px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.25);
  color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;font-family:var(--font)}
.corner-btn:hover{background:#0050ef;border-color:#0050ef}
.cb-charms{right:14px;bottom:14px}
.cb-appbar{right:62px;bottom:14px}

/* ── App bar (clic derecho) ── */
.appbar{position:fixed;left:0;right:0;bottom:0;z-index:55;background:#1f1f1f;border-top:1px solid #000;
  display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 18px;transform:translateY(100%);transition:transform .16s ease}
.appbar.on{transform:translateY(0)}
.cmd{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;cursor:pointer;color:#fff;font-family:var(--font);min-width:66px}
.cmd .ci{width:40px;height:40px;border:2px solid #fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:17px;line-height:1}
.cmd .cl{font-size:11px;color:#dcdcdc}
.cmd:hover .ci{background:#fff;color:#1f1f1f}
.cmd.right{margin-left:auto}

/* ── Hot corner / miniatura de Inicio ── */
.hotcorner{position:fixed;left:0;bottom:0;width:70px;height:70px;z-index:44}
.startthumb{position:fixed;left:12px;bottom:12px;z-index:46;width:150px;height:92px;background:#111;border:1px solid #3a3a3a;
  display:none;cursor:pointer;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.6)}
.startthumb.on{display:block}
.startthumb .mini{position:absolute;inset:8px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:16px;gap:3px}
.startthumb .mini i{display:block}
.startthumb .mini .m1{background:var(--magenta);grid-column:span 2}.startthumb .mini .m2{background:var(--green)}
.startthumb .mini .m3{background:var(--teal)}.startthumb .mini .m4{background:var(--orange)}
.startthumb .mini .m5{background:var(--blue)}.startthumb .mini .m6{background:var(--purple)}
.startthumb .lbl{position:absolute;left:8px;bottom:6px;font-size:11px;color:#fff}

/* búsqueda (charm Buscar) */
.search{position:fixed;top:0;right:0;bottom:0;width:360px;max-width:88vw;z-index:58;background:#2a2a2a;
  transform:translateX(100%);transition:transform .18s ease;padding:22px 20px;display:flex;flex-direction:column;gap:12px}
.search.on{transform:translateX(0)}
.search h3{font-weight:300;font-size:1.6rem}
.search input{font:inherit;font-size:15px;color:#fff;background:#fff;color:#111;border:0;padding:11px 14px;outline:none}
.search .res{list-style:none;overflow-y:auto;margin-top:4px}
.search .res li{padding:10px 8px;border-bottom:1px solid #353535;cursor:pointer}
.search .res li:hover{background:#0050ef}
.search .res .rt{font-weight:600}.search .res .rg{font-size:11px;color:#aaa;text-transform:uppercase;letter-spacing:.08em}

/* configuración (charm Configuración) */
.settings{position:fixed;top:0;right:0;bottom:0;width:320px;max-width:88vw;z-index:58;background:#2a2a2a;
  transform:translateX(100%);transition:transform .18s ease;padding:22px 20px}
.settings.on{transform:translateX(0)}
.settings h3{font-weight:300;font-size:1.6rem;margin-bottom:12px}
.settings a{display:block;padding:10px 0;border-bottom:1px solid #353535;color:#4ac0ff;text-decoration:none}
.settings p{color:#bdbdbd;font-size:12px;margin-top:14px;line-height:1.6}

.scrim{position:fixed;inset:0;z-index:50;background:transparent;display:none}
.scrim.on{display:block}

.toast{position:fixed;bottom:84px;left:50%;transform:translateX(-50%) translateY(10px);z-index:70;background:rgba(0,0,0,.9);
  color:#fff;font-size:13px;padding:9px 16px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;border:1px solid #333}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

@media (prefers-reduced-motion:reduce){.livetile .faces{animation:none}.livetile .back{display:none}.tile{transition:none}}
@media (max-width:860px){.tiles{grid-template-columns:repeat(4,minmax(0,1fr))}.tile.wide{grid-column:span 4}.tile.sq{grid-column:span 2}}
@media (max-width:520px){.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.tile.wide{grid-column:span 2}.tile.sq{grid-column:span 1}
  .start-head,.tiles,.start-hint{padding-left:20px;padding-right:20px}.hub-title{left:20px}.panel{padding-left:20px;padding-right:20px}}
</style>

<div class="wp" id="wp">
  <div class="statusbar">
    <span class="sig" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    <span class="bat" aria-hidden="true"><b></b></span>
    <span class="clock" id="clock">12:00</span>
  </div>

  <!-- Pantalla de Inicio (Windows 8) -->
  <section class="view start" id="v-start">
    <div class="start-head">
      <span class="grp">portafolio</span>
      <span class="user"><span class="av">&#128100;</span><span class="un">${esc(p.profile.name)}</span></span>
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
    <p class="start-hint">Toca una tile para abrir la app &middot; clic derecho para la barra de comandos &middot; esquina inferior derecha para los charms</p>
  </section>

${hub('trabajo', 'trabajo', 'magenta', trabajo)}
${hub('sobre', 'sobre mí', 'teal', sobre)}
${hub('proyectos', 'proyectos', 'orange', proyectos)}
${hub('contacto', 'contacto', 'blue', contacto)}

  <!-- Hot corner inferior-izquierdo: miniatura de Inicio -->
  <div class="hotcorner" id="hotcorner" aria-hidden="true"></div>
  <button class="startthumb" id="startthumb" title="Ir a Inicio">
    <span class="mini"><i class="m1"></i><i class="m2"></i><i class="m3"></i><i class="m4"></i><i class="m5"></i><i class="m6"></i></span>
    <span class="lbl">Inicio</span>
  </button>

  <!-- App bar (clic derecho) -->
  <div class="appbar" id="appbar" aria-hidden="true">
    <button class="cmd" data-cmd="start"><span class="ci">${WINLOGO}</span><span class="cl">Inicio</span></button>
    <button class="cmd" data-open="trabajo"><span class="ci">&#128188;</span><span class="cl">trabajo</span></button>
    <button class="cmd" data-open="sobre"><span class="ci">&#128100;</span><span class="cl">sobre m&iacute;</span></button>
    <button class="cmd" data-open="proyectos"><span class="ci">&#129520;</span><span class="cl">proyectos</span></button>
    <button class="cmd" data-open="contacto"><span class="ci">&#9993;</span><span class="cl">contacto</span></button>
    <a class="cmd right" href="/versions/"><span class="ci">&#127760;</span><span class="cl">versions</span></a>
    <a class="cmd" href="/"><span class="ci">&#127968;</span><span class="cl">sitio</span></a>
  </div>

  <!-- Barra de Charms -->
  <div class="charms-trigger" id="charmstrigger" aria-hidden="true"></div>
  <div class="charms" id="charms" aria-hidden="true">
    <button class="charm" data-charm="search"><span class="ci">&#128269;</span><span class="cl">Buscar</span></button>
    <button class="charm" data-charm="share"><span class="ci">&#10150;</span><span class="cl">Compartir</span></button>
    <button class="charm" data-charm="start"><span class="ci">${WINLOGO}</span><span class="cl">Inicio</span></button>
    <button class="charm" data-charm="devices"><span class="ci">&#9707;</span><span class="cl">Dispositivos</span></button>
    <button class="charm" data-charm="settings"><span class="ci">&#9881;</span><span class="cl">Config.</span></button>
  </div>
  <div class="charmclock" id="charmclock">
    <div class="ct" id="cc-time">12:00</div>
    <div class="cd" id="cc-date">&nbsp;</div>
    <div class="cmeta"><span class="sig" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="bat" aria-hidden="true"><b></b></span></div>
  </div>

  <!-- Panel Buscar -->
  <aside class="search" id="search" aria-hidden="true">
    <h3>Buscar</h3>
    <input id="searchinput" type="text" placeholder="Buscar en el portafolio…" autocomplete="off" aria-label="Buscar">
    <ul class="res" id="searchres"></ul>
  </aside>

  <!-- Panel Configuración -->
  <aside class="settings" id="settings" aria-hidden="true">
    <h3>Configuración</h3>
    <a href="/versions/">Todas las versiones</a>
    <a href="/">Sitio actual (ivansantander.com)</a>
    <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
    <p><b>Versión «Metro» — Windows 8 (2012).</b> La interfaz de Microsoft llevada al escritorio: Start de mosaicos (live tiles), charms, app bars y hot corners, tema oscuro y tipografía protagonista. Metro nació con Windows Phone 7 (2010).</p>
  </aside>

  <!-- Botones de descubrimiento (equivalen a las esquinas de Windows 8) -->
  <button class="corner-btn cb-appbar" id="btn-appbar" title="Barra de comandos (clic derecho)">&#8943;</button>
  <button class="corner-btn cb-charms" id="btn-charms" title="Charms">&#10040;</button>

  <div class="scrim" id="scrim"></div>
  <div class="toast" id="toast" aria-live="polite"></div>
</div>

<script>
(function(){
  var SEARCH=${SEARCH};
  function two(n){return(n<10?'0':'')+n;}
  function fmtTime(d){var h=d.getHours();return ((h+11)%12+1)+':'+two(d.getMinutes());}
  var days=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  var months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function tick(){
    var d=new Date();
    var c=document.getElementById('clock'); if(c) c.textContent=fmtTime(d);
    var ct=document.getElementById('cc-time'); if(ct) ct.textContent=fmtTime(d);
    var cd=document.getElementById('cc-date'); if(cd) cd.textContent=days[d.getDay()]+', '+d.getDate()+' de '+months[d.getMonth()];
  }
  tick(); setInterval(tick,15000);

  var views={};
  [].slice.call(document.querySelectorAll('.view')).forEach(function(v){ views[v.id.replace('v-','')]=v; });
  var cur='start';
  function show(id){
    if(!views[id]) return;
    cur=id;
    Object.keys(views).forEach(function(k){ views[k].setAttribute('aria-hidden', k===id?'false':'true'); });
    var v=views[id]; var sc=v.querySelector('.hub-scroll'); if(sc){ sc.scrollLeft=0; parallax(v); }
    try{ history.replaceState(null,'', id==='start' ? '#' : '#'+id); }catch(e){}
    closeAll();
  }
  function open(id){ show(id); }

  // Overlays (charms, app bar, search, settings, start thumb).
  var charms=document.getElementById('charms'), appbar=document.getElementById('appbar'),
      search=document.getElementById('search'), settings=document.getElementById('settings'),
      charmclock=document.getElementById('charmclock'), scrim=document.getElementById('scrim'),
      startthumb=document.getElementById('startthumb');
  function closeAll(){
    [charms,appbar,search,settings,charmclock].forEach(function(e){ if(e) e.classList.remove('on'); });
    if(scrim) scrim.classList.remove('on');
    if(startthumb) startthumb.classList.remove('on');
  }
  function openCharms(){ closeAll(); charms.classList.add('on'); charmclock.classList.add('on'); scrim.classList.add('on'); tick(); }
  function openAppbar(){ var was=appbar.classList.contains('on'); closeAll(); if(!was){ appbar.classList.add('on'); scrim.classList.add('on'); } }
  function openSearch(){ closeAll(); search.classList.add('on'); scrim.classList.add('on'); renderRes(''); var i=document.getElementById('searchinput'); if(i){ i.value=''; setTimeout(function(){ i.focus(); },50); } }
  function openSettings(){ closeAll(); settings.classList.add('on'); scrim.classList.add('on'); }

  function toast(m){ var t=document.getElementById('toast'); if(!t) return; t.textContent=m; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('on'); },1700); }

  // Tiles / data-open.
  [].slice.call(document.querySelectorAll('[data-open]')).forEach(function(el){
    el.addEventListener('click', function(e){ e.preventDefault(); open(el.getAttribute('data-open')); });
  });
  // Comandos de la app bar y charms.
  function runCharm(a){
    if(a==='start'){ show('start'); }
    else if(a==='search'){ openSearch(); }
    else if(a==='settings'){ openSettings(); }
    else if(a==='share'){ var link=location.href;
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('Enlace copiado'); },function(){ toast(link); }); } else toast(link); closeAll(); }
    else if(a==='devices'){ toast('No hay dispositivos conectados'); closeAll(); }
  }
  [].slice.call(document.querySelectorAll('.charm')).forEach(function(b){ b.addEventListener('click', function(e){ e.stopPropagation(); runCharm(b.getAttribute('data-charm')); }); });
  [].slice.call(document.querySelectorAll('.cmd[data-cmd]')).forEach(function(b){ b.addEventListener('click', function(){ if(b.getAttribute('data-cmd')==='start') show('start'); }); });

  // Clic derecho → app bar (como Windows 8).
  document.addEventListener('contextmenu', function(e){ e.preventDefault(); openAppbar(); });
  document.getElementById('btn-appbar').addEventListener('click', function(e){ e.stopPropagation(); openAppbar(); });
  document.getElementById('btn-charms').addEventListener('click', function(e){ e.stopPropagation(); openCharms(); });

  // Franja derecha → charms (hot edge).
  var ct=document.getElementById('charmstrigger'); if(ct) ct.addEventListener('mouseenter', openCharms);

  // Hot corner inferior-izquierdo → miniatura de Inicio.
  var hc=document.getElementById('hotcorner');
  if(hc) hc.addEventListener('mouseenter', function(){ if(cur!=='start') startthumb.classList.add('on'); });
  startthumb.addEventListener('click', function(){ show('start'); });
  startthumb.addEventListener('mouseleave', function(){ startthumb.classList.remove('on'); });

  // Cerrar overlays.
  scrim.addEventListener('click', closeAll);
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape'){ if(charms.classList.contains('on')||appbar.classList.contains('on')||search.classList.contains('on')||settings.classList.contains('on')) closeAll(); else show('start'); }
  });

  // Búsqueda.
  function renderRes(q){
    q=q.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
    var ul=document.getElementById('searchres'); if(!ul) return; ul.innerHTML='';
    SEARCH.filter(function(it){ return !q || (it.t+' '+it.g).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').indexOf(q)>=0; })
      .forEach(function(it){ var li=document.createElement('li');
        li.innerHTML='<div class="rt">'+it.t.replace(/</g,'&lt;')+'</div><div class="rg">'+it.g.replace(/</g,'&lt;')+'</div>';
        li.addEventListener('click', function(){ show(it.go); }); ul.appendChild(li); });
  }
  var si=document.getElementById('searchinput'); if(si) si.addEventListener('input', function(){ renderRes(si.value); });

  // Parallax de la app Modern.
  function parallax(v){
    var sc=v.querySelector('.hub-scroll'); if(!sc) return;
    var title=v.querySelector('.hub-title'), bg=v.querySelector('.hub-bg');
    var x=sc.scrollLeft, max=Math.max(1, sc.scrollWidth-sc.clientWidth), ratio=x/max;
    if(title) title.style.transform='translateX('+(-x*0.32)+'px)';
    if(bg) bg.style.transform='translateX('+(-ratio*60)+'px)';
  }
  [].slice.call(document.querySelectorAll('.hub')).forEach(function(v){
    var sc=v.querySelector('.hub-scroll'); if(sc) sc.addEventListener('scroll', function(){ parallax(v); }, {passive:true});
  });

  var startId=(location.hash||'').replace('#','');
  if(startId && views[startId] && startId!=='start') show(startId); else show('start');
})();
</script>`;
  },
};
