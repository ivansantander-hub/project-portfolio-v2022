// @ts-check
/**
 * Renderizador de la versión «Sitio icónico: Thefacebook (2004)» — MULTIPÁGINA.
 *
 * Familia «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí es SU perfil del **Thefacebook** de 2004
 * (el Facebook universitario original): cabecera azul marino con el logotipo
 * «[ thefacebook ]» en minúsculas dentro de un recuadro, barra de navegación azul
 * (Inicio, Buscar, Global, Mi perfil, Mis amigos…), y un layout SOBRIO de dos
 * columnas sobre fondo blanco: a la izquierda la foto de perfil (placeholder) y
 * los botones de acción (Añadir a amigos / Toque / Mensaje); a la derecha fichas
 * de datos con cabecera azul clara — **Información** (cuenta/estado), **Datos de
 * contacto** (web, LinkedIn, GitHub), **Información personal** («Busco», «Intereses»
 * = hobbies, «Sobre mí» = bio), **Educación y trabajo** (trayectoria) y una lista
 * sencilla de **Amigos** (miniaturas = stack). Tipografía Verdana/Lucida pequeña,
 * enlaces azules, líneas finas y el guiño «a Mark Zuckerberg production» en el pie.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * ── Qué lo distingue de la versión MySpace (misma familia «perfil de red social»)
 * MySpace 2005 es CAÓTICO y COLORIDO: fondo con patrón, barras naranja, el «Top 8»
 * ruidoso, reproductor de música, estado de ánimo y aire de HTML personalizado por
 * cada usuario. Thefacebook 2004 es lo contrario: MINIMALISTA, AZUL Y BLANCO,
 * SOBRIO — sin música, sin fondos chillones, sin personalización; solo fichas de
 * datos ordenadas con cabecera azul clara, mucho texto y poco adorno. La paleta es
 * el azul Facebook de la época (#3b5998 / #6d84b4) sobre blanco, nunca el naranja
 * de MySpace.
 *
 * Fuentes: «History of Facebook» y «Facebook» (Wikipedia). Thefacebook se lanzó el
 * 4 de febrero de 2004 en Harvard, con el nombre «Thefacebook» hasta 2005; el
 * logotipo era el wordmark en minúsculas «thefacebook» (Tahoma Bold) entre
 * corchetes, azul y blanco, y el pie llevaba «a Mark Zuckerberg production».
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/thefacebook-2004/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Paleta fija y sobria para las miniaturas de amigos (azules apagados). */
const AV_COLORS = ['#3b5998', '#6d84b4', '#4e6a9e', '#8b9dc3', '#5a7ab0', '#3f5b8c', '#7089b8', '#2f4a79'];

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

/** Un «amigo»: miniatura cuadrada azul apagado + nombre, sobria (sin adornos). */
function friend(/** @type {string} */ name, /** @type {number} */ i) {
  const color = AV_COLORS[i % AV_COLORS.length];
  return `        <li class="friend">
          <span class="fav" style="background:${color}">${esc(initials(name))}</span>
          <a class="fname" href="${url('sobre')}">${esc(name)}</a>
        </li>`;
}

/** Ficha con cabecera azul clara: el patrón visual de cada módulo de datos. */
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

/* ── Columna izquierda: foto de perfil + acciones (igual en todas las páginas) ── */

function leftColumn(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <div class="col left">

    <div class="photo">
      <div class="avatar">${esc(initials(p.profile.name))}</div>
    </div>

    <div class="actions">
      <a href="#" data-add="1" class="act">Añadir a amigos</a>
      <a href="#" data-poke="1" class="act">Dar un toque</a>
      <a href="${url('contacto')}" class="act">Enviar mensaje</a>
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

/* ── Columna ancha: contenido de la portada (fichas de datos) ─────────────────── */

function homeWide(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const info = dataRows([
    { k: 'Cuenta', v: esc(p.profile.name) },
    { k: 'Estado', v: 'Activo' },
    { k: 'Cargo', v: esc(p.profile.roleFull) },
    { k: 'Ubicación', v: esc(p.profile.locationShort) },
    { k: 'Redes', v: esc(p.facts[2].v) },
    { k: 'Ahora', v: esc(p.facts[0].v) },
  ]);

  const contact = dataRows([
    { k: 'Sitio web', v: `<a href="${esc(p.links.site)}">ivansantander.com</a>` },
    { k: 'LinkedIn', v: `<a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">in/ivan-santander</a>` },
    { k: 'GitHub', v: `<a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">ivansantander-hub</a>` },
  ]);

  const personal = dataRows([
    { k: 'Busco', v: esc(p.copy.contactBody) },
    { k: 'Intereses', v: esc(p.hobbies.map(h => h.title).join(', ')) },
    { k: 'Sobre mí', v: esc(p.profile.lead) },
  ]);

  const work = `        <ul class="plain">
${p.experience.map(j => `          <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n')}
        </ul>`;

  // Amigos: los ítems del stack como una lista sencilla de miniaturas.
  const allFriends = p.stackGroups.flatMap(g => g.items);
  const friends = allFriends.map((it, i) => friend(it, i)).join('\n');

  return `  <div class="col right">

    <h1 class="pname">${esc(p.profile.name)}</h1>
    <p class="psub">${esc(p.profile.roleShort)}</p>

${box('Información', info)}

${box('Datos de contacto', contact)}

${box('Información personal', personal)}

${box('Educación y trabajo', work)}

${box(`Amigos <span class="count">${esc(String(allFriends.length))}</span>`, `        <p class="hint" id="fhint">Herramientas y tecnologías con las que trabaja a diario.</p>
        <ul class="friends" id="friends">
${friends}
        </ul>`, 'friends')}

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
          <a href="#" data-add="1" class="act">Añadir a amigos</a>
          <a href="#" data-poke="1" class="act">Dar un toque</a>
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
    <a class="logo" href="${url('')}">[ thefacebook ]</a>
    <form class="search" role="search" onsubmit="return false">
      <input type="text" placeholder="Buscar" aria-label="Buscar en Thefacebook">
      <button type="submit">Buscar</button>
    </form>
  </div>

  <div class="navbar">
${menu}
    <span class="navextra"><a href="${url('')}">Global</a> | <a href="${url('')}">Mi perfil</a> | <a href="${url('sobre')}">Mis amigos</a> | <a href="${url('sobre')}">Cuenta</a> | <a href="/">Salir</a></span>
  </div>

  <div class="page">
${leftColumn(p)}
${wide}
  </div>

  <div class="foot">
    <p class="prod">a Mark Zuckerberg production</p>
    <p><b>Versión «sitio icónico: Thefacebook (2004)».</b> Thefacebook se lanzó el 4 de febrero
    de 2004 en Harvard y llevó ese nombre &mdash;con el wordmark en minúsculas «thefacebook» entre
    corchetes&mdash; hasta 2005. Era azul y blanco, minimalista y sobrio: fichas de datos ordenadas,
    mucho texto y poco adorno, al revés del MySpace de la época. Aquí el contenido es el portafolio
    de ${esc(p.profile.name)}, montado dentro de ese diseño. Fuente: «History of Facebook» (Wikipedia).</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual:
    <a href="/">ivansantander.com</a> &middot; <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    &middot; <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
  </div>

</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'thefacebook-2004',
  title: 'Thefacebook 2004 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const section = (/** @type {string} */ inner) => `  <div class="col right">
    <h1 class="pname">${name}</h1>
    <p class="psub">${esc(p.profile.roleShort)}</p>
${inner}
  </div>`;
    return [
      { path: '', title: `${name} — Thefacebook (2004)`, body: chrome(p, '', homeWide(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Thefacebook 2004)`, body: chrome(p, 'trabajo', section(trabajoMain(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (Thefacebook 2004)`, body: chrome(p, 'sobre', section(sobreMain(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (Thefacebook 2004)`, body: chrome(p, 'proyectos', section(proyectosMain(p))) },
      { path: 'contacto', title: `Contacto — ${name} (Thefacebook 2004)`, body: chrome(p, 'contacto', section(contactoMain(p))) },
    ];
  },
};

/* ── Estilo (igual en todas las páginas) ───────────────────────────────────────
   Azul Facebook de 2004 (#3b5998 / #6d84b4) sobre blanco. Sobrio y minimalista:
   fichas con cabecera azul clara, líneas finas, Verdana/Lucida pequeña. */

const STYLE = `<style>
/* ── /versions/thefacebook-2004/ — perfil de Thefacebook (2004), multipágina ────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  --fbblue:#3b5998; --fbmed:#6d84b4; --fblight:#d8dfea; --fbpale:#eceff5;
  --fbline:#b7c0d4; --fbtext:#333333; --fbgray:#f7f7f7;
}
*{box-sizing:border-box}
body{margin:0;color:var(--fbtext);line-height:1.45;font-size:11px;
  font-family:"Lucida Grande",Verdana,Tahoma,Geneva,Arial,sans-serif;
  background:var(--fbgray)}
a{color:var(--fbblue);text-decoration:none}
a:hover{text-decoration:underline}
.skin{max-width:760px;margin:0 auto;background:#ffffff;border:1px solid var(--fbline);border-top:0}

/* ── cabecera azul marino con el logotipo entre corchetes ─────────────────────── */
.topbar{background:var(--fbblue);padding:7px 12px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.logo{font-family:Tahoma,Verdana,Arial,sans-serif;font-weight:700;font-size:18px;color:#ffffff;
  letter-spacing:-.3px;text-decoration:none}
.logo:hover{text-decoration:none}
.search{margin-left:auto;display:flex;align-items:center;gap:0}
.search input{font:inherit;font-size:11px;border:1px solid #2b4474;padding:3px 6px;width:130px;background:#fff;color:#333}
.search button{font:inherit;font-size:11px;font-weight:700;color:#fff;background:var(--fbmed);
  border:1px solid #2b4474;border-left:0;padding:3px 9px;cursor:pointer}
.search button:hover{background:#5a7099}

/* ── barra de navegación azul media ───────────────────────────────────────────── */
.navbar{background:var(--fbmed);border-top:1px solid #8ea0c6;border-bottom:1px solid #2b4474;
  padding:0 8px;display:flex;align-items:center;gap:0;flex-wrap:wrap}
.navbar a{color:#fff;font-weight:700;padding:5px 11px;border-right:1px solid rgba(255,255,255,.18)}
.navbar a:hover{background:rgba(255,255,255,.18);text-decoration:none}
.navbar a.on{background:#fff;color:var(--fbblue)}
.navextra{margin-left:auto;color:#dde3f0;font-size:10px;padding:5px 6px}
.navextra a{color:inherit;text-decoration:none}
.navextra a:hover{color:#fff;text-decoration:underline}

/* ── dos columnas sobre fondo blanco ──────────────────────────────────────────── */
.page{display:flex;gap:14px;padding:14px;align-items:flex-start;background:#fff}
.col.left{flex:0 0 150px;max-width:150px}
.col.right{flex:1 1 auto;min-width:0}

/* ── foto de perfil (placeholder sobrio) ─────────────────────────────────────── */
.photo{border:1px solid var(--fbline);padding:4px;background:#fff;margin-bottom:8px}
.avatar{width:100%;aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;
  font-size:46px;font-weight:700;color:#fff;background:linear-gradient(160deg,#6d84b4,#3b5998);
  font-family:Tahoma,Verdana,Arial,sans-serif;letter-spacing:2px}

/* ── botones de acción (sobrios, tipo enlace) ─────────────────────────────────── */
.actions{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}
.act{display:block;background:var(--fbpale);border:1px solid var(--fbline);color:var(--fbblue);
  font-weight:700;padding:4px 8px;text-align:center}
.act:hover{background:var(--fblight);text-decoration:none}
.actions.wide{flex-direction:row;flex-wrap:wrap}
.actions.wide .act{flex:1 1 auto;min-width:160px}

/* ── fichas de datos con cabecera azul clara ──────────────────────────────────── */
.fbox{border:1px solid var(--fbline);margin-bottom:12px;background:#fff}
.fhead{background:var(--fblight);color:var(--fbblue);font-weight:700;font-size:11px;
  padding:4px 8px;border-bottom:1px solid var(--fbline)}
.fhead .count{float:right;font-weight:400;color:#56699a}
.fbody{padding:8px 9px}
.fbody p{margin:0 0 7px}
.fbody p:last-child{margin-bottom:0}
.col.left .fbody{padding:7px 8px}

/* nombre y cargo del perfil */
.pname{font-family:Tahoma,Verdana,Arial,sans-serif;font-size:18px;color:var(--fbblue);
  font-weight:700;margin:0 0 1px;line-height:1.2}
.psub{color:#777;margin:0 0 12px;font-size:11px}

/* tabla de ficha (etiqueta | valor) */
.dtable{width:100%;border-collapse:collapse}
.dtable th{color:var(--fbblue);text-align:left;vertical-align:top;font-weight:700;
  white-space:nowrap;width:1%;padding:3px 10px 3px 0}
.dtable td{vertical-align:top;padding:3px 0;border-bottom:1px solid var(--fbpale);color:#444}
.dtable tr:last-child td,.dtable tr:last-child th{border-bottom:0}
.dtable a{text-decoration:underline}

/* enlaces de la columna izquierda */
.links{list-style:none;margin:0;padding:0}
.links li{padding:3px 0;border-bottom:1px solid var(--fbpale)}
.links li:last-child{border-bottom:0}

/* amigos: lista sencilla de miniaturas (mucho más sobria que el Top 8 de MySpace) */
.hint{color:#777;font-size:10px;margin:0 0 9px}
.friends{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:9px}
.friend{text-align:center}
.fav{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:1/1;
  font-size:15px;font-weight:700;color:#fff;border:1px solid var(--fbline);
  font-family:Tahoma,Verdana,Arial,sans-serif}
.fname{display:block;margin-top:3px;font-size:10px;line-height:1.2;color:var(--fbblue)}

/* ── secciones (trabajo / sobre / proyectos / contacto) ───────────────────────── */
.lead{color:#555;margin:0 0 10px}
.wcase{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--fbpale)}
.wcase:first-of-type{border-top:0}
.shotcell{flex:0 0 160px;text-align:center}
.shot{width:150px;height:112px;object-fit:cover;object-position:top center;border:1px solid var(--fbline)}
.phones{display:inline-flex;gap:3px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:42px;height:88px}
.wbody{flex:1 1 auto;min-width:0}
.cname{font-size:13px;font-weight:700;color:var(--fbblue);margin:0 0 1px}
.cmeta{color:#888;font-size:10px;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}
.tags{margin-top:6px}
.tag{display:inline-block;font-size:10px;font-weight:700;color:var(--fbblue);background:var(--fbpale);
  border:1px solid var(--fbline);padding:0 7px;margin:1px}
ul.plain{list-style:none;padding:0;margin:0}
ul.plain li{padding:5px 0;border-bottom:1px solid var(--fbpale)}
ul.plain li:last-child{border-bottom:0}
ul.plain li b{color:var(--fbblue)}
ul.plain .r{font-weight:700;color:#333}
ul.plain .t{color:#888}
.stackrow{margin:0 0 7px}
.stackrow b{color:var(--fbblue)}
.loc{color:#777;margin-top:10px}

/* ── pie ──────────────────────────────────────────────────────────────────────── */
.foot{background:var(--fbpale);border-top:1px solid var(--fbline);padding:12px 14px;color:#667;
  font-size:10px;line-height:1.6}
.foot .prod{font-family:Tahoma,Verdana,Arial,sans-serif;font-style:italic;color:#56699a;
  margin:0 0 8px;font-size:11px}
.foot b{color:#334}
.foot a{text-decoration:underline}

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
  // «Añadir a amigos»: gesto funcional sin navegar.
  document.querySelectorAll('a[data-add]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault();
      if(a.dataset.sent) return;
      a.dataset.sent='1';
      a.textContent='Solicitud enviada \\u2713';
    });
  });

  // «Dar un toque» (poke): guiño clásico de Thefacebook.
  document.querySelectorAll('a[data-poke]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault();
      if(a.dataset.poked) return;
      a.dataset.poked='1';
      a.textContent='Le has dado un toque \\u270b';
    });
  });

  // Búsqueda: filtra en vivo el contenido de la página (amigos en la portada;
  // casos, trayectoria, stack y listas en las secciones), no solo la portada.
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
  }
})();
</script>`;
