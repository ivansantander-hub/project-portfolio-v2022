// @ts-check
/**
 * Renderizador de la versión «Microsoft Bob» (1995) — una HABITACIÓN navegable.
 *
 * Bob fue el intento de Microsoft de una interfaz «amigable»: en vez de un
 * escritorio con ventanas, una CASA con habitaciones y objetos cotidianos; cada
 * objeto abría una tarea, y un asistente animado (el perro Rover) te guiaba con
 * bocadillos. Fue un fracaso comercial legendario, pero es de las interfaces
 * más entrañables de la historia. Aquí la portada es la sala de estar: cada
 * objeto (escritorio, estantería, cuadro, teléfono, puerta) abre una sección, y
 * Rover da la bienvenida. Fiel y FUNCIONAL.
 * GENERADA desde src/data/portfolio.mjs — no editar a mano.
 *
 * Fuentes: «Microsoft Bob» (Wikipedia): lanzado en marzo de 1995; metáfora de
 * una casa con objetos clickeables y asistentes (Rover el perro). Tipografía
 * redondeada tipo Comic Sans (que nació precisamente para Bob).
 */

import { esc, shotImg, projectUrl } from './_shared.mjs';

const BASE = '/versions/microsoft-bob/';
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

/* ── La habitación (portada) ───────────────────────────────────────────────── */

function room(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p) {
  return `  <div class="room">
    <div class="roomwrap">
      <svg class="scene" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- pared y piso -->
        <rect x="0" y="0" width="1000" height="470" fill="#f3d9a6"/>
        <g stroke="#e7c77f" stroke-width="2">
          <line x1="0" y1="120" x2="1000" y2="120"/><line x1="0" y1="250" x2="1000" y2="250"/><line x1="0" y1="380" x2="1000" y2="380"/>
          <line x1="140" y1="0" x2="140" y2="470"/><line x1="430" y1="0" x2="430" y2="470"/><line x1="720" y1="0" x2="720" y2="470"/>
        </g>
        <rect x="0" y="440" width="1000" height="30" fill="#c99a52"/>
        <polygon points="0,470 1000,470 1000,640 0,640" fill="#9c6b3e"/>
        <g stroke="#7d5431" stroke-width="2" opacity=".6">
          <line x1="160" y1="470" x2="60" y2="640"/><line x1="400" y1="470" x2="360" y2="640"/><line x1="620" y1="470" x2="660" y2="640"/><line x1="850" y1="470" x2="950" y2="640"/>
        </g>
        <!-- alfombra -->
        <ellipse cx="500" cy="585" rx="300" ry="42" fill="#b4513f"/><ellipse cx="500" cy="585" rx="250" ry="32" fill="#c96a56"/>
      </svg>
      <div class="hotspots">
        <a class="spot spot-frame" href="${url('sobre')}" data-rover="Ese es Iv&aacute;n. Haz clic en el retrato para conocerlo.">
          <span class="art">&#128444;&#65039;</span><span class="tag">Sobre m&iacute;</span></a>
        <a class="spot spot-desk" href="${url('trabajo')}" data-rover="En el escritorio est&aacute;n sus trabajos. &iexcl;&Aacute;brelos!">
          <span class="art">&#128188;</span><span class="tag">Trabajo</span></a>
        <a class="spot spot-shelf" href="${url('proyectos')}" data-rover="La estanter&iacute;a guarda sus proyectos propios.">
          <span class="art">&#128218;</span><span class="tag">Proyectos</span></a>
        <a class="spot spot-phone" href="${url('contacto')}" data-rover="&iquest;Quieres hablar con &eacute;l? Usa el tel&eacute;fono.">
          <span class="art">&#9742;&#65039;</span><span class="tag">Contacto</span></a>
        <a class="spot spot-door" href="/versions/" data-rover="Esa puerta lleva a las dem&aacute;s versiones del portafolio.">
          <span class="art">&#128682;</span><span class="tag">Salir</span></a>
        <button type="button" class="spot spot-clock" id="bobclock" aria-label="Reloj: preguntar la hora"><span class="art">&#128368;</span><span class="tag" id="bobtime">12:00</span></button>
        <button type="button" class="spot spot-window" id="bobwin" aria-label="Ventana: cambiar entre día y noche"><span class="art">&#127748;</span></button>
      </div>
    </div>
    <div class="welcome-card">
      <h1>La casa de ${esc(p.profile.name)}</h1>
      <p class="role">${esc(p.profile.roleFull)}</p>
      <p>${esc(p.profile.lead)}</p>
      <p class="hint">Haz clic en un objeto de la habitaci&oacute;n para explorar. Rover te ayuda abajo a la derecha. &#128062;</p>
    </div>
  </div>`;
}

function page(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ content) {
  return `  <div class="sheet-wrap">
    <div class="sheet">
      <div class="sheet-top">
        <a class="home-btn" href="${url('')}">&#127968; Volver a la casa</a>
        <a class="home-btn alt" href="/versions/">&#128682; Salir</a>
      </div>
      <main class="sheet-body">
${content}
        <div class="foot">
          <p><b>Versi&oacute;n &laquo;Microsoft Bob&raquo;</b> (1995) &mdash; la interfaz-casa m&aacute;s entra&ntilde;able (y fallida) de Microsoft: en vez de ventanas,
          objetos cotidianos que abr&iacute;an tareas, con asistentes como Rover el perro. La fuente Comic Sans naci&oacute; para Bob.</p>
          <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Todo el portafolio: <a href="/">ivansantander.com</a></p>
        </div>
      </main>
    </div>
  </div>`;
}

function shell(/** @type {import('../portfolio.types.d.ts').Portfolio} */ p, /** @type {string} */ inner, /** @type {string} */ firstRover) {
  return STYLE +
`<div class="bob">
${inner}
  <div class="rover" id="rover">
    <div class="bubble" id="bubble">${firstRover}</div>
    <button class="dog" id="dog" aria-label="Rover el perro">&#128021;</button>
  </div>
</div>
${SCRIPT}`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'microsoft-bob',
  title: 'Microsoft Bob (1995) — Iván Santander',
  pages(p) {
    const name = esc(p.profile.name);
    return [
      { path: '', title: `${name} — Microsoft Bob (1995)`, body: shell(p, room(p), `&#161;Hola! Soy Rover. Esta es la casa de ${p.profile.name}. Haz clic en cualquier objeto para explorar.`) },
      { path: 'trabajo', title: `Trabajo — ${name} (Microsoft Bob)`, body: shell(p, page(p, trabajoMain(p)), '&#161;Estos son los trabajos que ha hecho en empresa! Guau.') },
      { path: 'sobre', title: `Sobre mí — ${name} (Microsoft Bob)`, body: shell(p, page(p, sobreMain(p)), 'Aqu&iacute; te cuento qui&eacute;n es Iv&aacute;n y c&oacute;mo trabaja.') },
      { path: 'proyectos', title: `Proyectos — ${name} (Microsoft Bob)`, body: shell(p, page(p, proyectosMain(p)), 'Sus proyectos propios, los que construye por fuera.') },
      { path: 'contacto', title: `Contacto — ${name} (Microsoft Bob)`, body: shell(p, page(p, contactoMain(p)), '&iquest;Le escribes? Est&aacute; encantado de hablar. &#128062;') },
    ];
  },
};

/* ── Estilo y script ───────────────────────────────────────────────────────── */

const STYLE = `<style>
/* ── /versions/microsoft-bob/ — Microsoft Bob (1995), interfaz-casa ───────────
   GENERADA desde src/data/portfolio.mjs — no editar a mano.
   Comic Sans MS (la fuente que nació para Bob) con fallback redondeado. Escena
   dibujada en SVG + puntos activos encima. Respeta prefers-reduced-motion. */
:root{ --bob:"Comic Sans MS","Comic Sans","Chalkboard SE","Marker Felt",system-ui,sans-serif; --ink:#3a2a14; }
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--bob);color:var(--ink);background:#2c6a4f;min-height:100vh}
.bob{min-height:100vh;position:relative;padding:16px 16px 40px}

/* ── Habitación ── */
.room{max-width:1040px;margin:0 auto;display:flex;flex-direction:column;gap:16px}
.roomwrap{position:relative;border:6px solid #5a3a1c;border-radius:14px;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.4);background:#f3d9a6}
.scene{display:block;width:100%;height:auto}
.hotspots{position:absolute;inset:0}
.spot{position:absolute;display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none;color:#3a2a14;cursor:pointer}
.spot .art{font-size:clamp(34px,6vw,64px);filter:drop-shadow(2px 3px 2px rgba(0,0,0,.3));transition:transform .15s}
.spot .tag{font-size:clamp(11px,1.6vw,15px);background:#fff;border:2px solid #5a3a1c;border-radius:999px;padding:1px 10px;box-shadow:0 2px 0 #5a3a1c;white-space:nowrap}
a.spot:hover .art{transform:scale(1.18) rotate(-4deg)}
a.spot:hover .tag{background:#ffe9a8}
.spot-frame{left:7%;top:13%}
.spot-window{left:30%;top:10%}
.spot-shelf{right:7%;top:12%}
.spot-desk{left:17%;top:52%}
.spot-phone{right:18%;top:54%}
.spot-door{right:3%;top:44%}
.spot-clock{left:49%;top:11%}

.welcome-card{background:#fff;border:4px solid #5a3a1c;border-radius:14px;padding:16px 20px;box-shadow:0 8px 0 #5a3a1c}
.welcome-card h1{font-size:26px;color:#9a3b1e}
.welcome-card .role{color:#5a3a1c;font-size:15px;margin:2px 0 8px}
.welcome-card p{line-height:1.5}
.welcome-card .hint{margin-top:8px;color:#2c6a4f;font-weight:bold}

/* ── Hoja de sección ── */
.sheet-wrap{max-width:900px;margin:0 auto}
.sheet{background:#fff;border:5px solid #5a3a1c;border-radius:16px;box-shadow:0 12px 36px rgba(0,0,0,.4);overflow:hidden}
.sheet-top{display:flex;gap:10px;justify-content:space-between;background:#f6e3b4;border-bottom:3px solid #5a3a1c;padding:10px 14px}
.home-btn{text-decoration:none;color:#3a2a14;background:#fff;border:2px solid #5a3a1c;border-radius:999px;padding:5px 14px;box-shadow:0 2px 0 #5a3a1c;font-size:14px}
.home-btn:hover{background:#ffe9a8}
.home-btn.alt{background:#f7cdbb}
.sheet-body{padding:20px 24px 26px}

h1{font-size:25px;color:#9a3b1e;margin-bottom:4px}
.role{color:#5a3a1c}
.lead{font-size:15px;line-height:1.5;margin:6px 0 14px;max-width:62ch}
h2.h{font-size:17px;color:#2c6a4f;margin:20px 0 10px;padding-bottom:4px;border-bottom:3px dotted #d8b25e}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.num{background:#fff6df;border:3px solid #e7c77f;border-radius:12px;text-align:center;padding:12px 8px}
.num b{display:block;font-size:24px;color:#9a3b1e}
.num span{font-size:12px;color:#6a5330;display:block;margin-top:3px;line-height:1.3}
.case{display:flex;gap:14px;padding:14px 0;border-bottom:3px dotted #e7c77f}
.case:last-child{border-bottom:0}
.shotcell{flex:0 0 170px;text-align:center}
.shot{width:160px;height:120px;object-fit:cover;object-position:top center;border:3px solid #5a3a1c;border-radius:8px;background:#000}
.phones{display:inline-flex;gap:4px;justify-content:center;flex-wrap:wrap}
.shot.phone{width:48px;height:98px}
.cname{font-weight:bold;font-size:17px;color:#9a3b1e}
.cmeta{color:#8a6a3a;font-size:12px;margin:1px 0 6px}
.cstack{color:#2c6a4f;font-size:13px;margin-top:5px}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.fact{background:#fff6df;border:3px solid #e7c77f;border-radius:10px;padding:7px 12px}
.fact .k{font-size:11px;text-transform:uppercase;color:#8a6a3a}
.fact .v{font-weight:bold;color:#3a2a14}
ul.list{list-style:none}
ul.list li{position:relative;padding:4px 0 4px 22px}
ul.list li::before{content:"\\1F43E";position:absolute;left:0;top:4px}
.list .r{font-weight:bold;color:#9a3b1e}.list .t{color:#6a5330}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{background:#fff6df;border:3px solid #e7c77f;border-radius:12px;padding:12px}
.panel h4{color:#2c6a4f;margin-bottom:6px}
.panel li{list-style:none;margin-bottom:7px}.panel li b{color:#9a3b1e}
.gk{color:#2c6a4f;margin:6px 0 2px}
.keys{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.key{background:#fff6df;border:2px solid #e7c77f;border-radius:999px;padding:1px 11px;font-size:13px}
.hob{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.hob .hh{background:#fff6df;border:3px solid #e7c77f;border-radius:12px;padding:11px}
.hob .hk{font-weight:bold;color:#9a3b1e;margin-bottom:3px}.hob .hv{color:#6a5330;font-size:13px}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.btn{display:inline-block;text-decoration:none;color:#fff;background:#9a3b1e;border:3px solid #5a3a1c;border-radius:999px;padding:8px 20px;box-shadow:0 3px 0 #5a3a1c}
.btn:hover{background:#b8472a}
.loc{color:#8a6a3a;margin-top:8px}
a{color:#9a3b1e}
.foot{margin-top:22px;border-top:3px dotted #d8b25e;padding-top:12px;color:#6a5330;font-size:12px;line-height:1.6}

/* ── Rover ── */
.rover{position:fixed;right:18px;bottom:18px;z-index:40;display:flex;align-items:flex-end;gap:8px;max-width:min(420px,88vw)}
.bubble{background:#fff;border:3px solid #5a3a1c;border-radius:16px;padding:10px 14px;box-shadow:0 5px 0 #5a3a1c;font-size:14px;line-height:1.35;position:relative}
.bubble::after{content:"";position:absolute;right:-12px;bottom:14px;border:8px solid transparent;border-left-color:#5a3a1c}
.dog{font-size:48px;background:#fff;border:3px solid #5a3a1c;border-radius:50%;width:70px;height:70px;cursor:pointer;box-shadow:0 5px 0 #5a3a1c;line-height:1;flex:0 0 auto;transition:transform .15s}
.dog:hover{transform:translateY(-4px) rotate(-6deg)}

@media (max-width:720px){
  .nums{grid-template-columns:repeat(2,1fr)}
  .cols,.hob{grid-template-columns:1fr}
  .case{flex-direction:column}.shotcell{flex:none}
  .spot .tag{display:none}
  .rover{right:10px;bottom:10px}.dog{width:54px;height:54px;font-size:36px}.bubble{font-size:13px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
body{--fsb:150px}
button.spot{background:none;border:0;font:inherit;padding:0}button.spot:hover .art{transform:scale(1.12)}.noche .hotspots{background:rgba(10,16,60,.5)}
</style>

`;

const SCRIPT = `<script>
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // reloj de la habitación
  function tick(){var d=new Date(),h=d.getHours(),m=d.getMinutes();var hh=((h+11)%12)+1;var t=hh+':'+(m<10?'0':'')+m+(h<12?' AM':' PM');var el=document.getElementById('bobtime');if(el)el.textContent=t;}
  tick();setInterval(tick,20000);

  var bubble=document.getElementById('bubble');
  var dog=document.getElementById('dog');
  var tips=[
    '&#161;Guau! Haz clic en los objetos de la casa.',
    'El escritorio abre sus trabajos en empresa.',
    'La estanter&iacute;a guarda sus proyectos propios.',
    'El retrato te cuenta qui&eacute;n es Iv&aacute;n.',
    'Con el tel&eacute;fono puedes contactarlo.',
    'La puerta lleva a las dem&aacute;s versiones.',
    '&iquest;Sab&iacute;as que la fuente Comic Sans naci&oacute; para m&iacute;?'
  ];
  var i=0;
  function say(t){ if(bubble) bubble.innerHTML=t; }
  if(dog) dog.addEventListener('click',function(){ i=(i+1)%tips.length; say(tips[i]); if(!reduce){dog.animate([{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(0)'}],{duration:300});} });

  // hover en los objetos → Rover comenta
  /* El reloj da la hora por boca de Rover; la ventana cambia el día por la noche. */
  document.getElementById('bobclock')&&document.getElementById('bobclock').addEventListener('click',function(){var d=new Date(),h=d.getHours();say('Son las '+((h+11)%12+1)+' y '+d.getMinutes()+' con '+d.getSeconds()+' segundos. '+(h<6?'Vete a dormir.':h<12?'Buen momento para un tinto.':h<19?'Todavía alcanzas a escribirle a Iván.':'¡Guau! Qué tarde.'));});
  var bw=document.getElementById('bobwin');if(bw)bw.addEventListener('click',function(){var n=document.body.classList.toggle('noche');bw.querySelector('.art').textContent=n?'\uD83C\uDF03':'\uD83C\uDF04';say(n?'Se hizo de noche. Yo duermo en la alfombra.':'¡Amaneció!');});
  document.querySelectorAll('.spot[data-rover]').forEach(function(s){
    s.addEventListener('mouseenter',function(){ say(s.getAttribute('data-rover')); });
    s.addEventListener('focus',function(){ say(s.getAttribute('data-rover')); });
  });
})();
</script>`;
