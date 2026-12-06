// @ts-check
/**
 * Cuerpo semántico compartido para las versiones MODERNAS de una sola página
 * (Flat 2013 en adelante). Clases genéricas y temáticas; cada estilo aporta solo
 * su `<style>`. El contenido sale de `portfolio` (fuente única). Las versiones
 * de la era pre-2010 NO usan esto: son multipágina y con markup propio.
 */

export const esc = (/** @type {string} */ s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function shotImg(/** @type {import('../portfolio.types.d.ts').CaseMedia} */ m) {
  if (m.kind === 'phones') {
    return `<span class="phones">` + m.images.map(im =>
      `<img class="shot phone" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`).join('') + `</span>`;
  }
  const im = m.images[0];
  return `<img class="shot" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy">`;
}

/**
 * @param {import('../portfolio.types.d.ts').Portfolio} p
 * @param {{ footerNote: string }} opts
 */
export function body(p, opts) {
  const cases = p.cases.map(c => `        <article class="case">
          <div class="case-shot">${shotImg(c.media)}</div>
          <div class="case-main">
            <h3>${esc(c.name)}</h3>
            <p class="meta">${esc(c.meta)}</p>
            <p>${esc(c.description)}</p>
            <p class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</p>${c.link ? `
            <p><a class="visit" href="${esc(c.link.href)}" target="_blank" rel="noopener noreferrer">${esc(c.link.label)} &rarr;</a></p>` : ''}
          </div>
        </article>`).join('\n');

  return `<div class="wrap">

  <header class="hero" id="top">
    <p class="eyebrow">${esc(p.profile.roleShort)}</p>
    <h1 class="title">${esc(p.profile.name)}</h1>
    <p class="lead">${esc(p.profile.lead)}</p>
    <nav class="nav">
      <a href="#trabajo">Trabajo</a>
      <a href="#sobre">Sobre mí</a>
      <a href="#proyectos">Proyectos</a>
      <a href="#contacto">Contacto</a>
    </nav>
    <p class="hero-cta">
      <a class="btn" href="#trabajo">Ver mi trabajo</a>
      <a class="btn alt" href="#contacto">Hablemos</a>
    </p>
  </header>

  <section class="stats">
${p.numbers.map(n => `    <div class="stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
  </section>

  <section class="block" id="trabajo">
    <h2 class="h">${esc(p.copy.casesTitle)}</h2>
    <p class="sub">${esc(p.copy.casesIntro)}</p>
    <div class="cases">
${cases}
    </div>
  </section>

  <section class="block" id="sobre">
    <h2 class="h">${esc(p.copy.aboutHeading)}</h2>
    <p class="sub">${esc(p.copy.aboutLead)}</p>
    <div class="facts">
${p.facts.map(f => `      <div class="fact"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('\n')}
    </div>
    <h3 class="h3">${esc(p.copy.numbersTitle)}</h3>
    <div class="nums">
${p.numbers.map(n => `      <div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('\n')}
    </div>
    <h3 class="h3">${esc(p.copy.experienceTitle)}</h3>
    <ul class="exp">
${p.experience.map(j => `      <li class="job"><b>${esc(j.org)}</b> <span class="t">(${esc(j.period)})</span>` +
    j.roles.map(r => `<br><span class="r">${esc(r.title)}</span> <span class="t">${esc(r.desc)}</span>`).join('') + `</li>`).join('\n')}
    </ul>
    <h3 class="h3">Cómo trabajo y lidero</h3>
    <div class="cols">
      <div class="col"><h4>${esc(p.copy.waysTitle)}</h4><ul>
${p.waysOfWorking.map(w => `        <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
      </ul></div>
      <div class="col"><h4>${esc(p.copy.leadershipTitle)}</h4><ul>
${p.leadership.map(w => `        <li><b>${esc(w.title)}</b> ${esc(w.desc)}</li>`).join('\n')}
      </ul></div>
    </div>
    <h3 class="h3">${esc(p.copy.stackTitle)}</h3>
${p.stackGroups.map(g => `    <p class="gk">${esc(g.label)}</p>
    <div class="tags">${g.items.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>`).join('\n')}
    <h3 class="h3">${esc(p.copy.hobbiesTitle)}</h3>
    <div class="hobbies">
${p.hobbies.map(h => `      <div class="hob"><div class="hk">${esc(h.title)}</div><div class="hv">${esc(h.desc)}</div></div>`).join('\n')}
    </div>
  </section>

  <section class="block" id="proyectos">
    <h2 class="h">${esc(p.copy.projectsTitle)}</h2>
    <p class="sub">${esc(p.copy.projectsIntro)}</p>
    <ul class="projs">
${p.projects.map(pr => `      <li><b>${esc(pr.title)}</b> <span class="t">&mdash; ${esc(pr.note)}</span></li>`).join('\n')}
    </ul>
  </section>

  <section class="block" id="contacto">
    <h2 class="h">${esc(p.copy.contactHeading)}</h2>
    <p class="sub">${esc(p.copy.contactBody)}</p>
    <p class="btns">
      <a class="btn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">Escríbeme en LinkedIn</a>
      <a class="btn alt" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
    </p>
    <p class="loc">${esc(p.profile.location)}</p>
  </section>

  <footer class="foot">
    <p>${opts.footerNote}</p>
    <p>Todas las versiones: <a href="/versions/">/versions/</a> &middot; Sitio actual: <a href="/">ivansantander.com</a></p>
  </footer>

</div>`;
}
