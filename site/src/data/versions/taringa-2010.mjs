// @ts-check
/**
 * Renderizador de la versión «Sitio icónico: Taringa! (~2010)» — MULTIPÁGINA.
 *
 * Familia «sitios icónicos»: el portafolio de Iván montado DENTRO del diseño
 * original de un sitio histórico. Aquí es un **post de Taringa!** de ~2010 —en su
 * época dorada, la enorme comunidad hispanoamericana de «posts» y puntos—: cabecera
 * AZUL ROYAL con el logotipo «Taringa!» blanco (la «T» y el signo «!»), buscador y menú de
 * portal (Inicio, Posts, Comunidades, Quiero, Perfil), y una página de post de dos
 * columnas: el post a la izquierda, un sidebar de portal a la derecha.
 *
 * ── Por qué Taringa NO es «otro perfil de red social»
 * Taringa no es un muro al estilo Facebook ni un perfil con «Top 8» como MySpace o
 * un libro de visitas como hi5. Es un **portal de posts de una comunidad**: lo que
 * manda es EL POST (título en grande, autor con avatar, «hace 3 años»), el cuerpo,
 * las **etiquetas**, y sobre todo el sistema de **PUNTOS** —el alma de Taringa—: el
 * botón «+ Puntos» / «Dar puntos» con su contador, «A favoritos», «Seguir»,
 * «Compartir», y los **comentarios** de otros taringueros, cada uno con «+N puntos»,
 * avatar y «Responder». Aquí:
 *   · el post = el portafolio (quién soy, el trabajo, los proyectos),
 *   · las etiquetas = el stack de herramientas,
 *   · los comentarios = la trayectoria (cada empresa deja su comentario con puntos),
 *   · el sidebar = usuario con nivel «+10 Taringuero», «Top posts» (los casos) y
 *     «Posts relacionados» (las secciones).
 * Tono de comunidad hispana ligero («taringuero», «+10», «dame puntos»), sin excederse.
 *
 * Fuentes: «Taringa!» (Wikipedia; nació en Argentina en junio de 2004 de la mano de
 * Fernando Sanz; a fines de 2006 la compraron los hermanos Hernán y Matías Botbol
 * con Alberto Nakayama por unos USD 5.000; su máximo esplendor fue ~2007-2013 —hacia
 * 2010 superaba los 4,5 millones de miembros y en 2011 llegó a decenas de millones de
 * usuarios únicos al mes—; todo el contenido lo generaban los usuarios con sus posts,
 * y los puntos diarios decidían qué subía a la portada). GENERADA desde portfolio.mjs.
 */

import { esc, shotImg } from './_shared.mjs';

const BASE = '/versions/taringa-2010/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Paleta fija de colores variados para los avatares de taringueros (no es la marca). */
const AV_COLORS = ['#6aa121', '#2f7fb8', '#d8792a', '#7a4fb3', '#2b8f6b', '#b3415a', '#8a7a1f', '#4a79c7'];

/** Punto base de cada post (contador de puntos semilla por sección). */
const POST_POINTS = { '': 342, trabajo: 198, sobre: 156, proyectos: 231, contacto: 88 };

/** «Comunidad» en la que se publicó cada post (guiño de portal). */
const POST_COMMUNITY = {
  '': 'Info', trabajo: 'Programación', sobre: 'Vida cotidiana',
  proyectos: 'Hazlo tú mismo', contacto: 'Off-topic',
};

/** Iniciales (1-2 letras) de un nombre, para el avatar cuadrado. */
function initials(/** @type {string} */ name) {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('');
}

/** Avatar cuadrado de color con iniciales. */
function avatar(/** @type {string} */ name, /** @type {number} */ i, /** @type {string} */ cls) {
  return `<span class="tgav${cls ? ' ' + cls : ''}" style="background:${AV_COLORS[i % AV_COLORS.length]}">${esc(initials(name))}</span>`;
}

/** Módulo del sidebar: cabecera azul + cuerpo blanco. El patrón de cada bloque. */
function module(/** @type {string} */ title, /** @type {string} */ inner, /** @type {string} */ cls) {
  return `    <div class="mod${cls ? ' ' + cls : ''}">
      <div class="modhead">${title}</div>
      <div class="modbody">
${inner}
      </div>
    </div>`;
}

/* ── El post: cabecera (título + autor), barra de puntos, etiquetas ───────────── */

/** Cabecera del post: título grande + fila de autor (avatar, puntos, «hace…»). */
function postHead(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ title, /** @type {string} */ community) {
  return `      <p class="postcom">en <a href="${url('')}">Comunidad ${esc(community)}</a></p>
      <h1 class="posttitle">${title}</h1>
      <div class="postby">
        ${avatar(p.profile.name, 0, 'sm')}
        <div class="postbyinfo">
          <p class="byline">por <a class="user" href="${url('')}">${esc(p.profile.name)}</a> <span class="lvl">+10</span></p>
          <p class="bymeta">hace 3 años &middot; ${esc(p.profile.locationShort)} &middot; a favoritos de muchos</p>
        </div>
      </div>`;
}

/** Barra de acciones del post: + Puntos (con contador), A favoritos, Seguir, Compartir. */
function postTools(/** @type {string} */ path) {
  const base = POST_POINTS[path] ?? 100;
  const key = `taringa-2010-pts-${path || 'home'}`;
  return `      <div class="posttools">
        <button type="button" class="pt pts" data-points data-key="${esc(key)}" data-base="${base}" aria-live="polite">
          <span class="arrow">&#9650;</span> Dar puntos <b class="ptnum">${base}</b>
        </button>
        <a href="#" class="pt" data-fav>&#9734; A favoritos</a>
        <a href="#" class="pt" data-follow>&#43; Seguir</a>
        <a href="#" class="pt" data-share>&#8599; Compartir</a>
      </div>`;
}

/** Fila de etiquetas del post (Taringa pone tags abajo del cuerpo). */
function tagsRow(/** @type {string[]} */ tags) {
  return `      <div class="tags">
        <span class="tagslabel">Etiquetas:</span>
${tags.map(t => `        <a href="#" class="tag" data-tag>${esc(t)}</a>`).join('\n')}
      </div>`;
}

/* ── Sidebar del portal (igual en todas las páginas) ──────────────────────────── */

function sidebar(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  // Tarjeta del usuario (taringuero) con nivel y puntos acumulados.
  const userCard = `        <div class="usercard">
          ${avatar(p.profile.name, 0, 'big')}
          <p class="username"><a class="user" href="${url('')}">${esc(p.profile.name)}</a></p>
          <p class="userrole">${esc(p.profile.roleShort)}</p>
          <p class="userbadge"><span class="lvl">+10</span> Taringuero GOLD</p>
          <ul class="userstats">
            <li><b>12.480</b><span>puntos</span></li>
            <li><b>${esc(String(p.cases.length + p.projects.length))}</b><span>posts</span></li>
            <li><b>2007</b><span>desde</span></li>
          </ul>
          <a href="#" class="followbtn" data-follow>&#43; Seguir</a>
        </div>
        <ul class="userlinks">
          <li><a href="${url('trabajo')}">Ver sus posts de Trabajo</a></li>
          <li><a href="${url('proyectos')}">Ver sus Proyectos</a></li>
          <li><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>`;

  // Posts relacionados: las secciones del portafolio.
  const related = NAV.filter(n => n.path !== '').map(n =>
    `        <li><a href="${url(n.path)}">${esc(n.label)}</a></li>`).join('\n');

  // Top posts: los casos de trabajo, con sus puntos (como ranking de portada).
  const topPosts = p.cases.map((c, i) => `        <li class="toppost">
          <span class="rank">${i + 1}</span>
          <a class="tplink" href="${url('trabajo')}">${esc(c.name)}</a>
          <span class="tppts">+${(p.cases.length - i) * 97 + 213}</span>
        </li>`).join('\n');

  return `  <aside class="col side">
${module('Usuario', userCard, 'user')}
${module('Posts relacionados', `        <ul class="rellist">
${related}
        </ul>`)}
${module('Top posts del mes', `        <ul class="toplist">
${topPosts}
        </ul>`, 'top')}
    <p class="sidenote">Los puntos deciden qué sube a la portada. Si te sirvió, dale puntos :)</p>
  </aside>`;
}

/* ── Comentarios / «shouts»: la trayectoria como taringueros que comentan ─────── */

function commentsBlock(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = p.experience.map((j, i) => {
    const pts = (p.experience.length - i) * 13 + 9;
    return `        <li class="tgcomment">
          ${avatar(j.org, i + 1)}
          <div class="cbody">
            <p class="chead"><a class="user" href="${url('sobre')}">${esc(j.org)}</a>
              <span class="cmeta">hace un tiempo &middot; ${esc(j.period)}</span>
              <span class="cpts">+${pts} puntos</span></p>
            <p class="ctext">${esc(j.roles[0].desc)}</p>
            <p class="cactions"><a href="#" data-reply>Responder</a> &middot; <a href="#" data-cpoint>Dar puntos</a></p>
          </div>
        </li>`;
  }).join('\n');

  return `      <div class="comments" id="comments">
        <h2 class="commentstitle">${esc(String(p.experience.length))} comentarios</h2>
        <p class="hint" id="chint">Firmas de los equipos con los que ha trabajado. Cada uno dejó sus puntos.</p>
        <ul class="commentlist">
${items}
        </ul>
      </div>`;
}

/* ── Cuerpo del post por página ───────────────────────────────────────────────── */

/** Un bloque con subtítulo azul (dentro del cuerpo del post). */
function sub(/** @type {string} */ title, /** @type {string} */ inner) {
  return `      <h2 class="psub">${title}</h2>
${inner}`;
}

function homeBody(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const interests = [
    { k: 'En general', v: p.copy.aboutLead },
    { k: 'Herramientas', v: p.stackGroups[0].items.join(', ') },
    { k: 'Me entretiene', v: p.hobbies.map(h => h.title).join(', ') },
    { k: 'Busco', v: 'Equipos que miman su producto y gente que construye cosas que funcionan.' },
  ];
  const rows = interests.map(d =>
    `          <tr><th>${esc(d.k)}</th><td>${esc(d.v)}</td></tr>`).join('\n');
  const tags = p.stackGroups.flatMap(g => g.items);

  return `      <div class="postbody">
        <p class="lead">${esc(p.profile.lead)}</p>
        <p>${esc(p.copy.aboutLead)}</p>
${sub('A qué le presto atención', `        <table class="itable">
${rows}
        </table>`)}
      </div>
${tagsRow(tags)}
${commentsBlock(p)}`;
}

function trabajoBody(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const cases = p.cases.map(c => `        <div class="wcase">
          <div class="shotcell">${shotImg(c.media)}</div>
          <div class="wbody">
            <p class="cname">${esc(c.name)}</p>
            <p class="cmeta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="tags inline">${c.stack.map(s => `<a href="#" class="tag" data-tag>${esc(s)}</a>`).join(' ')}</p>${c.link ? `
            <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">Visitar ${esc(c.link.label)} &raquo;</a></p>` : ''}
          </div>
        </div>`).join('\n');
  return `      <div class="postbody">
        <p class="lead">${esc(p.copy.casesIntro)}</p>
${cases}
      </div>
${tagsRow(p.stackGroups[0].items)}`;
}

function sobreBody(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const numbers = p.numbers.map(n =>
    `          <li><b>${esc(n.value)}</b> &mdash; ${esc(n.label)}</li>`).join('\n');
  const experience = p.experience.map(j => `          <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> ${esc(r.desc)}`).join('') + `</li>`).join('\n');
  const ways = p.waysOfWorking.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n');
  const lead = p.leadership.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n');
  const stack = p.stackGroups.map(g =>
    `        <p class="stackrow"><b>${esc(g.label)}:</b> ${g.items.map(x => `<a href="#" class="tag" data-tag>${esc(x)}</a>`).join(' ')}</p>`).join('\n');
  const hobbies = p.hobbies.map(h => `          <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n');

  return `      <div class="postbody">
        <p class="lead">${esc(p.copy.aboutLead)}</p>
${sub(esc(p.copy.numbersTitle), `        <ul class="plain">
${numbers}
        </ul>`)}
${sub(esc(p.copy.experienceTitle), `        <ul class="plain">
${experience}
        </ul>`)}
${sub(esc(p.copy.waysTitle), `        <ul class="plain">
${ways}
        </ul>`)}
${sub(esc(p.copy.leadershipTitle), `        <ul class="plain">
${lead}
        </ul>`)}
${sub(esc(p.copy.stackTitle), stack)}
${sub(esc(p.copy.hobbiesTitle), `        <ul class="plain">
${hobbies}
        </ul>`)}
      </div>
${tagsRow(p.stackGroups.flatMap(g => g.items))}`;
}

function proyectosBody(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = p.projects.map(pr =>
    `          <li><b>${esc(pr.title)}</b><br><span class="t">${esc(pr.note)}</span></li>`).join('\n');
  return `      <div class="postbody">
        <p class="lead">${esc(p.copy.projectsIntro)}</p>
        <ul class="plain">
${items}
        </ul>
      </div>
${tagsRow(['proyectos', 'IA', '3D', 'web', 'hazlo-tú-mismo'])}`;
}

function contactoBody(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `      <div class="postbody">
        <p class="lead">${esc(p.copy.contactBody)}</p>
        <div class="posttools wide">
          <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" class="pt">Escríbeme en LinkedIn</a>
          <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" class="pt">Mira mi GitHub</a>
          <a href="#" class="pt" data-follow>&#43; Seguir</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>
      </div>
${tagsRow(['contacto', 'arquitectura', 'liderazgo-técnico']).replace(/href="#" class="tag" data-tag/g, `href="${url('sobre')}" class="tag"`)}`;
}

/* ── Chrome (cabecera + navegación + post + sidebar + pie) ─────────────────────── */

/** Arma la columna del post completa (cabecera + puntos + cuerpo). */
function postColumn(/** @type {string} */ path, /** @type {string} */ head, /** @type {string} */ body) {
  return `  <div class="col main">
    <article class="post">
${head}
${postTools(path)}
${body}
    </article>
  </div>`;
}

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ mainCol) {
  const menu = NAV.map(n =>
    `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
  return STYLE +
`<div class="skin">

  <div class="topbar">
    <a class="logo" href="${url('')}">Taringa<span class="bang">!</span></a>
    <form class="search" role="search" onsubmit="return false">
      <input type="text" placeholder="Buscar en Taringa!" aria-label="Buscar en Taringa">
      <button type="submit">Buscar</button>
    </form>
    <a class="newpost" href="${url('trabajo')}">+ Nuevo post</a>
  </div>

  <div class="navbar">
${menu}
    <span class="navextra"><a href="${url('trabajo')}">Posts</a> | <a href="${url('proyectos')}">Comunidades</a> | <a href="${url('sobre')}">Quiero</a> | <a href="${url('')}">Perfil</a></span>
  </div>

  <div class="page">
${mainCol}
${sidebar(p)}
  </div>

  <div class="foot">
    <p class="net">Taringa<span class="bang">!</span> <span class="slogan">Inteligencia colectiva</span></p>
    <p><b>Versión «sitio icónico: Taringa! (~2010)».</b> Taringa! nació en Argentina en junio de 2004
    (Fernando Sanz) y a fines de 2006 la compraron los hermanos Hernán y Matías Botbol con Alberto
    Nakayama por unos USD&nbsp;5.000. Su máximo esplendor fue hacia <b>2007&ndash;2013</b>: un portal de
    <b>posts</b> hechos por los propios usuarios, donde los <b>puntos</b> diarios decidían qué subía a la
    portada; hacia 2010 superaba los 4,5&nbsp;millones de miembros y fue <b>gigante en Argentina y
    Latinoamérica</b>. Aquí el contenido es el portafolio de ${esc(p.profile.name)}, publicado como un post.
    Fuente: «Taringa!» (Wikipedia).</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual:
    <a href="/">ivansantander.com</a> &middot; <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    &middot; <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
  </div>

</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'taringa-2010',
  title: 'Taringa! 2010 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const page = (/** @type {string} */ path, /** @type {string} */ title, /** @type {string} */ body) =>
      postColumn(path, postHead(p, title, POST_COMMUNITY[path] ?? 'Info'), body);
    return [
      { path: '', title: `${name} — Taringa! (2010)`,
        body: chrome(p, '', page('', `&iexcl;Hola! Soy ${name}, ${esc(p.profile.roleShort)}`, homeBody(p))) },
      { path: 'trabajo', title: `Trabajo — ${name} (Taringa! 2010)`,
        body: chrome(p, 'trabajo', page('trabajo', esc(p.copy.casesTitle), trabajoBody(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (Taringa! 2010)`,
        body: chrome(p, 'sobre', page('sobre', `${esc(p.copy.aboutTitle)}: ${esc(p.copy.aboutHeading)}`, sobreBody(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (Taringa! 2010)`,
        body: chrome(p, 'proyectos', page('proyectos', esc(p.copy.projectsTitle), proyectosBody(p))) },
      { path: 'contacto', title: `Contacto — ${name} (Taringa! 2010)`,
        body: chrome(p, 'contacto', page('contacto', `${esc(p.copy.contactTitle)} — ${esc(p.copy.contactHeading)}`, contactoBody(p))) },
    ];
  },
};

/* ── Estilo (igual en todas las páginas) ───────────────────────────────────────
   Azul royal de Taringa sobre fondo gris claro, cajas blancas con cabecera azul,
   enlaces azules, Arial/Tahoma. El post manda a la izquierda; sidebar a la derecha. */

const STYLE = `<style>
/* ── /versions/taringa-2010/ — el portafolio como un post de Taringa! (~2010) ───
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  /* Azul royal de Taringa! (logo «TARINGA!» blanco sobre rectángulo azul). Los
     nombres --tg-green* son internos: aquí llevan la paleta AZUL de la marca. */
  --tg-green:#2456b8; --tg-green-d:#16397d; --tg-green-dd:#0f2f6b; --tg-head:#3568d6;
  --tg-link:#15659e; --tg-link-h:#0f4c78; --tg-text:#3a3a3a; --tg-muted:#888d96;
  --tg-line:#d6ddea; --tg-soft:#f2f5fc; --tg-pale:#eef2fb; --tg-bg:#e4e8f0;
  --tg-pts:#1f4fb0; --tg-orange:#e0792a;
}
*{box-sizing:border-box}
body{margin:0;color:var(--tg-text);line-height:1.45;font-size:12px;
  font-family:Arial,Tahoma,Verdana,Helvetica,sans-serif;background:var(--tg-bg)}
a{color:var(--tg-link);text-decoration:none}
a:hover{text-decoration:underline;color:var(--tg-link-h)}
.skin{max-width:900px;margin:0 auto;background:#fff;border:1px solid #c7cdbd;
  box-shadow:0 0 16px rgba(60,80,30,.22)}

/* ── cabecera azul royal con el logotipo Taringa! ─────────────────────────────── */
.topbar{background:linear-gradient(var(--tg-head),var(--tg-green));border-bottom:3px solid var(--tg-green-dd);
  padding:9px 14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.logo{font-family:"Trebuchet MS",Arial,sans-serif;font-weight:800;font-size:26px;color:#fff;
  text-decoration:none;letter-spacing:-.5px;line-height:1;text-shadow:0 1px 0 rgba(0,0,0,.18)}
.logo:hover{text-decoration:none}
.logo .bang{color:#fff;margin-left:1px}
.bang{color:var(--tg-green)}
.search{margin-left:4px;display:flex;align-items:center;gap:0;flex:1 1 220px;max-width:360px}
.search input{font:inherit;font-size:12px;border:1px solid var(--tg-green-dd);border-right:0;
  padding:4px 8px;flex:1 1 auto;min-width:0;background:#fff;color:#444;border-radius:4px 0 0 4px}
.search button{font:inherit;font-size:12px;font-weight:700;color:var(--tg-green-dd);background:#eef2fb;
  border:1px solid var(--tg-green-dd);padding:4px 12px;cursor:pointer;border-radius:0 4px 4px 0}
.search button:hover{background:#fff}
.newpost{margin-left:auto;background:#fff;color:var(--tg-green-d);font-weight:700;
  border:1px solid var(--tg-green-dd);padding:4px 12px;border-radius:4px}
.newpost:hover{background:var(--tg-pale);text-decoration:none}

/* ── barra de navegación (azul oscuro) ────────────────────────────────────────── */
.navbar{background:var(--tg-green-d);border-bottom:1px solid var(--tg-green-dd);
  padding:0 8px;display:flex;align-items:center;gap:0;flex-wrap:wrap}
.navbar a{color:#dbe6fb;font-weight:700;padding:6px 13px;border-right:1px solid rgba(255,255,255,.18)}
.navbar a:hover{background:rgba(255,255,255,.14);text-decoration:none;color:#fff}
.navbar a.on{background:#fff;color:var(--tg-green-d)}
.navextra{margin-left:auto;color:#cdddf7;font-size:10px;padding:6px 8px}
.navextra a{color:#cdddf7;font-weight:700}
.navextra a:hover{color:#fff;text-decoration:underline}

/* ── cuerpo: post + sidebar ───────────────────────────────────────────────────── */
.page{display:flex;gap:14px;padding:14px;align-items:flex-start;background:var(--tg-soft)}
.col.main{flex:1 1 auto;min-width:0}
.col.side{flex:0 0 232px;max-width:232px}

/* ── el post ──────────────────────────────────────────────────────────────────── */
.post{background:#fff;border:1px solid var(--tg-line);border-radius:7px;padding:14px 16px;overflow:hidden}
.postcom{margin:0 0 6px;color:var(--tg-muted);font-size:11px}
.posttitle{font-family:"Trebuchet MS",Arial,sans-serif;font-size:22px;line-height:1.2;color:#2f2f2f;
  font-weight:800;margin:0 0 10px}
.postby{display:flex;align-items:center;gap:9px;padding-bottom:11px;border-bottom:1px solid var(--tg-pale);margin-bottom:11px}
.postbyinfo{min-width:0}
.byline{margin:0;color:#555}
.byline .user{font-weight:700;color:var(--tg-link)}
.bymeta{margin:1px 0 0;color:var(--tg-muted);font-size:10px}
.lvl{display:inline-block;background:var(--tg-green);color:#fff;font-weight:700;font-size:9px;
  border-radius:9px;padding:0 6px;vertical-align:middle}

/* avatar cuadrado de color */
.tgav{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;flex:0 0 38px;
  font-size:14px;font-weight:800;color:#fff;border:2px solid #fff;outline:1px solid var(--tg-line);
  border-radius:5px;font-family:"Trebuchet MS",Arial,sans-serif}
.tgav.sm{width:34px;height:34px;flex-basis:34px;font-size:13px}
.tgav.big{width:66px;height:66px;flex-basis:66px;font-size:24px;margin:0 auto 7px}

/* ── barra de acciones del post (PUNTOS, el alma de Taringa) ───────────────────── */
.posttools{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:0 0 13px}
.pt{display:inline-flex;align-items:center;gap:5px;background:var(--tg-soft);border:1px solid var(--tg-line);
  color:var(--tg-link);font-weight:700;font-size:11px;padding:6px 11px;border-radius:5px;cursor:pointer;
  font-family:inherit;line-height:1}
.pt:hover{background:var(--tg-pale);text-decoration:none}
.pt.pts{background:linear-gradient(#3568d6,var(--tg-green-d));color:#fff;border-color:var(--tg-green-dd)}
.pt.pts:hover{background:linear-gradient(#3568d6,var(--tg-green))}
.pt.pts .arrow{font-size:9px}
.pt.pts .ptnum{background:rgba(255,255,255,.28);border-radius:9px;padding:0 7px;font-size:11px}
.pt.pts.given{background:#eef2fb;color:var(--tg-green-d);border-color:var(--tg-line);cursor:default}
.pt.pts.given .ptnum{background:var(--tg-green);color:#fff}
.pt.on{background:var(--tg-green);color:#fff;border-color:var(--tg-green-dd)}
.posttools.wide .pt{padding:9px 13px}

/* ── cuerpo del post ──────────────────────────────────────────────────────────── */
.postbody p{margin:0 0 9px}
.postbody .lead{color:#56565e}
.psub{font-family:"Trebuchet MS",Arial,sans-serif;font-size:14px;color:var(--tg-green-d);font-weight:800;
  margin:16px 0 7px;padding-bottom:3px;border-bottom:1px solid var(--tg-pale)}

/* tabla de intereses (etiqueta | valor) */
.itable{width:100%;border-collapse:collapse}
.itable th{color:var(--tg-green-d);text-align:left;vertical-align:top;font-weight:700;
  width:28%;padding:4px 10px 4px 0}
.itable td{vertical-align:top;padding:4px 0;border-bottom:1px solid var(--tg-pale);color:#4a4a4a}

/* listas */
ul.plain{list-style:none;padding:0;margin:0}
ul.plain li{padding:6px 0;border-bottom:1px solid var(--tg-pale)}
ul.plain li:last-child{border-bottom:0}
ul.plain li b{color:var(--tg-green-d)}
ul.plain .r{font-weight:700;color:#333}
ul.plain .t{color:var(--tg-muted)}
.stackrow{margin:0 0 8px}
.stackrow b{color:var(--tg-green-d)}
.loc{color:var(--tg-muted);margin-top:10px}

/* casos de trabajo (post con imágenes) */
.wcase{display:flex;gap:13px;padding:11px 0;border-top:1px solid var(--tg-pale)}
.wcase:first-of-type{border-top:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:118px;object-fit:cover;object-position:top center;border:1px solid #fff;
  outline:1px solid var(--tg-line);border-radius:4px}
.phones{display:inline-flex;gap:3px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:44px;height:92px;border-width:1px}
.wbody{flex:1 1 auto;min-width:0}
.cname{font-size:14px;font-weight:700;color:var(--tg-green-d);margin:0 0 1px}
.cmeta{color:var(--tg-muted);font-size:10px;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}

/* ── etiquetas / tags ─────────────────────────────────────────────────────────── */
.tags{margin:13px 0 0;padding-top:11px;border-top:1px solid var(--tg-pale);line-height:2}
.tags.inline{margin:6px 0 0;padding-top:0;border-top:0}
.tagslabel{color:var(--tg-muted);font-size:10px;text-transform:uppercase;letter-spacing:.05em;margin-right:4px}
.tag{display:inline-block;font-size:10px;font-weight:700;color:var(--tg-green-d);background:var(--tg-pale);
  border:1px solid #cdddf7;padding:1px 8px;margin:1px;border-radius:9px}
.tag:hover{background:var(--tg-green);color:#fff;text-decoration:none}

/* ── comentarios / shouts ─────────────────────────────────────────────────────── */
.comments{margin-top:14px;padding-top:12px;border-top:2px solid var(--tg-pale)}
.commentstitle{font-family:"Trebuchet MS",Arial,sans-serif;font-size:15px;color:#2f2f2f;font-weight:800;margin:0 0 3px}
.hint{color:var(--tg-muted);font-size:10px;margin:0 0 11px}
.commentlist{list-style:none;margin:0;padding:0}
.tgcomment{display:flex;gap:11px;padding:11px 0;border-top:1px solid var(--tg-pale)}
.tgcomment:first-child{border-top:0}
.cbody{flex:1 1 auto;min-width:0}
.chead{margin:0 0 3px}
.chead .user{font-weight:700;color:var(--tg-link)}
.cmeta{color:var(--tg-muted);font-size:10px;margin-left:6px}
.cpts{display:inline-block;margin-left:7px;background:var(--tg-pale);color:var(--tg-pts);font-weight:700;
  font-size:10px;border:1px solid #cdddf7;border-radius:9px;padding:0 7px}
.ctext{margin:0 0 4px;color:#4a4a4a}
.cactions{margin:0;font-size:10px;color:var(--tg-muted)}
.cactions a{color:var(--tg-link);font-weight:700}

/* ── sidebar del portal ───────────────────────────────────────────────────────── */
.mod{border:1px solid var(--tg-line);background:#fff;border-radius:7px;overflow:hidden;margin-bottom:12px}
.modhead{background:linear-gradient(var(--tg-head),var(--tg-green));color:#fff;font-weight:700;font-size:11px;
  padding:6px 11px;font-family:"Trebuchet MS",Arial,sans-serif;text-shadow:0 1px 0 rgba(0,0,0,.12)}
.modbody{padding:9px 11px}

/* tarjeta de usuario */
.usercard{text-align:center;padding-bottom:3px}
.username{margin:0 0 1px}
.username .user{font-family:"Trebuchet MS",Arial,sans-serif;font-size:15px;font-weight:800;color:var(--tg-green-d)}
.userrole{margin:0 0 5px;color:var(--tg-muted);font-size:10px}
.userbadge{margin:0 0 9px;color:#56565e;font-weight:700;font-size:11px}
.userstats{list-style:none;display:flex;justify-content:space-between;margin:0 0 10px;padding:9px 0;
  border-top:1px solid var(--tg-pale);border-bottom:1px solid var(--tg-pale)}
.userstats li{flex:1 1 0;text-align:center}
.userstats b{display:block;color:var(--tg-green-d);font-size:14px;font-family:"Trebuchet MS",Arial,sans-serif}
.userstats span{color:var(--tg-muted);font-size:9px;text-transform:uppercase;letter-spacing:.04em}
.followbtn{display:block;background:linear-gradient(#3568d6,var(--tg-green-d));color:#fff;font-weight:700;
  border:1px solid var(--tg-green-dd);padding:6px;border-radius:5px;text-align:center}
.followbtn:hover{background:linear-gradient(#3568d6,var(--tg-green));text-decoration:none}
.followbtn.on{background:#eef2fb;color:var(--tg-green-d)}
.userlinks{list-style:none;margin:9px 0 0;padding:9px 0 0;border-top:1px solid var(--tg-pale)}
.userlinks li{padding:4px 0}

/* posts relacionados + top posts */
.rellist{list-style:none;margin:0;padding:0}
.rellist li{padding:5px 0 5px 13px;position:relative;border-bottom:1px solid var(--tg-pale)}
.rellist li:last-child{border-bottom:0}
.rellist li::before{content:"\\00BB";color:var(--tg-green);position:absolute;left:0;font-weight:700}
.toplist{list-style:none;margin:0;padding:0}
.toppost{display:flex;align-items:center;gap:7px;padding:6px 0;border-bottom:1px solid var(--tg-pale)}
.toppost:last-child{border-bottom:0}
.rank{flex:0 0 18px;width:18px;height:18px;display:flex;align-items:center;justify-content:center;
  background:var(--tg-green);color:#fff;font-weight:800;font-size:10px;border-radius:4px}
.tplink{flex:1 1 auto;min-width:0;font-weight:700}
.tppts{color:var(--tg-pts);font-weight:700;font-size:10px;white-space:nowrap}
.sidenote{color:var(--tg-muted);font-size:10px;line-height:1.5;margin:4px 2px 0}

/* ── pie ──────────────────────────────────────────────────────────────────────── */
.foot{background:var(--tg-pale);border-top:1px solid var(--tg-line);padding:13px 15px;color:#66666f;
  font-size:10px;line-height:1.6}
.foot .net{font-family:"Trebuchet MS",Arial,sans-serif;font-weight:800;color:var(--tg-green-d);
  margin:0 0 8px;font-size:15px;letter-spacing:-.3px}
.foot .net .bang{color:var(--tg-green)}
.foot .net .slogan{font-weight:400;font-style:italic;font-size:10px;color:var(--tg-muted);margin-left:6px}
.foot b{color:#4e4e58}
.foot a{text-decoration:underline}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:680px){
  .page{flex-direction:column}
  .col.side{flex:none;max-width:none;width:100%;order:2}
  .col.main{order:1}
  .wcase{flex-direction:column}
  .shotcell{flex:none;text-align:left}
  .search{margin-left:0;flex-basis:100%;max-width:none;order:3}
  .newpost{margin-left:auto}
  .navextra{margin-left:0;width:100%}
}
.tag.on{font-weight:700;text-decoration:underline}
</style>

`;

const SCRIPT = `<script>
(function(){
  // «Dar puntos»: el gesto central de Taringa. Suma uno (una vez por visitante,
  // recordado en localStorage) e inhabilita el botón, como cuando ya diste puntos.
  document.querySelectorAll('[data-points]').forEach(function(btn){
    var key=btn.getAttribute('data-key')||'taringa-pts';
    var base=parseInt(btn.getAttribute('data-base'),10)||0;
    var numEl=btn.querySelector('.ptnum');
    var given=false, n=base;
    try{
      given = window.localStorage.getItem(key)==='1';
      if(given){ n=base+1; }
    }catch(e){}
    function paint(){
      if(numEl) numEl.textContent=n.toLocaleString('es');
      if(given){ btn.classList.add('given'); btn.setAttribute('aria-disabled','true');
        btn.childNodes[0] && (btn.innerHTML='<span class="arrow">\\u2714</span> Puntos dados <b class="ptnum">'+n.toLocaleString('es')+'</b>'); }
    }
    paint();
    btn.addEventListener('click',function(){
      if(given) return;
      given=true; n=base+1;
      try{ window.localStorage.setItem(key,'1'); }catch(e){}
      paint();
    });
  });

  // «A favoritos»: marca/desmarca (gesto funcional sin navegar).
  document.querySelectorAll('[data-fav]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault();
      var on=a.classList.toggle('on');
      a.innerHTML = on ? '\\u2605 En favoritos' : '\\u2606 A favoritos';
    });
  });

  // «Seguir»: sigue/deja de seguir.
  document.querySelectorAll('[data-follow]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault();
      var on=a.classList.toggle('on');
      a.innerHTML = on ? '\\u2714 Siguiendo' : '\\u002B Seguir';
    });
  });

  // «Compartir» y acciones de comentario: gesto breve sin navegar.
  document.querySelectorAll('[data-share]').forEach(function(a){
    a.addEventListener('click',function(ev){ ev.preventDefault();
      a.innerHTML='\\u2714 \\u00A1Compartido!'; });
  });
  document.querySelectorAll('[data-cpoint]').forEach(function(a){
    a.addEventListener('click',function(ev){ ev.preventDefault();
      if(a.dataset.done) return; a.dataset.done='1'; a.textContent='+1 \\u2714'; });
  });
  document.querySelectorAll('[data-reply]').forEach(function(a){
    a.addEventListener('click',function(ev){ ev.preventDefault();
      if(a.dataset.done) return; a.dataset.done='1'; a.textContent='Respondido \\u2714'; });
  });

  // Etiquetas: buscan esa palabra en la página, como en el sitio original.
  document.querySelectorAll('[data-tag]').forEach(function(a){
    a.addEventListener('click',function(ev){ ev.preventDefault();
      var s=document.querySelector('.search input'); if(!s) return;
      document.querySelectorAll('[data-tag]').forEach(function(x){ x.classList.toggle('on',x===a); });
      s.value=a.textContent.trim(); s.dispatchEvent(new Event('input',{bubbles:true}));
      s.scrollIntoView({block:'center'}); s.focus({preventScroll:true}); });
  });

  // Buscador de la cabecera: filtra EN VIVO el contenido del post en todas las
  // páginas — comentarios (trayectoria), casos de trabajo, filas de listas, la
  // tabla de intereses y el ranking de Top posts.
  var search=document.querySelector('.search input');
  if(search){
    var sels=['.tgcomment','.wcase','.postbody ul.plain > li','.itable tr','.toppost'];
    var items=[];
    sels.forEach(function(sel){ items=items.concat([].slice.call(document.querySelectorAll(sel))); });
    var hint=document.getElementById('chint');
    var hintDefault=hint?hint.textContent:'';
    function norm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''); }
    function run(){
      var raw=search.value.trim(), q=norm(raw), shown=0;
      items.forEach(function(el){
        var ok=!q || norm(el.textContent).indexOf(q)>=0;
        el.style.display=ok?'':'none'; if(ok) shown++;
      });
      if(hint) hint.textContent = q
        ? (shown+' resultado'+(shown===1?'':'s')+' para \\u00ab'+raw+'\\u00bb.')
        : hintDefault;
    }
    search.addEventListener('input',run);
    var sf=search.closest('form');
    if(sf) sf.addEventListener('submit',function(ev){ ev.preventDefault(); run(); });
  }
})();
</script>`;
