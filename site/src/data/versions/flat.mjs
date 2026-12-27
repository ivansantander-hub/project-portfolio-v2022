// @ts-check
/**
 * «Flat Design» (iOS 7, 2013) — página única, reconstruida como una APP de iOS 7.
 *
 * No usa la plantilla compartida: estructura propia (status bar, barra de
 * navegación translúcida, listas agrupadas, tab bar) y tres interacciones reales
 * de la época: la BARRA DE PESTAÑAS que cambia de pantalla como una app, el
 * CENTRO DE CONTROL que se desliza desde abajo (con brillo y linterna reales) y
 * un SWITCH verde de modo nocturno. GENERADA desde src/data/portfolio.mjs.
 *
 * Fuentes: «iOS 7» (Wikipedia) y las HIG de Apple. iOS 7: WWDC 10-jun-2013,
 * lanzado 18-sep-2013, liderado por Jony Ive; barras translúcidas con desenfoque,
 * parallax, Centro de Control, colores de sistema, tipografía fina.
 */

import { esc, projectUrl } from './_shared.mjs';

/** Celda de lista agrupada de iOS 7. */
function cell(opts) {
  const href = opts.href;
  const ext = /^https?:/.test(href || '');
  const tag = href ? 'a' : 'div';
  const attrs = href ? ` href="${esc(href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}` : '';
  const thumb = opts.thumb ? `<span class="c-thumb">${opts.thumb}</span>` : '';
  const right = opts.detail ? `<span class="c-detail">${opts.detail}</span>` : '';
  const chev = href ? `<span class="chev"></span>` : '';
  const sub = opts.sub ? `<div class="c-sub">${opts.sub}</div>` : '';
  return `<${tag} class="cell${opts.cls ? ' ' + opts.cls : ''}"${attrs}>${thumb}<div class="c-main"><div class="c-title">${opts.title}</div>${sub}</div>${right}${chev}</${tag}>`;
}
function group(head, cells, foot) {
  return `<div class="group">${head ? `<div class="ghead">${head}</div>` : ''}<div class="table">${cells.join('')}</div>${foot ? `<div class="gfoot">${foot}</div>` : ''}</div>`;
}
function caseThumb(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  const im = m.kind === 'phones' ? m.images[1] : m.images[0];
  return `<img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`;
}

/* ── Pantallas ─────────────────────────────────────────────────────────────── */

function goCell(goto, title, sub) {
  return `<div class="cell tab-link" data-goto="${goto}"><div class="c-main"><div class="c-title">${title}</div><div class="c-sub">${sub}</div></div><span class="chev"></span></div>`;
}
function scInicio(p) {
  return `
    ${group('', [
      `<div class="cell hero-cell"><div class="hero-in"><div class="h-name">${esc(p.profile.name)}</div><div class="h-role">${esc(p.profile.roleShort)}</div><p class="h-lead">${esc(p.profile.lead)}</p></div></div>`,
    ])}
    ${group('EN NÚMEROS', p.numbers.map(n => cell({ title: esc(n.label), detail: `<b>${esc(n.value)}</b>` })))}
    ${group('EXPLORA', [
      goCell('trabajo', 'Trabajo en empresa', `${p.cases.length} casos con pantallas reales`),
      goCell('sobre', 'Sobre mí', 'Trayectoria, forma de trabajar y stack'),
      goCell('proyectos', 'Proyectos propios', `${p.projects.length} cosas que construyo por fuera`),
      goCell('contacto', 'Contacto', 'Arquitectura, liderazgo y producto'),
    ], 'Toca una pestaña abajo para navegar, como en una app.')}
  `;
}

function scTrabajo(p) {
  const cells = p.cases.map(c =>
    cell({ title: esc(c.name), sub: `${esc(c.meta)} · ${esc(c.stack.join(', '))}`, thumb: caseThumb(c.media), href: c.link ? c.link.href : undefined }));
  return group('TRABAJO EN EMPRESA', cells, p.copy.casesIntro);
}

function scSobre(p) {
  const facts = group('PERFIL', p.facts.map(f => cell({ title: esc(f.k), detail: esc(f.v) })));
  const nums = group('EN NÚMEROS', p.numbers.map(n => cell({ title: esc(n.label), detail: `<b>${esc(n.value)}</b>` })));
  const exp = group('TRAYECTORIA', p.experience.map(j => cell({ title: esc(j.org), sub: `${esc(j.roles[0].title)}`, detail: esc(j.period) })));
  const ways = group('CÓMO TRABAJO', p.waysOfWorking.map(w => cell({ title: esc(w.title), sub: esc(w.desc) })));
  const lead = group('CÓMO LIDERO', p.leadership.map(w => cell({ title: esc(w.title), sub: esc(w.desc) })));
  const stack = group('STACK', [`<div class="cell"><div class="c-main"><div class="chips">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div></div></div>`]);
  const hob = group('FUERA DEL TRABAJO', p.hobbies.map(h => cell({ title: esc(h.title), sub: esc(h.desc) })));
  return `${group('', [`<div class="cell hero-cell"><div class="hero-in"><div class="h-name" style="font-size:26px">${esc(p.copy.aboutHeading)}</div><p class="h-lead">${esc(p.copy.aboutLead)}</p></div></div>`])}${facts}${nums}${exp}${ways}${lead}${stack}${hob}`;
}

function scProyectos(p) {
  return group('PROYECTOS PROPIOS', p.projects.map(pr => cell({ title: esc(pr.title), sub: esc(pr.note), href: projectUrl(pr) })), p.copy.projectsIntro);
}

function scContacto(p) {
  const links = group('CONTACTO', [
    cell({ title: 'LinkedIn', detail: '', href: p.links.linkedin, cls: 'tint' }),
    cell({ title: 'GitHub', detail: '', href: p.links.github, cls: 'tint' }),
  ], p.copy.contactBody);
  const night = group('AJUSTES', [
    `<div class="cell"><div class="c-main"><div class="c-title">Modo nocturno</div></div><label class="ios-switch"><input type="checkbox" id="night"><span class="track"><span class="knob"></span></span></label></div>`,
  ]);
  const loc = `<div class="group"><div class="gfoot" style="text-align:center;margin-top:4px">${esc(p.profile.location)}</div></div>`;
  return `${links}${night}${loc}`;
}

/* ── Chrome de la app ──────────────────────────────────────────────────────── */

const TABS = [
  { id: 'inicio', label: 'Inicio', title: 'Iván Santander', icon: '<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10.5V19h12v-8.5"/><path d="M10 19v-4h4v4"/>' },
  { id: 'trabajo', label: 'Trabajo', title: 'Trabajo', icon: '<rect x="3.5" y="7.5" width="17" height="11" rx="1.6"/><path d="M8.5 7.5V6a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 6v1.5"/>' },
  { id: 'sobre', label: 'Sobre mí', title: 'Sobre mí', icon: '<circle cx="12" cy="8.5" r="3.4"/><path d="M5.5 19c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/>' },
  { id: 'proyectos', label: 'Proyectos', title: 'Proyectos', icon: '<path d="M3.5 7.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/>' },
  { id: 'contacto', label: 'Contacto', title: 'Contacto', icon: '<rect x="3.5" y="6" width="17" height="12" rx="1.6"/><path d="m4 7 8 6 8-6"/>' },
];

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'flat',
  title: 'Flat Design (iOS 7, 2013) — Iván Santander',
  render(p) {
    const screens = {
      inicio: scInicio(p), trabajo: scTrabajo(p), sobre: scSobre(p), proyectos: scProyectos(p), contacto: scContacto(p),
    };
    const screensHtml = TABS.map(t => `<section class="screen${t.id === 'inicio' ? ' on' : ''}" data-screen="${t.id}">${screens[t.id]}</section>`).join('');
    const tabsHtml = TABS.map(t => `<button class="tab${t.id === 'inicio' ? ' on' : ''}" data-tab="${t.id}"><svg viewBox="0 0 24 24">${t.icon}</svg><span>${t.label}</span></button>`).join('');

    return `${STYLE}
<div class="ios" id="ios">
  <div class="statusbar">
    <span class="sb-l"><b id="clock">9:41</b></span>
    <span class="sb-c">${esc(p.profile.name)}</span>
    <span class="sb-r"><span class="sig"></span><span class="wifi"></span><span class="batt"></span></span>
  </div>
  <div class="navbar"><span class="nav-l"></span><span class="nav-title" id="navTitle">Iván Santander</span><span class="nav-r"></span></div>

  <main class="screens" id="screens">
    ${screensHtml}
  </main>

  <div class="cc-grab" id="ccGrab" title="Centro de Control"><span></span></div>

  <nav class="tabbar">
    ${tabsHtml}
  </nav>

  <div class="dim" id="dim"></div>
  <div class="torch" id="torch"></div>

  <div class="cc" id="cc">
    <div class="cc-row toggles">
      <button class="cct" data-cct title="Modo avión">&#9992;</button>
      <button class="cct" data-cct title="Wi-Fi">&#128246;</button>
      <button class="cct" data-cct title="Bluetooth">&#5839;</button>
      <button class="cct" data-cct title="No molestar">&#9790;</button>
    </div>
    <div class="cc-row slider"><span class="s-ic">&#9728;</span><input type="range" id="bright" min="20" max="100" value="100"><span class="s-ic big">&#9728;</span></div>
    <div class="cc-row bottom">
      <button class="ccb" id="torchBtn" title="Linterna">&#128161;</button>
      <button class="ccb" id="ccClock" title="Reloj" aria-label="Cronómetro">&#8986;</button>
      <button class="ccb" id="ccCalc" title="Calculadora" aria-label="Calculadora">&#8862;</button>
      <button class="ccb" id="ccCam" title="Cámara" aria-label="Cámara">&#128247;</button>
    </div>
    <div class="cc-note">Centro de Control — desliza el brillo o enciende la linterna.</div>
  </div>

  <footer class="appfoot">Versión «Flat Design» (iOS 7, 2013). Apple abandonó el esqueumorfismo: tipografía fina, colores vivos, barras translúcidas, parallax y Centro de Control. Presentado en la WWDC el 10 de junio de 2013; lanzado el 18 de septiembre; dirigido por Jony Ive.<br>Todas las versiones: <a href="/versions/">/versions/</a> · Todo el portafolio: <a href="/">ivansantander.com</a></footer>
</div>

<script>
(function(){
  // Reloj real en la barra de estado.
  function tick(){var d=new Date(),h=d.getHours()%12||12,m=(d.getMinutes()<10?'0':'')+d.getMinutes();var c=document.getElementById('clock');if(c)c.textContent=h+':'+m;}
  tick();setInterval(tick,15000);

  // BARRA DE PESTAÑAS funcional: cambia de pantalla como una app.
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  var screens=[].slice.call(document.querySelectorAll('.screen'));
  var navTitle=document.getElementById('navTitle');
  var titles={inicio:'Iván Santander',trabajo:'Trabajo',sobre:'Sobre mí',proyectos:'Proyectos',contacto:'Contacto'};
  var scroller=document.getElementById('screens');
  function go(id){
    tabs.forEach(function(t){t.classList.toggle('on',t.getAttribute('data-tab')===id);});
    screens.forEach(function(s){s.classList.toggle('on',s.getAttribute('data-screen')===id);});
    if(navTitle) navTitle.textContent=titles[id]||'';
    if(scroller) scroller.scrollTop=0;
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){go(t.getAttribute('data-tab'));});});
  document.querySelectorAll('[data-goto]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();go(a.getAttribute('data-goto'));});});

  // CENTRO DE CONTROL que se desliza desde abajo.
  var cc=document.getElementById('cc'),grab=document.getElementById('ccGrab');
  function toggleCC(){cc.classList.toggle('open');}
  if(grab) grab.addEventListener('click',toggleCC);
  document.querySelectorAll('[data-cct]').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');});});

  // Brillo real (oscurece la pantalla).
  var bright=document.getElementById('bright'),dim=document.getElementById('dim');
  if(bright&&dim) bright.addEventListener('input',function(){dim.style.opacity=((100-bright.value)/100*0.85).toFixed(3);});

  // Linterna real (destello blanco).
  var torch=document.getElementById('torch'),torchBtn=document.getElementById('torchBtn');
  /* Cronómetro, calculadora y cámara del Centro de control. */
  var ph=torchBtn&&(torch&&torch.offsetParent||torchBtn.closest('[class*=phone],[class*=screen]')||document.body),cx=null,ti=0;
  function panel(h){shut();cx=document.createElement('div');cx.id='ccx';cx.innerHTML=h+'<button type="button" class="x">Listo</button>';ph.appendChild(cx);cx.querySelector('.x').addEventListener('click',shut);return cx;}
  function shut(){clearInterval(ti);if(cx){cx.remove();cx=null;}}
  function by(i,f){var b=document.getElementById(i);if(b)b.addEventListener('click',f);}
  by('ccClock',function(){var p=panel('<output>00:00,0</output><button type="button" data-g>Iniciar</button>'),o=p.querySelector('output'),b=p.querySelector('[data-g]'),n=0,on=false;b.addEventListener('click',function(){on=!on;b.textContent=on?'Detener':'Seguir';clearInterval(ti);if(on)ti=setInterval(function(){n++;o.textContent=('0'+Math.floor(n/600)).slice(-2)+':'+('0'+Math.floor(n/10)%60).slice(-2)+','+n%10;},100);});});
  by('ccCalc',function(){var p=panel('<output>0</output><div class="k">'+['C','%','±','÷','7','8','9','×','4','5','6','-','1','2','3','+','0',',','⌫','='].map(function(k){return '<button type="button"'+('÷×-+='.indexOf(k)>=0?' class="op"':'')+' data-k="'+k+'">'+k+'</button>';}).join('')+'</div>'),o=p.querySelector('output'),a=null,op='',c='0',nu=true;
    function n(){return parseFloat(c.replace(',','.'))||0;}function sh(v){c=String(Math.round(v*1e8)/1e8).replace('.',',').slice(0,12);}
    function eq(){if(op&&a!=null){var b=n();sh(op==='+'?a+b:op==='-'?a-b:op==='×'?a*b:b?a/b:0);a=null;op='';}nu=true;}
    p.addEventListener('click',function(e){var k=e.target.getAttribute('data-k');if(!k)return;if(/[0-9]/.test(k)){c=nu||c==='0'?k:(c+k).slice(0,12);nu=false;}else if(k===','){if(nu){c='0,';nu=false;}else if(c.indexOf(',')<0)c+=',';}else if(k==='C'){c='0';a=null;op='';nu=true;}else if(k==='⌫'){c=c.length>1?c.slice(0,-1):'0';}else if(k==='±')sh(-n());else if(k==='%')sh(n()/100);else if(k==='=')eq();else{eq();a=n();op=k;}o.textContent=c+(op&&nu?' '+op:'');});});
  by('ccCam',function(){var f=document.createElement('div');f.className='ccflash';ph.appendChild(f);setTimeout(function(){f.remove();},600);var c=+(ph.dataset.fotos||0)+1;ph.dataset.fotos=c;panel('<p style="font-size:17px;margin:6px 0 12px">Foto '+c+' tomada. Salió movida, como todas en 2013.</p>');});
  if(torchBtn&&torch) torchBtn.addEventListener('click',function(){var on=torch.classList.toggle('on');torchBtn.classList.toggle('on',on);});

  // Switch de modo nocturno.
  var night=document.getElementById('night'),ios=document.getElementById('ios');
  if(night&&ios) night.addEventListener('change',function(){ios.classList.toggle('night',night.checked);});
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap" rel="stylesheet">
<style>
/* /versions/flat/ — iOS 7 app (2013). GENERADA — no editar a mano. */
:root{--tint:#007aff;--green:#4cd964;--bg:#eceef0;--cell:#fff;--sep:#c8c7cc;--ghead:#6d6d72;--ink:#000;--mut:#8a8a8e;
  --bar:rgba(248,248,248,.86);--font:-apple-system,"Inter","Helvetica Neue",Helvetica,Arial,sans-serif}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%}
body{font-family:var(--font);color:var(--ink);background:#000;font-weight:400;-webkit-font-smoothing:antialiased}
a{color:var(--tint);text-decoration:none}
.ios{position:relative;max-width:460px;height:100vh;margin:0 auto;background:var(--bg);overflow:hidden;display:flex;flex-direction:column;
  box-shadow:0 0 0 1px rgba(0,0,0,.1)}
.ios.night{--bg:#0b0b0d;--cell:#1c1c1e;--sep:#2c2c2e;--ink:#fff;--mut:#8a8a8e;--bar:rgba(20,20,22,.86);--ghead:#8a8a8e}

/* barra de estado */
.statusbar{flex:0 0 22px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:13px;font-weight:600;background:var(--bar);position:relative;z-index:5}
.sb-c{opacity:0;position:absolute;left:0;right:0;text-align:center}
.sb-r{display:flex;align-items:center;gap:5px}
.sig,.wifi,.batt{display:inline-block}
.sig{width:17px;height:9px;background:
  linear-gradient(var(--ink),var(--ink)) 0 100%/3px 3px no-repeat,
  linear-gradient(var(--ink),var(--ink)) 4.5px 100%/3px 5px no-repeat,
  linear-gradient(var(--ink),var(--ink)) 9px 100%/3px 7px no-repeat,
  linear-gradient(var(--ink),var(--ink)) 13.5px 100%/3px 9px no-repeat}
.wifi{width:15px;height:11px;-webkit-mask:radial-gradient(circle at 50% 100%,#000 0 2px,transparent 2.5px),radial-gradient(circle at 50% 100%,transparent 4px,#000 4.5px 6px,transparent 6.5px),radial-gradient(circle at 50% 100%,transparent 8px,#000 8.5px 10px,transparent 10.5px);mask:radial-gradient(circle at 50% 100%,#000 0 2px,transparent 2.5px),radial-gradient(circle at 50% 100%,transparent 4px,#000 4.5px 6px,transparent 6.5px),radial-gradient(circle at 50% 100%,transparent 8px,#000 8.5px 10px,transparent 10.5px);background:var(--ink)}
.batt{width:24px;height:11px;border:1px solid var(--ink);border-radius:3px;position:relative}
.batt::before{content:"";position:absolute;inset:1.5px;right:4px;background:var(--ink);border-radius:1px}
.batt::after{content:"";position:absolute;right:-3px;top:3px;width:2px;height:5px;background:var(--ink);border-radius:0 1px 1px 0}

/* barra de navegación translúcida */
.navbar{flex:0 0 44px;display:flex;align-items:center;justify-content:center;background:var(--bar);
  -webkit-backdrop-filter:saturate(1.8) blur(20px);backdrop-filter:saturate(1.8) blur(20px);
  border-bottom:.5px solid var(--sep);position:relative;z-index:5}
.nav-title{font-size:17px;font-weight:600}

/* pantallas (scroll) */
.screens{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 0 94px}
.screen{display:none}
.screen.on{display:block;animation:fade .25s ease}
@keyframes fade{from{opacity:0;transform:translateX(6px)}to{opacity:1;transform:none}}

/* listas agrupadas */
.group{margin:0 0 26px}
.ghead{color:var(--ghead);font-size:12px;font-weight:400;letter-spacing:.02em;padding:0 16px 6px;text-transform:uppercase}
.gfoot{color:var(--ghead);font-size:12px;padding:7px 16px 0;line-height:1.4}
.table{background:var(--cell);border-top:.5px solid var(--sep);border-bottom:.5px solid var(--sep)}
.cell{display:flex;align-items:center;gap:11px;padding:11px 16px;min-height:44px;border-bottom:.5px solid var(--sep);color:var(--ink);position:relative}
.table .cell:last-child{border-bottom:0}
.cell:not(:first-child)::before{}
.c-thumb{flex:0 0 54px;width:54px;height:40px;border-radius:6px;overflow:hidden;background:#000;display:block}
.c-thumb img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
.c-main{flex:1;min-width:0}
.c-title{font-size:16px;font-weight:400}
.c-sub{color:var(--mut);font-size:13px;margin-top:1px;line-height:1.35}
.c-detail{color:var(--mut);font-size:15px;text-align:right;white-space:nowrap}
.c-detail b{color:var(--ink);font-weight:500}
a.cell .c-title,a.cell.tint .c-title{color:var(--ink)}
a.cell.tint .c-title{color:var(--tint)}
.chev{flex:0 0 8px;width:8px;height:8px;border-right:2px solid #c4c4c8;border-bottom:2px solid #c4c4c8;transform:rotate(-45deg);margin-left:2px}
.tab-link{cursor:pointer}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{font-size:13px;color:var(--tint);background:rgba(0,122,255,.1);padding:2px 10px;border-radius:12px}

/* celda hero */
.hero-cell{padding:18px 16px}
.h-name{font-weight:200;font-size:32px;letter-spacing:-.01em}
.h-role{color:var(--mut);font-size:15px;margin-top:2px}
.h-lead{margin-top:10px;font-size:15px;color:var(--ink);line-height:1.45;font-weight:300}
.ios.night .h-lead{color:#e3e3e6}

/* switch iOS 7 */
.ios-switch{position:relative;display:inline-block}
.ios-switch input{position:absolute;opacity:0;width:0;height:0}
.track{display:block;width:51px;height:31px;border-radius:16px;background:#e5e5ea;transition:background .2s;position:relative}
.knob{position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.25);transition:transform .2s}
.ios-switch input:checked + .track{background:var(--green)}
.ios-switch input:checked + .track .knob{transform:translateX(20px)}

/* grabber + tab bar */
.cc-grab{position:absolute;left:0;right:0;bottom:50px;height:18px;display:flex;align-items:center;justify-content:center;z-index:9;cursor:pointer}
.cc-grab span{width:36px;height:5px;border-radius:3px;background:rgba(120,120,128,.5)}
.tabbar{flex:0 0 50px;display:flex;background:var(--bar);-webkit-backdrop-filter:saturate(1.8) blur(20px);backdrop-filter:saturate(1.8) blur(20px);
  border-top:.5px solid var(--sep);position:relative;z-index:6}
.tab{flex:1;background:none;border:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;color:#8e8e93;font-family:var(--font);padding-top:4px}
.tab svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.tab span{font-size:10px}
.tab.on{color:var(--tint)}

/* overlays brillo / linterna */
.dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:40;transition:opacity .1s}
.torch{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:41;transition:opacity .15s}
.torch.on{opacity:1}

/* Centro de Control */
.cc{position:absolute;left:0;right:0;bottom:0;z-index:50;padding:18px 18px 30px;transform:translateY(102%);transition:transform .3s cubic-bezier(.3,1,.3,1);
  background:rgba(30,30,34,.72);-webkit-backdrop-filter:blur(24px) saturate(1.6);backdrop-filter:blur(24px) saturate(1.6);
  border-top:.5px solid rgba(255,255,255,.2);border-radius:14px 14px 0 0;color:#fff}
.cc.open{transform:translateY(0)}
.cc-row{display:flex;align-items:center;gap:14px;margin-bottom:16px}
.cc-row.toggles{justify-content:center}
.cct{width:52px;height:52px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font-size:20px;cursor:pointer}
.cct.on{background:#fff;color:#111}
.cc-row.slider{gap:10px}
.s-ic{font-size:15px;opacity:.85}.s-ic.big{font-size:21px}
#bright{flex:1;-webkit-appearance:none;appearance:none;height:28px;border-radius:7px;background:rgba(255,255,255,.3);outline:none}
#bright::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;border-radius:50%;background:#fff;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.3)}
#bright::-moz-range-thumb{width:28px;height:28px;border:0;border-radius:50%;background:#fff;cursor:pointer}
.cc-row.bottom{justify-content:space-around;margin-bottom:8px}
.ccb{width:48px;height:48px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:#fff;font-size:20px;cursor:pointer}
.ccb.on{background:#fff;color:#111}
#ccx{position:absolute;left:0;right:0;bottom:0;z-index:80;background:rgba(250,250,252,.97);color:#111;padding:16px 16px 26px;border-top:1px solid #ccc;text-align:center;font-weight:300}
#ccx output{display:block;font-size:42px;font-weight:200;text-align:right;overflow:hidden;min-height:54px}#ccx .k{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#c8c8cc}#ccx button{border:0;background:#f4f4f6;font:300 21px inherit;font-family:inherit;padding:12px 0;cursor:pointer;color:#111}#ccx .op{background:#ff9500;color:#fff}#ccx .x{background:none;color:#007aff;font-size:15px;padding:10px 20px}
@keyframes ccf{from{opacity:1}to{opacity:0}}.ccflash{position:absolute;inset:0;z-index:90;background:#fff;animation:ccf .5s forwards;pointer-events:none}
.cc-note{font-size:11px;color:rgba(255,255,255,.7);text-align:center}

.appfoot{flex:0 0 auto;display:none}
@media (min-width:900px){
  .ios{max-width:420px;height:88vh;margin:3vh auto;border-radius:38px;border:10px solid #111;box-shadow:0 30px 70px rgba(0,0,0,.5)}
  body{background:radial-gradient(120% 90% at 50% 0%,#2a6df0,#8e5cff 55%,#ff5aa0)}
}
</style>`;
