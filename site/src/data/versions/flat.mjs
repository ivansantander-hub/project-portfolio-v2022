// @ts-check
/**
 * «Flat Design» (iOS 7, 2013) — página única.
 * Sin sombras ni degradados: colores planos y vivos, tipografía fina, mucho
 * espacio en blanco, iconografía simple. GENERADA desde src/data/portfolio.mjs.
 * Fuente: Apple estrenó el look flat con iOS 7 en 2013.
 */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;400;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/flat/ — Flat Design (iOS 7, 2013). GENERADA — no editar a mano. */
:root{--blue:#007aff;--green:#4cd964;--red:#ff3b30;--orange:#ff9500;--teal:#5ac8fa;--purple:#5856d6;--pink:#ff2d55;--ink:#1c1c1e;--mut:#8e8e93}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter","Helvetica Neue",Helvetica,Arial,sans-serif;color:var(--ink);background:#fff;line-height:1.55;-webkit-font-smoothing:antialiased}
.wrap{max-width:900px;margin:0 auto;padding:0 24px 80px}
a{color:var(--blue)}
.hero{padding:70px 0 20px;text-align:center}
.eyebrow{color:var(--mut);text-transform:uppercase;letter-spacing:.12em;font-size:.78rem}
.title{font-weight:200;font-size:clamp(3rem,9vw,5rem);letter-spacing:-.02em;margin:.1em 0}
.lead{color:#48484a;max-width:56ch;margin:10px auto 0;font-size:1.15rem}
.nav{display:flex;gap:26px;justify-content:center;margin:22px 0 6px}
.nav a{text-decoration:none;color:var(--blue);font-weight:600}
.hero-cta{margin-top:18px}
.btn{display:inline-block;text-decoration:none;color:#fff;background:var(--blue);font-weight:600;padding:12px 26px;margin:5px;border-radius:9px}
.btn.alt{background:var(--green)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:40px 0;text-align:center}
.stat{padding:18px 8px;border-left:1px solid #eee}
.stat:first-child{border-left:0}
.stat b{display:block;font-weight:200;font-size:2.4rem;color:var(--blue)}
.stat span{color:var(--mut);font-size:.8rem;display:block;margin-top:2px}
.block{padding:30px 0;border-top:1px solid #eee}
.h{font-weight:700;font-size:1.8rem;letter-spacing:-.01em;margin-bottom:4px}
.sub{color:#636366;max-width:60ch;margin-bottom:16px}
.h3{font-size:1.05rem;color:var(--blue);margin:18px 0 8px;font-weight:700}
.cases .case{display:flex;gap:22px;padding:20px 0;border-top:1px solid #f0f0f0}
.cases .case:first-child{border-top:0}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:10px}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-size:1.35rem;font-weight:700}
.meta{color:var(--mut);font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;margin:2px 0 8px}
.tags{margin-top:8px}
.tag{display:inline-block;color:var(--blue);background:#eef6ff;font-size:.8rem;padding:2px 10px;border-radius:20px;margin:2px}
.visit{text-decoration:none;font-weight:600}
.facts{display:flex;flex-wrap:wrap;gap:20px;margin:6px 0 10px}
.fact .k{display:block;color:var(--mut);font-size:.7rem;text-transform:uppercase;letter-spacing:.08em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;text-align:center}
.num b{display:block;font-weight:200;font-size:2.2rem;color:var(--green)}
.num span{color:var(--mut);font-size:.78rem}
.exp{list-style:none}.exp li{padding:7px 0;border-top:1px solid #f3f3f3}.exp li:first-child{border-top:0}
.exp .r{font-weight:700}.exp .t{color:#636366}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.cols h4{color:var(--orange);margin-bottom:6px;font-weight:700}
.cols li{list-style:none;margin-bottom:8px;color:#48484a}.cols li b{color:var(--ink)}
.gk{color:var(--mut);font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;margin:8px 0 4px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px}
.hob .hk{font-weight:700;color:var(--purple)}.hob .hv{color:#636366;font-size:.95rem}
.projs{list-style:none}.projs li{padding:9px 0;border-top:1px solid #f3f3f3}.projs li:first-child{border-top:0}
.projs .t{color:var(--mut)}
.btns{margin-top:6px}
.loc{color:var(--mut);margin-top:12px}
.foot{border-top:1px solid #eee;margin-top:30px;padding-top:18px;color:#8e8e93;font-size:.85rem;line-height:1.7}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'flat',
  title: 'Flat Design (2013) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Flat Design» — el look plano que Apple estrenó con iOS 7 en 2013: sin sombras ni degradados, colores vivos, tipografía fina y mucho espacio en blanco. Lo contrario del esqueumorfismo anterior.',
    });
  },
};
