// @ts-check
/**
 * Renderizador de la versión «Magic Cap» (General Magic, 1994) — un ESCRITORIO
 * skeuomórfico con objetos y una calle («Downtown»).
 *
 * Magic Cap fue el sistema operativo de General Magic para los primeros
 * comunicadores personales (Sony Magic Link, Motorola Envoy, 1994). Su pantalla
 * principal era un escritorio dibujado como caricatura: teléfono, reloj, cartas,
 * papelera, tarjetero… y podías «salir a la calle» (Downtown) a edificios de
 * servicios. Skeuomorfismo extremo, años antes del iPhone. Aquí el escritorio es
 * la portada: cada objeto abre una sección y la puerta lleva a las demás
 * versiones. Fiel y FUNCIONAL.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «General Magic» / «Magic Cap» (Wikipedia): Magic Cap presentado en
 * 1994; metáfora de escritorio y calle con objetos y edificios; dibujo de
 * caricatura. Guiño del estudio: la primera temporada de «Expediente Tech» está
 * dedicada a General Magic.
 */

import { esc, shotImg, projectUrl } from './_shared.mjs';

const BASE = '/versions/magic-cap/';
const url = (/** @type {string} */ path) => (path ? BASE + path + '/' : BASE);

/* ── Contenido por página (reutiliza portfolio.mjs) ─────────────────────────── */

function trabajoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  const items = p.cases.map(c => `        <div class="case">
          <div class="shotcell">${shotImg(c.media)}</div>
          <div class="cbody">
            <p class="cname">${esc(c.name)}</p>
            <p class="cmeta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="cstack"><b>Hecho con:</b> ${esc(c.stack.join(', '))}</p>${c.link ? `
            <p><a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &raquo;</a></p>` : ''}
          </div>
        </div>`).join('\n');
  return `        <h1>${esc(p.copy.casesTitle)}</h1>
        <p class="lead">${esc(p.copy.casesIntro)}</p>
${items}`;
}

function sobreMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.aboutHeading)}</h1>
        <p class="lead">${esc(p.copy.aboutLead)}</p>
        <div class="facts">
${p.facts.map(f => `          <div class="fact"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join('\n')}
        </div>
        <h2 class="h">${esc(p.copy.numbersTitle)}</h2>
        <div class="nums">
${p.numbers.map(n => `          <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
        </div>
        <h2 class="h">${esc(p.copy.experienceTitle)}</h2>
        <ul class="list">
${p.experience.map(j => `          <li><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
        </ul>
        <h2 class="h">C&oacute;mo trabajo y lidero</h2>
        <div class="cols">
          <div class="panel"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul></div>
          <div class="panel"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `            <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
          </ul></div>
        </div>
        <h2 class="h">${esc(p.copy.stackTitle)}</h2>
${p.stackGroups.map(g => `        <p class="gk"><b>${esc(g.label)}:</b></p>
        <div class="keys">${g.items.map(x => `<span class="key">${esc(x)}</span>`).join('')}</div>`).join('\n')}
        <h2 class="h">${esc(p.copy.hobbiesTitle)}</h2>
        <div class="hob">
${p.hobbies.map(h => `          <div class="hh"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
        </div>`;
}

function proyectosMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.projectsTitle)}</h1>
        <p class="lead">${esc(p.copy.projectsIntro)}</p>
        <ul class="list">
${p.projects.map(pr => `          <li><a href="${projectUrl(pr)}">${esc(pr.title)}</a> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
        </ul>`;
}

function contactoMain(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `        <h1>${esc(p.copy.contactHeading)}</h1>
        <p class="lead">${esc(p.copy.contactBody)}</p>
        <div class="actions">
          <a class="btn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escr&iacute;beme en LinkedIn</a>
          <a class="btn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
        </div>
        <p class="loc">${esc(p.profile.location)}</p>`;
}

/* ── El escritorio (portada) ───────────────────────────────────────────────── */

function desk(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <div class="scene">
    <div class="topbar"><span class="mc-name">Escritorio de ${esc(p.profile.name)}</span><span class="mc-clock" id="mcclock">12:00</span></div>
    <div class="desk">
      <a class="obj obj-book" href="${url('trabajo')}">
        <span class="gl">&#128212;</span><span class="lb">Trabajo</span></a>
      <a class="obj obj-cards" href="${url('proyectos')}">
        <span class="gl">&#128209;</span><span class="lb">Proyectos</span></a>
      <a class="obj obj-id" href="${url('sobre')}">
        <span class="gl">&#128100;</span><span class="lb">Sobre m&iacute;</span></a>
      <a class="obj obj-phone" href="${url('contacto')}">
        <span class="gl">&#9742;&#65039;</span><span class="lb">Contacto</span></a>
      <button type="button" class="obj obj-mail" data-mc="mail"><span class="gl">&#128236;</span><span class="lb">Correo</span></button>
      <button type="button" class="obj obj-bin" data-mc="bin"><span class="gl">&#128465;&#65039;</span><span class="lb">Papelera</span></button>
      <div class="welcome">
        <h1>Hola, soy ${esc(p.profile.name)}</h1>
        <p class="role">${esc(p.profile.roleFull)}</p>
        <p>${esc(p.profile.lead)}</p>
        <p class="hint">Toca un objeto del escritorio. O baja al pueblo. &#128508;</p>
      </div>
    </div>
    <a class="street" href="/versions/">
      <span class="door">&#128682;</span>
      <span class="street-lb">Ir al pueblo <b>(todas las versiones)</b></span>
      <span class="houses">&#127976;&#127970;&#127981;&#127974;</span>
    </a>
  </div>`;
}

function card(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ content) {
  return `  <div class="scene">
    <div class="topbar">
      <a class="mc-btn" href="${url('')}">&#9664; Escritorio</a>
      <a class="mc-btn" href="/versions/">&#128682; Pueblo</a>
    </div>
    <main class="notecard">
${content}
      <div class="foot">
        <p><b>Versi&oacute;n &laquo;Magic Cap&raquo;</b> (General Magic, 1994) &mdash; el sistema de los primeros comunicadores personales: un escritorio
        dibujado con objetos y una calle de servicios, skeuomorfismo a&ntilde;os antes del iPhone. La primera temporada de &laquo;Expediente Tech&raquo;
        del estudio est&aacute; dedicada a General Magic.</p>
        <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Todo el portafolio: <a href="/">ivansantander.com</a></p>
      </div>
    </main>
  </div>`;
}

function shell(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ inner) {
  return STYLE + `<div class="mc">
${inner}
</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'magic-cap',
  title: 'Magic Cap · General Magic (1994) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Magic Cap (General Magic, 1994)`, body: shell(p, desk(p)) },
      { path: 'trabajo', title: `Trabajo — ${name} (Magic Cap)`, body: shell(p, card(p, trabajoMain(p))) },
      { path: 'sobre', title: `Sobre mí — ${name} (Magic Cap)`, body: shell(p, card(p, sobreMain(p))) },
      { path: 'proyectos', title: `Proyectos — ${name} (Magic Cap)`, body: shell(p, card(p, proyectosMain(p))) },
      { path: 'contacto', title: `Contacto — ${name} (Magic Cap)`, body: shell(p, card(p, contactoMain(p))) },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/magic-cap/ — Magic Cap (General Magic, 1994) ───────────────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Escritorio skeuomórfico de caricatura. Fuente redondeada (Magic Cap usaba una
   propia) con fallback del sistema. Respeta prefers-reduced-motion. */
:root{ --mc-sans:"Chalkboard SE","Comic Sans MS","Varela Round",system-ui,"Avenir Next",sans-serif; --ink:#2a2419; }
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--mc-sans);color:var(--ink);background:#0e2a3a;min-height:100vh}
.mc{min-height:100vh;display:flex;justify-content:center;padding:14px}
.scene{width:100%;max-width:820px;border:4px solid #1b1206;border-radius:16px;overflow:hidden;box-shadow:0 16px 46px rgba(0,0,0,.5);background:#d9b98a;
  display:flex;flex-direction:column;min-height:88vh}

.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 14px;color:#fff;
  background:linear-gradient(#3b6ea5,#274d78);border-bottom:3px solid #1b1206}
.mc-name{font-size:15px;text-shadow:0 1px 2px rgba(0,0,0,.4)}
.mc-clock{font-size:14px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);border-radius:8px;padding:2px 10px}
.mc-btn{color:#fff;text-decoration:none;font-size:14px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.45);border-radius:10px;padding:4px 12px}
.mc-btn:hover{background:rgba(255,255,255,.3)}

/* ── Escritorio ── */
.desk{flex:1;position:relative;background:
  repeating-linear-gradient(90deg,#c9a06a 0 46px,#c19862 46px 48px),
  linear-gradient(#d9b98a,#caa470);padding:18px;display:grid;
  grid-template-columns:repeat(4,1fr);grid-auto-rows:min-content;gap:14px 10px;align-content:start}
.obj{display:flex;flex-direction:column;align-items:center;gap:5px;text-decoration:none;color:#2a2419;cursor:pointer;
  background:rgba(255,250,240,.55);border:2px solid #8a6a3a;border-radius:14px;padding:12px 6px;box-shadow:0 4px 0 rgba(120,86,44,.5)}
.obj .gl{font-size:clamp(30px,6vw,46px);filter:drop-shadow(1px 2px 1px rgba(0,0,0,.3))}
.obj .lb{font-size:13px;background:#fff;border:2px solid #8a6a3a;border-radius:999px;padding:0 10px}
a.obj:hover{transform:translateY(-3px);background:#fff6e6}
a.obj:hover .lb{background:#ffe6a8}
.obj-mail,.obj-bin{opacity:.72}
.welcome{grid-column:1 / -1;background:#fffdf5;border:3px solid #8a6a3a;border-radius:16px;padding:16px 18px;box-shadow:0 6px 0 rgba(120,86,44,.4)}
.welcome h1{font-size:24px;color:#9a3b1e}
.welcome .role{color:#6a5330;font-size:14px;margin:2px 0 8px}
.welcome p{line-height:1.5}
.welcome .hint{margin-top:8px;color:#274d78;font-weight:bold}

.street{display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff;padding:12px 16px;
  background:linear-gradient(#2b4a63,#16303f);border-top:3px solid #1b1206}
.street .door{font-size:30px}
.street-lb{flex:1;font-size:14px}
.street .houses{font-size:24px;letter-spacing:2px}
.street:hover{background:linear-gradient(#34597a,#1d3f52)}

/* ── Tarjeta de sección ── */
.notecard{flex:1;background:#fffdf5;margin:14px;border:3px solid #8a6a3a;border-radius:14px;padding:20px 22px;box-shadow:0 6px 0 rgba(120,86,44,.4);overflow:auto}
h1{font-size:24px;color:#9a3b1e;margin-bottom:4px}
.role{color:#6a5330}
.lead{font-size:15px;line-height:1.5;margin:6px 0 14px;max-width:62ch}
h2.h{font-size:16px;color:#274d78;margin:20px 0 10px;padding-bottom:4px;border-bottom:2px dashed #cdae7e}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.num{background:#f4e6c7;border:2px solid #cdae7e;border-radius:12px;text-align:center;padding:12px 8px}
.num b{display:block;font-size:23px;color:#9a3b1e}
.num span{font-size:12px;color:#6a5330;display:block;margin-top:3px;line-height:1.3}
.case{display:flex;gap:14px;padding:14px 0;border-bottom:2px dashed #e0c99a}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border:3px solid #1b1206;border-radius:8px;background:#000}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cname{font-weight:bold;font-size:16px;color:#9a3b1e}
.cmeta{color:#8a6a3a;font-size:12px;margin:1px 0 6px}
.cstack{color:#274d78;font-size:13px;margin-top:5px}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.fact{background:#f4e6c7;border:2px solid #cdae7e;border-radius:10px;padding:7px 12px}
.fact .k{font-size:11px;text-transform:uppercase;color:#8a6a3a}
.fact .v{font-weight:bold;color:#2a2419}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 20px}
ul.list li::before{content:"\\25C6";position:absolute;left:2px;top:4px;color:#3b6ea5}
.list .r{font-weight:bold;color:#9a3b1e}.list .t{color:#6a5330}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{background:#f4e6c7;border:2px solid #cdae7e;border-radius:12px;padding:12px}
.panel h4{color:#274d78;margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#9a3b1e}
.gk{color:#274d78;margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.key{background:#f4e6c7;border:2px solid #cdae7e;border-radius:999px;padding:1px 11px;font-size:13px}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.hob .hh{background:#f4e6c7;border:2px solid #cdae7e;border-radius:12px;padding:11px}
.hob .hk{font-weight:bold;color:#9a3b1e;margin-bottom:3px}.hob .hv{color:#6a5330;font-size:13px}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#fff;background:#3b6ea5;border:2px solid #1b1206;border-radius:999px;padding:8px 20px;box-shadow:0 3px 0 rgba(0,0,0,.3)}
.btn:hover{background:#4a80bb}
.loc{color:#8a6a3a;margin-top:8px}
a{color:#9a3b1e}
.foot{margin-top:22px;border-top:2px dashed #cdae7e;padding-top:12px;color:#6a5330;font-size:12px;line-height:1.6}

@media (max-width:720px){
  .desk{grid-template-columns:repeat(3,1fr)}
  .nums{grid-template-columns:repeat(2,1fr)}
  .cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
}
@media (max-width:460px){.desk{grid-template-columns:repeat(2,1fr)}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
button.obj{font:inherit;color:inherit;cursor:pointer}#mccard{background:#fffdf0;border:2px dashed #8a5a2b;border-radius:10px;padding:12px 16px;margin:12px;color:#5a3a1c;font-weight:700}
</style>

`;

const SCRIPT = `<script>
(function(){
  function tick(){var d=new Date(),h=d.getHours(),m=d.getMinutes();var hh=((h+11)%12)+1;var t=hh+':'+(m<10?'0':'')+m+(h<12?' AM':' PM');var el=document.getElementById('mcclock');if(el)el.textContent=t;}
  tick();setInterval(tick,20000);
  /* El buzón y la papelera contestan con una tarjeta postal. */
  var N={mail:['Llegó una postal: «El futuro va a caber en el bolsillo». Matasellos de 1994.','Llegó otra: «¿Ya revisaste el teléfono del escritorio?»','No hay más cartas. El cartero volvió al pueblo.'],bin:['La papelera está vacía. Haz clic otra vez para sacudirla.','Cayó un clip.','Ahora sí: vacía.']},I={mail:0,bin:0},card;
  document.querySelectorAll('[data-mc]').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-mc');if(!card){card=document.createElement('p');card.id='mccard';card.setAttribute('role','status');b.parentNode.parentNode.insertBefore(card,b.parentNode.nextSibling);}card.textContent=N[k][I[k]++%N[k].length];});});
})();
</script>`;
