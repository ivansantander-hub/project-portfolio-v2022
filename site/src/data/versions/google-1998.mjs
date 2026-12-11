// @ts-check
/**
 * Renderizador de la versión «Google 1998» — MULTIPÁGINA.
 *
 * Primera familia de «sitios icónicos»: el portafolio de Iván montado DENTRO del
 * diseño original de un sitio histórico. Aquí, la web de Google tal como se veía
 * en 1998 (su primer diseño): fondo blanco, el logotipo «Google!» con signo de
 * exclamación y la etiqueta «BETA» de los días de Stanford, una caja de búsqueda
 * con «Iván Santander» ya puesto, los botones «Google Search» / «I'm Feeling
 * Lucky» y, debajo, una página de resultados «10 enlaces azules» donde cada
 * resultado es una sección del portafolio. Las rutas internas son páginas de
 * resultados con la barra superior de Google. GENERADA desde portfolio.mjs.
 *
 * Fuentes: «Google» y «Google Search» (Wikipedia); google.com se registró el
 * 15 de septiembre de 1997 y corría sobre dominios de Stanford; el logo llevó el
 * signo «!» y la etiqueta BETA, retirada al salir de beta en 1999. La estética
 * de resultados de la época: enlaces azules subrayados, URL en verde, snippet
 * negro, HTML mínimo y tablas.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/google-1998/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Las URL «de la época» que se pintan en verde bajo cada enlace azul. */
const RESULT_URL = {
  trabajo: 'www.ivansantander.com/trabajo',
  sobre: 'www.ivansantander.com/sobre-mi',
  proyectos: 'www.ivansantander.com/proyectos',
  contacto: 'www.ivansantander.com/contacto',
};

/** El logotipo «Google!» con los colores de 1998 y el signo de exclamación. */
function logo(/** @type {string} */ cls) {
  return `<span class="glogo ${cls}" role="img" aria-label="Google!"
    ><span class="l b">G</span><span class="l r">o</span><span class="l y">o</span
    ><span class="l b">g</span><span class="l gr">l</span><span class="l r">e</span><span class="bang">!</span></span>`;
}

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/* ── El formulario de búsqueda (caja + dos botones) ──────────────────────────── */

function searchForm(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ variant) {
  const term = esc(p.profile.name);
  if (variant === 'home') {
    return `  <form class="sform home" id="sform" action="${url('trabajo')}" method="get" role="search">
    <input class="sbox" id="q" name="q" type="text" value="${term}" aria-label="Buscar" autocomplete="off">
    <div class="sbtns">
      <button class="gbtn" id="go" type="submit">B&uacute;squeda en Google</button>
      <button class="gbtn" id="lucky" type="button">Voy a tener suerte</button>
    </div>
  </form>`;
  }
  return `    <form class="sform bar" id="sform" action="${url('trabajo')}" method="get" role="search">
      <input class="sbox" id="q" name="q" type="text" value="${term}" aria-label="Buscar" autocomplete="off">
      <button class="gbtn" id="go" type="submit">B&uacute;squeda en Google</button>
      <button class="gbtn" id="lucky" type="button">Voy a tener suerte</button>
    </form>`;
}

/* ── Página de inicio: la portada de Google 1998 + resultados ─────────────────── */

function homeMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const sectionResults = [
    {
      href: url('trabajo'), rurl: RESULT_URL.trabajo,
      title: `${p.copy.casesTitle} — ${p.profile.name}`,
      snippet: `${p.copy.casesIntro} ${p.cases.length} casos con pantallas reales: ${p.cases.map(c => c.name).join(', ')}.`,
    },
    {
      href: url('sobre'), rurl: RESULT_URL.sobre,
      title: `${p.copy.aboutTitle}: ${p.copy.aboutHeading} — ${p.profile.name}`,
      snippet: `${p.copy.aboutLead} ${p.profile.roleFull} en ${p.profile.locationShort}.`,
    },
    {
      href: url('proyectos'), rurl: RESULT_URL.proyectos,
      title: `${p.copy.projectsTitle}: ${p.copy.projectsHeading}`,
      snippet: `${p.copy.projectsIntro} ${p.projects.length} proyectos propios, entre ellos ${p.projects.slice(0, 3).map(pr => pr.title).join('; ')}.`,
    },
    {
      href: url('contacto'), rurl: RESULT_URL.contacto,
      title: `${p.copy.contactTitle} — ${p.copy.contactHeading}`,
      snippet: `${p.copy.contactBody} LinkedIn, GitHub y correo.`,
    },
    {
      href: url('sobre'), rurl: RESULT_URL.sobre + '#numeros',
      title: `${p.copy.numbersTitle}: ${p.numbers.map(n => n.value).join(' · ')}`,
      snippet: p.numbers.map(n => `${n.value} ${n.label}`).join('. ') + '.',
    },
  ];
  const caseResults = p.cases.map(c => ({
    href: url('trabajo'), rurl: 'www.ivansantander.com/trabajo/' + esc(c.slug),
    title: `${c.name} — ${c.meta}`,
    snippet: `${c.description} Hecho con ${c.stack.join(', ')}.`,
  }));
  const results = sectionResults.concat(caseResults);

  const items = results.map(r => `    <li class="result">
      <a class="rtitle" href="${r.href}">${esc(r.title)}</a>
      <div class="rurl">${esc(r.rurl)}</div>
      <div class="rsnippet">${esc(r.snippet)}</div>
    </li>`).join('\n');

  return `  <div class="portal">
${logo('big')}
    <p class="beta">BETA</p>
    <div class="band" aria-hidden="true"></div>
    <p class="tagline">Busca en el portafolio de ${esc(p.profile.name)} usando Google.</p>
${searchForm(p, 'home')}
    <p class="corpus">Buscando en las <b>${results.length}</b> secciones indexadas sobre ${esc(p.profile.name)}. Escribe y pulsa <b>B&uacute;squeda en Google</b>.</p>
  </div>

  <div class="serp" id="serp" hidden>
    <hr class="rule">
    <p class="rcount" id="rcount">Resultados <b>1</b> - <b>${results.length}</b> de aproximadamente <b>1.340</b> para <b>${esc(p.profile.name)}</b>. (0,08 segundos)</p>
    <ul class="results" id="results">
${items}
    </ul>
    <p class="noresult" id="noresult" hidden>No se encontraron secciones que coincidan con la b&uacute;squeda.</p>
  </div>`;
}

/* ── Contenido de las secciones (páginas de resultado/contenido) ──────────────── */

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const rows = p.cases.map(c => `      <tr>
        <td class="thumb">${shotImg(c.media)}</td>
        <td class="rbody">
          <a class="rtitle" ${c.link ? `href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer"` : 'href="#"'}>${esc(c.name)} &mdash; ${esc(c.meta)}</a>
          <div class="rurl">${c.link ? esc(c.link.href.replace(/^https?:\/\//, '').replace(/\/$/, '')) : 'www.ivansantander.com/trabajo/' + esc(c.slug)}</div>
          <div class="rsnippet">${esc(c.description)}</div>
          <div class="rstack"><b>Hecho con:</b> ${esc(c.stack.join(', '))}</div>
        </td>
      </tr>`).join('\n');
  return `  <h2 class="sec">${esc(p.copy.casesTitle)}</h2>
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

  <h3 class="sub">${esc(p.copy.experienceTitle)}</h3>
  <ul class="plain">
${p.experience.map(j => `    <li><b>${esc(j.org)}</b> (${esc(j.period)})` +
    j.roles.map(r => `<br><span class="role">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n')}
  </ul>

  <h3 class="sub">${esc(p.copy.waysTitle)}</h3>
  <ul class="plain">
${p.waysOfWorking.map(w => `    <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
  </ul>

  <h3 class="sub">${esc(p.copy.leadershipTitle)}</h3>
  <ul class="plain">
${p.leadership.map(w => `    <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
  </ul>

  <h3 class="sub">${esc(p.copy.stackTitle)}</h3>
  <table class="stack">
${p.stackGroups.map(g => `    <tr><td class="k">${esc(g.label)}:</td><td>${esc(g.items.join(' · '))}</td></tr>`).join('\n')}
  </table>

  <h3 class="sub">${esc(p.copy.hobbiesTitle)}</h3>
  <ul class="plain">
${p.hobbies.map(h => `    <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n')}
  </ul>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <h2 class="sec">${esc(p.copy.projectsTitle)} &mdash; ${esc(p.copy.projectsHeading)}</h2>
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

/* ── Chrome ────────────────────────────────────────────────────────────────── */

function tabs(/** @type {string} */ active) {
  return NAV.map(n => `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
}

/** Portada: el chrome mínimo de la home de Google 1998 (todo centrado). */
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

/** Páginas internas: barra superior con logo pequeño, caja y pestañas. */
function barChrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ count, /** @type {string} */ content) {
  return STYLE +
`<div class="page inner">
  <div class="topbar">
    <a class="homelogo" href="${url('')}">${logo('small')}</a>
${searchForm(p, 'bar')}
  </div>
  <div class="tabrow">
${tabs(active)}
  </div>

  <p class="rcount">${count}</p>

  <div class="content">
${content}
  </div>

${FOOTER}
</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'google-1998',
  title: 'Google 1998 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const count = (/** @type {string} */ what, /** @type {number} */ n, /** @type {string} */ ms) =>
      `Resultados <b>1</b> - <b>${n}</b> de aproximadamente <b>${ms}</b> para <b>${name}</b> ${what}. (0,0${n % 9}${n % 7} segundos)`;
    return [
      { path: '', title: `${name} — Google 1998`, body: homeChrome(p, homeMain(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Google 1998)`, body: barChrome(p, 'trabajo', count('trabajo en empresa', p.cases.length, '512'), trabajoMain(p)) },
      { path: 'sobre', title: `Sobre mí — ${name} (Google 1998)`, body: barChrome(p, 'sobre', count('sobre mí', p.experience.length, '318'), sobreMain(p)) },
      { path: 'proyectos', title: `Proyectos — ${name} (Google 1998)`, body: barChrome(p, 'proyectos', count('proyectos propios', p.projects.length, '974'), proyectosMain(p)) },
      { path: 'contacto', title: `Contacto — ${name} (Google 1998)`, body: barChrome(p, 'contacto', count('contacto', 2, '47'), contactoMain(p)) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const FOOTER = `  <hr class="rule">
  <div class="foot">
    <p><a href="${BASE}">Inicio</a> &middot; <a href="/versions/">Todas las versiones</a> &middot; <a href="/">ivansantander.com</a></p>
    <p class="note"><b>Versi&oacute;n &laquo;Google 1998&raquo;.</b> El portafolio montado dentro del primer dise&ntilde;o de Google.
    google.com se registr&oacute; el 15 de septiembre de 1997 y corri&oacute; sobre dominios de Stanford; el logotipo llev&oacute;
    el signo &laquo;!&raquo; y la etiqueta BETA hasta que Google sali&oacute; de beta en 1999. Enlaces azules subrayados, URL en
    verde, snippet negro, HTML m&iacute;nimo y tablas, como entonces. Fuente: Wikipedia, &laquo;Google&raquo;.</p>
    <p class="copy">&copy;1998 &mdash; recreaci&oacute;n. Contenido: ${esc('Iván Santander')}.</p>
  </div>`;

const STYLE = `<style>
/* ── /versions/google-1998/ — el portafolio como la web de Google de 1998 ─────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{ --blue:#0000cc; --vlink:#551a8b; --green:#008000; --red:#cc0000; --yellow:#e8a800; --grn:#009900; }
*{box-sizing:border-box}
body{margin:0;background:#ffffff;color:#000000;line-height:1.4;
  font-family:Arial,Helvetica,"Liberation Sans",sans-serif;font-size:13px}
a{color:var(--blue);text-decoration:underline}
a:visited{color:var(--vlink)}
a:hover{text-decoration:underline}
.page{max-width:720px;margin:0 auto;padding:12px 14px 30px}

/* ── logotipo Google! ─────────────────────────────────────────────────────── */
.glogo{font-family:"Times New Roman",Georgia,serif;font-weight:700;letter-spacing:-1px;white-space:nowrap;display:inline-block}
.glogo .l{display:inline}
.glogo .b{color:var(--blue)}
.glogo .r{color:var(--red)}
.glogo .y{color:var(--yellow)}
.glogo .gr{color:var(--grn)}
.glogo .bang{color:var(--red);font-weight:700}
.glogo.big{font-size:64px;line-height:1}
.glogo.small{font-size:30px;line-height:1}
.glogo .l,.glogo .bang{text-shadow:1px 1px 0 rgba(0,0,0,.18)}

/* ── portada (home) ───────────────────────────────────────────────────────── */
.home{text-align:center}
.toplinks{text-align:right;font-size:12px;color:#444;padding:2px 0 24px}
.toplinks a{color:var(--blue)}
.portal{padding:14px 0 6px}
.beta{font-family:"Times New Roman",serif;color:var(--red);font-weight:700;font-size:13px;letter-spacing:3px;margin:2px 0 6px}
/* banda turquesa clásica de la Google de la época */
.band{height:9px;width:min(460px,86vw);margin:6px auto 2px;border-radius:2px;
  background:linear-gradient(90deg,#3bb9c4,#58cdd6 45%,#3bb9c4);box-shadow:inset 0 -1px 0 rgba(0,0,0,.12)}
.tagline{font-family:"Times New Roman",Georgia,serif;font-size:15px;color:#333;margin:10px 0 16px}

/* caja + botones */
.sform.home{display:inline-block;margin:0 auto}
.sform.home .sbtns{margin-top:12px}
.sbox{font-family:Arial,Helvetica,sans-serif;font-size:14px;padding:3px 4px;border:2px inset #cfcfcf;
  width:380px;max-width:86vw}
.sform.bar .sbox{width:340px;font-size:13px}
.gbtn{font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:#000;
  background:#efefef;border:1px outset #cfcfcf;padding:3px 10px;margin:0 4px;cursor:pointer}
.gbtn:active{border-style:inset}
.corpus{font-size:12px;color:#555;margin:16px 0 4px}
.corpus b{color:#000}

/* ── barra superior de páginas internas ───────────────────────────────────── */
.inner{padding-top:8px}
.topbar{display:flex;align-items:center;gap:16px;flex-wrap:wrap;border-bottom:1px solid #e3e3e3;padding-bottom:10px}
.homelogo{text-decoration:none;display:inline-block}
.homelogo:hover{text-decoration:none}
.sform.bar{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.tabrow{border-bottom:2px solid #3366cc;margin:0 0 12px;padding:6px 0 0;font-size:12px}
.tabrow a{display:inline-block;padding:3px 12px 5px;margin-right:2px;text-decoration:none;color:var(--blue);
  background:#f1f1f1;border:1px solid #e3e3e3;border-bottom:0;border-radius:4px 4px 0 0}
.tabrow a.on{background:#3366cc;color:#fff;font-weight:700;border-color:#3366cc}

/* ── línea de conteo de resultados ────────────────────────────────────────── */
.rcount{font-size:12px;color:#000;background:#eef2f8;border-top:1px solid #d6dce6;border-bottom:1px solid #d6dce6;
  padding:4px 8px;margin:4px 0 14px}
.rcount b{font-weight:700}

/* ── resultados estilo 1998 ──────────────────────────────────────────────── */
.rule{border:0;border-top:1px solid #cccccc;margin:16px 0}
.results{list-style:none;margin:0;padding:0;text-align:left}
.result{margin:0 0 16px}
.rtitle{color:var(--blue);text-decoration:underline;font-size:16px;line-height:1.25;font-family:Arial,Helvetica,sans-serif}
.rtitle:visited{color:var(--vlink)}
.rurl{color:var(--green);font-size:12px;margin:1px 0}
.rsnippet{color:#000;font-size:13px;line-height:1.4;max-width:62ch}
.rstack{color:#333;font-size:12px;margin-top:2px}
.noresult{color:#555;font-size:13px;padding:8px 0}

/* ── contenido de secciones ──────────────────────────────────────────────── */
.content{text-align:left}
h2.sec{font-family:Arial,Helvetica,sans-serif;font-size:19px;color:#000;margin:4px 0 6px;font-weight:700}
h3.sub{font-family:Arial,Helvetica,sans-serif;font-size:15px;color:var(--blue);margin:18px 0 4px;border-bottom:1px solid #e6e6e6;padding-bottom:2px}
.lead{font-size:13px;color:#333;margin:0 0 12px;max-width:64ch}
.blue{color:var(--blue)}
ul.plain{margin:4px 0 10px;padding-left:22px}
ul.plain li{margin:0 0 7px}
ul.plain .role{font-weight:700}
.rsnippet{display:inline}

/* tabla de casos (con miniatura, como un sitio de la época) */
table.list{border-collapse:collapse;width:100%;margin:6px 0}
table.list td{vertical-align:top;padding:8px 8px 14px;border-bottom:1px solid #eee}
.thumb{width:160px}
.shot{width:150px;height:110px;object-fit:cover;object-position:top center;border:1px solid #999}
.phones{display:inline-flex;gap:3px;flex-wrap:wrap}
.shot.phone{width:44px;height:92px;object-fit:cover;object-position:top center;border:1px solid #999}
.rbody .rtitle{font-size:15px}

/* tabla del stack */
table.stack{border-collapse:collapse;margin:4px 0 8px;font-size:13px}
table.stack td{padding:2px 10px 2px 0;vertical-align:top}
table.stack .k{color:var(--green);font-weight:700;white-space:nowrap}
.loc{color:#555;font-size:12px;margin-top:10px}

/* ── pie ──────────────────────────────────────────────────────────────────── */
.foot{text-align:center;color:#666;font-size:11px;line-height:1.6;margin-top:18px}
.foot a{color:var(--blue)}
.foot .note{max-width:620px;margin:8px auto;text-align:center}
.foot .copy{color:#999}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:560px){
  .glogo.big{font-size:48px}
  .topbar{gap:8px}
  .sform.bar .sbox{width:60vw}
  .thumb{width:auto;display:block}
  table.list td{display:block;border-bottom:0;padding-bottom:4px}
  table.list tr{display:block;border-bottom:1px solid #eee;margin-bottom:10px}
}
</style>

`;

const SCRIPT = `<script>
(function(){
  var sform=document.getElementById('sform');
  var q=document.getElementById('q');
  var lucky=document.getElementById('lucky');
  var base=${JSON.stringify(BASE)};
  var sections=['trabajo','sobre','proyectos','contacto'];

  // «Voy a tener suerte»: lleva directo a la primera sección/caso (Trabajo).
  if(lucky){
    lucky.addEventListener('click',function(){
      window.location.href=base+sections[0]+'/';
    });
  }

  // En la portada minimalista: la lista de resultados (SERP) está oculta hasta
  // que se busca de verdad; al escribir o pulsar «Búsqueda en Google» aparece
  // filtrada sobre el contenido real del portafolio.
  var results=document.getElementById('results');
  var serp=document.getElementById('serp');
  if(sform && q && results){
    var items=[].slice.call(results.querySelectorAll('.result'));
    var none=document.getElementById('noresult');
    var rcount=document.getElementById('rcount');
    function norm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''); }
    function filter(){
      var query=norm(q.value.trim()), shown=0;
      // en la home, sin texto la SERP se esconde (vuelve a la portada limpia).
      if(serp){ serp.hidden = !query; }
      if(!query){ return; }
      items.forEach(function(li){
        var ok=norm(li.textContent).indexOf(query)>=0;
        li.style.display=ok?'':'none'; if(ok) shown++;
      });
      if(none) none.hidden=shown>0;
      if(rcount){ var b=rcount.querySelectorAll('b'); if(b[1]) b[1].textContent=String(shown); }
    }
    q.addEventListener('input',filter);
    sform.addEventListener('submit',function(ev){
      // Con texto escrito, muestra y filtra la SERP aquí; sin texto, navega a Trabajo.
      if(q.value.trim()){ ev.preventDefault(); filter(); q.blur(); }
    });
  }
})();
</script>`;
