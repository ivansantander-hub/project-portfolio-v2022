// @ts-check
/** «Revival Y2K» (~2022) — página única. El Y2K que volvió: cromo metálico,
 * texto plateado, superficies holográficas/iridiscentes, azul cíber translúcido,
 * formas burbuja y destellos. Markup propio. Interacción firma de la era: una
 * tarjeta holográfica que se inclina y tornasola siguiendo el cursor (foil holo)
 * y una estela de destellos glitter tras el ratón. GENERADA desde
 * src/data/portfolio.mjs. */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shots(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">${m.images.slice(0, 2).map(im => `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`).join('')}</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`;
}

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;800&family=Rajdhani:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/y2k/ — Revival Y2K (~2022). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Rajdhani","Helvetica Neue",Arial,sans-serif;color:#eaf6ff;line-height:1.5;min-height:100vh;font-size:17px;
  background:linear-gradient(145deg,#140a33 0%,#241160 35%,#0f2e7a 70%,#121a4d 100%) fixed}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(500px 500px at 20% 15%,rgba(255,0,200,.3),transparent 60%),
             radial-gradient(520px 520px at 82% 25%,rgba(0,230,255,.3),transparent 60%),
             radial-gradient(560px 480px at 60% 92%,rgba(120,90,255,.3),transparent 60%);filter:blur(8px)}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 90px}
a{color:#7fe8ff}
.chrome,.hero,.stat,.block,.case,.fact,.num,.col,.hob{
  background:linear-gradient(160deg,rgba(255,255,255,.18),rgba(180,210,255,.06));
  border:1px solid rgba(255,255,255,.4);border-radius:26px;
  box-shadow:0 10px 30px rgba(10,0,60,.4),inset 0 1px 0 rgba(255,255,255,.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}

/* ── Tarjeta holográfica tiltable ── */
.holostage{perspective:900px;margin-bottom:26px}
.holo{position:relative;padding:44px 38px;text-align:center;border-radius:28px;overflow:hidden;
  transform-style:preserve-3d;transition:transform .2s cubic-bezier(.2,.8,.2,1);
  background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(180,210,255,.07));
  border:1px solid rgba(255,255,255,.5);box-shadow:0 18px 50px rgba(10,0,60,.5),inset 0 1px 0 rgba(255,255,255,.7)}
/* Capa foil iridiscente que se mueve con el cursor. */
.holo::before{content:"";position:absolute;inset:-40%;pointer-events:none;mix-blend-mode:color-dodge;opacity:.55;
  background:
    repeating-linear-gradient(115deg,
      rgba(255,0,200,.5) 0%,rgba(255,170,0,.5) 10%,rgba(0,255,150,.5) 20%,
      rgba(0,200,255,.5) 30%,rgba(150,0,255,.5) 40%,rgba(255,0,200,.5) 50%);
  background-size:200% 200%;
  transform:translate(var(--fx,0),var(--fy,0));transition:transform .2s}
/* Brillo especular que sigue al cursor. */
.holo::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(420px circle at var(--gx,50%) var(--gy,30%),rgba(255,255,255,.4),transparent 55%);
  mix-blend-mode:screen;transition:background .1s}
.holo>*{position:relative;z-index:2}
.eyebrow{text-transform:uppercase;letter-spacing:.28em;font-size:.72rem;color:#d7e2ff;font-family:"Orbitron",sans-serif}
.title{font-family:"Orbitron",sans-serif;font-weight:800;font-size:clamp(2.2rem,6vw,3.4rem);letter-spacing:.02em;margin:.12em 0;
  background:linear-gradient(#ffffff,#dfeaf7 38%,#9fb6d4 52%,#ffffff 70%);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}
.lead{max-width:56ch;margin:8px auto 0;color:#eaf1ff}
.nav{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:22px 0 6px}
.nav a{text-decoration:none;color:#eaf6ff;font-weight:600;font-size:.88rem;padding:7px 16px;border-radius:16px;
  background:linear-gradient(#ffffff22,#ffffff08);border:1px solid rgba(255,255,255,.4);transition:background .15s,transform .15s}
.nav a:hover{background:linear-gradient(#ffffff44,#ffffff14);transform:translateY(-1px)}
.hero-cta{margin-top:22px}
.btn{display:inline-block;text-decoration:none;color:#0a1030;font-weight:700;padding:12px 28px;margin:6px;border-radius:22px;font-family:"Orbitron",sans-serif;font-size:.86rem;
  background:linear-gradient(#ffffff,#cfe0f2 45%,#9fb6d4 55%,#eef4fb);border:1px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.35),inset 0 1px 0 #fff;transition:filter .15s,transform .15s}
.btn.alt{color:#fff;background:linear-gradient(90deg,#ff2bd0,#7a5cff 50%,#00e6ff);border:1px solid rgba(255,255,255,.6)}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:24px 0}
.stat{padding:20px 10px;text-align:center}
.stat b{display:block;font-family:"Orbitron",sans-serif;font-weight:700;font-size:1.9rem;
  background:linear-gradient(#fff,#8fd8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat span{font-size:.78rem;color:#c3d3ef;display:block;margin-top:4px}
.block{padding:28px 30px;margin-bottom:24px}
.h{font-family:"Orbitron",sans-serif;font-weight:700;font-size:1.5rem;letter-spacing:.02em}
.sub{color:#cdddf7;max-width:60ch;margin:6px 0 18px}
.h3{font-family:"Orbitron",sans-serif;font-size:.86rem;text-transform:uppercase;letter-spacing:.08em;color:#8fd8ff;margin:20px 0 10px}
.cases .case{display:flex;gap:20px;padding:16px;margin-bottom:14px;transition:transform .2s}
.cases .case:hover{transform:translateY(-2px)}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:16px;border:2px solid rgba(255,255,255,.5)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-weight:700;font-size:1.35rem}
.meta{color:#aebfdd;font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;margin:2px 0 8px}
.case-main p{color:#dce8fb}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;padding:3px 12px;margin:3px;border-radius:14px;color:#eaf6ff;
  background:linear-gradient(90deg,#ff2bd044,#00e6ff44);border:1px solid rgba(255,255,255,.4)}
.visit{text-decoration:none;font-weight:700;display:inline-block;margin-top:8px}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:4px 0 10px}
.fact{padding:10px 16px;border-radius:16px}
.fact .k{display:block;color:#aebfdd;font-size:.68rem;text-transform:uppercase;letter-spacing:.08em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.num{padding:16px;text-align:center;border-radius:18px}
.num b{display:block;font-family:"Orbitron",sans-serif;font-weight:700;font-size:1.7rem;background:linear-gradient(#fff,#8fd8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.num span{font-size:.72rem;color:#aebfdd}
.exp{list-style:none}.exp li{padding:10px 0;border-top:1px solid rgba(255,255,255,.15)}.exp li:first-child{border-top:0}
.exp .r{font-weight:700}.exp .t{color:#c3d3ef}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.col{padding:16px 18px;border-radius:18px}.cols h4{margin-bottom:8px;color:#ff8ad4;font-family:"Orbitron",sans-serif;font-size:.95rem}
.cols li{list-style:none;margin-bottom:9px;color:#dce8fb}.cols li b{color:#fff}
.gk{color:#aebfdd;font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;margin:10px 0 6px}
.stackwrap{display:flex;flex-wrap:wrap;gap:6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:8px}
.hob{padding:16px;border-radius:18px}.hob .hk{font-weight:700}.hob .hv{color:#c3d3ef;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:1px solid rgba(255,255,255,.15)}.projs li:first-child{border-top:0}
.projs .t{color:#c3d3ef}
.btns{margin-top:6px}.loc{color:#aebfdd;margin-top:12px}
.foot{color:#aebfdd;font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px}
/* Destellos glitter del cursor. */
.spark{position:fixed;z-index:9999;pointer-events:none;font-size:14px;will-change:transform,opacity;
  animation:sparkle .7s ease-out forwards;text-shadow:0 0 6px rgba(255,255,255,.8)}
@keyframes sparkle{0%{opacity:1;transform:translate(-50%,-50%) scale(.3) rotate(0)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.2) rotate(140deg)}}
@media (prefers-reduced-motion:reduce){.holo,.nav a,.btn,.cases .case{transition:none}.holo::before,.holo::after{display:none}}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

const SCRIPT = `<script>
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var holo=document.querySelector('.holo');
  if(holo&&!reduce){
    var r=0;
    function onMove(e){
      var b=holo.getBoundingClientRect();
      var px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height; // 0..1
      var rx=(.5-py)*14,ry=(px-.5)*16;
      if(!r)r=requestAnimationFrame(function(){
        r=0;
        holo.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';
        holo.style.setProperty('--gx',(px*100).toFixed(1)+'%');
        holo.style.setProperty('--gy',(py*100).toFixed(1)+'%');
        holo.style.setProperty('--fx',((px-.5)*60).toFixed(1)+'px');
        holo.style.setProperty('--fy',((py-.5)*60).toFixed(1)+'px');
      });
    }
    holo.addEventListener('pointermove',onMove);
    holo.addEventListener('pointerleave',function(){
      holo.style.transform='rotateX(0) rotateY(0)';
      holo.style.setProperty('--gx','50%');holo.style.setProperty('--gy','30%');
      holo.style.setProperty('--fx','0px');holo.style.setProperty('--fy','0px');
    });
  }
  // Estela de destellos glitter.
  if(!reduce){
    var chars=['\\u2726','\\u2727','\\u2728','\\u273A','\\u00D7'];
    var cols=['#ff2bd0','#00e6ff','#ffe14d','#9f7bff','#ffffff'];
    var last=0;
    window.addEventListener('pointermove',function(e){
      var now=performance.now();
      if(now-last<55)return;last=now;
      var s=document.createElement('span');
      s.className='spark';s.textContent=chars[(Math.random()*chars.length)|0];
      s.style.color=cols[(Math.random()*cols.length)|0];
      s.style.left=(e.clientX+(Math.random()*18-9))+'px';
      s.style.top=(e.clientY+(Math.random()*18-9))+'px';
      s.style.fontSize=(10+Math.random()*12)+'px';
      document.body.appendChild(s);
      setTimeout(function(){s.remove();},720);
    },{passive:true});
  }
})();
</script>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'y2k',
  title: 'Revival Y2K (2022) — Iván Santander',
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

    return STYLE +
`<div class="wrap">

  <div class="holostage">
    <div class="holo">
      <p class="eyebrow">${esc(p.profile.roleShort)}</p>
      <h1 class="title">${esc(p.profile.name)}</h1>
      <p class="lead">${esc(p.profile.lead)}</p>
      <nav class="nav"><a href="#trabajo">Trabajo</a><a href="#sobre">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#contacto">Contacto</a></nav>
      <div class="hero-cta"><a class="btn" href="#trabajo">Ver mi trabajo</a><a class="btn alt" href="#contacto">Hablemos</a></div>
    </div>
  </div>

  <div class="stats">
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

  <p class="foot">Versión «Revival Y2K» (~2022): el estilo del cambio de milenio que volvió —cromo metálico, texto plateado, superficies holográficas e iridiscentes, azul cíber translúcido y formas burbuja. La tarjeta superior se inclina y tornasola con el cursor, que deja una estela de destellos.<br>
  Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
</div>
${SCRIPT}`;
  },
};
