// @ts-check
/**
 * Renderizador de la versión «iPhone OS 1» (2007) — MULTIPÁGINA y FUNCIONAL.
 *
 * El portafolio como el iPhone original de 2007: un teléfono dibujado por código
 * (cuerpo negro, botón Home redondo) con la pantalla dentro. La portada es la
 * PANTALLA DE BLOQUEO con «slide to unlock» FUNCIONAL que revela el SPRINGBOARD
 * (rejilla de iconos squircle lustrosos + dock inferior reflectante). Cada
 * sección es una «app» a pantalla completa con la barra de navegación azul
 * lustrosa de iOS 1, botón «atrás» y listas agrupadas. Status bar con reloj
 * vivo. Tipografía Helvetica.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «iPhone (1st generation)» / «iPhone OS 1» (Wikipedia): presentado el
 * 9 de enero de 2007, a la venta el 29 de junio de 2007; pantalla 320×480,
 * springboard de iconos, «slide to unlock», barras de navegación azules
 * lustrosas, Helvetica como tipografía del sistema (aquí con fallback a Arial).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/iphone-os/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── Contenido por «app» (listas estilo iOS) ───────────────────────────────── */

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = p.cases.map(c => `        <div class="cell case">
          <div class="shotcell">${shotImg(c.media)}</div>
          <div class="cbody">
            <p class="cname">${esc(c.name)}</p>
            <p class="cmeta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="cstack"><b>Hecho con:</b> ${esc(c.stack.join(', '))}</p>${c.link ? `
            <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &raquo;</a></p>` : ''}
          </div>
        </div>`).join('\n');
  return `        <p class="lead">${esc(p.copy.casesIntro)}</p>
        <div class="group">
${items}
        </div>`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <p class="lead">${esc(p.copy.aboutLead)}</p>
        <div class="group">
${p.facts.map(f => `          <div class="cell kv"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('\n')}
        </div>
        <p class="gh">${esc(p.copy.numbersTitle)}</p>
        <div class="group">
${p.numbers.map(n => `          <div class="cell kv"><span class="k">${esc(n.label)}</span><span class="v big">${esc(n.value)}</span></div>`).join('\n')}
        </div>
        <p class="gh">${esc(p.copy.experienceTitle)}</p>
        <div class="group">
${p.experience.map(j => `          <div class="cell"><p class="cname">${esc(j.org)} <span class="t">${esc(j.period)}</span></p>` +
    j.roles.map(r => `<p><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span></p>`).join('') + `</div>`).join('\n')}
        </div>
        <p class="gh">${esc(p.copy.waysTitle)}</p>
        <div class="group">
${p.waysOfWorking.map(w => `          <div class="cell"><b>${esc(w.title)}</b> ${esc(w.desc)}</div>`).join('\n')}
        </div>
        <p class="gh">${esc(p.copy.leadershipTitle)}</p>
        <div class="group">
${p.leadership.map(w => `          <div class="cell"><b>${esc(w.title)}</b> ${esc(w.desc)}</div>`).join('\n')}
        </div>
        <p class="gh">${esc(p.copy.stackTitle)}</p>
        <div class="group">
${p.stackGroups.map(g => `          <div class="cell"><p class="cname">${esc(g.label)}</p><div class="keys">${g.items.map(x => `<span class="key">${esc(x)}</span>`).join('')}</div></div>`).join('\n')}
        </div>
        <p class="gh">${esc(p.copy.hobbiesTitle)}</p>
        <div class="group">
${p.hobbies.map(h => `          <div class="cell"><b>${esc(h.title)}</b> ${esc(h.desc)}</div>`).join('\n')}
        </div>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <p class="lead">${esc(p.copy.projectsIntro)}</p>
        <div class="group">
${p.projects.map(pr => `          <div class="cell"><b>${esc(pr.title)}</b><p class="t">${esc(pr.note)}</p></div>`).join('\n')}
        </div>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <p class="lead">${esc(p.copy.contactBody)}</p>
        <div class="group">
          <a class="cell link" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="k">LinkedIn</span><span class="go">&rsaquo;</span></a>
          <a class="cell link" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="k">GitHub</span><span class="go">&rsaquo;</span></a>
          <a class="cell link" href="/"><span class="k">Sitio actual</span><span class="go">&rsaquo;</span></a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome: teléfono, status bar, lockscreen, springboard, app ─────────────── */

const APPS = [
  { href: BASE + 'trabajo/', ic: '&#128188;', label: 'Trabajo', cls: 'a-work' },
  { href: BASE + 'sobre/', ic: '&#128100;', label: 'Sobre m&iacute;', cls: 'a-about' },
  { href: BASE + 'proyectos/', ic: '&#129520;', label: 'Proyectos', cls: 'a-proj' },
  { href: '/versions/', ic: '&#127760;', label: 'Versiones', cls: 'a-ver' },
  { href: 'https://github.com/ivansantander-hub', ic: '&#128187;', label: 'GitHub', cls: 'a-gh', ext: true },
  { href: 'https://www.linkedin.com/in/ivan-santander/', ic: '&#128279;', label: 'LinkedIn', cls: 'a-li', ext: true },
  { href: BASE + 'sobre/', ic: '&#9881;&#65039;', label: 'Ajustes', cls: 'a-set' },
  { href: '/', ic: '&#129517;', label: 'Safari', cls: 'a-saf', ext: false },
];
const DOCK = [
  { href: BASE + 'trabajo/', ic: '&#128188;', label: 'Trabajo' },
  { href: BASE + 'proyectos/', ic: '&#129520;', label: 'Proyectos' },
  { href: BASE + 'sobre/', ic: '&#128100;', label: 'Sobre m&iacute;' },
  { href: BASE + 'contacto/', ic: '&#9993;&#65039;', label: 'Contacto' },
];

function statusbar() {
  return `      <div class="statusbar">
        <span class="sb-l"><span class="dots"><i></i><i></i><i></i><i></i><i class="off"></i></span> Portafolio</span>
        <span class="sb-c clock" id="clock">00:00</span>
        <span class="sb-r">100% <span class="batt"></span></span>
      </div>`;
}

function lockHome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const icons = APPS.map(a => `        <a class="app ${a.cls}" href="${a.href}"${a.ext ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="app-ic">${a.ic}</span><span class="app-lb">${a.label}</span></a>`).join('\n');
  const dock = DOCK.map(a => `        <a class="app" href="${a.href}"><span class="app-ic">${a.ic}</span><span class="app-lb">${a.label}</span></a>`).join('\n');
  return `    <div class="lockscreen" id="lock">
${statusbar()}
      <div class="lock-mid">
        <div class="lock-time" id="lockclock">00:00</div>
        <div class="lock-date" id="lockdate">&nbsp;</div>
        <p class="lock-name">${esc(p.profile.name)} &middot; ${esc(p.profile.roleShort)}</p>
      </div>
      <div class="lock-foot">
        <div class="slider" id="slider">
          <div class="slider-track"><span class="slider-hint">desliza para abrir</span></div>
          <div class="knob" id="knob">&rsaquo;</div>
        </div>
      </div>
    </div>
    <div class="springboard" id="home" aria-hidden="true">
${statusbar()}
      <div class="sb-welcome">${esc(p.profile.statement)}</div>
      <div class="grid">
${icons}
      </div>
      <div class="dock">
${dock}
      </div>
    </div>`;
}

function appScreen(/** @type {string} */ title, /** @type {string} */ content) {
  return `    <div class="appscreen">
${statusbar()}
      <div class="navbar">
        <a class="nav-back" href="${BASE}">&lsaquo; Inicio</a>
        <span class="nav-title">${esc(title)}</span>
        <span class="nav-right"></span>
      </div>
      <main class="appbody" id="content">
${content}
        <p class="foot">Versi&oacute;n &laquo;iPhone OS 1&raquo; (2007). El iPhone original: &laquo;slide to unlock&raquo;, springboard de
        iconos lustrosos, barras de navegaci&oacute;n azules y listas agrupadas. Presentado el 9 de enero de 2007. Tipograf&iacute;a Helvetica.</p>
      </main>
    </div>`;
}

function phone(/** @type {string} */ inner) {
  return STYLE +
`<div class="stage">
  <div class="phone">
    <div class="speaker"></div>
    <div class="cam"></div>
    <div class="screen">
${inner}
    </div>
    <button class="homebtn" id="homebtn" title="Inicio" aria-label="Inicio"></button>
  </div>
</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'iphone-os',
  title: 'iPhone OS 1 (2007) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — iPhone OS (2007)`, body: phone(lockHome(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (iPhone OS)`, body: phone(appScreen('Trabajo', trabajoMain(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (iPhone OS)`, body: phone(appScreen('Sobre mí', sobreMain(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (iPhone OS)`, body: phone(appScreen('Proyectos', proyectosMain(p))) },
      { path: 'contacto', title: `Contacto — ${name} (iPhone OS)`, body: phone(appScreen('Contacto', contactoMain(p))) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/iphone-os/ — iPhone OS 1 (2007), skeuomórfico y funcional ──────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Helvetica (sistema del iPhone) con fallback a Arial. Iconos squircle con
   brillo lustroso 2007; barras de navegación azules con degradado y reflejo. */
:root{--sans:"Helvetica Neue",Helvetica,Arial,sans-serif;--ios-blue1:#aac3e6;--ios-blue2:#4b74b4;--ios-blue3:#2a4f8c}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#111}
body{font-family:var(--sans);color:#000;min-height:100vh;
  background:radial-gradient(120% 90% at 50% 0%,#3a3a3c,#141416 70%)}

.stage{min-height:100vh;display:flex;justify-content:center;align-items:center;padding:24px 12px}
/* cuerpo del iPhone 2007 */
.phone{width:360px;max-width:96vw;background:linear-gradient(#0b0b0d,#17171a);border-radius:46px;padding:58px 14px 60px;
  box-shadow:0 24px 70px rgba(0,0,0,.6),inset 0 0 0 2px #2a2a2e,inset 0 0 0 7px #000;position:relative}
.speaker{position:absolute;top:30px;left:50%;transform:translateX(-50%);width:52px;height:6px;background:#2a2a2e;border-radius:3px}
.cam{position:absolute;top:26px;left:calc(50% + 54px);width:9px;height:9px;background:#2a2a2e;border-radius:50%}
.homebtn{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);width:40px;height:40px;border-radius:50%;
  background:radial-gradient(#141416,#060607);border:1px solid #333;cursor:pointer}
.homebtn::after{content:"";position:absolute;inset:12px;border:2px solid #555;border-radius:6px}
.screen{position:relative;width:100%;aspect-ratio:320/480;background:#000;border-radius:4px;overflow:hidden}

/* status bar */
.statusbar{position:absolute;top:0;left:0;right:0;height:20px;z-index:5;display:flex;align-items:center;justify-content:space-between;
  padding:0 7px;background:linear-gradient(#2b2b2b,#000);color:#fff;font-size:11px;font-weight:700}
.sb-c{position:absolute;left:0;right:0;text-align:center;pointer-events:none}
.dots{display:inline-flex;gap:2px;vertical-align:middle;margin-right:4px}
.dots i{width:4px;height:7px;background:#fff;border-radius:1px}.dots i.off{background:#777}
.batt{display:inline-block;width:18px;height:9px;border:1px solid #fff;border-radius:2px;position:relative;vertical-align:middle;margin-left:3px}
.batt::before{content:"";position:absolute;inset:1px;background:#fff}
.batt::after{content:"";position:absolute;right:-3px;top:2px;width:2px;height:4px;background:#fff}

/* lockscreen */
.lockscreen{position:absolute;inset:0;z-index:4;background:linear-gradient(#20324a,#0a1322 60%,#060a12);
  display:flex;flex-direction:column;color:#fff;transition:transform .35s ease,opacity .35s}
.lockscreen.open{transform:translateY(-100%);opacity:0;pointer-events:none}
.lock-mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-align:center;padding:0 16px}
.lock-time{font-size:62px;font-weight:300;letter-spacing:-.02em;text-shadow:0 1px 4px rgba(0,0,0,.6)}
.lock-date{font-size:15px;opacity:.9;margin-top:-6px}
.lock-name{font-size:12px;opacity:.75;margin-top:14px}
.lock-foot{padding:0 12px 16px}
.slider{position:relative;height:44px;border-radius:9px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);overflow:hidden}
.slider-track{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.slider-hint{font-size:14px;color:#cfd6e2;
  background:linear-gradient(90deg,#55606f 25%,#fff 50%,#55606f 75%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  animation:shine 2.2s linear infinite}
@keyframes shine{0%{background-position:120% 0}100%{background-position:-120% 0}}
.knob{position:absolute;top:3px;left:3px;width:60px;height:36px;border-radius:7px;display:flex;align-items:center;justify-content:center;
  font-size:22px;color:#444;background:linear-gradient(#fff,#cfd4db);box-shadow:0 1px 2px rgba(0,0,0,.4);cursor:grab;touch-action:none}
.knob:active{cursor:grabbing}

/* springboard */
.springboard{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;
  background:linear-gradient(#0d1b2e,#05080d),radial-gradient(60% 40% at 50% 20%,rgba(80,120,180,.25),transparent)}
.sb-welcome{color:#cdd8ea;font-size:12px;text-align:center;padding:26px 16px 4px;text-shadow:0 1px 2px #000}
.grid{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px;padding:14px 12px;align-content:start}
.app{display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none}
.app-ic{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:26px;color:#fff;
  background:linear-gradient(#6f7b8c,#3a434f);position:relative;overflow:hidden;
  box-shadow:0 1px 2px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.4)}
.app-ic::after{content:"";position:absolute;left:0;right:0;top:0;height:46%;background:linear-gradient(rgba(255,255,255,.45),rgba(255,255,255,0));border-radius:13px 13px 40% 40%/13px 13px 18px 18px}
.a-work .app-ic{background:linear-gradient(#b98a4e,#7a5324)}
.a-about .app-ic{background:linear-gradient(#5aa0e0,#245a9e)}
.a-proj .app-ic{background:linear-gradient(#9a7bd0,#5a3c96)}
.a-ver .app-ic{background:linear-gradient(#4ec0c0,#1f8080)}
.a-gh .app-ic{background:linear-gradient(#5a5f66,#24282d)}
.a-li .app-ic{background:linear-gradient(#4a9fd4,#1f6aa6)}
.a-set .app-ic{background:linear-gradient(#9aa0a8,#565c64)}
.a-saf .app-ic{background:linear-gradient(#6fb6ec,#2a6fb0)}
.app-lb{font-size:11px;color:#fff;text-shadow:0 1px 2px #000;text-align:center;line-height:1.1}
.dock{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 12px 14px;
  background:linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,.04));border-top:1px solid rgba(255,255,255,.18)}
.dock .app-lb{font-size:10px}

/* app abierta */
.appscreen{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;background:#c5cbd4}
.navbar{margin-top:20px;height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;position:relative;
  background:linear-gradient(var(--ios-blue1),var(--ios-blue2) 52%,var(--ios-blue3));border-bottom:1px solid #1d3a66;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.nav-title{position:absolute;left:0;right:0;text-align:center;color:#fff;font-weight:700;font-size:16px;text-shadow:0 -1px 0 rgba(0,0,0,.45);pointer-events:none}
.nav-back{position:relative;z-index:2;color:#fff;text-decoration:none;font-size:13px;font-weight:700;padding:4px 10px 4px 8px;
  background:linear-gradient(#5f86bd,#2d568f);border:1px solid #1d3a66;border-radius:5px 5px 5px 5px;text-shadow:0 -1px 0 rgba(0,0,0,.4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.nav-right{width:48px}
.appbody{flex:1;overflow:auto;padding:12px 12px 16px;-webkit-overflow-scrolling:touch}
.lead{color:#333;font-size:13px;margin:2px 4px 10px}
.gh{color:#55606f;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;margin:14px 6px 5px;text-shadow:0 1px 0 #fff}
.group{background:#fff;border:1px solid #a5adb8;border-radius:10px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.15)}
.cell{padding:9px 11px;border-bottom:1px solid #e0e3e8;font-size:13px;color:#111;display:block}
.cell:last-child{border-bottom:0}
.cell.kv{display:flex;align-items:center;justify-content:space-between;gap:10px}
.cell.kv .k{color:#333}.cell.kv .v{color:#2a4f8c;font-weight:700;text-align:right}
.cell.kv .v.big{font-size:17px}
.cell.link{display:flex;align-items:center;justify-content:space-between;text-decoration:none;color:#06c}
.cell.link .go{color:#aab;font-size:18px}
.cname{font-weight:700;font-size:14px;color:#111}
.cmeta{color:#888;font-size:10px;text-transform:uppercase;letter-spacing:.04em;margin:1px 0 5px}
.cstack{color:#1a6a1a;font-size:12px;margin-top:4px}
.cell .r{font-weight:700;color:#2a4f8c}.cell .t{color:#777}
.case{display:flex;gap:11px}
.shotcell{flex:0 0 96px}
.shot{width:92px;height:70px;object-fit:cover;object-position:top center;background:#000;border-radius:4px;border:1px solid #bbb}
.phones{display:inline-flex;gap:3px}
.shot.phone{width:28px;height:58px;border-radius:3px}
.keys{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
.key{background:#eef1f5;border:1px solid #cfd5dd;border-radius:4px;padding:1px 7px;font-size:11px;color:#333}
.loc{color:#777;font-size:12px;margin:10px 6px}
.foot{color:#888;font-size:10px;line-height:1.5;margin:16px 6px 4px}
a{color:#06c}

@media (prefers-reduced-motion:reduce){.slider-hint{animation:none;-webkit-text-fill-color:#cfd6e2}.lockscreen{transition:none}}
</style>

`;

const SCRIPT = `<script>
(function(){
  function fmt(d){ var h=d.getHours(),m=d.getMinutes(); return (h<10?'0':'')+h+':'+(m<10?'0':'')+m; }
  function tick(){
    var d=new Date(),s=fmt(d);
    var a=document.getElementById('clock'); if(a)a.textContent=s;
    var b=document.getElementById('lockclock'); if(b)b.textContent=s;
    var c=document.getElementById('lockdate'); if(c){ try{ c.textContent=d.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'}); }catch(e){} }
  }
  tick(); setInterval(tick,15000);

  // Slide to unlock: arrastrar el knob a la derecha abre el springboard.
  var lock=document.getElementById('lock'), knob=document.getElementById('knob'), slider=document.getElementById('slider');
  if(lock&&knob&&slider){
    var drag=false,sx=0,max=0;
    function reset(){ knob.style.transition='left .2s'; knob.style.left='3px'; }
    knob.addEventListener('pointerdown',function(e){ drag=true; sx=e.clientX; max=slider.clientWidth-knob.clientWidth-6; knob.style.transition='none'; try{knob.setPointerCapture(e.pointerId);}catch(_){} });
    knob.addEventListener('pointermove',function(e){ if(!drag)return; var x=Math.max(3,Math.min(3+(e.clientX-sx),max)); knob.style.left=x+'px'; if(x>=max-2){ drag=false; unlock(); } });
    function endDrag(e){ if(drag){ drag=false; reset(); } try{knob.releasePointerCapture(e.pointerId);}catch(_){} }
    knob.addEventListener('pointerup',endDrag); knob.addEventListener('pointercancel',endDrag);
    function unlock(){ lock.classList.add('open'); var h=document.getElementById('home'); if(h)h.setAttribute('aria-hidden','false'); }
    // Un clic en cualquier parte del slider también abre (accesible).
    slider.addEventListener('click',function(e){ if(e.target===knob)return; unlock(); });
  }

  // Botón Home: vuelve a la portada (springboard) o recarga la portada.
  var hb=document.getElementById('homebtn');
  if(hb) hb.addEventListener('click',function(){
    var l=document.getElementById('lock');
    if(l){ l.classList.add('open'); } else { window.location.href='${BASE}'; }
  });
})();
</script>`;
