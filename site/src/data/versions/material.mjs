// @ts-check
/**
 * «Material Design» (Google, 2014) — página única, reconstruida como una APP
 * Material de verdad (no la plantilla compartida).
 *
 * Estructura propia y interacciones reales de Material: barra de app elevada,
 * CAJÓN DE NAVEGACIÓN que se desliza con scrim, PESTAÑAS con barra indicadora
 * que se desliza y cambian de contenido, efecto ONDA (ripple) en los controles y
 * un BOTÓN DE ACCIÓN FLOTANTE (FAB) que lanza un SNACKBAR. Tipografía Roboto,
 * color primario Indigo + acento Pink. GENERADA desde src/data/portfolio.mjs.
 *
 * Fuentes: «Material Design» y «Roboto» (Wikipedia); especificaciones Material 1.
 * Google I/O 25-jun-2014, «Quantum Paper», Matías Duarte, Android 5.0 Lollipop.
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

const TABS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'trabajo', label: 'Trabajo' },
  { id: 'sobre', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

/* ── Paneles ───────────────────────────────────────────────────────────────── */

function pInicio(p) {
  return `
    <div class="card hero"><div class="card-body">
      <h1>${esc(p.profile.name)}</h1>
      <p class="role">${esc(p.profile.roleFull)}</p>
      <p>${esc(p.profile.lead)}</p>
    </div></div>
    <div class="nums">
${p.numbers.map(n => `      <div class="card num"><div class="card-body"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div></div>`).join('\n')}
    </div>`;
}

function pTrabajo(p) {
  return p.cases.map(c => `
    <div class="card case">
      <div class="case-media">${shotImg(c.media)}</div>
      <div class="card-body">
        <h3>${esc(c.name)}</h3>
        <p class="meta">${esc(c.meta)}</p>
        <p>${esc(c.description)}</p>
        <div class="chips">${c.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      </div>${c.link ? `
      <div class="card-actions"><a class="tbtn ripple" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">VISITAR ${esc(c.link.label).toUpperCase()}</a></div>` : ''}
    </div>`).join('\n');
}

function pSobre(p) {
  return `
    <div class="card"><div class="card-body"><p class="lead">${esc(p.copy.aboutLead)}</p>
      <div class="facts">${p.facts.map(f => `<div class="fact"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('')}</div>
    </div></div>
    <div class="nums">
${p.numbers.map(n => `      <div class="card num"><div class="card-body"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div></div>`).join('\n')}
    </div>
    <div class="card"><div class="card-body"><h3>${esc(p.copy.experienceTitle)}</h3>
      <ul class="exp">${p.experience.map(j => `<li><b>${esc(j.org)}</b> <span class="t">${esc(j.period)}</span><br><span class="r">${esc(j.roles[0].title)}</span> <span class="t">${esc(j.roles[0].desc)}</span></li>`).join('')}</ul>
    </div></div>
    <div class="twocards">
      <div class="card"><div class="card-body"><h3>${esc(p.copy.waysTitle)}</h3><ul class="list">${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul></div></div>
      <div class="card"><div class="card-body"><h3>${esc(p.copy.leadershipTitle)}</h3><ul class="list">${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul></div></div>
    </div>
    <div class="card"><div class="card-body"><h3>${esc(p.copy.stackTitle)}</h3>
      <div class="chips">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
    </div></div>
    <div class="card"><div class="card-body"><h3>${esc(p.copy.hobbiesTitle)}</h3><ul class="list">${p.hobbies.map(h => `<li><b>${esc(h.title)}</b> ${esc(h.desc)}</li>`).join('')}</ul></div></div>`;
}

function pProyectos(p) {
  return `<div class="card"><div class="card-body"><h3>${esc(p.copy.projectsTitle)}</h3><p class="meta">${esc(p.copy.projectsIntro)}</p>
    <ul class="list big">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> <span class="t">— ${esc(pr.note)}</span></li>`).join('')}</ul>
  </div></div>`;
}

function pContacto(p) {
  return `<div class="card"><div class="card-body"><h3>${esc(p.copy.contactHeading)}</h3><p>${esc(p.copy.contactBody)}</p></div>
    <div class="card-actions">
      <a class="tbtn ripple" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
      <a class="tbtn ripple" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GITHUB</a>
    </div>
    <div class="card-body"><p class="meta">${esc(p.profile.location)}</p></div>
  </div>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'material',
  title: 'Material Design (2014) — Iván Santander',
  render(p) {
    const panels = { inicio: pInicio(p), trabajo: pTrabajo(p), sobre: pSobre(p), proyectos: pProyectos(p), contacto: pContacto(p) };
    const tabsHtml = TABS.map((t, i) => `<button class="tab ripple${i === 0 ? ' on' : ''}" data-tab="${t.id}">${t.label}</button>`).join('');
    const panelsHtml = TABS.map((t, i) => `<section class="panel${i === 0 ? ' on' : ''}" data-panel="${t.id}">${panels[t.id]}</section>`).join('');
    const drawerItems = TABS.map(t => `<a class="d-item ripple" data-goto="${t.id}"><span class="d-ic">&#9679;</span>${t.label}</a>`).join('');

    return `${STYLE}
<div class="mdapp" id="app">
  <header class="appbar">
    <button class="icon-btn ripple" id="menuBtn" aria-label="Menú"><span class="burger"></span></button>
    <span class="appbar-title">Portafolio</span>
    <button class="icon-btn ripple" aria-label="Más">&#8942;</button>
  </header>
  <nav class="tabs" id="tabs">${tabsHtml}<span class="inkbar" id="ink"></span></nav>

  <main class="content" id="content">
${panelsHtml}
  </main>

  <a class="fab ripple" id="fab" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="Escríbeme">&#9993;</a>

  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer">
    <div class="d-head"><div class="d-name">${esc(p.profile.name)}</div><div class="d-role">${esc(p.profile.roleShort)}</div></div>
    <div class="d-list">${drawerItems}
      <div class="d-div"></div>
      <a class="d-item ripple" href="/versions/"><span class="d-ic">&#9671;</span>Todas las versiones</a>
      <a class="d-item ripple" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="d-ic">&#9671;</span>GitHub</a>
    </div>
  </aside>

  <div class="snackbar" id="snack"><span id="snackText"></span><button class="snack-act" id="snackAct">DESHACER</button></div>

  <footer class="mfoot">Versión «Material Design» (Google I/O, 25 de junio de 2014; Matías Duarte; debutó en Android 5.0 Lollipop). Metáfora de papel y tinta con elevación, color primario y de acento, Roboto, FAB, pestañas y snackbar.<br>Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></footer>
</div>

<script>
(function(){
  // Efecto ONDA (ripple) de Material en cualquier .ripple.
  document.addEventListener('click',function(e){
    var el=e.target.closest('.ripple'); if(!el) return;
    var r=el.getBoundingClientRect(),s=document.createElement('span');
    s.className='ink'; var d=Math.max(r.width,r.height);
    s.style.width=s.style.height=d+'px';
    s.style.left=(e.clientX-r.left-d/2)+'px'; s.style.top=(e.clientY-r.top-d/2)+'px';
    el.appendChild(s); setTimeout(function(){s.remove();},600);
  });

  // PESTAÑAS con barra indicadora que se desliza + cambio de panel.
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  var ink=document.getElementById('ink'),content=document.getElementById('content');
  function moveInk(t){ ink.style.width=t.offsetWidth+'px'; ink.style.transform='translateX('+t.offsetLeft+'px)'; }
  function go(id){
    var t=tabs.filter(function(x){return x.getAttribute('data-tab')===id;})[0]; if(!t) return;
    tabs.forEach(function(x){x.classList.toggle('on',x===t);});
    panels.forEach(function(x){x.classList.toggle('on',x.getAttribute('data-panel')===id);});
    moveInk(t); if(content) content.scrollTop=0;
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){go(t.getAttribute('data-tab'));});});
  window.addEventListener('load',function(){moveInk(tabs[0]);});
  window.addEventListener('resize',function(){var on=tabs.filter(function(x){return x.classList.contains('on');})[0];if(on)moveInk(on);});
  setTimeout(function(){moveInk(tabs[0]);},60);

  // CAJÓN DE NAVEGACIÓN que se desliza + scrim.
  var app=document.getElementById('app'),scrim=document.getElementById('scrim');
  document.getElementById('menuBtn').addEventListener('click',function(){app.classList.add('drawer-open');});
  scrim.addEventListener('click',function(){app.classList.remove('drawer-open');});
  document.querySelectorAll('[data-goto]').forEach(function(a){a.addEventListener('click',function(){app.classList.remove('drawer-open');go(a.getAttribute('data-goto'));});});

  // FAB -> SNACKBAR.
  var fab=document.getElementById('fab'),snack=document.getElementById('snack'),snackText=document.getElementById('snackText'),snackAct=document.getElementById('snackAct');
  var hideT;
  function showSnack(msg){ snackText.textContent=msg; snack.classList.add('on'); clearTimeout(hideT); hideT=setTimeout(function(){snack.classList.remove('on');},3200); }
  fab.addEventListener('click',function(){ showSnack('Abriendo LinkedIn en una pestaña nueva…'); });
  snackAct.addEventListener('click',function(){ snack.classList.remove('on'); });
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
/* /versions/material/ — Material Design app (2014). GENERADA — no editar. */
:root{--primary:#3f51b5;--primary-d:#303f9f;--accent:#ff4081;--ink:#212121;--mut:#757575;--bg:#eeeeee;
  --e2:0 1px 3px rgba(0,0,0,.2),0 1px 2px rgba(0,0,0,.12);--e4:0 2px 4px rgba(0,0,0,.2),0 3px 10px rgba(0,0,0,.14);
  --font:"Roboto","Helvetica Neue",Arial,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--font);color:var(--ink);background:var(--bg);line-height:1.6}
.mdapp{max-width:900px;margin:0 auto;min-height:100vh;background:var(--bg);position:relative;overflow:hidden}
a{color:var(--primary)}
.ripple{position:relative;overflow:hidden}
.ink{position:absolute;border-radius:50%;background:rgba(255,255,255,.45);transform:scale(0);animation:ripple .6s ease-out;pointer-events:none}
.tab .ink,.d-item .ink,.tbtn .ink{background:rgba(63,81,181,.22)}
@keyframes ripple{to{transform:scale(2.2);opacity:0}}

/* barra de app */
.appbar{position:sticky;top:0;z-index:20;height:56px;display:flex;align-items:center;gap:8px;padding:0 10px;background:var(--primary);color:#fff;box-shadow:0 2px 5px rgba(0,0,0,.26)}
.appbar-title{font-size:20px;font-weight:500;flex:1}
.icon-btn{width:40px;height:40px;border:0;border-radius:50%;background:none;color:#fff;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.burger{width:18px;height:2px;background:#fff;position:relative;display:block}
.burger::before,.burger::after{content:"";position:absolute;left:0;width:18px;height:2px;background:#fff}
.burger::before{top:-5px}.burger::after{top:5px}

/* pestañas */
.tabs{position:sticky;top:56px;z-index:19;display:flex;background:var(--primary);box-shadow:0 2px 5px rgba(0,0,0,.2);position:relative}
.tab{flex:1;background:none;border:0;color:rgba(255,255,255,.72);font-family:var(--font);font-size:13px;font-weight:500;letter-spacing:.04em;text-transform:uppercase;padding:14px 6px;cursor:pointer;white-space:nowrap}
.tab.on{color:#fff}
.inkbar{position:absolute;bottom:0;left:0;height:3px;background:var(--accent);transition:transform .25s cubic-bezier(.4,0,.2,1),width .25s cubic-bezier(.4,0,.2,1)}

.content{padding:16px}
.panel{display:none}
.panel.on{display:block;animation:fade .3s}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

/* tarjetas */
.card{background:#fff;border-radius:2px;box-shadow:var(--e2);margin-bottom:16px;overflow:hidden}
.card-body{padding:16px 18px}
.card.hero h1{font-weight:300;font-size:30px;margin-bottom:2px}
.card.hero .role{color:var(--mut);margin-bottom:8px}
.card h3{font-weight:500;font-size:18px;margin-bottom:4px}
.lead{color:#424242}
.meta{color:var(--mut);font-size:13px;text-transform:uppercase;letter-spacing:.05em;margin:2px 0 8px}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:16px}
.num{margin:0}.num .card-body{text-align:center;padding:16px 8px}
.num b{display:block;font-weight:300;font-size:2rem;color:var(--primary)}
.num span{color:var(--mut);font-size:12px;display:block;margin-top:3px}
.case-media{background:#000;max-height:200px;overflow:hidden;display:flex;justify-content:center}
.case-media .shot{width:100%;height:auto;object-fit:cover;object-position:top center;display:block}
.case-media .phones{display:flex;gap:6px;padding:14px;background:#263238}
.case-media .shot.phone{width:70px;height:148px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.chip{background:#e8eaf6;color:var(--primary-d);font-size:13px;padding:4px 12px;border-radius:16px}
.card-actions{padding:6px 10px;border-top:1px solid #f0f0f0;display:flex;gap:4px}
.tbtn{display:inline-block;color:var(--primary);font-weight:500;font-size:13px;letter-spacing:.04em;padding:9px 12px;border-radius:2px;text-decoration:none;cursor:pointer}
.tbtn:hover{background:rgba(63,81,181,.08)}
.facts{display:flex;flex-wrap:wrap;gap:18px;margin-top:10px}
.fact .k{display:block;color:var(--mut);font-size:11px;text-transform:uppercase;letter-spacing:.06em}
.fact .v{font-weight:500}
.exp{list-style:none}.exp li{padding:9px 0;border-top:1px solid #f0f0f0}.exp li:first-child{border-top:0}
.exp .r{font-weight:500}.exp .t{color:var(--mut)}
.twocards{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.list{list-style:none}.list li{margin-bottom:9px;color:#424242}.list li b{color:var(--ink)}
.list.big li{padding:9px 0;border-top:1px solid #f0f0f0}.list.big li:first-child{border-top:0}

/* FAB */
.fab{position:fixed;right:22px;bottom:22px;width:56px;height:56px;border-radius:50%;background:var(--accent);color:#fff;
  display:flex;align-items:center;justify-content:center;font-size:24px;text-decoration:none;box-shadow:0 3px 5px rgba(0,0,0,.26),0 1px 18px rgba(0,0,0,.12);z-index:25;transition:box-shadow .2s}
.fab:active{box-shadow:0 7px 8px rgba(0,0,0,.3),0 2px 24px rgba(0,0,0,.18)}

/* cajón de navegación */
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.5);opacity:0;visibility:hidden;transition:opacity .25s;z-index:30}
.drawer{position:fixed;top:0;left:0;bottom:0;width:280px;max-width:82vw;background:#fff;box-shadow:0 8px 20px rgba(0,0,0,.3);
  transform:translateX(-102%);transition:transform .25s cubic-bezier(.4,0,.2,1);z-index:31;overflow-y:auto}
.drawer-open .scrim{opacity:1;visibility:visible}
.drawer-open .drawer{transform:translateX(0)}
.d-head{background:var(--primary);color:#fff;padding:20px 16px 16px;height:132px;display:flex;flex-direction:column;justify-content:flex-end}
.d-name{font-weight:500;font-size:18px}.d-role{opacity:.82;font-size:14px}
.d-list{padding:8px 0}
.d-item{display:flex;align-items:center;gap:16px;padding:12px 16px;color:#424242;text-decoration:none;font-weight:500;font-size:14px;cursor:pointer}
.d-item:hover{background:#f5f5f5}
.d-ic{color:var(--mut);font-size:12px}
.d-div{height:1px;background:#e0e0e0;margin:8px 0}

/* snackbar */
.snackbar{position:fixed;left:50%;bottom:-80px;transform:translateX(-50%);z-index:40;min-width:288px;max-width:90vw;
  display:flex;align-items:center;justify-content:space-between;gap:16px;background:#323232;color:#fff;font-size:14px;
  padding:14px 16px;border-radius:4px;box-shadow:0 3px 10px rgba(0,0,0,.35);transition:bottom .3s cubic-bezier(.4,0,.2,1)}
.snackbar.on{bottom:22px}
.snack-act{background:none;border:0;color:var(--accent);font-family:var(--font);font-weight:500;font-size:14px;cursor:pointer;text-transform:uppercase;letter-spacing:.04em}

.mfoot{padding:24px 18px 40px;color:var(--mut);font-size:12px;line-height:1.7;text-align:center}
.mfoot a{color:var(--primary)}
@media (max-width:640px){.nums{grid-template-columns:repeat(2,1fr)}.twocards{grid-template-columns:1fr}.tab{font-size:12px;padding:14px 4px}}
</style>`;
