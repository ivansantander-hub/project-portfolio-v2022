// @ts-check
/**
 * Netscape Navigator 2 (la primera beta es del 18 sep 1995), con su
 * barra, los botones de directorio, marcadores, historial, «Document Source» y la carga por módem,
 * navegando por una página personal de 1995 hecha con marcos, que eran la novedad de esa versión
 * junto con JavaScript. Todo el HTML de las páginas es de época y se puede leer con View Source.
 * Fuentes: en.wikipedia.org/wiki/Netscape_Navigator_2 y tidbits.com (oct 1995, feb 1996).
 * Iconos y animación de la N redibujados aquí; no hay archivos del original.
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const HOME = 'http://www.ivansantander.com/';
const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<A HREF="${esc(h)}" TARGET="_blank" REL="noopener noreferrer">${esc(l)}</A>`;
const HR = '<HR CLASS="arco">';
const li = (/** @type {{title:string,desc:string}[]} */ xs) => `<UL>\n${xs.map(x => `<LI><B>${esc(x.title)}</B> ${esc(x.desc)}`).join('\n')}\n</UL>`;
const obra = '<IMG CLASS="obra" WIDTH="56" HEIGHT="50" ALT="En construcci&oacute;n" SRC="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 56 50\'%3E%3Cpath d=\'M28 2l26 45H2z\' fill=\'%23fc0\' stroke=\'%23000\' stroke-width=\'3\'/%3E%3Ccircle cx=\'30\' cy=\'17\' r=\'4\'/%3E%3Cpath d=\'M28 22l-8 8 5 4-3 8M28 22l4 10 4 10M29 24l9 4M16 42l24-16\' fill=\'none\' stroke=\'%23000\' stroke-width=\'3\'/%3E%3C/svg%3E">';

/** Las páginas: [archivo, título, html]. Las que llevan `f` se abren dentro de los marcos. */
function pages(/** @type {Portfolio} */ p) {
  const me = esc(p.profile.name);
  /** @type {{u:string,t:string,h:string,f?:boolean,k?:string}[]} */
  const o = [];
  const inn = (/** @type {string} */ u, /** @type {string} */ t, /** @type {string} */ h) => o.push({ u: HOME + u, t, h, f: true });
  inn('', `La P&aacute;gina de ${me}`, `<CENTER>
<H2><FONT COLOR="#FFFF00">&iexcl;Bienvenido a mi p&aacute;gina en la World Wide Web!</FONT></H2>
${HR}
<P><FONT SIZE="+1">Hola, soy <B>${me}</B>, ${esc(p.profile.roleFull)}.</FONT></P>
</CENTER>
<P>${esc(p.profile.lead)}</P>
<TABLE BORDER="4" CELLPADDING="6" ALIGN="center">
${p.facts.map(f => `<TR><TH>${esc(f.k)}<TD>${esc(f.v)}`).join('\n')}
</TABLE>
<P><FONT COLOR="#FF6666"><SPAN CLASS="blink">&iexcl;NUEVO!</SPAN></FONT> Ya est&aacute;n los <A HREF="casos.html">casos de trabajo</A>, con fotos. Ten paciencia mientras cargan.</P>
<P><FONT COLOR="#66FF66"><SPAN CLASS="blink">&iexcl;NUEVO!</SPAN></FONT> Firma el <A HREF="visitas.html">libro de visitas</A>.</P>
<CENTER>
<P>${obra}<BR><I>Esta p&aacute;gina siempre est&aacute; en construcci&oacute;n</I></P>
<P>Eres el visitante n&uacute;mero <SPAN CLASS="cuenta"></SPAN></P>
</CENTER>`);
  inn('casos.html', p.copy.casesTitle, `<H2>${esc(p.copy.casesTitle)}</H2>
<P>${esc(p.copy.casesIntro)}</P>
${HR}
<UL>
${p.cases.map(c => `<LI><A HREF="${c.slug}.html"><B>${esc(c.name)}</B></A> - ${esc(c.meta)}`).join('\n')}
</UL>`);
  p.cases.forEach((c, i) => inn(`${c.slug}.html`, c.name, `<CENTER><H2>${esc(c.name)}</H2>
<P><I>${esc(c.meta)}</I></P>
<P>${c.media.images.map(m => `<IMG SRC="${m.src}" ALT="${esc(m.alt)}" WIDTH="${c.media.kind === 'phones' ? 130 : 400}" BORDER="3">`).join('\n')}</P></CENTER>
<P>${esc(c.description)}</P>
<P><B>Hecho con:</B> <TT>${esc(c.stack.join(', '))}</TT></P>
${c.link ? `<P>Visita: ${ext(c.link.href, c.link.label)}</P>` : ''}
${HR}
<CENTER>[ <A HREF="casos.html">Lista</A> | <A HREF="${p.cases[(i + 1) % p.cases.length].slug}.html">Siguiente caso</A> ]</CENTER>`));
  inn('proyectos.html', p.copy.projectsTitle, `<H2>${esc(p.copy.projectsHeading)}</H2>
<P>${esc(p.copy.projectsIntro)}</P>
<TABLE BORDER="3" CELLPADDING="5" WIDTH="100%">
<TR><TH>Proyecto<TH>Qu&eacute; es
${p.projects.map(r => `<TR><TD><A HREF="${projectUrl(r)}" TARGET="_top">${esc(r.short)}</A><TD>${esc(r.title)}<BR><FONT SIZE="-1"><I>${esc(r.note)}</I></FONT>`).join('\n')}
</TABLE>`);
  inn('historia.html', p.copy.experienceTitle, `<H2>${esc(p.copy.experienceTitle)}</H2>
<DL>
${p.experience.map(j => `<DT><B>${esc(j.org)}</B> <I>(${esc(j.period)})</I>\n${j.roles.map(r => `<DD><B>${esc(r.title)}</B> ${esc(r.desc)}`).join('\n')}`).join('\n')}
</DL>
${HR}
<H3>${esc(p.copy.numbersTitle)}</H3>
<UL>
${p.numbers.map(n => `<LI><B>${esc(n.value)}</B> ${esc(n.label)}`).join('\n')}
</UL>`);
  inn('metodo.html', p.copy.waysTitle, `<H2>${esc(p.copy.waysTitle)}</H2>\n${li(p.waysOfWorking)}\n${HR}\n<H2>${esc(p.copy.leadershipTitle)}</H2>\n${li(p.leadership)}`);
  inn('stack.html', p.copy.stackTitle, `<H2>${esc(p.copy.stackTitle)}</H2>
<PRE>${p.stackGroups.map(g => `C:\\${esc(g.label.toUpperCase().slice(0, 8).trim())}&gt; dir\n${g.items.map(i => `   ${esc(i)}`).join('\n')}`).join('\n\n')}</PRE>`);
  inn('ocio.html', p.copy.hobbiesTitle, `<H2>${esc(p.copy.hobbiesTitle)}</H2>\n${li(p.hobbies)}`);
  inn('correo.html', p.copy.contactTitle, `<CENTER><H2>${esc(p.copy.contactHeading)}</H2>
<P>${esc(p.copy.contactBody)}</P>
<P>${ext(p.links.linkedin, 'LinkedIn')} | ${ext(p.links.github, 'GitHub')}</P>
<P>${esc(p.profile.location)}</P></CENTER>`);
  inn('visitas.html', 'Libro de visitas', `<H2>Libro de visitas</H2>
<P>Lo que firmes se queda en tu navegador. Nadie m&aacute;s lo ve.</P>
<FORM CLASS="firma"><P>Tu nombre: <INPUT TYPE="text" NAME="n" SIZE="20" MAXLENGTH="30" AUTOCOMPLETE="off"></P>
<P>Mensaje: <INPUT TYPE="text" NAME="m" SIZE="34" MAXLENGTH="140" AUTOCOMPLETE="off"></P>
<P><INPUT TYPE="submit" VALUE="Firmar"> <INPUT TYPE="reset" VALUE="Borrar"></P></FORM>
${HR}
<DL CLASS="firmas"></DL>`);
  const dir = (/** @type {string} */ u, /** @type {string} */ t, /** @type {string} */ h) => o.push({ u: 'http://home.netscape.test/' + u, t, h: `<H1>${t}</H1>\n<HR>\n${h}` });
  dir('whats-new.html', 'What&rsquo;s New!', `<P>Lo m&aacute;s reciente de la Red, seg&uacute;n una sola persona:</P>\n<UL>\n${p.cases.map(c => `<LI><A HREF="${HOME}${c.slug}.html">${esc(c.name)}</A>: ${esc(c.description)}`).join('\n')}\n</UL>`);
  dir('whats-cool.html', 'What&rsquo;s Cool!', `<P>Alguien ten&iacute;a que decidir qu&eacute; era bacano. Hoy le toc&oacute; a ${me}:</P>\n<OL>\n${p.projects.map(r => `<LI><A HREF="${projectUrl(r)}" TARGET="_top">${esc(r.short)}</A> - ${esc(r.title)}`).join('\n')}\n</OL>`);
  dir('handbook.html', 'Manual', `<H3>C&oacute;mo usar este navegador</H3>
<UL><LI>Escribe una direcci&oacute;n en <B>Direcci&oacute;n</B> y pulsa Enter. Prueba <A HREF="about:mozilla">about:mozilla</A>.
<LI><B>Ver, C&oacute;digo fuente</B> muestra el HTML de cada p&aacute;gina. As&iacute; se aprend&iacute;a.
<LI>Con <B>Opciones, Cargar fotos solas</B> apagado todo carga r&aacute;pido. Las fotos se piden una por una, con un clic.
<LI>El bot&oacute;n <B>Parar</B> sirve de verdad: esto carga a velocidad de m&oacute;dem.</UL>
<H3>Sobre esta versi&oacute;n</H3>
<P>La primera beta p&uacute;blica de Netscape Navigator 2.0 es del 18 de septiembre de 1995 y la versi&oacute;n final sali&oacute; a comienzos de 1996. Trajo marcos, JavaScript y GIF animados (<A HREF="https://en.wikipedia.org/wiki/Netscape_Navigator_2" TARGET="_blank" REL="noopener noreferrer">fuente</A>). La p&aacute;gina personal es inventada, en el estilo de la &eacute;poca; los datos de ${me} son reales.</P>
<P>Homenaje de &eacute;poca, sin relaci&oacute;n con Netscape. <A HREF="/versions/" TARGET="_top">Todas las versiones</A> | <A HREF="/" TARGET="_top">ivansantander.com</A></P>`);
  dir('net-search.html', 'Buscador', `<FORM CLASS="busca"><P>Buscar en toda la Red (la de ${me}): <INPUT TYPE="text" NAME="q" SIZE="30" AUTOCOMPLETE="off"> <INPUT TYPE="submit" VALUE="Buscar"></P></FORM>\n<DIV CLASS="res"><P>Prueba con <B>salud</B>, <B>Docker</B> o <B>Blender</B>.</P></DIV>`);
  dir('net-directory.html', 'Directorio', `<TABLE BORDER="0" CELLPADDING="8"><TR VALIGN="top"><TD><H3>Trabajo</H3><UL><LI><A HREF="${HOME}casos.html">${esc(p.copy.casesTitle)}</A> (${p.cases.length})<LI><A HREF="${HOME}historia.html">${esc(p.copy.experienceTitle)}</A> (${p.experience.length})<LI><A HREF="${HOME}metodo.html">${esc(p.copy.waysTitle)}</A> (${p.waysOfWorking.length})</UL>
<TD><H3>Computadores</H3><UL><LI><A HREF="${HOME}stack.html">${esc(p.copy.stackTitle)}</A><LI><A HREF="${HOME}proyectos.html">${esc(p.copy.projectsTitle)}</A> (${p.projects.length})</UL>
<TD><H3>Recreaci&oacute;n</H3><UL><LI><A HREF="${HOME}ocio.html">${esc(p.copy.hobbiesTitle)}</A> (${p.hobbies.length})<LI><A HREF="${HOME}visitas.html">Libro de visitas</A></UL></TABLE>`);
  o.push({ u: 'about:mozilla', t: 'El Libro del Portafolio', k: 'moz', h: `<TABLE BORDER="0" WIDTH="100%" HEIGHT="90%"><TR><TD ALIGN="center"><FONT SIZE="+2">Y el sistema creci&oacute; m&aacute;s r&aacute;pido que su equipo, y hubo confusi&oacute;n entre los servicios. Entonces alguien hizo un inventario, y vio que era menos de lo que parec&iacute;a.</FONT><P ALIGN="right">del <B>Libro del Portafolio</B>, 20:19</P></TABLE>` });
  o.push({ u: 'about:', t: 'Acerca de Netscape', h: `<CENTER><H1>Netscape Navigator&trade; 2.0</H1><P>Con la p&aacute;gina de ${me} adentro</P><P>Recreaci&oacute;n de 1995, sin relaci&oacute;n con la marca.</P><P><A HREF="http://home.netscape.test/handbook.html">Manual</A> | <A HREF="/versions/" TARGET="_top">Todas las versiones</A></P></CENTER>` });
  return o;
}

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
:root{--fsb:30px;--fsr:22px}*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;height:100vh;background:#008080;font:11px "MS Sans Serif",Tahoma,Arial,sans-serif;color:#000;overflow:hidden}
button,input{font:inherit;color:#000}
.win{position:absolute;background:#c0c0c0;border:2px solid;border-color:#dfdfdf #000 #000 #dfdfdf;display:flex;flex-direction:column;padding:2px}
#nv{inset:10px 14px 12px}
.tt{height:20px;flex:none;background:#000080;color:#fff;font-weight:700;display:flex;align-items:center;gap:5px;padding:0 3px 0 6px;user-select:none;touch-action:none;cursor:default}.tt h2{margin:0;font:inherit;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tt a{color:#fff;font-weight:400;padding:0 5px}.tt button{width:17px;height:15px;border:1px solid;border-color:#fff #000 #000 #fff;background:#c0c0c0;font:700 11px/9px Arial;padding:0;cursor:pointer}
.mb{display:flex;flex:none;flex-wrap:wrap}.mb>div{position:relative}.mb button{border:0;background:none;padding:4px 8px;cursor:pointer}.mb button[aria-expanded=true],.dr button:hover,.dr a:hover{background:#000080;color:#fff}.dr{position:absolute;left:0;top:100%;z-index:900;background:#c0c0c0;border:2px solid;border-color:#fff #000 #000 #fff;min-width:200px;max-width:88vw;padding:2px}.dr button,.dr a{display:block;width:100%;text-align:left;padding:5px 14px 5px 22px;color:#000;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:relative}.dr button[data-ck="1"]:before{content:"";position:absolute;left:8px;top:7px;width:7px;height:4px;border:solid currentColor;border-width:0 0 2px 2px;transform:rotate(-45deg)}.dr hr{margin:3px 2px;border:0;border-top:1px solid #808080;border-bottom:1px solid #fff}
.ch{display:grid;grid-template-columns:1fr 62px;gap:4px;padding:3px;border-top:1px solid #fff;box-shadow:0 -1px #808080;flex:none}
.tb{display:flex;gap:1px;overflow-x:auto}.tb button{width:52px;height:42px;border:2px solid;border-color:#fff #808080 #808080 #fff;background:#c0c0c0;cursor:pointer;padding:1px;flex:none;font-size:10px}.tb button:active:enabled{border-color:#808080 #fff #fff #808080}.tb button:disabled{color:#808080;text-shadow:1px 1px #fff;cursor:default}.tb button:disabled svg{opacity:.35;filter:grayscale(1)}.tb svg{width:22px;height:22px;display:block;margin:0 auto}.tb i{width:9px;flex:none}
.lo{display:flex;gap:6px;align-items:center;margin-top:4px}.lo input{flex:1;min-width:0;border:2px solid;border-color:#808080 #fff #fff #808080;background:#fff;padding:3px 5px;font:12px "Courier New",monospace}
.db{display:flex;gap:2px;margin-top:4px;overflow-x:auto}.db button{border:2px solid;border-color:#fff #808080 #808080 #fff;background:#c0c0c0;padding:2px 10px;cursor:pointer;flex:none;min-height:23px}
#lg{width:62px;height:62px;border:2px solid;border-color:#808080 #fff #fff #808080;padding:0;background:#000;cursor:pointer;align-self:start}#lg canvas{display:block;width:58px;height:58px;image-rendering:pixelated}
#vw{flex:1;min-height:0;border:2px solid;border-color:#808080 #fff #fff #808080;background:#c0c0c0;display:grid;font:16px/1.25 "Times New Roman",Times,serif;position:relative}
#vw.fr{grid-template:88px 1fr/150px 1fr;grid-template-areas:"a a" "b c";gap:5px;background:#c0c0c0}#vw.fr>*{border:2px solid;border-color:#808080 #fff #fff #808080}
#fa{grid-area:a;overflow:hidden}#fb{grid-area:b;overflow:auto}#fc{overflow:auto;padding:10px 14px;min-width:0;background:#c0c0c0}#vw.fr #fc{grid-area:c}
#vw.fr>*{background:#000033 radial-gradient(1px 1px at 20px 30px,#fff 1px,transparent 2px) 0 0/90px 70px;color:#fff}
#vw.fr>*{background-image:radial-gradient(circle at 18% 22%,#fff 0 .8px,transparent 1.300px),radial-gradient(circle at 68% 12%,#99f 0 .8px,transparent 1.300px),radial-gradient(circle at 44% 66%,#fff 0 1px,transparent 1.500px),radial-gradient(circle at 86% 80%,#ffd 0 .7px,transparent 1.200px);background-size:110px 90px}
#vw.fr a{color:#66ccff}#vw.fr a.v{color:#cc99ff}#fc a{color:#0000ee}#fc a.v{color:#551a8b}
#fa{display:flex;align-items:center;justify-content:center;gap:14px}#fa h1{margin:0;font-size:clamp(20px,3.4vw,36px);color:#ffcc33;text-shadow:3px 3px #803000}#fb ul{list-style:none;margin:0;padding:8px}#fb li{margin:0 0 9px;padding-left:17px;position:relative}#fb li:before{content:"";position:absolute;left:0;top:4px;width:10px;height:10px;border-radius:50%;background:radial-gradient(at 30% 30%,#fff,#e02020 45%,#600)}
#fc img{max-width:100%;height:auto;border-color:#0000ee}#fc table{border-collapse:separate;max-width:100%}#fc pre{font:14px "Courier New",monospace;white-space:pre-wrap}#fc h1{font-size:28px}
.arco{height:5px;border:0;background:linear-gradient(90deg,red,orange,yellow,lime,cyan,blue,magenta)}
.blink{animation:bl 1.100s steps(2,jump-none) infinite}@keyframes bl{from{opacity:1}to{opacity:0}}
.cuenta{display:inline-block;background:#000;color:#3f3;border:2px inset #999;font:700 20px "Courier New",monospace;padding:1px 6px;letter-spacing:4px}
#fc.moz{background:#800000!important;color:#fff}
#fc img.ld{animation:ld var(--d,1.400s) steps(9) both}@keyframes ld{from{clip-path:inset(0 0 100% 0);filter:blur(4px)}80%{filter:blur(2px)}to{clip-path:inset(0);filter:none}}
.noi{display:inline-flex;align-items:center;gap:6px;border:2px solid;border-color:#808080 #fff #fff #808080;background:#c0c0c0;color:#000;font:12px Arial;padding:8px 12px;cursor:pointer;min-height:44px}.noi:before{content:"";width:16px;height:16px;background:linear-gradient(135deg,#e33 33%,#3a3 33% 66%,#33e 66%);border:1px solid #000}
#fc input[type=text]{border:2px solid;border-color:#808080 #fff #fff #808080;background:#fff;padding:3px;max-width:100%}#fc input[type=submit],#fc input[type=reset]{border:2px outset #fff;background:#c0c0c0;padding:3px 12px;font:13px Arial;cursor:pointer;min-height:27px}mark{background:#000080;color:#fff}
.sb{flex:none;display:flex;gap:6px;height:21px;align-items:center;padding:2px 3px 0}.sb svg{width:22px;height:14px}.sb span{flex:1;border:1px solid;border-color:#808080 #fff #fff #808080;padding:1px 5px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;height:17px}.sb b{width:120px;height:13px;border:1px solid;border-color:#808080 #fff #fff #808080}.sb b i{display:block;height:100%;width:0;background:#000080}
.dg{left:max(8px,calc(50vw - 300px));top:130px;width:600px;max-width:calc(100vw - 16px)}.dg pre{margin:4px;height:330px;overflow:auto;background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080;padding:6px;font:12px/1.35 "Courier New",monospace;white-space:pre-wrap;overflow-wrap:anywhere}#dl{width:370px}#dl form{padding:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}#dl input{flex:1;min-width:150px;border:2px solid;border-color:#808080 #fff #fff #808080;padding:4px;background:#fff}.b{border:2px solid;border-color:#fff #404040 #404040 #fff;background:#c0c0c0;padding:4px 14px;cursor:pointer}
@media (max-width:760px){#nv{inset:0}#vw.fr{grid-template:58px auto 1fr/1fr;grid-template-areas:"a" "b" "c";gap:3px}#fb ul{display:flex;gap:4px 12px;overflow-x:auto;padding:6px;white-space:nowrap}#fb li{margin:0}#fb{min-width:0}.mb button{padding:7px 6px}.dr{position:fixed;left:6px;top:52px}.dr button,.dr a{padding:10px 22px}.sb b{width:50px}#lg{width:46px;height:46px}#lg canvas{width:42px;height:42px}.ch{grid-template-columns:1fr 46px}.dg{top:80px}#dl{width:auto}.tb button{width:46px}.tt a.o{display:none}#fc{font-size:17px}}
@media (prefers-reduced-motion:reduce){.blink,#fc img.ld{animation:none}}
@media print{body *{visibility:hidden}#fc,#fc *{visibility:visible;color:#000}#fc{position:fixed;inset:0;overflow:visible}}
</style>`;

const G = (/** @type {string} */ d) => `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="#000" stroke-width="1">${d}</svg>`;
const TB = [
  ['back', 'Atrás', '<path d="M12 4v5h9v6h-9v5L3 12z" fill="#2a9d8f"/>'], ['fwd', 'Adelante', '<path d="M12 4v5H3v6h9v5l9-8z" fill="#2a9d8f"/>'], ['home', 'Inicio', '<path d="M4 12v9h16v-9" fill="#ffe9a0"/><path d="M2 12L12 3l10 9z" fill="#c33"/><path d="M10 14h4v7h-4z" fill="#864"/>'], ['', '', ''],
  ['rel', 'Recargar', '<path d="M19 6v6h-6l2.500-2.500A5 5 0 1 0 17 14h3A8 8 0 1 1 17.500 7.500z" fill="#7a5fc4"/>'], ['img', 'Fotos', '<path d="M3 5h18v14H3z" fill="#fff"/><path d="M4 18l5-7 4 4 3-3 4 6z" fill="#3a3"/><circle cx="16" cy="9" r="2" fill="#fc0"/>'], ['open', 'Abrir', '<path d="M2 7h7l2 2h9v10H2z" fill="#fc6"/><path d="M12 13h9M17 9l5 4-5 4" fill="none" stroke-width="2"/>'], ['prt', 'Imprimir', '<path d="M6 3h12v7H6z" fill="#fff"/><path d="M3 10h18v8H3z" fill="#ccc"/><path d="M6 15h12v6H6z" fill="#fff"/>'], ['find', 'Buscar', '<circle cx="7" cy="15" r="4.500" fill="#9cf"/><circle cx="17" cy="15" r="4.500" fill="#9cf"/><path d="M5 11l2-6h3v7M19 11l-2-6h-3v7" fill="#555"/>'], ['', '', ''],
  ['stop', 'Parar', '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z" fill="#e02020"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.500"/>']];
const DIR = [['whats-new', 'What&rsquo;s New!'], ['whats-cool', 'What&rsquo;s Cool!'], ['net-directory', 'Net Directory'], ['net-search', 'Net Search'], ['handbook', 'Handbook']];

function render(/** @type {Portfolio} */ p) {
  const me = esc(p.profile.name);
  const m = (/** @type {string} */ id, /** @type {string} */ l) => `<div><button type="button" data-m="${id}" aria-haspopup="true" aria-expanded="false">${l}</button><div class="dr" id="m-${id}" hidden></div></div>`;
  return `${STYLE}
<main>
<section class="win" id="nv" aria-label="Netscape Navigator">
<div class="tt"><h2 id="ti">Netscape</h2><a href="/versions/">Versiones</a><a class="o" href="/">Inicio</a></div>
<div class="mb" role="menubar">${[['file', 'Archivo'], ['edit', 'Edición'], ['view', 'Ver'], ['go', 'Ir'], ['book', 'Marcadores'], ['opt', 'Opciones'], ['help', 'Ayuda']].map(x => m(x[0], x[1])).join('')}</div>
<div class="ch"><div style="min-width:0"><div class="tb" id="tb" role="toolbar" aria-label="Navegación">${TB.map(([i, l, d]) => i ? `<button type="button" id="b-${i}">${G(d)}${l}</button>` : '<i></i>').join('')}</div>
<form class="lo" id="lf"><label for="loc">Dirección:</label><input type="text" id="loc" autocomplete="off" spellcheck="false" autocapitalize="off"></form>
<nav class="db" id="db" aria-label="Directorio">${DIR.map(([u, l]) => `<button type="button" data-go="http://home.netscape.test/${u}.html">${l}</button>`).join('')}</nav></div>
<button type="button" id="lg" aria-label="Acerca de Netscape"><canvas id="cv" width="29" height="29"></canvas></button></div>
<div id="vw" class="fr"><header id="fa"><h1>${me}</h1></header><nav id="fb" aria-label="Menú de la página"><ul>${[['', 'Inicio'], ['casos.html', 'Casos'], ['proyectos.html', 'Proyectos'], ['historia.html', p.copy.experienceTitle], ['metodo.html', p.copy.waysTitle], ['stack.html', p.copy.stackTitle], ['ocio.html', 'Ocio'], ['visitas.html', 'Visitas'], ['correo.html', p.copy.contactTitle]].map(([u, l]) => `<li><a href="${HOME}${u}">${esc(l)}</a></li>`).join('')}</ul></nav><div id="fc" tabindex="0" aria-live="polite"></div></div>
<div class="sb"><svg viewBox="0 0 22 14" aria-label="Llave rota: documento no seguro" role="img"><path d="M0 0h22v14H0z" fill="#1c3a9c"/><circle cx="5" cy="7" r="3" fill="none" stroke="#fd4" stroke-width="2"/><path d="M8 7h3M14 7h6M18 7v3" stroke="#fd4" stroke-width="2"/></svg><span id="ss" aria-live="polite"></span><b><i id="pb"></i></b></div>
</section>
<section class="win dg" id="src" aria-labelledby="sr" hidden><div class="tt"><h2 id="sr">Código fuente</h2><button type="button" data-x="src" aria-label="Cerrar">x</button></div><pre id="sp" tabindex="0"></pre></section>
<section class="win dg" id="dl" aria-labelledby="dt" hidden><div class="tt"><h2 id="dt">Buscar</h2><button type="button" data-x="dl" aria-label="Cerrar">x</button></div><form id="df"><input type="text" id="dq" aria-label="Texto" autocomplete="off"><button class="b" id="do">Buscar siguiente</button></form></section>
</main>
<script>(function(){
/* Ventanas: se arrastran por el título, suben al frente y se cierran con la X. */
var D=document,$=function(i){return D.getElementById(i)},zi=20;
function VW(){return D.documentElement.clientWidth}
function top_(w){w.style.zIndex=++zi}
function show(id){var w=$(id);w.hidden=false;top_(w);if(VW()>760){var r=w.getBoundingClientRect();if(r.left<0||r.right>VW())w.style.left=Math.max(4,VW()-r.width-20)+'px'}return w}
function hide(id){$(id).hidden=true}
D.querySelectorAll('.win').forEach(function(w){var h=w.querySelector('.tt'),s;w.addEventListener('pointerdown',function(){top_(w)});
h.addEventListener('pointerdown',function(e){if(e.target.closest('button')||VW()<=760)return;s=[e.clientX-w.offsetLeft,e.clientY-w.offsetTop];try{h.setPointerCapture(e.pointerId)}catch(_){}});
h.addEventListener('pointermove',function(e){if(!s)return;w.style.left=Math.max(60-w.offsetWidth,Math.min(VW()-60,e.clientX-s[0]))+'px';w.style.top=Math.max(0,Math.min(innerHeight-60,e.clientY-s[1]))+'px'});
h.addEventListener('pointerup',function(){s=null});h.addEventListener('pointercancel',function(){s=null})});
D.querySelectorAll('[data-x]').forEach(function(b){b.addEventListener('click',function(){hide(b.dataset.x)})});
function on(i,f){$(i).addEventListener('click',f)}
var PG=${JSON.stringify(pages(p)).replace(/</g, '\\u003c')},HOME=${JSON.stringify(HOME)},by={};PG.forEach(function(x){by[x.u]=x});
function get(k,d){try{return JSON.parse(localStorage.getItem('netscape-1995-'+k))||d}catch(e){return d}}function put(k,v){try{localStorage.setItem('netscape-1995-'+k,JSON.stringify(v))}catch(e){}}
var H=[],hi=-1,cur=null,auto=true,bk=get('book',[[HOME,${JSON.stringify(p.profile.name)}],['http://home.netscape.test/whats-cool.html','What&rsquo;s Cool!']]),vis={},tm=[],busy=false,dm='find',n=get('n',1994)+1,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;put('n',n);
function txt(h){var d=D.createElement('div');d.innerHTML=h;return d.textContent}
function st(t){$('ss').textContent=t}
/* --- La esquina: una brújula que se pierde mientras carga --- */
var c=$('cv').getContext('2d'),fr=0,S=[];for(var i=0;i<9;i++)S.push([Math.random()*40,Math.random()*22,1+Math.random()*1.500]);
function logo(){var g=['#0b1440','#142a66','#27508f','#5b86b5'];for(var y=0;y<29;y++){c.fillStyle=g[Math.min(3,Math.floor(y/7))];c.fillRect(0,y,29,1)}
S.forEach(function(s){c.fillStyle='#fff';var x=((s[0]-fr*s[2])%44+44)%44-4,y=(s[1]+fr*s[2]*.7)%26;c.fillRect(Math.round(x),Math.round(y),1,1);if(busy){c.fillStyle='#ffe9a0';c.fillRect(Math.round(x)+1,Math.round(y)-1,1,1);c.fillStyle='#8fb0e0';c.fillRect(Math.round(x)+2,Math.round(y)-2,1,1)}});
c.fillStyle='#0a1a14';c.beginPath();c.arc(14.500,46,24,0,7);c.fill();
c.fillStyle='#fff';[[7,8,4,15],[18,8,4,15],[5,8,8,2],[16,8,8,2],[5,21,8,2]].forEach(function(r){c.fillRect.apply(c,r)});c.beginPath();c.moveTo(7,8);c.lineTo(12,8);c.lineTo(22,23);c.lineTo(17.500,23);c.fill()}
logo();setInterval(function(){if(!busy)return;fr++;logo()},90);
/* --- Navegar --- */
function norm(u){u=u.trim();if(/^about:/.test(u))return u;if(!/^\\w+:\\/\\//.test(u))u='http://'+u;if(/^http:\\/\\/[^\\/]+$/.test(u))u+='/';return u.replace('http://ivansantander.com','http://www.ivansantander.com').replace(/index\\.html$/,'')}
function clear(){tm.forEach(clearTimeout);tm=[]}
function done(){busy=false;$('b-stop').disabled=true;$('pb').style.width=0;logo();st('Documento listo')}
function go(u,keep){u=norm(u);clear();var x=by[u]||{u:u,t:'404 Not Found',h:'<H1>404 Not Found</H1><P>The requested URL was not found on this server.</P><P>En 1995 esto pasaba con media Red. Vuelve con <B>Atr&aacute;s</B> o entra a <A HREF="'+HOME+'">la p\\u00e1gina de '+${JSON.stringify(me)}+'</A>.</P>'};
if(!keep){H=H.slice(0,hi+1);H.push([u,txt(x.t)]);hi=H.length-1}nav();$('loc').value=u;busy=true;$('b-stop').disabled=false;var host=u.split('/')[2]||'about',kb=Math.max(1,Math.round(x.h.length/1024*10)/10);
st('Llamando a '+host+'...');tm.push(setTimeout(function(){st(host+' contestó. Esperando la página...')},260));
[25,60,100].forEach(function(p,i){tm.push(setTimeout(function(){st(p+'% de '+kb+'K (a '+(1.200+i*.7).toFixed(1)+'K por segundo)');$('pb').style.width=p+'%'},480+i*130))});tm.push(setTimeout(function(){paint(x)},760))}
function paint(x){cur=x;vis[x.u]=1;var f=$('fc'),V=$('vw');V.className=x.f?'fr':'';$('fa').hidden=$('fb').hidden=!x.f;f.className=x.k||'';$('ti').textContent='Netscape - ['+txt(x.t)+']';f.innerHTML=x.h;f.scrollTop=0;H[hi]=[x.u,txt(x.t)];
D.querySelectorAll('#vw a').forEach(function(a){if(vis[res(a)])a.className='v'});var im=[].slice.call(f.querySelectorAll('img:not(.obra)'));im.forEach(function(i,k){if(auto)load(i,k);else ph(i)});
var c=f.querySelector('.cuenta');if(c)c.textContent=('000000'+n).slice(-6);var g=f.querySelector('.firma');if(g)book(g);var b=f.querySelector('.busca');if(b)search(b);
if(auto&&im.length){st('Cargando '+im.length+' foto(s)...');tm.push(setTimeout(done,calm?100:1500+im.length*350))}else done();if(x.u===HOME)scroller()}
function load(i,k){i.style.setProperty('--d',1.300+k*.5+'s');i.className='ld'}
function ph(i){var b=D.createElement('button');b.type='button';b.className='noi';b.textContent=i.alt;b.addEventListener('click',function(){b.replaceWith(i);load(i,0);st('Cargando foto...')});i.replaceWith(b)}
function res(a){var h=a.getAttribute('href')||'';if(by[h])return h;if(/^[\\w-]+\\.html$/.test(h))return HOME+h;return ''}
$('vw').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var u=res(a);if(u){e.preventDefault();go(u)}});
$('vw').addEventListener('mouseover',function(e){var a=e.target.closest('a');if(a&&!busy){clearInterval(sc);st(res(a)||window.LECTOR.pretty(a.getAttribute('href')||''))}});
/* El mensaje que corre por la barra de estado: el primer JavaScript de medio mundo. */
var sc;function scroller(){clearInterval(sc);if(calm)return;var t='                                        *** Bienvenido a la página de '+${JSON.stringify(p.profile.name)}+' *** Mejor vista a 640x480 *** Apaga el módem al salir ***   ',k=0;sc=setInterval(function(){if(busy||!cur||cur.u!==HOME||k>t.length*2){clearInterval(sc);if(!busy)st('Documento listo');return}k++;var o=k%t.length;st(t.slice(o)+t.slice(0,o))},110)}
function nav(){$('b-back').disabled=hi<1;$('b-fwd').disabled=hi>=H.length-1}
function step(d){hi+=d;go(H[hi][0],true)}
on('b-back',function(){step(-1)});on('b-fwd',function(){step(1)});on('b-home',function(){go(HOME)});on('b-rel',function(){go(cur?cur.u:HOME,true)});on('b-img',imgs);on('b-open',function(){dlg('open')});on('b-prt',function(){print()});on('b-find',function(){dlg('find')});on('b-stop',function(){clear();busy=false;$('b-stop').disabled=true;$('pb').style.width=0;$('fc').querySelectorAll('.ld').forEach(function(i){i.className=''});logo();st('Carga interrumpida')});
on('lg',function(){go('about:')});$('lf').addEventListener('submit',function(e){e.preventDefault();go($('loc').value||HOME)});D.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){go(b.dataset.go)})});
function imgs(){var b=[].slice.call($('fc').querySelectorAll('.noi'));b.forEach(function(x){x.click()});st(b.length?b.length+' foto(s) en camino':'No hay imágenes pendientes')}
function dlg(m){dm=m;show('dl');$('dt').textContent=m==='find'?'Buscar en la página':'Abrir dirección';$('do').textContent=m==='find'?'Buscar siguiente':'Abrir';$('dq').value=m==='find'?'':HOME;$('dq').focus()}
var fq='',fi=0;$('df').addEventListener('submit',function(e){e.preventDefault();var q=$('dq').value.trim();if(!q){st('Escribe algo primero');$('dq').focus();return}if(dm==='open'){hide('dl');go(q);return}
$('fc').querySelectorAll('mark').forEach(function(m){m.replaceWith(m.textContent)});$('fc').normalize();if(q!==fq){fq=q;fi=0}var w=D.createTreeWalker($('fc'),4),x,L=[];while(x=w.nextNode()){var k=-1,l=x.data.toLowerCase();while((k=l.indexOf(q.toLowerCase(),k+1))>=0)L.push([x,k])}if(!L.length){st('No aparece: '+q);return}var h=L[fi++%L.length],r=D.createRange(),m=D.createElement('mark');r.setStart(h[0],h[1]);r.setEnd(h[0],h[1]+q.length);r.surroundContents(m);m.scrollIntoView({block:'center'});st((fi-1)%L.length+1+' de '+L.length)});
function source(){show('src');$('sr').textContent='Código fuente: '+cur.u;$('sp').textContent='<HTML>\\n<HEAD>\\n<TITLE>'+cur.t+'</TITLE>\\n</HEAD>\\n'+(cur.f?'<!-- Esta p\\u00e1gina vive en un marco:\\n<FRAMESET ROWS="88,*">\\n  <FRAME SRC="titulo.html" SCROLLING="no">\\n  <FRAMESET COLS="150,*">\\n    <FRAME SRC="menu.html">\\n    <FRAME NAME="principal" SRC="'+(cur.u.slice(HOME.length)||'inicio.html')+'">\\n  </FRAMESET>\\n</FRAMESET>\\n-->\\n<BODY BACKGROUND="estrellas.gif" TEXT="#FFFFFF" LINK="#66CCFF" VLINK="#CC99FF">\\n':'<BODY BGCOLOR="#C0C0C0">\\n')+cur.h+'\\n</BODY>\\n</HTML>'}
function info(){show('src');$('sr').textContent='Datos del documento';$('sp').textContent=txt(cur.t)+' has the following structure:\\n\\n  '+cur.u+'\\n'+(cur.f?'    Frame: titulo.html\\n    Frame: menu.html\\n':'')+[].map.call($('fc').querySelectorAll('img'),function(i){return '    Image: '+i.getAttribute('src').slice(0,60)+'\\n'}).join('')+'\\nFile MIME Type: text/html\\nContent Length: '+cur.h.length+'\\nEncoding: iso-8859-1\\nSecurity: This is an insecure document that is not encrypted.'}
/* --- Libro de visitas y buscador --- */
function book(g){var L=get('visitas',[]);function p(){var d=$('fc').querySelector('.firmas');d.textContent='';L.concat([['El webmaster','Primer mensaje. Lo puse yo para que no se viera vacío.']]).forEach(function(x){var t=D.createElement('dt'),b=D.createElement('b'),v=D.createElement('dd');b.textContent=x[0];t.appendChild(b);v.textContent=x[1];d.append(t,v)})}p();g.addEventListener('submit',function(e){e.preventDefault();var a=g.elements.n.value.trim(),m=g.elements.m.value.trim();if(!a||!m){st('Faltan el nombre o el mensaje');g.elements[a?'m':'n'].focus();return}L.unshift([a,m]);L=L.slice(0,20);put('visitas',L);g.reset();p();st('Gracias por firmar')});g.addEventListener('reset',function(){st('Formulario en blanco')})}
function nd(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}
function search(b){b.addEventListener('submit',function(e){e.preventDefault();var q=nd(b.elements.q.value.trim()),r=$('fc').querySelector('.res');r.textContent='';if(!q){r.textContent='Escribe una palabra.';return}var L=PG.filter(function(x){return x.f&&nd(txt(x.h)).indexOf(q)>=0}),o=D.createElement('ol'),s=D.createElement('p');s.textContent=L.length+' documentos encontrados.';L.forEach(function(x){var i=D.createElement('li'),a=D.createElement('a'),t=txt(x.h).replace(/\\s+/g,' '),k=nd(t).indexOf(q);a.href=x.u;a.textContent=txt(x.t);i.append(a,D.createElement('br'),'...'+t.slice(Math.max(0,k-50),k+90)+'...');o.appendChild(i)});r.append(s,o)})}
/* --- Menús --- */
var tb=true,db=true,M={file:function(){return[['Abrir dirección...',function(){dlg('open')}],['Imprimir...',function(){print()}],0,['Todas las versiones','/versions/'],['ivansantander.com','#todo']]},edit:function(){return[['Copiar dirección',function(){try{navigator.clipboard.writeText(cur.u)}catch(e){}st('Copiado: '+cur.u)}],['Buscar...',function(){dlg('find')}]]},
view:function(){return[['Recargar',function(){go(cur.u,true)}],['Cargar fotos',imgs],0,['Código fuente',source],['Datos del documento',info]]},
go:function(){return[['Inicio',function(){go(HOME)}],0].concat(H.map(function(x,i){return[x[1],function(){hi=i;go(x[0],true)},i===hi]}).reverse().slice(0,12))},
book:function(){return[['Agregar marcador',function(){if(!bk.some(function(b){return b[0]===cur.u})){bk.push([cur.u,txt(cur.t)]);put('book',bk)}st('En tus marcadores: '+txt(cur.t))}],['Quitar esta página',function(){bk=bk.filter(function(b){return b[0]!==cur.u});put('book',bk);st('Marcadores: '+bk.length)}],0].concat(bk.map(function(b){return[b[1],function(){go(b[0])}]}))},
opt:function(){return[['Ver la barra',function(){tb=!tb;$('tb').hidden=!tb},tb],['Ver el directorio',function(){db=!db;$('db').hidden=!db},db],['Cargar fotos solas',function(){auto=!auto;go(cur.u,true)},auto]]},help:function(){return[['Acerca de Netscape',function(){go('about:')}],['Manual',function(){go('http://home.netscape.test/handbook.html')}],['about:mozilla',function(){go('about:mozilla')}]]}};
function shut(){D.querySelectorAll('.dr').forEach(function(x){x.hidden=true});D.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-expanded','false')})}D.addEventListener('click',shut);
function openm(b){shut();var d=$('m-'+b.dataset.m);d.textContent='';M[b.dataset.m]().forEach(function(x){if(!x){d.appendChild(D.createElement('hr'));return}var i=D.createElement(typeof x[1]==='string'?'a':'button');i.textContent=x[0];if(i.tagName==='A')i.href=x[1];else{i.type='button';i.addEventListener('click',x[1])}if(x[2])i.dataset.ck=1;d.appendChild(i)});d.hidden=false;b.setAttribute('aria-expanded','true')}
D.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();if($('m-'+b.dataset.m).hidden)openm(b);else shut()});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&D.querySelector('.dr:not([hidden])'))openm(b)})});
H=[[HOME,'']];hi=0;$('loc').value=HOME;nav();$('b-stop').disabled=true;paint(by[HOME]);
})();</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'netscape-1995', title: 'Netscape Navigator (1995) — Iván Santander', render };
