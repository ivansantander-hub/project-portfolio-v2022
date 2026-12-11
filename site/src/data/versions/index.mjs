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
import altavista1995 from './altavista-1995.mjs';
import google1998 from './google-1998.mjs';
import friendster2003 from './friendster-2003.mjs';
import connectu2003 from './connectu-2003.mjs';
import thefacebook2004 from './thefacebook-2004.mjs';
import myspace2005 from './myspace-2005.mjs';
import hi52006 from './hi5-2006.mjs';
import taringa2010 from './taringa-2010.mjs';

/** @type {import('../portfolio.types.d.ts').VersionRenderer[]} */
export const versionRenderers = [web1991, geocities, aqua, windows1, amigaWorkbench, nextstep, system7, windows31, magicCap, windows95, microsoftBob, linuxX11, windows98, windowsXp, kdeClasico, gnome2, ubuntuUnity, windowsVista, iphoneOs, windows7, web20, frutigerAero, skeuomorphism, metro, flat, material, brutalism, minimalism, neumorphism, glassmorphism, neubrutalism, aurora, claymorphism, bento, y2k, windows10, windows11, gnomeModerno, aiSpatial, cern1991, yahoo1994, altavista1995, google1998, friendster2003, connectu2003, thefacebook2004, myspace2005, hi52006, taringa2010];
