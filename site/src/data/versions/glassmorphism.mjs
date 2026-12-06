// @ts-check
/** «Glassmorphism» (2020) — página única. Tarjetas de vidrio esmerilado
 * (backdrop-blur) translúcidas sobre un fondo de degradado vivo con manchas de
 * color desenfocadas. GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/glassmorphism/ — Glassmorphism (2020). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter","Helvetica Neue",Arial,sans-serif;color:#fff;line-height:1.6;min-height:100vh;
  background:linear-gradient(135deg,#6a2cff 0%,#b13bff 35%,#ff4d8d 70%,#ff8a3c 100%) fixed}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(420px 420px at 15% 20%,rgba(0,255,220,.5),transparent 60%),
             radial-gradient(380px 380px at 85% 30%,rgba(90,120,255,.55),transparent 60%),
             radial-gradient(460px 460px at 70% 90%,rgba(255,220,80,.4),transparent 60%);filter:blur(12px)}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 90px}
a{color:#fff}
.glassX,.hero,.stat,.block,.case,.fact,.num,.col,.hob{background:rgba(255,255,255,.14);
  -webkit-backdrop-filter:blur(16px) saturate(1.3);backdrop-filter:blur(16px) saturate(1.3);
  border:1px solid rgba(255,255,255,.3);border-radius:18px;box-shadow:0 8px 30px rgba(20,0,60,.2)}
.hero{padding:40px 36px;text-align:center;margin-bottom:24px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.74rem;opacity:.85}
.title{font-weight:700;font-size:clamp(2.4rem,6vw,3.6rem);letter-spacing:-.01em;margin:.08em 0}
.lead{max-width:58ch;margin:8px auto 0;opacity:.94}
.nav{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:22px 0 6px}
.nav a{text-decoration:none;color:#fff;font-weight:600;font-size:.86rem;padding:8px 16px;border-radius:14px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3)}
.nav a:hover{background:rgba(255,255,255,.28)}
.hero-cta{margin-top:20px}
.btn{display:inline-block;text-decoration:none;color:#fff;font-weight:600;padding:12px 26px;margin:6px;border-radius:16px;background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.45);box-shadow:0 6px 18px rgba(20,0,60,.25)}
.btn:hover{background:rgba(255,255,255,.34)}
.btn.alt{background:rgba(255,255,255,.1)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:24px 0}
.stat{padding:18px 10px;text-align:center}
.stat b{display:block;font-weight:700;font-size:2rem}.stat span{font-size:.76rem;opacity:.82;display:block;margin-top:3px}
.block{padding:28px 30px;margin-bottom:24px}
.h{font-weight:700;font-size:1.7rem}
.sub{opacity:.9;max-width:60ch;margin:4px 0 18px}
.h3{font-size:.95rem;text-transform:uppercase;letter-spacing:.06em;opacity:.9;margin:20px 0 10px;font-weight:600}
.cases .case{display:flex;gap:20px;padding:16px;margin-bottom:14px}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:12px;border:1px solid rgba(255,255,255,.4)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-weight:700;font-size:1.3rem}
.meta{opacity:.75;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;padding:3px 11px;margin:3px;border-radius:12px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.35)}
.visit{text-decoration:none;font-weight:600;border-bottom:1px solid rgba(255,255,255,.6)}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:4px 0 10px}
.fact{padding:10px 15px}
.fact .k{display:block;opacity:.75;font-size:.68rem;text-transform:uppercase;letter-spacing:.07em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.num{padding:16px;text-align:center}.num b{display:block;font-weight:700;font-size:1.8rem}.num span{font-size:.72rem;opacity:.8}
.exp{list-style:none}.exp li{padding:10px 0;border-top:1px solid rgba(255,255,255,.18)}.exp li:first-child{border-top:0}
.exp .r{font-weight:600}.exp .t{opacity:.82}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.col{padding:16px 18px}.cols h4{margin-bottom:8px;font-weight:600}
.cols li{list-style:none;margin-bottom:9px;opacity:.92}.cols li b{opacity:1}
.gk{opacity:.78;font-size:.7rem;text-transform:uppercase;letter-spacing:.07em;margin:10px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:8px}
.hob{padding:16px}.hob .hk{font-weight:600}.hob .hv{opacity:.82;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:1px solid rgba(255,255,255,.18)}.projs li:first-child{border-top:0}
.projs .t{opacity:.8}
.btns{margin-top:6px}.loc{opacity:.78;margin-top:12px}
.foot{opacity:.85;font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'glassmorphism',
  title: 'Glassmorphism (2020) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Glassmorphism» (2020): tarjetas de vidrio esmerilado translúcidas (desenfoque de fondo) sobre un degradado vivo con manchas de color, con bordes claros y sensación de profundidad.',
    });
  },
};
