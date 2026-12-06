// @ts-check
/** «Minimalismo» (~2015) — página única. Mucho espacio, tipografía fina,
 * casi sin color, contención editorial. GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap" rel="stylesheet">
<style>
/* /versions/minimalism/ — Minimalismo (~2015). GENERADA — no editar a mano. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter","Helvetica Neue",Arial,sans-serif;color:#111;background:#fff;line-height:1.7;font-weight:300;-webkit-font-smoothing:antialiased}
.wrap{max-width:720px;margin:0 auto;padding:0 28px 120px}
a{color:#111}
.hero{padding:120px 0 40px}
.eyebrow{text-transform:uppercase;letter-spacing:.28em;font-size:.68rem;color:#999}
.title{font-weight:200;font-size:clamp(2.6rem,7vw,4rem);letter-spacing:-.01em;margin:.3em 0 .2em}
.lead{color:#555;max-width:48ch;font-size:1.1rem}
.nav{display:flex;gap:28px;margin:34px 0 0;font-size:.82rem;text-transform:uppercase;letter-spacing:.12em}
.nav a{text-decoration:none;color:#999}.nav a:hover{color:#111}
.hero-cta{margin-top:30px}
.btn{display:inline-block;text-decoration:none;color:#111;border-bottom:1px solid #111;padding:2px 0;margin-right:26px;font-size:.9rem;text-transform:uppercase;letter-spacing:.1em}
.btn.alt{color:#999;border-color:#ccc}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin:70px 0}
.stat b{display:block;font-weight:200;font-size:2.2rem}
.stat span{color:#999;font-size:.74rem;display:block;margin-top:6px}
.block{padding:70px 0 0}
.h{font-weight:300;font-size:1.9rem;letter-spacing:-.01em}
.sub{color:#777;max-width:52ch;margin:10px 0 34px}
.h3{font-size:.72rem;text-transform:uppercase;letter-spacing:.2em;color:#999;margin:40px 0 14px}
.cases .case{display:flex;gap:30px;padding:34px 0;border-top:1px solid #eee}
.cases .case:first-child{border-top:0;padding-top:0}
.case-shot{flex:0 0 160px}
.shot{width:150px;height:112px;object-fit:cover;object-position:top center;filter:grayscale(1);transition:filter .3s}
.shot:hover{filter:grayscale(0)}
.phones{display:inline-flex;gap:4px}.shot.phone{width:46px;height:96px}
.case-main h3{font-weight:400;font-size:1.3rem}
.meta{color:#999;font-size:.68rem;text-transform:uppercase;letter-spacing:.14em;margin:3px 0 10px}
.case-main p{color:#555}
.tags{margin-top:12px}
.tag{display:inline-block;color:#999;font-size:.74rem;margin:0 14px 4px 0;border-bottom:1px solid #eee}
.visit{text-decoration:none;border-bottom:1px solid #111;font-size:.85rem}
.facts{display:flex;flex-wrap:wrap;gap:34px;margin:4px 0 10px}
.fact .k{display:block;color:#999;font-size:.66rem;text-transform:uppercase;letter-spacing:.14em}
.fact .v{font-weight:400}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.num b{display:block;font-weight:200;font-size:2rem}.num span{color:#999;font-size:.72rem}
.exp{list-style:none}.exp li{padding:14px 0;border-top:1px solid #eee}.exp li:first-child{border-top:0}
.exp .r{font-weight:500}.exp .t{color:#777}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.cols h4{font-weight:400;margin-bottom:12px;font-size:1rem}
.cols li{list-style:none;margin-bottom:14px;color:#555}.cols li b{color:#111;font-weight:500}
.gk{color:#999;font-size:.66rem;text-transform:uppercase;letter-spacing:.14em;margin:14px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:10px}
.hob .hk{font-weight:500}.hob .hv{color:#777;font-size:.92rem}
.projs{list-style:none}.projs li{padding:14px 0;border-top:1px solid #eee}.projs li:first-child{border-top:0}
.projs .t{color:#999}
.btns{margin-top:10px}
.loc{color:#999;margin-top:24px;font-size:.84rem}
.foot{border-top:1px solid #eee;margin-top:90px;padding-top:28px;color:#999;font-size:.8rem;line-height:1.8}
@media (max-width:640px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column;gap:14px}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'minimalism',
  title: 'Minimalismo (2015) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Minimalismo» (~2015): mucho espacio en blanco, tipografía fina, casi sin color y máxima contención. Menos, pero mejor.',
    });
  },
};
