// @ts-check
/**
 * «Art déco, 1928» — el vestíbulo de un rascacielos; se navega en ascensor.
 *
 * Se recrea el art déco de los rascacielos de Nueva York: simetría estricta, laca
 * negra y latón, rayos, abanicos y escalonados. En septiembre de 1928 empezó la
 * obra del terreno donde se levantaría el edificio Chrysler, abierto en 1930, con
 * 32 ascensores de cabinas distintas y puertas con motivo de loto. Los adornos de
 * aquí son dibujos propios. El gesto: oprimir un piso, oír el motor, ver moverse la
 * aguja y esperar a que se abran las puertas. Fuente: Wikipedia, «Chrysler Building».
 */
import { esc, projectUrl } from './_shared.mjs';

const ext = (/** @type {string} */ h, /** @type {string} */ t) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
const pol = (/** @type {number} */ cx, /** @type {number} */ cy, /** @type {number} */ r, /** @type {number} */ deg) => { const a = deg * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)}`; };

/** Media puerta: rayos desde la unión, abanicos escalonados y zócalo. La otra es su espejo. */
function door() {
  let s = '';
  for (let i = 0; i <= 14; i++) s += `<path d="M300 520L${pol(300, 520, 760, 90 + i * 6.4)}" stroke-width="${i % 2 ? 1 : 3}"/>`;
  for (const [r, w] of [[84, 9], [104, 2], [150, 2], [158, 5], [226, 2], [310, 7], [324, 2], [420, 2]]) s += `<path d="M300 ${520 - r}A${r} ${r} 0 0 0 ${300 - r} 520" stroke-width="${w}" fill="none"/>`;
  let f = '';
  for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) { const cx = x * 60 + (y % 2 ? 30 : 0), cy = 560 + y * 34; f += [28, 19, 10].map(r => `<path d="M${cx - r} ${cy + 28}a${r} ${r} 0 0 1 ${2 * r} 0" stroke-width="2" fill="none"/>`).join(''); }
  return `<svg viewBox="0 0 300 700" preserveAspectRatio="none" aria-hidden="true"><g stroke="url(#au)">${s}<path d="M0 522H300M0 536H300" stroke-width="5"/>${f}<path d="M6 6V694M16 6V694M294 6V694" stroke-width="2"/></g><circle cx="300" cy="520" r="46" fill="url(#au)"/><circle cx="300" cy="520" r="34" fill="#0b0a08"/><circle cx="300" cy="520" r="24" fill="url(#au)"/></svg>`;
}

const FLOORS = ['Vestíbulo', 'Trabajo', 'Proyectos', 'Trayectoria', 'Método', 'Taller', 'Azotea'];
const NUM = ['PB', '2', '3', '4', '5', '6', 'AZ'];
const ANG = (/** @type {number} */ i) => 165 - i * 25;

const STYLE = `<style>
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600&family=Limelight&family=Poiret+One&display=swap');
:root{--g:#d9b45b;--g2:#f6e3a4;--g3:#8d6a26;--bk:#0b0a08;--cab:#14100b}
*{box-sizing:border-box}body{margin:0;background:var(--bk);color:#f3e7c8;font:400 17px/1.42 "Josefin Sans",Futura,"Century Gothic",sans-serif;overflow-x:hidden}
a{color:var(--g2);text-underline-offset:4px}button{font:inherit;color:inherit;cursor:pointer}:focus-visible{outline:2px solid #fff;outline-offset:3px}
.wall{min-height:100vh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1000px) minmax(0,1fr);background:radial-gradient(ellipse 60% 70% at 50% 30%,#3a2a12,#0b0a08 75%)}
.pil{background:repeating-linear-gradient(90deg,#0000 0 9px,#d9b45b55 9px 10px,#0000 10px 20px);border:solid var(--g3);border-width:0 1px;position:relative;margin:0 14px;overflow:hidden}
.pil::before{content:"";position:absolute;inset:0;background:repeating-conic-gradient(from 45deg at 50% 0,#0000 0 25%,#0b0a08 0 50%) 0 0/90px 90px;opacity:.6}
main{padding:14px 0 40px;text-align:center;min-width:0}
.dial{display:block;width:min(350px,80%);margin:0 auto -5px;overflow:visible}.dial text{font:400 21px Limelight,serif;fill:var(--g2);text-anchor:middle;dominant-baseline:middle}.dial .lit{fill:#fff;filter:drop-shadow(0 0 6px #ffd76a)}
#needle{transform-origin:200px 168px;transform:rotate(var(--n,-75deg));transition:transform var(--d,.6s) cubic-bezier(.45,0,.55,1)}
.lintel{position:relative;margin:0 auto;border:2px solid var(--g);border-bottom:0;padding:7px 10px 9px;font:400 clamp(24px,3vw,34px)/1.15 Limelight,"Broadway",serif;letter-spacing:.06em;color:var(--g2);width:72%;box-shadow:0 0 0 5px var(--bk),0 0 0 6px var(--g3)}
.frame{position:relative;border:3px solid var(--g);box-shadow:0 0 0 7px var(--bk),0 0 0 9px var(--g3),0 0 0 17px var(--bk),0 0 0 18px var(--g);margin:7px 22px 0;background:var(--cab);min-height:560px;overflow:hidden}
.cab{padding:30px 34px 34px;min-height:560px;display:flex;flex-direction:column;justify-content:center;background:radial-gradient(ellipse at 50% 0,#6a4a1c88,#0000 60%),repeating-linear-gradient(90deg,#1d150c 0 96px,#19110a 96px 98px)}
.dr{position:absolute;top:0;bottom:0;width:50.05%;background:linear-gradient(100deg,#17130d,#0a0907 60%,#1a150d);transition:transform .75s cubic-bezier(.6,0,.2,1);z-index:4}.dr svg{width:100%;height:100%;display:block}.dl{left:0}.dd{right:0;}.dd svg{transform:scaleX(-1)}
.open .dl{transform:translateX(-101%)}.open .dd{transform:translateX(101%)}
.gap{position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1.5px;z-index:5;background:linear-gradient(#0000,#ffe9a8 50%,#0000) 0 0/100% 170px;opacity:0}.go .gap{opacity:1;animation:pass .5s linear infinite}.go.up .gap{animation-direction:normal}.go.down .gap{animation-direction:reverse}@keyframes pass{to{background-position:0 170px}}
.fl{display:none}.fl.on{display:block}
h1,h2,h3{font-weight:400;margin:0}h1{font:400 clamp(40px,7.4vw,92px)/.95 Limelight,"Broadway",serif;color:var(--g2);letter-spacing:.01em}h2{font:400 clamp(30px,4.4vw,50px)/1 "Poiret One","Josefin Sans",serif;color:var(--g2);letter-spacing:.05em}
.orn{display:flex;align-items:center;justify-content:center;gap:12px;margin:16px auto;color:var(--g)}.orn::before,.orn::after{content:"";height:5px;width:min(150px,22%);border:solid var(--g);border-width:1px 0}.orn i{width:11px;height:11px;background:var(--g);rotate:45deg}
.sub{font-size:21px;letter-spacing:.12em;text-transform:uppercase;font-weight:300;margin:10px 0}.lead{max-width:30em;margin:0 auto;font-size:19px}
.tri{display:grid;grid-template-columns:repeat(3,1fr);margin-top:26px;border:solid var(--g3);border-width:1px 0}.tri div{padding:13px 10px}.tri div+div{border-left:1px solid var(--g3)}.tri b{display:block;color:var(--g);letter-spacing:.16em;text-transform:uppercase;font-size:14px;font-weight:600}
/* Cinco marcos: el del centro manda. */
.fan5{display:flex;justify-content:center;align-items:center;gap:9px;height:290px}.fan5 button{padding:0;border:1px solid var(--g3);background:#000;height:150px;width:74px;overflow:hidden;transition:all .45s cubic-bezier(.3,0,.1,1);flex:none;order:var(--o);outline:1px solid var(--g3);outline-offset:3px}.fan5 button[data-r="1"]{height:215px;width:112px}.fan5 button[data-r="0"]{height:285px;width:min(430px,48%);border:3px solid var(--g);outline-color:var(--g)}.fan5 img{width:100%;height:100%;object-fit:cover;object-position:top;filter:sepia(1) saturate(1.3) brightness(.6);display:block;transition:filter .4s}.fan5 button[data-r="0"] img{filter:none;object-fit:contain;background:#efe7d4;object-position:center}.fan5 button[data-tall][data-r="0"] img{object-fit:cover;object-position:top}
.ct{min-height:150px;margin-top:20px}.ct p{margin:5px auto;max-width:36em}
.dirx{display:grid;grid-template-columns:1fr 1fr;gap:0 34px;margin-top:18px;text-align:left}.dirx a{display:block;text-decoration:none;padding:8px 6px;border-bottom:1px solid #8d6a2666;color:#f3e7c8;line-height:1.2}.dirx a:last-child{grid-column:1/-1;text-align:center}.dirx a:hover{background:var(--g);color:#120d06}.dirx b{font:400 21px/1.1 "Poiret One",serif;color:var(--g2);letter-spacing:.05em;display:block;font-weight:700}.dirx a:hover b{color:inherit}.dirx span{font-size:15.5px}
.zig{margin:14px auto 0;padding:0;list-style:none;display:flex;flex-direction:column;align-items:center}.zig li{border:1px solid var(--g);border-bottom:0;padding:9px 16px;background:linear-gradient(90deg,#0b0a08,#2b1f0e,#0b0a08);width:calc(48% + var(--i)*13%);font-size:15.5px;line-height:1.28}.zig li:first-child{border-radius:50% 50% 0 0/46px 46px 0 0;padding-top:20px}.zig b{font:400 21px/1 Limelight,serif;color:var(--g2);display:block}.zig i{color:var(--g);font-style:normal}
.abf{display:block;width:min(640px,100%);margin:8px auto 0;overflow:visible}.abf g{cursor:pointer;outline:0}.abf path{fill:#1b140a;stroke:var(--g);stroke-width:2;transition:fill .25s}.abf g:hover path{fill:#4a3512}.abf g[aria-pressed=true] path{fill:var(--g)}.abf g:focus-visible path{stroke:#fff;stroke-width:4}.abf text{font:400 24px Limelight,serif;fill:var(--g2);text-anchor:middle;dominant-baseline:middle;pointer-events:none}.abf g[aria-pressed=true] text{fill:#120d06}
.col4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:18px 0}.col4 div{border-top:11px double var(--g);border-bottom:11px double var(--g);padding:14px 4px;background:repeating-linear-gradient(90deg,#d9b45b1c 0 1px,#0000 1px 12px)}.col4 b{display:block;color:var(--g);letter-spacing:.1em;text-transform:uppercase;font-size:14px;margin-bottom:6px}.col4 span{display:block}
.med{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.med h3{font:700 21px/1.1 "Poiret One",serif;color:var(--g2)}.med p{margin:5px 0;font-size:16px}
.sky{position:relative;margin:-30px -34px -34px;min-height:560px;padding:44px 24px;display:flex;flex-direction:column;align-items:center;overflow:hidden;background:linear-gradient(#090b1d,#31264a 60%,#8a5a35)}.sky canvas{position:absolute;inset:0;width:100%;height:100%}.sky>*:not(canvas){position:relative}.neon{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;margin-top:20px}.neon a{font:400 27px/1 Limelight,serif;border:2px solid var(--g);background:#0b0a08e0;padding:14px 26px;text-decoration:none}.neon a:hover{background:var(--g);color:#120d06}
.brick{position:absolute;inset:0;z-index:3;display:none;place-content:center;padding:30px;background:#2c1a13 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='60' fill='%23743a28'%3E%3Cpath d='M2 2h86v26H2z'/%3E%3Cpath fill='%236a3323' d='M-43 32h86v26h-86zM47 32h86v26H47z'/%3E%3C/svg%3E")}.brick.on{display:grid}.brick p{background:#e9dcb8;color:#241a0c;padding:18px 24px;rotate:-2deg;max-width:27em;margin:0;box-shadow:0 5px 16px #0008}
.rt{position:relative;display:grid}.rt>*{grid-area:1/1}.pan{position:sticky;top:max(20px,calc(50vh - 260px));align-self:start;justify-self:center;display:flex;flex-direction:column;align-items:center;gap:11px;margin-top:70px;padding:15px 13px;border:1px solid var(--g);background:linear-gradient(160deg,#cda551,#8a6726 45%,#d8b766)}.pan button{width:52px;height:52px;border-radius:50%;border:2px solid #4b3610;background:radial-gradient(circle at 35% 28%,#fff8de,#e8d7a6 60%,#b3954f);color:#241a08;font:400 18px/1 Limelight,serif;box-shadow:0 0 0 3px #0b0a08,inset 0 -3px 5px #0003;padding:0}.pan button[aria-current]{background:radial-gradient(circle,#fff,#ffd24f 60%,#e09a18);box-shadow:0 0 0 3px #0b0a08,0 0 20px #ffcf55}.pan #stop{background:radial-gradient(circle at 35% 28%,#ff9a85,#b51c12 65%);color:#fff;font-size:13px;margin-top:10px}
#op{font-style:italic;min-height:1.5em;margin:12px 16px 0;color:#d9c89c}.note{font-size:14.5px;color:#b9a77c;margin:16px auto 0;max-width:46em;padding:0 16px}
@media (max-width:1100px){.wall{grid-template-columns:minmax(0,1fr)}.pil{display:none}main{padding-bottom:20px}body{--fsb:84px}.rt{position:sticky;bottom:0;z-index:9}.pan{position:static;flex-direction:row;justify-content:center;justify-self:stretch;margin:0;padding:9px 6px;gap:8px}.pan #stop{margin:0 0 0 8px}}
@media (max-width:620px){.frame{margin:7px 19px 0}.cab{padding:22px 14px}.tri,.col4,.med{grid-template-columns:1fr}.col4{grid-template-columns:1fr 1fr}.tri div+div{border-left:0;border-top:1px solid var(--g3)}.dirx{grid-template-columns:1fr}.dirx a{text-align:center}.fan5{gap:6px;height:230px}.fan5 button{width:20px;height:110px}.fan5 button[data-r="1"]{width:36px;height:160px}.fan5 button[data-r="0"]{height:225px;width:58%}.zig li{width:calc(76% + var(--i)*6%)}.sky{margin:-22px -14px}.lintel{width:86%}.pan{gap:7px}.pan button{width:39px;height:39px;font-size:15px}.pan #stop{margin:0;font-size:10.5px}.lead{font-size:18px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'art-deco-1928',
  title: 'Art déco, 1928 — Iván Santander',
  render(p) {
    const orn = '<div class="orn" aria-hidden="true"><i></i></div>';
    const eight = [...p.waysOfWorking, ...p.leadership];
    const blade = eight.map((w, i) => { const a = 180 - i * 22.5, b = a - 21; return `<g role="button" tabindex="0" data-b="${i}" aria-pressed="${!i}" aria-label="${esc(w.title)}"><path d="M${pol(320, 316, 70, a)}L${pol(320, 316, 284, a)}L${pol(320, 316, 306, (a + b) / 2)}L${pol(320, 316, 284, b)}L${pol(320, 316, 70, b)}Z"/><path d="M${pol(320, 316, 70, (a + b) / 2)}L${pol(320, 316, 190, (a + b) / 2)}" style="pointer-events:none"/><text x="${pol(320, 316, 236, (a + b) / 2).split(' ')[0]}" y="${pol(320, 316, 236, (a + b) / 2).split(' ')[1]}">${i + 1}</text></g>`; }).join('');
    const rays = Array.from({ length: 37 }, (_, i) => `<path d="M${pol(200, 168, i % 2 ? 84 : 70, i * 5)}L${pol(200, 168, 112, i * 5)}"/>`).join('');
    const floors = [
      `<p class="sub">${esc(p.profile.locationShort)}</p><h1>${esc(p.profile.name)}</h1>${orn}<p class="sub">${esc(p.profile.roleFull)}</p><p class="lead">${esc(p.profile.lead)}</p><div class="tri">${p.facts.map(f => `<div><b>${esc(f.k)}</b>${esc(f.v)}</div>`).join('')}</div>`,
      `<h2>${esc(p.copy.casesTitle)}</h2>${orn}<div class="fan5" id="fan">${p.cases.map((c, i) => `<button data-i="${i}"${c.media.images[0].h > 300 || i > 2 ? ' data-tall' : ''} aria-label="Ver ${esc(c.name)}"><img src="${esc(c.media.images[0].src)}" alt="${esc(c.media.images[0].alt)}"></button>`).join('')}</div><div class="ct" id="ct" aria-live="polite"></div>`,
      `<h2>Directorio de proyectos</h2><p>${esc(p.copy.projectsIntro)} Son ${p.projects.length}. El edificio, como manda la costumbre, no tiene piso 13.</p><nav class="dirx" aria-label="Proyectos">${p.projects.map(x => `<a href="${projectUrl(x)}"><b>${esc(x.short)}</b><span>${esc(x.title)}</span></a>`).join('')}</nav>`,
      `<h2>${esc(p.copy.experienceTitle)}</h2><ol class="zig">${p.experience.map((j, i) => `<li style="--i:${i}"><b>${esc(j.org)}</b><i>${esc(j.period)}</i><br>${j.roles.map(r => `${esc(r.title)} ${esc(r.desc)}`).join('<br>')}</li>`).join('')}</ol>`,
      `<h2>${esc(p.copy.waysTitle)} y ${esc(p.copy.leadershipTitle.toLowerCase())}</h2><svg class="abf" viewBox="0 0 640 330" role="group" aria-label="Abanico de ocho varillas">${blade}<circle cx="320" cy="316" r="52" fill="url(#au)"/><circle cx="320" cy="316" r="38" fill="#0b0a08"/></svg><div class="ct" style="min-height:112px;margin-top:34px" id="bt" aria-live="polite"></div>`,
      `<h2>${esc(p.copy.stackTitle)}</h2><div class="col4">${p.stackGroups.map(g => `<div><b>${esc(g.label)}</b>${g.items.map(i => `<span>${esc(i)}</span>`).join('')}</div>`).join('')}</div>${orn}<div class="med">${p.hobbies.map(h => `<div><h3>${esc(h.title)}</h3><p>${esc(h.desc)}</p></div>`).join('')}</div>`,
      `<div class="sky"><canvas id="sky" aria-hidden="true"></canvas><h2>${esc(p.copy.contactHeading)}</h2><p class="lead">${esc(p.copy.contactBody)}</p><div class="neon">${ext(p.links.linkedin, 'LinkedIn')}${ext(p.links.github, 'GitHub')}</div></div>`,
    ];
    return `${STYLE}
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="au" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="700"><stop offset="0" stop-color="#8d6a26"/><stop offset=".3" stop-color="#f6e3a4"/><stop offset=".55" stop-color="#b98d38"/><stop offset=".8" stop-color="#f6e3a4"/><stop offset="1" stop-color="#8d6a26"/></linearGradient></defs></svg>
<div class="wall"><div class="pil" aria-hidden="true"></div>
<main>
<svg class="dial" viewBox="0 0 400 176" aria-hidden="true"><g stroke="#d9b45b" stroke-width="2" fill="none"><path d="M10 168A190 190 0 0 1 390 168Z" stroke-width="4"/><path d="M22 168A178 178 0 0 1 378 168"/><path d="M88 168A112 112 0 0 1 312 168"/>${rays}</g>${NUM.map((n, i) => `<text data-n="${i}" x="${pol(200, 168, 146, ANG(i)).split(' ')[0]}" y="${pol(200, 168, 146, ANG(i)).split(' ')[1]}">${n}</text>`).join('')}<g id="needle"><path d="M200 46L207 168H193Z" fill="#f6e3a4"/></g><path d="M160 170a40 40 0 0 1 80 0z" fill="url(#au)"/></svg>
<div class="lintel" id="lin">${FLOORS[0]}</div>
<div class="frame" id="fr"><div class="cab">${floors.map((f, i) => `<section class="fl${i ? '' : ' on'}" id="f${i}" aria-label="${FLOORS[i]}">${f}</section>`).join('\n')}</div>
<div class="brick" id="br"><p></p></div><div class="dr dl">${door()}</div><div class="dr dd">${door()}</div><i class="gap"></i></div>
<p id="op" aria-live="polite"></p>
<p class="note">Recreación del art déco de los rascacielos de 1928, sin relación con ningún edificio. Ese año empezó a moverse la tierra donde se abriría el Chrysler en 1930. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p>
</main><div class="rt"><div class="pil" aria-hidden="true"></div><nav class="pan" aria-label="Tablero del ascensor">${FLOORS.map((f, i) => `<button data-f="${i}" aria-label="${f}" title="${f}">${NUM[i]}</button>`).join('')}<button id="stop" aria-label="Parada de emergencia">PARE</button></nav></div></div>
<script>(function(){
var F=${JSON.stringify(FLOORS)},CS=${JSON.stringify(p.cases.map(c => ({ n: c.name, m: c.meta, d: c.description, s: c.stack.join(' · '), l: c.link })))},B=${JSON.stringify(eight)};
var OP=['Buenas. ¿A qué piso?','Segundo: trabajo en empresa. Cuidado con el escalón.','Tercero: proyectos propios, ${p.projects.length} puertas.','Cuarto: trayectoria. Se lee de abajo hacia arriba.','Quinto: método. Abra el abanico, por favor.','Sexto: taller, herramientas y pasatiempos.','Azotea. Mueva los reflectores y escríbale.'];
var D=document,$=function(i){return D.getElementById(i)},Q=function(s){return D.querySelectorAll(s)},fr=$('fr'),at=0,pos=0,tm=[],busy=0,AC,hum,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}return AC}
function bell(f,t,v){var a=ac();if(!a)return;[1,2.76,5.4].forEach(function(m,i){var o=a.createOscillator(),g=a.createGain(),s=a.currentTime+(t||0);o.frequency.value=f*m;g.gain.setValueAtTime((v||.16)/(i*2+1),s);g.gain.exponentialRampToValueAtTime(.0001,s+1.5/(i+1));o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+1.6)})}
function motor(on){var a=ac();if(!a)return;if(hum){hum.g.gain.linearRampToValueAtTime(0,a.currentTime+.25);hum.o.stop(a.currentTime+.3);hum=null}if(on){var o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(34,a.currentTime);o.frequency.linearRampToValueAtTime(52,a.currentTime+.6);f.type='lowpass';f.frequency.value=170;g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(.3,a.currentTime+.3);o.connect(f);f.connect(g);g.connect(a.destination);o.start();hum={o:o,g:g}}}
function later(f,ms){tm.push(setTimeout(f,calm?0:ms))}
function needle(v,ms){$('needle').style.setProperty('--d',ms+'ms');$('needle').style.setProperty('--n',(-75+25*v)+'deg')}
function lit(i){Q('[data-n]').forEach(function(t,k){t.classList.toggle('lit',k===i)});Q('[data-f]').forEach(function(b,k){k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})}
function arrive(i){at=pos=i;busy=0;motor(0);fr.classList.remove('go','up','down');$('br').classList.remove('on');Q('.fl').forEach(function(f,k){f.classList.toggle('on',k===i)});$('lin').textContent=F[i];$('op').textContent='Ascensorista: «'+OP[i]+'»';bell(1046,0);if(i<pos)bell(784,.25);fr.classList.add('open');try{history.replaceState(null,'','#piso-'+i)}catch(e){}if(i===6)sky()}
function go(i){if(busy)return;if(i===at&&fr.classList.contains('open')&&!$('br').classList.contains('on')){fr.classList.remove('open');bell(1046,0);later(function(){fr.classList.add('open')},900);$('op').textContent='Ascensorista: «Ya estamos aquí, pero con gusto le abro otra vez.»';return}
var n=Math.abs(i-pos)||.5,ms=calm?0:520*n+300,from=pos;busy=1;go.i=i;lit(i);fr.classList.remove('open');$('op').textContent='Subiendo y bajando desde 1928…';
later(function(){$('br').classList.remove('on');fr.classList.add('go',i>=from?'up':'down');motor(1);needle(i,ms);go.t=Date.now();go.ms=ms;go.from=from},700);later(function(){arrive(i)},750+ms)}
Q('[data-f]').forEach(function(b){b.onclick=function(){go(+b.dataset.f)}});
/* Parada de emergencia: entre dos pisos solo hay ladrillo. */
$('stop').onclick=function(){bell(620,0,.2);bell(620,.16,.2);bell(620,.32,.2);if(!busy||!go.t){$('op').textContent='Ascensorista: «Eso solo sirve con el ascensor en marcha. Oprima un piso y pare a mitad de camino.»';return}
tm.forEach(clearTimeout);tm=[];motor(0);var k=Math.min(1,(Date.now()-go.t)/go.ms),v=go.from+(go.i-go.from)*k;v=Math.min(5.5,Math.max(.5,Math.floor(v)+.5));pos=v;at=-1;busy=0;go.t=0;needle(v,200);fr.classList.remove('go','up','down');$('br').firstChild.textContent='Entre '+F[Math.floor(v)]+' y '+F[Math.ceil(v)]+' solo hay ladrillo. Todo edificio esconde su deuda técnica en algún entrepiso; aquí por lo menos está inventariada. Oprima un piso para seguir.';$('br').classList.add('on');fr.classList.add('open');$('lin').textContent='Entrepiso';lit(-1);$('op').textContent='Ascensorista: «Le dije que ese botón no.»'};
/* Trabajo: cinco marcos simétricos. */
function frame(i){Q('#fan button').forEach(function(b,k){var o=((k-i+7)%5)-2;b.style.setProperty('--o',o);b.dataset.r=Math.abs(o);b.setAttribute('aria-pressed',!o)});var c=CS[i],h=$('ct');h.textContent='';function a(t,x,k){var e=D.createElement(t);e.textContent=x;if(k)e.className=k;h.appendChild(e);return e}var t=a('h2',c.n);t.style.fontSize='34px';a('p',c.m,'sub').style.fontSize='16px';a('p',c.d);var l=a('p',c.s);if(c.l){l.appendChild(D.createTextNode(' · '));var k=D.createElement('a');k.href=c.l.href;k.target='_blank';k.rel='noopener noreferrer';k.textContent=c.l.label;l.appendChild(k)}}
Q('#fan button').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;frame(b.dataset.r==='0'?(i+1)%5:i)}});frame(0);
function blade(i){Q('[data-b]').forEach(function(g,k){g.setAttribute('aria-pressed',k===i)});var h=$('bt');h.textContent='';var t=D.createElement('h2'),q=D.createElement('p');t.style.fontSize='30px';t.textContent=B[i].title;q.textContent=B[i].desc;h.appendChild(t);h.appendChild(q)}
Q('[data-b]').forEach(function(g){g.addEventListener('click',function(){blade(+g.dataset.b)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();blade(+g.dataset.b)}})});blade(0);
/* Azotea: perfil escalonado y dos reflectores que siguen el puntero. */
var mx=.5,my=.2,run=0;function sky(){if(run)return;run=1;var c=$('sky'),x=c.getContext('2d'),W=c.width=c.clientWidth,H=c.height=c.clientHeight,sd=7,R=function(){sd=(sd*16807)%2147483647;return sd/2147483647},T=[];for(var i=0;i<17;i++){var w=W/15*(.7+R()*.7),h=H*(.16+R()*.3)*(1.25-Math.abs(i-8)/14);T.push([i*W/16-w/2,w,h,1+Math.floor(R()*3)])}
c.parentNode.onpointermove=function(e){var b=c.getBoundingClientRect();mx=(e.clientX-b.left)/b.width;my=(e.clientY-b.top)/b.height;if(calm)draw(0)};
function draw(t){x.clearRect(0,0,W,H);var ax=mx*W+(calm?0:Math.sin(t/1700)*40),ay=my*H*.8;[.12,.88].forEach(function(s){var X=W*s,Y=H,a=Math.atan2(ay-Y,ax-X),L=H*1.7,g=x.createLinearGradient(X,Y,X+Math.cos(a)*L,Y+Math.sin(a)*L);g.addColorStop(0,'#ffe9a8bb');g.addColorStop(1,'#ffe9a800');x.fillStyle=g;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a-.085)*L,Y+Math.sin(a-.085)*L);x.lineTo(X+Math.cos(a+.085)*L,Y+Math.sin(a+.085)*L);x.fill()});
T.forEach(function(b,i){x.fillStyle='#0b0a10';for(var s=0;s<=b[3];s++){var w=b[1]*(1-s*.26),h=b[2]+s*16;x.fillRect(b[0]+(b[1]-w)/2,H-h,w,h)}x.fillRect(b[0]+b[1]/2-1,H-b[2]-b[3]*16-22,2,24);x.fillStyle='#ffd76a';for(var q=0;q<b[1]/11-1;q++)for(var r=0;r<b[2]/15-1;r++)if((q*7+r*13+i*5)%4===0)x.fillRect(b[0]+6+q*11,H-b[2]+9+r*15,3,6)});if(!calm&&at===6)requestAnimationFrame(draw);else run=0}draw(0)}
var h=(location.hash.match(/piso-(\\d)/)||[])[1];h=h?Math.min(6,+h):0;at=pos=h;needle(h,0);lit(h);Q('.fl').forEach(function(f,k){f.classList.toggle('on',k===h)});$('lin').textContent=F[h];$('op').textContent='Ascensorista: «'+OP[h]+'»';setTimeout(function(){fr.classList.add('open');if(h===6)sky()},calm?0:500);
})();</script>`;
  },
};
