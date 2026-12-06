// @ts-check
/** «IA / Espacial» (2023) — página única. La estética spatial de visionOS: panel
 * de vidrio esmerilado flotando en un fondo oscuro con profundidad, brillos
 * suaves, esquinas muy redondeadas; el lenguaje de la era de la IA. Markup propio.
 * Interacción firma de la era: un asistente que responde de verdad preguntas sobre
 * el portafolio (determinista, con los datos reales) y paneles con parallax espacial
 * que reaccionan al cursor. GENERADA desde src/data/portfolio.mjs. */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shots(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">${m.images.slice(0, 2).map(im => `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`).join('')}</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`;
}

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/ai-spatial/ — IA / Espacial / visionOS (2023). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Figtree","Helvetica Neue",Arial,sans-serif;color:#eef0f6;line-height:1.6;min-height:100vh;font-weight:400;
  background:radial-gradient(1100px 760px at 50% -8%,#1a2030 0%,#0c0f17 45%,#06070c 100%) fixed}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.6;
  background:radial-gradient(2px 2px at 20% 30%,#fff,transparent),radial-gradient(2px 2px at 70% 20%,#cde,transparent),
  radial-gradient(1.5px 1.5px at 40% 70%,#fff,transparent),radial-gradient(2px 2px at 85% 60%,#dde,transparent),
  radial-gradient(1.5px 1.5px at 55% 45%,#fff,transparent),radial-gradient(1.5px 1.5px at 12% 80%,#fff,transparent)}
.wrap{max-width:900px;margin:0 auto;padding:46px 24px 100px}
a{color:#aaccff}
.pane,.hero,.stat,.block,.case,.fact,.num,.col,.hob,.ai{
  background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.035));
  border:1px solid rgba(255,255,255,.14);border-radius:28px;
  box-shadow:0 20px 60px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.35);-webkit-backdrop-filter:blur(26px) saturate(1.4);backdrop-filter:blur(26px) saturate(1.4)}
[data-depth]{transition:transform .18s cubic-bezier(.2,.8,.2,1);will-change:transform}
.hero{padding:48px 40px;text-align:center;margin-bottom:22px}
.eyebrow{text-transform:uppercase;letter-spacing:.2em;font-size:.72rem;color:#9fb0cc}
.title{font-weight:600;font-size:clamp(2.4rem,6vw,3.6rem);letter-spacing:-.01em;margin:.1em 0;
  background:linear-gradient(180deg,#ffffff,#c7d4ec);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{max-width:56ch;margin:10px auto 0;color:#c4ccdc;font-weight:300}
.nav{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:24px 0 6px}
.nav a{text-decoration:none;color:#dfe6f3;font-weight:500;font-size:.88rem;padding:9px 18px;border-radius:999px;
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);transition:background .15s,transform .15s}
.nav a:hover{background:rgba(255,255,255,.16);transform:translateY(-1px)}
.hero-cta{margin-top:24px}
.btn{display:inline-block;text-decoration:none;color:#0b1020;font-weight:600;padding:13px 30px;margin:6px;border-radius:999px;
  background:linear-gradient(180deg,#ffffff,#dbe6fb);box-shadow:0 8px 24px rgba(120,160,255,.3),inset 0 1px 0 #fff;transition:filter .15s,transform .15s}
.btn.alt{color:#eef0f6;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2)}
.btn:hover{filter:brightness(1.06);transform:translateY(-1px)}

/* ── Asistente del portafolio ── */
.ai{padding:24px 26px;margin-bottom:26px}
.ai-head{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.ai-orb{width:38px;height:38px;border-radius:50%;flex:none;
  background:conic-gradient(from 0deg,#7aa0ff,#b98cff,#7ad6ff,#9affd4,#7aa0ff);
  box-shadow:0 0 22px rgba(130,160,255,.6);animation:spin 7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.ai-head b{font-weight:600;font-size:1.05rem}
.ai-head span{display:block;color:#9fb0cc;font-size:.78rem;font-weight:300}
.ai-log{display:flex;flex-direction:column;gap:10px;max-height:320px;overflow:auto;padding:4px 2px 10px}
.msg{max-width:84%;padding:11px 15px;border-radius:18px;font-size:.95rem;line-height:1.5;white-space:pre-line}
.msg.bot{align-self:flex-start;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-bottom-left-radius:6px}
.msg.me{align-self:flex-end;background:linear-gradient(180deg,#5b7cff,#6a62e6);color:#fff;border-bottom-right-radius:6px}
.msg a{color:#cfe0ff}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 10px}
.chip{cursor:pointer;font:inherit;font-size:.82rem;color:#dfe6f3;padding:7px 14px;border-radius:999px;
  background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);transition:background .15s,transform .15s}
.chip:hover{background:rgba(255,255,255,.16);transform:translateY(-1px)}
.ai-form{display:flex;gap:10px;margin-top:4px}
.ai-form input{flex:1;font:inherit;font-size:.95rem;color:#eef0f6;padding:12px 16px;border-radius:999px;
  background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);outline:none}
.ai-form input::placeholder{color:#8ea0bc}
.ai-form input:focus{border-color:rgba(140,170,255,.6);box-shadow:0 0 0 3px rgba(120,150,255,.18)}
.ai-send{cursor:pointer;font:inherit;font-weight:600;color:#0b1020;padding:12px 22px;border:0;border-radius:999px;
  background:linear-gradient(180deg,#ffffff,#dbe6fb);transition:filter .15s,transform .15s}
.ai-send:hover{filter:brightness(1.05);transform:translateY(-1px)}

.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:26px 0}
.stat{padding:20px 10px;text-align:center}
.stat b{display:block;font-weight:600;font-size:2rem;color:#fff}
.stat span{font-size:.76rem;color:#9fb0cc;display:block;margin-top:4px}
.block{padding:30px 32px;margin-bottom:26px}
.h{font-weight:600;font-size:1.7rem}
.sub{color:#aeb8ca;max-width:60ch;margin:6px 0 18px;font-weight:300}
.h3{font-size:.95rem;text-transform:uppercase;letter-spacing:.07em;color:#9cb6e0;margin:22px 0 10px;font-weight:600}
.cases .case{display:flex;gap:22px;padding:18px;margin-bottom:16px;border-radius:22px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);transition:transform .2s,border-color .2s}
.cases .case:hover{transform:translateY(-2px);border-color:rgba(255,255,255,.22)}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:16px;border:1px solid rgba(255,255,255,.18)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-weight:600;font-size:1.3rem}
.meta{color:#8ea0bc;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.case-main p{color:#c4ccdc}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;padding:4px 13px;margin:3px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#dfe6f3}
.visit{text-decoration:none;font-weight:600;display:inline-block;margin-top:8px}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:4px 0 10px}
.fact{padding:11px 17px;border-radius:18px}
.fact .k{display:block;color:#8ea0bc;font-size:.68rem;text-transform:uppercase;letter-spacing:.07em}
.fact .v{font-weight:600}
.exp{list-style:none}.exp li{padding:10px 0;border-top:1px solid rgba(255,255,255,.1)}.exp li:first-child{border-top:0}
.exp .r{font-weight:600}.exp .t{color:#9fb0cc}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.col{padding:18px 20px;border-radius:22px}.cols h4{margin-bottom:8px;font-weight:600;color:#9cb6e0}
.cols li{list-style:none;margin-bottom:9px;color:#c4ccdc}.cols li b{color:#fff}
.gk{color:#8ea0bc;font-size:.7rem;text-transform:uppercase;letter-spacing:.07em;margin:10px 0 6px}
.stackwrap{display:flex;flex-wrap:wrap;gap:6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px}
.hob{padding:18px;border-radius:22px}.hob .hk{font-weight:600}.hob .hv{color:#9fb0cc;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:1px solid rgba(255,255,255,.1)}.projs li:first-child{border-top:0}
.projs .t{color:#9fb0cc}
.btns{margin-top:6px}.loc{color:#8ea0bc;margin-top:14px}
.foot{color:#8ea0bc;font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px}
@media (prefers-reduced-motion:reduce){[data-depth]{transition:none}.ai-orb{animation:none}}
@media (max-width:700px){.stats{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'ai-spatial',
  title: 'IA / Espacial (2023) — Iván Santander',
  render(p) {
    const cases = p.cases.map(c => `      <div class="case">
        <div class="case-shot">${shots(c.media)}</div>
        <div class="case-main">
          <h3>${esc(c.name)}</h3>
          <p class="meta">${esc(c.meta)}</p>
          <p>${esc(c.description)}</p>
          <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</p>${c.link ? `
          <a class="visit" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &rarr;</a>` : ''}
        </div>
      </div>`).join('\n');

    // Base de conocimiento para el asistente: sólo datos reales del portafolio.
    const kb = {
      name: p.profile.name,
      role: p.profile.roleShort,
      lead: p.profile.lead,
      location: p.profile.location,
      now: `${p.experience[0].org} · ${p.experience[0].roles[0].title} (${p.experience[0].period})`,
      stack: p.stackGroups.flatMap(g => g.items),
      experience: p.experience.map(j => `${j.org} — ${j.period} · ${j.roles[0].title}`),
      projects: p.projects.map(pr => `${pr.title} — ${pr.note}`),
      cases: p.cases.map(c => `${c.name} (${c.meta})`),
      linkedin: p.links.linkedin,
      github: p.links.github,
    };
    const KB = JSON.stringify(kb).replace(/</g, '\\u003c');

    const SCRIPT = `<script>
(function(){
  var KB=${KB};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  // ── Asistente determinista (palabras clave → respuesta con datos reales) ──
  var log=document.getElementById('aiLog');
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function add(cls,html){var d=document.createElement('div');d.className='msg '+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;}
  function list(arr){return arr.map(function(x){return '• '+esc(x);}).join('\\n');}
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');}
  function answer(q){
    var t=norm(q);
    function has(){for(var i=0;i<arguments.length;i++){if(t.indexOf(arguments[i])>=0)return true;}return false;}
    if(has('hola','buenas','hey','saludo'))return '¡Hola! Soy el asistente del portafolio de '+esc(KB.name)+'. Pregúntame qué hace, dónde ha trabajado, con qué stack o cómo contactarlo.';
    if(has('stack','tecnolog','herramient','lenguaje','framework'))return 'Trabaja sobre todo con:\\n'+list(KB.stack);
    if(has('donde','ubica','vive','remoto','ciudad','pais'))return esc(KB.location)+'.\\nAhora mismo: '+esc(KB.now)+'.';
    if(has('experiencia','trabajad','trayectoria','empresa','carrera','curriculum','cv'))return 'Trayectoria:\\n'+list(KB.experience);
    if(has('proyecto','side','propio','construye','hobby'))return 'Proyectos propios:\\n'+list(KB.projects);
    if(has('caso','cliente','producto','hecho','portfolio','portafolio'))return 'Algunos casos en empresa:\\n'+list(KB.cases);
    if(has('contact','contrat','escrib','hablar','correo','email','linkedin','github','disponible'))
      return 'Hablemos:\\n• LinkedIn: \\u003ca href="'+esc(KB.linkedin)+'" target="_blank" rel="noopener noreferrer">perfil\\u003c/a>\\n• GitHub: \\u003ca href="'+esc(KB.github)+'" target="_blank" rel="noopener noreferrer">repos\\u003c/a>';
    if(has('quien','que hace','sobre','rol','eres','sos'))return esc(KB.role)+'. '+esc(KB.lead);
    return 'Puedo contarte sobre lo que hace, su stack, su trayectoria, sus proyectos o cómo contactarlo. Prueba con uno de los botones de arriba.';
  }
  function ask(q){q=q.trim();if(!q)return;add('me',esc(q));
    var th=add('bot','<i style="opacity:.6">pensando…</i>');
    setTimeout(function(){th.innerHTML=answer(q);log.scrollTop=log.scrollHeight;},reduce?0:380);
  }
  if(log){
    document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){ask(c.getAttribute('data-q')||c.textContent);});});
    var form=document.getElementById('aiForm'),inp=document.getElementById('aiInput');
    form.addEventListener('submit',function(e){e.preventDefault();ask(inp.value);inp.value='';});
  }

  // ── Parallax espacial de los paneles ──
  if(!reduce){
    var els=[].slice.call(document.querySelectorAll('[data-depth]'));
    var tx=0,ty=0,cx=0,cy=0,raf=0;
    function loop(){
      cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
      for(var i=0;i<els.length;i++){var d=+els[i].getAttribute('data-depth');
        els[i].style.transform='translate3d('+(cx*d).toFixed(2)+'px,'+(cy*d).toFixed(2)+'px,0)';}
      if(Math.abs(tx-cx)>.1||Math.abs(ty-cy)>.1){raf=requestAnimationFrame(loop);}else{raf=0;}
    }
    window.addEventListener('pointermove',function(e){
      tx=(e.clientX/window.innerWidth-.5)*26;ty=(e.clientY/window.innerHeight-.5)*18;
      if(!raf)raf=requestAnimationFrame(loop);
    },{passive:true});
  }
})();
</script>`;

    return STYLE +
`<div class="wrap">

  <section class="hero" data-depth="-0.6">
    <p class="eyebrow">${esc(p.profile.roleShort)}</p>
    <h1 class="title">${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
    <nav class="nav"><a href="#trabajo">Trabajo</a><a href="#sobre">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#contacto">Contacto</a></nav>
    <div class="hero-cta"><a class="btn" href="#trabajo">Ver mi trabajo</a><a class="btn alt" href="#contacto">Hablemos</a></div>
  </section>

  <section class="ai" data-depth="-1.1" aria-label="Asistente del portafolio">
    <div class="ai-head">
      <div class="ai-orb" aria-hidden="true"></div>
      <div><b>Pregúntale a mi portafolio</b><span>Respuestas con mis datos reales, al instante.</span></div>
    </div>
    <div class="ai-log" id="aiLog">
      <div class="msg bot">¡Hola! Soy el asistente de ${esc(p.profile.name)}. ¿Qué quieres saber?</div>
    </div>
    <div class="chips">
      <button class="chip" data-q="¿Qué hace?">¿Qué hace?</button>
      <button class="chip" data-q="¿Dónde trabaja?">¿Dónde trabaja?</button>
      <button class="chip" data-q="¿Con qué stack?">Stack</button>
      <button class="chip" data-q="Trayectoria">Trayectoria</button>
      <button class="chip" data-q="Proyectos propios">Proyectos</button>
      <button class="chip" data-q="¿Cómo lo contacto?">Contacto</button>
    </div>
    <form class="ai-form" id="aiForm">
      <input id="aiInput" type="text" placeholder="Escribe tu pregunta…" autocomplete="off" aria-label="Tu pregunta">
      <button class="ai-send" type="submit">Enviar</button>
    </form>
  </section>

  <div class="stats" data-depth="-0.3">
${p.numbers.map(n => `    <div class="stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
  </div>

  <section class="block" id="trabajo">
    <h2 class="h">${esc(p.copy.casesTitle)}</h2>
    <p class="sub">${esc(p.copy.casesIntro)}</p>
    <div class="cases">
${cases}
    </div>
  </section>

  <section class="block" id="sobre">
    <h2 class="h">${esc(p.copy.aboutHeading)}</h2>
    <div class="facts">
${p.facts.map(f => `      <div class="fact"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('\n')}
    </div>
    <h3 class="h3">${esc(p.copy.experienceTitle)}</h3>
    <ul class="exp">
${p.experience.map(j => `      <li><span class="r">${esc(j.org)}</span> <span class="t">${esc(j.period)} &middot; ${esc(j.roles[0].title)}</span></li>`).join('\n')}
    </ul>
  </section>

  <section class="block">
    <h2 class="h">Cómo trabajo y lidero</h2>
    <div class="cols">
      <div><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `        <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
      </ul></div>
      <div><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `        <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
      </ul></div>
    </div>
    <p class="gk">${esc(p.copy.stackTitle)}</p>
    <div class="stackwrap">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
  </section>

  <section class="block" id="proyectos">
    <h2 class="h">${esc(p.copy.projectsTitle)}</h2>
    <ul class="projs">
${p.projects.map(pr => `      <li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
    </ul>
    <p class="gk" style="margin-top:18px">${esc(p.copy.hobbiesTitle)}</p>
    <div class="hobbies">
${p.hobbies.map(h => `      <div class="hob"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
    </div>
  </section>

  <section class="block" id="contacto" style="text-align:center">
    <h2 class="h">${esc(p.copy.contactHeading)}</h2>
    <p class="sub" style="margin:6px auto 14px">${esc(p.copy.contactBody)}</p>
    <div class="btns"><a class="btn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escríbeme en LinkedIn</a>
    <a class="btn alt" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a></div>
    <p class="loc">${esc(p.profile.location)}</p>
  </section>

  <p class="foot">Versión «IA / Espacial» (2023): la estética spatial de visionOS —paneles de vidrio esmerilado flotando sobre un fondo oscuro con profundidad, brillos suaves y esquinas muy redondeadas—, el lenguaje de la era de la IA. El asistente responde con mis datos reales y los paneles flotan con parallax al mover el cursor.<br>
  Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
</div>
${SCRIPT}`;
  },
};
