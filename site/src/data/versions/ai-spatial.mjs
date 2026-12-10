// @ts-check
/** «visionOS» (2023) — página única. NO es un sitio con estética spatial: es una
 * recreación de la interfaz de visionOS (Apple Vision Pro, 2023), al nivel al que la
 * versión Windows XP recrea su escritorio. Piezas nativas del SO:
 *   1. Home View: fondo espacial oscuro con iconos de app circulares de vidrio
 *      flotando, reloj y fecha. Al pasar el cursor (equivalente a «mirar»), el icono
 *      se resalta y escala; al tocar (pinza) se abre la app.
 *   2. Ventanas de vidrio flotantes: material glass translúcido con profundidad,
 *      esquinas muy redondeadas y sombra; debajo, el tirador (grabber) para moverla y
 *      el botón de cerrar que se resalta al mirar. Arrastrables.
 *   3. Ornament: barra de pestañas de vidrio adosada al borde de la ventana (en
 *      «sobre mí»), como las tab bars flotantes de visionOS.
 *   4. Parallax espacial: ventanas y fondo a distinta profundidad siguen el cursor.
 * El «asistente» (la parte IA) es otra app más. Todo FUNCIONAL por JS.
 * GENERADA desde src/data/portfolio.mjs. Slug 'ai-spatial' (URL estable); se muestra
 * como «visionOS».
 *
 * Fuentes: «visionOS», «Apple Vision Pro» (Wikipedia). Presentado en la WWDC de junio
 * de 2023; interfaz de ventanas de vidrio en un entorno 3D, control por mirada y pinza,
 * «ornaments» para barras de herramientas, tipografía San Francisco. */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shots(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">${m.images.slice(0, 2).map(im => `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`).join('')}</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'ai-spatial',
  title: 'visionOS (2023) — Iván Santander',
  render(p) {
    const cases = p.cases.map(c => `        <article class="case">
          <div class="shotcell">${shots(c.media)}</div>
          <h3>${esc(c.name)}</h3>
          <p class="meta">${esc(c.meta)}</p>
          <p>${esc(c.description)}</p>
          <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</p>${c.link ? `
          <p><a class="vlink gaze" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &rsaquo;</a></p>` : ''}
        </article>`).join('\n');

    // Secciones de «sobre mí» (conmutadas por el ornament de pestañas).
    const sobreTabs = [
      { id: 'perfil', ic: '&#128100;', label: 'Perfil', body: `<p class="big-lead">${esc(p.copy.aboutLead)}</p>
          <div class="facts">${p.facts.map(f => `<div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('')}</div>` },
      { id: 'numeros', ic: '&#128202;', label: 'Números', body: `<div class="nums">${p.numbers.map(n => `<div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('')}</div>` },
      { id: 'tray', ic: '&#128188;', label: 'Trayectoria', body: `<ul class="list">${p.experience.map(j => `<li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` + j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('')}</ul>` },
      { id: 'formas', ic: '&#9881;', label: 'Cómo trabajo', body: `<h4>${esc(p.copy.waysTitle)}</h4><ul class="list">${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
          <h4 style="margin-top:14px">${esc(p.copy.leadershipTitle)}</h4><ul class="list">${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>` },
      { id: 'stack', ic: '&#129520;', label: 'Stack', body: p.stackGroups.map(g => `<p class="gk">${esc(g.label)}</p><p class="tags">${g.items.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</p>`).join('') },
      { id: 'hobbies', ic: '&#127912;', label: 'Aficiones', body: p.hobbies.map(h => `<div class="hblock"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('') },
    ];
    const sobreOrn = sobreTabs.map((t, i) => `<button class="orn gaze${i === 0 ? ' on' : ''}" data-tab="${t.id}" title="${t.label}"><span class="orn-ic">${t.ic}</span></button>`).join('');
    const sobrePanels = sobreTabs.map((t, i) => `<div class="tabpane${i === 0 ? ' on' : ''}" data-pane="${t.id}"><p class="pl">${t.label}</p>${t.body}</div>`).join('\n');

    const kb = {
      name: p.profile.name, role: p.profile.roleShort, lead: p.profile.lead, location: p.profile.location,
      now: `${p.experience[0].org} · ${p.experience[0].roles[0].title} (${p.experience[0].period})`,
      stack: p.stackGroups.flatMap(g => g.items),
      experience: p.experience.map(j => `${j.org} — ${j.period} · ${j.roles[0].title}`),
      projects: p.projects.map(pr => `${pr.title} — ${pr.note}`),
      cases: p.cases.map(c => `${c.name} (${c.meta})`),
      linkedin: p.links.linkedin, github: p.links.github,
    };
    const KB = JSON.stringify(kb).replace(/</g, '\\u003c');

    return `<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
/* ── /versions/ai-spatial/ — visionOS (2023): interfaz del SO ──────────────────
   Home espacial con iconos de vidrio + ventanas flotantes de glass con profundidad,
   tirador y cerrar, ornaments y parallax. Resaltado al «mirar» (hover). SF Pro si
   está; si no, Figtree. GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{--font:-apple-system,"SF Pro Text","SF Pro Display","Figtree","Helvetica Neue",Arial,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#05060a}
body{color:#f3f5fb;font-family:var(--font);line-height:1.55;font-weight:400;overflow:hidden;-webkit-font-smoothing:antialiased}

.vos{position:fixed;inset:0;overflow:hidden;
  background:
    radial-gradient(1200px 800px at 50% -10%,#1a2440 0%,#0a0e1a 48%,#05060a 100%),
    radial-gradient(700px 500px at 12% 20%,rgba(120,90,255,.20),transparent 60%),
    radial-gradient(760px 540px at 88% 30%,rgba(0,200,255,.14),transparent 60%),
    radial-gradient(600px 500px at 70% 95%,rgba(255,110,199,.12),transparent 60%)}
.vos::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;
  background:radial-gradient(2px 2px at 20% 30%,#fff,transparent),radial-gradient(2px 2px at 70% 22%,#cde,transparent),
  radial-gradient(1.5px 1.5px at 40% 72%,#fff,transparent),radial-gradient(2px 2px at 85% 60%,#dde,transparent),
  radial-gradient(1.5px 1.5px at 55% 45%,#fff,transparent),radial-gradient(1.5px 1.5px at 12% 82%,#fff,transparent)}

/* ── Home View ── */
.home{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;
  z-index:1;transition:opacity .4s ease,filter .4s ease,transform .4s ease;will-change:transform}
.vos.appopen .home{opacity:.35;filter:blur(8px);transform:scale(.96)}
.vclock{text-align:center}
.vclock .ct{font-weight:200;font-size:4.2rem;line-height:.9;font-variant-numeric:tabular-nums}
.vclock .cd{font-weight:300;font-size:1.1rem;color:#c7d0e4;margin-top:6px}
.apps{display:grid;grid-template-columns:repeat(4,1fr);gap:40px 54px;max-width:640px}
.appicon{display:flex;flex-direction:column;align-items:center;gap:12px;background:none;border:0;cursor:pointer;
  color:#f3f5fb;font-family:var(--font);text-decoration:none}
.appicon .disc{width:104px;height:104px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:44px;
  background:linear-gradient(160deg,rgba(255,255,255,.26),rgba(255,255,255,.07));border:1px solid rgba(255,255,255,.28);
  box-shadow:0 20px 50px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.5);backdrop-filter:blur(26px) saturate(1.5);-webkit-backdrop-filter:blur(26px) saturate(1.5);
  transition:transform .22s cubic-bezier(.2,.8,.2,1),box-shadow .22s}
.appicon .al{font-size:14px;color:#dfe5f2}
.appicon:hover .disc,.appicon:focus-visible .disc{transform:scale(1.1);
  box-shadow:0 0 0 4px rgba(255,255,255,.3),0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.6)}

/* resaltado «al mirar» (gaze) para cualquier control */
.gaze{transition:transform .18s cubic-bezier(.2,.8,.2,1),box-shadow .18s,background .18s}
.gaze:hover,.gaze:focus-visible{transform:translateY(-1px) scale(1.03)}

/* ── Ventana de vidrio ── */
.winlayer{position:absolute;inset:0;z-index:5;pointer-events:none}
.window{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(760px,92vw);max-height:80vh;
  display:none;flex-direction:column;align-items:center;pointer-events:auto;will-change:transform}
.window.on{display:flex;animation:winin .32s cubic-bezier(.2,.9,.3,1)}
@keyframes winin{from{opacity:0;transform:translate(-50%,-46%) scale(.94)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
.win-glass{position:relative;width:100%;max-height:72vh;overflow:hidden;border-radius:40px;
  background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.055));
  border:1px solid rgba(255,255,255,.28);box-shadow:0 40px 120px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.45);
  backdrop-filter:blur(40px) saturate(1.7);-webkit-backdrop-filter:blur(40px) saturate(1.7);display:flex}
.win-content{flex:1;overflow-y:auto;padding:34px 38px 36px;min-width:0}
.win-content::-webkit-scrollbar{width:8px}.win-content::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2);border-radius:8px}
.win-title{font-weight:600;font-size:1.9rem;margin-bottom:4px}
.big-lead{color:#e6ebf7;font-weight:300;font-size:1.12rem;margin-bottom:16px}
.pl{color:#aab6d0;font-size:12px;text-transform:uppercase;letter-spacing:.09em;margin-bottom:12px}

/* ornament (tab bar flotante adosada a la izquierda) */
.ornament{flex:0 0 auto;align-self:center;display:flex;flex-direction:column;gap:12px;margin:0 -16px 0 18px;padding:12px 10px;
  border-radius:30px;background:linear-gradient(160deg,rgba(255,255,255,.18),rgba(255,255,255,.06));
  border:1px solid rgba(255,255,255,.28);box-shadow:0 20px 50px rgba(0,0,0,.5);
  backdrop-filter:blur(30px) saturate(1.6);-webkit-backdrop-filter:blur(30px) saturate(1.6);order:-1;position:relative;z-index:2}
.orn{width:50px;height:50px;border-radius:50%;border:0;cursor:pointer;background:rgba(255,255,255,.08);color:#fff;font-size:20px;
  display:flex;align-items:center;justify-content:center}
.orn.on{background:rgba(255,255,255,.9);color:#10131c}
.orn:hover{background:rgba(255,255,255,.3)}
.orn.on:hover{background:#fff}
.tabpane{display:none}.tabpane.on{display:block}

/* barra inferior: tirador + cerrar */
.win-bar{display:flex;align-items:center;gap:16px;margin-top:16px}
.win-close{width:38px;height:38px;border-radius:50%;border:0;cursor:pointer;font-size:18px;color:#fff;
  background:rgba(40,44,60,.7);border:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
.win-close:hover{background:rgba(255,255,255,.9);color:#10131c;transform:scale(1.08)}
.grabber{width:140px;height:7px;border-radius:7px;background:rgba(255,255,255,.4);cursor:grab;
  box-shadow:0 2px 8px rgba(0,0,0,.4)}
.grabber:active{cursor:grabbing;background:rgba(255,255,255,.7)}

/* contenido */
h3{font-weight:600;font-size:1.3rem;margin-bottom:2px}
h4{font-weight:600;color:#bcd0f4;font-size:1rem}
.case{padding:0 0 18px;border-bottom:1px solid rgba(255,255,255,.1);margin-bottom:18px}
.case:last-child{border-bottom:0}
.shotcell{margin-bottom:10px}
.shot{width:100%;max-width:300px;height:160px;object-fit:cover;object-position:top center;border-radius:16px;border:1px solid rgba(255,255,255,.18)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:54px;height:112px;max-width:none}
.meta{color:#9fb0cc;font-size:11px;text-transform:uppercase;letter-spacing:.08em;margin:2px 0 8px}
.win-content p{color:#d2d9ea}
.tags{margin-top:8px}
.tag{display:inline-block;font-size:12px;padding:4px 13px;margin:3px 4px 3px 0;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#e6ebf7}
.vlink{color:#aaccff;text-decoration:none;font-weight:600;display:inline-block;margin-top:8px}
.facts{display:flex;flex-direction:column;gap:12px}
.fact .k{color:#9fb0cc;font-size:11px;text-transform:uppercase;letter-spacing:.08em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.num b{display:block;font-weight:300;font-size:2.6rem;line-height:1;color:#fff}
.num span{color:#9fb0cc;font-size:12px;display:block;margin-top:4px}
ul.list{list-style:none}ul.list li{padding:8px 0;border-top:1px solid rgba(255,255,255,.09)}ul.list li:first-child{border-top:0}
.list b{color:#fff;font-weight:600}.list .t,.list .r{color:#aeb8ca}.list .r{font-weight:600;color:#fff}
.gk{color:#9fb0cc;font-size:11px;text-transform:uppercase;letter-spacing:.08em;margin:10px 0 4px}
.hblock{padding:9px 0;border-top:1px solid rgba(255,255,255,.09)}.hblock:first-child{border-top:0}
.hk{font-weight:600}.hv{color:#9fb0cc;font-size:.95rem}
.plist{list-style:none}.plist li{padding:10px 0;border-top:1px solid rgba(255,255,255,.09)}.plist li:first-child{border-top:0}
.plist b{font-weight:600}.plist .t{color:#9fb0cc}
.mbtn{display:inline-block;text-decoration:none;color:#10131c;font-weight:600;padding:12px 26px;margin:6px 10px 6px 0;border-radius:999px;background:#fff}
.mbtn.alt{color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.26)}
.loc{color:#9fb0cc;margin-top:14px}

/* asistente */
.ai-head{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.ai-orb{width:40px;height:40px;border-radius:50%;flex:none;background:conic-gradient(from 0deg,#7aa0ff,#b98cff,#7ad6ff,#9affd4,#7aa0ff);box-shadow:0 0 22px rgba(130,160,255,.6);animation:spin 7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.ai-log{display:flex;flex-direction:column;gap:10px;max-height:300px;overflow:auto;padding:4px 2px 10px}
.msg{max-width:84%;padding:11px 15px;border-radius:18px;font-size:.95rem;line-height:1.5;white-space:pre-line}
.msg.bot{align-self:flex-start;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);border-bottom-left-radius:6px}
.msg.me{align-self:flex-end;background:linear-gradient(180deg,#5b7cff,#6a62e6);color:#fff;border-bottom-right-radius:6px}
.msg a{color:#cfe0ff}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 10px}
.chip{cursor:pointer;font:inherit;font-size:.82rem;color:#e6ebf7;padding:7px 14px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)}
.chip:hover{background:rgba(255,255,255,.18)}
.ai-form{display:flex;gap:10px;margin-top:4px}
.ai-form input{flex:1;font:inherit;font-size:.95rem;color:#f3f5fb;padding:12px 16px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);outline:none}
.ai-form input::placeholder{color:#9fb0cc}
.ai-send{cursor:pointer;font:inherit;font-weight:600;color:#10131c;padding:12px 22px;border:0;border-radius:999px;background:#fff}

.vhint{position:absolute;left:0;right:0;bottom:22px;text-align:center;color:#8a97b4;font-size:12px;z-index:2}

@media (prefers-reduced-motion:reduce){.ai-orb{animation:none}.home,.window.on{transition:none;animation:none}}
@media (max-width:620px){.apps{grid-template-columns:repeat(3,1fr);gap:28px}.appicon .disc{width:84px;height:84px;font-size:34px}
  .win-content{padding:24px}.ornament{margin-left:8px}.nums{grid-template-columns:1fr}}
</style>

<div class="vos" id="vos">
  <!-- Home View -->
  <div class="home" id="home">
    <div class="vclock"><div class="ct" id="cc-time">12:00</div><div class="cd" id="cc-date">&nbsp;</div></div>
    <div class="apps">
      <button class="appicon" data-app="trabajo"><span class="disc">&#128188;</span><span class="al">Trabajo</span></button>
      <button class="appicon" data-app="sobre"><span class="disc">&#128100;</span><span class="al">Sobre mí</span></button>
      <button class="appicon" data-app="proyectos"><span class="disc">&#129520;</span><span class="al">Proyectos</span></button>
      <button class="appicon" data-app="asistente"><span class="disc">&#10024;</span><span class="al">Asistente</span></button>
      <button class="appicon" data-app="contacto"><span class="disc">&#9993;</span><span class="al">Contacto</span></button>
      <a class="appicon" href="/versions/"><span class="disc">&#127760;</span><span class="al">Versions</span></a>
      <a class="appicon" href="/"><span class="disc">&#127968;</span><span class="al">Sitio</span></a>
    </div>
  </div>

  <!-- Ventanas -->
  <div class="winlayer" id="winlayer">

    <div class="window" id="w-trabajo" data-depth="1.2">
      <div class="win-glass"><div class="win-content">
        <h2 class="win-title">Trabajo en empresa</h2>
        <p class="big-lead">${esc(p.copy.casesIntro)}</p>
${cases}
      </div></div>
      <div class="win-bar"><button class="win-close gaze" title="Cerrar">&#10005;</button><div class="grabber"></div></div>
    </div>

    <div class="window" id="w-sobre" data-depth="1.2">
      <div class="win-glass">
        <div class="ornament">${sobreOrn}</div>
        <div class="win-content">
          <h2 class="win-title">Sobre mí</h2>
${sobrePanels}
        </div>
      </div>
      <div class="win-bar"><button class="win-close gaze" title="Cerrar">&#10005;</button><div class="grabber"></div></div>
    </div>

    <div class="window" id="w-proyectos" data-depth="1.2">
      <div class="win-glass"><div class="win-content">
        <h2 class="win-title">Proyectos propios</h2>
        <p class="big-lead">${esc(p.copy.projectsIntro)}</p>
        <ul class="plist">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('')}</ul>
      </div></div>
      <div class="win-bar"><button class="win-close gaze" title="Cerrar">&#10005;</button><div class="grabber"></div></div>
    </div>

    <div class="window" id="w-contacto" data-depth="1.2">
      <div class="win-glass"><div class="win-content">
        <h2 class="win-title">${esc(p.copy.contactHeading)}</h2>
        <p class="big-lead">${esc(p.copy.contactBody)}</p>
        <p><a class="mbtn gaze" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a class="mbtn alt gaze" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
        <p class="loc">${esc(p.profile.location)}</p>
      </div></div>
      <div class="win-bar"><button class="win-close gaze" title="Cerrar">&#10005;</button><div class="grabber"></div></div>
    </div>

    <div class="window" id="w-asistente" data-depth="1.2">
      <div class="win-glass"><div class="win-content">
        <div class="ai-head"><div class="ai-orb" aria-hidden="true"></div><div><h2 class="win-title" style="font-size:1.4rem">Asistente</h2><p class="pl" style="margin:0">Respuestas con mis datos reales</p></div></div>
        <div class="ai-log" id="aiLog"><div class="msg bot">¡Hola! Soy el asistente de ${esc(p.profile.name)}. ¿Qué quieres saber?</div></div>
        <div class="chips">
          <button class="chip" data-q="¿Qué hace?">¿Qué hace?</button>
          <button class="chip" data-q="¿Dónde trabaja?">¿Dónde trabaja?</button>
          <button class="chip" data-q="Stack">Stack</button>
          <button class="chip" data-q="Trayectoria">Trayectoria</button>
          <button class="chip" data-q="Proyectos">Proyectos</button>
          <button class="chip" data-q="Contacto">Contacto</button>
        </div>
        <form class="ai-form" id="aiForm"><input id="aiInput" type="text" placeholder="Escribe tu pregunta…" autocomplete="off" aria-label="Tu pregunta"><button class="ai-send gaze" type="submit">Enviar</button></form>
      </div></div>
      <div class="win-bar"><button class="win-close gaze" title="Cerrar">&#10005;</button><div class="grabber"></div></div>
    </div>

  </div>

  <p class="vhint" id="vhint">Mira un icono y tócalo para abrir la app &middot; arrastra la ventana por el tirador &middot; versión «visionOS» (2023)</p>
</div>

<script>
(function(){
  var KB=${KB};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function two(n){return(n<10?'0':'')+n;}
  var days=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  var months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function tick(){var d=new Date();var t=document.getElementById('cc-time');if(t)t.textContent=(((d.getHours()+11)%12)+1)+':'+two(d.getMinutes());
    var c=document.getElementById('cc-date');if(c)c.textContent=days[d.getDay()]+', '+d.getDate()+' de '+months[d.getMonth()];}
  tick();setInterval(tick,15000);

  var vos=document.getElementById('vos');
  var wins={};[].slice.call(document.querySelectorAll('.window')).forEach(function(w){wins[w.id.replace('w-','')]=w;});
  var activeWin=null;
  function openApp(id){
    var w=wins[id]; if(!w) return;
    if(activeWin&&activeWin!==w){ activeWin.classList.remove('on'); }
    // reset posición (centrada)
    w.style.left='50%';w.style.top='50%';w.dataset.dx='0';w.dataset.dy='0';
    w.classList.add('on'); activeWin=w; vos.classList.add('appopen');
    try{history.replaceState(null,'','#'+id);}catch(e){}
  }
  function closeApp(){ if(activeWin){ activeWin.classList.remove('on'); activeWin=null; } vos.classList.remove('appopen'); try{history.replaceState(null,'','#');}catch(e){} }

  [].slice.call(document.querySelectorAll('[data-app]')).forEach(function(b){ b.addEventListener('click', function(){ openApp(b.getAttribute('data-app')); }); });
  [].slice.call(document.querySelectorAll('.win-close')).forEach(function(b){ b.addEventListener('click', closeApp); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeApp(); });

  // Ornament de «sobre mí»: conmuta pestañas.
  var sobre=wins['sobre'];
  if(sobre){
    var orns=[].slice.call(sobre.querySelectorAll('.orn')), panes=[].slice.call(sobre.querySelectorAll('.tabpane'));
    orns.forEach(function(o){ o.addEventListener('click', function(){
      var id=o.getAttribute('data-tab');
      orns.forEach(function(x){x.classList.toggle('on',x===o);});
      panes.forEach(function(pp){pp.classList.toggle('on',pp.getAttribute('data-pane')===id);});
      var sc=sobre.querySelector('.win-content'); if(sc) sc.scrollTop=0;
    }); });
  }

  // Arrastrar la ventana por el tirador (como visionOS).
  [].slice.call(document.querySelectorAll('.window')).forEach(function(w){
    var g=w.querySelector('.grabber'); if(!g) return;
    var sx,sy,ox,oy,drag=false;
    g.addEventListener('pointerdown', function(e){ drag=true; sx=e.clientX; sy=e.clientY;
      ox=parseFloat(w.dataset.dx||'0'); oy=parseFloat(w.dataset.dy||'0'); g.setPointerCapture(e.pointerId); e.preventDefault(); });
    g.addEventListener('pointermove', function(e){ if(!drag) return;
      var dx=ox+(e.clientX-sx), dy=oy+(e.clientY-sy); w.dataset.dx=dx; w.dataset.dy=dy;
      w.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))'; });
    g.addEventListener('pointerup', function(){ drag=false; });
  });

  // Parallax espacial: home y ventana activa siguen el cursor (profundidad).
  if(!reduce){
    var home=document.getElementById('home'), tx=0,ty=0,cx=0,cy=0,raf=0;
    function loop(){ cx+=(tx-cx)*.08; cy+=(ty-cy)*.08;
      if(home) home.style.transform='translate3d('+(cx*0.5)+'px,'+(cy*0.5)+'px,0)'+(vos.classList.contains('appopen')?' scale(.96)':'');
      if(Math.abs(tx-cx)>.1||Math.abs(ty-cy)>.1) raf=requestAnimationFrame(loop); else raf=0; }
    window.addEventListener('pointermove', function(e){ tx=(e.clientX/window.innerWidth-.5)*22; ty=(e.clientY/window.innerHeight-.5)*16; if(!raf)raf=requestAnimationFrame(loop); }, {passive:true});
  }

  // Asistente (motor determinista con datos reales).
  var log=document.getElementById('aiLog');
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function add(cls,html){var d=document.createElement('div');d.className='msg '+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;}
  function list(a){return a.map(function(x){return '• '+esc(x);}).join('\\n');}
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');}
  function answer(q){var t=norm(q);function has(){for(var i=0;i<arguments.length;i++){if(t.indexOf(arguments[i])>=0)return true;}return false;}
    if(has('hola','buenas','hey'))return '¡Hola! Pregúntame qué hace, dónde ha trabajado, con qué stack o cómo contactarlo.';
    if(has('stack','tecnolog','herramient','lenguaje','framework'))return 'Trabaja sobre todo con:\\n'+list(KB.stack);
    if(has('donde','ubica','vive','remoto','ciudad','pais'))return esc(KB.location)+'.\\nAhora: '+esc(KB.now)+'.';
    if(has('experiencia','trabajad','trayectoria','empresa','carrera','cv'))return 'Trayectoria:\\n'+list(KB.experience);
    if(has('proyecto','side','propio','construye'))return 'Proyectos propios:\\n'+list(KB.projects);
    if(has('caso','cliente','producto','portfolio','portafolio'))return 'Casos en empresa:\\n'+list(KB.cases);
    if(has('contact','contrat','escrib','hablar','correo','email','linkedin','github'))return 'Hablemos:\\n• LinkedIn: \\u003ca href="'+esc(KB.linkedin)+'" target="_blank" rel="noopener noreferrer">perfil\\u003c/a>\\n• GitHub: \\u003ca href="'+esc(KB.github)+'" target="_blank" rel="noopener noreferrer">repos\\u003c/a>';
    if(has('quien','que hace','sobre','rol','eres','sos'))return esc(KB.role)+'. '+esc(KB.lead);
    return 'Puedo contarte sobre lo que hace, su stack, su trayectoria, sus proyectos o cómo contactarlo.';}
  function ask(q){q=q.trim();if(!q)return;add('me',esc(q));var th=add('bot','<i style="opacity:.6">pensando…</i>');setTimeout(function(){th.innerHTML=answer(q);log.scrollTop=log.scrollHeight;},reduce?0:360);}
  if(log){
    document.querySelectorAll('#w-asistente .chip').forEach(function(c){c.addEventListener('click',function(){ask(c.getAttribute('data-q')||c.textContent);});});
    var form=document.getElementById('aiForm'),inp=document.getElementById('aiInput');
    form.addEventListener('submit',function(e){e.preventDefault();ask(inp.value);inp.value='';});
  }

  var startId=(location.hash||'').replace('#','');
  if(startId&&wins[startId]) openApp(startId);
})();
</script>`;
  },
};
