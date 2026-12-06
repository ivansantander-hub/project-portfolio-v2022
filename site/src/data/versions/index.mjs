// @ts-check
/**
 * Registro de renderizadores de versión.
 *
 * Cada entrada produce una página bajo `/versions/<slug>/` desde la fuente única
 * `src/data/portfolio.mjs`. `scripts/build-content.mjs` recorre este array y
 * escribe cada versión en `.build/pages/versions/`. Para añadir una versión con
 * contenido real: crear su renderizador y sumarlo aquí (los placeholders de
 * `src/pages/versions/` siguen siendo páginas sueltas hasta que se migran).
 */

import web1991 from './web-1991.mjs';
import geocities from './geocities.mjs';
import aqua from './aqua.mjs';
import skeuomorphism from './skeuomorphism.mjs';

/** @type {import('../portfolio.types.d.ts').VersionRenderer[]} */
export const versionRenderers = [web1991, geocities, aqua, skeuomorphism];
