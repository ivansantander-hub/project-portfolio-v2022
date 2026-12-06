// @ts-check
/** «Revival Y2K» (~2022) — página única. El Y2K que volvió: cromo metálico,
 * texto plateado, superficies holográficas/iridiscentes, azul cíber translúcido,
 * formas burbuja y destellos. GENERADA desde src/data/portfolio.mjs. */
import { body } from './_content.mjs';

const STYLE = `<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;800&family=Rajdhani:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* /versions/y2k/ — Revival Y2K (~2022). GENERADA — no editar. */
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Rajdhani","Helvetica Neue",Arial,sans-serif;color:#eaf6ff;line-height:1.5;min-height:100vh;font-size:17px;
  background:linear-gradient(145deg,#140a33 0%,#241160 35%,#0f2e7a 70%,#121a4d 100%) fixed}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(500px 500px at 20% 15%,rgba(255,0,200,.3),transparent 60%),
             radial-gradient(520px 520px at 82% 25%,rgba(0,230,255,.3),transparent 60%),
             radial-gradient(560px 480px at 60% 92%,rgba(120,90,255,.3),transparent 60%);filter:blur(8px)}
.wrap{max-width:900px;margin:0 auto;padding:40px 24px 90px}
a{color:#7fe8ff}
.chrome,.hero,.stat,.block,.case,.fact,.num,.col,.hob{
  background:linear-gradient(160deg,rgba(255,255,255,.18),rgba(180,210,255,.06));
  border:1px solid rgba(255,255,255,.4);border-radius:26px;
  box-shadow:0 10px 30px rgba(10,0,60,.4),inset 0 1px 0 rgba(255,255,255,.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.hero{padding:44px 38px;text-align:center;margin-bottom:24px;position:relative}
.eyebrow{text-transform:uppercase;letter-spacing:.28em;font-size:.72rem;color:#b9c8ff;font-family:"Orbitron",sans-serif}
.title{font-family:"Orbitron",sans-serif;font-weight:800;font-size:clamp(2.2rem,6vw,3.4rem);letter-spacing:.02em;margin:.12em 0;
  background:linear-gradient(#ffffff,#dfeaf7 38%,#9fb6d4 52%,#ffffff 70%);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}
.lead{max-width:56ch;margin:8px auto 0;color:#d6e6ff}
.nav{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:22px 0 6px}
.nav a{text-decoration:none;color:#eaf6ff;font-weight:600;font-size:.88rem;padding:7px 16px;border-radius:16px;
  background:linear-gradient(#ffffff22,#ffffff08);border:1px solid rgba(255,255,255,.4)}
.nav a:hover{background:linear-gradient(#ffffff33,#ffffff11)}
.hero-cta{margin-top:22px}
.btn{display:inline-block;text-decoration:none;color:#0a1030;font-weight:700;padding:12px 28px;margin:6px;border-radius:22px;font-family:"Orbitron",sans-serif;font-size:.86rem;
  background:linear-gradient(#ffffff,#cfe0f2 45%,#9fb6d4 55%,#eef4fb);border:1px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.35),inset 0 1px 0 #fff}
.btn.alt{color:#eaf6ff;background:linear-gradient(90deg,#ff2bd0,#7a5cff 50%,#00e6ff);border:1px solid rgba(255,255,255,.6)}
.btn:hover{filter:brightness(1.05)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:24px 0}
.stat{padding:20px 10px;text-align:center}
.stat b{display:block;font-family:"Orbitron",sans-serif;font-weight:700;font-size:1.9rem;
  background:linear-gradient(#fff,#8fd8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat span{font-size:.78rem;color:#b9c8ff;display:block;margin-top:4px}
.block{padding:28px 30px;margin-bottom:24px}
.h{font-family:"Orbitron",sans-serif;font-weight:700;font-size:1.5rem;letter-spacing:.02em}
.sub{color:#c6d6f2;max-width:60ch;margin:6px 0 18px}
.h3{font-family:"Orbitron",sans-serif;font-size:.86rem;text-transform:uppercase;letter-spacing:.08em;color:#8fd8ff;margin:20px 0 10px}
.cases .case{display:flex;gap:20px;padding:16px;margin-bottom:14px}
.case-shot{flex:0 0 190px}
.shot{width:180px;height:135px;object-fit:cover;object-position:top center;border-radius:16px;border:2px solid rgba(255,255,255,.5)}
.phones{display:inline-flex;gap:5px}.shot.phone{width:52px;height:108px}
.case-main h3{font-weight:700;font-size:1.35rem}
.meta{color:#9fb6d4;font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;margin:2px 0 8px}
.tags{margin-top:10px}
.tag{display:inline-block;font-size:.78rem;padding:3px 12px;margin:3px;border-radius:14px;color:#eaf6ff;
  background:linear-gradient(90deg,#ff2bd044,#00e6ff44);border:1px solid rgba(255,255,255,.4)}
.visit{text-decoration:none;font-weight:700}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin:4px 0 10px}
.fact{padding:10px 16px;border-radius:16px}
.fact .k{display:block;color:#9fb6d4;font-size:.68rem;text-transform:uppercase;letter-spacing:.08em}
.fact .v{font-weight:600}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.num{padding:16px;text-align:center;border-radius:18px}
.num b{display:block;font-family:"Orbitron",sans-serif;font-weight:700;font-size:1.7rem;background:linear-gradient(#fff,#8fd8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.num span{font-size:.72rem;color:#9fb6d4}
.exp{list-style:none}.exp li{padding:10px 0;border-top:1px solid rgba(255,255,255,.15)}.exp li:first-child{border-top:0}
.exp .r{font-weight:700}.exp .t{color:#b9c8ff}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.col{padding:16px 18px;border-radius:18px}.cols h4{margin-bottom:8px;color:#ff8ad4}
.cols li{list-style:none;margin-bottom:9px;color:#d6e6ff}.cols li b{color:#fff}
.gk{color:#9fb6d4;font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;margin:10px 0 6px}
.hobbies{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:8px}
.hob{padding:16px;border-radius:18px}.hob .hk{font-weight:700}.hob .hv{color:#b9c8ff;font-size:.92rem}
.projs{list-style:none}.projs li{padding:10px 0;border-top:1px solid rgba(255,255,255,.15)}.projs li:first-child{border-top:0}
.projs .t{color:#b9c8ff}
.btns{margin-top:6px}.loc{color:#9fb6d4;margin-top:12px}
.foot{color:#9fb6d4;font-size:.84rem;line-height:1.7;text-align:center;margin-top:8px}
@media (max-width:700px){.stats,.nums{grid-template-columns:repeat(2,1fr)}.cols,.hobbies{grid-template-columns:1fr}.cases .case{flex-direction:column}.case-shot{flex:none}}
</style>

`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'y2k',
  title: 'Revival Y2K (2022) — Iván Santander',
  render(p) {
    return STYLE + body(p, {
      footerNote: 'Versión «Revival Y2K» (~2022): el estilo del cambio de milenio que volvió —cromo metálico, texto plateado, superficies holográficas e iridiscentes, azul cíber translúcido y formas burbuja.',
    });
  },
};
