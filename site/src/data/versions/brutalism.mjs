// @ts-check
/**
 * «Brutalismo web» (~2014) — página única, bespoke.
 *
 * El brutalismo expone la estructura y rechaza el pulido comercial. Markup
 * semántico crudo (encabezados, <dl>, <table>, listas), tipografía de sistema y
 * monoespacio, alto contraste. Interacción estrella muy del estilo: un botón que
 * DESNUDA la página a HTML sin estilos (browser defaults) y la vuelve a vestir —
 * la estructura al desnudo. Además, una lectura de sistema en vivo (reloj,
 * tamaño de ventana, contador de visitas real). GENERADA desde portfolio.mjs.
 */

const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'brutalism',
  title: 'Brutalismo web (2014) — Iván Santander',
  render(p) {
    const caseRows = p.cases.map(c => `      <tr>
        <td><img src="${esc(c.media.images[0].src)}" alt="${esc(c.media.images[0].alt)}" width="80" loading="lazy"></td>
        <th scope="row">${esc(c.name)}</th>
        <td>${esc(c.description)}</td>
        <td>${esc(c.stack.join(', '))}</td>
        <td>${c.link ? `<a href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)}</a>` : '—'}</td>
      </tr>`).join('\n');

    return `${STYLE}
<div class="doc" id="doc">
  <header>
    <p class="eyebrow">[ PORTAFOLIO · DOCUMENTO HTML · ${esc(p.profile.roleShort).toUpperCase()} ]</p>
    <h1>${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
    <nav>
      <a href="#trabajo">TRABAJO</a> |
      <a href="#sobre">SOBRE MÍ</a> |
      <a href="#proyectos">PROYECTOS</a> |
      <a href="#contacto">CONTACTO</a> |
      <a href="/versions/">VERSIONS</a>
    </nav>
    <p class="sys" id="sys">[ sistema: --:-- · ventana: ---×--- · visita n.º - ]</p>
    <p><button id="strip" class="strip">▸ DESNUDAR: ver el HTML crudo, sin estilos</button></p>
    <hr>
  </header>

  <section id="trabajo">
    <h2>TRABAJO EN EMPRESA</h2>
    <p>${esc(p.copy.casesIntro)}</p>
    <table>
      <thead><tr><th>#</th><th>Proyecto</th><th>Qué es</th><th>Stack</th><th>Enlace</th></tr></thead>
      <tbody>
${caseRows}
      </tbody>
    </table>
  </section>

  <hr>
  <section id="sobre">
    <h2>SOBRE MÍ</h2>
    <p class="lead">${esc(p.copy.aboutLead)}</p>
    <dl class="facts">
${p.facts.map(f => `      <dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join('\n')}
    </dl>

    <h3>EN NÚMEROS</h3>
    <ul>
${p.numbers.map(n => `      <li><b>${esc(n.value)}</b> — ${esc(n.label)}</li>`).join('\n')}
    </ul>

    <h3>TRAYECTORIA</h3>
    <dl>
${p.experience.map(j => `      <dt>${esc(j.org)} (${esc(j.period)})</dt><dd>${esc(j.roles[0].title)} ${esc(j.roles[0].desc)}</dd>`).join('\n')}
    </dl>

    <h3>CÓMO TRABAJO</h3>
    <ul>
${p.waysOfWorking.map(w => `      <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
    </ul>
    <h3>CÓMO LIDERO</h3>
    <ul>
${p.leadership.map(w => `      <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
    </ul>

    <h3>STACK</h3>
    <p class="stack">${p.stackGroups.map(g => `<b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}`).join(' &nbsp;//&nbsp; ')}</p>

    <h3>FUERA DEL TRABAJO</h3>
    <ul>
${p.hobbies.map(h => `      <li><b>${esc(h.title)}:</b> ${esc(h.desc)}</li>`).join('\n')}
    </ul>
  </section>

  <hr>
  <section id="proyectos">
    <h2>PROYECTOS PROPIOS</h2>
    <p>${esc(p.copy.projectsIntro)}</p>
    <ol>
${p.projects.map(pr => `      <li><b>${esc(pr.title)}</b> — ${esc(pr.note)}</li>`).join('\n')}
    </ol>
  </section>

  <hr>
  <section id="contacto">
    <h2>CONTACTO</h2>
    <p>${esc(p.copy.contactBody)}</p>
    <ul>
      <li><a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      <li><a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
    </ul>
    <p>${esc(p.profile.location)}</p>
  </section>

  <hr>
  <footer>
    <p>VERSIÓN «BRUTALISMO WEB» (~2014). Crudo y directo, estructura expuesta, alto contraste, tipografía de sistema y monoespacio. Una reacción contra el pulido de la web comercial. Pulsa DESNUDAR para ver que debajo solo hay HTML.</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> · Sitio actual: <a href="/">ivansantander.com</a></p>
  </footer>
</div>

<script>
(function(){
  // Lectura de sistema en vivo + contador de visitas real.
  var visits;
  try{ visits=(parseInt(localStorage.getItem('bru-v')||'0',10)||0)+1; localStorage.setItem('bru-v',String(visits)); }catch(e){ visits=1; }
  var sys=document.getElementById('sys');
  function readout(){ var d=new Date(),t=(d.getHours()<10?'0':'')+d.getHours()+':'+(d.getMinutes()<10?'0':'')+d.getMinutes();
    if(sys) sys.textContent='[ sistema: '+t+' · ventana: '+window.innerWidth+'×'+window.innerHeight+' · visita n.º '+visits+' ]'; }
  readout(); setInterval(readout,1000); window.addEventListener('resize',readout);

  // DESNUDAR: quita todos los estilos (HTML crudo) y los devuelve.
  var doc=document.getElementById('doc'),btn=document.getElementById('strip');
  btn.addEventListener('click',function(){
    var raw=doc.classList.toggle('raw');
    btn.textContent = raw ? '◂ VESTIR DE NUEVO: devolver los estilos' : '▸ DESNUDAR: ver el HTML crudo, sin estilos';
  });
})();
</script>`;
  },
};

/* ── Estilo ────────────────────────────────────────────────────────────────── */

const STYLE = `<style>
/* /versions/brutalism/ — Brutalismo web (~2014). GENERADA — no editar.
   La clase .raw desnuda todo a HTML crudo con all:revert. */
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:#fff;color:#000}
.doc{font-family:"Times New Roman",Georgia,serif;font-size:19px;line-height:1.45;max-width:900px;margin:0 auto;padding:24px 22px 80px}
.doc.raw, .doc.raw *{all:revert !important}
.doc.raw img{max-width:260px !important}
.doc a{color:#0000ee}
.doc a:visited{color:#551a8b}
.doc a:hover{background:#000;color:#fff}
.doc .eyebrow{font-family:ui-monospace,"Courier New",monospace;font-size:.78rem;text-transform:uppercase;letter-spacing:.02em;margin:0}
.doc h1{font-weight:700;font-size:clamp(2.6rem,9vw,5rem);line-height:.95;margin:4px 0 6px}
.doc .lead{max-width:62ch;margin:0 0 10px}
.doc nav{font-family:ui-monospace,monospace;font-size:.9rem;margin:8px 0}
.doc nav a{text-decoration:none;border:2px solid #000;padding:3px 8px;color:#000}
.doc nav a:hover{background:#000;color:#fff}
.doc .sys{font-family:ui-monospace,monospace;font-size:.82rem;color:#000;background:#f0f0f0;border:2px solid #000;padding:5px 10px;display:inline-block;margin:10px 0}
.strip{font-family:ui-monospace,monospace;font-size:.95rem;font-weight:700;cursor:pointer;background:#000;color:#fff;border:3px solid #000;padding:9px 16px}
.strip:hover{background:#e5231b;border-color:#e5231b}
.doc hr{border:0;border-top:4px solid #000;margin:26px 0}
.doc h2{font-weight:700;font-size:2rem;text-transform:uppercase;text-decoration:underline;text-underline-offset:5px;margin:0 0 10px}
.doc h3{font-family:ui-monospace,monospace;font-size:1rem;text-transform:uppercase;margin:20px 0 8px;border-bottom:2px solid #000;display:inline-block}
.doc table{border-collapse:collapse;width:100%;margin:12px 0;border:3px solid #000}
.doc th,.doc td{border:2px solid #000;padding:8px 10px;text-align:left;vertical-align:top;font-size:.92rem}
.doc thead th{background:#000;color:#fff;font-family:ui-monospace,monospace;text-transform:uppercase;font-size:.78rem}
.doc tbody th{font-weight:700;font-size:1rem}
.doc td img{display:block;border:2px solid #000;filter:grayscale(.3) contrast(1.05)}
.doc dl{margin:10px 0}
.doc dl.facts{display:grid;grid-template-columns:max-content 1fr;gap:2px 16px}
.doc dt{font-weight:700}
.doc dd{margin:0 0 8px}
.doc dl.facts dd{margin:0}
.doc ul,.doc ol{margin:8px 0 8px 1.4em}
.doc li{margin-bottom:7px}
.doc .stack{font-family:ui-monospace,monospace;font-size:.86rem;line-height:1.7}
.doc footer{font-family:ui-monospace,monospace;font-size:.8rem;line-height:1.6}
@media (max-width:640px){.doc table,.doc thead,.doc tbody,.doc tr,.doc th,.doc td{display:block}.doc thead{display:none}.doc td img{width:120px}}
</style>`;
