// @ts-check
/**
 * Microsoft Encarta 95: menú de fondo oscuro, artículos enlazados entre sí,
 * buscador por palabra y categoría (Buscador), línea del tiempo, atlas con acercamiento y el juego
 * MindMaze, donde cada puerta se abre contestando una pregunta. Aquí la enciclopedia
 * trata de una sola persona. Las preguntas salen de los mismos artículos: se puede consultar.
 * Fuentes: en.wikipedia.org/wiki/Encarta_MindMaze, techspot.com (historia de Encarta) y la reseña de
 * 1995 en people.well.com/user/derb/encarta95.htm. Dibujos y sonidos propios.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
const CAT = ['Personas', 'Casos', 'Proyectos', 'Empresas', 'Método', 'Técnica', 'Vida diaria'];

function articles(/** @type {Portfolio} */ p) {
  /** @type {{id:string,t:string,c:number,h:string,m:string,k:string}[]} */
  const a = [];
  const add = (/** @type {string} */ id, /** @type {string} */ t, /** @type {number} */ c, /** @type {string} */ h, m = '', k = '') => a.push({ id, t, c, h, m, k });
  const last = p.profile.name.split(' ');
  add('ivan', `${last.slice(1).join(' ')}, ${last[0]}`, 0, `<p><b>${esc(p.profile.name)}</b>, ${esc(p.profile.roleFull)}. ${esc(p.profile.lead)}</p><p>${p.facts.map(f => `<b>${esc(f.k)}:</b> ${esc(f.v)}.`).join(' ')}</p><h3>${esc(p.copy.numbersTitle)}</h3><ul>${p.numbers.map(n => `<li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('')}</ul><h3>Véase también</h3><p>Trayectoria, Cómo trabajo, Cómo lidero, Stack, Fuera del trabajo, Contacto.</p>`);
  for (const c of p.cases) add('c-' + c.slug, c.name, 1, `<p><b>${esc(c.name)}</b>, ${esc(c.meta.charAt(0).toLowerCase() + c.meta.slice(1))}. ${esc(c.description)}</p><p>Construido con ${esc(c.stack.join(', '))}.</p>${c.link ? `<p>Enlace externo: ${ext(c.link.href, c.link.label)}</p>` : ''}`, shotImg(c.media), c.media.images[0].alt);
  for (const r of p.projects) add('p-' + r.slug, r.short, 2, `<p><b>${esc(r.short)}</b>. ${esc(r.title)}.</p><p>${esc(r.note)}.</p><p><a href="${projectUrl(r)}">Leer el caso completo</a></p>`);
  add('trayectoria', p.copy.experienceTitle, 3, p.experience.map(j => `<h3>${esc(j.org)} <small>(${esc(j.period)})</small></h3><ul>${j.roles.map(r => `<li><b>${esc(r.title)}</b> ${esc(r.desc)}</li>`).join('')}</ul>`).join(''));
  for (const w of p.waysOfWorking) add('w-' + a.length, w.title.replace(/\.$/, ''), 4, `<p><b>${esc(w.title)}</b> ${esc(w.desc)}</p><p>Es parte de «Cómo trabajo».</p>`);
  add('metodo', p.copy.waysTitle, 4, `<ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>`);
  add('lidero', p.copy.leadershipTitle, 4, `<ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>`);
  add('stack', p.copy.stackTitle, 5, p.stackGroups.map(g => `<h3>${esc(g.label)}</h3><p>${esc(g.items.join(', '))}.</p>`).join(''));
  for (const h of p.hobbies) add('h-' + a.length, h.title, 6, `<p><b>${esc(h.title)}</b>. ${esc(h.desc)}</p>`);
  add('fuera', p.copy.hobbiesTitle, 6, `<ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}.</b> ${esc(h.desc)}</li>`).join('')}</ul>`);
  add('contacto', p.copy.contactTitle, 0, `<p><b>${esc(p.copy.contactHeading)}</b> ${esc(p.copy.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')}<br>${ext(p.links.github, 'GitHub')}</p><p>${esc(p.profile.location)}</p>`);
  /* Referencias cruzadas: el nombre de otro artículo se vuelve enlace, una vez por artículo. */
  const refs = a.filter(x => x.t.length > 3 && !/^(English|Plataforma|Contacto)$/.test(x.t)).sort((x, y) => y.t.length - x.t.length);
  for (const x of a) {
    const parts = x.h.split(/(<a [\s\S]*?<\/a>|<[^>]+>)/);
    const used = new Set([x.t.toLowerCase()]);
    x.h = parts.map(s => {
      if (s[0] === '<') return s;
      for (const r of refs) {
        if (used.has(r.t.toLowerCase())) continue;
        const e = esc(r.t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`(^|[^\\w>~])(${e})(?![\\w~-])`);
        if (re.test(s)) { used.add(r.t.toLowerCase()); s = s.replace(re, `$1~${r.id}~`); }
      }
      return s.replace(/~([\w-]+)~/g, (_, id) => `<a class="x" href="#${id}" data-a="${id}">${esc(a.filter(y => y.id === id)[0].t)}</a>`);
    }).join('');
  }
  return a.sort((x, y) => x.t.localeCompare(y.t, 'es'));
}

/** Preguntas del castillo: enunciado, respuesta, distractores y artículo donde está. */
function quiz(/** @type {Portfolio} */ p) {
  /** @type {[string,string,string[],string,number][]} */
  const q = [];
  p.projects.forEach(r => q.push([`¿Qué es ${r.short}?`, r.title, p.projects.filter(x => x !== r).map(x => x.title), 'p-' + r.slug, 1]));
  p.cases.forEach(c => { q.push([`«${c.meta}». ¿De qué caso se trata?`, c.name, p.cases.filter(x => x !== c).map(x => x.name), 'c-' + c.slug, 0]); q.push([`¿Con qué se construyó ${c.name}?`, c.stack.join(', '), p.cases.filter(x => x !== c).map(x => x.stack.join(', ')), 'c-' + c.slug, 0]); });
  p.experience.forEach(j => q.push([`¿En qué empresa estuvo durante «${j.period}»?`, j.org, p.experience.filter(x => x !== j && x.period !== j.period).map(x => x.org), 'trayectoria', 2]));
  [...p.waysOfWorking, ...p.leadership].forEach((w, i, all) => q.push([`«${w.desc}» ¿Qué principio es?`, w.title.replace(/\.$/, ''), all.filter(x => x !== w).map(x => x.title.replace(/\.$/, '')), i < p.waysOfWorking.length ? 'metodo' : 'lidero', 3]));
  p.stackGroups.forEach(g => q.push([`¿A qué grupo del stack pertenece ${g.items[g.items.length - 1]}?`, g.label, p.stackGroups.filter(x => x !== g).map(x => x.label), 'stack', 4]));
  return q.filter(x => !(x[0].includes('2023»') && p.experience.filter(j => j.period === '2023').length > 1 && x[0].includes('«2023»')));
}

/** Contornos simplificados a mano (longitud, latitud). */
const SA = '-77.4,8.7 -75.5,10.4 -74.2,11.3 -71.7,12.4 -71.3,11 -68.2,10.6 -64.5,10.2 -61.9,10.7 -60,8.5 -57,6 -52,4.7 -50,1 -48.500,-1.2 -44.3,-2.5 -40,-2.9 -35.3,-5.2 -34.8,-8 -37,-11 -39,-13.5 -39.2,-17.8 -41,-22 -44.5,-23.2 -48.6,-26 -50,-29.5 -53.5,-34 -56.5,-34.9 -58.4,-34 -57,-36.5 -58,-38.3 -62.2,-38.9 -62.5,-41 -65,-41 -63.7,-42.8 -67.4,-46 -65.8,-47.9 -69,-50.5 -68.3,-52.4 -66,-54.8 -71.5,-54 -75,-51.5 -75.5,-47 -73.3,-41.5 -73.5,-37.2 -71.6,-33 -71.4,-29 -70.3,-23.5 -70.3,-18.4 -75,-15.4 -77.1,-12 -79.8,-7.5 -81.3,-4.7 -80.3,-3.4 -81,-2.2 -80,0.8 -78.8,1.4 -77.5,2.6 -77.3,3.9 -77.5,6 -77.9,7.2';
const CO = '-77.4,8.7 -76.8,8 -76,9.3 -75.5,10.4 -74.8,11.1 -74.2,11.3 -72.5,11.8 -71.4,12.4 -71.3,11.8 -72.4,11.1 -73,9.3 -72.5,8.3 -72.3,7.4 -70.1,7 -67.5,6.2 -67.8,3.8 -67.3,2 -66.9,1.2 -69.8,1.7 -70,0.6 -69.4,-1 -69.9,-4.2 -70.7,-3.8 -72.4,-2.4 -75.2,-0.1 -77.5,0.6 -78.8,1.4 -77.5,2.6 -77.3,3.9 -77.5,6 -77.9,7.2';
const poly = (/** @type {string} */ s) => s.split(' ').map(x => { const [a, b] = x.split(',').map(Number); return `${((a + 85) * 10).toFixed(0)},${((15 - b) * 10).toFixed(0)}`; }).join(' ');

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
:root{--fsb:12px;--fsr:16px}*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;height:100vh;overflow:hidden;background:#000;font:13px Arial,Helvetica,sans-serif;color:#eee}
button,input,select{font:inherit}
.ap{position:absolute;inset:0;display:flex;flex-direction:column;background:#14202b;background-image:radial-gradient(at 20% 10%,#2d4a5c 0,transparent 55%),radial-gradient(at 90% 90%,#3a2c4e 0,transparent 55%)}
.tt{background:#5a2a18;color:#fff;font:700 13px Arial;text-align:center;padding:4px 90px;position:relative;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tt a{position:absolute;right:8px;top:4px;color:#fff;font-weight:400}
.tb{display:flex;gap:3px;padding:5px;background:linear-gradient(#5c6b78,#36434f);border-bottom:2px solid #0a0f14;flex:none;overflow-x:auto}
.tb button,.b{border:2px solid;border-color:#94a4b1 #18222b #18222b #94a4b1;background:linear-gradient(#5f7080,#3d4c59);color:#ffe9a6;padding:5px 13px;cursor:pointer;flex:none;font-weight:700;min-height:30px;text-shadow:1px 1px #000}.tb button:hover,.b:hover{color:#fff}.tb button.on,.b:active{border-color:#18222b #94a4b1 #94a4b1 #18222b;background:#2b3843}.tb button:disabled{color:#8a959e;cursor:default}.b:focus-visible,.tb button:focus-visible,.hm button:focus-visible{outline:2px solid #ffd75a;outline-offset:-4px}
.v{flex:1;min-height:0;overflow:auto}
/* portada */
.hm{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);height:100%;min-height:470px;align-items:center;gap:3vw;padding:2vh 5vw;background:radial-gradient(at 30% 45%,#1f5a63,#0c1820 68%)}
.gl{width:100%;max-height:74vh}.gl .g{transform-origin:200px 200px;animation:gi 60s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}
.hm h1{font:400 clamp(38px,6vw,76px)/1 Georgia,"Times New Roman",serif;margin:0;color:#ffe9a6;letter-spacing:-1px;text-shadow:3px 4px 0 #000}.hm h1 small{display:block;font:italic 17px Georgia,serif;color:#a9cfd4;letter-spacing:0;margin-top:9px}
.hm ul{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:7px}.hm li button{width:100%;text-align:left;border:0;border-left:4px solid var(--c);background:linear-gradient(90deg,#ffffff22,transparent);color:#fff;font:20px Georgia,serif;padding:9px 14px;cursor:pointer}.hm li button:hover{background:linear-gradient(90deg,var(--c),transparent)}.hm li small{display:block;font:12px Arial;color:#c9d9dd}
/* artículo */
.ar{display:grid;grid-template-columns:240px minmax(0,1fr) minmax(0,330px);gap:8px;padding:8px;height:100%}
.pn{background:#0c141b;border:2px solid;border-color:#0a0f14 #61707d #61707d #0a0f14;display:flex;flex-direction:column;min-height:0;min-width:0}.pn h2{margin:0;background:#233440;color:#ffe9a6;font:700 13px Arial;padding:7px 9px}
.pn .q{padding:7px;display:grid;gap:6px}.q input,.q select{width:100%;padding:5px;background:#fff;color:#000;border:2px inset #999;border-radius:0}
#ix{list-style:none;margin:0;padding:3px;overflow:auto;flex:1}#ix button{width:100%;text-align:left;border:0;background:none;color:#e6eef2;padding:5px 7px;cursor:pointer}#ix button:hover{background:#2c4150}#ix .on{background:#ffd75a;color:#000}
.tx{background:#fffdf3;color:#111;overflow:auto;flex:1;padding:6px 26px 30px;font:16px/1.55 Georgia,"Times New Roman",serif}.tx h2{all:unset;display:block;font:700 29px Georgia,serif;margin:16px 0 2px;color:#0c3a56}.tx .ca{font:italic 13px Georgia;color:#8a3a10;border-bottom:1px solid #c9b98a;padding-bottom:8px}.tx h3{margin:18px 0 4px;font-size:17px;color:#0c3a56}.tx a{color:#a3200d}.tx .x{color:#a3200d;font-weight:700;text-decoration:none;border-bottom:1px dotted}.tx li{margin-bottom:6px}
.br{display:flex;gap:5px;flex-wrap:wrap;padding:6px;background:#233440}.br .b{padding:4px 10px;font-size:12px}
.md{padding:9px;overflow:auto;flex:1;text-align:center}.md img{max-width:100%;height:auto;border:1px solid #61707d;background:#fff}.md .phones{display:flex;gap:4px}.md .phones img{width:32%}.md svg{width:100%;border:1px solid #61707d}.md p{color:#c9d9dd;font-size:12px;line-height:1.5;text-align:left}
/* tiempo */
#tl{overflow-x:auto;height:calc(100% - 74px);position:relative;background:linear-gradient(#0c1820,#26404b 60%,#0c1820);cursor:grab;touch-action:pan-x}.tr{position:relative;height:100%;min-height:330px;width:2300px}.tr .ax{position:absolute;left:0;right:0;top:56%;height:26px;background:linear-gradient(#ffe9a6,#a88630);color:#000}.tr .ax span{position:absolute;top:5px;font-weight:700;border-left:2px solid #000;padding-left:5px}
.ev{position:absolute;width:210px;border:0;border-top:5px solid var(--c);background:#fffdf3;color:#111;text-align:left;padding:8px 10px;cursor:pointer;font:13px/1.35 Georgia,serif}.ev:hover,.ev.on{background:#ffe9a6}.ev b{display:block;font-size:16px}.ev:after{content:"";position:absolute;left:12px;width:2px;background:var(--c);top:100%;height:var(--h)}.ev.lo:after{top:auto;bottom:calc(100% + 5px)}
.ct{height:74px;display:flex;align-items:center;gap:8px;padding:8px;background:#233440}.ct p{margin:0;flex:1;font:15px Georgia,serif;overflow:auto;max-height:58px}
/* atlas */
.at{display:grid;grid-template-columns:minmax(0,1fr) 270px;height:100%}.at svg{width:100%;height:100%;background:#2b6a93;display:block}.at aside{padding:14px;background:#14202b;overflow:auto}.at aside h2{color:#ffe9a6;font:22px Georgia,serif;margin:0 0 8px}.at aside p{line-height:1.5}.at .b{margin:0 4px 6px 0}.pk{cursor:pointer}
/* castillo */
.mz{display:grid;grid-template-columns:minmax(0,1fr) 300px;height:100%}#rm{position:relative;min-height:300px;overflow:hidden;background:#1a1410}#rm>svg{width:100%;height:100%;display:block}.dr{cursor:pointer}.dr:hover .hj,.dr:focus .hj{fill:#b06a2a}.dr:focus{outline:none}
.mz aside{background:#1d1812;border-left:3px solid #57431f;padding:12px;overflow:auto;display:flex;flex-direction:column;gap:9px}.mz h2{margin:0;font:21px Georgia,serif;color:#ffd75a}#qz p{font:16px/1.4 Georgia,serif;margin:4px 0 9px}#qz button{display:block;width:100%;text-align:left;margin-bottom:6px;background:#3b2f1d;border:2px outset #8a6b35;color:#fff;padding:9px;cursor:pointer;font:14px/1.35 Georgia,serif}#qz button:hover{background:#5b4627}#qz button.no{opacity:.4;text-decoration:line-through}
#mp{width:150px;height:150px;align-self:center;background:#000;border:2px solid #57431f}
.ab{max-width:660px;margin:0 auto;padding:22px;font:16px/1.6 Georgia,serif}.ab h2{color:#ffe9a6}.ab a{color:#ffd75a}
.st{flex:none;background:#0a0f14;color:#a9cfd4;padding:4px 9px;font-size:12px;min-height:23px}
#cd{position:absolute;inset:0;z-index:50;background:#000;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;font:18px Georgia,serif;color:#ffe9a6;pointer-events:none}#cd svg{width:170px;animation:gi2 1.200s linear infinite}@keyframes gi2{to{transform:rotate(360deg)}}
@media (max-width:760px){:root{--fsb:34px}.hm{grid-template-columns:1fr;height:auto;padding:18px;gap:10px}.gl{max-height:26vh}.ar{grid-template-columns:1fr;height:auto;padding:5px}.ar .pn:first-child{height:210px;order:3}.ar .pn:nth-child(3){min-height:0}.tx{padding:4px 15px 22px}.at{grid-template-columns:1fr;grid-template-rows:52vh auto;height:auto}.mz{grid-template-columns:1fr;grid-template-rows:43vh auto;height:auto}.mz aside{border-left:0;padding-bottom:80px}.tt{padding:4px 80px 4px 8px;text-align:left}.ct{height:92px;flex-wrap:wrap}.ct p{order:3;flex-basis:100%;font-size:13px;max-height:38px}#tl{height:calc(100% - 92px)}.ab{padding-bottom:70px}}
@media (prefers-reduced-motion:reduce){.gl .g,#cd svg{animation:none}}
/* Encarta 95: gris carbón, barra superior de tres menús y portada azul con el nombre abierto en letras anchas. */
.ap{background:#101418}.tt{background:linear-gradient(90deg,#000080,#1084d0);text-align:left;padding:4px 90px 4px 8px}.tb{background:#2a2e33;border-bottom-color:#000}.tb button,.b{background:linear-gradient(#6b7178,#43484e);border-color:#a0a6ad #1c1f22 #1c1f22 #a0a6ad;color:#fff}.tb button.on,.b:active{background:#24303f;color:#ffd75a}
.hm{background:radial-gradient(at 28% 48%,#2f6fc0,#0d2a63 45%,#050b22 80%)}.hm h1{font:700 clamp(40px,6.400vw,84px)/1 "Gill Sans","Gill Sans MT","Trebuchet MS",Arial,sans-serif;letter-spacing:2px;color:#fff;text-shadow:0 0 22px #58a6ff,3px 3px 0 #04123a}.hm h1 sup{font-size:.42em;color:#ffd75a;letter-spacing:0;margin-left:8px;vertical-align:super}.hm h1 small{font:15px Arial,sans-serif;color:#bcd6ff}.hm h1 small.ms{margin:0 0 4px;font:italic 700 17px Arial;color:#fff}.hm li button,.hm li small{font-family:Arial,sans-serif}.hm li button{font-size:18px}
.pn h2,.br,.ct{background:#2a2e33;color:#fff}.pn{background:#15181b}#ix .on{background:#000080;color:#fff}.tx{font-family:"Times New Roman",Times,serif;background:#fff}.tx h2{font-family:Arial,sans-serif;color:#000080}
</style>`;

const globe = `<svg class="gl" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="eb" cx=".35" cy=".3"><stop offset="0" stop-color="#8fe0dc"/><stop offset=".6" stop-color="#1f7f8c"/><stop offset="1" stop-color="#062530"/></radialGradient></defs><g class="g" fill="none" stroke="#ffd75a" stroke-width="2"><circle cx="200" cy="200" r="184" stroke-dasharray="3 12"/><circle cx="200" cy="200" r="168" stroke-dasharray="60 20" opacity=".5"/><g fill="#ffe9a6" stroke="none" font-family="Georgia" font-size="23">${['Σ', 'Ω', '§', 'π', '¶', '∂', '&amp;', 'λ'].map((c, i) => `<text x="200" y="26" transform="rotate(${i * 45} 200 200)">${c}</text>`).join('')}</g></g><circle cx="200" cy="200" r="128" fill="url(#eb)"/><g transform="translate(76 66) scale(.42)" fill="#e9c46a" stroke="#7a5a18" stroke-width="3" opacity=".92"><polygon points="${poly(SA)}"/><polygon points="${poly(CO)}" fill="#d9542b"/></g><path d="M200 72c-80 80-80 176 0 256M200 72c80 80 80 176 0 256M76 170c80 26 168 26 248 0M76 232c80 26 168 26 248 0" fill="none" stroke="#fff" opacity=".25"/><g transform="translate(262 236) rotate(-14)"><path d="M0 0h96v112H0z" fill="#7a2418"/><path d="M8 0h6v112H8z" fill="#ffd75a"/><path d="M26 26h56M26 40h56" stroke="#ffd75a" stroke-width="4"/></g></svg>`;

function render(/** @type {Portfolio} */ p) {
  const A = articles(p);
  const me = esc(p.profile.name);
  /** Eventos: solo fechas que están en los datos. @type {[number,string,string,string][]} */
  const mon = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 };
  const ev = [[2019, p.numbers[0].value, 'Empieza la historia', `${p.numbers[0].label.charAt(0).toUpperCase() + p.numbers[0].label.slice(1)}.`, 'ivan'], ...p.experience.map(j => { const m = j.period.match(/^(?:(\w{3}) )?(\d{4})/); return [Number(m?.[2]) + (m?.[1] ? /** @type {any} */ (mon)[m[1]] / 12 : 0.02), j.period, j.org, j.roles.map(r => `${r.title} ${r.desc}`).join(' '), 'trayectoria']; }).sort((a, b) => Number(a[0]) - Number(b[0]))];
  const X = (/** @type {number} */ y) => 60 + (y - 2019) * 290;
  let lastTop = -999, lastLow = -999;
  const evHtml = ev.map((e, i) => {
    let x = X(Number(e[0])), low = i % 2 === 1;
    if (low) { x = Math.max(x, lastLow + 222); lastLow = x; } else { x = Math.max(x, lastTop + 222); lastTop = x; }
    return `<button type="button" class="ev${low ? ' lo' : ''}" data-e="${i}" style="left:${x}px;${low ? 'top:calc(56% + 60px);--h:34px' : 'bottom:calc(44% + 34px);--h:34px'};--c:hsl(${i * 62 + 10},65%,48%)"><b>${esc(e[2])}</b>${esc(e[1])}</button>`;
  }).join('');
  const nav = [['home', 'Menú'], ['art', 'Artículos'], ['time', 'Línea del tiempo'], ['atlas', 'Atlas'], ['maze', 'MindMaze'], ['ab', 'Ayuda']];
  return `${STYLE}
<main class="ap">
<div class="tt">Microsoft Encarta ’95 - ${me}<a href="/versions/">Versiones</a></div>
<nav class="tb" aria-label="Secciones"><button type="button" id="bk" disabled>Volver</button>${nav.map(([k, l]) => `<button type="button" data-v="${k}"${k === 'home' ? ' class="on"' : ''}>${l}</button>`).join('')}</nav>
<section class="v" id="v-home" aria-label="Menú"><div class="hm">${globe}<div><h1><small class="ms">Microsoft</small>Encarta<sup>’95</sup><small>Enciclopedia multimedia interactiva: ${me}, edición de una sola persona</small></h1><ul>
<li style="--c:#d9542b"><button type="button" data-v="art">Artículos de la enciclopedia<small>${A.length} artículos enlazados entre sí</small></button></li><li style="--c:#d8a21c"><button type="button" data-v="time">Línea del tiempo<small>De ${esc(p.numbers[0].value)} a hoy</small></button></li><li style="--c:#2f8f5b"><button type="button" data-v="atlas">Atlas<small>De Suramérica a Medellín en tres clics</small></button></li><li style="--c:#7a56c4"><button type="button" data-v="maze">MindMaze<small>Un castillo, muchas puertas y una pregunta en cada una</small></button></li></ul></div></div></section>
<section class="v" id="v-art" aria-label="Artículos" hidden><div class="ar"><div class="pn"><h2>Buscador</h2><div class="q"><input type="search" id="qw" placeholder="Buscar una palabra" aria-label="Buscar una palabra" autocomplete="off"><select id="qc" aria-label="Categoría"><option value="">Todas las categorías</option>${CAT.map((c, i) => `<option value="${i}">${c}</option>`).join('')}</select><label><input type="checkbox" id="qm" style="width:auto"> Solo con imágenes</label></div><ul id="ix"></ul><h2 id="qn">Resultados</h2></div>
<article class="pn"><div class="tx" id="tx" tabindex="0"></div><div class="br"><button type="button" class="b" id="aP">Anterior</button><button type="button" class="b" id="aN">Siguiente</button><button type="button" class="b" id="aS">Escuchar</button><button type="button" class="b" id="aC">Copiar para la tarea</button><button type="button" class="b" id="aI">Imprimir</button></div></article>
<div class="pn"><h2>Multimedia</h2><div class="md" id="md"></div></div></div></section>
<section class="v" id="v-time" aria-label="Línea del tiempo" hidden><div id="tl" tabindex="0"><div class="tr"><div class="ax">${Array.from({ length: 8 }, (_, i) => `<span style="left:${X(2019 + i)}px">${2019 + i}</span>`).join('')}</div>${evHtml}</div></div><div class="ct"><button type="button" class="b" id="tP">&lt; Antes</button><button type="button" class="b" id="tN">Después &gt;</button><p id="tx2" aria-live="polite">Toca un hecho para leerlo, o arrastra la línea.</p><button type="button" class="b" id="tG">Ver artículo</button></div></section>
<section class="v" id="v-atlas" aria-label="Atlas" hidden><div class="at"><svg id="mapa" viewBox="0 0 520 720" role="img" aria-label="Mapa"><g stroke="#ffffff30" fill="none">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 60 - 60} -100v1000M-200 ${i * 80}h1000"/>`).join('')}</g><polygon points="${poly(SA)}" fill="#e3cf97" stroke="#7a5a18" stroke-width="1.500"/><polygon class="pk" data-z="1" points="${poly(CO)}" fill="#d98a3c" stroke="#6b3410" stroke-width="1"/><path d="M80 114c-3 18 10 30 6 58M92 60c8 28-6 54 6 88" fill="none" stroke="#8a5a28" stroke-width="2.500" stroke-dasharray="2 1.500" opacity=".7"/><g class="pk" id="mk" data-z="2"><circle cx="94.300" cy="87.500" r="7" fill="transparent"/><circle cx="94.300" cy="87.500" r="2" fill="#c00" stroke="#fff" stroke-width=".6"/><text x="97.500" y="89" font-size="5.500" font-family="Georgia" font-weight="700">Medellín</text></g><text x="103" y="112" font-size="8" font-family="Georgia" letter-spacing="1.500">COLOMBIA</text><text x="190" y="250" font-size="22" font-family="Georgia" letter-spacing="7" fill="#7a5a18">SURAMÉRICA</text><g transform="translate(93.600 86.700) scale(.0125)"><path d="M-260 -160h640v460h-640z" fill="#4c7f3c"/><path d="M0 -160h120v460H0z" fill="#7fae5a"/><path d="M0 0c30 40-10 70 14 128H0zM120 0c-26 30 8 80-20 128h20z" fill="#4c7f3c"/><path d="M62 -160v160c-14 40 12 70-4 128v170" fill="none" stroke="#7cc0ea" stroke-width="5"/><path d="M54 -160v160c-12 40 12 70-2 128v170" fill="none" stroke="#1b62c4" stroke-width="2" stroke-dasharray="5 2"/><g fill="#c9b9a0" stroke="#6b5a40" stroke-width=".5">${Array.from({ length: 34 }, (_, i) => `<path d="M${i % 2 ? 72 + (i * 13) % 34 : 20 + (i * 11) % 27} ${12 + (i * 37) % 106}h${4 + i % 3}v${4 + i % 4}h-${4 + i % 3}z"/>`).join('')}</g><circle cx="64" cy="66" r="4" fill="#c00" stroke="#fff"/><g font-family="Georgia" font-size="7"><text x="70" y="69" font-weight="700">Desde aquí</text><text x="33" y="8" font-size="4.500">Línea del metro</text><text x="69" y="124" font-size="4.500">El río</text></g></g></svg><aside><h2 id="zt">Lugar</h2><p id="zp" aria-live="polite"></p><button type="button" class="b" id="zI">Acercar</button><button type="button" class="b" id="zO">Alejar</button><p><button type="button" class="b" data-a="ivan">Ver artículo</button></p><p style="color:#a9cfd4;font-size:12px">Contornos dibujados a mano. No sirven para navegar.</p></aside></div></section>
<section class="v" id="v-maze" aria-label="MindMaze" hidden><div class="mz"><div id="rm"></div><aside><h2 id="mt">MindMaze</h2><div id="qz" aria-live="polite"></div><svg id="mp" viewBox="0 0 50 50" role="img" aria-label="Mapa del piso"></svg><div id="ms"></div><div><button type="button" class="b" id="mR">Nuevo laberinto</button> <button type="button" class="b" id="mH">Buscar en la enciclopedia</button></div></aside></div></section>
<section class="v" id="v-ab" aria-label="Ayuda" hidden><div class="ab"><h2>Acerca de Encarta ’95</h2><p>En 1995 una enciclopedia cabía en un CD-ROM: texto, sonido, un atlas, una línea del tiempo y hasta un juego de preguntas. La que todos teníamos era <a href="https://en.wikipedia.org/wiki/Encarta" target="_blank" rel="noopener noreferrer">Encarta</a>, y de ahí salía la tarea.</p><p>El castillo, sus personajes, las preguntas y los dibujos se hicieron de nuevo para esta página: no hay archivos del disco original. Todos los artículos hablan de ${me} y salen de los mismos datos que el resto del sitio.</p><p>«Copiar para la tarea» funciona. El profesor también lo sabe.</p><p>Recreación de época, sin relación con la marca. <a href="/versions/">Todas las versiones</a>, <a href="/">ivansantander.com</a>.</p></div></section>
<div class="st" id="st" aria-live="polite">Listo.</div>
<div id="cd" role="status"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="cg" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".3" stop-color="#9fd8ff"/><stop offset=".5" stop-color="#ffe3f4"/><stop offset=".7" stop-color="#b8ffd0"/><stop offset="1" stop-color="#ddd"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(#cg)" stroke="#888"/><circle cx="50" cy="50" r="17" fill="#eee" stroke="#999"/><circle cx="50" cy="50" r="7" fill="#000"/><path d="M50 50L22 12M50 50l30 36" stroke="#fff" stroke-width="7" opacity=".6"/></svg><span>Leyendo el CD-ROM…</span></div>
</main>
<script>(function(){
var AR=${JSON.stringify(A).replace(/</g, '\\u003c')},CAT=${JSON.stringify(CAT)},EV=${JSON.stringify(ev)},QZ=${JSON.stringify(quiz(p)).replace(/</g, '\\u003c')},D=document,$=function(i){return D.getElementById(i)},by={},AC;AR.forEach(function(a){by[a.id]=a});
function on(i,f){$(i).addEventListener('click',f)}function st(t){$('st').textContent=t}
function nd(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}function txt(h){var d=D.createElement('div');d.innerHTML=h.replace(/<\\/(p|li|h3)>/g,' $&');return d.textContent.replace(/\\s+/g,' ').trim()}
function ton(f,t,d,w){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=w||'triangle';o.frequency.value=f;g.gain.setValueAtTime(.09,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;function cd(){$('cd').hidden=true}setTimeout(cd,calm?150:600);
/* --- Navegación con «Volver» --- */
var S=[],v='home',cur=by.ivan;function view(k,nop){if(!nop&&v!==k)S.push([v,cur.id]);v=k;D.querySelectorAll('.v').forEach(function(x){x.hidden=x.id!=='v-'+k});D.querySelectorAll('.tb [data-v]').forEach(function(b){b.classList.toggle('on',b.dataset.v===k)});$('bk').disabled=!S.length;speechStop();if(k==='atlas')zoom(z);if(k==='maze'&&!M)maze();st({home:'Listo.',art:cur.t,time:'Arrastra la línea del tiempo o usa los botones.',atlas:'Haz clic en el mapa para acercarte.',maze:'Elige una puerta. También sirven las flechas del teclado.',ab:'Ayuda'}[k])}
D.querySelectorAll('[data-v]').forEach(function(b){b.addEventListener('click',function(){view(b.dataset.v)})});on('bk',function(){var x=S.pop();if(!x)return;cur=by[x[1]];paint();view(x[0],true)});
function art(id){S.push([v,cur.id]);cur=by[id];paint();view('art',true);$('bk').disabled=false}
D.addEventListener('click',function(e){var a=e.target.closest('[data-a]');if(a){e.preventDefault();art(a.dataset.a)}});
/* --- Artículos --- */
var L=AR;function index(){var u=$('ix'),q=nd($('qw').value.trim()),c=$('qc').value,m=$('qm').checked;L=AR.filter(function(a){return(!q||nd(a.t+' '+txt(a.h)).indexOf(q)>=0)&&(c===''||a.c==c)&&(!m||a.m)});u.textContent='';L.forEach(function(a){var l=D.createElement('li'),b=D.createElement('button');b.type='button';b.textContent=a.t;b.className=a===cur?'on':'';b.dataset.a=a.id;l.appendChild(b);u.appendChild(l)});$('qn').textContent=L.length+' de '+AR.length+' artículos'}
['qw','qc','qm'].forEach(function(i){$(i).addEventListener('input',index)});
function plate(a){var n=0,i,s='';for(i=0;i<a.id.length;i++)n=(n*31+a.id.charCodeAt(i))%9973;var h=n%360;for(i=0;i<7;i++){var r=20+(n*(i+3))%60,x=(n*(i+7)*13)%300,y=(n*(i+2)*7)%190;s+=i%2?'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="hsl('+(h+i*24)%360+',55%,'+(35+i*6)+'%)" opacity=".75"/>':'<path d="M'+x+' '+y+'l'+r+' '+r*1.300+'h-'+r*2+'z" fill="hsl('+(h+i*30)%360+',60%,'+(40+i*5)+'%)" opacity=".8"/>'}return '<svg viewBox="0 0 300 190" aria-hidden="true"><path d="M0 0h300v190H0z" fill="hsl('+h+',40%,18%)"/>'+s+'<text x="150" y="122" text-anchor="middle" font-family="Georgia" font-size="86" fill="#fffdf3">'+a.t.charAt(0)+'</text></svg>'}
function paint(){$('tx').innerHTML='<h2></h2><p class="ca"></p>'+cur.h;$('tx').querySelector('h2').textContent=cur.t;$('tx').querySelector('.ca').textContent=CAT[cur.c];$('tx').scrollTop=0;$('md').innerHTML=(cur.m||plate(cur))+'<p></p>';$('md').querySelector('p').textContent=cur.m?cur.k:'Lámina: la letra '+cur.t.charAt(0)+'. En el CD-ROM cabía de todo menos una foto de cada cosa.';index()}
function step(d){var R=L.length?L:AR,i=R.indexOf(cur);art(R[(Math.max(i,0)+d+R.length)%R.length].id)}on('aP',function(){step(-1)});on('aN',function(){step(1)});
function speechStop(){if(window.speechSynthesis)speechSynthesis.cancel();$('aS').textContent='Escuchar'}
on('aS',function(){if(this.textContent==='Detener'){speechStop();return}[392,523,659].forEach(function(f,i){ton(f,i*.12,.4)});if(!window.speechSynthesis){st('Este equipo no tiene voz. En 1995 tocaba comprar la tarjeta de sonido aparte.');return}var u=new SpeechSynthesisUtterance(cur.t+'. '+txt(cur.h));u.lang='es-CO';u.rate=.95;u.onend=function(){$('aS').textContent='Escuchar'};this.textContent='Detener';speechSynthesis.speak(u)});
on('aC',function(){var t=cur.t+'\\n\\n'+txt(cur.h)+'\\n\\n(Copiado de la enciclopedia. Falta cambiarle algunas palabras.)';try{navigator.clipboard.writeText(t).then(function(){st('Copiado. No olvides cambiarle algunas palabras.')},function(){st('El navegador no dejó copiar. Toca pasarlo a mano, como antes.')})}catch(e){st('Toca pasarlo a mano, como antes.')}});on('aI',function(){print()});
/* --- Línea del tiempo --- */
var te=-1,T=$('tl');function evt(i){te=(i+EV.length)%EV.length;var b=D.querySelector('[data-e="'+te+'"]');D.querySelectorAll('.ev').forEach(function(x){x.classList.toggle('on',x===b)});$('tx2').textContent=EV[te][1]+': '+EV[te][2]+'. '+EV[te][3];T.scrollTo({left:b.offsetLeft-T.clientWidth/2+100,behavior:calm?'auto':'smooth'});ton(440+te*70,0,.3)}
D.querySelectorAll('.ev').forEach(function(b){b.addEventListener('click',function(){evt(+b.dataset.e)})});on('tP',function(){evt(te<0?0:te-1)});on('tN',function(){evt(te+1)});on('tG',function(){art(te<0?'trayectoria':EV[te][4])});
var ds;T.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&!e.target.closest('button'))ds=[e.clientX,T.scrollLeft]});T.addEventListener('pointermove',function(e){if(ds)T.scrollLeft=ds[1]-(e.clientX-ds[0])});addEventListener('pointerup',function(){ds=null});
/* --- Atlas --- */
var z=0,VB=[[0,0,520,720],[48,12,150,190],[93.4,86.6,1.8,1.8]],vb=VB[0].slice(),za,ZT=[['Suramérica','Colombia es la mancha naranja del noroeste. Tócala.'],['Colombia',${JSON.stringify(`${p.profile.locationShort}. El punto rojo es Medellín, entre las montañas.`)}],['Medellín',${JSON.stringify(`Desde este valle trabaja ${p.profile.name}. ${p.profile.location}.`)}]];
function zoom(n){z=n;var a=vb.slice(),b=VB[n],t0=performance.now();cancelAnimationFrame(za);$('zt').textContent=ZT[n][0];$('zp').textContent=ZT[n][1];$('zI').disabled=n===2;$('mk').style.display=n===2?'none':'';$('zO').disabled=n===0;(function f(t){var k=calm?1:Math.max(0,Math.min(1,(t-t0)/900)),e=k*k*(3-2*k),w=Math.exp(Math.log(a[2])*(1-e)+Math.log(b[2])*e),q=a[2]===b[2]?1:(a[2]-w)/(a[2]-b[2]);vb=[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,w,a[3]+(b[3]-a[3])*q];$('mapa').setAttribute('viewBox',vb.join(' '));if(k<1)za=requestAnimationFrame(f)})(t0)}
on('zI',function(){zoom(Math.min(2,z+1))});on('zO',function(){zoom(Math.max(0,z-1))});D.querySelectorAll('[data-z]').forEach(function(g){g.addEventListener('click',function(){zoom(Math.max(z,+g.dataset.z)===z&&z<2?z+1:+g.dataset.z);ton(520+z*120,0,.25)})});
/* --- El castillo: 5x5, laberinto nuevo cada vez --- */
var M,N=5,pos,seen,pts,ask,bad,t0,used,NM=['norte','este','sur','oeste'],DX=[0,1,0,-1],DY=[-1,0,1,0],WHO=['El bufón de guardia','La archivista','El caballero del deploy','El cocinero de tintos','La dama del inventario'];
function maze(){M=[];for(var i=0;i<25;i++)M.push([0,0,0,0]);var s=[20],vis={20:1};while(s.length){var c=s[s.length-1],x=c%N,y=Math.floor(c/N),o=[0,1,2,3].filter(function(d){var a=x+DX[d],b=y+DY[d];return a>=0&&b>=0&&a<N&&b<N&&!vis[b*N+a]});if(!o.length){s.pop();continue}var d=o[Math.floor(Math.random()*o.length)],n=(y+DY[d])*N+x+DX[d];M[c][d]=1;M[n][(d+2)%4]=1;vis[n]=1;s.push(n)}pos=20;seen={20:1};pts=0;ask=null;used=[];t0=Date.now();room()}
function room(m){var o=M[pos],s='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Sala '+(pos+1)+'">',h=(pos*47)%360,k=pos===4;
s+='<path d="M0 0h400v300H0z" fill="#241a12"/><path d="M80 50h240v150H80z" fill="hsl('+h+',22%,34%)"/><path d="M0 0l80 50v150L0 300zM400 0l-80 50v150l80 100z" fill="hsl('+h+',22%,25%)"/><path d="M0 300l80-100h240l80 100z" fill="#5b4630"/><path d="M0 0l80 50h240L400 0z" fill="#2c2119"/>';
for(var i=0;i<6;i++)s+='<path d="M'+(80+i*48)+' 200L'+(i*96-40)+' 300" stroke="#3a2b1b"/>';for(i=1;i<6;i++)for(var j=0;j<6;j++)s+='<path d="M'+(80+j*40+(i%2)*20)+' '+(50+i*25)+'v-25" stroke="#0003"/>';for(i=1;i<6;i++)s+='<path d="M80 '+(50+i*25)+'h240" stroke="#0003"/>';
var DR=[['M172 200v-72a28 34 0 0 1 56 0v72z','M178 200v-70a22 28 0 0 1 44 0v70z',200,172],['M340 225v-92l34-13v148z','M345 226v-86l24-9v125z',354,190],['M150 300v-30h100v30z','M158 300v-24h84v24z',200,292],['M60 225v-92l-34-13v148z','M55 226v-86l-24-9v125z',46,190]];
o.forEach(function(a,d){if(a)s+='<g class="dr" data-d="'+d+'" tabindex="0" role="button" aria-label="Puerta '+NM[d]+'"><path d="'+DR[d][0]+'" fill="#1a120b"/><path class="hj" d="'+DR[d][1]+'" fill="#7a4a1c"/><circle cx="'+(DR[d][2]+8)+'" cy="'+DR[d][3]+'" r="2.500" fill="#ffd75a"/></g>'});
s+='<path d="M120 80h24v32h-24z" fill="#d8a21c"/><path d="M123 83h18v26h-18z" fill="hsl('+(h+140)+',50%,45%)"/><path d="M123 109l7-12 5 6 3-4 3 10z" fill="#143"/><path d="M262 118v-14M262 104c-6-8 2-10 0-18 6 6 8 12 0 18z" stroke="#ffb31a" fill="#ffdf5a"/>';
if(k)s+='<path d="M270 200h44v-10h-36v-10h36v-10h-28v-10h28v-10h-20v-10h20v60" fill="#c9b18a" stroke="#4a3a22"/>';
else s+='<g transform="translate('+(110+(pos*31)%60)+' 158)"><path d="M0 62c2-28 8-36 18-36s16 8 18 36z" fill="hsl('+(h+90)+',55%,45%)"/><circle cx="18" cy="17" r="10" fill="#e8b88a"/><path d="M6 12L2-4l10 7 6-11 6 11 10-7-4 16z" fill="hsl('+(h+200)+',65%,50%)"/><circle cx="14" cy="17" r="1.300"/><circle cx="22" cy="17" r="1.300"/><path d="M14 22c2 2 6 2 8 0" fill="none" stroke="#733"/></g>';
$('rm').innerHTML=s+'</svg>';$('rm').querySelectorAll('.dr').forEach(function(g){function f(){door(+g.dataset.d)}g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
map();if(k){win();return}if(!ask)say(m||'Estás en la sala '+(pos+1)+'. Las escaleras están en la esquina de arriba a la derecha. Elige una puerta.')}
function say(t){$('mt').textContent=WHO[pos%5];$('qz').innerHTML='<p></p>';$('qz').firstChild.textContent=t}
function map(){var s='';for(var i in seen){var x=i%N*10,y=Math.floor(i/N)*10;s+='<path d="M'+(x+1.500)+' '+(y+1.500)+'h7v7h-7z" fill="'+(+i===pos?'#ffd75a':'#7a5a2a')+'"/>';M[i].forEach(function(a,d){if(a)s+='<path d="M'+(x+4+DX[d]*4.500)+' '+(y+4+DY[d]*4.500)+'h2v2h-2z" fill="#7a5a2a"/>'})}$('mp').innerHTML=s+'<path d="M43 7h4V5h-3V3h3" fill="none" stroke="#fff"/>';$('ms').textContent='Puntos: '+pts+'. Salas: '+Object.keys(seen).length+' de 25.'}
function door(d){if(!M[pos][d]){say('Por ahí hay pared. Y es de piedra.');return}var n=pos+DY[d]*N+DX[d];if(seen[n]){pos=n;ask=null;ton(330,0,.12);room();return}ask={d:d,n:n};next()}
function next(){var f=QZ.filter(function(q,i){return used.indexOf(i)<0});if(!f.length){used=[];f=QZ}var q=f[Math.floor(Math.random()*f.length)];used.push(QZ.indexOf(q));bad=0;ask.q=q;var o=q[2].slice().sort(function(){return Math.random()-.5}).filter(function(x,i,a){return a.indexOf(x)===i&&x!==q[1]}).slice(0,3).concat(q[1]).sort(function(){return Math.random()-.5});
$('mt').textContent=WHO[pos%5]+' pregunta';var z=$('qz');z.innerHTML='<p></p>';z.firstChild.textContent=q[0];o.forEach(function(t){var b=D.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',function(){if(!ask)return;if(t===q[1]){pts+=bad?5:10;ton(523,0,.15);ton(784,.12,.35);pos=ask.n;seen[pos]=1;ask=null;room('¡Correcto! La puerta se abrió. '+(M[pos].filter(Boolean).length===1?'Aunque esta sala no tiene más salidas.':'Sigue.'))}else{bad++;ton(150,0,.35,'sawtooth');b.className='no';b.disabled=true;if(bad>1){next();$('qz').firstChild.textContent='Dos fallos: te cambio la pregunta. '+$('qz').firstChild.textContent}else st('No es esa. Te queda un intento, o busca la respuesta en la enciclopedia.')}});z.appendChild(b)})}
function win(){[392,523,659,784,1047].forEach(function(f,i){ton(f,i*.14,.5)});$('mt').textContent='¡Llegaste a las escaleras!';$('qz').innerHTML='<p></p><p>${ext(p.links.linkedin, 'LinkedIn')} | ${ext(p.links.github, 'GitHub')}</p>'.replace(/<a /g,'<a style="color:#ffd75a" ');$('qz').firstChild.textContent=pts+' puntos en '+Math.round((Date.now()-t0)/1000)+' segundos. Ya sabes de '+${JSON.stringify(p.profile.name)}+' más que muchos de sus colegas. El tesoro es su contacto:'}
on('mR',maze);on('mH',function(){art(ask?ask.q[3]:'ivan');st(ask?'La respuesta está en este artículo. Vuelve con «Volver».':'Primero elige una puerta; mientras tanto, lee.')});
addEventListener('keydown',function(e){if(v!=='maze'||!M)return;var d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);if(d>=0){e.preventDefault();door(d)}});
paint();zoom(0);
})();</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'encarta-1995', title: 'Encarta 95 (1995) — Iván Santander', render };
