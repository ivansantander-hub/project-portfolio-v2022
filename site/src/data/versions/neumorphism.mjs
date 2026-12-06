// @ts-check
/** «Neumorfismo» / Soft UI (2019) — página única. Formas extruidas del mismo
 * color del fondo, doble sombra (clara + oscura), bajo contraste, monocromo
 * suave. GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/neumorphism/ — Neumorfismo / Soft UI (2019). GENERADA — no editar. */
:root{--bg:#e4e9f2;--sh-d:#bcc2cf;--sh-l:#ffffff;--ink:#5a6377;--ink-d:#3c4559;--accent:#6d7cff}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Poppins","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.6}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 90px}
a{color:var(--accent)}
.raised{background:var(--bg);border-radius:20px;box-shadow:9px 9px 18px var(--sh-d),-9px -9px 18px var(--sh-l)}
.hero,.stat,.block{background:var(--bg);border-radius:22px;box-shadow:9px 9px 18px var(--sh-d),-9px -9px 18px var(--sh-l)}
.hero{padding:40px 36px;text-align:center;margin-bottom:26px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.74rem;color:#97a0b5}
.title{font-weight:700;font-size:clamp(2.2rem,6vw,3.4rem);color:var(--ink-d);margin:.1em 0}
.lead{max-width:56ch;margin:8px auto 0}
.nav{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:22px 0 6px}
.nav a{text-decoration:none;color:var(--ink);font-weight:600;font-size:.86rem;padding:8px 16px;border-radius:14px;box-shadow:5px 5px 10px var(--sh-d),-5px -5px 10px var(--sh-l)}
.nav a:hover{box-shadow:inset 3px 3px 7px var(--sh-d),inset -3px -3px 7px var(--sh-l)}
.hero-cta{margin-top:20px}
.btn{display:inline-block;text-decoration:none;color:var(--accent);font-weight:600;padding:12px 26px;margin:6px;border-radius:16px;box-shadow:6px 6px 12px var(--sh-d),-6px -6px 12px var(--sh-l)}
.btn:active{box-shadow:inset 4px 4px 9px var(--sh-d),inset -4px -4px 9px var(--sh-l)}
.btn.alt{color:var(--ink)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin:26px 0}
.stat{padding:20px 12px;text-align:center}
.stat b{display:block;font-weight:700;font-size:2rem;color:var(--accent)}
.stat span{font-size:.76rem;display:block;margin-top:4px;color:#97a0b5}
.block{padding:30px 32px;margin-bottom:26px}
.h{font-weight:700;font-size:1.7rem;color:var(--ink-d)}
.sub{max-width:60ch;margin:6px 0 18px}
.h3{font-size:.95rem;text-transform:uppercase;letter-spacing:.06em;color:var(--accent);margin:20px 0 10px;font-weight:600}
.cases .case{display:flex;gap:22px;padding:18px;margin-bottom:16px;border-radius:18px;box-shadow:inset 5px 5px 11px var(--sh-d),inset -5px -5px 11px var(--sh-l)}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:14px;box-shadow:5px 5px 10px var(--sh-d),-5px -5px 10px var(--sh-l)}
.phones{display:inline-flex;gap:6px}.shot.phone{width:52px;height:108px}
.case-main h3{font-weight:600;font-size:1.3rem;color:var(--ink-d)}
.meta{color:#97a0b5;font-size:.72rem;text-transform:uppercase;letter-spacing:.07em;margin:2px 0 8px}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;padding:4px 12px;margin:3px;border-radius:12px;color:var(--ink);box-shadow:inset 3px 3px 6px var(--sh-d),inset -3px -3px 6px var(--sh-l)}
.visit{text-decoration:none;font-weight:600}
.facts{display:flex;flex-wrap:wrap;gap:14px;margin:4px 0 10px}
.fact{padding:10px 16px;border-radius:14px;box-shadow:inset 3px 3px 7px var(--sh-d),inset -3px -3px 7px var(--sh-l)}
.fact .k{display:block;color:#97a0b5;font-size:.68rem;text-transform:uppercase;letter-spacing:.07em}
.fact .v{font-weight:600;color:var(--ink-d)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.num{padding:16px;border-radius:16px;text-align:center;box-shadow:inset 4px 4px 9px var(--sh-d),inset -4px -4px 9px var(--sh-l)}
.num b{display:block;font-weight:700;font-size:1.8rem;color:var(--accent)}.num span{font-size:.72rem;color:#97a0b5}
.exp{list-style:none}.exp li{padding:10px 0;border-top:1px solid rgba(60,69,89,.08)}.exp li:first-child{border-top:0}
.exp .r{font-weight:600;color:var(--ink-d)}.exp .t{color:#8a93a8}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.col{padding:18px;border-radius:16px;box-shadow:inset 4px 4px 9px var(--sh-d),inset -4px -4px 9px var(--sh-l)}
.cols h4{color:var(--ink-d);margin-bottom:8px;font-weight:600}
.cols li{list-style:none;margin-bottom:9px}.cols li b{color:var(--ink-d)}
.gk{color:#97a0b5;font-size:.7rem;text-transform:uppercase;letter-spacing:.07em;margin:10px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:8px}
.hob{padding:16px;border-radius:16px;box-shadow:5px 5px 11px var(--sh-d),-5px -5px 11px var(--sh-l)}
.hob .hk{font-weight:600;color:var(--ink-d)}.hob .hv{color:#8a93a8;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:1px solid rgba(60,69,89,.08)}.projs li:first-child{border-top:0}
.projs b{color:var(--ink-d)}.projs .t{color:#8a93a8}
.btns{margin-top:6px}.loc{color:#97a0b5;margin-top:12px}
.foot{margin-top:10px;color:#97a0b5;font-size:.84rem;line-height:1.7;text-align:center}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'neumorphism',
  title: 'Neumorfismo (2019) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Neumorfismo» / Soft UI (2019): las formas parecen extruidas del mismo fondo, con una sombra clara y otra oscura, bajo contraste y monocromo suave.',
    });
  },
};
