// @ts-check
/**
 * Renderizador de la versión «Sitio icónico: hi5 (~2006)» — MULTIPÁGINA.
 *
 * Familia «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí es SU perfil de **hi5** de ~2006 —la red
 * social que reinó en Latinoamérica a mediados de los 2000—: cabecera blanca con
 * el logotipo «hi5» —«hi» en AZUL y el «5» en AMARILLO/NARANJA dentro de una
 * pastilla, con una ESTRELLITA al lado—, barra de navegación propia (Inicio,
 * Perfil, Amigos, Fotos, Grupos, Buscar) y un layout de dos columnas «ordenado en
 * cajas»: cajas blancas con cabecera AZUL redondeada, acentos amarillo y naranja,
 * Verdana/Arial, enlaces azules y el guiño «hi5 Networks».
 *
 * Perfil: foto (placeholder), nombre, estado/mood, datos (país = Medellín,
 * Colombia —hi5 reinó en LatAm—, «miembro desde» 2006, última conexión), un
 * **contador de visitas al perfil** (localStorage, el clásico de la época), las
 * secciones **Sobre mí** e **Intereses**, un bloque de **Amigos** con conteo
 * grande y miniaturas (el stack), y un **libro de visitas** con comentarios (cada
 * empresa de la trayectoria deja una firma). Sub-páginas con el mismo chrome hi5.
 *
 * ── Qué lo distingue de las otras versiones de «perfil de red social»
 * MySpace 2005 es CAÓTICO y oscuro (fondo con patrón azul, HTML personalizado,
 * reproductor). Friendster 2003 es LIMPIO y celeste, con sus Testimonials.
 * Thefacebook 2004 es SOBRIO, azul marino y blanco, puras fichas. hi5 ~2006 va
 * por otro lado: VIVO pero ORDENADO EN CAJAS, blanco con AZUL de marca y acentos
 * amarillo/naranja (el logo «hi» azul + «5» amarillo con estrella), cajas con
 * cabecera azul redondeada y un aire latino —nunca una cabecera 100% naranja, ni
 * el azul marino de Facebook, ni el caos naranja oscuro de MySpace.
 *
 * Fuentes: «Hi5» (Wikipedia; lanzado el 27 de junio de 2003 por Ramu
 * Yalamanchi; hacia 2007 segundo en tráfico solo por detrás de MySpace; «most
 * popular in Latin America»; su equipo mantenía el diseño simple para que la
 * página cargara rápido).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/hi5-2006/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Paleta fija (azules de marca + amarillos/naranjas hi5) para miniaturas y firmas. */
const AV_COLORS = ['#2e5aa8', '#f6b42b', '#2f93d6', '#f7941e', '#4a79c7', '#6ab04c', '#2e5aa8', '#f0a500'];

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

/** Un «amigo»: miniatura cuadrada de color + nombre bajo ella. */
function friend(/** @type {string} */ name, /** @type {string} */ sub, /** @type {number} */ i) {
  const color = AV_COLORS[i % AV_COLORS.length];
  return `        <li class="friend">
          <span class="fav" style="background:${color}">${esc(initials(name))}</span>
          <a class="fname" href="${url('sobre')}">${esc(name)}</a>${sub ? `
          <span class="fsub">${esc(sub)}</span>` : ''}
        </li>`;
}

/** Caja hi5: cabecera naranja redondeada + cuerpo blanco. El patrón de cada módulo. */
function box(/** @type {string} */ title, /** @type {string} */ inner, /** @type {string} */ cls) {
  return `    <div class="h5box${cls ? ' ' + cls : ''}">
      <div class="h5head">${title}</div>
      <div class="h5body">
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

/* ── Columna izquierda: foto + estado + datos + acciones + contador (igual en todas) ── */

function leftColumn(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const basics = dataRows([
    { k: 'País', v: esc(p.profile.locationShort) },
    { k: 'Estado', v: 'En línea' },
    { k: 'Miembro desde', v: '2006' },
    { k: 'Última conexión', v: 'Hoy' },
    { k: 'Ocupación', v: esc(p.profile.roleFull) },
  ]);

  return `  <div class="col left">

    <div class="photo">
      <div class="avatar">${esc(initials(p.profile.name))}</div>
    </div>

    <div class="namebar">${esc(p.profile.name)}</div>
    <p class="mood">&#9728; Estado: <b>construyendo producto</b></p>

    <div class="actions">
      <a href="#" data-add="1" class="act primary">&#10010; Agregar a amigos</a>
      <a href="${url('contacto')}" class="act">&#9993; Enviar mensaje</a>
    </div>

    <div class="h5box visits">
      <div class="h5head yellow">Visitas al perfil</div>
      <div class="h5body">
        <p class="counter"><b id="visitcount" aria-live="polite">0</b> visitas</p>
        <p class="countnote">Gracias por pasar por mi perfil :)</p>
      </div>
    </div>

${box('Datos', basics)}

    <div class="h5box">
      <div class="h5head">Enlaces</div>
      <div class="h5body">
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
  // Amigos: los ítems del stack, con la etiqueta de su grupo (herramientas = «amigos»).
  const allFriends = p.stackGroups.flatMap(g => g.items.map(it => ({ it, label: g.label })));
  const friends = allFriends.map((t, i) => friend(t.it, t.label, i)).join('\n');

  // Intereses (tabla clásica etiqueta | valor).
  const interests = [
    { k: 'En general', v: p.copy.aboutLead },
    { k: 'Herramientas', v: p.stackGroups[0].items.join(', ') },
    { k: 'Me entretiene', v: p.hobbies.map(h => h.title).join(', ') },
    { k: 'Quiero conocer', v: 'Equipos que miman su producto y gente que construye cosas que funcionan.' },
  ];
  const interestRows = interests.map(d =>
    `          <tr><th>${esc(d.k)}</th><td>${esc(d.v)}</td></tr>`).join('\n');

  // Libro de visitas: cada empresa de la trayectoria deja una firma.
  const guestbook = p.experience.map((j, i) => `        <div class="gbentry">
          <div class="gbav" style="background:${AV_COLORS[(i + 1) % AV_COLORS.length]}">${esc(initials(j.org))}</div>
          <div class="gbbody">
            <p class="gbhead"><a href="${url('sobre')}">${esc(j.org)}</a> <span class="gbdate">${esc(j.period)}</span></p>
            <p class="gbtext">${esc(j.roles[0].desc)}</p>
          </div>
        </div>`).join('\n');

  return `  <div class="col right">

    <h1 class="pname">${esc(p.profile.name)}</h1>
    <p class="psub">${esc(p.profile.roleShort)} &middot; ${esc(p.profile.locationShort)}</p>

${box('Sobre mí', `        <p>${esc(p.profile.lead)}</p>
        <p>${esc(p.copy.aboutLead)}</p>`)}

${box('Intereses', `        <table class="itable">
${interestRows}
        </table>`)}

${box(`Amigos <span class="count">${esc(String(allFriends.length))}</span>`, `        <p class="friendcount">${esc(p.profile.name)} tiene <b>${esc(String(allFriends.length))}</b> amigos.</p>
        <p class="hint" id="fhint">Herramientas y tecnologías con las que trabaja a diario.</p>
        <ul class="friends" id="friends">
${friends}
        </ul>`, 'friends')}

${box(`Libro de visitas <span class="count">${esc(String(p.experience.length))}</span>`, `        <p class="hint">Firmas de los equipos con los que ha trabajado.</p>
${guestbook}`, 'guestbook')}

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
          <a href="#" data-add="1" class="act primary">&#10010; Agregar a amigos</a>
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
    <a class="logo" href="${url('')}"><span class="hi">hi</span><span class="five">5</span><span class="star" aria-hidden="true">&#9733;</span></a>
    <span class="slogan">tu mundo, tu gente</span>
    <form class="search" role="search" onsubmit="return false">
      <input type="text" placeholder="Buscar personas" aria-label="Buscar en hi5">
      <button type="submit">Buscar</button>
    </form>
  </div>

  <div class="navbar">
${menu}
    <span class="navextra"><a href="${url('')}">Perfil</a> | <a href="${url('sobre')}">Amigos</a> | <a href="${url('trabajo')}">Fotos</a> | <a href="${url('proyectos')}">Grupos</a></span>
  </div>

  <div class="page">
${leftColumn(p)}
${wide}
  </div>

  <div class="foot">
    <p class="net">hi5 Networks</p>
    <p><b>Versión «sitio icónico: hi5 (~2006)».</b> hi5 se lanzó el 27 de junio de 2003 y hacia 2007
    era la segunda red social del mundo por tráfico, solo por detrás de MySpace; fue
    <b>enorme en Latinoamérica</b>. Su equipo mantenía el diseño simple para que la página cargara
    rápido: cajas ordenadas con cabecera de color, el estado, los amigos y el libro de visitas con
    su contador. Aquí el contenido es el portafolio de ${esc(p.profile.name)}, montado dentro de ese
    diseño. Fuente: «Hi5» (Wikipedia).</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual:
    <a href="/">ivansantander.com</a> &middot; <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    &middot; <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
  </div>

</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'hi5-2006',
  title: 'Hi5 2006 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const section = (/** @type {string} */ inner) => `  <div class="col right">
    <h1 class="pname">${name}</h1>
    <p class="psub">${esc(p.profile.roleShort)} &middot; ${esc(p.profile.locationShort)}</p>
${inner}
  </div>`;
    return [
      { path: '', title: `${name} — hi5 (2006)`, body: chrome(p, '', homeWide(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (hi5 2006)`, body: chrome(p, 'trabajo', section(trabajoMain(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (hi5 2006)`, body: chrome(p, 'sobre', section(sobreMain(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (hi5 2006)`, body: chrome(p, 'proyectos', section(proyectosMain(p))) },
      { path: 'contacto', title: `Contacto — ${name} (hi5 2006)`, body: chrome(p, 'contacto', section(contactoMain(p))) },
    ];
  },
};

/* ── Estilo (igual en todas las páginas) ───────────────────────────────────────
   Naranja/amarillo hi5 sobre blanco, con acentos azules. Vivo pero ordenado en
   cajas: cabeceras de color redondeadas, Verdana/Arial pequeña, enlaces azules. */

const STYLE = `<style>
/* ── /versions/hi5-2006/ — perfil de hi5 (~2006), multipágina ───────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  /* Azul de marca (#2e5aa8) como color primario; amarillo/naranja como acentos
     (el logo real: «hi» azul + «5» amarillo con estrella). */
  --h5orange:#f7941e; --h5orange2:#e8762a; --h5yellow:#f6b42b; --h5blue:#2f93d6;
  --h5blue2:#2e5aa8; --h5link:#1a6bb5; --h5head:#fef0dc; --h5line:#bcd3ea;
  --h5pale:#f4f8fd; --h5text:#3a3a3a; --h5soft:#f2f6fb;
}
*{box-sizing:border-box}
body{margin:0;color:var(--h5text);line-height:1.45;font-size:11px;
  font-family:Verdana,Arial,Helvetica,sans-serif;
  background:#e7eef7 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Crect width='28' height='28' fill='%23e7eef7'/%3E%3Ccircle cx='14' cy='14' r='2' fill='%232e5aa8' opacity='.16'/%3E%3C/svg%3E")}
a{color:var(--h5link);text-decoration:none}
a:hover{text-decoration:underline;color:var(--h5orange2)}
.skin{max-width:780px;margin:0 auto;background:#ffffff;border:1px solid var(--h5line);
  box-shadow:0 0 16px rgba(120,80,20,.28)}

/* ── cabecera blanca con el logotipo hi5 («hi» azul + «5» amarillo + estrella) ──── */
.topbar{background:linear-gradient(#ffffff,#eef4fb);border-bottom:3px solid var(--h5blue2);
  padding:9px 14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.logo{font-family:"Trebuchet MS",Verdana,Arial,sans-serif;font-weight:800;font-size:28px;
  color:var(--h5blue2);text-decoration:none;letter-spacing:-1px;line-height:1;white-space:nowrap}
.logo:hover{text-decoration:none}
.logo .hi{color:var(--h5blue2)}
.logo .five{display:inline-block;background:linear-gradient(var(--h5yellow),var(--h5orange));color:#fff;
  border-radius:7px;padding:0 7px;margin-left:2px;box-shadow:0 1px 0 #c96f00}
.logo .star{color:var(--h5yellow);font-size:15px;vertical-align:super;margin-left:2px;
  text-shadow:0 1px 0 rgba(200,120,0,.35)}
.slogan{color:var(--h5blue2);font-style:italic;font-size:11px}
.search{margin-left:auto;display:flex;align-items:center;gap:0}
.search input{font:inherit;font-size:11px;border:1px solid var(--h5line);padding:3px 6px;width:120px;
  background:#fff;color:#444;border-radius:3px 0 0 3px}
.search button{font:inherit;font-size:11px;font-weight:700;color:#fff;background:var(--h5blue2);
  border:1px solid #244b86;border-left:0;padding:3px 10px;cursor:pointer;border-radius:0 3px 3px 0}
.search button:hover{background:#244b86}

/* ── barra de navegación azul ─────────────────────────────────────────────────── */
.navbar{background:linear-gradient(var(--h5blue2),#244b86);border-bottom:1px solid #1f4680;
  padding:0 8px;display:flex;align-items:center;gap:0;flex-wrap:wrap}
.navbar a{color:#fff;font-weight:700;padding:5px 12px;border-right:1px solid rgba(255,255,255,.3)}
.navbar a:hover{background:rgba(255,255,255,.25);text-decoration:none}
.navbar a.on{background:#fff;color:var(--h5blue2)}
.navextra{margin-left:auto;color:#dbe6f6;font-size:10px;padding:5px 8px}
.navextra a{color:inherit;text-decoration:none}
.navextra a:hover{color:#fff;text-decoration:underline}

/* ── dos columnas sobre fondo cálido muy claro ────────────────────────────────── */
.page{display:flex;gap:14px;padding:14px;align-items:flex-start;background:var(--h5soft)}
.col.left{flex:0 0 184px;max-width:184px}
.col.right{flex:1 1 auto;min-width:0}

/* ── foto de perfil (placeholder) ─────────────────────────────────────────────── */
.photo{border:1px solid var(--h5line);padding:5px;background:#fff;margin-bottom:8px;border-radius:6px}
.avatar{width:100%;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;
  font-size:52px;font-weight:800;color:#fff;background:linear-gradient(150deg,#f6b42b,#f7941e);
  font-family:"Trebuchet MS",Verdana,Arial,sans-serif;letter-spacing:2px;border-radius:4px}
.namebar{font-family:"Trebuchet MS",Verdana,Arial,sans-serif;font-size:16px;font-weight:800;
  color:var(--h5blue2);line-height:1.2;margin-bottom:2px}
.mood{margin:0 0 9px;color:#6a6a6a}
.mood b{color:var(--h5orange2)}

/* ── botones de acción ────────────────────────────────────────────────────────── */
.actions{display:flex;flex-direction:column;gap:5px;margin-bottom:10px}
.act{display:block;background:var(--h5pale);border:1px solid var(--h5line);color:var(--h5link);
  font-weight:700;padding:5px 8px;text-align:center;border-radius:4px}
.act:hover{background:var(--h5head);text-decoration:none}
.act.primary{background:linear-gradient(var(--h5yellow),var(--h5orange));color:#fff;border-color:#c96f00}
.act.primary:hover{background:linear-gradient(#f6b42b,var(--h5orange2));color:#fff}
.actions.wide{flex-direction:row;flex-wrap:wrap}
.actions.wide .act{flex:1 1 auto;min-width:160px}

/* ── cajas con cabecera de color redondeada ───────────────────────────────────── */
.h5box{border:1px solid var(--h5line);margin-bottom:12px;background:#fff;border-radius:7px;overflow:hidden}
.h5head{background:linear-gradient(var(--h5blue2),#244b86);color:#fff;font-weight:700;font-size:11px;
  padding:5px 10px;font-family:"Trebuchet MS",Verdana,Arial,sans-serif}
.h5head.yellow{background:linear-gradient(var(--h5yellow),#eaa017)}
.h5head .count{float:right;font-weight:700;color:var(--h5blue2);background:#fff;border-radius:9px;
  padding:0 8px;font-size:10px}
.h5body{padding:8px 10px}
.h5body p{margin:0 0 7px}
.h5body p:last-child{margin-bottom:0}
.col.left .h5body{padding:7px 9px}

/* nombre y cargo del perfil */
.pname{font-family:"Trebuchet MS",Verdana,Arial,sans-serif;font-size:20px;color:var(--h5blue2);
  font-weight:800;margin:0 0 1px;line-height:1.2}
.psub{color:#7a7266;margin:0 0 12px;font-size:11px}

/* contador de visitas */
.visits .h5body{background:var(--h5pale);text-align:center}
.counter{margin:0 0 2px;color:#555;font-size:12px}
.counter b{color:var(--h5blue2);font-size:18px;font-family:"Trebuchet MS",Verdana,Arial,sans-serif}
.countnote{margin:0;color:#998f80;font-size:9px}

/* tabla de ficha (etiqueta | valor) */
.dtable,.itable{width:100%;border-collapse:collapse}
.dtable th,.itable th{color:var(--h5blue2);text-align:left;vertical-align:top;font-weight:700;
  white-space:nowrap;width:1%;padding:3px 10px 3px 0}
.dtable td,.itable td{vertical-align:top;padding:3px 0;border-bottom:1px solid var(--h5pale);color:#4a4a4a}
.dtable tr:last-child td,.dtable tr:last-child th{border-bottom:0}
.itable th{white-space:normal;width:32%;padding-right:8px}

/* enlaces de la columna izquierda */
.links{list-style:none;margin:0;padding:0}
.links li{padding:3px 0;border-bottom:1px solid var(--h5pale)}
.links li:last-child{border-bottom:0}

/* amigos: miniaturas */
.friendcount{color:#555;margin:0 0 4px}
.friendcount b{color:var(--h5blue2);font-size:14px}
.hint{color:#8a8072;font-size:10px;margin:0 0 9px}
.friends{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:9px}
.friend{text-align:center}
.fav{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:1/1;
  font-size:15px;font-weight:800;color:#fff;border:2px solid #fff;outline:1px solid var(--h5line);
  border-radius:5px;font-family:"Trebuchet MS",Verdana,Arial,sans-serif}
.friend:hover .fav{outline-color:var(--h5orange);filter:brightness(1.07)}
.fname{display:block;margin-top:3px;font-size:10px;line-height:1.2;color:var(--h5link);font-weight:700}
.fsub{display:block;color:#a79a86;font-size:9px}

/* libro de visitas */
.gbentry{display:flex;gap:10px;padding:9px 0;border-top:1px solid var(--h5pale)}
.gbentry:first-of-type{border-top:0}
.gbav{flex:0 0 42px;width:42px;height:42px;display:flex;align-items:center;justify-content:center;
  font-size:15px;font-weight:800;color:#fff;border:2px solid #fff;outline:1px solid var(--h5line);
  border-radius:5px;font-family:"Trebuchet MS",Verdana,Arial,sans-serif}
.gbbody{flex:1 1 auto;min-width:0}
.gbhead{margin:0 0 3px}
.gbhead a{font-weight:700;color:var(--h5link)}
.gbdate{color:#a79a86;font-size:10px;margin-left:6px}
.gbtext{margin:0;color:#4a4a4a}

/* ── secciones (trabajo / sobre / proyectos / contacto) ───────────────────────── */
.lead{color:#6a6256;margin:0 0 10px}
.wcase{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--h5pale)}
.wcase:first-of-type{border-top:0}
.shotcell{flex:0 0 160px;text-align:center}
.shot{width:150px;height:112px;object-fit:cover;object-position:top center;border:2px solid #fff;
  outline:1px solid var(--h5line);border-radius:4px}
.phones{display:inline-flex;gap:3px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:42px;height:88px;border-width:1px}
.wbody{flex:1 1 auto;min-width:0}
.cname{font-size:13px;font-weight:700;color:var(--h5blue2);margin:0 0 1px}
.cmeta{color:#9a9080;font-size:10px;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}
.tags{margin-top:6px}
.tag{display:inline-block;font-size:10px;font-weight:700;color:var(--h5orange2);background:var(--h5head);
  border:1px solid var(--h5line);padding:0 7px;margin:1px;border-radius:9px}
ul.plain{list-style:none;padding:0;margin:0}
ul.plain li{padding:5px 0;border-bottom:1px solid var(--h5pale)}
ul.plain li:last-child{border-bottom:0}
ul.plain li b{color:var(--h5blue2)}
ul.plain .r{font-weight:700;color:#333}
ul.plain .t{color:#9a9080}
.stackrow{margin:0 0 7px}
.stackrow b{color:var(--h5blue2)}
.loc{color:#8a8072;margin-top:10px}

/* ── pie ──────────────────────────────────────────────────────────────────────── */
.foot{background:var(--h5pale);border-top:1px solid var(--h5line);padding:12px 14px;color:#7a7266;
  font-size:10px;line-height:1.6}
.foot .net{font-family:"Trebuchet MS",Verdana,Arial,sans-serif;font-weight:800;color:var(--h5blue2);
  margin:0 0 8px;font-size:13px;letter-spacing:-.3px}
.foot b{color:#5a5248}
.foot a{text-decoration:underline}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:640px){
  .page{flex-direction:column}
  .col.left{flex:none;max-width:none;width:100%}
  .photo{max-width:184px}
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
  // «Agregar a amigos»: gesto funcional sin navegar.
  document.querySelectorAll('a[data-add]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault();
      if(a.dataset.sent) return;
      a.dataset.sent='1';
      a.textContent='Solicitud enviada \\u2713';
    });
  });

  // Contador de visitas al perfil (localStorage), el clásico de la época.
  var el=document.getElementById('visitcount');
  if(el){
    var KEY='hi5-2006-visits', base=1287, n=base;
    try{
      var raw=window.localStorage.getItem(KEY);
      n = raw ? (parseInt(raw,10)||base) : base;
      n = n + 1;
      window.localStorage.setItem(KEY, String(n));
    }catch(e){ n = base + 1; }
    el.textContent = n.toLocaleString('es');
  }

  // Búsqueda «Buscar personas»: filtra en vivo el contenido de la página
  // (amigos, libro de visitas, casos, listas, stack…), no solo la portada.
  var search=document.querySelector('.search input');
  if(search){
    var hint=document.getElementById('fhint');
    var hintDefault=hint?hint.textContent:'';
    var sitems=[].slice.call(document.querySelectorAll('.friend,.gbentry,.wcase,ul.plain > li,.stackrow'));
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
