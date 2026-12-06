// @ts-check
/** «Aurora / Mesh gradient» (~2021) — página única. Fondo oscuro con manchas de
 * color difusas (aurora), brillos vivos, titulares con degradado. Estética SaaS
 * moderna. GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap" rel="stylesheet">
<style>
/* /versions/aurora/ — Aurora / Mesh (~2021). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Sora","Helvetica Neue",Arial,sans-serif;color:#e8e9f3;background:#07060f;line-height:1.6;min-height:100vh}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(600px 500px at 15% 12%,rgba(123,97,255,.55),transparent 60%),
             radial-gradient(560px 480px at 85% 20%,rgba(255,97,220,.45),transparent 60%),
             radial-gradient(640px 560px at 55% 95%,rgba(33,212,253,.4),transparent 60%),
             radial-gradient(500px 500px at 90% 80%,rgba(255,170,80,.28),transparent 60%);filter:blur(10px)}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 90px}
a{color:#b9a9ff}
.panel,.hero,.stat,.block,.case,.fact,.num,.col,.hob{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.1);border-radius:20px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.hero{padding:44px 38px;text-align:center;margin-bottom:24px}
.eyebrow{text-transform:uppercase;letter-spacing:.16em;font-size:.74rem;color:#9a9ab8}
.title{font-weight:800;font-size:clamp(2.6rem,7vw,4rem);letter-spacing:-.02em;margin:.08em 0;
  background:linear-gradient(90deg,#b9a9ff,#ff8ad4 55%,#7fe8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{max-width:58ch;margin:10px auto 0;color:#c4c6dc}
.nav{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:22px 0 6px}
.nav a{text-decoration:none;color:#d8d9ec;font-weight:600;font-size:.86rem;padding:8px 16px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
.nav a:hover{background:rgba(255,255,255,.12)}
.hero-cta{margin-top:22px}
.btn{display:inline-block;text-decoration:none;color:#fff;font-weight:600;padding:12px 26px;margin:6px;border-radius:16px;
  background:linear-gradient(90deg,#7b61ff,#ff61dc);box-shadow:0 8px 26px rgba(123,97,255,.4)}
.btn.alt{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18)}
.btn:hover{filter:brightness(1.08)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:24px 0}
.stat{padding:18px 10px;text-align:center}
.stat b{display:block;font-weight:700;font-size:2rem;background:linear-gradient(90deg,#b9a9ff,#7fe8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat span{font-size:.76rem;color:#9a9ab8;display:block;margin-top:3px}
.block{padding:28px 30px;margin-bottom:24px}
.h{font-weight:700;font-size:1.7rem}
.sub{color:#b2b4cc;max-width:60ch;margin:4px 0 18px}
.h3{font-size:.95rem;text-transform:uppercase;letter-spacing:.06em;color:#b9a9ff;margin:20px 0 10px;font-weight:600}
.cases .case{display:flex;gap:20px;padding:16px;margin-bottom:14px}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:12px;border:1px solid rgba(255,255,255,.14)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-weight:700;font-size:1.3rem}
.meta{color:#8e8fb0;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;padding:3px 11px;margin:3px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#d8d9ec}
.visit{text-decoration:none;font-weight:600}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:4px 0 10px}
.fact{padding:10px 15px}
.fact .k{display:block;color:#8e8fb0;font-size:.68rem;text-transform:uppercase;letter-spacing:.07em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.num{padding:16px;text-align:center}.num b{display:block;font-weight:700;font-size:1.8rem;color:#7fe8ff}.num span{font-size:.72rem;color:#8e8fb0}
.exp{list-style:none}.exp li{padding:10px 0;border-top:1px solid rgba(255,255,255,.08)}.exp li:first-child{border-top:0}
.exp .r{font-weight:600}.exp .t{color:#9a9ab8}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.col{padding:16px 18px}.cols h4{margin-bottom:8px;font-weight:600;color:#ff8ad4}
.cols li{list-style:none;margin-bottom:9px;color:#c4c6dc}.cols li b{color:#fff}
.gk{color:#8e8fb0;font-size:.7rem;text-transform:uppercase;letter-spacing:.07em;margin:10px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:8px}
.hob{padding:16px}.hob .hk{font-weight:600}.hob .hv{color:#9a9ab8;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:1px solid rgba(255,255,255,.08)}.projs li:first-child{border-top:0}
.projs .t{color:#9a9ab8}
.btns{margin-top:6px}.loc{color:#8e8fb0;margin-top:12px}
.foot{color:#8e8fb0;font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'aurora',
  title: 'Aurora / Mesh (2021) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Aurora / Mesh gradient» (~2021): fondo oscuro con manchas de color difusas (como una aurora), brillos vivos y titulares con degradado. La estética SaaS que dominó la web moderna.',
    });
  },
};
