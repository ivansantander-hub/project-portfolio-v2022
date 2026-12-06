// @ts-check
/**
 * «Minimalismo» (~2015) — página única, bespoke y editorial.
 *
 * Contención máxima: una columna, mucho aire, tipografía fina, casi sin color.
 * Interacción estrella sutil pero real (fiel al estilo, sin adornos): una barra
 * de progreso de lectura, un índice que resalta la sección activa al hacer
 * scroll y fotos en escala de grises que se colorean al pasar el ratón.
 * GENERADA desde src/data/portfolio.mjs.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  const im = m.kind === 'phones' ? m.images[1] : m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`;
}

const SECS = [
  { id: 'trabajo', n: '01', label: 'Trabajo' },
  { id: 'sobre', n: '02', label: 'Sobre mí' },
  { id: 'proyectos', n: '03', label: 'Proyectos' },
  { id: 'contacto', n: '04', label: 'Contacto' },
];

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'minimalism',
  title: 'Minimalismo (2015) — Iván Santander',
  render(p) {
    const index = SECS.map(s => `<a href="#${s.id}" data-idx="${s.id}"><span class="i-n">${s.n}</span> ${s.label}</a>`).join('');
    const cases = p.cases.map(c => `
      <article class="case">
        <div class="case-fig">${shotImg(c.media)}</div>
        <div class="case-txt">
          <h3>${esc(c.name)}</h3>
          <p class="meta">${esc(c.meta)}</p>
          <p>${esc(c.description)}</p>
          <p class="tags">${c.stack.map(s => esc(s)).join(' · ')}</p>
          ${c.link ? `<a class="more" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a>` : ''}
        </div>
      </article>`).join('\n');

    return `${STYLE}
<div class="progress" id="prog"></div>
<nav class="index"><div class="index-in">${index}</div></nav>

<main class="wrap">
  <header class="hero">
    <p class="eyebrow">${esc(p.profile.roleShort)}</p>
    <h1>${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
  </header>

  <section id="trabajo" class="block">
    <div class="num">01</div>
    <h2>${esc(p.copy.casesTitle)}</h2>
    <p class="intro">${esc(p.copy.casesIntro)}</p>
${cases}
  </section>

  <section id="sobre" class="block">
    <div class="num">02</div>
    <h2>${esc(p.copy.aboutHeading)}</h2>
    <p class="intro">${esc(p.copy.aboutLead)}</p>
    <dl class="facts">${p.facts.map(f => `<dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join('')}</dl>
    <h4>En números</h4>
    <dl class="facts">${p.numbers.map(n => `<dt>${esc(n.value)}</dt><dd>${esc(n.label)}</dd>`).join('')}</dl>
    <h4>Trayectoria</h4>
    <dl class="exp">${p.experience.map(j => `<dt>${esc(j.org)} <span>${esc(j.period)}</span></dt><dd>${esc(j.roles[0].title)} ${esc(j.roles[0].desc)}</dd>`).join('')}</dl>
    <h4>Cómo trabajo</h4>
    <ul>${p.waysOfWorking.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
    <h4>Cómo lidero</h4>
    <ul>${p.leadership.map(w => `<li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('')}</ul>
    <h4>Stack</h4>
    <p class="stack">${p.stackGroups.flatMap(g => g.items).join(' · ')}</p>
    <h4>Fuera del trabajo</h4>
    <ul>${p.hobbies.map(h => `<li><b>${esc(h.title)}</b> ${esc(h.desc)}</li>`).join('')}</ul>
  </section>

  <section id="proyectos" class="block">
    <div class="num">03</div>
    <h2>${esc(p.copy.projectsTitle)}</h2>
    <p class="intro">${esc(p.copy.projectsIntro)}</p>
    <ol class="projs">${p.projects.map(pr => `<li><b>${esc(pr.title)}</b> <span>${esc(pr.note)}</span></li>`).join('')}</ol>
  </section>

  <section id="contacto" class="block">
    <div class="num">04</div>
    <h2>${esc(p.copy.contactHeading)}</h2>
    <p class="intro">${esc(p.copy.contactBody)}</p>
    <p class="links">
      <a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
    </p>
    <p class="loc">${esc(p.profile.location)}</p>
  </section>

  <footer class="foot">
    <p>Versión «Minimalismo» (~2015): mucho espacio en blanco, tipografía fina, casi sin color y máxima contención. Menos, pero mejor.</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></p>
  </footer>
</main>

<script>
(function(){
  // Barra de progreso de lectura.
  var prog=document.getElementById('prog');
  function onScroll(){ var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    prog.style.transform='scaleX('+(max>0?(h.scrollTop||document.body.scrollTop)/max:0)+')'; }
  document.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // Índice que resalta la sección activa.
  var links={}; [].slice.call(document.querySelectorAll('.index a')).forEach(function(a){links[a.getAttribute('data-idx')]=a;});
  if('IntersectionObserver' in window){
    var obs=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){
      Object.values(links).forEach(function(x){x.classList.remove('on');}); var a=links[e.target.id]; if(a)a.classList.add('on'); } });},
      {rootMargin:'-40% 0px -55% 0px'});
    ['trabajo','sobre','proyectos','contacto'].forEach(function(id){var el=document.getElementById(id); if(el)obs.observe(el);});
  }
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500&display=swap" rel="stylesheet">
<style>
/* /versions/minimalism/ — Minimalismo (~2015). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:"Inter","Helvetica Neue",Arial,sans-serif;color:#111;background:#fff;line-height:1.75;font-weight:300;-webkit-font-smoothing:antialiased}
a{color:#111}
.progress{position:fixed;top:0;left:0;height:2px;width:100%;background:#111;transform:scaleX(0);transform-origin:0 50%;z-index:50;transition:transform .05s linear}
.index{position:fixed;top:0;right:0;height:100vh;display:flex;align-items:center;padding-right:38px;z-index:20;pointer-events:none}
.index-in{display:flex;flex-direction:column;gap:14px;pointer-events:auto}
.index a{text-decoration:none;color:#c8c8c8;font-size:12px;letter-spacing:.08em;text-transform:uppercase;transition:color .25s;display:flex;align-items:center;gap:8px}
.index a .i-n{font-variant-numeric:tabular-nums;color:#ddd}
.index a.on,.index a:hover{color:#111}
.index a.on .i-n{color:#111}
.wrap{max-width:680px;margin:0 auto;padding:0 28px 160px}
.hero{padding:160px 0 60px}
.eyebrow{text-transform:uppercase;letter-spacing:.28em;font-size:.68rem;color:#999}
h1{font-weight:200;font-size:clamp(2.8rem,8vw,4.4rem);letter-spacing:-.015em;margin:.25em 0 .35em;line-height:1.02}
.lead{color:#555;max-width:48ch;font-size:1.15rem}
.block{padding:90px 0 0;position:relative}
.num{font-variant-numeric:tabular-nums;color:#ccc;font-size:.8rem;letter-spacing:.2em;margin-bottom:10px}
h2{font-weight:300;font-size:2rem;letter-spacing:-.01em;margin-bottom:6px}
.intro{color:#777;max-width:52ch;margin-bottom:40px}
h4{font-weight:400;font-size:.72rem;text-transform:uppercase;letter-spacing:.2em;color:#999;margin:44px 0 16px}
.case{display:grid;grid-template-columns:200px 1fr;gap:36px;padding:40px 0;border-top:1px solid #eee;align-items:start}
.case:first-of-type{border-top:0;padding-top:0}
.case-fig{overflow:hidden}
.shot{width:100%;height:auto;display:block;filter:grayscale(1) contrast(.98);transition:filter .5s ease}
.shot:hover{filter:grayscale(0) contrast(1)}
.case-txt h3{font-weight:400;font-size:1.3rem}
.meta{color:#999;font-size:.68rem;text-transform:uppercase;letter-spacing:.14em;margin:3px 0 12px}
.case-txt p{color:#555}
.tags{color:#999;font-size:.84rem;margin-top:12px}
.more{display:inline-block;margin-top:14px;font-size:.85rem;border-bottom:1px solid #111;text-decoration:none}
.facts{display:grid;grid-template-columns:max-content 1fr;gap:10px 34px;margin-bottom:12px}
.facts dt{font-weight:400}.facts dd{color:#666}
.exp{display:block}.exp dt{font-weight:500;margin-top:16px}.exp dt span{color:#999;font-weight:300;font-size:.9rem}.exp dd{color:#666}
ul{list-style:none}ul li{padding:10px 0;border-top:1px solid #f0f0f0;color:#555}ul li:first-child{border-top:0}ul li b{color:#111;font-weight:500}
.stack{color:#666;line-height:2}
.projs{list-style:none;counter-reset:p}.projs li{padding:14px 0;border-top:1px solid #f0f0f0;color:#555}.projs li:first-child{border-top:0}.projs li b{color:#111;font-weight:500}.projs li span{color:#999}
.links a{margin-right:28px;border-bottom:1px solid #111;text-decoration:none}
.loc{color:#999;margin-top:28px;font-size:.9rem}
.foot{margin-top:120px;padding-top:30px;border-top:1px solid #eee;color:#999;font-size:.8rem;line-height:1.9}
@media (max-width:1040px){.index{display:none}}
@media (max-width:640px){.case{grid-template-columns:1fr;gap:16px}.hero{padding:110px 0 40px}}
</style>`;
