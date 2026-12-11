// @ts-check
/**
 * Renderizador de la versión «Sitio icónico: MySpace (~2005)» — MULTIPÁGINA.
 *
 * Primera versión de la familia «sitios icónicos»: el portafolio de Iván montado
 * DENTRO del diseño original de un sitio histórico. Aquí es SU perfil de MySpace
 * de 2005: barra azul con el logo y «un lugar para amigos», layout clásico de dos
 * columnas (izquierda estrecha con foto, «online now!», estado, «Contactar a
 * Iván» y «Datos de Iván»; derecha ancha con «Sobre mí», «A quién me gustaría
 * conocer», «Intereses», el **Top 8** de amigos —su stack— y comentarios de
 * ejemplo), tipografía Verdana/Tahoma 11px, enlaces azul #003399, cajas con barra
 * de cabecera de color y un reproductor de música embebido (decorativo).
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Myspace» (Wikipedia; lanzado en agosto de 2003, pico cultural
 * 2005-2008, perfiles HTML/CSS personalizables, el «Top 8» de amigos y el lema
 * «a place for friends»).
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = '/versions/myspace-2005/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

const NAV = [
  { path: '', label: 'Inicio' },
  { path: 'trabajo', label: 'Trabajo' },
  { path: 'sobre', label: 'Sobre mí' },
  { path: 'proyectos', label: 'Proyectos' },
  { path: 'contacto', label: 'Contacto' },
];

/** Paleta fija para los avatares de amigos y comentarios (estilo MySpace). */
const AV_COLORS = ['#336699', '#e07b00', '#5a8f2b', '#993366', '#2b8f8f', '#7a4fb3', '#b38f00', '#c0504d'];

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/** Iniciales (1-2 letras) a partir de un nombre, para el avatar cuadrado. */
function initials(/** @type {string} */ name) {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('');
}

/** Un «amigo» del Top 8 o un comentarista: avatar de color + nombre. */
function friend(/** @type {string} */ name, /** @type {string} */ sub, /** @type {number} */ i) {
  const color = AV_COLORS[i % AV_COLORS.length];
  return `        <div class="friend">
          <div class="fav" style="background:${color}">${esc(initials(name))}</div>
          <div class="fname"><a href="${url('sobre')}">${esc(name)}</a></div>${sub ? `
          <div class="fsub">${esc(sub)}</div>` : ''}
        </div>`;
}

/** Caja con barra de cabecera de color, el patrón visual de cada módulo. */
function box(/** @type {string} */ title, /** @type {string} */ inner, /** @type {string} */ cls) {
  return `    <div class="msbox${cls ? ' ' + cls : ''}">
      <div class="msbar">${title}</div>
      <div class="msbody">
${inner}
      </div>
    </div>`;
}

/* ── Columna izquierda (igual en todas las páginas) ─────────────────────────── */

function leftColumn(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const details = [
    { k: 'Estado', v: 'En línea ahora' },
    { k: 'Aquí por', v: 'Construir producto, conocer gente que crea' },
    { k: 'Ciudad', v: p.profile.locationShort },
    { k: 'Ocupación', v: p.profile.roleFull },
    { k: 'Sectores', v: p.facts[2].v },
    { k: 'Ahora', v: p.facts[0].v },
  ];
  const detailRows = details.map(d =>
    `          <tr><th>${esc(d.k)}:</th><td>${esc(d.v)}</td></tr>`).join('\n');

  return `  <div class="col left">

    <div class="namebar">${esc(p.profile.name)}</div>
    <p class="mood">Estado de ánimo: <b>productivo</b> :)</p>

    <div class="pic">
      <div class="avatarbig">${esc(initials(p.profile.name))}</div>
      <p class="online">&#9679; online now!</p>
      <p class="lastlogin">Última conexión: hoy</p>
    </div>

    <p class="views"><b>Ver mi:</b>
      <a href="${url('trabajo')}">Trabajo</a> |
      <a href="${url('proyectos')}">Proyectos</a> |
      <a href="${url('contacto')}">Contacto</a>
    </p>

    <div class="msbox contact">
      <div class="msbar orange">Contactar a ${esc(p.profile.name)}</div>
      <div class="msbody">
        <table class="ctable">
          <tr>
            <td><a href="${url('contacto')}">&#9993; Enviar mensaje</a></td>
            <td><a href="#" data-add="1">&#10010; Añadir a amigos</a></td>
          </tr>
          <tr>
            <td><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">&#9825; Añadir a favoritos</a></td>
            <td><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">&#8599; Reenviar perfil</a></td>
          </tr>
          <tr>
            <td><a href="${url('contacto')}">&#9998; Firmar su muro</a></td>
            <td><a href="${url('sobre')}">&#9733; Clasificar</a></td>
          </tr>
        </table>
      </div>
    </div>

    <p class="msurl"><b>URL de MySpace:</b><br>
      <span class="urltext">myspace.com/ivansantander</span></p>

    <div class="msbox">
      <div class="msbar">Datos de ${esc(p.profile.name)}</div>
      <div class="msbody">
        <table class="dtable">
${detailRows}
        </table>
      </div>
    </div>

    <div class="msbox player">
      <div class="msbar orange">${esc(p.profile.name)} está escuchando</div>
      <div class="msbody">
        <div class="playerui">
          <button class="playbtn" id="play" type="button" aria-label="Reproducir">&#9654;</button>
          <div class="nowplaying">
            <span class="track">Lo que suena en el estudio</span>
            <span class="artist">Teclas, café y despliegues</span>
          </div>
        </div>
        <div class="progress"><span id="bar"></span></div>
      </div>
    </div>

  </div>`;
}

/* ── Columna ancha: contenido por página ───────────────────────────────────── */

function homeWide(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  // Top 8: los primeros 8 ítems del stack, con la etiqueta de su grupo.
  const tech = p.stackGroups.flatMap(g => g.items.map(it => ({ it, label: g.label }))).slice(0, 8);
  const top8 = tech.map((t, i) => friend(t.it, t.label, i)).join('\n');

  // Intereses (tabla clásica etiqueta | valor).
  const interests = [
    { k: 'En general', v: p.copy.aboutLead },
    { k: 'Herramientas', v: p.stackGroups[0].items.join(', ') },
    { k: 'Me entretiene', v: p.hobbies.map(h => h.title).join(', ') },
    { k: 'Héroes', v: 'Quien construye cosas que de verdad funcionan.' },
  ];
  const interestRows = interests.map(d =>
    `          <tr><th>${esc(d.k)}</th><td>${esc(d.v)}</td></tr>`).join('\n');

  // Comentarios de ejemplo, tomados de la trayectoria.
  const comments = p.experience.slice(0, 4).map((j, i) => `        <div class="comment">
          <div class="cav" style="background:${AV_COLORS[(i + 2) % AV_COLORS.length]}">${esc(initials(j.org))}</div>
          <div class="cbody">
            <p class="chead"><a href="${url('sobre')}">${esc(j.org)}</a> <span class="cdate">${esc(j.period)}</span></p>
            <p class="ctext">${esc(j.roles[0].desc)}</p>
          </div>
        </div>`).join('\n');

  return `  <div class="col right">

    <div class="extnet">${esc(p.profile.name)} está en tu red extendida</div>

${box('Sobre mí', `        <p>${esc(p.profile.lead)}</p>
        <p>${esc(p.copy.aboutLead)}</p>`)}

${box('A quién me gustaría conocer', `        <p>${esc(p.copy.contactBody)}</p>
        <p>Equipos que miman su producto, gente que arregla sistemas en producción sin frenar las entregas y quien construye cosas por fuera del trabajo.</p>`)}

${box('Intereses', `        <table class="itable">
${interestRows}
        </table>`)}

${box(`Amigos de ${esc(p.profile.name)} <span class="barnote">Top 8</span>`, `        <p class="friendcount">${esc(p.profile.name)} tiene <b>${esc(p.stackGroups.flatMap(g => g.items).length)}</b> amigos.</p>
        <div class="top8">
${top8}
        </div>`, 'friends')}

${box(`Comentarios de ${esc(p.profile.name)}`, `        <p class="friendcount">Mostrando <b>${esc(p.experience.slice(0, 4).length)}</b> de ${esc(p.experience.length)} comentarios.</p>
${comments}`, 'comments')}

  </div>`;
}

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const cases = p.cases.map(c => `        <div class="wcase">
          <div class="shotcell">${shotImg(c.media)}</div>
          <div class="wbody">
            <p class="cname">${esc(c.name)}</p>
            <p class="cmeta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join(' ')}</p>${c.link ? `
            <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">&raquo; Visitar ${esc(c.link.label)}</a></p>` : ''}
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
        <table class="ctable big">
          <tr>
            <td><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">&#9993; Escríbeme en LinkedIn</a></td>
            <td><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">&#8599; Mira mi GitHub</a></td>
          </tr>
          <tr>
            <td><a href="#" data-add="1">&#10010; Añadir a amigos</a></td>
            <td><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">&#9825; Añadir a favoritos</a></td>
          </tr>
        </table>
        <p class="loc">${esc(p.profile.location)}</p>`, 'section');
}

/* ── Chrome (igual en todas las páginas) ───────────────────────────────────── */

function chrome(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ active, /** @type {string} */ wide) {
  const menu = NAV.map(n =>
    `      <a href="${url(n.path)}"${n.path === active ? ' class="on"' : ''}>${n.label}</a>`).join('\n');
  return STYLE +
`<div class="skin">

  <div class="topbar">
    <a class="logo" href="${url('')}">my<b>space</b><span class="dot">.</span></a>
    <span class="slogan">un lugar para amigos</span>
    <form class="search" role="search" onsubmit="return false">
      <input type="text" placeholder="Buscar en MySpace" aria-label="Buscar en MySpace">
      <button type="submit" class="go">Buscar</button>
    </form>
  </div>

  <div class="menubar">
${menu}
    <span class="menuextra"><a href="${url('sobre')}">Amigos</a> | <a href="${url('proyectos')}">Blog</a> | <a href="${url('trabajo')}">Fotos</a> | <a href="${url('trabajo')}">V&iacute;deos</a></span>
  </div>

  <div class="page">
${leftColumn(p)}
${wide}
  </div>

  <div class="foot">
    <p><b>Versión «sitio icónico: MySpace (~2005)».</b> MySpace se lanzó en agosto de 2003
    y fue la red social más visitada del mundo entre 2005 y 2008. Sus perfiles eran HTML/CSS
    editables por cada usuario &mdash;de ahí el aire caótico y personal&mdash;, con el célebre
    <b>Top 8</b> de amigos, el estado de ánimo y el reproductor de música. Aquí el contenido es
    el portafolio de ${esc(p.profile.name)}, montado dentro de ese diseño. Fuente: «Myspace» (Wikipedia).</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual:
    <a href="/">ivansantander.com</a> &middot; <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    &middot; <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></p>
  </div>

</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'myspace-2005',
  title: 'MySpace 2005 — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    const section = (/** @type {string} */ inner) => `  <div class="col right">
${inner}
  </div>`;
    return [
      { path: '', title: `${name} — MySpace (2005)`, body: chrome(p, '', homeWide(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (MySpace 2005)`, body: chrome(p, 'trabajo', section(trabajoMain(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (MySpace 2005)`, body: chrome(p, 'sobre', section(sobreMain(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (MySpace 2005)`, body: chrome(p, 'proyectos', section(proyectosMain(p))) },
      { path: 'contacto', title: `Contacto — ${name} (MySpace 2005)`, body: chrome(p, 'contacto', section(contactoMain(p))) },
    ];
  },
};

/* ── Estilo (igual en todas las páginas) ───────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/myspace-2005/ — perfil de MySpace (~2005), multipágina ─────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano. */
:root{
  --msblue:#6699cc; --msdark:#003399; --msnav:#003366; --msorange:#ff9933;
  --msbar2:#e07b00; --msline:#9bb8d6; --mstext:#333333; --msgray:#f0f0f0;
}
*{box-sizing:border-box}
body{margin:0;color:var(--mstext);line-height:1.4;font-size:11px;
  font-family:Verdana,Tahoma,Geneva,Arial,sans-serif;
  background:#4d5e78 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%234d5e78'/%3E%3Cpath d='M20 4l4 4-4 4-4-4z' fill='%23ff9933' opacity='.5'/%3E%3Cpath d='M0 24l4 4-4 4-4-4z' fill='%236699cc' opacity='.5'/%3E%3Cpath d='M40 24l4 4-4 4-4-4z' fill='%236699cc' opacity='.5'/%3E%3C/svg%3E");}
a{color:var(--msdark);text-decoration:underline}
a:hover{color:#ff3300}
.skin{max-width:800px;margin:0 auto;background:#ffffff;border:1px solid #2a3a52;
  border-top:0;box-shadow:0 0 18px rgba(0,0,0,.4)}

/* barra superior azul con el logo */
.topbar{background:linear-gradient(#5a8bc4,#3f6ea8);border-bottom:2px solid var(--msorange);
  padding:7px 12px;color:#fff;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.logo{font-size:22px;font-weight:400;color:#fff;text-decoration:none;letter-spacing:-.5px}
.logo b{font-weight:800}
.logo .dot{color:var(--msorange)}
.slogan{color:#dce9f7;font-style:italic;font-size:11px}
.search{margin-left:auto;display:flex;align-items:center;gap:0}
.search input{font:inherit;font-size:11px;border:1px solid #2a4a66;padding:3px 6px;width:130px;background:#fff;color:#333}
.search .go{font:inherit;background:var(--msorange);color:#fff;font-weight:700;padding:3px 8px;border:1px solid #c96f00;border-left:0;font-size:11px;cursor:pointer}
.search .go:hover{background:#f08500}

/* menú naranja de secciones */
.menubar{background:linear-gradient(var(--msorange),#f08500);border-bottom:1px solid #b96600;
  padding:4px 10px;display:flex;align-items:center;gap:2px;flex-wrap:wrap}
.menubar a{color:#fff;text-decoration:none;font-weight:700;padding:3px 10px;border-radius:2px}
.menubar a:hover{background:rgba(255,255,255,.25)}
.menubar a.on{background:#fff;color:#e07b00}
.menuextra{margin-left:auto;color:#fff6e8;font-size:10px}
.menuextra a{color:inherit;text-decoration:none}
.menuextra a:hover{color:#fff;text-decoration:underline}

/* dos columnas */
.page{display:flex;gap:12px;padding:12px;align-items:flex-start;background:#fff}
.col.left{flex:0 0 232px;max-width:232px}
.col.right{flex:1 1 auto;min-width:0}

/* cabecera del nombre / estado */
.namebar{font-size:16px;font-weight:700;color:var(--msdark);line-height:1.2;margin-bottom:2px}
.mood{margin:0 0 8px;color:#555}
.mood b{color:var(--msbar2)}

/* foto de perfil (placeholder) */
.pic{text-align:center;border:1px solid var(--msline);padding:8px;margin-bottom:8px;background:#fafcff}
.avatarbig{width:180px;height:180px;margin:0 auto;display:flex;align-items:center;justify-content:center;
  font-size:58px;font-weight:800;color:#fff;background:linear-gradient(135deg,#6699cc,#336699);border:3px solid #fff;
  outline:1px solid var(--msline);letter-spacing:2px}
.online{color:#1a9a1a;font-weight:700;margin:6px 0 1px;font-size:11px}
.lastlogin{color:#777;margin:0;font-size:10px}
.views{margin:0 0 8px;font-size:11px}

/* cajas con barra de cabecera */
.msbox{border:1px solid var(--msline);margin-bottom:10px;background:#fff}
.msbar{background:var(--msblue);color:#fff;font-weight:700;padding:3px 7px;font-size:11px}
.msbar.orange{background:var(--msbar2)}
.msbar .barnote{float:right;font-weight:400;font-size:10px;background:#fff;color:var(--msbar2);padding:0 5px;border-radius:2px}
.msbody{padding:7px 8px}
.msbody p{margin:0 0 7px}
.msbody p:last-child{margin-bottom:0}

/* tabla de contacto (rejilla de botones) */
.ctable{width:100%;border-collapse:collapse}
.ctable td{border:1px solid #d6e2ee;background:#eef4fb;padding:5px 6px;text-align:center;width:50%}
.ctable td a{text-decoration:none;font-weight:700;color:var(--msdark);display:block}
.ctable td a:hover{color:#ff3300}
.ctable.big td{padding:9px 8px}

.msurl{margin:0 0 10px;font-size:10px}
.urltext{color:#555;word-break:break-all}

/* tabla de datos (etiqueta azul | valor) */
.dtable,.itable{width:100%;border-collapse:collapse}
.dtable th,.itable th{background:var(--msblue);color:#fff;text-align:left;vertical-align:top;
  padding:3px 6px;font-weight:700;white-space:nowrap;width:1%}
.dtable td,.itable td{padding:3px 6px;vertical-align:top;border-bottom:1px solid #eef2f6}
.itable th{white-space:normal;width:30%}

/* reproductor */
.player .msbody{background:#1b1b22;color:#e8e8ee}
.playerui{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.playbtn{flex:0 0 auto;width:30px;height:30px;border:1px solid #555;background:linear-gradient(#444,#222);
  color:var(--msorange);font-size:13px;cursor:pointer;border-radius:3px}
.playbtn:hover{background:#333}
.nowplaying{display:flex;flex-direction:column;line-height:1.3}
.nowplaying .track{color:#fff;font-weight:700}
.nowplaying .artist{color:#9aa;font-size:10px}
.progress{height:6px;background:#333;border:1px solid #000;overflow:hidden}
.progress span{display:block;height:100%;width:0;background:var(--msorange);transition:width .2s linear}

/* columna ancha */
.extnet{border:1px solid var(--msline);background:#eef4fb;color:#555;font-style:italic;
  padding:5px 8px;margin-bottom:10px;text-align:center}
.lead{color:#444;margin-bottom:9px}

/* Top 8 */
.friendcount{color:#555;font-size:10px;margin-bottom:8px}
.top8{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.friend{text-align:center}
.fav{width:100%;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;
  font-size:22px;font-weight:800;color:#fff;border:2px solid #fff;outline:1px solid var(--msline)}
.friend:hover .fav{outline-color:var(--msorange);filter:brightness(1.08)}
.fname{margin-top:3px;line-height:1.2}
.fname a{text-decoration:none;font-weight:700}
.fsub{color:#888;font-size:9px}

/* comentarios */
.comment{display:flex;gap:8px;padding:8px 0;border-top:1px solid #eef2f6}
.comment:first-of-type{border-top:0}
.cav{flex:0 0 46px;width:46px;height:46px;display:flex;align-items:center;justify-content:center;
  font-size:16px;font-weight:800;color:#fff;border:1px solid var(--msline)}
.cbody{flex:1 1 auto;min-width:0}
.chead{margin:0 0 3px}
.chead a{font-weight:700;text-decoration:none}
.cdate{color:#999;font-size:10px;margin-left:6px}
.ctext{margin:0;color:#444}

/* secciones (trabajo / sobre / proyectos / contacto) */
.msbox.section .msbar{background:linear-gradient(var(--msblue),#4f82b8)}
.wcase{display:flex;gap:12px;padding:10px 0;border-top:1px solid #eef2f6}
.wcase:first-of-type{border-top:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border:2px solid #fff;outline:1px solid var(--msline)}
.phones{display:inline-flex;gap:3px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:44px;height:92px;border-width:1px}
.wbody{flex:1 1 auto;min-width:0}
.cname{font-size:13px;font-weight:700;color:var(--msdark);margin:0 0 1px}
.cmeta{color:#888;font-size:10px;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}
.tags{margin-top:6px}
.tag{display:inline-block;font-size:10px;font-weight:700;color:#2a5a2a;background:#eaf5df;
  border:1px solid #bfe0a0;padding:0 7px;margin:1px;border-radius:2px}
ul.plain{list-style:none;padding:0;margin:0}
ul.plain li{padding:4px 0 4px 14px;position:relative;border-bottom:1px dotted #e4e4e4}
ul.plain li:last-child{border-bottom:0}
ul.plain li::before{content:"\\00BB";color:var(--msorange);position:absolute;left:0;font-weight:700}
ul.plain li b{color:var(--msdark)}
ul.plain .r{font-weight:700;color:#333}
ul.plain .t{color:#777}
.stackrow{margin:0 0 7px}
.stackrow b{color:var(--msdark)}
.loc{color:#777;margin-top:8px}

/* pie */
.foot{background:#eef2f6;border-top:1px solid var(--msline);padding:12px 14px;color:#667;
  font-size:10px;line-height:1.6}
.foot b{color:#334}
.foot a{color:var(--msdark)}

@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}
@media (max-width:640px){
  .page{flex-direction:column}
  .col.left{flex:none;max-width:none;width:100%}
  .avatarbig{width:150px;height:150px;font-size:48px}
  .top8{grid-template-columns:repeat(3,1fr)}
  .wcase{flex-direction:column}
  .shotcell{flex:none}
  .search{margin-left:0;width:100%}
  .search input{flex:1 1 auto;width:auto}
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
      a.innerHTML='\\u2714 Solicitud enviada';
      a.style.color='#1a9a1a';
    });
  });

  // Reproductor decorativo: un «blip» de Web Audio y barra que avanza.
  var btn=document.getElementById('play'), bar=document.getElementById('bar');
  var playing=false, t=null, pct=0, ctx=null;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function blip(){
    try{
      var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
      if(!ctx) ctx=new AC();
      var o=ctx.createOscillator(), g=ctx.createGain();
      o.type='square'; o.frequency.value=523.25;
      g.gain.setValueAtTime(0.0001,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.05,ctx.currentTime+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+0.18);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+0.2);
    }catch(e){}
  }
  function tick(){ pct=(pct+1.5)%100; if(bar) bar.style.width=pct+'%'; }
  function start(){ playing=true; if(btn) btn.innerHTML='\\u275A\\u275A'; blip();
    if(!reduce) t=setInterval(tick,120); }
  function stop(){ playing=false; if(btn) btn.innerHTML='\\u25B6'; if(t){clearInterval(t);t=null;} }
  if(btn) btn.addEventListener('click',function(){ playing?stop():start(); });

  // Búsqueda «Buscar en MySpace»: filtra en vivo el contenido de la página
  // (Top 8, comentarios, casos, listas, stack…). Ya no es un campo muerto.
  var search=document.querySelector('.search input');
  if(search){
    var sitems=[].slice.call(document.querySelectorAll('.friend,.comment,.wcase,ul.plain > li,.stackrow'));
    function snorm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''); }
    search.addEventListener('input',function(){
      var q=snorm(search.value.trim());
      sitems.forEach(function(el){
        var ok=!q || snorm(el.textContent).indexOf(q)>=0;
        el.style.display=ok?'':'none';
      });
    });
  }
})();
</script>`;
