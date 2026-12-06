// @ts-check
/**
 * «Brutalismo web» (~2014) — página única.
 * Crudo y directo: negro sobre blanco, tipografía de sistema/Times y monoespacio,
 * bordes gruesos, nada de adornos, estructura expuesta, alto contraste.
 * GENERADA desde src/data/portfolio.mjs.
 */
import { body } from './_content.mjs';

const STYLE = `<style>
/* /versions/brutalism/ — Brutalismo web (~2014). GENERADA — no editar a mano. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Times New Roman",Georgia,serif;color:#000;background:#fff;line-height:1.4;font-size:18px}
.wrap{max-width:860px;margin:0 auto;padding:0 20px 80px}
a{color:#0000ee}a:visited{color:#551a8b}
.hero{border-bottom:4px solid #000;padding:26px 0 18px}
.eyebrow{font-family:ui-monospace,"Courier New",monospace;font-size:.82rem;text-transform:uppercase}
.title{font-weight:700;font-size:clamp(2.6rem,9vw,5rem);line-height:.95;letter-spacing:-.01em;margin:4px 0}
.lead{max-width:62ch;margin-top:8px}
.nav{display:flex;gap:0;flex-wrap:wrap;margin:16px 0 0;font-family:ui-monospace,monospace;font-size:.9rem}
.nav a{border:2px solid #000;padding:6px 12px;margin:-1px 0 0 -2px;text-decoration:none;color:#000;background:#fff}
.nav a:hover{background:#000;color:#fff}
.hero-cta{margin-top:14px}
.btn{display:inline-block;font-family:ui-monospace,monospace;text-decoration:none;color:#fff;background:#000;padding:10px 18px;margin:4px 8px 4px 0;border:2px solid #000}
.btn.alt{background:#fff;color:#000}
.btn:hover{background:#e5231b;color:#fff;border-color:#e5231b}
.stats{display:grid;grid-template-columns:repeat(4,1fr);margin:24px 0;border:3px solid #000}
.stat{padding:16px;border-left:3px solid #000;text-align:left}
.stat:first-child{border-left:0}
.stat b{display:block;font-family:ui-monospace,monospace;font-weight:700;font-size:2rem}
.stat span{font-size:.78rem;text-transform:uppercase}
.block{border-top:3px solid #000;padding:24px 0}
.h{font-weight:700;font-size:2rem;text-transform:uppercase;text-decoration:underline;text-underline-offset:4px}
.sub{max-width:62ch;margin:6px 0 16px}
.h3{font-family:ui-monospace,monospace;font-size:1rem;text-transform:uppercase;margin:18px 0 8px;border-bottom:2px solid #000;display:inline-block}
.cases .case{display:flex;gap:20px;padding:16px 0;border-top:2px solid #000}
.cases .case:first-child{border-top:0}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border:3px solid #000;filter:grayscale(.2) contrast(1.05)}
.phones{display:inline-flex;gap:4px}.shot.phone{width:52px;height:108px;border-width:2px}
.case-main h3{font-size:1.4rem;font-weight:700}
.meta{font-family:ui-monospace,monospace;font-size:.72rem;text-transform:uppercase}
.tags{margin-top:8px}
.tag{display:inline-block;font-family:ui-monospace,monospace;font-size:.76rem;border:2px solid #000;padding:0 8px;margin:2px 4px 2px 0}
.visit{font-family:ui-monospace,monospace;font-weight:700}
.facts{display:flex;flex-wrap:wrap;gap:20px;margin:6px 0 10px}
.fact .k{display:block;font-family:ui-monospace,monospace;font-size:.7rem;text-transform:uppercase}
.fact .v{font-weight:700}
.nums{display:grid;grid-template-columns:repeat(4,1fr);border:3px solid #000}
.num{padding:14px;border-left:3px solid #000}.num:first-child{border-left:0}
.num b{display:block;font-family:ui-monospace,monospace;font-size:1.8rem;font-weight:700}
.num span{font-size:.74rem;text-transform:uppercase}
.exp{list-style:none}.exp li{padding:8px 0;border-top:1px solid #000}.exp li:first-child{border-top:0}
.exp .r{font-weight:700}.exp .t{}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:0;border:3px solid #000}
.col{padding:16px;border-left:3px solid #000}.col:first-child{border-left:0}
.cols h4{text-transform:uppercase;text-decoration:underline;margin-bottom:8px}
.cols li{list-style:none;margin-bottom:8px}
.gk{font-family:ui-monospace,monospace;font-size:.72rem;text-transform:uppercase;margin:10px 0 4px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:3px solid #000;margin-top:8px}
.hob{padding:14px;border-left:3px solid #000}.hob:first-child{border-left:0}
.hob .hk{font-weight:700}
.projs{list-style:none;border:3px solid #000}
.projs li{padding:10px 14px;border-top:2px solid #000}.projs li:first-child{border-top:0}
.btns{margin-top:6px}
.loc{font-family:ui-monospace,monospace;font-size:.82rem;margin-top:12px}
.foot{border-top:4px solid #000;margin-top:28px;padding-top:16px;font-family:ui-monospace,monospace;font-size:.8rem;line-height:1.7}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'brutalism',
  title: 'Brutalismo web (2014) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Brutalismo web» (~2014): crudo y directo, negro sobre blanco, tipografía de sistema/Times y monoespacio, bordes gruesos, estructura expuesta y alto contraste. Una reacción contra el pulido de la web comercial.',
    });
  },
};
