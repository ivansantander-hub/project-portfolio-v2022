// @ts-check
/**
 * «Yahoo! 1994» — MULTIPÁGINA. Reconstruida a partir del HTML original de la
 * portada de 1994 que conserva Jason Kottke (kottke.org/plus/misc/yahoo-1994/):
 * fondo #c0c0c0, título «Yahoo - A Guide to WWW», enlaces entre corchetes, UNA
 * lista de categorías en negrita con su conteo en cursiva y la marca NEW, el
 * total de entradas y la barra «Yahoo | Up | Search | Mail | Add | Help».
 * Sin logotipo, sin caja de búsqueda en la portada y sin columnas: eso vino después.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const BASE = '/versions/yahoo-1994/';
const url = (/** @type {string} */ path) => (path ? `${BASE}${path}/` : BASE);
const NEW = '<span class="new">NEW</span>';
const ext = (/** @type {string} */ href, /** @type {string} */ label) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;

const STYLE = `<style>
/* GENERADA desde src/data/portfolio.mjs. Casi sin CSS a propósito: en 1994 no existía. */
body{background:#c0c0c0;color:#000;font:16px/1.3 "Times New Roman",Times,serif;margin:8px;overflow-wrap:break-word}
a{color:#0000ee}a:visited{color:#551a8b}
h1{font-size:2em;margin:.67em 0}ul.cat{font-weight:700;font-size:1.17em}ul.cat li{margin:1px 0}ul.cat i{font-weight:700}
.new{display:inline-block;background:#ff0;color:#d00;border:1px solid #d00;font:700 9px/1.2 Helvetica,Arial,sans-serif;padding:0 2px;margin-left:5px;vertical-align:middle}
.shot{max-width:min(320px,100%);height:auto;border:2px solid #0000ee}.phones .shot{width:92px;margin-right:5px}
dd{margin:0 0 1em 1.5em}hr{margin:1em 0}input{font:14px "Courier New",monospace}
@media (max-width:560px){a{line-height:1.6}}
</style>`;

const bar = (up = '') => `<p><i>[ <a href="${BASE}">Yahoo</a> | <a href="${up || '/versions/'}">Up</a> | <a href="${url('buscar')}">Search</a> | <a href="${url('contacto')}">Mail</a> | <a href="${url('proyectos')}">Add</a> | <a href="${url('sobre')}">Help</a> ]</i></p>`;
const foot = `<hr>
<footer><i>Copyright &copy; 1994 David Filo and Jerry Yang</i>, por el dise&ntilde;o original. Contenido: Iv&aacute;n Santander.<br>
<small>Versi&oacute;n &laquo;Yahoo! 1994&raquo;, reconstruida desde el <a href="https://kottke.org/plus/misc/yahoo-1994/" target="_blank" rel="noopener noreferrer">HTML original</a>. Yahoo naci&oacute; en enero de 1994 como la gu&iacute;a de la web de Jerry Yang y David Filo, en Stanford. <a href="/versions/">Todas las versiones</a> | <a href="/">ivansantander.com</a></small></footer>`;

const page = (/** @type {string} */ title, /** @type {string} */ body) => `${STYLE}
<main>
<h1><a href="${BASE}">Yahoo</a> - ${title}</h1>
${body}
</main>
${foot}`;

/** Un directorio: título, enlaces y descripción, como las páginas interiores. */
const dir = (/** @type {string} */ name, /** @type {string} */ body) => page(esc(name), `${bar(BASE)}<hr>${body}`);
const list = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('\n')}</ul>`;

function home(/** @type {Portfolio} */ p) {
  const stack = p.stackGroups.reduce((n, g) => n + g.items.length, 0);
  /** @type {[string,string,number,boolean][]} */
  const cats = [
    [p.copy.hobbiesTitle, url('sobre') + '#fuera', p.hobbies.length, false],
    [p.copy.leadershipTitle, url('sobre') + '#lidero', p.leadership.length, false],
    [p.copy.waysTitle, url('sobre') + '#trabajo', p.waysOfWorking.length, false],
    [p.copy.contactTitle, url('contacto'), 2, false],
    [p.copy.numbersTitle, url('sobre') + '#numeros', p.numbers.length, true],
    [p.copy.projectsTitle, url('proyectos'), p.projects.length, true],
    [p.copy.stackTitle, url('sobre') + '#stack', stack, false],
    [p.copy.casesTitle, url('trabajo'), p.cases.length, true],
    [p.copy.experienceTitle, url('sobre') + '#trayectoria', p.experience.length, true],
  ];
  const total = cats.reduce((n, c) => n + c[2], 0);
  return page(`A Guide to ${esc(p.profile.name)}`, `<p>[ <a href="${url('trabajo')}">What's New?</a> |
<a href="${url('proyectos')}">What's Cool?</a> |
<a href="/">What's Popular?</a> |
<a href="${url('sobre')}#numeros">Stats</a> |
<a href="${projectUrl(p.projects[0])}" id="rnd">A Random Link</a> ]</p>
<ul class="cat">
${cats.map(([n, h, c, nw]) => `<li><a href="${h}">${esc(n)}</a> <i>(${c})</i>${nw ? NEW : ''}</li>`).join('\n')}
</ul>
<p><b>${total}</b> entries in <i>Yahoo</i></p>
${bar()}
<script>(function(){var u=${JSON.stringify(p.projects.map(projectUrl))};document.getElementById('rnd').addEventListener('click',function(){this.href=u[Math.floor(Math.random()*u.length)]})})();</script>`);
}

const trabajo = (/** @type {Portfolio} */ p) => dir(p.copy.casesTitle, `<p>${esc(p.copy.casesIntro)}</p>
<dl>${p.cases.map(c => `<dt><b>${c.link ? ext(c.link.href, c.name) : esc(c.name)}</b> - ${esc(c.meta)}</dt>
<dd><p>${esc(c.description)}</p><p>${shotImg(c.media)}</p><p><i>${esc(c.stack.join(', '))}</i></p></dd>`).join('\n')}</dl>`);

const proyectos = (/** @type {Portfolio} */ p) => dir(p.copy.projectsTitle, `<p>${esc(p.copy.projectsIntro)}</p>
<ul>${p.projects.map((pr, i) => `<li><a href="${projectUrl(pr)}">${esc(pr.short)}</a> - ${esc(pr.title)}. <i>${esc(pr.note)}</i>${i < 2 ? NEW : ''}</li>`).join('\n')}</ul>`);

const sobre = (/** @type {Portfolio} */ p) => dir(p.copy.aboutTitle, `<p>${esc(p.copy.aboutLead)}</p>
<ul>${p.facts.map(f => `<li><b>${esc(f.k)}:</b> ${esc(f.v)}</li>`).join('')}</ul>
<h2 id="numeros">${esc(p.copy.numbersTitle)}</h2><ul>${p.numbers.map(n => `<li><b>${esc(n.value)}</b> ${esc(n.label)}</li>`).join('')}</ul>
<h2 id="trayectoria">${esc(p.copy.experienceTitle)}</h2><dl>${p.experience.map(j => `<dt><b>${esc(j.org)}</b> <i>(${esc(j.period)})</i></dt><dd>${j.roles.map(r => `<b>${esc(r.title)}</b> ${esc(r.desc)}`).join('<br>')}</dd>`).join('\n')}</dl>
<h2 id="trabajo">${esc(p.copy.waysTitle)}</h2>${list(p.waysOfWorking)}
<h2 id="lidero">${esc(p.copy.leadershipTitle)}</h2>${list(p.leadership)}
<h2 id="stack">${esc(p.copy.stackTitle)}</h2><ul>${p.stackGroups.map(g => `<li><b>${esc(g.label)}</b> <i>(${g.items.length})</i>: ${esc(g.items.join(', '))}</li>`).join('')}</ul>
<h2 id="fuera">${esc(p.copy.hobbiesTitle)}</h2>${list(p.hobbies)}`);

const contacto = (/** @type {Portfolio} */ p) => dir(p.copy.contactTitle, `<p>${esc(p.copy.contactHeading)} ${esc(p.copy.contactBody)}</p>
<ul><li>${ext(p.links.linkedin, 'LinkedIn')}</li><li>${ext(p.links.github, 'GitHub')}</li></ul><p>${esc(p.profile.location)}</p>`);

const buscar = (/** @type {Portfolio} */ p) => dir('Search', `<form id="f" action="${url('buscar')}"><p><label>Find all matches containing the keys: <input name="q" id="q" size="30" autocomplete="off"></label> <button>Search</button></p></form>
<ul id="r">
${[...p.cases.map(c => [url('trabajo'), c.name, `${c.meta}. ${c.description} ${c.stack.join(', ')}`]), ...p.projects.map(pr => [projectUrl(pr), pr.short, `${pr.title}. ${pr.note}`]), ...p.experience.map(j => [url('sobre') + '#trayectoria', j.org, `${j.period}. ${j.roles.map(r => r.title).join(' ')}`]), ...p.stackGroups.map(g => [url('sobre') + '#stack', g.label, g.items.join(', ')])].map(([h, t, d]) => `<li><a href="${h}">${esc(t)}</a> - ${esc(d)}</li>`).join('\n')}
</ul><p id="n" aria-live="polite"></p>
<script>(function(){var q=document.getElementById('q'),n=document.getElementById('n'),L=[].slice.call(document.querySelectorAll('#r li'));function k(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}
function go(){var c=0,v=k(q.value.trim());L.forEach(function(l){var ok=!v||k(l.textContent).indexOf(v)>=0;l.hidden=!ok;if(ok)c++});n.textContent=v?c+' matches':''}
q.value=new URLSearchParams(location.search).get('q')||'';go();q.addEventListener('input',go);document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();go()})})();</script>`);

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'yahoo-1994',
  title: 'Yahoo! 1994 — Iván Santander',
  pages(p) {
    const n = p.profile.name;
    return [
      { path: '', title: `Yahoo - A Guide to ${n}`, body: home(p) },
      { path: 'trabajo', title: `Yahoo - Trabajo, ${n}`, body: trabajo(p) },
      { path: 'sobre', title: `Yahoo - Sobre mí, ${n}`, body: sobre(p) },
      { path: 'proyectos', title: `Yahoo - Proyectos, ${n}`, body: proyectos(p) },
      { path: 'contacto', title: `Yahoo - Contacto, ${n}`, body: contacto(p) },
      { path: 'buscar', title: `Yahoo - Search, ${n}`, body: buscar(p) },
    ];
  },
};
