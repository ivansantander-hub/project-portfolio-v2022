// @ts-check
/**
 * MSN Messenger 6 (17 jul 2003): lista, conversación con fotos para mostrar, emoticonos, fondos, «está
 * escribiendo…», zumbidos y guiños. La conversación responde de verdad con los datos del portafolio, y
 * el nick se adorna como se debía. Los guiños llegaron con la 7.0 (7 abr 2005): «Acerca de» lo dice.
 * Fuentes: en.wikipedia.org/wiki/MSN_Messenger y las notas de prensa de Microsoft de junio y julio de
 * 2003. Muñecos, emoticonos y sonidos están dibujados y sintetizados aquí: no hay archivos originales.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;

/** Contactos: nick con adornos, estado, temas (etiqueta, palabras clave, respuestas). */
function people(/** @type {Portfolio} */ p) {
  /** @type {{id:string,g:number,n:string,s:string,c:string,t:[string,string,string[]][],f:string}[]} */
  const out = [];
  const li = (/** @type {{title:string,desc:string}[]} */ xs) => xs.map(x => `<b>${esc(x.title)}</b> ${esc(x.desc)}`);
  out.push({ id: 'ivan', g: 0, n: `(C) ${p.profile.name} - ${p.profile.statement}`, s: 'on', c: '#2f7de1', f: '', t: [
    ['quién eres', 'quien|eres|hola|buenas|hey|saludos|presenta', [`¡Hola! Soy ${esc(p.profile.name)}, ${esc(p.profile.roleFull)}. :)`, esc(p.profile.lead), ...p.facts.map(f => `${esc(f.k)}: ${esc(f.v)}`)]],
    ['trayectoria', 'trayectoria|experiencia|trabajaste|empresa|empleo|historia|carrera|cv|hoja', p.experience.map(j => `<b>${esc(j.org)}</b> (${esc(j.period)})<br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}`)],
    ['cómo trabajas', 'como trabaj|metodo|proceso|migra|decision|arquitect', li(p.waysOfWorking)],
    ['cómo lideras', 'lider|equipo|jefe|entrevista|revision', li(p.leadership)],
    ['tu stack', 'stack|tecnolog|lenguaje|herramienta|react|python|typescript|docker|aws|programas', p.stackGroups.map(g => `<b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}`)],
    ['proyectos', 'proyecto|construy|propio|juego|ia\\b|video', [`${esc(p.copy.projectsHeading)}. ${esc(p.copy.projectsIntro)}`, p.projects.map(r => `<a href="${projectUrl(r)}">${esc(r.short)}</a>`).join(', '), 'Todos están en tu lista de contactos. Háblales, no muerden. ;)']],
    ['fuera del trabajo', 'fuera|hobb|aficion|tiempo libre|gusta|blender|3d|electron', li(p.hobbies)],
    ['números', 'numero|cifra|cuant|vistas|desde', p.numbers.map(n => `<b>${esc(n.value)}</b> ${esc(n.label)}`)],
    ['contacto', 'contact|escrib|linkedin|github|correo|mail|hablamos|contrat|donde', [`${esc(p.copy.contactHeading)} ${esc(p.copy.contactBody)}`, `${ext(p.links.linkedin, 'LinkedIn')} y ${ext(p.links.github, 'GitHub')} (Y)`]]] });
  p.cases.forEach((c, i) => out.push({ id: c.slug, g: 1, n: ['(*) ', '(L) ', '', '(8) ', ''][i % 5] + `${c.name} - ${c.meta}`, s: ['on', 'on', 'away', 'busy', 'on'][i % 5], c: ['#1aa89a', '#e2574c', '#6b7a8f', '#7a4fd0', '#f09a1a'][i % 5], f: shotImg(c.media), t: [
    ['qué eres', 'que|quien|hola|hey|buenas|cuenta|eres', [`Holaa :D soy ${esc(c.name)}. ${esc(c.meta)}.`, esc(c.description)]],
    ['con qué te hicieron', 'stack|hicieron|hecho|tecnolog|construid|lenguaje', [`Por dentro soy ${esc(c.stack.join(' + '))} (8)`]],
    ['tu página', 'link|pagina|web|sitio|enlace|donde', [c.link ? ext(c.link.href, c.link.label) : 'No tengo página pública :( pero te puedo mandar fotos']],
    ['mándame una foto', 'foto|imagen|pantalla|captura|muestra|ver', ['#foto']]] }));
  p.projects.forEach((r, i) => out.push({ id: r.slug, g: 2, n: `${r.short}${['', ' (*)', ' - ocupado compilando', ''][i % 4]}`, s: ['on', 'on', 'busy', 'away'][i % 4], c: `hsl(${i * 47},55%,48%)`, f: '', t: [
    ['qué eres', 'que|quien|hola|hey|buenas|cuenta|eres', [`Soy ${esc(r.short)} :) ${esc(r.title)}.`]],
    ['quién te hizo', 'hizo|autor|quien te|rol|hicieron', [`${esc(r.note)}. (Y)`]],
    ['cuéntame todo', 'todo|mas|caso|leer|detalle|link', [`Es largo para un mensaje, mejor léelo aquí: <a href="${projectUrl(r)}">el caso de ${esc(r.short)}</a>`]]] }));
  return out;
}

/** Emoticonos propios, 19×19: las caras comparten base y cambian ojos y boca. */
const face = (/** @type {string} */ d) => `<circle cx="10" cy="10" r="8.500" fill="url(#eg)" stroke="#a86a00"/>${d}`;
const eyes = '<path d="M7 6.500v2.500M13 6.500v2.500" stroke="#3a2500" stroke-width="1.800"/>';
/** @type {[string,string,string][]} */
const EMO = [
  [':)', 'Sonrisa', face(`${eyes}<path d="M5.500 12c2 3.500 7 3.500 9 0" fill="none" stroke="#3a2500" stroke-width="1.300"/>`)],
  [':D', 'Carcajada', face(`${eyes}<path d="M5 11h10c-.500 6-9.500 6-10 0z" fill="#7a1a10" stroke="#3a2500"/>`)],
  [';)', 'Guiño', face('<path d="M7 6.500v2.500M11.500 8h3.500M6 12.500c2 2.500 6 2.500 8 0" fill="none" stroke="#3a2500" stroke-width="1.600"/>')],
  [':P', 'Lengua', face(`${eyes}<path d="M5.500 12h9" stroke="#3a2500"/><path d="M9 12v3.500a2 2 0 0 0 4 0V12z" fill="#f0556a"/>`)],
  [':(', 'Triste', face(`${eyes}<path d="M6 14.500c2-3 6-3 8 0" fill="none" stroke="#3a2500" stroke-width="1.300"/>`)],
  [':O', 'Sorpresa', face(`${eyes}<ellipse cx="10" cy="13.500" rx="2.200" ry="2.800" fill="#7a1a10"/>`)],
  ['(L)', 'Corazón', '<path d="M10 17C-2 9 5 0 10 6c5-6 12 3 0 11z" fill="#e8263c" stroke="#8a0a1a"/><path d="M5.500 6c-1 .5-1.500 2-1 3" stroke="#fff" fill="none"/>'],
  ['(Y)', 'De una', '<path d="M6 9l3-6c2-1 3 0 2.500 2L11 8h5c1.500 0 1.500 2 .5 2.300 1 .5.700 2-.300 2.200.7.700.3 1.800-.7 2 .4 1-.2 2-1.500 2H8l-2-1z" fill="#ffd35c" stroke="#a86a00"/><path d="M2 9h4v8H2z" fill="#3b78d8" stroke="#1c4488"/>'],
  ['(*)', 'Estrella', '<path d="M10 1l2.600 5.800 6.200.6-4.700 4.200 1.400 6.300L10 14.600 4.500 17.900l1.400-6.300L1.200 7.400l6.200-.6z" fill="#ffe14d" stroke="#b88a00"/>'],
  ['(8)', 'Nota', '<path d="M7 15V4l9-2v11" fill="none" stroke="#1c4fae" stroke-width="2"/><ellipse cx="5" cy="15" rx="3" ry="2.300" fill="#1c4fae"/><ellipse cx="14" cy="13" rx="3" ry="2.300" fill="#1c4fae"/>'],
  ['(C)', 'Tinto', '<path d="M3 8h11v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" fill="#fff" stroke="#555"/><path d="M4 9h9v2H4z" fill="#4a2410"/><path d="M14 9h2.500v5H14" fill="none" stroke="#555"/><path d="M6 6c-1.500-2 1.500-2 0-5M10 6c-1.500-2 1.500-2 0-5" fill="none" stroke="#999"/>'],
  ['(arepa)', 'Arepa', '<circle cx="10" cy="10" r="8" fill="#f7e0a0" stroke="#b07a2a"/><path d="M5 8l3-2M8 12l5-3M12 14l3-2" stroke="#a3611a" stroke-width="1.800"/><path d="M7 7h7l-1 6-3-1-3 2z" fill="#fffbe8" opacity=".85"/>'],
  ['(bug)', 'Bug', '<ellipse cx="10" cy="11" rx="5" ry="6.500" fill="#5aa02c" stroke="#23500a"/><path d="M10 5v12M5 8L2 6M5 12H1.500M6 15l-3 3M15 8l3-2M15 12h3.500M14 15l3 3M8 5L6 2M12 5l2-3" stroke="#23500a" fill="none"/>'],
  ['(deploy)', 'Cohete', '<path d="M10 1c5 4 4 10 3 13H7C6 11 5 5 10 1z" fill="#e8eef8" stroke="#445"/><circle cx="10" cy="7" r="2" fill="#3b9ae8"/><path d="M7 10l-4 5 4-1zM13 10l4 5-4-1z" fill="#e02c2c"/><path d="M8 15h4l-2 4z" fill="#ff9d1a"/>'],
  ['(vueltiao)', 'Sombrero', '<path d="M6 12c0-9 8-9 8 0z" fill="#f4e3bd" stroke="#33200c"/><path d="M6 10.500h8" stroke="#33200c" stroke-width="2"/><path d="M1 12c4-2 14-2 18 0-3 4-15 4-18 0z" fill="#f4e3bd" stroke="#33200c"/><path d="M4 13.500h12" stroke="#33200c" stroke-dasharray="2 1.500"/>'],
];
const emo = (/** @type {number} */ i) => `<svg class="em" viewBox="0 0 20 20" role="img" aria-label="${EMO[i][1]}">${EMO[i][2]}</svg>`;
/** El muñequito: cabeza redonda, cuerpo en gota y brillo. Dibujo propio a partir de la silueta. */
const buddy = (/** @type {string} */ c, cls = '') => `<svg class="bd ${cls}" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16.500c0-4.500 3-7.500 7-7.500s7 3 7 7.500c0 3.300-14 3.300-14 0z" fill="${c}" stroke="#0006"/><circle cx="10" cy="5.200" r="4.200" fill="${c}" stroke="#0006"/><path d="M7.500 4c.6-1.300 1.800-1.700 2.800-1.600M5.200 15.500c0-2.500 1.300-4 3-4.500" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.200"/></svg>`;
const COL = /** @type {Record<string,string>} */ ({ on: '#3fb62c', away: '#e8a317', busy: '#d93a2b', off: '#9aa3ad' });
const PICS = [['Tinto', '<path d="M0 0h96v96H0z" fill="#c98a4b"/><path d="M22 40h42v20a16 16 0 0 1-16 16H38a16 16 0 0 1-16-16z" fill="#fff"/><path d="M26 44h34v8H26z" fill="#4a2410"/><path d="M64 44h12v18H62" fill="none" stroke="#fff" stroke-width="5"/><path d="M34 32c-6-8 6-8 0-18M50 32c-6-8 6-8 0-18" fill="none" stroke="#fff" stroke-width="3"/>'], ['Montaña', '<path d="M0 0h96v96H0z" fill="#8fd0f5"/><circle cx="70" cy="24" r="11" fill="#ffe14d"/><path d="M0 74l26-38 18 22 16-24 36 44v22H0z" fill="#2c8a4b"/><path d="M0 84c30-10 60 8 96-4v16H0z" fill="#1c6635"/>'], ['Guacamaya', '<path d="M0 0h96v96H0z" fill="#205c3b"/><path d="M58 14c20 6 22 34 10 56L50 92 36 60c-8-22 4-50 22-46z" fill="#e02c2c"/><path d="M60 50c10 8 6 28-6 38L44 62z" fill="#1f7fe0"/><circle cx="54" cy="30" r="9" fill="#fff"/><circle cx="54" cy="30" r="3.500"/><path d="M42 28c-14 0-16 14-10 20 2-8 6-10 12-10z" fill="#222"/>'], ['Balón', '<path d="M0 0h96v96H0z" fill="#3a9a3f"/><circle cx="48" cy="48" r="30" fill="#fff" stroke="#111" stroke-width="3"/><path d="M48 34l13 9-5 15H40l-5-15zM48 18v16M61 43l15-6M56 58l9 13M40 58l-9 13M35 43l-15-6" fill="#111" stroke="#111" stroke-width="3"/>']];
const picSvg = (/** @type {number} */ i) => `<svg viewBox="0 0 96 96" aria-hidden="true">${PICS[i][1]}</svg>`;

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
:root{--fsb:44px;--fsr:12px}*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;height:100vh;overflow:hidden;font:11px Tahoma,Verdana,Arial,sans-serif;color:#0b2350;background:linear-gradient(#2f78d8,#7db4ee 40%,#d8ebfa 62%)}
body:before{content:"";position:fixed;left:-20vw;right:-20vw;bottom:-46vh;height:84vh;border-radius:50%;background:radial-gradient(at 40% 12%,#9fd04a,#5a9a22 45%,#2f6a12 75%)}
button,input,select,textarea{font:inherit;color:inherit}a{color:#0a4fb8}
.em{width:19px;height:19px;vertical-align:-5px}.bd{width:17px;height:17px;flex:none;vertical-align:-4px}
.win{position:absolute;background:#e3ecfa;border:3px solid #0a5bd8;border-top:0;border-radius:8px 8px 0 0;box-shadow:2px 3px 12px #0006;display:flex;flex-direction:column}
.tt{margin:0 -3px;height:29px;flex:none;display:flex;align-items:center;gap:6px;padding:0 5px 0 8px;border-radius:8px 8px 0 0;background:linear-gradient(#5a9cf8,#0a62e8 12%,#0a56d6 80%,#0743a8);color:#fff;font-weight:700;font-size:12px;text-shadow:1px 1px #0008;user-select:none;touch-action:none;cursor:default}.tt h2{margin:0;font:inherit;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tt .em{width:15px;height:15px}
.tt button{width:21px;height:21px;border:1px solid #fff;border-radius:3px;background:linear-gradient(135deg,#f0a08a,#d8401c 60%);color:#fff;font:700 13px/1 Arial;cursor:pointer;padding:0}
.b{border:1px solid #6f8fb8;border-radius:3px;background:linear-gradient(#fff,#d3e1f6);padding:4px 11px;cursor:pointer;min-height:25px}.b:hover{background:linear-gradient(#fff,#ffe7b8)}.b:focus-visible,.li:focus-visible{outline:2px solid #ff9d1a}
#ml{left:max(14px,calc(50vw - 560px));top:36px;width:272px;height:min(620px,calc(100vh - 96px))}
.hd{display:flex;gap:9px;padding:10px;background:linear-gradient(#bcd3f5,#eff5fd);align-items:center;border-bottom:1px solid #a9c1e6}
.dp{width:52px;height:52px;border:1px solid #7f9cc4;border-radius:5px;background:#fff;padding:2px;flex:none;overflow:hidden}.dp svg{width:100%;height:100%;display:block;border-radius:3px}button.dp{cursor:pointer}
#me{display:block;border:1px solid transparent;background:none;text-align:left;padding:2px 4px;cursor:pointer;font-weight:700;max-width:180px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#me:hover{border-color:#7f9cc4;background:#fff}#st{margin-top:3px;border:1px solid #a9c1e6;background:#fff;padding:2px;max-width:170px}
#cl{flex:1;overflow:auto;background:#fff;padding:5px 0}.gh{display:flex;gap:6px;width:100%;border:0;background:none;font-weight:700;color:#0b3a8c;padding:5px 8px;cursor:pointer;text-align:left}.gh:before{content:"-";width:11px;height:11px;border:1px solid #7f9cc4;line-height:8px;text-align:center;font-weight:400;background:#fff}.gh[aria-expanded=false]:before{content:"+"}
.li{display:flex;gap:6px;align-items:center;width:100%;border:0;background:none;padding:3px 8px 3px 20px;text-align:left;cursor:pointer;min-height:23px}.li:hover{background:#d9e7fb}.li span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.li small{color:#789}
.ft{border-top:1px solid #a9c1e6;padding:7px 9px;display:flex;flex-wrap:wrap;gap:4px 12px;background:#eff5fd}.ft button{border:0;background:none;color:#0a4fb8;padding:2px 0;cursor:pointer;text-align:left}.ft button:hover{text-decoration:underline}.ft a{text-decoration:none}
#lo{flex:1;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}#lo .bd{width:84px;height:84px}
#ch{left:max(300px,calc(50vw - 262px));top:58px;width:min(620px,calc(100vw - 320px));height:min(560px,calc(100vh - 116px))}
.tl{display:flex;gap:2px;padding:4px 6px;background:linear-gradient(#f6faff,#c5d8f4);border-bottom:1px solid #a9c1e6;flex:none;overflow-x:auto}.tl button{border:1px solid transparent;border-radius:3px;background:none;padding:3px 8px;cursor:pointer;flex:none}.tl button:hover{border-color:#e0a030;background:#fff1cf}.tl svg{width:24px;height:24px;display:block;margin:0 auto 1px}
.cb{flex:1;min-height:0;display:grid;grid-template-columns:1fr 112px;grid-template-rows:1fr 118px;gap:8px;padding:8px}
.pn{background:#fff;border:1px solid #7f9fd0;border-radius:6px;display:flex;flex-direction:column;min-height:0;overflow:hidden;position:relative}
.to{background:#e6effb;border-bottom:1px solid #c0d3ef;padding:4px 8px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.wn{background:#fffbe0;border-bottom:1px solid #e6dca0;padding:4px 8px;color:#554;line-height:1.7}.wn button{border:0;background:none;color:#0a4fb8;padding:0 2px;cursor:pointer;text-decoration:underline}
#lg{flex:1;overflow:auto;padding:7px 10px;font-size:12.500px;line-height:1.45;background-size:cover}#lg p{margin:0 0 6px;overflow-wrap:anywhere}#lg .w{color:#667;margin-bottom:1px}#lg .x{padding-left:12px}#lg .sy{color:#777;border-top:1px dashed #bbb;border-bottom:1px dashed #bbb;padding:3px 0}#lg img{max-width:100%;height:auto;border:1px solid #9ab}#lg .phones{display:flex;gap:4px}#lg .phones img{width:31%}
.bg1{background:linear-gradient(#dff0ff,#fff)}.bg2{background:repeating-linear-gradient(45deg,#fff0f4 0 14px,#ffe2ea 14px 28px)}.bg3{background:linear-gradient(#0b1b3f,#3b2a6b);color:#fff}#lg.bg3 .w,#lg.bg3 .sy{color:#b9c6ea}#lg.bg3 a{color:#9fd0ff}.bg4{background:linear-gradient(#ffe14d 50%,#2f5fc4 50% 75%,#d8303a 75%);background-blend-mode:screen}
#lg.bg4{background:linear-gradient(#fff6c2 50%,#d5e0fa 50% 75%,#fbd3d6 75%)}
.fm{display:flex;gap:2px;padding:3px 5px;background:#e6effb;border-bottom:1px solid #c0d3ef;align-items:center}.fm button{border:1px solid transparent;background:none;border-radius:3px;cursor:pointer;padding:2px 5px;min-height:24px;display:flex;align-items:center;gap:3px}.fm button:hover{border-color:#e0a030;background:#fff1cf}.fm input[type=color]{width:26px;height:20px;padding:0;border:1px solid #7f9fd0;background:#fff;cursor:pointer}
#wr{display:flex;flex:1;min-height:0}#tx{flex:1;border:0;resize:none;padding:7px 9px;font-size:12.500px;outline:0;background:#fff;min-width:0}#wr .b{margin:7px;align-self:center;height:44px;font-weight:700}
.ph{display:flex;flex-direction:column;align-items:center;gap:3px;justify-content:flex-start}.ph .dp{width:100px;height:100px}.ph:last-child{justify-content:flex-end}
.ty{flex:none;height:21px;padding:2px 10px;color:#456;border-top:1px solid #a9c1e6;background:#eff5fd;overflow:hidden;white-space:nowrap}
.pop{position:absolute;z-index:5000;background:#fff;border:1px solid #6f8fb8;border-radius:4px;box-shadow:2px 3px 8px #0005;padding:7px;display:grid;grid-template-columns:repeat(5,1fr);gap:3px;width:200px}.pop button{border:1px solid transparent;background:none;padding:6px 2px;cursor:pointer}.pop button:hover{border-color:#e0a030;background:#fff1cf}.pop p{grid-column:1/-1;margin:4px 0 0;color:#667;line-height:1.4}.pop.w3{grid-template-columns:repeat(3,1fr)}.pop.w3 svg{width:44px;height:36px;display:block;margin:0 auto}
.fl{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:4}.fl .bus{position:absolute;bottom:20px;left:-280px;width:260px;animation:bus 4.500s linear forwards}@keyframes bus{to{left:110%}}.fl i{position:absolute;top:-30px;width:3px;height:26px;border-radius:3px;background:#4a90e2;animation:ra .8s linear infinite}@keyframes ra{to{transform:translate(-40px,640px)}}.fl u{position:absolute;width:8px;height:8px;border-radius:50%;animation:fu 1.100s ease-out forwards;opacity:0}@keyframes fu{0%{opacity:1;transform:none}100%{opacity:0;transform:translate(var(--x),var(--y))}}
.zz{animation:zz .09s linear 9}@keyframes zz{25%{transform:translate(-9px,5px)}50%{transform:translate(8px,-6px)}75%{transform:translate(-6px,-5px)}}
#to{position:fixed;right:12px;bottom:32px;width:190px;height:122px;background:linear-gradient(#fff,#c3d9f7);border:1px solid #5a82c0;border-radius:3px;z-index:6000;text-align:center;padding:10px;cursor:pointer;animation:up .5s ease-out;overflow:hidden}#to .bd{width:38px;height:38px;display:block;margin:4px auto 8px}@keyframes up{from{transform:translateY(130px)}}
#hoy{left:max(320px,calc(50vw - 180px));top:100px;width:460px;max-width:94vw}#hoy .in{padding:0;background:#fff;overflow:auto;max-height:66vh}.hh{background:linear-gradient(90deg,#0a56d6,#7db4ee);color:#fff;padding:12px 16px;font:700 20px Arial}.hh small{display:block;font:12px Tahoma}.no{display:grid;grid-template-columns:150px 1fr;gap:12px;padding:12px 16px}.no .im img{width:100%;height:auto}.no .phones img{width:31%!important}.no h3{margin:0 0 4px;color:#0a56d6;font-size:14px}.no p{margin:0 0 8px;line-height:1.45}.nl{padding:0 16px 12px;display:flex;gap:6px;flex-wrap:wrap}
#ab{left:max(320px,calc(50vw - 140px));top:140px;width:360px;max-width:94vw}#ab .in{padding:14px;line-height:1.55;background:#fff}
#ga{display:grid;grid-template-columns:repeat(3,44px);gap:3px;margin:6px 0}#ga button{height:44px;font:700 22px Arial;background:#fff;border:1px solid #6f8fb8;cursor:pointer}
.bar{position:fixed;left:0;right:0;bottom:0;height:30px;background:linear-gradient(#5a9cf8,#2a6be8 12%,#2158d0 85%,#1a45a8);display:flex;align-items:center;gap:6px;padding:0 6px;z-index:4000}.bar button,.bar a{background:linear-gradient(#6aa8fa,#3b7df0);border:0;border-radius:3px;color:#fff;height:23px;padding:0 10px;display:flex;align-items:center;gap:5px;cursor:pointer;text-decoration:none;max-width:190px;overflow:hidden;white-space:nowrap}.bar i{flex:1}.bar button.fla{background:#f08a1a;animation:bk 1s steps(2) 5}@keyframes bk{50%{background:#3b7df0}}.bar .em{width:14px;height:14px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (max-width:760px){#ml{inset:0 0 30px 0;width:auto;height:auto}.win{border-radius:0}#ch,#hoy,#ab{inset:0 0 30px 0!important;width:auto;height:auto;max-width:none}#hoy .in{max-height:none;flex:1}#ab .in{flex:1}.cb{grid-template-columns:1fr;grid-template-rows:1fr 122px}.ph{display:none}.li{min-height:36px;font-size:13px}.gh{padding:9px 8px}#tx{font-size:16px}.fm{overflow-x:auto}.wn button{padding:3px 4px}.bar a.o{display:none}.tl button{padding:3px 7px}:root{--fsb:170px}}
@media (prefers-reduced-motion:reduce){.zz,#to,.bar button.fla{animation:none}.fl{display:none}}
</style>`;

const tool = (/** @type {string} */ id, /** @type {string} */ l, /** @type {string} */ d) => `<button type="button" id="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${l}</button>`;
const win = (/** @type {string} */ id, /** @type {string} */ t, /** @type {string} */ body, h = false) => `<section class="win" id="${id}" aria-labelledby="${id}-t"${h ? ' hidden' : ''}><div class="tt">${buddy('#fff')}<h2 id="${id}-t">${t}</h2><button type="button" data-x="${id}" aria-label="Cerrar">x</button></div>${body}</section>`;
const WINK = [['Chiva', '<path d="M4 12h40v18H4z" fill="#e8b021"/><path d="M2 8h44v5H2z" fill="#d8303a"/><path d="M8 15h6v7H8zM18 15h6v7h-6zM28 15h6v7h-6z" fill="#bfe6ff"/><path d="M4 24h40v3H4z" fill="#1f5fc4"/><circle cx="13" cy="31" r="5"/><circle cx="36" cy="31" r="5"/>'], ['Aguacero', '<path d="M12 20a8 8 0 0 1 2-15 11 11 0 0 1 20 2 7 7 0 0 1 1 13z" fill="#90a4b8"/><path d="M15 24l-2 7M23 24l-2 7M31 24l-2 7" stroke="#2f7de1" stroke-width="3"/>'], ['Alborada', '<path d="M24 18L10 6M24 18L38 6M24 18V3M24 18H6M24 18h18M24 18L12 30M24 18l12 12" stroke="#e8263c" stroke-width="3" stroke-dasharray="4 3"/><circle cx="24" cy="18" r="4" fill="#ffe14d"/>']];

function render(/** @type {Portfolio} */ p) {
  return `${STYLE}<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="eg" cx=".35" cy=".3"><stop offset="0" stop-color="#fffbd0"/><stop offset="1" stop-color="#ffc21a"/></radialGradient></defs></svg>
<main><h1 class="vh">${esc(p.profile.name)} en MSN Messenger</h1>
${win('ml', 'MSN Messenger', `<div id="in" style="display:contents"><div class="hd"><button type="button" class="dp" id="mp" aria-label="Cambiar mi foto para mostrar"></button><div><button type="button" id="me" title="Cambiar el nombre"></button><select id="st" aria-label="Mi estado"><option value="on">En línea</option><option value="busy">Ocupado</option><option value="away">Vuelvo enseguida</option><option value="away">Al teléfono</option><option value="off">Sin conexión (invisible)</option><option value="bye">Cerrar sesión</option></select></div></div>
<div id="cl"></div><div class="ft"><button type="button" id="bA">Adornar mi nick</button><button type="button" id="bH">MSN Hoy</button><button type="button" id="bS">Sonidos: sí</button><button type="button" id="bI">Acerca de</button></div></div>
<div id="lo" hidden>${buddy('#3fb62c')}<b>Cerraste la sesión</b><span>Tus contactos te vieron salir. Uno ya preguntó si lo bloqueaste.</span><button type="button" class="b" id="bL">Iniciar sesión como visitante</button></div>`)}
${win('ch', 'Conversación', `<div class="tl" role="toolbar" aria-label="Conversación">${tool('tF', 'Pedir foto', '<path d="M3 6h18v14H3z" fill="#fff" stroke="#456"/><path d="M5 18l5-7 4 5 2-2 3 4z" fill="#3fa03a"/><circle cx="16" cy="10" r="2" fill="#f0a020"/>')}${tool('tG', 'Jugar', '<path d="M8 3v18M16 3v18M3 8h18M3 16h18" stroke="#456" stroke-width="1.500"/><path d="M4 4l3 3M7 4L4 7" stroke="#d33" stroke-width="2"/><circle cx="12" cy="12" r="2.500" fill="none" stroke="#26c" stroke-width="2"/>')}${tool('tZ', 'Zumbido', '<path d="M7 5h10v14H7z" fill="#ffd35c" stroke="#a86a00"/><path d="M4 7v10M1.500 9v6M20 7v10M22.500 9v6" stroke="#d8401c" stroke-width="2"/>')}${tool('tW', 'Guiños', '<path d="M12 3l2.500 6 6.500.5-5 4.300 1.600 6.700L12 17l-5.600 3.500L8 13.800 3 9.500 9.500 9z" fill="#ff7ab0" stroke="#a02060"/>')}${tool('tB', 'Fondo', '<path d="M3 4h18v16H3z" fill="#9cd3ff" stroke="#456"/><path d="M3 20l7-8 4 4 3-2 4 6z" fill="#7a4fd0"/>')}</div>
<div class="cb"><div class="pn"><div class="to" id="cto"></div><div class="wn" id="wn"></div><div id="lg" aria-live="polite" tabindex="0"></div><div class="fl" id="fx" aria-hidden="true"></div></div><div class="ph"><div class="dp" id="cp"></div><span id="cs"></span></div>
<div class="pn"><div class="fm"><button type="button" id="bE" aria-haspopup="true">${emo(0)}Emoticonos</button><button type="button" id="bN"><b>N</b></button><label style="display:flex;gap:4px;align-items:center">Color <input type="color" id="co" value="#0b3a8c"></label></div><form id="wr"><textarea id="tx" maxlength="400" aria-label="Escribe un mensaje"></textarea><button class="b">Enviar</button></form></div><div class="ph"><div class="dp" id="cm"></div></div></div><div class="ty" id="ty" aria-live="polite"></div>`)}
${win('hoy', 'MSN Hoy', `<div class="in"><div class="hh">hoy en ${esc(p.profile.name)}<small>${esc(p.profile.location)}</small></div><div class="no" id="no"></div><div class="nl"><button type="button" class="b" id="nP">Siguiente noticia</button><button type="button" class="b" id="nC">Hablar con este contacto</button><label style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="nS"> No mostrar al iniciar</label></div></div>`, true)}
${win('ab', 'Acerca de MSN Messenger', `<div class="in"><p>En 2003 la tarde empezaba cuando alguien se conectaba. MSN Messenger 6.0 (17 de julio de 2003) puso de moda los emoticonos propios, las fotos y los fondos; los guiños llegaron con la 7.0, el 7 de abril de 2005. Aquí están juntos, porque así los recordamos. (<a href="https://en.wikipedia.org/wiki/MSN_Messenger" target="_blank" rel="noopener noreferrer">fuente</a>)</p><p>Los contactos contestan con datos reales del portafolio, buscando palabras en lo que escribes. Nada de lo que escribas sale de tu navegador.</p><p>Recreación de época, sin relación con la marca. <a href="/versions/">Todas las versiones</a>, <a href="/">ivansantander.com</a>.</p></div>`, true)}
<div class="pop" id="pE" hidden>${EMO.map((e, i) => `<button type="button" data-e="${esc(e[0])}" aria-label="${e[1]}" title="${e[1]} ${esc(e[0])}">${emo(i)}</button>`).join('')}<p>También se escriben: <b>(arepa)</b>, <b>(bug)</b>, <b>(deploy)</b>…</p></div>
<div class="pop w3" id="pW" hidden>${WINK.map((w, i) => `<button type="button" data-w="${i}"><svg viewBox="0 0 48 38" aria-hidden="true">${w[1]}</svg>${w[0]}</button>`).join('')}</div>
<button type="button" id="to" hidden></button></main>
<nav class="bar" aria-label="Barra de tareas"><button type="button" id="kM">${buddy('#7ee06a')}MSN Messenger</button><button type="button" id="kC" hidden></button><i></i><a href="/versions/">Versiones</a><a class="o" href="/">ivansantander.com</a></nav>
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
var P=${JSON.stringify(people(p)).replace(/</g, '\\u003c')},EM=${JSON.stringify(EMO.map((e, i) => [e[0], emo(i)])).replace(/</g, '\\u003c')},PIC=${JSON.stringify(PICS.map((_, i) => picSvg(i))).replace(/</g, '\\u003c')},BU=${JSON.stringify(buddy('@')).replace(/</g, '\\u003c')},COL=${JSON.stringify(COL)},GR=['Yo mero','Casos','Proyectos'],SN={on:'En línea',busy:'Ocupado',away:'Ausente',off:'Sin conexión'};
GR[0]=${JSON.stringify(p.profile.name)};
function get(k,d){try{var v=localStorage.getItem('msn-messenger-2003-'+k);return v===null?d:v}catch(e){return d}}function put(k,v){try{localStorage.setItem('msn-messenger-2003-'+k,v)}catch(e){}}
var by={};P.forEach(function(c){by[c.id]=c;c.l=[];c.seen={}});var nick=get('nick','visitante'),pic=+get('pic',0)%PIC.length,cur=null,snd=true,open=[true,true,true],AC,bold=false,bg=0,nz=0,adorn=0,inv=false,game=null;
function rx(s){return s.replace(/[.*+?^$()|[\\]\\\\{}]/g,'\\\\$&')}var RX=new RegExp('('+EM.map(function(e){return rx(e[0])}).join('|')+')','g'),EK={};EM.forEach(function(e){EK[e[0]]=e[1]});
/* Texto del visitante: siempre textContent; solo los códigos se vuelven dibujo. */
function put_(el,t){t.split(RX).forEach(function(x){if(EK[x]){var s=D.createElement('span');s.innerHTML=EK[x];el.appendChild(s)}else if(x)el.append(x)});return el}
function emoHtml(h){return h.split(/(<[^>]*>)/).map(function(x){return x[0]==='<'?x:x.replace(RX,function(k){return EK[k]})}).join('')}
function nd(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}
function ton(f,t,d,g,w,f2){if(!AC||!snd)return;var o=AC.createOscillator(),a=AC.createGain(),n=AC.currentTime+t;o.type=w||'sine';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.linearRampToValueAtTime(f2,n+d);a.gain.setValueAtTime(g,n);a.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(a);a.connect(AC.destination);o.start(n);o.stop(n+d)}
var S={msg:function(){ton(660,0,.12,.09);ton(990,.07,.2,.08);ton(1320,.14,.25,.05)},on:function(){ton(520,0,.16,.07,'triangle');ton(780,.12,.3,.07,'triangle')},buz:function(){for(var i=0;i<6;i++)ton(110+i%2*40,i*.08,.09,.16,'sawtooth')},chi:function(){[392,392,523,440,392,523,659,523,392,440,523,587].forEach(function(f,i){ton(f,i*.17,.2,.08,'square')})},fue:function(){for(var i=0;i<5;i++){ton(300,i*.35,.25,.05,'sine',1400);ton(90,i*.35+.25,.3,.14,'square',40)}},llu:function(){for(var i=0;i<30;i++)ton(1500+Math.random()*2500,i*.07,.04,.015)}};
D.addEventListener('pointerdown',function(){if(!AC){var A=window.AudioContext||window.webkitAudioContext;if(A)AC=new A()}},{once:true});
function bu(s){return BU.replace(/@/g,COL[s])}
function dp(c){return '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M0 0h96v96H0z" fill="'+c.c+'"/><circle cx="76" cy="18" r="30" fill="#fff" opacity=".16"/><text x="48" y="66" text-anchor="middle" font-family="Arial" font-weight="900" font-size="50" fill="#fff">'+c.n.replace(/^\\([^)]*\\) /,'').charAt(0).toUpperCase()+'</text></svg>'}
function me(){var m=$('me');if(m){m.textContent='';put_(m,nick)}$('mp').innerHTML=PIC[pic];$('cm').innerHTML=PIC[pic]}
function list(){var L=$('cl'),y=L.scrollTop;L.textContent='';GR.forEach(function(g,i){var a=P.filter(function(c){return c.g===i}),h=D.createElement('button');h.type='button';h.className='gh';h.setAttribute('aria-expanded',open[i]);h.textContent=g+' ('+a.length+'/'+a.length+')';h.addEventListener('click',function(){open[i]=!open[i];list()});L.appendChild(h);if(open[i])a.forEach(function(c){var b=D.createElement('button'),s=D.createElement('span');b.type='button';b.className='li';b.innerHTML=bu(c.s);put_(s,c.n);b.appendChild(s);if(c.s!=='on')s.append(' ('+SN[c.s]+')');b.addEventListener('click',function(){talk(c)});L.appendChild(b)})});L.scrollTop=y}
function line(c,cls,fill){var x=D.createElement('p');x.className=cls;fill(x);c.l.push(x);if(cur===c){$('lg').appendChild(x);$('lg').scrollTop=1e6}}
function says(c,h){line(c,'w',function(x){put_(x,c.n);x.append(' dice:')});line(c,'x',function(x){x.innerHTML=emoHtml(h)});S.msg();if($('ch').hidden||cur!==c){$('kC').hidden=false;$('kC').className='';void $('kC').offsetWidth;$('kC').className='fla'}}
function isay(t){line(cur,'w',function(x){put_(x,nick);x.append(' dice:')});line(cur,'x',function(x){put_(x,t);x.style.color=$('co').value;if(bold)x.style.fontWeight='700'})}
function sys(c,t){line(c,'sy',function(x){x.textContent=t})}
/* El contacto escribe, y se nota: una respuesta a la vez, con pausa según el largo. */
function reply(c,a){c.q=(c.q||[]).concat(a);if(!c.busy)pump(c)}
function pump(c){var h=c.q.shift();if(h==null){c.busy=0;typ();return}c.busy=1;typ();setTimeout(function(){if(h==='#foto')offer(c);else says(c,h);if(c.q.length)setTimeout(function(){pump(c)},350);else{c.busy=0;typ()}},Math.min(2300,650+h.replace(/<[^>]*>/g,'').length*13))}
function typ(){$('ty').textContent=cur&&cur.busy?(cur.id==='ivan'?${JSON.stringify(p.profile.name)}:cur.n.replace(/\\([^)]*\\) ?/g,'').split(' - ')[0])+' está escribiendo un mensaje...':cur&&cur.last?'Último mensaje recibido a las '+cur.last:''}
function answer(c,t){var k=nd(t),m=c.t.filter(function(x){return new RegExp(x[1]).test(k)}),n=new Date();c.last=n.getHours()+':'+('0'+n.getMinutes()).slice(-2);if(c.id==='ivan'){var o=P.filter(function(x){return x.g&&k.indexOf(nd(x.n.replace(/^\\([^)]*\\) /,'').split(/ -| \\(/)[0]))>=0})[0];if(o){reply(c,['De eso sabe más el propio contacto. Te lo paso :)']);setTimeout(function(){toast(o,'quiere hablar contigo')},1900);return}}
if(!m.length){c.no=(c.no||0)+1;reply(c,[c.no%2?'Esa no me la sé :P Pregúntame por: '+c.t.map(function(x){return x[0]}).join(', ')+'.':'jajaja (8) ¿y si hablamos de '+c.t[c.no%c.t.length][0]+'?']);return}m=m.length>1&&/que|quien|hola/.test(m[0][1])?m[1]:m[0];reply(c,m[2])}
function offer(c){if(!c.f){says(c,'No tengo fotos aquí :( pero si me escribes «todo» te paso mi enlace');return}line(c,'x',function(x){x.append('Te quiere enviar captura.jpg. ');[['Aceptar',1],['Rechazar',0]].forEach(function(k){var b=D.createElement('button');b.type='button';b.className='b';b.textContent=k[0];b.addEventListener('click',function(){x.textContent=k[1]?'Recibiendo captura.jpg... ':'Rechazaste captura.jpg.';if(!k[1]){reply(c,['ay :( bueno, para otra vez']);return}var n=0,t=setInterval(function(){n+=20;x.textContent='Recibiendo captura.jpg... '+n+'%';if(n>=100){clearInterval(t);x.innerHTML=c.f;$('lg').scrollTop=1e6;S.on()}},180)});x.append(b,' ')})})}
function talk(c){cur=c;show('ch');$('kC').hidden=false;$('kC').className='';$('kC').textContent=c.n.replace(/\\([^)]*\\) ?/g,'').split(' - ')[0]+' - Conversación';var t=$('ch-t');t.textContent='';put_(t,c.n);t.append(' - Conversación');$('cto').textContent='';put_($('cto'),'Para: '+c.n);$('cp').innerHTML=dp(c);$('cs').textContent=SN[c.s];
var w=$('wn');w.textContent='Nunca des tu contraseña en un mensaje. Pregúntale por: ';c.t.forEach(function(x){var b=D.createElement('button');b.type='button';b.textContent=x[0];b.addEventListener('click',function(){isay('¿Y '+x[0]+'?');reply(c,x[2])});w.append(b,' ')});
$('lg').textContent='';c.l.forEach(function(x){$('lg').appendChild(x)});$('lg').scrollTop=1e6;if(!c.hi){c.hi=1;if(c.s!=='on')sys(c,'Puede que no responda: su estado es «'+SN[c.s]+'».');reply(c,[c.t[0][2][0]])}typ();if(VW()>760)$('tx').focus()}
$('wr').addEventListener('submit',function(e){e.preventDefault();var v=$('tx').value.trim();if(!v){$('ty').textContent='Escribe algo antes de enviar.';$('tx').focus();return}$('tx').value='';isay(v);if(inv)sys(cur,'Estás como «sin conexión»: el mensaje llega igual, pero quedas en evidencia.');answer(cur,v)});
$('tx').addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('wr').requestSubmit()}});
on('tF',function(){isay('mándame una foto porfa');reply(cur,[cur.f?'va, acepta el archivo:':'','#foto'].filter(Boolean))});
function shake(){var w=$('ch');w.classList.remove('zz');void w.offsetWidth;w.classList.add('zz');S.buz();if(navigator.vibrate)navigator.vibrate(300)}
on('tZ',function(){if(Date.now()-nz<5000){sys(cur,'No puedes enviar zumbidos tan seguido.');return}nz=Date.now();sys(cur,'Acabas de enviar un zumbido.');shake();var c=cur;setTimeout(function(){sys(c,'Te acaban de enviar un zumbido.');shake();says(c,['¡Ya voy, ya voy! :O','¿Qué pasó? Estaba en una reunión (C)','Uno a la vez que se me cae el tinto (C)'][Math.floor(Math.random()*3)])},2600)});
function pop(id,b){return function(e){e.stopPropagation();var x=$(id),h=x.hidden;$('pE').hidden=$('pW').hidden=true;x.hidden=!h;var r=$(b).getBoundingClientRect();x.style.left=Math.max(4,Math.min(r.left,VW()-206))+'px';x.style.top=(id==='pE'?r.top-x.offsetHeight-3:r.bottom+3)+'px'}}
on('bE',pop('pE','bE'));on('tW',pop('pW','tW'));D.addEventListener('click',function(){$('pE').hidden=$('pW').hidden=true});
D.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){$('tx').value+=(/\\S$/.test($('tx').value)?' ':'')+b.dataset.e+' ';$('tx').focus()})});
var WK=${JSON.stringify(WINK.map(w => w[1])).replace(/</g, '\\u003c')},WN=${JSON.stringify(WINK.map(w => w[0]))};
D.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.w,f=$('fx'),k;f.textContent='';sys(cur,'Enviaste el guiño «'+WN[i]+'».');if(i===0){f.innerHTML='<svg class="bus" viewBox="0 0 48 38">'+WK[0]+'</svg>';S.chi()}if(i===1){for(k=0;k<40;k++){var d=D.createElement('i');d.style.left=Math.random()*110+'%';d.style.animationDelay=Math.random()*.8+'s';f.appendChild(d)}S.llu()}if(i===2){for(k=0;k<110;k++){var u=D.createElement('u'),g=Math.floor(k/22),a=k%22/22*6.28;u.style.cssText='left:'+(15+g*17)+'%;top:'+(25+g%2*25)+'%;background:hsl('+g*70+',95%,55%);animation-delay:'+g*.35+'s;--x:'+Math.cos(a)*90+'px;--y:'+Math.sin(a)*90+'px';f.appendChild(u)}S.fue()}setTimeout(function(){f.textContent=''},4600);reply(cur,[['¡Súbase que hay puesto! :D','Clásico: salí sin sombrilla :(','Eso sonó hasta Bello (L)'][i]])})});
on('tB',function(){bg=(bg+1)%5;$('lg').className='bg'+bg;sys(cur,'Fondo: '+['blanco','cielo','rosa','noche','tricolor'][bg]+'.')});
on('bN',function(){bold=!bold;this.setAttribute('aria-pressed',bold);$('tx').style.fontWeight=bold?'700':''});$('co').addEventListener('input',function(){$('tx').style.color=this.value});
/* Tres en línea */
on('tG',function(){var c=cur,g=Array(9).fill(''),x=D.createElement('div'),end=false;x.id='';sys(c,'Empezó una partida de tres en línea. Tú eres X.');function w(p){return[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(function(l){return l.every(function(i){return g[i]===p})})}
function fin(){if(w('X')){end=true;reply(c,['me ganaste :O revancha'])}else if(w('O')){end=true;reply(c,['jeje (Y) gané'])}else if(g.every(Boolean)){end=true;reply(c,['empate :P'])}}
line(c,'x',function(l){var b=D.createElement('div');b.id='ga';g.forEach(function(_,i){var k=D.createElement('button');k.type='button';k.setAttribute('aria-label','Casilla '+(i+1));k.addEventListener('click',function(){if(end){$('ty').textContent='La partida ya terminó. Pulsa Jugar para otra.';return}if(g[i]){$('ty').textContent='Esa casilla ya está ocupada.';return}g[i]=k.textContent='X';fin();if(end)return;var f=g.map(function(v,j){return v?-1:j}).filter(function(j){return j>=0}),m=null;['O','X'].forEach(function(p){f.forEach(function(j){g[j]=p;if(m===null&&w(p))m=j;g[j]=''})});if(m===null)m=g[4]?f[Math.floor(Math.random()*f.length)]:4;g[m]='O';b.children[m].textContent='O';fin()});b.appendChild(k)});l.appendChild(b)})});
/* Nick y estado */
var AD=[['·.¸¸.·´¯\`·.¸¸.-> ',' <-.¸¸.·´¯\`·'],['(L)(8) ',' (8)(L)'],['~*~ ',' ~*~ no toy'],['[c=4]',' - en examen, no molestar'],['«·´\`·.(*·.¸ ',' ¸.·*).·´\`·»'],['','']],base=nick;
on('bA',function(){var a=AD[adorn%AD.length];adorn++;nick=a[0]+base+a[1];put('nick',nick);me()});
on('me',function(){var b=$('me'),i=D.createElement('input');i.value=nick;i.maxLength=60;i.setAttribute('aria-label','Mi nombre');i.style.width='170px';b.replaceWith(i);i.focus();i.select();function ok(){if(!i.isConnected)return;nick=base=i.value.trim()||'visitante';put('nick',nick);i.replaceWith(b);me()}i.addEventListener('keydown',function(e){if(e.key==='Enter')ok()});i.addEventListener('blur',ok)});
on('mp',function(){pic=(pic+1)%PIC.length;put('pic',pic);me()});
$('st').addEventListener('change',function(){var v=this.value;inv=v==='off';if(v==='bye'){$('in').style.display='none';$('lo').hidden=false;hide('ch');$('kC').hidden=true;this.selectedIndex=0;ton(780,0,.15,.07,'triangle');ton(520,.12,.3,.07,'triangle');return}$('ml-t').textContent='MSN Messenger - '+this.options[this.selectedIndex].text});
on('bL',function(){$('lo').hidden=true;$('in').style.display='contents';S.on();list();toast(by.ivan,'acaba de iniciar sesión')});
on('bS',function(){snd=!snd;this.textContent='Sonidos: '+(snd?'sí':'no');S.on()});on('bI',function(){show('ab')});on('bH',function(){show('hoy')});
/* Aviso de la esquina */
var tc,tt;function toast(c,t){if(tt)clearTimeout(tt);tc=c;var o=$('to');o.hidden=true;void o.offsetWidth;o.innerHTML=bu(c.s);o.append(D.createElement('b'));put_(o.lastChild,c.n.split(' - ')[0]);o.append(' '+t);o.hidden=false;S.on();tt=setTimeout(function(){o.hidden=true},6500)}
on('to',function(){$('to').hidden=true;talk(tc)});
on('kM',function(){$('ml').hidden?show('ml'):VW()<=760&&!$('ch').hidden?hide('ch'):hide('ml')});on('kC',function(){$('kC').className='';if($('ch').hidden)talk(cur);else hide('ch')});
/* Noticias: la ventana que nadie pidió */
var CS=P.filter(function(c){return c.g===1}),ni=0;function news(){var c=CS[ni%CS.length];$('no').innerHTML='<div class="im">'+c.f+'</div><div><h3></h3><p></p><p></p></div>';$('no').querySelector('h3').textContent=c.n.replace(/^\\([^)]*\\) /,'');$('no').querySelectorAll('p')[0].textContent=c.t[0][2][1].replace(/&quot;/g,'"').replace(/&amp;/g,'&');$('no').querySelectorAll('p')[1].innerHTML=emoHtml(c.t[1][2][0])}
on('nP',function(){ni++;news()});on('nC',function(){hide('hoy');talk(CS[ni%CS.length])});$('nS').checked=get('hoy','')==='no';$('nS').addEventListener('change',function(){put('hoy',this.checked?'no':'si')});
me();list();news();talk(by.ivan);if(VW()<=760){hide('ch')}
setTimeout(function(){toast(by[CS[0].id],'acaba de iniciar sesión')},5000);if(get('hoy','')!=='no'&&VW()>760)setTimeout(function(){show('hoy')},14000);
})();</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'msn-messenger-2003', title: 'MSN Messenger (2003) — Iván Santander', render };
