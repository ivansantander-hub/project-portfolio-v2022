// @ts-check
/**
 * Genera el cuerpo del catálogo de la portada `/versions/` desde la fuente única
 * `index.mjs` (`versions`). La plantilla `src/pages/versions.html` aporta el
 * estilo CRT, el sonido y la navegación con teclado; aquí solo se arman las
 * filas, agrupadas por categoría y ordenadas por año. El build sustituye el
 * marcador `<!--VERSIONS_CATALOG-->` por el resultado de `renderCatalog()` y
 * `<!--VERSIONS_TOTAL-->` por `versions.length`, de modo que la lista nunca se
 * desajusta del registro: añadir una versión en `index.mjs` la pinta aquí sola.
 */

import { esc } from './_shared.mjs';

/**
 * Metadatos de presentación de cada categoría, en el orden en que se muestran.
 * `noun`/`nounPlural` alimentan el conteo (lo recalcula el JS de la plantilla a
 * partir del DOM, pero también se escribe aquí como respaldo sin JS).
 * @type {{ id: import('../portfolio.types.d.ts').VersionCategory, dir: string, aria: string, noun: string, nounPlural: string }[]}
 */
const CATEGORIES = [
  { id: 'web', dir: '~/diseño-web', aria: 'Versiones de diseño web', noun: 'estilo', nounPlural: 'estilos' },
  { id: 'os', dir: '~/sistemas-operativos', aria: 'Versiones inspiradas en sistemas operativos', noun: 'interfaz', nounPlural: 'interfaces' },
  { id: 'site', dir: '~/sitios-iconicos', aria: 'Versiones inspiradas en sitios web icónicos', noun: 'sitio', nounPlural: 'sitios' },
  { id: 'app', dir: '~/aplicaciones-iconicas', aria: 'Versiones inspiradas en programas icónicos', noun: 'programa', nounPlural: 'programas' },
  { id: 'device', dir: '~/aparatos', aria: 'Versiones inspiradas en teléfonos, consolas y terminales', noun: 'aparato', nounPlural: 'aparatos' },
  { id: 'game', dir: '~/videojuegos', aria: 'El portafolio dentro de videojuegos icónicos', noun: 'juego', nounPlural: 'juegos' },
];

/** Una fila: año + nombre + flecha. La miniatura solo se pide en la vista de galería. */
function row(/** @type {import('../portfolio.types.d.ts').VersionCatalogEntry} */ v) {
  return `      <a class="row" href="/versions/${esc(v.slug)}/" data-shot="/img/versions/${esc(v.slug)}.jpg" data-hint="${esc(v.hint)}" data-y="${v.year}"><img class="th" src="/img/versions/${esc(v.slug)}.jpg" alt="" width="640" height="400" loading="lazy"><span class="yr">${v.year}</span><span class="nm">${esc(v.name)}</span><span class="ar">→</span></a>`;
}

/** El rango de años «1991–2022» (o solo «1991» si todas son del mismo año). */
function yearRange(/** @type {number[]} */ years) {
  if (!years.length) return '';
  const min = Math.min(...years), max = Math.max(...years);
  return min + (max !== min ? '\u2013' + max : '');
}

/** Un grupo: cabecera `~/dir ── N nombre · rango` + su `<nav>` de filas. */
function group(
  /** @type {typeof CATEGORIES[number]} */ cat,
  /** @type {import('../portfolio.types.d.ts').VersionCatalogEntry[]} */ items,
) {
  const sorted = [...items].sort((a, b) => a.year - b.year || a.name.localeCompare(b.name, 'es'));
  const n = sorted.length;
  const label = n === 1 ? cat.noun : cat.nounPlural;
  const range = yearRange(sorted.map(v => v.year));
  const count = `${n} ${label}${range ? ' \u00b7 ' + range : ''}`;
  if (!n) return '';
  return `    <div class="grp">${cat.dir} <span class="c">\u2500\u2500 <span data-count data-noun="${cat.noun}" data-noun-plural="${cat.nounPlural}">${count}</span></span></div>
    <nav aria-label="${esc(cat.aria)}">
${sorted.map(row).join('\n')}
    </nav>`;
}

/** Botones para saltar a una sección; «tiempo» mezcla todas en una sola línea. */
export const renderFilters = (/** @type {import('../portfolio.types.d.ts').VersionCatalogEntry[]} */ versions) => `<div class="jump" role="group" aria-label="Secciones">${[['', 'todo'], ...CATEGORIES.filter(c => versions.some(v => v.category === c.id)).map(c => [c.dir, c.dir.slice(2)]), ['tiempo', 'línea del tiempo']].map(([k, l], i) => `<button type="button" data-jump="${esc(k)}" aria-pressed="${!i}">${esc(l)}</button>`).join('')}<button type="button" id="azar">sorpréndeme</button></div>`;

/**
 * El bloque completo del catálogo (los grupos de versiones + el grupo externo
 * `~/juego`, que no es un renderizador y por eso va aparte y sin contar en
 * el total, con `data-no-total`).
 * @param {import('../portfolio.types.d.ts').VersionCatalogEntry[]} versions
 */
export function renderCatalog(versions) {
  const blocks = CATEGORIES.map(cat => group(cat, versions.filter(v => v.category === cat.id)));
  const games = `    <div class="grp">~/juego <span class="c">\u2500\u2500 <span data-count data-noun="juego">2 juegos</span></span></div>
    <nav aria-label="Juegos" data-no-total>
      <a class="row" href="/juego/" data-shot="/img/versions/juego.jpg" data-hint="25 carros, 25 pistas, nitro, jefes y una historia. Todo dibujado con c\u00f3digo."><img class="th" src="/img/versions/juego.jpg" alt="" width="640" height="400" loading="lazy"><span class="yr">\u25b6</span><span class="nm">Carritos \u2014 una carrera dibujada a l\u00e1piz</span><span class="ar">\u2192</span></a>
      <a class="row" href="/taller/" data-shot="/img/versions/taller.jpg" data-hint="Acertijos en 3D: cada forma de dibujar el mundo cambia sus reglas. Prototipo de un cuarto."><img class="th" src="/img/versions/taller.jpg" alt="" width="640" height="400" loading="lazy"><span class="yr">\u25b6</span><span class="nm">El taller \u2014 acertijos en l\u00e1piz, p\u00edxel y plano (prototipo)</span><span class="ar">\u2192</span></a>
    </nav>`;
  return blocks.filter(Boolean).concat(games).join('\n\n');
}
