// @ts-check
/**
 * Renderizador de la versión «Sitio icónico: Friendster (2003)» — MULTIPÁGINA.
 *
 * Familia «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí es SU perfil de **Friendster** de 2003 —la
 * red social pionera, lanzada públicamente en marzo de 2003 y con unos tres
 * millones de usuarios registrados ya en el otoño de ese año—: cabecera celeste
 * con el logotipo «friendster» en minúsculas y azul, barra de navegación (Inicio,
 * Mi perfil, Mis amigos, Mensajes, Invitar, Buscar), y un layout limpio pero «web
 * 2003» de dos columnas sobre fondo azul claro, con tablas, Verdana/Arial, cajas de
 * esquinas suaves y cabecera azul clara.
 *
 * Perfil: foto (placeholder), nombre, datos básicos (ubicación, estado, «member
 * since»), el grado de conexión («Estás conectado con Iván a través de… 2 amigos»),
 * las secciones características de Friendster —**About Me**, **Who I Want to Meet**—,
 * la lista de **Friends** con miniaturas y conteo, y sobre todo los **Testimonials**
 * (los testimonios que los amigos dejaban): aquí cada empresa de la trayectoria de
 * Iván deja un «testimonio» describiendo su rol. La barra lateral lleva el
 * «Friendster Network: N friends, M in network».
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * ── Qué lo distingue de las otras versiones de «perfil de red social»
 * MySpace 2005 es CAÓTICO y naranja, con HTML personalizado por cada usuario, el
 * «Top 8» ruidoso y reproductor de música. Thefacebook 2004 es SOBRIO, azul marino
 * (#3b5998) y blanco, minimalista, puras fichas de datos. Friendster 2003 va por
 * otro lado: LIMPIO pero «web 2003», celeste y blanco (#6699cc / #99ccff), con sus
 * **Testimonials** y el grado de conexión como seña de identidad — nunca el naranja
 * de MySpace ni el azul marino de Facebook.
 *
 * Fuentes: «Friendster» (Wikipedia; lanzamiento público en marzo de 2003, ~3
 * millones de usuarios en el otoño de 2003, el perfil formado por datos
 * demográficos, descripción personal, fotos, lista de amigos y testimonios).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/friendster-2003/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Paleta fija de celestes/azules Friendster para las miniaturas de amigos. */
const AV_COLORS = ['#6699cc', '#5a8fc0', '#4e79b0', '#79a7d6', '#4f86b8', '#3f6ea8', '#6f9fd0', '#8bb4de'];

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

/** Un «amigo»: miniatura cuadrada celeste + nombre bajo ella. */
function friend(/** @type {string} */ name, /** @type {number} */ i) {
  const color = AV_COLORS[i % AV_COLORS.length];
  return `        <li class="friend">
          <span class="fav" style="background:${color}">${esc(initials(name))}</span>
          <a class="fname" href="${url('sobre')}">${esc(name)}</a>
        </li>`;
}

/** Caja con cabecera azul clara y esquinas suaves: el patrón visual de cada módulo. */
function box(/** @type {string} */ title, /** @type {string} */ inner, /** @type {string} */ cls) {
  return `    <div class="fbox${cls ? ' ' + cls : ''}">
      <div class="fhead">${title}</div>
      <div class="fbody">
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

/* ── Columna izquierda: foto + datos + red + acciones (igual en todas las páginas) ── */

function leftColumn(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const friendsCount = p.stackGroups.flatMap(g => g.items).length;
  const inNetwork = friendsCount + p.projects.length + p.cases.length;

  const basics = dataRows([
    { k: 'Ubicación', v: esc(p.profile.locationShort) },
    { k: 'Estado', v: 'Activo' },
    { k: 'Member since', v: '2003' },
  ]);

  return `  <div class="col left">

    <div class="photo">
      <div class="avatar">${esc(initials(p.profile.name))}</div>
    </div>

    <div class="actions">
      <a href="#" data-add="1" class="act primary">+ Add as Friend</a>
      <a href="${url('contacto')}" class="act">Send Message</a>
    </div>

${box('Datos básicos', basics)}

    <div class="fbox network">
      <div class="fhead">Friendster Network</div>
      <div class="fbody">
        <p class="netbig"><b>${esc(String(friendsCount))}</b> friends</p>
        <p class="netbig"><b>${esc(String(inNetwork))}</b> in network</p>
        <p class="connect">Estás conectado con ${esc(p.profile.name)} a través de&hellip;
          <b>2 amigos</b>.</p>
      </div>
    </div>

    <div class="fbox">
      <div class="fhead">Enlaces</div>
      <div class="fbody">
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

/* ── Columna ancha: contenido de la portada ───────────────────────────────────── */

function homeWide(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  // Amigos: los ítems del stack como miniaturas (herramientas = «amigos»).
  const allFriends = p.stackGroups.flatMap(g => g.items);
  const friends = allFriends.map((it, i) => friend(it, i)).join('\n');

  // Testimonials: cada empresa de la trayectoria deja un «testimonio» del rol de Iván.
  const testimonials = p.experience.map((j, i) => `        <div class="testi">
          <div class="tav" style="background:${AV_COLORS[i % AV_COLORS.length]}">${esc(initials(j.org))}</div>
          <div class="tbody">
            <p class="ttext">&ldquo;${esc(j.roles[0].desc)}&rdquo;</p>
            <p class="tfrom">&mdash; <a href="${url('sobre')}">${esc(j.org)}</a> <span class="tdate">${esc(j.period)}</span></p>
          </div>
        </div>`).join('\n');

  return `  <div class="col right">

    <h1 class="pname">${esc(p.profile.name)}</h1>
    <p class="psub">${esc(p.profile.roleShort)} &middot; ${esc(p.profile.locationShort)}</p>

${box('About Me', `        <p>${esc(p.profile.lead)}</p>
        <p>${esc(p.copy.aboutLead)}</p>`)}

${box('Who I Want to Meet', `        <p>${esc(p.copy.contactBody)}</p>
        <p>Equipos que miman su producto, gente que arregla sistemas en producción sin frenar las entregas y quien construye cosas por fuera del trabajo.</p>`)}

${box(`Friends <span class="count">${esc(String(allFriends.length))}</span>`, `        <p class="hint" id="fhint">Herramientas y tecnologías con las que trabaja a diario.</p>
        <ul class="friends" id="friends">
${friends}
        </ul>`, 'friends')}

${box(`Testimonials <span class="count">${esc(String(p.experience.length))}</span>`, `        <p class="hint">Lo que dirían de él los equipos con los que ha trabajado.</p>
${testimonials}`, 'testimonials')}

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
          <a href="#" data-add="1" class="act primary">+ Add as Friend</a>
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
    <a class="logo" href="${url('')}">friendster<span class="reg">&reg;</span></a>
    <span class="slogan">conéctate con tu mundo</span>
    <form class="search" role="search" onsubmit="return false">
      <input type="text" placeholder="Buscar" aria-label="Buscar en Friendster">
      <button type="submit">Buscar</button>
    </form>
  </div>

  <div class="navbar">
${menu}
    <span class="navextra"><a href="${url('')}">Mi perfil</a> | <a href="${url('sobre')}">Mis amigos</a> | <a href="${url('contacto')}">Mensajes</a> | <a href="${url('contacto')}">Invitar</a></span>
  </div>

  <div class="page">
${leftColumn(p)}
${wide}
  </div>

  <div class="foot">
    <p><b>Versión «sitio icónico: Friendster (2003)».</b> Friendster se lanzó al público
    en marzo de 2003 y ya tenía unos tres millones de usuarios registrados en el otoño de ese
    año; fue la red social pionera, previa a MySpace y a Facebook. El perfil se formaba con datos
    básicos, una descripción personal, fotos, la lista de amigos y los célebres <b>Testimonials</b>
    que los amigos dejaban. Aquí el contenido es el portafolio de ${esc(p.profile.name)}, montado
    dentro de ese diseño. Fuente: «Friendster» (Wikipedia).</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual:
    <a href="/">ivansantander.com</a> &middot; <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    &middot; <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
  </div>

</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'friendster-2003',
  title: 'Friendster 2003 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const section = (/** @type {string} */ inner) => `  <div class="col right">
    <h1 class="pname">${name}</h1>
    <p class="psub">${esc(p.profile.roleShort)} &middot; ${esc(p.profile.locationShort)}</p>
${inner}
  </div>`;
    return [
      { path: '', title: `${name} — Friendster (2003)`, body: chrome(p, '', homeWide(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Friendster 2003)`, body: chrome(p, 'trabajo', section(trabajoMain(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (Friendster 2003)`, body: chrome(p, 'sobre', section(sobreMain(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (Friendster 2003)`, body: chrome(p, 'proyectos', section(proyectosMain(p))) },
      { path: 'contacto', title: `Contacto — ${name} (Friendster 2003)`, body: chrome(p, 'contacto', section(contactoMain(p))) },
    ];
  },
};

/* ── Estilo (igual en todas las páginas) ───────────────────────────────────────
   Celeste Friendster de 2003 (#6699cc / #99ccff) sobre azul claro. Limpio pero
   «web 2003»: tablas, cajas de esquinas suaves con cabecera azul clara,
   Verdana/Arial pequeña, enlaces azules. */

const STYLE = `<style>
/* ── /versions/friendster-2003/ — perfil de Friendster (2003), multipágina ──────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  /* Azul Friendster, algo más saturado sobre blanco (como el real). */
  --fsblue:#2b5fd0; --fsceleste:#5a8fcf; --fslight:#8cc2ff; --fspale:#eaf2fc;
  --fshead:#c3dcf6; --fsline:#8fb8e4; --fstext:#2f3a46; --fsgray:#dbeafc;
}
*{box-sizing:border-box}
body{margin:0;color:var(--fstext);line-height:1.45;font-size:11px;
  font-family:Verdana,Arial,Helvetica,sans-serif;
  background:#cfe0f3 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect width='32' height='32' fill='%23cfe0f3'/%3E%3Crect width='16' height='16' fill='%23c4d8ee'/%3E%3Crect x='16' y='16' width='16' height='16' fill='%23c4d8ee'/%3E%3C/svg%3E")}
a{color:var(--fsblue);text-decoration:none}
a:hover{text-decoration:underline}
.skin{max-width:770px;margin:0 auto;background:#ffffff;border:1px solid var(--fsceleste);
  box-shadow:0 0 14px rgba(40,70,110,.3)}

/* ── cabecera celeste con el logotipo en minúsculas ───────────────────────────── */
.topbar{background:linear-gradient(#4f89d6,#2a62bf);padding:8px 14px;display:flex;
  align-items:center;gap:12px;flex-wrap:wrap;border-bottom:2px solid var(--fslight)}
.logo{font-family:"Trebuchet MS",Verdana,Arial,sans-serif;font-weight:700;font-size:24px;
  color:#ffffff;letter-spacing:-.6px;text-decoration:none;text-shadow:0 1px 1px rgba(20,50,90,.4)}
.logo:hover{text-decoration:none}
.logo .reg{font-size:10px;vertical-align:super;font-weight:400}
.slogan{color:#e4f0fc;font-style:italic;font-size:11px}
.search{margin-left:auto;display:flex;align-items:center;gap:0}
.search input{font:inherit;font-size:11px;border:1px solid #3a6aa0;padding:3px 6px;width:120px;
  background:#fff;color:#333;border-radius:3px 0 0 3px}
.search button{font:inherit;font-size:11px;font-weight:700;color:#fff;background:var(--fsblue);
  border:1px solid #27509e;border-left:0;padding:3px 10px;cursor:pointer;border-radius:0 3px 3px 0}
.search button:hover{background:#2a56ad}

/* ── barra de navegación celeste ──────────────────────────────────────────────── */
.navbar{background:linear-gradient(var(--fsceleste),#5a8fc0);border-bottom:1px solid #3a6aa0;
  padding:0 8px;display:flex;align-items:center;gap:0;flex-wrap:wrap}
.navbar a{color:#fff;font-weight:700;padding:5px 12px;border-right:1px solid rgba(255,255,255,.25)}
.navbar a:hover{background:rgba(255,255,255,.22);text-decoration:none}
.navbar a.on{background:#fff;color:var(--fsblue)}
.navextra{margin-left:auto;color:#eaf3fc;font-size:10px;padding:5px 8px}
.navextra a{color:inherit;text-decoration:none}
.navextra a:hover{color:#fff;text-decoration:underline}

/* ── dos columnas sobre fondo azul muy claro ──────────────────────────────────── */
.page{display:flex;gap:14px;padding:14px;align-items:flex-start;background:#f3f8fe}
.col.left{flex:0 0 172px;max-width:172px}
.col.right{flex:1 1 auto;min-width:0}

/* ── foto de perfil (placeholder) ─────────────────────────────────────────────── */
.photo{border:1px solid var(--fsline);padding:5px;background:#fff;margin-bottom:8px;border-radius:6px}
.avatar{width:100%;aspect-ratio:4/5;display:flex;align-items:center;justify-content:center;
  font-size:46px;font-weight:700;color:#fff;background:linear-gradient(160deg,#79a7d6,#3366cc);
  font-family:"Trebuchet MS",Verdana,Arial,sans-serif;letter-spacing:2px;border-radius:4px}

/* ── botones de acción ────────────────────────────────────────────────────────── */
.actions{display:flex;flex-direction:column;gap:5px;margin-bottom:10px}
.act{display:block;background:var(--fspale);border:1px solid var(--fsline);color:var(--fsblue);
  font-weight:700;padding:5px 8px;text-align:center;border-radius:4px}
.act:hover{background:var(--fshead);text-decoration:none}
.act.primary{background:linear-gradient(#5a8fc0,#3366cc);color:#fff;border-color:#27509e}
.act.primary:hover{background:linear-gradient(#4f86c4,#2a56ad)}
.actions.wide{flex-direction:row;flex-wrap:wrap}
.actions.wide .act{flex:1 1 auto;min-width:160px}

/* ── cajas con cabecera azul clara y esquinas suaves ──────────────────────────── */
.fbox{border:1px solid var(--fsline);margin-bottom:12px;background:#fff;border-radius:6px;overflow:hidden}
.fhead{background:var(--fshead);color:var(--fsblue);font-weight:700;font-size:11px;
  padding:5px 9px;border-bottom:1px solid var(--fsline)}
.fhead .count{float:right;font-weight:400;color:#4f73a8;background:#fff;border:1px solid var(--fsline);
  border-radius:9px;padding:0 7px;font-size:10px}
.fbody{padding:8px 10px}
.fbody p{margin:0 0 7px}
.fbody p:last-child{margin-bottom:0}
.col.left .fbody{padding:7px 9px}

/* nombre y cargo del perfil */
.pname{font-family:"Trebuchet MS",Verdana,Arial,sans-serif;font-size:19px;color:var(--fsblue);
  font-weight:700;margin:0 0 1px;line-height:1.2}
.psub{color:#6a7b8c;margin:0 0 12px;font-size:11px}

/* tabla de ficha (etiqueta | valor) */
.dtable{width:100%;border-collapse:collapse}
.dtable th{color:var(--fsblue);text-align:left;vertical-align:top;font-weight:700;
  white-space:nowrap;width:1%;padding:3px 10px 3px 0}
.dtable td{vertical-align:top;padding:3px 0;border-bottom:1px solid var(--fspale);color:#444}
.dtable tr:last-child td,.dtable tr:last-child th{border-bottom:0}
.dtable a{text-decoration:underline}

/* bloque de red (Friendster Network) */
.network .fbody{background:#f6faff}
.netbig{margin:0 0 3px;color:#444}
.netbig b{color:var(--fsblue);font-size:14px}
.connect{margin-top:7px;padding-top:7px;border-top:1px dotted var(--fsline);color:#555;font-size:10px}
.connect b{color:var(--fsblue)}

/* enlaces de la columna izquierda */
.links{list-style:none;margin:0;padding:0}
.links li{padding:3px 0;border-bottom:1px solid var(--fspale)}
.links li:last-child{border-bottom:0}

/* amigos: lista de miniaturas */
.hint{color:#6a7b8c;font-size:10px;margin:0 0 9px}
.friends{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:9px}
.friend{text-align:center}
.fav{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:1/1;
  font-size:15px;font-weight:700;color:#fff;border:1px solid var(--fsline);border-radius:4px;
  font-family:"Trebuchet MS",Verdana,Arial,sans-serif}
.friend:hover .fav{outline:2px solid var(--fslight);outline-offset:1px;filter:brightness(1.06)}
.fname{display:block;margin-top:3px;font-size:10px;line-height:1.2;color:var(--fsblue)}

/* testimonials */
.testi{display:flex;gap:10px;padding:9px 0;border-top:1px solid var(--fspale)}
.testi:first-of-type{border-top:0}
.tav{flex:0 0 42px;width:42px;height:42px;display:flex;align-items:center;justify-content:center;
  font-size:15px;font-weight:700;color:#fff;border:1px solid var(--fsline);border-radius:4px;
  font-family:"Trebuchet MS",Verdana,Arial,sans-serif}
.tbody{flex:1 1 auto;min-width:0}
.ttext{margin:0 0 4px;color:#3a4653;font-style:italic}
.tfrom{margin:0;color:#6a7b8c;font-size:10px}
.tfrom a{font-weight:700}
.tdate{color:#99a7b5;margin-left:6px}

/* ── secciones (trabajo / sobre / proyectos / contacto) ───────────────────────── */
.lead{color:#55606c;margin:0 0 10px}
.wcase{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--fspale)}
.wcase:first-of-type{border-top:0}
.shotcell{flex:0 0 160px;text-align:center}
.shot{width:150px;height:112px;object-fit:cover;object-position:top center;border:1px solid var(--fsline);border-radius:4px}
.phones{display:inline-flex;gap:3px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:42px;height:88px}
.wbody{flex:1 1 auto;min-width:0}
.cname{font-size:13px;font-weight:700;color:var(--fsblue);margin:0 0 1px}
.cmeta{color:#8595a5;font-size:10px;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}
.tags{margin-top:6px}
.tag{display:inline-block;font-size:10px;font-weight:700;color:var(--fsblue);background:var(--fspale);
  border:1px solid var(--fsline);padding:0 7px;margin:1px;border-radius:9px}
ul.plain{list-style:none;padding:0;margin:0}
ul.plain li{padding:5px 0;border-bottom:1px solid var(--fspale)}
ul.plain li:last-child{border-bottom:0}
ul.plain li b{color:var(--fsblue)}
ul.plain .r{font-weight:700;color:#333}
ul.plain .t{color:#8595a5}
.stackrow{margin:0 0 7px}
.stackrow b{color:var(--fsblue)}
.loc{color:#6a7b8c;margin-top:10px}

/* ── pie ──────────────────────────────────────────────────────────────────────── */
.foot{background:var(--fspale);border-top:1px solid var(--fsline);padding:12px 14px;color:#5a6773;
  font-size:10px;line-height:1.6}
.foot b{color:#334a63}
.foot a{text-decoration:underline}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:640px){
  .page{flex-direction:column}
  .col.left{flex:none;max-width:none;width:100%}
  .photo{max-width:180px}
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
  // «Add as Friend»: gesto funcional sin navegar.
  document.querySelectorAll('a[data-add]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault();
      if(a.dataset.sent) return;
      a.dataset.sent='1';
      a.textContent='Solicitud enviada \\u2713';
    });
  });

  // Búsqueda: filtra en vivo el contenido de la página (Friends y Testimonials
  // en la portada; casos, trayectoria, stack y listas en las secciones).
  var search=document.querySelector('.search input');
  if(search){
    var hint=document.getElementById('fhint');
    var hintDefault=hint?hint.textContent:'';
    var sitems=[].slice.call(document.querySelectorAll('.friend,.testi,.wcase,ul.plain > li,.stackrow'));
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
  }
})();
</script>`;
