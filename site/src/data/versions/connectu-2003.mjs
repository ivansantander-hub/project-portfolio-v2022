// @ts-check
/**
 * Renderizador de la versión «Sitio icónico: ConnectU / HarvardConnection
 * (~2003-2004)» — MULTIPÁGINA.
 *
 * Familia «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí es SU perfil en **ConnectU** —antes
 * «HarvardConnection»—, la red social universitaria fundada por los gemelos
 * Cameron y Tyler Winklevoss con Divya Narendra. Fue, famosamente, la red cuyos
 * creadores demandaron a Mark Zuckerberg alegando que les robó la idea (y el
 * código) para Facebook; el pleito ConnectU v. Facebook se zanjó en 2008 con un
 * acuerdo de efectivo y acciones.
 *
 * Look: TEMA OSCURO, el diseño REAL de connectu.com verificado en la Wayback
 * Machine (snapshot del 27-sep-2004): fondo NEGRO, el wordmark «ConnectU» en
 * BLANCO y una banda hero con SILUETAS de personas sobre un resplandor de luces
 * AZUL ELÉCTRICO (#2b6bff → #cfe0ff). Acentos y cabeceras de caja en azul
 * eléctrico, enlaces azul claro (#6ea8ff), bordes gris oscuro (#2a2f3a),
 * tipografía Verdana/Georgia. El logotipo es el wordmark «ConnectU» (con el rótulo
 * anterior «antes HarvardConnection»). Cabecera con nav (Perfil, Trabajo, Sobre
 * mí, Proyectos, Contacto) y la seña de identidad de ConnectU: las tres pestañas
 * **Social / Citas / Profesional** —ConnectU era a la vez red social, de citas y
 * profesional—, con **Profesional** activa para el portafolio (trabajo + stack).
 *
 * El guiño al escándalo se mantiene ligero y factual: un sello discreto «La red
 * universitaria que llegó primero* (*según los Winklevoss)» y una nota al pie que
 * cuenta el pleito como historia de dominio público, sin difamar a nadie.
 *
 * Nota: el diseño está basado en el snapshot REAL de connectu.com en la Wayback
 * Machine (web.archive.org/web/20040927023634/http://www.connectu.com/, 2004):
 * negro + luces azul eléctrico + siluetas. La banda hero y el resplandor se
 * recrean aquí con CSS y SVG; el contenido es el portafolio de Iván montado dentro.
 *
 * ── Qué lo distingue de las otras «redes sociales» de la familia
 * Thefacebook 2004 es azul minimalista y claro; MySpace 2005 es naranja y caótico.
 * ConnectU es OSCURO (negro + azul eléctrico, su diseño real), con su banda de
 * luces y siluetas, y su rasgo propio son las tres pestañas Social / Citas /
 * Profesional, que ninguna de las otras dos tiene.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: snapshot de connectu.com (Wayback Machine, 27-sep-2004); «ConnectU»,
 * «Cameron Winklevoss» y «Facebook» (Wikipedia).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/connectu-2003/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Perfil' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Paleta de azules eléctricos para las miniaturas de contactos (sobre negro). */
const AV_COLORS = ['#2b6bff', '#1a4fff', '#4f86ff', '#2457d6', '#6ea8ff', '#1536a8', '#3f74ff', '#0f2f87'];

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/** Iniciales (1-2 letras) a partir de un nombre, para las miniaturas. */
function initials(/** @type {string} */ name) {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('');
}

/** Un «contacto»: miniatura cuadrada granate + nombre, sobria. */
function friend(/** @type {string} */ name, /** @type {number} */ i) {
  const color = AV_COLORS[i % AV_COLORS.length];
  return `        <li class="friend">
          <span class="fav" style="background:${color}">${esc(initials(name))}</span>
          <a class="fname" href="${url('sobre')}">${esc(name)}</a>
        </li>`;
}

/** Ficha con cabecera granate: el patrón visual de cada módulo de datos. */
function box(/** @type {string} */ title, /** @type {string} */ inner, /** @type {string} */ cls) {
  return `    <div class="cbox${cls ? ' ' + cls : ''}">
      <div class="chead">${title}</div>
      <div class="cbody">
${inner}
      </div>
    </div>`;
}

/** Tabla de ficha (etiqueta a la izquierda, valor a la derecha). */
function dataRows(/** @type {{k:string,v:string}[]} */ rows) {
  return `        <table class="dtable">
${rows.map(r => `          <tr><th>${esc(r.k)}</th><td>${r.v}</td></tr>`).join('\n')}
        </table>`;
}

/* ── Columna izquierda: foto de perfil + acciones (igual en todas las páginas) ── */

function leftColumn(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const info = dataRows([
    { k: 'Red', v: esc(p.profile.locationShort) },
    { k: 'Estado', v: 'Conectado' },
    { k: 'Desde', v: '2019' },
    { k: 'En', v: esc(p.facts[0].v) },
  ]);

  return `  <div class="col left">

    <div class="photo">
      <div class="avatar">${esc(initials(p.profile.name))}</div>
    </div>

    <div class="actions">
      <a href="#" data-connect="1" class="act primary">Conectar</a>
      <a href="${url('contacto')}" class="act">Enviar mensaje</a>
    </div>

    <div class="cbox">
      <div class="chead">Ficha</div>
      <div class="cbody">
${info}
      </div>
    </div>

    <div class="cbox">
      <div class="chead">En la red de</div>
      <div class="cbody">
        <ul class="links">
          <li><a href="${url('trabajo')}">Ver su trabajo</a></li>
          <li><a href="${url('proyectos')}">Ver sus proyectos</a></li>
          <li><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
      </div>
    </div>

  </div>`;
}

/* ── Las tres pestañas de ConnectU: Social / Citas / Profesional ─────────────── */

function tabPanels(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  // Profesional (activa): información profesional + trabajo + stack.
  const proInfo = dataRows([
    { k: 'Cargo', v: esc(p.profile.roleFull) },
    { k: 'Ahora', v: esc(p.facts[0].v) },
    { k: 'Sectores', v: esc(p.facts[2].v) },
    { k: 'Sitio web', v: `<a href="${esc(p.links.site)}">ivansantander.com</a>` },
    { k: 'LinkedIn', v: `<a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">in/ivan-santander</a>` },
    { k: 'GitHub', v: `<a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">ivansantander-hub</a>` },
  ]);
  const work = `        <ul class="plain">
${p.experience.map(j => `          <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n')}
        </ul>`;
  const stack = p.stackGroups.map(g =>
    `        <p class="stackrow"><b>${esc(g.label)}:</b> ${g.items.map(x => `<span class="tag">${esc(x)}</span>`).join(' ')}</p>`).join('\n');
  const pro = `${box('Información profesional', proInfo)}

${box('Educación y trabajo', work)}

${box('Stack', stack)}`;

  // Social: sobre mí + intereses + contactos (el stack como «amigos»).
  const allFriends = p.stackGroups.flatMap(g => g.items);
  const friends = allFriends.map((it, i) => friend(it, i)).join('\n');
  const social = `${box('Sobre mí', `        <p>${esc(p.profile.lead)}</p>
        <p>${esc(p.copy.aboutLead)}</p>`)}

${box('Intereses', `        <ul class="plain">
${p.hobbies.map(h => `          <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n')}
        </ul>`)}

${box(`Contactos <span class="count">${esc(String(allFriends.length))}</span>`, `        <p class="hint" id="fhint">Herramientas y tecnologías con las que trabaja a diario.</p>
        <ul class="friends" id="friends">
${friends}
        </ul>`, 'friends')}`;

  // Citas (Dating): el gesto ligero y profesional de ConnectU «qué busco / a quién conocer».
  const citas = `${box('Busco', `        <p>${esc(p.copy.contactBody)}</p>`)}

${box('A quién me gustaría conocer', `        <p>Equipos que miman su producto, gente que arregla sistemas en producción sin frenar las entregas y quien construye cosas por fuera del trabajo.</p>
        <p class="wink">(En ConnectU esto era la sección de citas del campus. Aquí es profesional: conectar, no ligar.)</p>`)}`;

  return `  <div class="tabs" role="tablist">
    <a href="#" class="tab" data-tab="social" role="tab">Social</a>
    <a href="#" class="tab" data-tab="citas" role="tab">Citas</a>
    <a href="#" class="tab on" data-tab="pro" role="tab" aria-selected="true">Profesional</a>
  </div>

  <div class="tabpanel" data-panel="pro">
${pro}
  </div>
  <div class="tabpanel" data-panel="social" hidden>
${social}
  </div>
  <div class="tabpanel" data-panel="citas" hidden>
${citas}
  </div>`;
}

/* ── Columna ancha: portada (nombre + pestañas) ───────────────────────────────── */

function homeWide(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <div class="col right">

    <h1 class="pname">${esc(p.profile.name)}</h1>
    <p class="psub">${esc(p.profile.roleShort)} &middot; ${esc(p.profile.locationShort)}</p>

${tabPanels(p)}

  </div>`;
}

/* ── Contenido de las secciones (mismo chrome, columna derecha) ───────────────── */

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const cases = p.cases.map(c => `        <div class="wcase">
          <div class="shotcell">${shotImg(c.media)}</div>
          <div class="wbody">
            <p class="cname">${esc(c.name)}</p>
            <p class="cmeta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join(' ')}</p>${c.link ? `
            <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)} &raquo;</a></p>` : ''}
          </div>
        </div>`).join('\n');
  return box(esc(p.copy.casesTitle), `        <p class="lead">${esc(p.copy.casesIntro)}</p>
${cases}`, 'section');
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const numbers = p.numbers.map(n =>
    `          <li><b>${esc(n.value)}</b> &mdash; ${esc(n.label)}</li>`).join('\n');
  const experience = p.experience.map(j => `          <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n');
  const ways = p.waysOfWorking.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n');
  const lead = p.leadership.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n');
  const stack = p.stackGroups.map(g =>
    `        <p class="stackrow"><b>${esc(g.label)}:</b> ${g.items.map(x => `<span class="tag">${esc(x)}</span>`).join(' ')}</p>`).join('\n');
  const hobbies = p.hobbies.map(h => `          <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n');

  return `${box(esc(p.copy.aboutTitle), `        <p class="lead">${esc(p.copy.aboutLead)}</p>`, 'section')}

${box(esc(p.copy.numbersTitle), `        <ul class="plain">
${numbers}
        </ul>`, 'section')}

${box(esc(p.copy.experienceTitle), `        <ul class="plain">
${experience}
        </ul>`, 'section')}

${box(esc(p.copy.waysTitle), `        <ul class="plain">
${ways}
        </ul>`, 'section')}

${box(esc(p.copy.leadershipTitle), `        <ul class="plain">
${lead}
        </ul>`, 'section')}

${box(esc(p.copy.stackTitle), stack, 'section')}

${box(esc(p.copy.hobbiesTitle), `        <ul class="plain">
${hobbies}
        </ul>`, 'section')}`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = p.projects.map(pr =>
    `          <li><b>${esc(pr.title)}</b><br><span class="t">${esc(pr.note)}</span></li>`).join('\n');
  return box(esc(p.copy.projectsTitle), `        <p class="lead">${esc(p.copy.projectsIntro)}</p>
        <ul class="plain">
${items}
        </ul>`, 'section');
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return box(esc(p.copy.contactTitle), `        <p class="lead">${esc(p.copy.contactBody)}</p>
        <div class="actions wide">
          <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" class="act">Escríbeme en LinkedIn</a>
          <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" class="act">Mira mi GitHub</a>
          <a href="#" data-connect="1" class="act primary">Conectar</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`, 'section');
}

/* ── Chrome (cabecera + navegación + columnas + pie) ──────────────────────────── */

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ wide) {
  const menu = NAV.map(n =>
    `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
  return STYLE +
`<div class="skin">

  <div class="topbar">
    <a class="logo" href="${url('')}">Connect<span class="u">U</span></a>
    <span class="was">antes HarvardConnection</span>
    <form class="search" role="search" onsubmit="return false">
      <input type="text" placeholder="Buscar en tu red" aria-label="Buscar en ConnectU">
      <button type="submit">Buscar</button>
    </form>
  </div>

  <div class="hero">
    <svg class="hero-art" viewBox="0 0 770 96" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g stroke="#dbe6ff" stroke-width=".6" opacity=".4">
        <line x1="70" y1="52" x2="190" y2="44"/>
        <line x1="190" y1="44" x2="330" y2="56"/>
        <line x1="330" y1="56" x2="470" y2="42"/>
        <line x1="470" y1="42" x2="600" y2="54"/>
        <line x1="600" y1="54" x2="700" y2="46"/>
      </g>
      <g fill="#05070e">
        <g><circle cx="70" cy="56" r="11"/><path d="M52 96q0-30 18-30t18 30z"/></g>
        <g><circle cx="150" cy="60" r="9"/><path d="M135 96q0-26 15-26t15 26z"/></g>
        <g><circle cx="250" cy="54" r="12"/><path d="M230 96q0-32 20-32t20 32z"/></g>
        <g><circle cx="360" cy="58" r="10"/><path d="M343 96q0-28 17-28t17 28z"/></g>
        <g><circle cx="470" cy="55" r="11"/><path d="M452 96q0-30 18-30t18 30z"/></g>
        <g><circle cx="580" cy="60" r="9"/><path d="M565 96q0-26 15-26t15 26z"/></g>
        <g><circle cx="690" cy="56" r="11"/><path d="M672 96q0-30 18-30t18 30z"/></g>
      </g>
    </svg>
    <p class="hero-tag">Tu conexi&oacute;n con estudiantes, exalumnos y amigos.</p>
  </div>

  <div class="navbar">
${menu}
    <span class="navextra"><a href="${url('')}">Connect</a> | <a href="${url('sobre')}">Amigos</a> | <a href="#" data-focus-search="1">Buscar</a> | <a href="${url('sobre')}">Cuenta</a> | <a href="/">Salir</a></span>
  </div>

  <div class="ribbon">La red universitaria que lleg&oacute; primero<a href="#nota-pleito" class="aster">*</a></div>

  <div class="page">
${leftColumn(p)}
${wide}
  </div>

  <div class="foot">
    <p id="nota-pleito" class="aster-note"><b>*</b> seg&uacute;n los Winklevoss. ConnectU &mdash;antes
    &laquo;HarvardConnection&raquo;, fundada en Harvard por los gemelos Cameron y Tyler Winklevoss con
    Divya Narendra&mdash; demand&oacute; a Mark Zuckerberg alegando que les tom&oacute; la idea (y algo de
    c&oacute;digo) para Facebook. El pleito <i>ConnectU v. Facebook</i> se zanj&oacute; en 2008 con un
    acuerdo de efectivo y acciones. Historia de dominio p&uacute;blico; aqu&iacute; va con humor, sin
    difamar a nadie.</p>
    <p><b>Versi&oacute;n &laquo;sitio ic&oacute;nico: ConnectU / HarvardConnection (~2004)&raquo;.</b>
    ConnectU &mdash;antes &laquo;HarvardConnection&raquo;, de los gemelos Winklevoss&mdash; fue la red social
    universitaria que precedi&oacute; a Facebook. Su dise&ntilde;o real &mdash;fondo <b>negro</b> con una banda
    de luces <b>azul el&eacute;ctrico</b> y siluetas de personas, verificado en la <b>Wayback Machine</b>
    (snapshot de connectu.com, 27-sep-2004)&mdash; se recrea aqu&iacute; con CSS y SVG. El contenido es el
    portafolio de ${esc(p.profile.name)}, montado dentro de ese dise&ntilde;o. Fuentes: snapshot de
    connectu.com (Wayback Machine, 2004) y &laquo;ConnectU&raquo; / &laquo;Cameron Winklevoss&raquo; (Wikipedia).</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual:
    <a href="/">ivansantander.com</a> &middot; <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    &middot; <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
  </div>

</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'connectu-2003',
  title: 'ConnectU 2003 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const section = (/** @type {string} */ inner) => `  <div class="col right">
    <h1 class="pname">${name}</h1>
    <p class="psub">${esc(p.profile.roleShort)} &middot; ${esc(p.profile.locationShort)}</p>
${inner}
  </div>`;
    return [
      { path: '', title: `${name} — ConnectU (2003)`, body: chrome(p, '', homeWide(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (ConnectU 2003)`, body: chrome(p, 'trabajo', section(trabajoMain(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (ConnectU 2003)`, body: chrome(p, 'sobre', section(sobreMain(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (ConnectU 2003)`, body: chrome(p, 'proyectos', section(proyectosMain(p))) },
      { path: 'contacto', title: `Contacto — ${name} (ConnectU 2003)`, body: chrome(p, 'contacto', section(contactoMain(p))) },
    ];
  },
};

/* ── Estilo (igual en todas las páginas) ───────────────────────────────────────
   TEMA OSCURO real de connectu.com (Wayback, 2004): fondo NEGRO, wordmark blanco,
   banda hero con luces AZUL ELÉCTRICO (#2b6bff → #cfe0ff) y siluetas, cabeceras de
   caja en azul eléctrico, enlaces azul claro (#6ea8ff), bordes gris oscuro
   (#2a2f3a). Texto claro (#e8eefc) sobre oscuro con contraste AA. */

const STYLE = `<style>
/* ── /versions/connectu-2003/ — perfil de ConnectU (~2003-2004), multipágina ────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  /* Tema OSCURO real de connectu.com (Wayback, 2004): negro + azul eléctrico.
     Nombres de variable conservados; sus valores son ahora negro/azul eléctrico. */
  --cuwine:#2b6bff; --cudark:#1a4fff; --cumed:#4f86ff; --culight:#16233f;
  --cupale:#0e1118; --culine:#2a2f3a; --cutext:#e8eefc; --cugray:#000000;
  --culink:#6ea8ff; --cumut:#9aa4bc;
}
*{box-sizing:border-box}
body{margin:0;color:var(--cutext);line-height:1.45;font-size:12px;
  font-family:Verdana,Geneva,Tahoma,Arial,sans-serif;background:var(--cugray)}
a{color:var(--culink);text-decoration:underline}
a:hover{color:#9ec4ff}
.skin{max-width:770px;margin:0 auto;background:#0a0a0a;border:1px solid var(--culine);border-top:0}

/* ── cabecera negra con el wordmark ConnectU en blanco ────────────────────────── */
.topbar{background:#000;padding:10px 14px;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;
  border-bottom:1px solid var(--culine)}
.logo{font-family:Georgia,"Times New Roman",serif;font-weight:700;font-size:24px;color:#ffffff;
  letter-spacing:-.4px;text-decoration:none}
.logo:hover{text-decoration:none}
.logo .u{color:var(--cumed)}
.was{color:var(--cumut);font-style:italic;font-size:10px}
.search{margin-left:auto;display:flex;align-items:center;gap:0}
.search input{font:inherit;font-size:11px;border:1px solid var(--culine);padding:3px 6px;width:140px;
  background:#11141b;color:var(--cutext)}
.search input::placeholder{color:#7b8498}
.search button{font:inherit;font-size:11px;font-weight:700;color:#fff;background:var(--cuwine);
  border:1px solid var(--cudark);border-left:0;padding:3px 10px;cursor:pointer}
.search button:hover{background:var(--cudark)}

/* ── banda hero: resplandor de luces azul eléctrico + siluetas sobre negro ─────── */
.hero{position:relative;height:96px;overflow:hidden;border-bottom:1px solid var(--culine);
  background:radial-gradient(120% 150% at 50% 125%, #cfe0ff 0%, #4f86ff 16%, #1a4fff 30%, #15265e 52%, #070b16 76%, #000 100%)}
.hero-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.hero-tag{position:absolute;left:0;right:0;bottom:7px;margin:0;text-align:center;color:#eaf1ff;
  font-size:11px;letter-spacing:.3px;text-shadow:0 1px 4px rgba(0,0,0,.85)}

/* ── barra de navegación oscura ───────────────────────────────────────────────── */
.navbar{background:#0d1017;border-bottom:1px solid var(--culine);
  padding:0 8px;display:flex;align-items:center;gap:0;flex-wrap:wrap}
.navbar a{color:#d6deef;font-weight:700;padding:6px 12px;border-right:1px solid var(--culine);
  text-decoration:none;font-size:11px}
.navbar a:hover{background:#151a24;color:#fff}
.navbar a.on{background:var(--cuwine);color:#fff}
.navextra{margin-left:auto;color:var(--cumut);font-size:10px;padding:6px}
.navextra a{color:inherit;text-decoration:none}
.navextra a:hover{color:#fff;text-decoration:underline}

/* ── sello/banner del guiño (discreto) ───────────────────────────────────────── */
.ribbon{background:#0b0e14;border-bottom:1px solid var(--culine);color:#c7d4f0;
  font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:12px;
  padding:5px 14px;text-align:center}
.ribbon .aster{color:var(--culink);text-decoration:none;font-weight:700}
.ribbon .aster:hover{text-decoration:underline}

/* ── dos columnas sobre fondo negro ───────────────────────────────────────────── */
.page{display:flex;gap:14px;padding:14px;align-items:flex-start;background:#0a0a0a}
.col.left{flex:0 0 160px;max-width:160px}
.col.right{flex:1 1 auto;min-width:0}

/* ── foto de perfil (placeholder) ─────────────────────────────────────────────── */
.photo{border:1px solid var(--culine);padding:4px;background:#0e1118;margin-bottom:8px}
.avatar{width:100%;aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;
  font-size:46px;font-weight:700;color:#fff;background:linear-gradient(160deg,#4f86ff,#1a4fff);
  font-family:Georgia,"Times New Roman",serif;letter-spacing:2px}

/* ── botones de acción ────────────────────────────────────────────────────────── */
.actions{display:flex;flex-direction:column;gap:5px;margin-bottom:10px}
.act{display:block;background:#12151c;border:1px solid var(--culine);color:var(--culink);
  font-weight:700;padding:5px 8px;text-align:center;text-decoration:none}
.act:hover{background:#171b24;border-color:var(--cuwine);text-decoration:none}
.act.primary{background:var(--cuwine);color:#fff;border-color:var(--cudark)}
.act.primary:hover{background:var(--cudark);color:#fff}
.actions.wide{flex-direction:row;flex-wrap:wrap}
.actions.wide .act{flex:1 1 auto;min-width:160px}

/* ── fichas de datos con cabecera azul eléctrico ──────────────────────────────── */
.cbox{border:1px solid var(--culine);margin-bottom:12px;background:#0e1118}
.chead{background:var(--cuwine);color:#fff;font-weight:700;font-size:12px;
  padding:4px 9px;border-bottom:1px solid var(--cudark);font-family:Georgia,"Times New Roman",serif}
.chead .count{float:right;font-weight:400;color:#dbe6ff;font-family:Verdana,sans-serif;font-size:11px}
.cbody{padding:8px 9px;color:#cdd6ea}
.cbody p{margin:0 0 7px}
.cbody p:last-child{margin-bottom:0}
.col.left .cbody{padding:7px 8px}

/* nombre y cargo del perfil */
.pname{font-family:Georgia,"Times New Roman",serif;font-size:20px;color:#ffffff;
  font-weight:700;margin:0 0 1px;line-height:1.2}
.psub{color:var(--cumut);margin:0 0 12px;font-size:11px}

/* pestañas Social / Citas / Profesional (seña de ConnectU) */
.tabs{display:flex;gap:3px;border-bottom:2px solid var(--cuwine);margin:0 0 12px}
.tab{padding:5px 14px;background:#12151c;border:1px solid var(--culine);border-bottom:0;
  color:var(--culink);font-weight:700;text-decoration:none;font-size:12px;
  font-family:Georgia,"Times New Roman",serif}
.tab:hover{background:#171b24;text-decoration:none}
.tab.on{background:var(--cuwine);color:#fff;border-color:var(--cudark)}
.tabpanel[hidden]{display:none}
.wink{color:var(--cumut);font-style:italic;font-size:11px}

/* tabla de ficha (etiqueta | valor) */
.dtable{width:100%;border-collapse:collapse}
.dtable th{color:var(--culink);text-align:left;vertical-align:top;font-weight:700;
  white-space:nowrap;width:1%;padding:3px 10px 3px 0}
.dtable td{vertical-align:top;padding:3px 0;border-bottom:1px solid #20242e;color:#cdd6ea}
.dtable tr:last-child td,.dtable tr:last-child th{border-bottom:0}
.dtable a{text-decoration:underline}

/* enlaces de la columna izquierda */
.links{list-style:none;margin:0;padding:0}
.links li{padding:3px 0;border-bottom:1px solid #20242e}
.links li:last-child{border-bottom:0}

/* contactos: lista sencilla de miniaturas */
.hint{color:var(--cumut);font-size:10px;margin:0 0 9px}
.friends{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:9px}
.friend{text-align:center}
.fav{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:1/1;
  font-size:15px;font-weight:700;color:#fff;border:1px solid var(--culine);
  font-family:Georgia,"Times New Roman",serif}
.fname{display:block;margin-top:3px;font-size:10px;line-height:1.2;color:var(--culink);text-decoration:none}
.fname:hover{text-decoration:underline}

/* ── secciones (trabajo / sobre / proyectos / contacto) ───────────────────────── */
.lead{color:#b7c0d6;margin:0 0 10px}
.wcase{display:flex;gap:12px;padding:10px 0;border-top:1px solid #20242e}
.wcase:first-of-type{border-top:0}
.shotcell{flex:0 0 160px;text-align:center}
.shot{width:150px;height:112px;object-fit:cover;object-position:top center;border:1px solid var(--culine)}
.phones{display:inline-flex;gap:3px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:42px;height:88px}
.wbody{flex:1 1 auto;min-width:0}
.cname{font-size:13px;font-weight:700;color:#eaf0ff;margin:0 0 1px}
.cmeta{color:var(--cumut);font-size:10px;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}
.tags{margin-top:6px}
.tag{display:inline-block;font-size:10px;font-weight:700;color:var(--culink);background:#12151c;
  border:1px solid var(--culine);padding:0 7px;margin:1px}
ul.plain{list-style:none;padding:0;margin:0}
ul.plain li{padding:5px 0;border-bottom:1px solid #20242e;color:#cdd6ea}
ul.plain li:last-child{border-bottom:0}
ul.plain li b{color:#eaf0ff}
ul.plain .r{font-weight:700;color:#e8eefc}
ul.plain .t{color:var(--cumut)}
.stackrow{margin:0 0 7px;color:#cdd6ea}
.stackrow b{color:var(--culink)}
.loc{color:var(--cumut);margin-top:10px}

/* ── pie ──────────────────────────────────────────────────────────────────────── */
.foot{background:#070a0f;border-top:1px solid var(--culine);padding:12px 14px;color:#9aa4bc;
  font-size:10px;line-height:1.6}
.foot .aster-note{color:#aab4cc;margin:0 0 8px}
.foot b{color:#dbe3f4}
.foot a{color:var(--culink)}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:640px){
  .page{flex-direction:column}
  .col.left{flex:none;max-width:none;width:100%}
  .photo{max-width:170px}
  .friends{grid-template-columns:repeat(4,1fr)}
  .wcase{flex-direction:column}
  .shotcell{flex:none}
  .search{margin-left:0;width:100%}
  .search input{flex:1 1 auto;width:auto}
  .navextra{margin-left:0;width:100%}
}
</style>

`;

const SCRIPT = `<script>
(function(){
  // «Conectar»: gesto funcional sin navegar (envía la solicitud de conexión).
  document.querySelectorAll('a[data-connect]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault();
      if(a.dataset.sent) return;
      a.dataset.sent='1';
      a.textContent='Solicitud enviada \\u2713';
    });
  });

  // Pestañas Social / Citas / Profesional: cambian el foco del perfil (gesto propio de ConnectU).
  var tabs=[].slice.call(document.querySelectorAll('.tab[data-tab]'));
  var panels=[].slice.call(document.querySelectorAll('.tabpanel[data-panel]'));
  if(tabs.length && panels.length){
    tabs.forEach(function(t){
      t.addEventListener('click',function(ev){
        ev.preventDefault();
        var key=t.dataset.tab;
        tabs.forEach(function(x){
          var on=x===t; x.classList.toggle('on',on);
          if(on){ x.setAttribute('aria-selected','true'); } else { x.removeAttribute('aria-selected'); }
        });
        panels.forEach(function(pnl){ pnl.hidden = pnl.dataset.panel!==key; });
      });
    });
  }

  // Búsqueda: filtra en vivo el contenido de la página (contactos, trabajo,
  // stack, listas…), no solo la portada — así funciona de verdad en cada ruta.
  var search=document.querySelector('.search input');
  if(search){
    var hint=document.getElementById('fhint');
    var hintDefault=hint?hint.textContent:'';
    var sitems=[].slice.call(document.querySelectorAll('.friend,.wcase,ul.plain > li,.stackrow'));
    function snorm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''); }
    search.addEventListener('input',function(){
      var q=snorm(search.value.trim()), shown=0;
      sitems.forEach(function(el){
        var ok=!q || snorm(el.textContent).indexOf(q)>=0;
        el.style.display=ok?'':'none'; if(ok) shown++;
      });
      if(hint) hint.textContent = q
        ? (shown+' resultado'+(shown===1?'':'s')+' para \\u00ab'+search.value.trim()+'\\u00bb.')
        : hintDefault;
    });
    // «Buscar» de la barra: lleva el foco al campo de búsqueda (gesto real).
    document.querySelectorAll('a[data-focus-search]').forEach(function(a){
      a.addEventListener('click',function(ev){ ev.preventDefault(); search.focus(); });
    });
  }
})();
</script>`;
