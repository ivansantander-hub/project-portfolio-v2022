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
import connectu2004 from './connectu-2004.mjs';
import thefacebook2004 from './thefacebook-2004.mjs';
import myspace2005 from './myspace-2005.mjs';
import hi52006 from './hi5-2006.mjs';
import taringa2010 from './taringa-2010.mjs';
import fotolog2004 from './fotolog-2004.mjs';
import orkut2004 from './orkut-2004.mjs';
import flickr2004 from './flickr-2004.mjs';
import gmail2004 from './gmail-2004.mjs';
import youtube2005 from './youtube-2005.mjs';
import reddit2005 from './reddit-2005.mjs';
import millionDollar2005 from './million-dollar-2005.mjs';
import metroflog2006 from './metroflog-2006.mjs';
import twitter2006 from './twitter-2006.mjs';
import megaupload2007 from './megaupload-2007.mjs';
import periodico1896 from './periodico-1896.mjs';
import constructivismo1920 from './constructivismo-1920.mjs';
import bauhaus1923 from './bauhaus-1923.mjs';
import artDeco1928 from './art-deco-1928.mjs';
import suizo1957 from './suizo-1957.mjs';
import psicodelia1967 from './psicodelia-1967.mjs';
import punk1977 from './punk-1977.mjs';
import memphis1981 from './memphis-1981.mjs';
import grunge1992 from './grunge-1992.mjs';
import vaporwave2012 from './vaporwave-2012.mjs';
import corporateMemphis2018 from './corporate-memphis-2018.mjs';
import liquidGlass2025 from './liquid-glass-2025.mjs';
import xeroxStar1981 from './xerox-star-1981.mjs';
import mac1984 from './mac-1984.mjs';
import atariSt1985 from './atari-st-1985.mjs';
import msDos1987 from './ms-dos-1987.mjs';
import cde1993 from './cde-1993.mjs';
import os2Warp1994 from './os2-warp-1994.mjs';
import beos1998 from './beos-1998.mjs';
import chromeos2011 from './chromeos-2011.mjs';
import macosYosemite2014 from './macos-yosemite-2014.mjs';
import amazon1995 from './amazon-1995.mjs';
import spacejam1996 from './spacejam-1996.mjs';
import hotmail1997 from './hotmail-1997.mjs';
import ebay1997 from './ebay-1997.mjs';
import askjeeves1998 from './askjeeves-1998.mjs';
import apple1998 from './apple-1998.mjs';
import craigslist1999 from './craigslist-1999.mjs';
import rinconDelVago1999 from './rincon-del-vago-1999.mjs';
import starmedia1999 from './starmedia-1999.mjs';
import wikipedia2001 from './wikipedia-2001.mjs';
import stackoverflow2008 from './stackoverflow-2008.mjs';
import github2008 from './github-2008.mjs';
import tumblr2009 from './tumblr-2009.mjs';
import encarta1995 from './encarta-1995.mjs';
import netscape1995 from './netscape-1995.mjs';
import winamp1998 from './winamp-1998.mjs';
import icq1998 from './icq-1998.mjs';
import napster1999 from './napster-1999.mjs';
import msnMessenger2003 from './msn-messenger-2003.mjs';
import instagram2010 from './instagram-2010.mjs';
import teletexto1980 from './teletexto-1980.mjs';
import commodore641982 from './commodore-64-1982.mjs';
import minitel1984 from './minitel-1984.mjs';
import bbs1992 from './bbs-1992.mjs';
import palmOs1997 from './palm-os-1997.mjs';
import nokia33102000 from './nokia-3310-2000.mjs';
import blackberry2006 from './blackberry-2006.mjs';
import wii2006 from './wii-2006.mjs';
import android2008 from './android-2008.mjs';
import visicalc1979 from './visicalc-1979.mjs';
import photoshop1994 from './photoshop-1994.mjs';
import word1997 from './word-1997.mjs';
import powerpoint1997 from './powerpoint-1997.mjs';
import dreamweaver2000 from './dreamweaver-2000.mjs';
import nero2002 from './nero-2002.mjs';
import itunes2003 from './itunes-2003.mjs';
import ares2004 from './ares-2004.mjs';
import googleEarth2005 from './google-earth-2005.mjs';
import skype2005 from './skype-2005.mjs';
import pong1972 from './pong-1972.mjs';
import spaceInvaders1978 from './space-invaders-1978.mjs';
import asteroids1979 from './asteroids-1979.mjs';
import pacMan1980 from './pac-man-1980.mjs';
import tetris1984 from './tetris-1984.mjs';
import mario1985 from './mario-1985.mjs';
import zelda1986 from './zelda-1986.mjs';
import monkeyIsland1990 from './monkey-island-1990.mjs';
import streetFighter1991 from './street-fighter-1991.mjs';
import doom1993 from './doom-1993.mjs';
import pokemon1996 from './pokemon-1996.mjs';
import gta1997 from './gta-1997.mjs';
import losSims2000 from './los-sims-2000.mjs';
import minecraft2011 from './minecraft-2011.mjs';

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
  entry(periodico1896, 1896, 'web', 'Periódico', 'Pide la edición ¡Extra!, marca avisos con lápiz y resuelve el crucigrama.'),
  entry(constructivismo1920, 1920, 'web', 'Constructivismo', 'Golpea con la cuña roja, gira el eje y cambia las tintas del cartel.'),
  entry(bauhaus1923, 1923, 'web', 'Bauhaus', 'Arrastra las piezas: los proyectos están en tinta invisible.'),
  entry(artDeco1928, 1928, 'web', 'Art déco', 'Sube en ascensor y oprime PARE a mitad de camino.'),
  entry(suizo1957, 1957, 'web', 'Estilo suizo', 'Enciende la retícula, cambia el módulo e intenta centrar el texto.'),
  entry(psicodelia1967, 1967, 'web', 'Psicodelia', 'Empuja las letras con el cursor y tócalas para entrar.'),
  entry(punk1977, 1977, 'web', 'Punk', 'Saca copia de la copia, arrastra recortes, pega cinta y toca los acordes.'),
  entry(memphis1981, 1981, 'web', 'Memphis', 'Rearma el mueble, abre cajones y diseña tu propio laminado.'),
  entry(web1991, 1991, 'web', 'Web temprana'),
  entry(grunge1992, 1992, 'web', 'Grunge', 'Mueve la perilla de orden a desorden.'),
  entry(geocities, 1994, 'web', 'Web amateur'),
  entry(web20, 2004, 'web', 'Web 2.0 Gloss'),
  entry(frutigerAero, 2006, 'web', 'Frutiger Aero'),
  entry(skeuomorphism, 2007, 'web', 'Esqueumorfismo'),
  entry(vaporwave2012, 2012, 'web', 'Vaporwave', 'Pon la música, bájale la velocidad y toca el busto.'),
  entry(flat, 2013, 'web', 'Flat Design'),
  entry(material, 2014, 'web', 'Material'),
  entry(brutalism, 2014, 'web', 'Brutalismo'),
  entry(minimalism, 2015, 'web', 'Minimalismo'),
  entry(corporateMemphis2018, 2018, 'web', 'Corporate Memphis', 'Traduce el humo al dato real y alarga los brazos.'),
  entry(neumorphism, 2019, 'web', 'Neumorfismo'),
  entry(glassmorphism, 2020, 'web', 'Glassmorphism'),
  entry(neubrutalism, 2021, 'web', 'Neubrutalismo'),
  entry(aurora, 2021, 'web', 'Aurora / Mesh'),
  entry(claymorphism, 2022, 'web', 'Claymorphism'),
  entry(bento, 2022, 'web', 'Bento Grid'),
  entry(y2k, 2022, 'web', 'Revival Y2K'),
  entry(liquidGlass2025, 2025, 'web', 'Liquid Glass', 'Arrastra la lupa y regula la transparencia.'),

  // ── ~/sistemas-operativos — versiones calcadas de un SO real ──────────────
  entry(xeroxStar1981, 1981, 'os', 'Xerox Star', 'Elige un icono, oprime COPY y señala la impresora.'),
  entry(mac1984, 1984, 'os', 'Macintosh · System 1', 'Mete el disco Trabajo y pinta encima de un caso en MacPaint.'),
  entry(windows1, 1985, 'os', 'Windows 1.0'),
  entry(atariSt1985, 1985, 'os', 'Atari ST · GEM', 'Mete un disquete en B: y abre NOTOCAR.PRG.'),
  entry(msDos1987, 1987, 'os', 'MS-DOS · Norton Commander', 'F10 sale a C:\\>. Ahí prueba FORMAT C: o LADRILLO.'),
  entry(amigaWorkbench, 1988, 'os', 'Amiga Workbench', 'La pelota que rebota, la voz y la Guru Meditation.'),
  entry(nextstep, 1989, 'os', 'NeXTSTEP', 'Explorador por columnas, en el sistema donde nació la web.'),
  entry(system7, 1991, 'os', 'Mac System 7', 'HyperCard, ayuda en globos y vaciar la Papelera.'),
  entry(windows31, 1992, 'os', 'Windows 3.1'),
  entry(cde1993, 1993, 'os', 'CDE · el Unix de oficina', 'Cambia la paleta en el gestor de estilos y escribe xeyes en la terminal.'),
  entry(magicCap, 1994, 'os', 'Magic Cap · General Magic'),
  entry(os2Warp1994, 1994, 'os', 'OS/2 Warp', 'Arrastra un trabajo a la trituradora y suelta un color sobre una ventana.'),
  entry(windows95, 1995, 'os', 'Windows 95', 'Abre carpetas, juega Buscaminas, dibuja en Paint y apaga el equipo.'),
  entry(microsoftBob, 1995, 'os', 'Microsoft Bob · la casa'),
  entry(linuxX11, 1996, 'os', 'Linux · X11 clásico'),
  entry(windows98, 1998, 'os', 'Windows 98', 'La barra de canales, Internet Explorer 4 y el desfragmentador.'),
  entry(beos1998, 1998, 'os', 'BeOS', 'Arranca la tetera de su ventana y déjala viva en el escritorio.'),
  entry(aqua, 2000, 'os', 'Aqua'),
  entry(windowsXp, 2001, 'os', 'Windows XP', 'Escríbeme por Messenger y manda un zumbido.'),
  entry(kdeClasico, 2002, 'os', 'KDE clásico', 'Los consejos de Kandalf, el mago.'),
  entry(gnome2, 2004, 'os', 'GNOME 2', 'Cada carpeta abre su ventana. Cuatro escritorios virtuales.'),
  entry(windowsVista, 2007, 'os', 'Windows Vista · se buguea', 'Abre varias ventanas y mira cómo se va cayendo. Arrastra la que se cuelgue.'),
  entry(iphoneOs, 2007, 'os', 'iPhone OS 1'),
  entry(windows7, 2009, 'os', 'Windows 7 · Aero', 'Arrastra una ventana a un borde y pasa el cursor por la barra.'),
  entry(chromeos2011, 2011, 'os', 'Chrome OS', 'Apaga el wifi para jugar, o busca la actualización de 2012.'),
  entry(ubuntuUnity, 2012, 'os', 'Ubuntu · Unity', 'Pulsa Alt y escribe una orden.'),
  entry(metro, 2012, 'os', 'Metro · Windows 8'),
  entry(macosYosemite2014, 2014, 'os', 'OS X Yosemite', 'Barra espaciadora sobre un archivo, y Time Machine por la trayectoria.'),
  entry(windows10, 2015, 'os', 'Windows 10', 'Mosaicos vivos y una búsqueda que sí encuentra.'),
  entry(windows11, 2021, 'os', 'Windows 11', 'Widgets y los diseños al pasar por «maximizar».'),
  entry(gnomeModerno, 2021, 'os', 'GNOME moderno', 'Escribe para buscar desde Actividades.'),
  entry(aiSpatial, 2023, 'os', 'visionOS'),

  // ── ~/sitios-iconicos — el portafolio dentro de una web histórica ─────────
  entry(cern1991, 1991, 'site', 'El primer sitio web · CERN'),
  entry(yahoo1994, 1994, 'site', 'Yahoo!', 'Reconstruida desde el HTML original.'),
  entry(amazon1995, 1995, 'site', 'Amazon', 'Pide -1 libros en la canasta y paga: suena la campana.'),
  entry(spacejam1996, 1996, 'site', 'Space Jam', 'Velocidad warp, y dispárales a los asteroides con proyectos.'),
  entry(hotmail1997, 1997, 'site', 'Hotmail', 'Borra los gatos y vacía la papelera: entran dos casos más.'),
  entry(ebay1997, 1997, 'site', 'eBay', 'Puja y aguanta hasta el último segundo, si te dejan.'),
  entry(google1998, 1998, 'site', 'Google', 'Busca de verdad en el portafolio.'),
  entry(askjeeves1998, 1998, 'site', 'Ask Jeeves', 'Pregúntale si Iván sabe Kubernetes, o cuánto es 12 por 12.'),
  entry(apple1998, 1998, 'site', 'Apple · la del iMac', 'Cambia el color, enciéndelo y prueba el ratón redondo.'),
  entry(altavista1999, 1999, 'site', 'AltaVista', 'Filtra por imágenes, video o audio.'),
  entry(craigslist1999, 1999, 'site', 'craigslist', 'Cambia de ciudad, publica un aviso y confirma el temblor.'),
  entry(rinconDelVago1999, 1999, 'site', 'El Rincón del Vago', 'Baja un trabajo y pulsa «¡Que viene el profe!».'),
  entry(starmedia1999, 1999, 'site', 'StarMedia', 'Manda una postal, vota y pasa el portal a Brasil.'),
  entry(wikipedia2001, 2001, 'site', 'Wikipedia', 'Edita GuerraDeEdiciones y espera a que te reviertan.'),
  entry(friendster2003, 2003, 'site', 'Friendster', '¿A cuántos grados estás de Iván? Descúbrelo.'),
  entry(connectu2004, 2004, 'site', 'ConnectU · el del pleito', 'Cámbiala a HarvardConnection y da tu veredicto del pleito.'),
  entry(thefacebook2004, 2004, 'site', 'Thefacebook', 'Da un toque, edita el muro entero y mira la red de amigos.'),
  entry(fotolog2004, 2004, 'site', 'Fotolog', 'Firma hasta llenar las 20 y regálale la Gold Camera.'),
  entry(orkut2004, 2004, 'site', 'orkut', 'Califica confiable, genial y sexy, y deja scraps hasta tumbar el servidor.'),
  entry(flickr2004, 2004, 'site', 'Flickr', 'Dibuja una nota sobre una foto y mira cómo sube en Explorar.'),
  entry(gmail2004, 2004, 'site', 'Gmail', 'Busca label:trabajo is:starred, archiva, deshaz y toca el contador de MB.'),
  entry(myspace2005, 2005, 'site', 'MySpace', 'Pon la canción, ordena el Top 8 y daña el diseño con HTML.'),
  entry(youtube2005, 2005, 'site', 'YouTube', 'Dale play a un caso y luego pásate al módem de 56k.'),
  entry(reddit2005, 2005, 'site', 'reddit', 'Vota y mira cómo se reordena la lista.'),
  entry(millionDollar2005, 2005, 'site', 'El millón de píxeles', 'Compra un bloque libre por $0 y píntalo.'),
  entry(hi52006, 2006, 'site', 'Hi5', 'Edita el HTML del perfil, regala Fives y firma el libro.'),
  entry(metroflog2006, 2006, 'site', 'Metroflog', 'Cámbiale la plantilla, vota y convierte tu nick en ~*- bOnItO -*~'),
  entry(twitter2006, 2006, 'site', 'twttr · Twitter', 'Escribe en 140, manda WHOIS IVAN por SMS y refresca hasta saturarlo.'),
  entry(megaupload2007, 2007, 'site', 'Megaupload', 'Copia las letras, reinicia el módem y baja el .txt de verdad.'),
  entry(stackoverflow2008, 2008, 'site', 'Stack Overflow', 'Vota en contra de un mal consejo y pregunta algo repetido.'),
  entry(github2008, 2008, 'site', 'GitHub', 'Haz un fork, edita un archivo y mira crecer tu rama en Red.'),
  entry(tumblr2009, 2009, 'site', 'Tumblr', 'Recorre con J y K, rebloguea y cambia el tema.'),
  entry(taringa2010, 2010, 'site', 'Taringa!', 'Da puntos, comenta, crea un post y sube de rango.'),


  // ── ~/aplicaciones-iconicas — programas que todos tuvimos abiertos ───────
  entry(visicalc1979, 1979, 'app', 'VisiCalc', 'Carga el disquete «Dos opciones», cambia cifras y escribe 1+2*3.'),
  entry(photoshop1994, 1994, 'app', 'Photoshop 3.0', 'Mueve los casos por capas, ponles un lens flare y exporta el PNG.'),
  entry(encarta1995, 1995, 'app', 'Encarta 95', 'Entra a MindMaze: cada puerta se abre con una pregunta.'),
  entry(netscape1995, 1995, 'app', 'Netscape Navigator', 'Mira el código fuente, apaga las fotos y escribe about:mozilla.'),
  entry(word1997, 1997, 'app', 'Word 97', 'Pon la hoja de vida en Comic Sans y aguanta a Clippy.'),
  entry(powerpoint1997, 1997, 'app', 'PowerPoint 97', 'Pide transiciones al azar en todas y presenta con F5.'),
  entry(winamp1998, 1998, 'app', 'Winamp', 'Doble clic en una pista, cambia la skin y toca el rayo para ver la llama.'),
  entry(icq1998, 1998, 'app', 'ICQ', 'Abre el mensaje que parpadea y busca proyectos por número.'),
  entry(napster1999, 1999, 'app', 'Napster', 'Baja un «mp3» con 56K y espera a que alguien levante el teléfono.'),
  entry(dreamweaver2000, 2000, 'app', 'Dreamweaver 4', 'Edita en Código o Diseño, limpia el HTML de Word y súbelo.'),
  entry(nero2002, 2002, 'app', 'Nero Burning ROM', 'Quema un CD sin protección y pulsa lo que dice que no toques.'),
  entry(msnMessenger2003, 2003, 'app', 'MSN Messenger', 'Manda un zumbido, adorna tu nick y juega tres en línea.'),
  entry(itunes2003, 2003, 'app', 'iTunes 4', 'Doble clic en un caso, y abre el visualizador.'),
  entry(ares2004, 2004, 'app', 'Ares Galaxy', 'Baja el estreno de cine y el .exe con 97 fuentes, y ábrelos.'),
  entry(googleEarth2005, 2005, 'app', 'Google Earth', 'Vuela a Medellín, abre un pin y mide con la regla.'),
  entry(skype2005, 2005, 'app', 'Skype', 'Llama a un proyecto, prueba el eco y ponte en «Skype Me».'),
  entry(instagram2010, 2010, 'app', 'Instagram', 'Doble toque para el corazón y pásale un filtro a un caso.'),

  // ── ~/aparatos — lo que no era un computador de escritorio ───────────────
  entry(teletexto1980, 1980, 'device', 'Ceefax · teletexto', 'Marca 888 para los subtítulos o 800 para el concurso.'),
  entry(commodore641982, 1982, 'device', 'Commodore 64', 'LOAD"*",8,1 y luego POKE 53280,2: el BASIC funciona.'),
  entry(minitel1984, 1984, 'device', 'Minitel · 3615', 'Connexion, Envoi, y mira correr la factura.'),
  entry(bbs1992, 1992, 'device', 'BBS por módem', 'Marca con sonido y deja que levanten la extensión.'),
  entry(palmOs1997, 1997, 'device', 'PalmPilot', 'Escribe con trazos Graffiti; la A es una V al revés.'),
  entry(nokia33102000, 2000, 'device', 'Nokia 3310', 'Lee los casos como SMS y luego déjalo caer.'),
  entry(blackberry2006, 2006, 'device', 'BlackBerry', 'Rueda la bolita, manda un PING y apaga la luz roja.'),
  entry(wii2006, 2006, 'device', 'Wii', 'Tumba los bolos, arma un Mii y mete un disco en la ranura.'),
  entry(android2008, 2008, 'device', 'Android 1.0 · HTC Dream', 'Instala un proyecto, saca el teclado y escribe reboot.'),
  entry(pong1972, 1972, 'game', 'Pong', 'Un peloteo que es una conversación: la respuesta viene escrita detrás de la pelota.'),
  entry(spaceInvaders1978, 1978, 'game', 'Space Invaders', 'Los invasores son palabras de folleto. Bórralas sin tumbar lo que sí es cierto.'),
  entry(asteroids1979, 1979, 'game', 'Asteroids', 'Parte los monolitos: sus piezas no se pierden, se conectan en un diagrama.'),
  entry(pacMan1980, 1980, 'game', 'Pac-Man', 'Cada cuadra del laberinto es un caso, y se enciende si le das la vuelta completa.'),
  entry(tetris1984, 1984, 'game', 'Tetris', 'En el terminal verde donde nació. Cada etapa es un sistema viejo por simplificar.'),
  entry(mario1985, 1985, 'game', 'Super Mario Bros.', 'Cinco mundos, cinco trabajos: en cada uno el juego cambia según lo que se hacía allí.'),
  entry(zelda1986, 1986, 'game', 'The Legend of Zelda', 'Las cuevas son casos, los calabozos son trabajos y al fondo espera un monolito.'),
  entry(monkeyIsland1990, 1990, 'game', 'The Secret of Monkey Island', 'Nueve verbos, un duelo de «peros» y un puente que se cambia por partes.'),
  entry(streetFighter1991, 1991, 'game', 'Street Fighter II', 'Los rivales son problemas de equipo y los golpes, formas de trabajar.'),
  entry(doom1993, 1993, 'game', 'DOOM', 'Limpia producción sala por sala: cada pantalla que revive es un proyecto.'),
  entry(pokemon1996, 1996, 'game', 'Pokémon Rojo y Azul', 'Cada proyecto es una criatura que ataca con los puntos de su propio caso.'),
  entry(gta1997, 1997, 'game', 'GTA', 'Una ciudad inspirada en Medellín, sin armas, con un proyecto en cada techo.'),
  entry(losSims2000, 2000, 'game', 'Los Sims', 'Un día de trabajo remoto: tinto, baño a tiempo y tres entregas.'),
  entry(minecraft2011, 2011, 'game', 'Minecraft', 'Pica tecnologías y fabrica con ellas los proyectos reales.'),

];

/**
 * Los renderizadores, derivados del catálogo. `build-content.mjs` los recorre
 * para escribir las páginas de cada versión.
 * @type {import('../portfolio.types.d.ts').VersionRenderer[]}
 */
export const versionRenderers = versions.map(v => v.renderer);
