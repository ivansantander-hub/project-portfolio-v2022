// @ts-check
/** Utilidades comunes a todos los renderizadores de `/versions/`. */

export const esc = (/** @type {unknown} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Pantallas reales de un caso: una captura, o varias de móvil en fila. */
export function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  const img = (/** @type {import('../portfolio.types.d.ts').MediaImage} */ im, /** @type {string} */ cls) =>
    `<img class="${cls}" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
  return m.kind === 'phones'
    ? `<span class="phones">${m.images.map(im => img(im, 'shot phone')).join('')}</span>`
    : img(m.images[0], 'shot');
}

/** Un caso, abierto dentro de la propia versión (lo atiende `_lector.mjs`). */
export const projectUrl = (/** @type {{slug:string}} */ pr) => `#caso-${pr.slug}`;

/** Una dirección de fuera: la versión la muestra y deja copiarla, pero no sale. */
export const siteUrl = (/** @type {string} */ url) => (url[0] === '#' ? url : `#sitio=${encodeURIComponent(url)}`);

/** La dirección tal cual, para las versiones que la escriben como texto. */
export const plainUrl = (/** @type {string} */ href) => decodeURIComponent(href.replace('#sitio=', ''));

/**
 * Los proyectos dentro de un `<canvas>`: no se ven, pero un lector de pantalla y el teclado sí los encuentran.
 * El lienzo que los lleva usa `role="group"`: con `role="img"` lo de adentro se ignora.
 */
export const canvasList = (/** @type {{projects: {slug: string, title: string}[]}} */ p) =>
  `<ul>${p.projects.map(x => `<li><a href="#caso-${x.slug}">${esc(x.title)}</a></li>`).join('')}</ul>`;
