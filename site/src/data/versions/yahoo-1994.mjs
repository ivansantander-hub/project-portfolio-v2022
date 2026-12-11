// @ts-check
/**
 * Renderizador de la versión «Yahoo! 1994» — MULTIPÁGINA.
 *
 * Familia de «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí, el directorio de Yahoo! tal como se veía
 * en sus primeros años: el logotipo «Yahoo!» con el signo de exclamación, una
 * caja de búsqueda central y, debajo, un DIRECTORIO JERÁRQUICO hecho a mano —dos
 * columnas de categorías en negrita, con sub-enlaces azules subrayados y
 * conteos entre paréntesis—, donde cada categoría es una sección del portafolio
 * (Trabajo, Sobre mí, Proyectos, Contacto) en vez de «Business, Computers,
 * Entertainment…». Las rutas internas son «páginas de categoría» con migas de
 * pan («Inicio : Trabajo»), la cabecera de Yahoo! (logo pequeño + caja) arriba y
 * el contenido de la sección. GENERADA desde portfolio.mjs — no editar a mano.
 *
 * Fuentes: Yahoo! nació en enero de 1994 como «Jerry and David's Guide to the
 * World Wide Web» (también «Jerry's Guide…»), un directorio de la web organizado
 * a mano en una jerarquía de categorías y subcategorías; se renombró «Yahoo!»
 * (back-formation de «Yet Another Hierarchically Organized Oracle») en 1995. La
 * estética de la época: fondo claro, HTML con tablas, Arial/Times, enlaces azul
 * #0000ee subrayados, categorías en negrita, conteos entre paréntesis, muy poco
 * CSS, y guiños como «What's New», «What's Cool», «Add URL» y un contador de
 * visitas. Fuente: Wikipedia, «Yahoo!» y «Yahoo! Directory».
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/yahoo-1994/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** El logotipo «Yahoo!» temprano: wordmark en morado con el signo «!» en rojo. */
function logo(/** @type {string} */ cls) {
  return `<span class="ylogo ${cls}" role="img" aria-label="Yahoo!"
    >Yahoo<span class="bang">!</span></span>`;
}

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── El formulario de búsqueda (caja + botón «Buscar») ───────────────────────── */

function searchForm(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ variant) {
  const term = esc(p.profile.name);
  if (variant === 'home') {
    return `  <form class="sform home" id="sform" action="${url('trabajo')}" method="get" role="search">
    <input class="sbox" id="q" name="p" type="text" value="${term}" aria-label="Buscar en el directorio" autocomplete="off">
    <button class="ybtn" id="go" type="submit">Buscar</button>
    <div class="sopts"><a href="${url('trabajo')}">Opciones de b&uacute;squeda</a></div>
  </form>`;
  }
  return `    <form class="sform bar" id="sform" action="${url('trabajo')}" method="get" role="search">
      <input class="sbox" id="q" name="p" type="text" value="${term}" aria-label="Buscar en el directorio" autocomplete="off">
      <button class="ybtn" id="go" type="submit">Buscar</button>
    </form>`;
}

/* ── Portada: el directorio Yahoo! (dos columnas de categorías) ───────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  /** @type {{ href:string, head:string, count:string, subs:{href:string,label:string}[], more?:string }[]} */
  const categories = [
    {
      href: url('trabajo'), head: p.copy.casesTitle, count: String(p.cases.length),
      subs: p.cases.map(c => ({ href: url('trabajo'), label: c.name })),
    },
    {
      href: url('proyectos'), head: p.copy.projectsTitle, count: String(p.projects.length),
      subs: p.projects.slice(0, 6).map(pr => ({ href: url('proyectos'), label: pr.title })),
      more: p.projects.length > 6 ? `y ${p.projects.length - 6} m&aacute;s` : '',
    },
    {
      href: url('sobre'), head: p.copy.aboutTitle, count: '',
      subs: [
        { href: url('sobre') + '#numeros', label: p.copy.numbersTitle },
        { href: url('sobre') + '#trayectoria', label: p.copy.experienceTitle },
        { href: url('sobre') + '#como-trabajo', label: p.copy.waysTitle },
        { href: url('sobre') + '#como-lidero', label: p.copy.leadershipTitle },
        { href: url('sobre') + '#stack', label: p.copy.stackTitle },
        { href: url('sobre') + '#fuera', label: p.copy.hobbiesTitle },
      ],
    },
    {
      href: url('contacto'), head: p.copy.contactTitle, count: '',
      subs: [
        { href: url('contacto'), label: 'LinkedIn' },
        { href: url('contacto'), label: 'GitHub' },
        { href: url('contacto'), label: 'Correo' },
      ],
    },
  ];

  // Dos columnas, como el directorio Yahoo! clásico: Trabajo+Sobre mí / Proyectos+Contacto.
  const columns = [[categories[0], categories[2]], [categories[1], categories[3]]];

  const cat = (/** @type {typeof categories[number]} */ c) => `      <div class="cat">
        <a class="cathead" href="${c.href}">${esc(c.head)}</a>${c.count ? ` <span class="cnt">(${esc(c.count)})</span>` : ''}
        <div class="subs">${c.subs.map(s => `<a class="sub" href="${s.href}">${esc(s.label)}</a>`).join('<span class="dot">&middot;</span>')}${c.more ? ` <span class="more">${c.more}</span>` : ''}</div>
      </div>`;

  const cols = columns.map(col => `    <td class="col">
${col.map(cat).join('\n')}
    </td>`).join('\n');

  const subTotal = categories.reduce((n, c) => n + c.subs.length, 0);

  return `  <div class="portal">
${logo('big')}
    <p class="tagline">Jerry and David&rsquo;s Guide to the portafolio de ${esc(p.profile.name)}</p>
${searchForm(p, 'home')}
    <p class="whatlinks">
      <a href="${url('trabajo')}"><b>What&rsquo;s New</b></a><span class="dot">&middot;</span>
      <a href="${url('proyectos')}"><b>What&rsquo;s Cool</b></a><span class="dot">&middot;</span>
      <a href="${url('contacto')}">Add URL</a><span class="dot">&middot;</span>
      <a href="${url('sobre')}">Random Link</a>
    </p>
  </div>

  <hr class="rule">

  <p class="dirhint" id="dirhint">Directorio hecho a mano: <b>${categories.length}</b> categor&iacute;as, <b>${subTotal}</b> enlaces indexados sobre ${esc(p.profile.name)}.</p>

  <table class="dir" id="dir">
    <tr>
${cols}
    </tr>
  </table>
  <p class="noresult" id="noresult" hidden>No se encontraron categor&iacute;as ni enlaces que coincidan con la b&uacute;squeda.</p>`;
}

/* ── Contenido de las secciones (páginas de categoría) ───────────────────────── */

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const rows = p.cases.map(c => `      <tr>
        <td class="thumb">${shotImg(c.media)}</td>
        <td class="rbody">
          <a class="rtitle" ${c.link ? `href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer"` : 'href="#"'}>${esc(c.name)}</a> <span class="rmeta">&mdash; ${esc(c.meta)}</span>
          <div class="rurl">${c.link ? esc(c.link.href.replace(/^https?:\/\//, '').replace(/\/$/, '')) : 'www.ivansantander.com/trabajo/' + esc(c.slug)}</div>
          <div class="rsnippet">${esc(c.description)}</div>
          <div class="rstack"><b>Hecho con:</b> ${esc(c.stack.join(', '))}</div>
        </td>
      </tr>`).join('\n');
  return `  <h2 class="sec">${esc(p.copy.casesTitle)} <span class="cnt">(${p.cases.length})</span></h2>
  <p class="lead">${esc(p.copy.casesIntro)}</p>
  <table class="list">
${rows}
  </table>`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h2 class="sec">${esc(p.copy.aboutTitle)} &mdash; ${esc(p.copy.aboutHeading)}</h2>
  <p class="lead">${esc(p.copy.aboutLead)}</p>

  <h3 class="sub" id="numeros">${esc(p.copy.numbersTitle)}</h3>
  <ul class="plain">
${p.numbers.map(n => `    <li><b class="blue">${esc(n.value)}</b> &mdash; ${esc(n.label)}</li>`).join('\n')}
  </ul>

  <h3 class="sub" id="trayectoria">${esc(p.copy.experienceTitle)}</h3>
  <ul class="plain">
${p.experience.map(j => `    <li><b>${esc(j.org)}</b> (${esc(j.period)})` +
    j.roles.map(r => `<br><span class="role">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n')}
  </ul>

  <h3 class="sub" id="como-trabajo">${esc(p.copy.waysTitle)}</h3>
  <ul class="plain">
${p.waysOfWorking.map(w => `    <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
  </ul>

  <h3 class="sub" id="como-lidero">${esc(p.copy.leadershipTitle)}</h3>
  <ul class="plain">
${p.leadership.map(w => `    <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
  </ul>

  <h3 class="sub" id="stack">${esc(p.copy.stackTitle)}</h3>
  <table class="stack">
${p.stackGroups.map(g => `    <tr><td class="k">${esc(g.label)}:</td><td>${esc(g.items.join(' &middot; '))}</td></tr>`).join('\n')}
  </table>

  <h3 class="sub" id="fuera">${esc(p.copy.hobbiesTitle)}</h3>
  <ul class="plain">
${p.hobbies.map(h => `    <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n')}
  </ul>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h2 class="sec">${esc(p.copy.projectsTitle)} <span class="cnt">(${p.projects.length})</span> &mdash; ${esc(p.copy.projectsHeading)}</h2>
  <p class="lead">${esc(p.copy.projectsIntro)}</p>
  <ul class="plain">
${p.projects.map(pr => `    <li><a class="rtitle" href="#">${esc(pr.title)}</a><br><span class="rsnippet">${esc(pr.note)}</span></li>`).join('\n')}
  </ul>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h2 class="sec">${esc(p.copy.contactTitle)} &mdash; ${esc(p.copy.contactHeading)}</h2>
  <p class="lead">${esc(p.copy.contactBody)}</p>
  <ul class="plain">
    <li><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a> <span class="rurl">linkedin.com/in/ivan-santander</span></li>
    <li><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Mira mi GitHub</a> <span class="rurl">github.com/ivansantander-hub</span></li>
  </ul>
  <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── Chrome ──────────────────────────────────────────────────────────────────── */

function tabs(/** @type {string} */ active) {
  return NAV.map(n => `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
}

/** Portada: cabecera mínima + directorio centrado, como la home de Yahoo!. */
function homeChrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ content) {
  return STYLE +
`<div class="page home">
  <div class="toplinks">
    <a href="${url('trabajo')}">Trabajo</a> &middot;
    <a href="${url('sobre')}">Sobre m&iacute;</a> &middot;
    <a href="${url('proyectos')}">Proyectos</a> &middot;
    <a href="${url('contacto')}">Contacto</a>
  </div>

${content}

${FOOTER}
</div>
${SCRIPT}`;
}

/** Páginas internas: cabecera con logo pequeño, caja, pestañas y migas de pan. */
function barChrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ crumb, /** @type {string} */ content) {
  return STYLE +
`<div class="page inner">
  <div class="topbar">
    <a class="homelogo" href="${url('')}">${logo('small')}</a>
${searchForm(p, 'bar')}
  </div>
  <div class="tabrow">
${tabs(active)}
  </div>

  <p class="crumbs"><a href="${url('')}">Inicio</a> : <b>${crumb}</b></p>

  <div class="content">
${content}
  </div>

${FOOTER}
</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'yahoo-1994',
  title: 'Yahoo! 1994 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Yahoo! 1994`, body: homeChrome(p, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Yahoo! 1994)`, body: barChrome(p, 'trabajo', esc(p.copy.casesTitle), trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Yahoo! 1994)`, body: barChrome(p, 'sobre', esc(p.copy.aboutTitle), sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Yahoo! 1994)`, body: barChrome(p, 'proyectos', esc(p.copy.projectsTitle), proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Yahoo! 1994)`, body: barChrome(p, 'contacto', esc(p.copy.contactTitle), contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ─────────────────────────────────────────────────────────── */

const FOOTER = `  <hr class="rule">
  <div class="foot">
    <p class="counter" title="Contador de visitas (real, guardado en tu navegador)">
      Esta p&aacute;gina ha sido visitada <b id="hitnum">1</b> veces.
    </p>
    <p><a href="${BASE}">Inicio</a> &middot; <a href="/versions/">Todas las versiones</a> &middot; <a href="/">ivansantander.com</a></p>
    <p class="note"><b>Versi&oacute;n &laquo;Yahoo! 1994&raquo;.</b> El portafolio montado como un directorio de Yahoo!.
    Yahoo! naci&oacute; en enero de 1994 como &laquo;Jerry and David&rsquo;s Guide to the World Wide Web&raquo;, un directorio de
    la web organizado a mano en una jerarqu&iacute;a de categor&iacute;as; se renombr&oacute; &laquo;Yahoo!&raquo; en 1995.
    Categor&iacute;as en negrita, sub-enlaces azules subrayados y conteos entre par&eacute;ntesis, HTML con tablas y muy poco
    CSS, como entonces. Fuente: Wikipedia, &laquo;Yahoo!&raquo; y &laquo;Yahoo! Directory&raquo;.</p>
    <p class="copy">&copy;1994 &mdash; recreaci&oacute;n. Contenido: ${esc('Iván Santander')}.</p>
  </div>`;

const STYLE = `<style>
/* ── /versions/yahoo-1994/ — el portafolio como el directorio de Yahoo! 1994 ───
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{ --blue:#0000ee; --vlink:#551a8b; --purple:#7b0099; --red:#cc0000; --green:#007700; }
*{box-sizing:border-box}
body{margin:0;background:#ffffff;color:#000000;line-height:1.45;
  font-family:Arial,Helvetica,"Liberation Sans",sans-serif;font-size:13px}
a{color:var(--blue);text-decoration:underline}
a:visited{color:var(--vlink)}
a:hover{text-decoration:underline}
.page{max-width:760px;margin:0 auto;padding:12px 14px 30px}

/* ── logotipo Yahoo! ──────────────────────────────────────────────────────── */
.ylogo{font-family:"Times New Roman",Georgia,serif;font-weight:700;color:var(--purple);
  letter-spacing:-.5px;white-space:nowrap;display:inline-block;text-shadow:1px 1px 0 rgba(0,0,0,.18)}
.ylogo .bang{color:var(--red);font-style:italic}
.ylogo.big{font-size:60px;line-height:1}
.ylogo.small{font-size:28px;line-height:1}

/* ── portada (home) ───────────────────────────────────────────────────────── */
.home{text-align:center}
.toplinks{text-align:right;font-size:12px;color:#444;padding:2px 0 20px}
.toplinks a{color:var(--blue)}
.portal{padding:12px 0 6px}
.tagline{font-family:"Times New Roman",Georgia,serif;font-size:15px;color:#333;margin:6px 0 16px}

/* caja + botón */
.sform.home{display:inline-block;margin:0 auto}
.sbox{font-family:Arial,Helvetica,sans-serif;font-size:14px;padding:3px 4px;border:2px inset #cfcfcf;
  width:360px;max-width:80vw;vertical-align:middle}
.sform.bar .sbox{width:300px;font-size:13px}
.ybtn{font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:#000;
  background:#efefef;border:1px outset #cfcfcf;padding:3px 12px;margin-left:5px;cursor:pointer;vertical-align:middle}
.ybtn:active{border-style:inset}
.sopts{font-size:11px;color:#666;margin-top:6px}
.whatlinks{font-size:12px;margin:14px 0 2px}
.whatlinks .dot,.subs .dot{color:#999;margin:0 5px}

/* ── cabecera de páginas internas ─────────────────────────────────────────── */
.inner{padding-top:8px}
.topbar{display:flex;align-items:center;gap:16px;flex-wrap:wrap;border-bottom:1px solid #e3e3e3;padding-bottom:10px}
.homelogo{text-decoration:none;display:inline-block}
.homelogo:hover{text-decoration:none}
.sform.bar{display:flex;align-items:center;gap:0;flex-wrap:wrap}
.tabrow{border-bottom:2px solid var(--purple);margin:0 0 10px;padding:6px 0 0;font-size:12px}
.tabrow a{display:inline-block;padding:3px 12px 5px;margin-right:2px;text-decoration:none;color:var(--blue);
  background:#f1f1f1;border:1px solid #e3e3e3;border-bottom:0;border-radius:4px 4px 0 0}
.tabrow a.on{background:var(--purple);color:#fff;font-weight:700;border-color:var(--purple)}
.crumbs{font-size:12px;background:#f3eef6;border-top:1px solid #e3d8ea;border-bottom:1px solid #e3d8ea;
  padding:4px 8px;margin:4px 0 14px}
.crumbs a{color:var(--blue)}

/* ── el directorio (dos columnas, hecho a mano) ───────────────────────────── */
.rule{border:0;border-top:1px solid #cccccc;margin:16px 0}
.dirhint{font-size:12px;color:#555;margin:4px 0 12px;text-align:center}
.dirhint b{color:#000}
table.dir{border-collapse:collapse;width:100%;margin:4px 0;text-align:left}
table.dir td.col{vertical-align:top;width:50%;padding:0 18px 0 0}
.cat{margin:0 0 18px}
.cathead{font-size:15px;font-weight:700;color:var(--blue);text-decoration:underline}
.cathead:visited{color:var(--vlink)}
.cnt{color:var(--green);font-size:12px;font-weight:400}
.subs{margin-top:3px;font-size:12px;line-height:1.7}
.subs .sub{color:var(--blue)}
.subs .more{color:#666;font-style:italic}
.noresult{color:#555;font-size:13px;padding:8px 0;text-align:center}

/* ── contenido de secciones (páginas de categoría) ────────────────────────── */
.content{text-align:left}
h2.sec{font-family:Arial,Helvetica,sans-serif;font-size:19px;color:#000;margin:4px 0 6px;font-weight:700}
h3.sub{font-family:Arial,Helvetica,sans-serif;font-size:15px;color:var(--purple);margin:18px 0 4px;border-bottom:1px solid #e6e6e6;padding-bottom:2px}
.lead{font-size:13px;color:#333;margin:0 0 12px;max-width:64ch}
.blue{color:var(--blue)}
ul.plain{margin:4px 0 10px;padding-left:22px}
ul.plain li{margin:0 0 7px}
ul.plain .role{font-weight:700}
.rtitle{color:var(--blue);text-decoration:underline;font-size:15px;font-family:Arial,Helvetica,sans-serif}
.rtitle:visited{color:var(--vlink)}
.rmeta{color:#555;font-size:12px}
.rurl{color:var(--green);font-size:12px;margin:1px 0}
.rsnippet{color:#000;font-size:13px;line-height:1.4;max-width:62ch;display:inline}
.rstack{color:#333;font-size:12px;margin-top:2px}

/* tabla de casos (con miniatura, como un sitio de la época) */
table.list{border-collapse:collapse;width:100%;margin:6px 0}
table.list td{vertical-align:top;padding:8px 8px 14px;border-bottom:1px solid #eee}
.thumb{width:160px}
.shot{width:150px;height:110px;object-fit:cover;object-position:top center;border:1px solid #999}
.phones{display:inline-flex;gap:3px;flex-wrap:wrap}
.shot.phone{width:44px;height:92px;object-fit:cover;object-position:top center;border:1px solid #999}

/* tabla del stack */
table.stack{border-collapse:collapse;margin:4px 0 8px;font-size:13px}
table.stack td{padding:2px 10px 2px 0;vertical-align:top}
table.stack .k{color:var(--green);font-weight:700;white-space:nowrap}
.loc{color:#555;font-size:12px;margin-top:10px}

/* ── pie ──────────────────────────────────────────────────────────────────── */
.foot{text-align:center;color:#666;font-size:11px;line-height:1.6;margin-top:18px}
.foot a{color:var(--blue)}
.foot .counter{font-family:"Courier New",monospace;color:#333}
.foot .counter b{color:#000}
.foot .note{max-width:640px;margin:8px auto;text-align:center}
.foot .copy{color:#999}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:560px){
  .ylogo.big{font-size:44px}
  .topbar{gap:8px}
  .sform.bar .sbox{width:60vw}
  table.dir td.col{display:block;width:auto;padding-right:0}
  .thumb{width:auto;display:block}
  table.list td{display:block;border-bottom:0;padding-bottom:4px}
  table.list tr{display:block;border-bottom:1px solid #eee;margin-bottom:10px}
}
</style>

`;

const SCRIPT = `<script>
(function(){
  // Contador de visitas (real, guardado en el navegador), como los de la época.
  try{
    var key='yh-visits-ivan';
    var n=(parseInt(localStorage.getItem(key)||'0',10)||0)+1;
    localStorage.setItem(key,String(n));
    var hn=document.getElementById('hitnum'); if(hn) hn.textContent=String(n);
  }catch(e){}

  var sform=document.getElementById('sform');
  var q=document.getElementById('q');
  var base=${JSON.stringify(BASE)};
  var sections=['trabajo','sobre','proyectos','contacto'];

  function norm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''); }

  // En la portada: filtrar el directorio en vivo (gesto funcional de búsqueda).
  var dir=document.getElementById('dir');
  if(sform && q && dir){
    var cats=[].slice.call(dir.querySelectorAll('.cat'));
    var none=document.getElementById('noresult');
    var hint=document.getElementById('dirhint');
    function filter(){
      var query=norm(q.value.trim()), shown=0;
      cats.forEach(function(cat){
        var subs=[].slice.call(cat.querySelectorAll('.sub')), anyShown=false;
        var headMatch=!query || norm(cat.querySelector('.cathead').textContent).indexOf(query)>=0;
        subs.forEach(function(a){
          var ok=!query || headMatch || norm(a.textContent).indexOf(query)>=0;
          a.style.display=ok?'':'none';
          var dot=a.nextElementSibling; if(dot && dot.className==='dot') dot.style.display=ok?'':'none';
          if(ok) anyShown=true;
        });
        var show=headMatch||anyShown; cat.style.display=show?'':'none'; if(show) shown++;
      });
      if(none) none.hidden=shown>0;
      if(hint) hint.style.visibility=query?'hidden':'';
    }
    q.addEventListener('input',filter);
    sform.addEventListener('submit',function(ev){
      // Con texto, filtra en la misma página; si coincide una sección, navega a ella.
      var query=norm(q.value.trim());
      if(query){
        var hit=sections.filter(function(s){ return norm(s).indexOf(query)>=0 || query.indexOf(s)>=0; })[0];
        ev.preventDefault();
        if(hit){ window.location.href=base+hit+'/'; return; } // navega a la categoría encontrada
        filter(); q.blur();
      }
    });
  }
})();
</script>`;
