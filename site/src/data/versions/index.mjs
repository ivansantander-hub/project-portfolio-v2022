// @ts-check
/**
 * Registro y catálogo de las versiones de `/versions/`.
 *
 * Fuente ÚNICA del sistema `/versions/`: membresía, orden, año, categoría y
 * nombre visible, todo aquí. Cada entrada enlaza un renderizador (que mapea la
 * fuente única de contenido `src/data/portfolio.mjs` a su propio diseño) con sus
 * metadatos de catálogo.
 *
 * De este array salen DOS cosas, sin posibilidad de desajuste:
 *   1. Las páginas de cada versión — `scripts/build-content.mjs` recorre
 *      `versionRenderers` y escribe cada una en `.build/pages/versions/`.
 *   2. La portada `/versions/` — el build genera su lista con `renderCatalog`
 *      (`_landing.mjs`) a partir de `versions`; ya NO se escribe a mano.
 *
 * Para AÑADIR una versión: crear su renderizador en `src/data/versions/` e
 * importarlo aquí con una línea `entry(...)`. Aparece sola en la portada.
 */

import web1991 from './web-1991.mjs';
import geocities from './geocities.mjs';
import aqua from './aqua.mjs';
import windows1 from './windows-1-0.mjs';
import windows11 from './windows-11.mjs';
import windows10 from './windows-10.mjs';
import linuxX11 from './linux-x11.mjs';
import kdeClasico from './kde-clasico.mjs';
import gnome2 from './gnome-2.mjs';
import ubuntuUnity from './ubuntu-unity.mjs';
import gnomeModerno from './gnome-moderno.mjs';
import windowsXp from './windows-xp.mjs';
import windows95 from './windows-95.mjs';
import nextstep from './nextstep.mjs';
import amigaWorkbench from './amiga-workbench.mjs';
import system7 from './system-7.mjs';
import windows31 from './windows-3-1.mjs';
import magicCap from './magic-cap.mjs';
import microsoftBob from './microsoft-bob.mjs';
import windows98 from './windows-98.mjs';
import iphoneOs from './iphone-os.mjs';
import windows7 from './windows-7.mjs';
import windowsVista from './windows-vista.mjs';
import web20 from './web-2-0.mjs';
import frutigerAero from './frutiger-aero.mjs';
import skeuomorphism from './skeuomorphism.mjs';
import metro from './metro.mjs';
import flat from './flat.mjs';
import material from './material.mjs';
import brutalism from './brutalism.mjs';
import minimalism from './minimalism.mjs';
import neumorphism from './neumorphism.mjs';
import glassmorphism from './glassmorphism.mjs';
import neubrutalism from './neubrutalism.mjs';
import aurora from './aurora.mjs';
import claymorphism from './claymorphism.mjs';
import bento from './bento.mjs';
import y2k from './y2k.mjs';
import aiSpatial from './ai-spatial.mjs';
import cern1991 from './cern-1991.mjs';
import yahoo1994 from './yahoo-1994.mjs';
import altavista1999 from './altavista-1999.mjs';
import google1998 from './google-1998.mjs';
import friendster2003 from './friendster-2003.mjs';
import connectu2003 from './connectu-2003.mjs';
import thefacebook2004 from './thefacebook-2004.mjs';
import myspace2005 from './myspace-2005.mjs';
import hi52006 from './hi5-2006.mjs';
import taringa2010 from './taringa-2010.mjs';

/**
 * Crea una entrada de catálogo. `slug` se toma del renderizador para que nunca
 * se desajuste del de la URL.
 * @param {import('../portfolio.types.d.ts').VersionRenderer} renderer
 * @param {number} year  Año que marca el ORIGEN del estilo/versión, no su final.
 * @param {import('../portfolio.types.d.ts').VersionCategory} category
 * @param {string} name  Nombre visible en la portada (puede llevar un guiño: «ConnectU · el del pleito»).
 * @param {string} [hint]  Qué vale la pena probar ahí dentro (sale en la vista previa).
 * @returns {import('../portfolio.types.d.ts').VersionCatalogEntry}
 */
const entry = (renderer, year, category, name, hint = '') => ({ renderer, slug: renderer.slug, year, category, name, hint });

/**
 * El catálogo. El orden del array no afecta a la portada (que agrupa por
 * categoría y ordena por año); se mantiene por categoría y cronológico solo
 * para que se lea como una línea del tiempo.
 * @type {import('../portfolio.types.d.ts').VersionCatalogEntry[]}
 */
export const versions = [
  // ── ~/diseño-web — tendencias de interfaz ─────────────────────────────────
  entry(web1991, 1991, 'web', 'Web temprana'),
  entry(geocities, 1994, 'web', 'Web amateur'),
  entry(web20, 2004, 'web', 'Web 2.0 Gloss'),
  entry(frutigerAero, 2006, 'web', 'Frutiger Aero'),
  entry(skeuomorphism, 2007, 'web', 'Esqueumorfismo'),
  entry(flat, 2013, 'web', 'Flat Design'),
  entry(material, 2014, 'web', 'Material'),
  entry(brutalism, 2014, 'web', 'Brutalismo'),
  entry(minimalism, 2015, 'web', 'Minimalismo'),
  entry(neumorphism, 2019, 'web', 'Neumorfismo'),
  entry(glassmorphism, 2020, 'web', 'Glassmorphism'),
  entry(neubrutalism, 2021, 'web', 'Neubrutalismo'),
  entry(aurora, 2021, 'web', 'Aurora / Mesh'),
  entry(claymorphism, 2022, 'web', 'Claymorphism'),
  entry(bento, 2022, 'web', 'Bento Grid'),
  entry(y2k, 2022, 'web', 'Revival Y2K'),

  // ── ~/sistemas-operativos — versiones calcadas de un SO real ──────────────
  entry(windows1, 1985, 'os', 'Windows 1.0'),
  entry(amigaWorkbench, 1988, 'os', 'Amiga Workbench', 'La pelota que rebota, la voz y la Guru Meditation.'),
  entry(nextstep, 1989, 'os', 'NeXTSTEP', 'Explorador por columnas, en el sistema donde nació la web.'),
  entry(system7, 1991, 'os', 'Mac System 7', 'HyperCard, ayuda en globos y vaciar la Papelera.'),
  entry(windows31, 1992, 'os', 'Windows 3.1'),
  entry(magicCap, 1994, 'os', 'Magic Cap · General Magic'),
  entry(windows95, 1995, 'os', 'Windows 95', 'Abre carpetas, juega Buscaminas, dibuja en Paint y apaga el equipo.'),
  entry(microsoftBob, 1995, 'os', 'Microsoft Bob · la casa'),
  entry(linuxX11, 1996, 'os', 'Linux · X11 clásico'),
  entry(windows98, 1998, 'os', 'Windows 98', 'La barra de canales, Internet Explorer 4 y el desfragmentador.'),
  entry(aqua, 2000, 'os', 'Aqua'),
  entry(windowsXp, 2001, 'os', 'Windows XP', 'Escríbeme por Messenger y manda un zumbido.'),
  entry(kdeClasico, 2002, 'os', 'KDE clásico', 'Los consejos de Kandalf, el mago.'),
  entry(gnome2, 2004, 'os', 'GNOME 2', 'Cada carpeta abre su ventana. Cuatro escritorios virtuales.'),
  entry(windowsVista, 2007, 'os', 'Windows Vista · se buguea', 'Abre varias ventanas y mira cómo se va cayendo. Arrastra la que se cuelgue.'),
  entry(iphoneOs, 2007, 'os', 'iPhone OS 1'),
  entry(windows7, 2009, 'os', 'Windows 7 · Aero', 'Arrastra una ventana a un borde y pasa el cursor por la barra.'),
  entry(ubuntuUnity, 2012, 'os', 'Ubuntu · Unity', 'Pulsa Alt y escribe una orden.'),
  entry(metro, 2012, 'os', 'Metro · Windows 8'),
  entry(windows10, 2015, 'os', 'Windows 10', 'Mosaicos vivos y una búsqueda que sí encuentra.'),
  entry(windows11, 2021, 'os', 'Windows 11', 'Widgets y los diseños al pasar por «maximizar».'),
  entry(gnomeModerno, 2021, 'os', 'GNOME moderno', 'Escribe para buscar desde Actividades.'),
  entry(aiSpatial, 2023, 'os', 'visionOS'),

  // ── ~/sitios-iconicos — el portafolio dentro de una web histórica ─────────
  entry(cern1991, 1991, 'site', 'El primer sitio web · CERN'),
  entry(yahoo1994, 1994, 'site', 'Yahoo!', 'Reconstruida desde el HTML original.'),
  entry(google1998, 1998, 'site', 'Google', 'Busca de verdad en el portafolio.'),
  entry(altavista1999, 1999, 'site', 'AltaVista', 'Filtra por imágenes, video o audio.'),
  entry(friendster2003, 2003, 'site', 'Friendster'),
  entry(connectu2003, 2003, 'site', 'ConnectU · el del pleito'),
  entry(thefacebook2004, 2004, 'site', 'Thefacebook'),
  entry(myspace2005, 2005, 'site', 'MySpace'),
  entry(hi52006, 2006, 'site', 'Hi5'),
  entry(taringa2010, 2010, 'site', 'Taringa!', 'Deja puntos y usa las etiquetas.'),
];

/**
 * Los renderizadores, derivados del catálogo. `build-content.mjs` los recorre
 * para escribir las páginas de cada versión.
 * @type {import('../portfolio.types.d.ts').VersionRenderer[]}
 */
export const versionRenderers = versions.map(v => v.renderer);
