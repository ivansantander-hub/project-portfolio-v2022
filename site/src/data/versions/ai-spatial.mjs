// @ts-check
/** «IA / Espacial» (2023) — página única. La estética spatial de visionOS: panel
 * de vidrio esmerilado flotando en un fondo oscuro con profundidad, brillos
 * suaves, esquinas muy redondeadas. GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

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
.pane,.hero,.stat,.block,.case,.fact,.num,.col,.hob{
  background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.035));
  border:1px solid rgba(255,255,255,.14);border-radius:28px;
  box-shadow:0 20px 60px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.35);-webkit-backdrop-filter:blur(26px) saturate(1.4);backdrop-filter:blur(26px) saturate(1.4)}
.hero{padding:48px 40px;text-align:center;margin-bottom:26px}
.eyebrow{text-transform:uppercase;letter-spacing:.2em;font-size:.72rem;color:#9fb0cc}
.title{font-weight:600;font-size:clamp(2.4rem,6vw,3.6rem);letter-spacing:-.01em;margin:.1em 0;
  background:linear-gradient(180deg,#ffffff,#c7d4ec);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{max-width:56ch;margin:10px auto 0;color:#c4ccdc;font-weight:300}
.nav{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:24px 0 6px}
.nav a{text-decoration:none;color:#dfe6f3;font-weight:500;font-size:.88rem;padding:9px 18px;border-radius:999px;
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}
.nav a:hover{background:rgba(255,255,255,.16)}
.hero-cta{margin-top:24px}
.btn{display:inline-block;text-decoration:none;color:#0b1020;font-weight:600;padding:13px 30px;margin:6px;border-radius:999px;
  background:linear-gradient(180deg,#ffffff,#dbe6fb);box-shadow:0 8px 24px rgba(120,160,255,.3),inset 0 1px 0 #fff}
.btn.alt{color:#eef0f6;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2)}
.btn:hover{filter:brightness(1.04)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:26px 0}
.stat{padding:20px 10px;text-align:center}
.stat b{display:block;font-weight:600;font-size:2rem;color:#fff}
.stat span{font-size:.76rem;color:#9fb0cc;display:block;margin-top:4px}
.block{padding:30px 32px;margin-bottom:26px}
.h{font-weight:600;font-size:1.7rem}
.sub{color:#aeb8ca;max-width:60ch;margin:6px 0 18px;font-weight:300}
.h3{font-size:.95rem;text-transform:uppercase;letter-spacing:.07em;color:#9cb6e0;margin:22px 0 10px;font-weight:600}
.cases .case{display:flex;gap:22px;padding:18px;margin-bottom:16px;border-radius:22px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:16px;border:1px solid rgba(255,255,255,.18)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-weight:600;font-size:1.3rem}
.meta{color:#8ea0bc;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;padding:4px 13px;margin:3px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#dfe6f3}
.visit{text-decoration:none;font-weight:600}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:4px 0 10px}
.fact{padding:11px 17px;border-radius:18px}
.fact .k{display:block;color:#8ea0bc;font-size:.68rem;text-transform:uppercase;letter-spacing:.07em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.num{padding:18px;text-align:center;border-radius:22px}.num b{display:block;font-weight:600;font-size:1.8rem;color:#fff}.num span{font-size:.72rem;color:#8ea0bc}
.exp{list-style:none}.exp li{padding:10px 0;border-top:1px solid rgba(255,255,255,.1)}.exp li:first-child{border-top:0}
.exp .r{font-weight:600}.exp .t{color:#9fb0cc}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.col{padding:18px 20px;border-radius:22px}.cols h4{margin-bottom:8px;font-weight:600;color:#9cb6e0}
.cols li{list-style:none;margin-bottom:9px;color:#c4ccdc}.cols li b{color:#fff}
.gk{color:#8ea0bc;font-size:.7rem;text-transform:uppercase;letter-spacing:.07em;margin:10px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px}
.hob{padding:18px;border-radius:22px}.hob .hk{font-weight:600}.hob .hv{color:#9fb0cc;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:1px solid rgba(255,255,255,.1)}.projs li:first-child{border-top:0}
.projs .t{color:#9fb0cc}
.btns{margin-top:6px}.loc{color:#8ea0bc;margin-top:14px}
.foot{color:#8ea0bc;font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'ai-spatial',
  title: 'IA / Espacial (2023) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «IA / Espacial» (2023): la estética spatial de visionOS —paneles de vidrio esmerilado flotando sobre un fondo oscuro con profundidad, brillos suaves y esquinas muy redondeadas—, el lenguaje de la era de la IA y la computación espacial.',
    });
  },
};
