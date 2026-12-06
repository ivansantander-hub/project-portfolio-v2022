// @ts-check
/** «Bento Grid» (~2022) — página única. Cuadrícula modular de cajas redondeadas
 * de distinto tamaño, cada una un módulo (estilo keynote de Apple / Vercel / Linear).
 * Markup propio. Interacción firma de la era: borde-foco que sigue el cursor por
 * toda la rejilla (spotlight border), count-up de las cifras al entrar en viewport
 * y un mosaico «Ahora» con reloj en vivo. GENERADA desde src/data/portfolio.mjs. */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function thumb(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  const im = m.kind === 'phones' ? m.images[1] : m.images[0];
  return `<img class="th" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`;
}

/** Separa una cifra «+2M» en prefijo / número / sufijo para el count-up. */
function splitNum(/** @type {string} */ v) {
  const m = String(v).match(/^(\D*)([\d.,]+)(.*)$/);
  if (!m) return null;
  const digits = m[2].replace(/[.,]/g, '');
  if (!digits) return null;
  return { pre: m[1], n: Number(digits), suf: m[3], raw: m[2] };
}

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
/* /versions/bento/ — Bento Grid (~2022). GENERADA — no editar. */
:root{--bg:#0a0a0b;--tile:#161618;--tile2:#1d1d20;--ink:#f2f2f4;--mut:#9a9aa2;--a:#6d7cff;--g:#39d98a;--o:#ff9f45;--p:#ff6ec7}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:
  radial-gradient(1200px 600px at 15% -5%,rgba(109,124,255,.10),transparent 60%),
  radial-gradient(900px 500px at 100% 0%,rgba(255,110,199,.08),transparent 55%),var(--bg);
  line-height:1.5;min-height:100vh}
.wrap{max-width:1040px;margin:0 auto;padding:40px 22px 80px}
a{color:var(--a)}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;grid-auto-flow:row dense}
/* El mosaico: borde que se ilumina donde está el cursor (spotlight). */
.tile{background:var(--tile);border-radius:24px;padding:22px 24px;overflow:hidden;position:relative;
  transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}
.tile::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;
  background:#242428;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;transition:background .2s}
/* Capa de brillo que sólo se ve en el borde, centrada en el cursor. */
.tile::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;opacity:0;
  background:radial-gradient(260px circle at var(--mx) var(--my),var(--a),rgba(109,124,255,.25) 35%,transparent 60%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;transition:opacity .25s}
.grid.lit .tile::after{opacity:.9}
.tile:hover{transform:translateY(-3px)}
.tile:hover::after{opacity:1}
.tile>*{position:relative;z-index:1}
.s1{grid-column:span 1}.s2{grid-column:span 2}.s4{grid-column:span 4}
.tile h2,.tile h3{font-weight:700}
.eyebrow{text-transform:uppercase;letter-spacing:.12em;font-size:.72rem;color:var(--mut)}
.profile h1{font-weight:800;font-size:clamp(2rem,5vw,3rem);letter-spacing:-.02em;margin:6px 0}
.profile .lead{color:#c3c3cc;max-width:50ch}
.nav{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.nav a{text-decoration:none;color:#d6d6de;font-weight:600;font-size:.82rem;padding:7px 14px;border-radius:12px;background:#222227;border:1px solid #2c2c31;transition:background .15s,transform .15s}
.nav a:hover{background:#2c2c33;transform:translateY(-1px)}
.btn{display:inline-block;text-decoration:none;color:#fff;font-weight:700;padding:11px 22px;border-radius:14px;background:var(--a);margin:5px 8px 0 0;transition:transform .15s,filter .15s}
.btn:hover{transform:translateY(-1px);filter:brightness(1.08)}
.btn.alt{background:#222227;border:1px solid #2c2c31;color:#e8e8ef}
.stat{display:flex;flex-direction:column;justify-content:center}
.stat b{font-weight:800;font-size:2.2rem;line-height:1;font-variant-numeric:tabular-nums}
.stat.a b{color:var(--a)}.stat.g b{color:var(--g)}.stat.o b{color:var(--o)}.stat.p b{color:var(--p)}
.stat span{color:var(--mut);font-size:.78rem;margin-top:6px}
.htitle{font-size:1.2rem;margin-bottom:12px}
.sub{color:var(--mut);font-size:.9rem;margin-bottom:12px}
.cases{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.cc{background:var(--tile2);border-radius:16px;overflow:hidden;border:1px solid #242428;transition:transform .2s,border-color .2s}
.cc:hover{transform:translateY(-2px);border-color:#34343c}
.cc .th{width:100%;height:110px;object-fit:cover;object-position:top center;display:block;background:#000}
.cc .ci{padding:12px 14px}
.cc h3{font-size:1rem}
.cc .meta{color:var(--mut);font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;margin:2px 0 6px}
.cc p{color:#c3c3cc;font-size:.82rem}
.cc .tags{margin-top:8px}
.tag{display:inline-block;font-size:.72rem;color:#c9c9d2;background:#26262b;padding:2px 9px;border-radius:9px;margin:2px}
.cc a{display:inline-block;margin-top:8px;font-size:.8rem;font-weight:600;text-decoration:none}
.facts{display:flex;flex-direction:column;gap:10px;margin-bottom:12px}
.fact{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #242428;padding-bottom:8px}
.fact .k{color:var(--mut);font-size:.8rem}.fact .v{font-weight:600;text-align:right}
.exp{list-style:none}.exp li{padding:9px 0;border-top:1px solid #242428;font-size:.9rem}.exp li:first-child{border-top:0}
.exp .r{font-weight:600}.exp .t{color:var(--mut)}
.twocol{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.twocol h4{color:var(--g);font-size:.95rem;margin-bottom:6px}
.twocol li{list-style:none;margin-bottom:8px;color:#c3c3cc;font-size:.88rem}.twocol li b{color:var(--ink)}
.stackwrap{display:flex;flex-wrap:wrap;gap:6px}
.projs{list-style:none}.projs li{padding:8px 0;border-top:1px solid #242428;font-size:.9rem}.projs li:first-child{border-top:0}
.projs .t{color:var(--mut)}
.hobs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.hob{background:var(--tile2);border-radius:14px;padding:14px;border:1px solid #242428}
.hob .hk{font-weight:600}.hob .hv{color:var(--mut);font-size:.85rem}
/* Mosaico «Ahora» con reloj en vivo. */
.now{background:linear-gradient(140deg,#15213a,#161618);display:flex;flex-direction:column;justify-content:center}
.now .clock{font-weight:800;font-size:2rem;font-variant-numeric:tabular-nums;letter-spacing:.01em;line-height:1}
.now .clock .ss{color:var(--a)}
.now .nk{color:var(--mut);font-size:.78rem;margin-top:8px}
.now .dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--g);margin-right:6px;box-shadow:0 0 0 0 rgba(57,217,138,.6);animation:pulse 2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(57,217,138,.6)}70%{box-shadow:0 0 0 7px rgba(57,217,138,0)}100%{box-shadow:0 0 0 0 rgba(57,217,138,0)}}
.contact{text-align:center;background:linear-gradient(120deg,#1a1630,#161618)}
.contact h2{font-size:1.6rem;margin-bottom:6px}.contact .sub{margin-bottom:14px}
.loc{color:var(--mut);margin-top:12px;font-size:.85rem}
.versions{background:linear-gradient(120deg,#20203a,#161618);display:flex;flex-direction:column;justify-content:center}
.versions b{font-size:1.1rem}.versions span{color:var(--mut);font-size:.82rem;margin-top:4px}
.foot{color:var(--mut);font-size:.82rem;line-height:1.6;margin-top:18px;text-align:center}
.foot a{color:var(--a)}
@media (prefers-reduced-motion:reduce){.tile,.cc,.nav a,.btn{transition:none}.now .dot{animation:none}}
@media (max-width:820px){.grid{grid-template-columns:repeat(2,1fr)}.s4{grid-column:span 2}.s2{grid-column:span 2}.cases{grid-template-columns:1fr}.twocol,.hobs{grid-template-columns:1fr}}
</style>

`;

const SCRIPT = `<script>
(function(){
  var grid=document.querySelector('.grid');
  if(grid){
    var tiles=[].slice.call(grid.querySelectorAll('.tile'));
    var raf=0,lx=0,ly=0;
    function paint(){
      raf=0;
      for(var i=0;i<tiles.length;i++){
        var r=tiles[i].getBoundingClientRect();
        tiles[i].style.setProperty('--mx',(lx-r.left)+'px');
        tiles[i].style.setProperty('--my',(ly-r.top)+'px');
      }
    }
    window.addEventListener('pointermove',function(e){
      lx=e.clientX;ly=e.clientY;grid.classList.add('lit');
      if(!raf)raf=requestAnimationFrame(paint);
    },{passive:true});
    window.addEventListener('pointerleave',function(){grid.classList.remove('lit');});
  }
  // Count-up de las cifras al entrar en viewport.
  var nums=[].slice.call(document.querySelectorAll('[data-n]'));
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function groupThousands(s){return s.replace(/\\B(?=(\\d{3})+(?!\\d))/g,'.');}
  function run(el){
    var target=+el.getAttribute('data-n'),pre=el.getAttribute('data-pre')||'',suf=el.getAttribute('data-suf')||'';
    var grp=el.getAttribute('data-grp')==='1';
    if(reduce||target>100000){el.textContent=pre+(grp?groupThousands(String(target)):String(target))+suf;return;}
    var t0=performance.now(),dur=900;
    function tick(now){
      var k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);
      var val=Math.round(target*e);
      el.textContent=pre+(grp?groupThousands(String(val)):String(val))+suf;
      if(k<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if('IntersectionObserver'in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){run(en.target);io.unobserve(en.target);}});
    },{threshold:.5});
    nums.forEach(function(n){io.observe(n);});
  }else{nums.forEach(run);}
  // Reloj en vivo.
  var clk=document.getElementById('clk');
  if(clk){
    function two(n){return(n<10?'0':'')+n;}
    function tickClock(){
      var d=new Date();
      clk.innerHTML=two(d.getHours())+':'+two(d.getMinutes())+'<span class="ss">:'+two(d.getSeconds())+'</span>';
    }
    tickClock();setInterval(tickClock,1000);
  }
})();
</script>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'bento',
  title: 'Bento Grid (2022) — Iván Santander',
  render(p) {
    const colors = ['a', 'g', 'o', 'p'];
    const cases = p.cases.map(c => `        <div class="cc">${thumb(c.media)}<div class="ci">
          <h3>${esc(c.name)}</h3><p class="meta">${esc(c.meta)}</p><p>${esc(c.description)}</p>
          <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</p>${c.link ? `
          <a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &rarr;</a>` : ''}
        </div></div>`).join('\n');

    const stats = p.numbers.map((n, i) => {
      const parts = splitNum(n.value);
      const inner = parts
        ? `<b data-n="${parts.n}" data-pre="${esc(parts.pre)}" data-suf="${esc(parts.suf)}" data-grp="${parts.raw.includes(',') || parts.raw.includes('.') ? '1' : '0'}">${esc(parts.pre)}0${esc(parts.suf)}</b>`
        : `<b>${esc(n.value)}</b>`;
      return `    <div class="tile s1 stat ${colors[i % 4]}">${inner}<span>${esc(n.label)}</span></div>`;
    }).join('\n');

    return STYLE +
`<div class="wrap">
  <div class="grid">

    <div class="tile s2 profile">
      <p class="eyebrow">${esc(p.profile.roleShort)}</p>
      <h1>${esc(p.profile.name)}</h1>
      <p class="lead">${esc(p.profile.lead)}</p>
      <nav class="nav"><a href="#trabajo">Trabajo</a><a href="#sobre">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#contacto">Contacto</a></nav>
      <p><a class="btn" href="#trabajo">Ver mi trabajo</a><a class="btn alt" href="#contacto">Hablemos</a></p>
    </div>
${stats}

    <div class="tile s4" id="trabajo">
      <h2 class="htitle">${esc(p.copy.casesTitle)}</h2>
      <p class="sub">${esc(p.copy.casesIntro)}</p>
      <div class="cases">
${cases}
      </div>
    </div>

    <div class="tile s2" id="sobre">
      <h2 class="htitle">${esc(p.copy.aboutHeading)}</h2>
      <div class="facts">
${p.facts.map(f => `        <div class="fact"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('\n')}
      </div>
      <h3 style="font-size:.95rem;margin-bottom:6px">${esc(p.copy.experienceTitle)}</h3>
      <ul class="exp">
${p.experience.map(j => `        <li><span class="r">${esc(j.org)}</span> <span class="t">${esc(j.period)} &middot; ${esc(j.roles[0].title)}</span></li>`).join('\n')}
      </ul>
    </div>

    <div class="tile s2">
      <h2 class="htitle">Cómo trabajo y lidero</h2>
      <div class="twocol">
        <div><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
        </ul></div>
        <div><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `          <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
        </ul></div>
      </div>
    </div>

    <div class="tile s2">
      <h2 class="htitle">${esc(p.copy.stackTitle)}</h2>
      <div class="stackwrap">${p.stackGroups.flatMap(g => g.items).map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
    </div>

    <div class="tile s2" id="proyectos">
      <h2 class="htitle">${esc(p.copy.projectsTitle)}</h2>
      <ul class="projs">
${p.projects.map(pr => `        <li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
      </ul>
    </div>

    <div class="tile s1 now">
      <div class="clock" id="clk">00:00<span class="ss">:00</span></div>
      <div class="nk"><span class="dot"></span>Disponible &middot; ${esc(p.profile.location)}</div>
    </div>

    <div class="tile s1 versions"><b>20 versiones</b><span>una por cada estilo de la web &rarr;</span><p style="margin-top:8px"><a href="/versions/" style="font-weight:700;text-decoration:none">Ver todas</a></p></div>

    <div class="tile s2">
      <h2 class="htitle">${esc(p.copy.hobbiesTitle)}</h2>
      <div class="hobs">
${p.hobbies.map(h => `        <div class="hob"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
      </div>
    </div>

    <div class="tile s4 contact" id="contacto">
      <h2>${esc(p.copy.contactHeading)}</h2>
      <p class="sub">${esc(p.copy.contactBody)}</p>
      <p><a class="btn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escríbeme en LinkedIn</a>
      <a class="btn alt" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a></p>
      <p class="loc">${esc(p.profile.location)}</p>
    </div>
  </div>

  <p class="foot">Versión «Bento Grid» (~2022): una cuadrícula modular de cajas redondeadas de distinto tamaño, cada una un módulo de contenido, al estilo de los keynotes de Apple. El borde de cada mosaico se ilumina donde pasa el cursor.<br>
  Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
</div>
${SCRIPT}`;
  },
};
