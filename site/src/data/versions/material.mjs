// @ts-check
/**
 * «Material Design» (Google, 2014) — página única.
 * Metáfora del papel: tarjetas con elevación (sombras), barra de app de color,
 * botón de acción flotante (FAB), tipografía Roboto, color primario + acento.
 * GENERADA desde src/data/portfolio.mjs. Fuente: Google presentó Material en
 * Google I/O 2014.
 */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
/* /versions/material/ — Material Design (2014). GENERADA — no editar a mano. */
:root{--primary:#3f51b5;--primary-d:#303f9f;--accent:#ff4081;--ink:#212121;--mut:#757575;--bg:#fafafa}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Roboto","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.6}
.wrap{max-width:960px;margin:0 auto;padding:0 0 90px}
a{color:var(--primary)}
.hero{background:var(--primary);color:#fff;padding:34px 28px 30px;box-shadow:0 2px 6px rgba(0,0,0,.3)}
.eyebrow{opacity:.8;text-transform:uppercase;letter-spacing:.1em;font-size:.76rem}
.title{font-weight:300;font-size:clamp(2.4rem,6vw,3.6rem);letter-spacing:-.01em}
.lead{opacity:.92;max-width:60ch;margin-top:8px;font-weight:300;font-size:1.1rem}
.nav{display:flex;gap:22px;margin:16px 0 4px;flex-wrap:wrap}
.nav a{color:#fff;opacity:.9;text-decoration:none;text-transform:uppercase;font-size:.82rem;font-weight:500;letter-spacing:.04em}
.hero-cta{margin-top:16px}
.btn{display:inline-block;text-decoration:none;color:#fff;background:var(--accent);font-weight:500;text-transform:uppercase;font-size:.84rem;letter-spacing:.04em;padding:10px 22px;border-radius:3px;margin:5px 8px 5px 0;box-shadow:0 2px 3px rgba(0,0,0,.25)}
.btn.alt{background:#fff;color:var(--primary)}
.btn:hover{box-shadow:0 4px 8px rgba(0,0,0,.3)}
.cont{padding:0 20px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:-24px 20px 10px;position:relative;z-index:2}
.stat{background:#fff;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.2),0 1px 2px rgba(0,0,0,.12);padding:18px 10px;text-align:center}
.stat b{display:block;font-weight:300;font-size:2.2rem;color:var(--primary)}
.stat span{color:var(--mut);font-size:.78rem;display:block;margin-top:3px}
.block{margin:14px 20px;background:#fff;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.18),0 1px 2px rgba(0,0,0,.1);padding:24px 26px}
.h{font-weight:500;font-size:1.6rem;color:var(--primary)}
.sub{color:var(--mut);max-width:62ch;margin:4px 0 16px}
.h3{font-size:1rem;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;margin:18px 0 8px;font-weight:500}
.cases .case{display:flex;gap:20px;padding:18px 0;border-bottom:1px solid #eee}
.cases .case:last-child{border-bottom:0}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-size:1.3rem;font-weight:500}
.meta{color:var(--mut);font-size:.74rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 7px}
.tags{margin-top:8px}
.tag{display:inline-block;background:#e8eaf6;color:var(--primary-d);font-size:.8rem;padding:3px 10px;border-radius:14px;margin:2px}
.visit{text-decoration:none;font-weight:500;text-transform:uppercase;font-size:.82rem}
.facts{display:flex;flex-wrap:wrap;gap:22px;margin:4px 0 8px}
.fact .k{display:block;color:var(--mut);font-size:.7rem;text-transform:uppercase;letter-spacing:.07em}
.fact .v{font-weight:500}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;text-align:center}
.num b{display:block;font-weight:300;font-size:2.1rem;color:var(--primary)}
.num span{color:var(--mut);font-size:.76rem}
.exp{list-style:none}.exp li{padding:8px 0;border-bottom:1px solid #f0f0f0}.exp li:last-child{border-bottom:0}
.exp .r{font-weight:500}.exp .t{color:var(--mut)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.cols h4{color:var(--primary);margin-bottom:6px;font-weight:500}
.cols li{list-style:none;margin-bottom:8px;color:#424242}.cols li b{color:var(--ink)}
.gk{color:var(--mut);font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:8px 0 4px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:8px}
.hob{background:#f5f5f5;border-radius:4px;padding:12px}
.hob .hk{font-weight:500;color:var(--primary)}.hob .hv{color:var(--mut);font-size:.92rem}
.projs{list-style:none}.projs li{padding:9px 0;border-bottom:1px solid #f0f0f0}.projs li:last-child{border-bottom:0}
.projs .t{color:var(--mut)}
.loc{color:var(--mut);margin-top:10px}
.foot{margin:14px 20px 0;color:var(--mut);font-size:.85rem;line-height:1.7;padding:0 6px}
.foot a{color:var(--primary)}
.fab{position:fixed;right:24px;bottom:24px;width:56px;height:56px;border-radius:50%;background:var(--accent);color:#fff;
  display:flex;align-items:center;justify-content:center;font-size:24px;text-decoration:none;box-shadow:0 4px 10px rgba(0,0,0,.35);z-index:10}
.fab:hover{box-shadow:0 6px 16px rgba(0,0,0,.4)}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'material',
  title: 'Material Design (2014) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Material Design» — el sistema de Google presentado en Google I/O 2014: metáfora del papel con tarjetas y elevación (sombras), color primario y de acento, botón de acción flotante (FAB) y tipografía Roboto.',
    }) + `<a class="fab" href="${encodeURI(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" title="Escríbeme">&#9993;</a>`;
  },
};
