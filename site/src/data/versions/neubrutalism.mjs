// @ts-check
/** «Neubrutalismo» (~2021) — página única. Colores planos y chillones, bordes
 * negros gruesos, sombras duras sin desenfoque, tipografía grande, nada de
 * degradados. GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/neubrutalism/ — Neubrutalismo (~2021). GENERADA — no editar. */
:root{--yellow:#ffe14d;--blue:#4d8bff;--pink:#ff7eb6;--green:#7be06a;--orange:#ff9f45;--ink:#111}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Space Grotesk","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--yellow);line-height:1.5;font-weight:500}
.wrap{max-width:960px;margin:0 auto;padding:28px 22px 80px}
a{color:#0033cc}
.card,.hero,.stat,.block,.case,.fact,.num,.col,.hob{background:#fff;border:3px solid #000;box-shadow:6px 6px 0 #000}
.hero{padding:30px 32px;margin-bottom:22px}
.eyebrow{display:inline-block;background:var(--blue);color:#fff;border:3px solid #000;padding:3px 12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;font-size:.76rem}
.title{font-weight:700;font-size:clamp(2.6rem,8vw,4.6rem);line-height:.98;margin:10px 0}
.lead{max-width:58ch;font-size:1.1rem;font-weight:500}
.nav{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 0}
.nav a{text-decoration:none;color:#000;font-weight:700;background:var(--pink);border:3px solid #000;box-shadow:3px 3px 0 #000;padding:6px 14px}
.nav a:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 #000}
.hero-cta{margin-top:18px}
.btn{display:inline-block;text-decoration:none;color:#000;font-weight:700;background:var(--green);border:3px solid #000;box-shadow:5px 5px 0 #000;padding:10px 22px;margin:5px 10px 5px 0}
.btn.alt{background:var(--orange)}
.btn:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 #000}
.btn:active{transform:translate(0,0);box-shadow:2px 2px 0 #000}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:22px 0}
.stat{padding:18px 12px;text-align:center}
.stat b{display:block;font-weight:700;font-size:2.1rem}
.stat span{font-size:.78rem;display:block;margin-top:3px}
.block{padding:26px 28px;margin-bottom:22px}
.h{font-weight:700;font-size:2rem;background:var(--blue);color:#fff;border:3px solid #000;display:inline-block;padding:2px 14px;box-shadow:4px 4px 0 #000}
.sub{max-width:60ch;margin:14px 0 18px;font-weight:500}
.h3{font-weight:700;font-size:1.05rem;background:var(--yellow);border:3px solid #000;display:inline-block;padding:2px 10px;margin:18px 0 10px}
.cases .case{display:flex;gap:20px;padding:16px;margin-bottom:18px;background:#fff}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border:3px solid #000}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px;border-width:2px}
.case-main h3{font-weight:700;font-size:1.4rem}
.meta{font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:#555;margin:2px 0 8px}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;font-weight:700;background:var(--pink);border:2px solid #000;padding:1px 9px;margin:3px}
.visit{text-decoration:none;font-weight:700;background:var(--blue);color:#fff;border:2px solid #000;padding:2px 10px;box-shadow:3px 3px 0 #000;display:inline-block}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:6px 0 10px}
.fact{padding:9px 14px;box-shadow:3px 3px 0 #000}
.fact .k{display:block;font-size:.68rem;text-transform:uppercase;color:#555}
.fact .v{font-weight:700}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.num{padding:16px;text-align:center;box-shadow:4px 4px 0 #000}
.num b{display:block;font-weight:700;font-size:1.9rem}.num span{font-size:.72rem}
.exp{list-style:none}.exp li{padding:9px 0;border-top:2px solid #000}.exp li:first-child{border-top:0}
.exp .r{font-weight:700}.exp .t{color:#555}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.col{padding:16px 18px;box-shadow:4px 4px 0 #000}
.cols h4{font-weight:700;margin-bottom:8px;background:var(--green);border:2px solid #000;display:inline-block;padding:1px 8px}
.cols li{list-style:none;margin-bottom:9px}
.gk{font-weight:700;font-size:.72rem;text-transform:uppercase;margin:10px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:8px}
.hob{padding:14px;box-shadow:4px 4px 0 #000}
.hob .hk{font-weight:700}.hob .hv{color:#555;font-size:.92rem}
.projs{list-style:none}.projs li{padding:9px 0;border-top:2px solid #000}.projs li:first-child{border-top:0}
.projs .t{color:#555}
.btns{margin-top:6px}.loc{margin-top:12px;font-weight:700}
.foot{margin-top:6px;border:3px solid #000;background:#fff;box-shadow:6px 6px 0 #000;padding:18px 22px;font-size:.86rem;line-height:1.6}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'neubrutalism',
  title: 'Neubrutalismo (2021) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Neubrutalismo» (~2021): colores planos y chillones, bordes negros gruesos, sombras duras sin desenfoque y tipografía grande. El brutalismo, pero divertido y a todo color.',
    });
  },
};
