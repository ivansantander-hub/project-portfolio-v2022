// @ts-check
/**
 * Lector de casos de `/versions/`: hace que nada saque al visitante de la versión.
 *
 * Las direcciones son internas (`#caso-<slug>`, `#todo`, `#sitio=<url>`, `#foto=<ruta>`) y el caso
 * completo se abre DENTRO de la pantalla de la versión, con su tipografía y sus colores.
 *
 *   route(p)       el portafolio que reciben los renderizadores, con los enlaces ya internos
 *   lectorData(p)  el arreglo de casos en HTML; el build lo escribe en /js/versions-casos.json
 *   seal(slug, b)  cierra las salidas que queden en el HTML y antepone el lector
 *
 * Dónde se abre cada versión lo dice `VIEWS`. Los escritorios de `_desktop.mjs` no lo
 * necesitan: cargan el caso en su ventana `visor`.
 */
import { marked } from 'marked';
import { esc, shotImg, projectUrl, siteUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const FILE = '/js/versions-casos.json';

export const route = (/** @type {Portfolio} */ p) => /** @type {Portfolio} */ ({
  ...p,
  cases: p.cases.map(c => ({ ...c, link: c.link && { ...c.link, href: siteUrl(c.link.href) } })),
  links: { ...p.links, linkedin: siteUrl(p.links.linkedin), github: siteUrl(p.links.github), site: '#todo' },
});

/** Enlaces y títulos del Markdown, adaptados a vivir dentro de una versión. */
const prose = (/** @type {string} */ html) => html
  .replace(/<(\/?)h([2-5])/g, (_, c, n) => `<${c}h${+n + 1}`)
  .replace(/href="(?:\/en\/work|\/trabajo)\/([\w-]+)\/?"/g, 'href="#caso-$1"')
  .replace(/href="\/(?!img)[^"]*"/g, 'href="#todo"')
  .replace(/href="(https?:[^"]+)"/g, (_, u) => `href="${siteUrl(u.replace(/&amp;/g, '&'))}"`);

const list = (/** @type {string[]} */ xs) => `<ul>${xs.map(x => `<li>${x}</li>`).join('')}</ul>`;
const pic = (/** @type {{src:string,alt:string,w:number,h:number,caption?:string}} */ i) =>
  `<p class="cz-i"><img src="${esc(i.src)}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy">${i.caption ? `<br><small>${esc(i.caption)}</small>` : ''}</p>`;

export function lectorData(/** @type {Portfolio} */ p) {
  /** @type {Record<string, {t:string, h:string}>} */
  const casos = {};
  for (const w of p.projects) {
    const img = w.video ? w.images.filter(i => i.src !== w.video?.poster) : w.images;
    casos[w.slug] = {
      t: w.short,
      h: `<h2>${esc(w.title)}</h2><p><small>${[w.short, w.domain, w.period].filter(Boolean).map(esc).join(' · ')}</small></p>` +
        `<p><b>${esc(w.headline)}</b></p>` +
        (w.video ? `<p class="cz-i"><video src="${esc(w.video.src)}" poster="${esc(w.video.poster)}" controls loop playsinline preload="none" aria-label="${esc(w.video.alt)}"></video></p>` : pic(img[0])) +
        (w.metrics.length ? list(w.metrics.map(m => `<b>${esc(m.value)}</b> ${esc(m.label)}`)) : '') +
        (w.points.length ? list(w.points.map(x => prose(String(marked.parseInline(String(x)))))) : '') +
        w.summary.map(s => `<p><b>${esc(s.k)}.</b> ${esc(s.v)}</p>`).join('') +
        `<p><b>Mi papel.</b> ${esc(w.note)}</p>` +
        prose(String(marked.parse(w.body))) +
        img.slice(w.video ? 0 : 1).map(pic).join('') +
        `<h3>Hecho con</h3><p>${esc(w.stack.join(', '))}</p>` +
        (w.links.length ? `<h3>Direcciones</h3>${list(w.links.map(l => `<a href="${siteUrl(l.href)}">${esc(l.label)}</a>`))}` : ''),
    };
  }
  for (const c of p.cases) {
    casos[c.slug] = {
      t: c.name,
      h: `<h2>${esc(c.name)}</h2><p><small>${esc(c.meta)}</small></p><p class="cz-i">${shotImg(c.media)}</p><p>${esc(c.description)}</p>` +
        `<h3>Hecho con</h3><p>${esc(c.stack.join(', '))}</p>` +
        (c.link ? `<h3>Direcciones</h3>${list([`<a href="${siteUrl(c.link.href)}">${esc(c.link.label)}</a>`])}` : ''),
    };
  }
  /** Nombre visible de cada dirección conocida; las demás muestran su dominio. */
  /** @type {Record<string, string>} */
  const sitios = {
    [p.links.linkedin]: `LinkedIn de ${p.profile.name}`,
    [p.links.github]: `GitHub de ${p.profile.name}`,
  };
  for (const c of p.cases) if (c.link) sitios[c.link.href] = c.link.label;
  for (const w of p.projects) for (const l of w.links) sitios[l.href] ??= `${w.short}. ${l.label}`;
  return {
    casos,
    orden: [...p.projects.map(w => w.slug), ...p.cases.map(c => c.slug)],
    sitios,
    todo: `<h2>${esc(p.profile.name)}</h2><p><b>${esc(p.profile.roleFull)}</b></p><p>${esc(p.profile.lead)}</p>` +
      `<h3>${esc(p.copy.projectsTitle)}</h3>${list(p.projects.map(w => `<a href="${projectUrl(w)}">${esc(w.short)}</a>. ${esc(w.title)}`))}` +
      `<h3>${esc(p.copy.casesTitle)}</h3>${list(p.cases.map(c => `<a href="${projectUrl(c)}">${esc(c.name)}</a>. ${esc(c.meta)}`))}` +
      `<h3>${esc(p.copy.contactTitle)}</h3><p>${esc(p.copy.contactBody)}</p>${list([`<a href="${siteUrl(p.links.linkedin)}">LinkedIn</a>`, `<a href="${siteUrl(p.links.github)}">GitHub</a>`])}`,
  };
}

/**
 * Dónde se abre el caso en cada versión: [modo, selectores, texto de volver, css].
 *   in    ocupa el sitio del contenido de `selector`; lo demás de la página sigue ahí
 *   over  cubre `selector` (la pantalla de un aparato, un panel, un cartel)
 * Se usa el primer selector que esté a la vista. `keep` son hijos que no se ocultan.
 * @type {Record<string, {m:'in'|'over', s:string[], b?:string, keep?:string, css?:string}>}
 */
export const VIEWS = {
  'ai-spatial': { m: 'over', s: ['.win.on', '#vos'], b: 'Atrás', css: 'a[href^="#caso-"]{color:#cfe0ff}' },
  'altavista-1999': { m: 'in', s: ['main.main'], b: 'Volver a los resultados' },
  'amazon-1995': { m: 'in', s: ['main'], b: 'Seguir comprando', keep: '.top,.bar' },
  'android-2008': { m: 'over', s: ['#sc'], b: 'Atrás', css: '.cz.ov{background:#fff!important;color:#111}.cz a{color:#c60}' },
  'apple-1998': { m: 'in', s: ['main'], b: 'Regresar', keep: '.nv' },
  'aqua': { m: 'in', s: ['#win main', '#win'], b: 'Atrás' },
  'ares-2004': { m: 'over', s: ['.v:not([hidden])'], b: 'Volver a Ares' },
  'art-deco-1928': { m: 'over', s: ['#fr'], b: 'Volver al piso', css: '.cz.ov{background:#14120e!important}' },
  'askjeeves-1998': { m: 'in', s: ['main'], b: 'Hacer otra pregunta', keep: '.top,nav' },
  'aurora': { m: 'over', s: ['body'], b: 'Volver', css: 'a[href^="#caso-"]{color:inherit}' },
  'bauhaus-1923': { m: 'over', s: ['body'], b: 'volver a la composición' },
  'bbs-1992': { m: 'over', s: ['#s'], b: 'Volver al menú', css: '.cz.ov{background:#000!important;color:#aaa}.cz a{color:#5ff}.cz h2,.cz h3{color:#ff5}.cz b,.cz strong{color:#fff}' },
  'bento': { m: 'over', s: ['body'], b: 'Volver a la cuadrícula', css: 'a[href^="#caso-"]{color:inherit}' },
  'blackberry-2006': { m: 'over', s: ['#sc'], b: 'Atrás', css: '.cz.ov{background:#fff!important;color:#111}' },
  'brutalism': { m: 'in', s: ['#doc'], b: 'VOLVER' },
  'cern-1991': { m: 'in', s: ['.doc'], b: 'Back', css: '.cz img,.cz video{filter:grayscale(1) contrast(1.35)}' },
  'claymorphism': { m: 'in', s: ['main.content'], b: 'Volver' },
  'commodore-64-1982': { m: 'over', s: ['#sc'], b: 'RUN/STOP: VOLVER', css: '#sc .cz.ov{height:auto;white-space:normal;background:#40318d!important;color:#cfc8ff;font:16px/1.6 C64,"Courier New",monospace}.cz a{color:#fff}.cz h2,.cz h3{font-size:1em}' },
  'connectu-2004': { m: 'in', s: ['main'], b: 'Volver al perfil', keep: 'aside', css: '.cz{background:#fff;color:#222}' },
  'constructivismo-1920': { m: 'over', s: ['#m'], b: 'Volver al muro' },
  'corporate-memphis-2018': { m: 'over', s: ['body'], b: 'Volver' },
  'craigslist-1999': { m: 'in', s: ['main'], b: 'volver a los anuncios' },
  'dreamweaver-2000': { m: 'over', s: ['#vw', 'body'], b: 'Volver al documento', css: '.cz.ov{background:#fff!important;color:#000}' },
  'ebay-1997': { m: 'in', s: ['main'], b: 'Volver al remate' },
  'encarta-1995': { m: 'over', s: ['.v:not([hidden])'], b: 'Volver' },
  'flat': { m: 'over', s: ['#screens'], b: 'Atrás' },
  'flickr-2004': { m: 'in', s: ['main'], b: 'Volver a la foto' },
  'fotolog-2004': { m: 'in', s: ['main>section:nth-of-type(2)', 'main'], b: 'volver a las fotos' },
  'friendster-2003': { m: 'in', s: ['main'], b: 'Back to Profile' },
  'frutiger-aero': { m: 'in', s: ['main'], b: 'Volver' },
  'geocities': { m: 'in', s: ['.page'], b: 'Volver a mi homepage', keep: '.marquee,.navbar', css: 'a[href^="#caso-"]{color:#ff0}' },
  'github-2008': { m: 'in', s: ['main'], b: 'volver al repositorio' },
  'glassmorphism': { m: 'over', s: ['body'], b: 'Volver', css: '.cz.ov{background:linear-gradient(135deg,#3b2a8c,#8a2f7a 60%,#1f6d8f)!important;color:#fff}.cz a{color:#ffe9a8}' },
  'gmail-2004': { m: 'in', s: ['#ma'], b: 'Volver a Recibidos' },
  'google-1998': { m: 'in', s: ['.page'], b: 'Volver a los resultados', keep: '.topbar,.tabrow,.toplinks' },
  'google-earth-2005': { m: 'over', s: ['main .vw', 'main'], b: 'Volver al mapa', css: '.cz.ov{background:#fff!important;color:#222;inset:24px max(16px,8%);border-radius:14px;box-shadow:0 4px 18px #000a}.cz a{color:#00c}' },
  'grunge-1992': { m: 'over', s: ['body'], b: 'volver al muro' },
  'hi5-2006': { m: 'in', s: ['main'], b: 'Volver al perfil' },
  'hotmail-1997': { m: 'in', s: ['main'], b: 'Volver a la Bandeja de entrada' },
  'icq-1998': { m: 'over', s: ['body'], b: 'Volver a la lista', css: '.cz.ov{background:#c0c0c0!important;color:#000}' },
  'instagram-2010': { m: 'over', s: ['.pa'], b: 'Volver a las fotos' },
  'iphone-os': { m: 'over', s: ['.appbody', '#home', '.screen'], b: 'Atrás' },
  'itunes-2003': { m: 'over', s: ['.rt'], b: 'Volver a la biblioteca' },
  'linux-x11': { m: 'over', s: ['#content', '.winbody'], b: 'Volver' },
  'liquid-glass-2025': { m: 'over', s: ['body'], b: 'Atrás' },
  'mac-1984': { m: 'over', s: ['#wr'], b: 'Volver al Finder', css: '.cz.ov{background:#fff!important;color:#000;font:16px/24px MT,Geneva,monospace}.cz a{color:#000}.cz img,.cz video{filter:grayscale(1) contrast(1.35)}' },
  'magic-cap': { m: 'in', s: ['.notecard', '.scene'], b: 'Volver al escritorio' },
  'material': { m: 'in', s: ['#content'], b: 'Atrás' },
  'megaupload-2007': { m: 'in', s: ['main'], b: 'Volver a la descarga' },
  'memphis-1981': { m: 'over', s: ['body'], b: 'Volver al cuarto' },
  'metro': { m: 'over', s: ['body'], b: 'Atrás' },
  'metroflog-2006': { m: 'in', s: ['main .g>section:nth-of-type(2)', 'main'], b: 'volver al flog' },
  'microsoft-bob': { m: 'in', s: ['.sheet-body', '.room'], b: 'Volver al cuarto' },
  'million-dollar-2005': { m: 'in', s: ['main'], b: 'Volver a los píxeles' },
  'minimalism': { m: 'over', s: ['body'], b: 'Volver' },
  'minitel-1984': { m: 'over', s: ['#sc'], b: 'RETOUR', css: '.cz.ov{background:#060606!important;color:#ddd;font:18px/1.45 MT,"Courier New",monospace}.cz a{color:#5ff}.cz h2,.cz h3{color:#ff5;font-size:1.1em}.cz img,.cz video{filter:grayscale(1) contrast(1.35)}' },
  'ms-dos-1987': { m: 'over', s: ['#ps', '#s'], b: 'ESC  Volver', css: '.cz.ov{background:#0000a8!important;color:#ddd}.cz a{color:#5ff}.cz h2,.cz h3{color:#ff5}.cz b,.cz strong{color:#fff}' },
  'msn-messenger-2003': { m: 'over', s: ['#ch .cb', 'body'], b: 'Volver a la conversación' },
  'myspace-2005': { m: 'in', s: ['main'], b: 'Volver a mi perfil' },
  'napster-1999': { m: 'over', s: ['.v:not([hidden])'], b: 'Volver' },
  'nero-2002': { m: 'over', s: ['main', 'body'], b: 'Volver a la compilación', css: '.cz.ov{background:#fff!important;color:#000;inset:14px max(10px,calc(50% - 400px)) 0;padding:30px max(16px,6%) 60px;box-shadow:2px 2px 0 #0006}.cz a{color:#00c}' },
  'netscape-1995': { m: 'over', s: ['#vw'], b: 'Atrás', css: '.cz.ov{background:#c0c0c0!important;color:#000}.cz a{color:#00e}' },
  'neubrutalism': { m: 'in', s: ['.wrap'], b: 'VOLVER' },
  'neumorphism': { m: 'in', s: ['main.content'], b: 'Volver' },
  'nokia-3310-2000': { m: 'over', s: ['.lc'], b: 'Atrás', css: '.cz.ov{background:#a3b86c!important;color:#141d08;font:700 13px/1.4 "Courier New",monospace;padding:6px 8px 30px}.cz a{color:#141d08}.cz h2,.cz h3{font-size:1.1em}.cz img,.cz video{filter:grayscale(1) contrast(1.35)}' },
  'orkut-2004': { m: 'in', s: ['main>div:nth-of-type(1)', 'main'], b: 'voltar' },
  'palm-os-1997': { m: 'over', s: ['#wr'], b: 'Listo', css: '.cz.ov{background:#b9c4a2!important;color:#1a2016;font:16px/22px PT,Geneva,monospace;padding:8px 8px 40px}.cz a{color:#1a2016}.cz h2,.cz h3{font-size:1.1em}.cz img,.cz video{filter:grayscale(1) contrast(1.35)}' },
  'periodico-1896': { m: 'in', s: ['#page'], b: 'Volver a la portada', keep: '.nav' },
  'photoshop-1994': { m: 'over', s: ['main'], b: 'Volver al lienzo', css: '.cz.ov{background:#fff!important;color:#000;inset:14px max(10px,calc(50% - 400px)) 0;padding:30px max(16px,6%) 60px;box-shadow:2px 2px 0 #0006}.cz a{color:#00c}' },
  'powerpoint-1997': { m: 'over', s: ['main', 'body'], b: 'Volver a la diapositiva', css: '.cz.ov{background:#fff!important;color:#000;inset:14px max(10px,calc(50% - 400px)) 0;padding:30px max(16px,6%) 60px;box-shadow:2px 2px 0 #0006}.cz a{color:#00c}' },
  'psicodelia-1967': { m: 'over', s: ['body'], b: 'Volver al cartel' },
  'punk-1977': { m: 'over', s: ['body'], b: 'VOLVER', css: '.cz.ov{background:#f2efe6!important;color:#111}.cz a{color:#c2004d}' },
  'reddit-2005': { m: 'in', s: ['main'], b: 'volver a lo caliente' },
  'rincon-del-vago-1999': { m: 'in', s: ['main'], b: 'Volver al rincón' },
  'skeuomorphism': { m: 'in', s: ['.wrap'], b: 'Volver' },
  'skype-2005': { m: 'over', s: ['#lg'], b: 'Volver al chat' },
  'spacejam-1996': { m: 'over', s: ['body'], b: 'Volver al planeta', css: '.cz.ov{color:#fff}.cz p,.cz li{color:#fff}' },
  'stackoverflow-2008': { m: 'in', s: ['#v'], b: 'volver a la pregunta' },
  'starmedia-1999': { m: 'in', s: ['main'], b: 'Volver' },
  'suizo-1957': { m: 'over', s: ['body'], b: 'Volver al índice' },
  'taringa-2010': { m: 'in', s: ['main'], b: 'Volver al post' },
  'teletexto-1980': { m: 'over', s: ['#tb'], b: 'VOLVER A LA PÁGINA', css: '.cz.ov{background:#000!important;color:#fff;font:20px/1.4 TX,"Courier New",monospace}.cz a{color:#0ff}.cz h2,.cz h3{color:#ff0;font-size:1.15em}.cz b,.cz strong{color:#0f0}' },
  'thefacebook-2004': { m: 'in', s: ['.bd main'], b: '[ volver ]' },
  'tumblr-2009': { m: 'in', s: ['main'], b: 'volver al blog', css: '.cz{background:#fff;color:#444;border-radius:8px;padding:24px 28px 40px}.cz a{color:#2b5c86}.cz h2,.cz h3{color:#222}' },
  'twitter-2006': { m: 'in', s: ['main>div', 'main'], b: 'volver' },
  'vaporwave-2012': { m: 'over', s: ['#w-obras .bd', 'body'], b: '戻る Volver', css: '.cz.ov{background:#1a0636!important;color:#ffd9f7}.cz a{color:#7ff}.cz h2,.cz h3{color:#ff8ae2}' },
  'visicalc-1979': { m: 'over', s: ['.gl'], b: 'Volver a la hoja', css: '.cz.ov{background:#04140a!important;color:#6df08a;font:15px/1.5 "Courier New",monospace}.cz a{color:#c9ffd5}.cz img,.cz video{filter:grayscale(1) sepia(1) hue-rotate(70deg) saturate(2.5)}' },
  'web-1991': { m: 'in', s: ['.doc'], b: 'Back' },
  'web-2-0': { m: 'in', s: ['main'], b: 'Volver' },
  'wii-2006': { m: 'over', s: ['body'], b: 'Menú de Wii', css: '.cz.ov{background:#eef6fa!important;color:#444}.cz a{color:#0878a8}' },
  'wikipedia-2001': { m: 'in', s: ['#v'], b: 'Volver al artículo' },
  'winamp-1998': { m: 'over', s: ['#mb .z'], b: 'Volver', css: '.cz.ov{background:#000!important;color:#00e000}.cz a{color:#fff}' },
  'windows-1-0': { m: 'over', s: ['.app .content', '.tiles'], b: 'Volver', css: '.cz img,.cz video{filter:grayscale(1) contrast(1.35)}' },
  'windows-3-1': { m: 'over', s: ['#content', '#win'], b: 'Volver' },
  'word-1997': { m: 'over', s: ['main', 'body'], b: 'Volver al documento', css: '.cz.ov{background:#fff!important;color:#000;inset:14px max(10px,calc(50% - 400px)) 0;padding:30px max(16px,6%) 60px;box-shadow:2px 2px 0 #0006}.cz a{color:#00c}' },
  'xerox-star-1981': { m: 'over', s: ['#ws'], b: 'Volver al escritorio', css: '.cz.ov{background:#fff!important;color:#000;font-size:15px}.cz p,.cz li{font-size:15px;line-height:1.5}.cz a{color:#000}.cz img,.cz video{filter:grayscale(1) contrast(1.35)}' },
  'y2k': { m: 'over', s: ['body'], b: 'Volver', css: '.cz.ov{background:linear-gradient(#0b1a4a,#23376f)!important;color:#e8f4ff}.cz a{color:#8ff}' },
  'yahoo-1994': { m: 'in', s: ['main'], b: 'Volver al directorio' },
  'youtube-2005': { m: 'in', s: ['main .g>div', 'main'], b: 'Volver al video' },
};

const CSS = `
.cz{box-sizing:border-box;width:100%;min-width:0;grid-column:1/-1;flex:1 1 100%;padding:14px 16px 56px;line-height:1.55;text-align:left;text-indent:0;white-space:normal;overflow-wrap:break-word;outline:0;cursor:auto;user-select:text;-webkit-user-select:text}
.cz.ov{position:absolute;inset:0;width:auto;height:auto;z-index:70;overflow:auto;overscroll-behavior:contain;margin:0;touch-action:auto}
body>.cz.ov{position:fixed;z-index:1400;padding:28px max(16px,calc(50% - 380px)) 90px}
.cz>*{max-width:70ch}.cz>.cz-i{max-width:760px}
.cz p,.cz ul,.cz ol{margin:0 0 .85em}.cz ul,.cz ol{padding-left:1.35em}.cz ul{list-style:disc}.cz ol{list-style:decimal}.cz li{margin:0 0 .35em;display:list-item}
.cz h2{margin:.35em 0 .3em;line-height:1.2}.cz h3,.cz h4{margin:1.3em 0 .4em;line-height:1.25}
.cz img,.cz video{max-width:100%;height:auto;display:inline-block}.cz video{width:100%;background:#000}.cz .phones{display:flex;gap:8px}.cz .phones img{width:31%}
.cz code{font-family:"Courier New",Courier,monospace}.cz pre{white-space:pre-wrap;overflow-wrap:anywhere}
.cz .cz-n{display:flex;flex-wrap:wrap;gap:4px 18px;max-width:none}.cz .cz-n a,.cz button{cursor:pointer}
.cz .cz-u{font-weight:700;overflow-wrap:anywhere}
.cz-off{display:none!important}
`;

/* Va al principio del documento para que sus oyentes corran antes que los de la versión. */
const CLIENT = `
(function(V){
var D=document,W=window,data,art,host,off=[],mine=false,back,last,title,wy=0,hy=0;
function key(h){var m=/^#(caso-[\\w-]+|todo|(?:sitio|foto)=.+)$/.exec(h||'');return m&&m[1]}
function load(){return data||(data=fetch('${FILE}').then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(e){data=null;throw e}))}
function text(s){var e=D.createElement('i');e.textContent=s;return e.innerHTML}
function doc(j,k){
  if(k==='todo')return {t:'Todo el portafolio',h:j.todo};
  if(k.indexOf('foto=')===0){var f=decodeURIComponent(k.slice(5)),im=D.querySelector('a[href="'+f+'"]'),al=im?im.textContent.trim().replace(/^\\[|\\]$/g,''):'Imagen';return {t:al,h:'<h2>'+text(al)+'</h2><p class="cz-i"><img src="'+text(f).replace(/"/g,'&quot;')+'" alt="'+text(al).replace(/"/g,'&quot;')+'"></p>'}}
  if(k.indexOf('sitio=')===0){var u=decodeURIComponent(k.slice(6)),n=j.sitios[u];if(!n)try{n=new URL(u).hostname.replace(/^www\\./,'')}catch(e){n=u}
    return {t:n,h:'<h2>'+text(n)+'</h2><p>Está fuera de esta versión, así que aquí no se abre. Esta es la dirección, por si quieres ir después:</p><p class="cz-u">'+text(u)+'</p><p><button type="button" data-copia="'+text(u).replace(/"/g,'&quot;')+'">Copiar dirección</button> <span role="status"></span></p>'}}
  return j.casos[k.slice(5)]||{t:'No está',h:'<h2>Ese caso no existe</h2><p><a href="#todo">Ver todo el portafolio</a></p>'};
}
function pretty(h){var k=key(h);return !k?h:k==='todo'?'ivansantander.com':k.indexOf('caso-')===0?'ivansantander.com/'+k.slice(5):decodeURIComponent(k.slice(k.indexOf('=')+1)).replace(/^https?:\\/\\/(www\\.)?|\\/$/g,'')}
W.LECTOR={load:load,doc:doc,key:key,pretty:pretty};
if(!V)V={m:'over',s:['body']};
function seen(e){return e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'}
function find(){for(var i=0;i<V.s.length;i++){var l=D.querySelectorAll(V.s[i]);for(var j=0;j<l.length;j++)if(l[j]===D.body||seen(l[j]))return l[j]}return D.querySelector('main')||D.body}
function solid(e){for(;e;e=e.parentElement){var c=getComputedStyle(e).backgroundColor;if(c&&!/rgba\\(.*, 0(\\.\\d+)?\\)|transparent/.test(c))return c}return '#fff'}
function lum(c){var m=(c.match(/[\\d.]+/g)||[0,0,0]).slice(0,3).map(function(x){x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*m[0]+.7152*m[1]+.0722*m[2]}
function ratio(a,b){a=lum(a);b=lum(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
/* La versión manda en los colores; si un texto o un enlace no se lee sobre su fondo, se corrige solo. */
function legible(){
  for(var e=art,bg;e;e=e.parentElement){var c=getComputedStyle(e);if(c.backgroundImage!=='none')return;if(!/^rgba\\(.*, 0(\\.\\d+)?\\)$|transparent/.test(c.backgroundColor)){bg=c.backgroundColor;break}}
  bg=bg||'rgb(255,255,255)';var dark=lum(bg)<.2,ink=dark?'#fff':'#111',blue=dark?'#9cc8ff':'#0b3fb0';
  [].forEach.call(art.querySelectorAll('h2,h3,h4,p,li,b,strong,small,a'),function(x){var c=getComputedStyle(x);if(c.backgroundColor!=='rgba(0, 0, 0, 0)'||c.backgroundImage!=='none')return;if(ratio(c.color,bg)<4.5)x.style.color=x.tagName==='A'?(ratio(dark?'rgb(156,200,255)':'rgb(11,63,176)',bg)<4.5?ink:blue):ink})}
function drop(){
  if(!art)return;off.forEach(function(e){e.classList.remove('cz-off')});off=[];art.remove();art=null;D.title=title;host.scrollTop=hy;W.scrollTo(0,wy);
  if(last&&last.isConnected)last.focus({preventScroll:true});last=null}
function close(){if(!art)return;if(mine){mine=false;history.back()}else{try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}drop()}
function show(k){
  load().then(function(j){var d=doc(j,k);if(W.OS&&W.OS.lector)return W.OS.lector(k,d);paint(k,d,j)},function(){paint(k,{t:'Sin conexión',h:'<h2>No se pudo cargar</h2><p><a href="#'+k+'">Volver a intentarlo</a></p>'},null)})}
function paint(k,d,j){
  if(!art){
    last=D.activeElement;title=D.title;wy=W.scrollY;host=find();hy=host.scrollTop;
    art=D.createElement('div');art.className='cz'+(V.m==='over'?' ov':'');art.tabIndex=-1;art.setAttribute('role','region');
    if(V.m==='over'){var cs=getComputedStyle(host);if(host!==D.body&&cs.position==='static')host.style.position='relative';art.style.background=solid(host);host.scrollTop=0}
    else{[].forEach.call(host.children,function(e){if(!/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName)&&!(V.keep&&e.matches(V.keep))&&!e.classList.contains('cz-off')){e.classList.add('cz-off');off.push(e)}})}
    host.appendChild(art);
    ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchmove','touchend','wheel','dblclick','contextmenu','dragstart'].forEach(function(t){art.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
  }
  art.setAttribute('aria-label',d.t);D.title=d.t+' · '+title;
  var i=j&&k.indexOf('caso-')===0?j.orden.indexOf(k.slice(5)):-1,n='<p class="cz-n"><a href="#volver">\\u2039 '+(V.b||'Volver')+'</a>'+(i<0?'':'<a href="#caso-'+j.orden[(i+1)%j.orden.length]+'">Siguiente: '+text(j.casos[j.orden[(i+1)%j.orden.length]].t)+' \\u203a</a>')+'</p>';
  art.innerHTML=n+d.h+(i<0?'':n);art.scrollTop=0;legible();
  if(V.m==='over'&&host!==D.body){var q=host.getBoundingClientRect();if(q.top<0||q.top>innerHeight*.6)host.scrollIntoView({block:'start'})}
  if(V.m==='in'){host.scrollTop=0;var y=art.getBoundingClientRect().top;if(y<0||y>innerHeight*.6)art.scrollIntoView({block:'start'})}
  art.focus({preventScroll:true});
}
function go(k){
  if(W.OS){show(k);return}
  try{if(art)history.replaceState(history.state,'','#'+k);else{history.pushState({caso:1},'','#'+k);mine=true}}catch(e){}
  show(k)}
function out(u){return '#sitio='+encodeURIComponent(u)}
function link(a){
  var h=a.getAttribute('href')||a.getAttribute('xlink:href')||'',k=key(h);if(k)return k;
  if(/^https?:/i.test(h)&&new URL(h,location.href).origin!==location.origin)return key(out(h));
  var m=/^\\/(?:trabajo|en\\/work)\\/([\\w-]+)/.exec(h);if(m)return 'caso-'+m[1];if(/^\\/img\\//.test(h))return 'foto='+encodeURIComponent(h);return h==='/'||/^\\/(en|trabajo|sobre-mi|v1)\\//.test(h)?'todo':null}
W.addEventListener('click',function(e){
  var t=e.target,a=t.closest&&t.closest('a');
  if(art&&art.contains(t)){
    var c=t.closest('[data-copia]');
    if(c){e.stopImmediatePropagation();var s=art.querySelector('[role=status]'),ok=function(){s.textContent='Copiada'},no=function(){s.textContent='Cópiala a mano: está arriba'};if(navigator.clipboard)navigator.clipboard.writeText(c.dataset.copia).then(ok,no);else no();return}
    if(a){e.preventDefault();e.stopImmediatePropagation();if(a.getAttribute('href')==='#volver')close();else{var q=link(a);if(q)go(q)}return}
    e.stopImmediatePropagation();return}
  if(a&&!(W.OS&&a.classList.contains('fi'))){var k=link(a);if(k){e.preventDefault();e.stopImmediatePropagation();go(k);return}}
  if(art&&!t.closest('#fs')){if(V.m==='over'&&host!==D.body){if(!a){e.preventDefault();e.stopImmediatePropagation();close()}}else if(V.m==='in'&&t.closest('a,button,input,select,label,[role=button],[tabindex]')){if(mine){mine=false;try{history.replaceState(null,'',location.pathname+location.search)}catch(x){}}drop()}}
},true);
W.addEventListener('auxclick',function(e){var a=e.target.closest&&e.target.closest('a');if(a&&link(a))e.preventDefault()},true);
['pointerdown','mousedown','touchstart'].forEach(function(t){W.addEventListener(t,function(e){if(art&&V.m==='over'&&!art.contains(e.target)&&!(e.target.closest&&e.target.closest('#fs,a')))e.stopImmediatePropagation()},true)});
['keydown','keyup','keypress'].forEach(function(t){W.addEventListener(t,function(e){if(!art)return;e.stopImmediatePropagation();if(t==='keydown'&&(e.key==='Escape'||(e.key==='Backspace'&&!/INPUT|TEXTAREA/.test(e.target.tagName)))){e.preventDefault();close()}},true)});
W.addEventListener('hashchange',function(e){
  var n=key(new URL(e.newURL).hash),o=key(new URL(e.oldURL).hash);if(!n&&!o)return;e.stopImmediatePropagation();
  if(n){if(!art)mine=true;show(n)}else{mine=false;drop()}
},true);
W.addEventListener('popstate',function(e){if(key(location.hash)||art){e.stopImmediatePropagation();if(!key(location.hash)){mine=false;drop()}}},true);
var open=W.open;W.open=function(u){var s=String(u||''),k=key(s.slice(s.indexOf('#')))||(/^https?:/i.test(s)&&new URL(s).origin!==location.origin?key(out(s)):null);if(k){go(k);return null}return open.apply(W,arguments)};
var first=key(location.hash);if(first)W.addEventListener('load',function(){setTimeout(function(){show(first)},60)});
})`;

/** Deja el HTML de una versión sin salidas y con el lector puesto. */
export function seal(/** @type {string} */ slug, /** @type {string} */ body, /** @type {{m:'in'|'over', s:string[], b?:string, keep?:string, css?:string}|undefined} */ vista = VIEWS[slug]) {
  const os = /window\.OS=/.test(body);
  if (!os && !vista) throw new Error(`Falta "${slug}" en VIEWS (src/data/versions/_lector.mjs) o `lector` en su renderizador: ¿dónde se abre un caso?`);
  const html = body
    .replace(/(<a\b[^>]*?\bhref=")(https?:\/\/[^"]+)"/gi, (_, a, u) => `${a}${siteUrl(u.replace(/&amp;/g, '&'))}"`)
    .replace(/(\bhref=\\?["'])\/(\\?["'])/gi, '$1#todo$2')
    .replace(/(location(?:\.href)?\s*=\s*["'])\/(["'])/g, '$1#todo$2')
    .replace(/<a\b([^>]*?\bhref="\/cv\/[^"]+")\s+target="_blank"/gi, '<a download$1')
    .replace(/(<a\b[^>]*?\bhref="#(?:caso-|todo|sitio=)[^>]*?)\s+target="?_\w+"?/gi, '$1')
    .replace(/(<a\b[^>]*?\bhref="#(?:caso-|todo|sitio=)[^>]*?)\s+rel="noopener noreferrer"/gi, '$1');
  const v = vista;
  const conf = os ? 'null' : JSON.stringify({ m: v.m, s: v.s, b: v.b, keep: v.keep });
  return `<style>${CSS}${v?.css || ''}</style><script>${CLIENT}(${conf});</script>${html}`;
}
