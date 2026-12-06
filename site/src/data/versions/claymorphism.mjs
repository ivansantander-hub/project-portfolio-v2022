// @ts-check
/** «Claymorphism» (2022) — página única. Formas de plastilina: muy redondeadas,
 * infladas, con sombra exterior suave y luces interiores; pastel y juguetón.
 * GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
/* /versions/claymorphism/ — Claymorphism (2022). GENERADA — no editar. */
:root{--bg:#e8e4ff;--clay:#ffffff;--ink:#4b3fb0;--mut:#8b84c8;--a1:#a99bff;--a2:#8fd8c0;--a3:#ffc48f}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Baloo 2","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.55}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 90px}
a{color:#6b5ce0}
.clay,.hero,.stat,.block,.case,.fact,.num,.col,.hob{background:var(--clay);border-radius:30px;
  box-shadow:0 16px 28px rgba(120,100,220,.28),inset 6px 6px 12px rgba(255,255,255,.9),inset -6px -8px 14px rgba(120,100,220,.18)}
.hero{padding:40px 38px;text-align:center;margin-bottom:24px}
.eyebrow{text-transform:uppercase;letter-spacing:.1em;font-size:.76rem;color:var(--mut);font-weight:600}
.title{font-weight:800;font-size:clamp(2.4rem,6vw,3.6rem);color:var(--ink);margin:.06em 0}
.lead{max-width:56ch;margin:6px auto 0;color:#5a51a0}
.nav{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:22px 0 6px}
.nav a{text-decoration:none;color:var(--ink);font-weight:700;font-size:.86rem;padding:9px 18px;border-radius:18px;background:var(--a1);color:#fff;
  box-shadow:0 8px 14px rgba(140,120,230,.4),inset 3px 3px 7px rgba(255,255,255,.5),inset -3px -4px 8px rgba(90,70,200,.4)}
.hero-cta{margin-top:22px}
.btn{display:inline-block;text-decoration:none;color:#fff;font-weight:700;padding:13px 28px;margin:6px;border-radius:22px;background:var(--a2);
  box-shadow:0 10px 18px rgba(80,180,150,.4),inset 3px 3px 8px rgba(255,255,255,.6),inset -3px -5px 10px rgba(40,140,110,.4)}
.btn.alt{background:var(--a3);box-shadow:0 10px 18px rgba(230,160,90,.4),inset 3px 3px 8px rgba(255,255,255,.6),inset -3px -5px 10px rgba(200,120,50,.4)}
.btn:hover{filter:brightness(1.04)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:26px 0}
.stat{padding:22px 12px;text-align:center}
.stat b{display:block;font-weight:800;font-size:2rem;color:#6b5ce0}
.stat span{font-size:.78rem;color:var(--mut);display:block;margin-top:3px}
.block{padding:30px 32px;margin-bottom:24px}
.h{font-weight:800;font-size:1.7rem;color:var(--ink)}
.sub{color:#6a62ad;max-width:60ch;margin:4px 0 18px}
.h3{font-size:1rem;color:#6b5ce0;margin:20px 0 10px;font-weight:700}
.cases .case{display:flex;gap:22px;padding:18px;margin-bottom:16px}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:22px;box-shadow:0 10px 18px rgba(120,100,220,.3)}
.phones{display:inline-flex;gap:6px}.shot.phone{width:52px;height:108px;border-radius:14px}
.case-main h3{font-weight:700;font-size:1.3rem;color:var(--ink)}
.meta{color:var(--mut);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;margin:2px 0 8px}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.8rem;font-weight:600;padding:4px 13px;margin:3px;border-radius:14px;background:var(--bg);color:var(--ink);
  box-shadow:inset 3px 3px 6px rgba(120,100,220,.2),inset -3px -3px 6px rgba(255,255,255,.9)}
.visit{text-decoration:none;font-weight:700}
.facts{display:flex;flex-wrap:wrap;gap:14px;margin:4px 0 10px}
.fact{padding:12px 18px;border-radius:20px}
.fact .k{display:block;color:var(--mut);font-size:.68rem;text-transform:uppercase;letter-spacing:.06em}
.fact .v{font-weight:700;color:var(--ink)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.num{padding:18px;border-radius:24px;text-align:center}.num b{display:block;font-weight:800;font-size:1.8rem;color:#6b5ce0}.num span{font-size:.72rem;color:var(--mut)}
.exp{list-style:none}.exp li{padding:10px 0;border-top:2px solid rgba(140,120,230,.14)}.exp li:first-child{border-top:0}
.exp .r{font-weight:700;color:var(--ink)}.exp .t{color:#7a72bb}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.col{padding:20px;border-radius:24px}.cols h4{color:#6b5ce0;margin-bottom:8px;font-weight:700}
.cols li{list-style:none;margin-bottom:9px;color:#6a62ad}.cols li b{color:var(--ink)}
.gk{color:var(--mut);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;margin:10px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px}
.hob{padding:18px;border-radius:24px}.hob .hk{font-weight:700;color:var(--ink)}.hob .hv{color:#7a72bb;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:2px solid rgba(140,120,230,.14)}.projs li:first-child{border-top:0}
.projs b{color:var(--ink)}.projs .t{color:#7a72bb}
.btns{margin-top:6px}.loc{color:var(--mut);margin-top:14px}
.foot{color:var(--mut);font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'claymorphism',
  title: 'Claymorphism (2022) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Claymorphism» (2022): todo parece de plastilina —muy redondeado, inflado, con sombra exterior suave y luces interiores— en tonos pastel y con aire juguetón.',
    });
  },
};
