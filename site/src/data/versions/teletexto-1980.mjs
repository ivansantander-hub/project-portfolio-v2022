// @ts-check
/**
 * «Ceefax», el teletexto de la BBC, hacia 1980: páginas de tres cifras, 40 columnas por 24 filas, ocho
 * colores, mosaicos de 2 x 3 bloques y códigos de color que ocupan una casilla.
 * Las páginas llegan cuando les toca el turno, las subpáginas rotan y todo se maneja
 * con el mando. Fuentes: en.wikipedia.org/wiki/Teletext y /wiki/Ceefax.
 * Tipografía: la 8x8 de dominio público de Daniel Hepper (github.com/dhepper/font8x8).
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
/** @typedef {{t:string,s:string[][],f?:number[],a?:number,pic?:string[],l?:string,sub?:string[],next?:number}} Page */

/* Los códigos de control reales: 1-7 color de letra, 13 doble alto, 24 oculto, 8 parpadeo, 29 fondo. */
const R = '\x01', G = '\x02', Y = '\x03', B = '\x04', M = '\x05', C = '\x06', W = '\x07', DH = '\x0d', HID = '\x18', FL = '\x08', BG = '\x1d';
const wrap = (/** @type {string} */ s, w = 38) => {
  /** @type {string[]} */ const o = []; let l = '';
  for (const x of s.split(' ')) { if ((l + ' ' + x).trim().length > w) { o.push(l); l = x; } else l = (l + ' ' + x).trim(); }
  return l ? [...o, l] : o;
};
const para = (/** @type {string} */ c, /** @type {string} */ s) => wrap(s).map(l => c + l);
const head = (/** @type {string} */ t, /** @type {string} */ bg = B, fg = Y) => [bg + BG + fg + DH + t.toUpperCase(), ''];
const dots = (/** @type {string} */ a, /** @type {string|number} */ b, w = 38) => a.slice(0, w - 5) + ' ' + '.'.repeat(Math.max(1, w - 2 - a.slice(0, w - 5).length - String(b).length)) + ' ' + b;

/** Letras en mosaico: cada letra de 8 x 9 puntos ocupa 4 x 3 casillas. */
const BITS = /** @type {Record<string,number[]>} */ ({ I: [30, 12, 12, 12, 12, 12, 30], V: [51, 51, 51, 51, 51, 30, 12], A: [12, 30, 51, 51, 63, 51, 51], N: [99, 103, 111, 123, 115, 99, 99], T: [63, 45, 12, 12, 12, 12, 30], E: [63, 3, 3, 31, 3, 3, 63], C: [30, 51, 3, 3, 3, 51, 30], F: [63, 3, 3, 31, 3, 3, 3], X: [99, 99, 54, 28, 28, 54, 99] });
const logo = (/** @type {string} */ w, /** @type {string[]} */ cs) => [0, 1, 2].map(r => cs[r] + [...w].map(ch => [0, 1, 2, 3].map(c => {
  let m = 0; for (let y = 0; y < 3; y++) for (let x = 0; x < 2; x++) if ((BITS[ch][r * 3 + y - 1] || 0) >> (c * 2 + x) & 1) m |= 1 << (y * 2 + x);
  return m ? String.fromCharCode(0xE000 + m) : ' ';
}).join('')).join(''));
const bar = (/** @type {string} */ c, m = 12) => c + String.fromCharCode(0xE000 + m).repeat(39);

/** @returns {Record<number, Page>} */
function pages(/** @type {Portfolio} */ p) {
  const c = p.copy, n = p.profile.name;
  /** @type {Record<number, Page>} */ const P = {};
  P[100] = { t: 'Índice', f: [110, 200, 300, 700], s: [[
    ...logo('CEEFAX', [Y, Y, C]), bar(B, 3), W + DH + n, '', C + p.profile.roleShort.slice(0, 38), bar(B, 48),
    Y + dots('Quién es', 101), Y + dots('En cifras', 102), W + dots(c.casesTitle, 110), W + dots(c.projectsTitle, 200), W + dots(c.experienceTitle, 300),
    C + dots(c.waysTitle, 400), C + dots(c.leadershipTitle, 410), C + dots('Stack', 500), G + dots(c.hobbiesTitle, 600), G + dots('Concurso: gánale al mando', 800), G + dots('Subtítulos', 888), M + dots(c.contactTitle, 700), R + dots('Sobre este teletexto', 199)]] };
  P[101] = { t: 'Quién es', f: [102, 110, 300, 700], s: [[...head(n), '', ...para(W, p.profile.lead), '', ...p.facts.flatMap(f => [Y + f.k.toUpperCase(), ...para(C, f.v)]), '', ...para(G, c.aboutLead)]] };
  P[102] = { t: 'En cifras', f: [101, 110, 300, 500], s: p.numbers.map((x, i) => [...head(c.numbersTitle, R, W), '', '', Y + DH + '     ' + x.value, '', '', ...para(W, x.label), '', ...p.numbers.map((_, k) => (k === i ? G + BG + '\x07' : B + BG + '\x07') + ' '.repeat(Math.round(37 * (k + 1) / p.numbers.length) - 2) + '\x1c').slice(0, i + 1), '', C + `Cifra ${i + 1} de ${p.numbers.length}. Rotan solas.`]) };
  P[110] = { t: c.casesTitle, f: [111, 112, 113, 100], s: [[...head(c.casesTitle, G, W), '', ...para(C, c.casesIntro), '', ...p.cases.flatMap((x, i) => [W + dots(x.name, 111 + i), Y + '  ' + x.meta.slice(0, 36), ''])]] };
  p.cases.forEach((x, i) => {
    P[111 + i] = { t: x.name, f: [i ? 110 + i : 115, i < p.cases.length - 1 ? 112 + i : 111, 110, 100], pic: x.media.images.map(m => m.src), l: x.link ? x.link.href : '', s: [
      [...head(x.name, G, W), '', Y + x.meta, '', ...para(W, x.description), '', C + 'HECHO CON', ...para(G, x.stack.join(', ')), '', ...(x.link ? [M + 'ENLACE' + W + `>${x.link.label}<`] : []), '', Y + 'La pantalla, en la subpágina 2.'], [`#${x.name}`]] };
  });
  P[200] = { t: c.projectsTitle, f: [201, 300, 110, 100], s: [[...head(c.projectsTitle, M, W), ...para(C, c.projectsIntro), '', ...p.projects.map((x, i) => (i % 2 ? W : Y) + dots(x.short, 201 + i))]] };
  p.projects.forEach((x, i) => { P[201 + i] = { t: x.short, l: projectUrl(x), f: [i ? 200 + i : 200 + p.projects.length, i < p.projects.length - 1 ? 202 + i : 201, 200, 100], s: [[...head(x.short, M, W), '', ...para(Y, x.title), '', ...para(C, x.note), '', bar(M, 12), '', W + 'La nota completa no cabe en 24 filas:', G + '>Leer el caso completo<']] }; });
  P[300] = { t: c.experienceTitle, f: [400, 110, 200, 100], s: p.experience.map((j, i) => [...head(c.experienceTitle, B, W), G + `${i + 1}/${p.experience.length}` + Y + j.org.toUpperCase(), C + '    ' + j.period, '', ...j.roles.flatMap(r => [...para(W, r.title), ...para(C, r.desc), ''])]) };
  P[400] = { t: c.waysTitle, f: [410, 300, 500, 100], s: p.waysOfWorking.map((w, i) => [...head(c.waysTitle, C, B), '', R + DH + String(i + 1), '', ...para(Y, w.title), '', ...para(W, w.desc)]) };
  P[410] = { t: c.leadershipTitle, f: [400, 300, 500, 100], s: [[...head(c.leadershipTitle, C, B), '', ...p.leadership.flatMap(w => [...para(Y, w.title), ...para(W, w.desc), ''])]] };
  P[500] = { t: 'Stack', f: [400, 110, 200, 100], s: [[...head('Tablero de tecnologías', W, B), ...p.stackGroups.flatMap(g => [G + g.label.toUpperCase(), ...para(W, g.items.join('  ')), bar(B, 12)]), C + 'Sin cotizaciones: aquí no se vende', C + 'humo.']] };
  P[600] = { t: c.hobbiesTitle, f: [800, 101, 200, 100], s: [[...head(c.hobbiesTitle, Y, B), '', ...p.hobbies.flatMap(h => [...para(G, h.title), ...para(W, h.desc), '']), bar(R, 12), Y + 'CHISTE: ¿qué le dijo un mosaico a otro?', C + HID + 'No me tapes, que somos seis.', R + '(tecla REVELAR)']] };
  P[700] = { t: c.contactTitle, f: [101, 110, 200, 100], l: p.links.linkedin, s: [[...head(c.contactHeading, R, Y), '', ...para(W, c.contactBody), '', G + 'LinkedIn' + W + '>Escribir por LinkedIn<', '', G + 'GitHub  ' + W + '>Ver el código<', '', C + p.profile.locationShort, '', Y + FL + 'Este teletexto sí contesta.']] };
  P[199] = { t: 'Sobre este teletexto', f: [100, 101, 110, 200], s: [[...head('Sobre este teletexto', W, B), '', ...para(W, 'Recrea Ceefax, el teletexto que la BBC abrió el 23 de septiembre de 1974, como se veía hacia 1980.'), '', ...para(C, 'Las cuatro teclas de color llegaron más tarde, en los 80: aquí están porque hacen falta.'), '', ...para(Y, 'Recreación sin relación con la BBC.'), '', G + '>Todas las versiones<', G + '>ivansantander.com<']] };
  /** @type {[string,string[],number][]} */ const Q = [
    ['¿Desde qué año escribe software?', ['1999', p.numbers[0].value, '2012', '2023'], 1],
    ['¿Qué proyecto suyo genera sitios estáticos?', [p.projects[4].short, p.projects[10].short, p.projects.find(x => x.slug === 'mini-astro')?.short || '', p.projects[1].short], 2],
    ['¿Qué hace primero antes de proponer?', ['Un café', 'Un rediseño', 'Una reunión', p.waysOfWorking[0].title.split(' ')[0]], 3],
    ['¿Quién usa QR Access?', ['Eventos y recintos', 'Astronautas', 'Submarinos', 'Los gatos'], 0]];
  P[800] = { t: 'Concurso', f: [801, 100, 600, 700], s: [[...head('Gánale al mando', R, Y), '', ...para(W, `${Q.length} preguntas sobre ${n}. Se contesta con las teclas de color. Si fallas, vuelves a empezar.`), '', C + 'Las respuestas están repartidas por', C + 'este mismo teletexto.', '', Y + FL + 'ROJO' + W + 'para empezar ........ 801']] };
  Q.forEach(([q, a, ok], i) => { P[801 + i] = { t: `Pregunta ${i + 1}`, f: a.map((_, k) => (k === ok ? (i < Q.length - 1 ? 802 + i : 899) : 898)), s: [[...head(`Pregunta ${i + 1} de ${Q.length}`, R, Y), '', ...para(W, q), '', ...a.flatMap((x, k) => [[R, G, Y, C][k] + BG + (k === 0 ? W : '\x04') + ' ' + x.padEnd(24).slice(0, 34) + '\x1c', '']), M + 'Pista:' + W + HID + `empieza por «${a[ok][0]}»`]] }; });
  P[898] = { t: 'No era', f: [801, 101, 110, 100], s: [[...head('No era esa', B, W), '', '', ...para(Y, 'El mando lleva la ventaja. Repasa la página 101 y vuelve.'), '', R + 'ROJO' + W + 'para intentarlo ..... 801']] };
  P[899] = { t: 'Ganaste', f: [801, 700, 200, 100], s: [[...head('¡Le ganaste al mando!', G, W), '', Y + FL + DH + '  * * * CAMPEÓN * * *', '', '', ...para(W, 'El premio es el de siempre en estos concursos: ninguno, y contarlo mañana.'), '', C + dots('Contárselo a Iván', 700)]] };
  P[888] = { t: 'Subtítulos', s: [[]], sub: [...wrap(p.profile.lead, 32).reduce((/** @type {string[]} */ o, l, i) => (i % 2 ? o[o.length - 1] += '\n' + l : o.push(l), o), []), '(SUENA UN TELÉFONO\nDE DISCO)', ...p.leadership.map(x => wrap(x.title, 32).join('\n'))], f: [100, 101, 110, 700] };
  return P;
}

const STYLE = `<style>
@font-face{font-family:TX;src:url(data:font/woff2;base64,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) format("woff2")}
*{box-sizing:border-box;margin:0;padding:0}
body{--fsr:12px;--fsb:12px;min-height:100vh;background:#8a5a34 repeating-linear-gradient(90deg,#0000 0 118px,#0003 118px 120px);font:13px/1.45 Helvetica,Arial,sans-serif;color:#f4e7d0}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}[hidden]{display:none!important}
main{display:flex;justify-content:center;align-items:center;gap:36px;padding:22px 16px;min-height:100vh}
#tv{background:linear-gradient(#3b2a1d,#22170f);padding:20px 20px 12px;border-radius:14px;box-shadow:0 24px 50px #0009,inset 0 2px #6d5038}
#tb{background:#111;padding:22px;border-radius:34px/28px;box-shadow:inset 0 0 0 3px #000,inset 0 0 0 5px #3a3a3a}
#sc{--w:min(760px,100vw - 420px,(100vh - 170px)*1.333);position:relative;width:var(--w);aspect-ratio:4/3;background:#000;border-radius:16px/12px;overflow:hidden}
#sc::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0002 2px 3px);box-shadow:inset 0 0 60px #000a}
#tx{position:absolute;left:0;top:0;width:320px;height:400px;transform-origin:0 0;font:16px/1 TX,monospace;color:#fff;white-space:pre}
#tx>div{height:16px;overflow:hidden}#tx .dh{height:32px;overflow:visible}#tx .dh>span{display:inline-block;transform:scaleY(2);transform-origin:0 0;height:16px}
#tx button,#tx a{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-decoration:none}#tx button:hover,#tx a:hover,#tx button:focus-visible,#tx a:focus-visible{background:#fff;color:#000;outline:0}
.f{animation:f 1.2s steps(1) infinite}@keyframes f{60%{opacity:0}}.h{visibility:hidden}.rv .h{visibility:visible}
#pc{position:absolute;inset:0;width:100%;height:100%}#sb{position:absolute;left:0;right:0;bottom:9%;text-align:center;font:calc(var(--w)/21)/1.15 TX,monospace;white-space:pre-line}#sb span{background:#000;color:#ff0;padding:0 .4em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.pl{display:flex;justify-content:space-between;align-items:center;padding:10px 8px 0;color:#c9ad8c;letter-spacing:.2em;font-size:11px}.pl i{width:8px;height:8px;border-radius:50%;background:#f33}
#rc{width:190px;flex:none;background:linear-gradient(90deg,#2b2b2d,#454548 40%,#29292b);border-radius:16px;padding:16px 14px 18px;box-shadow:0 14px 26px #0008,inset 0 1px #777;display:grid;grid-template-columns:repeat(12,1fr);gap:8px}
#rc button{grid-column:span 4;height:34px;border:0;border-radius:5px;background:#e8e4da;color:#222;font:700 13px/1 Helvetica,Arial,sans-serif;box-shadow:0 3px #8d887c;cursor:pointer;touch-action:manipulation}#rc button:active{transform:translateY(2px);box-shadow:0 1px #8d887c}#rc .s{font-size:9px;background:#8f959c;color:#111;box-shadow:0 3px #5a5f66}#rc .k{grid-column:span 3;height:22px}#rc .on{background:#ffd34d}#rc p{grid-column:span 12;text-align:center;font-size:10px;letter-spacing:.15em;color:#ccc}
#rc .c0{background:#e22;box-shadow:0 3px #811}#rc .c1{background:#1b3;box-shadow:0 3px #072}#rc .c2{background:#fd0;box-shadow:0 3px #960}#rc .c3{background:#0cd;box-shadow:0 3px #067}
.no{grid-column:span 12;font-size:11px;line-height:1.4;color:#ddd}.no a{color:#ffe28a}
@media (max-width:820px){main{flex-direction:column;gap:14px;padding:8px}#sc{--w:calc(100vw - 44px)}#tv{padding:8px;border-radius:10px}#tb{padding:6px;border-radius:18px}#sc{aspect-ratio:1/1.050;border-radius:10px}.pl{padding:6px 6px 0}#rc{width:100%;max-width:374px;padding:12px;gap:7px}#rc button{height:38px}#rc .k{height:30px}.no{padding-bottom:44px;padding-right:50px}}
@media (prefers-reduced-motion:reduce){.f,#pc *{animation:none!important}}
#pc .mo{animation:mo .28s steps(2) infinite alternate;transform-origin:320px 246px}@keyframes mo{to{transform:scaleY(.25)}}#pc .oj{animation:oj 4s steps(1) infinite;transform-origin:320px 196px}@keyframes oj{94%{transform:scaleY(.1)}}
@media (max-width:760px){body{--fsb:236px}}
</style>`;

/* Lo que daban en la tele: un presentador propio, para «mezclar» y para los subtítulos. */
const TV = `<svg id="pc" viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un presentador de noticias dibujado" hidden><path fill="#1d5c7a" d="M0 0h640v480H0z"/><path fill="#2c86a8" d="M0 60h640v18H0zM0 110h640v8H0z"/><circle cx="520" cy="130" r="58" fill="#e8a13a"/><path d="M462 130h116M520 72v116" stroke="#1d5c7a" stroke-width="5"/><path d="M170 480c0-120 70-150 150-150s150 30 150 150z" fill="#7a3b22"/><path d="M285 330l35 62 35-62z" fill="#fff"/><path d="M312 352h16l8 80-16 22-16-22z" fill="#c22"/><path d="M255 190c0-90 130-90 130 0v40c0 90-130 90-130 0z" fill="#dda36e"/><path d="M243 205c-14-110 164-120 154 0-12-46-30-52-77-52s-66 10-77 52z" fill="#3a2415"/><g class="oj"><circle cx="295" cy="196" r="7"/><circle cx="345" cy="196" r="7"/></g><path d="M273 196a22 20 0 1 1 44 0 22 20 0 1 1-44 0zM323 196a22 20 0 1 1 44 0 22 20 0 1 1-44 0zM317 194h6" fill="none" stroke="#222" stroke-width="4"/><path d="M290 226c20-9 40-9 60 0-20 6-40 6-60 0z" fill="#3a2415"/><ellipse class="mo" cx="320" cy="246" rx="17" ry="9" fill="#7a1f1f"/><path fill="#5a3a1f" d="M0 420h640v60H0z"/><path fill="#7b522d" d="M0 420h640v10H0z"/></svg>`;

const SCRIPT = String.raw`
var D=document,$=function(s){return D.querySelector(s)},tx=$('#tx'),sc=$('#sc'),HEX=['#000','#f00','#0f0','#ff0','#22f','#f0f','#0ff','#fff'],cur=100,sub=0,buf='',hold=0,rev=0,mode='text',size=0,roll=0,want=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches,mos={},t0=Date.now();
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function row(s){var fg=7,bg=0,fl=0,h=0,dh=/\r/.test(s),o='',open=0,n=0,txt='';function span(){if(open)o+='</span>';o+='<span class="'+(fl?'f ':'')+(h?'h':'')+'" style="color:'+HEX[fg]+(bg?';background:'+HEX[bg]:'')+'">';open=1}span();
for(var i=0;i<s.length&&n<40;i++){var c=s.charCodeAt(i);n++;if(c<8){o+=' ';fg=c;h=0;span()}else if(c===8){o+=' ';fl=1;span()}else if(c===24){o+=' ';h=1;span()}else if(c===29){bg=fg;span();o+=' '}else if(c===28){bg=0;span();o+=' '}else if(c===13)o+=' ';else if(c===62&&s.indexOf('<',i)>0){var e=s.indexOf('<',i),l=s.slice(i+1,e),u=LINK[l]||(PG[cur].l);o+=' <a href="'+u+'"'+(/^http/.test(u)?' target="_blank" rel="noopener noreferrer"':'')+'>'+esc(l)+'</a> ';n+=e-i;i=e}else{var m=/^\d{3}(?!\d)/.exec(s.slice(i));if(m&&PG[m[0]]&&!/[\d(]/.test(s[i-1]||'')&&s.slice(i).trim()===m[0]){o+='<button type="button" data-p="'+m[0]+'">'+m[0]+'</button>';i+=2;n+=2}else o+=esc(s[i])}}
while(n++<40)o+=' ';if(open)o+='</span>';if(dh)o=o.replace(/<\/?span[^>]*>/g,function(z){return z}).replace(/^/,'');return dh?'<div class="dh"><span style="background:'+HEX[bg]+'">'+o+'</span></div>':'<div>'+o+'</div>'}
var DI=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],MS=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
function two(n){return(n<10?'0':'')+n}
function header(){var d=new Date(),q=buf?(buf+'---').slice(0,3):want||cur,z=roll||cur;$('#hd').innerHTML='<span style="color:'+(want||buf?'#0f0':'#fff')+'"> P'+q+'</span><span> '+(hold?'<span style="color:#f00">HOLD    </span>':'CEEFAX 1')+' '+z+' '+DI[d.getDay()]+two(d.getDate())+' '+MS[d.getMonth()]+' </span><span style="color:#ff0">'+two(d.getHours())+':'+two(d.getMinutes())+'/'+two(d.getSeconds())+'</span>'}
var FC=['#f00','#0f0','#ff0','#0ff'];
function draw(){var p=PG[cur],r=p.s[sub]||[],h='',n=0;if(p.pic&&sub===1)h=mosaic(p);else r.forEach(function(l,i){if(i&&/\r/.test(r[i-1])||n>21)return;h+=row(l);n+=/\r/.test(l)?2:1});$('#bd').innerHTML=h;$('#bd').className=rev?'rv':'';
$('#ft').innerHTML=(p.f||[]).map(function(x,i){return'<button type="button" data-p="'+x+'" style="color:'+FC[i]+'">'+esc((/^80[1-4]$/.test(cur)?['Rojo','Verde','Amarillo','Azul'][i]:{300:'Carrera',400:'Método',410:'Liderazgo',600:'Ocio',199:'Ayuda'}[x]||PG[x].t.replace(/^(Trabajo|Proyectos) .*/,'$1')).slice(0,9)+'          ').slice(0,10)+'</button>'}).join('');$('#sn').textContent=p.s.length>1?(sub+1)+'/'+p.s.length:'';header();view()}
/* La captura del caso, en mosaicos de 2 x 3: 76 x 51 puntos. */
function mosaic(p){if(mos[cur])return mos[cur];var id=cur,n=0,W=76,H=51,c=D.createElement('canvas'),x=c.getContext('2d'),I;c.width=W;c.height=H;I=p.pic.map(function(s){var i=new Image();i.onload=function(){if(++n<p.pic.length)return;var t=0;x.fillStyle='#000';x.fillRect(0,0,W,H);I.forEach(function(k){t+=k.width/k.height});var A=1.05,h=Math.min(H,W/t/A),o=(W-h*t*A)/2;I.forEach(function(k){var w=h*k.width/k.height*A;x.drawImage(k,o,(H-h)/2,w,h);o+=w});var d=x.getImageData(0,0,W,H).data,out='';
for(var r=0;r<17;r++){var q=' ',lf=-1,lb=-1,s='';for(var k=0;k<38;k++){var L=[],hi=[0,0,0,0],lo=[0,0,0,0],a=0,j,b;for(j=0;j<6;j++){b=((r*3+(j>>1))*W+k*2+(j&1))*4;L[j]=d[b]*.3+d[b+1]*.59+d[b+2]*.11;a+=L[j]/6}var mk=0;for(j=0;j<6;j++){b=((r*3+(j>>1))*W+k*2+(j&1))*4;var g=L[j]>a+3?hi:lo;if(g===hi)mk|=1<<j;g[0]+=d[b];g[1]+=d[b+1];g[2]+=d[b+2];g[3]++}
function near(g){if(!g[3])return 0;var v=[g[0]/g[3],g[1]/g[3],g[2]/g[3]],mx=Math.max(v[0],v[1],v[2]),mn=Math.min(v[0],v[1],v[2]);if(mx<70)return 0;var t=mx-mn>50?(mx+mn)/2:0;return t?(v[0]>t?1:0)|(v[1]>t?2:0)|(v[2]>t?4:0):mx>120?7:0}
var F=near(hi),K=near(lo);F=[0,1,2,3,4,5,6,7][F];if(F!==lf||K!==lb){s+=(lf<0?'':'</span>')+'<span style="color:'+HEX[F]+';background:'+HEX[K]+'">';lf=F;lb=K}s+=mk?String.fromCharCode(0xE000+mk):' '}out+='<div> '+s+'</span></div>'}
mos[id]=row('\x02\x1d\x07\r'+p.t.toUpperCase())+out+row('')+row('\x03'+'Señal original en la subpágina 1');if(cur===id&&sub===1)draw()};i.src=s;return i});return row('')+row('\x06'+'Componiendo mosaicos...')}
function fit(){var r=sc.getBoundingClientRect();tx.style.transform='scale('+r.width/320+','+r.height/400*(size?2:1)+') translateY('+(size===2?'-200px':'0')+')'}
function view(){var tv=mode!=='text',s=PG[cur].sub;$('#pc').toggleAttribute('hidden',!(tv||s));tx.hidden=mode==='tv'||!!s&&!want&&!buf;tx.style.background=mode==='mix'||s?'none':'#000';$('#sb').hidden=!s||mode==='tv';if(s)$('#sb span').textContent=s[sub%s.length];[].forEach.call(D.querySelectorAll('#rc [data-a]'),function(b){var a=b.dataset.a;b.classList.toggle('on',a===mode||a==='hold'&&!!hold||a==='rev'&&!!rev||a==='size'&&!!size)});fit()}
var W=0;
function ask(n){buf='';want=n;if(mode==='tv')mode='text';clearInterval(W);if(!PG[n]){var k=0;W=setInterval(function(){roll=100+(k++*37)%789;header();if(k>16){clearInterval(W);roll=0;want=0;$('#bd').innerHTML=row('')+row('\x01\x1d\x07\rPÁGINA '+n)+row('')+row('\x07No se emite. Como tantas noches.')+row('')+row('\x06Prueba el índice ............... 100');header();view()}},70);header();view();return}
var a=still?1:6+Math.random()*9|0,z=n-a;W=setInterval(function(){roll=z<100?z+789:z;z++;header();if(a--<=0){clearInterval(W);roll=0;want=0;cur=n;sub=0;rev=0;size=0;t0=Date.now();draw();try{history.replaceState(null,'','#'+n)}catch(e){}}},70);header();view()}
function sib(k){var a=Object.keys(PG).map(Number),i=a.indexOf(cur);ask(a[(i+k+a.length)%a.length])}
function act(a){if(/^\d$/.test(a)){if(!buf&&(a==='0'||a==='9')){buf='';$('#hd').firstChild.textContent=' P'+a+'??';return}buf+=a;if(mode==='tv')mode='text';if(buf.length===3)ask(+buf);else{header();view()}}
else if(/^c\d$/.test(a)){var f=PG[cur].f;if(f)ask(f[+a[1]])}else if(a==='hold'){hold=!hold;t0=Date.now();header();view()}else if(a==='rev'){rev=!rev;$('#bd').className=rev?'rv':'';view()}else if(a==='size'){size=(size+1)%3;view()}else if(a==='idx')ask(100);else if(a==='+')sib(1);else if(a==='-')sib(-1);else if(a==='sub'){var n=PG[cur].sub||PG[cur].s;sub=(sub+1)%n.length;t0=Date.now();if(n.length<2)$('#sn').textContent=$('#sn').textContent?'':'1/1';else draw()}else{mode=a;view()}}
D.addEventListener('click',function(e){var b=e.target.closest('[data-p],[data-a]');if(!b)return;$('.pl i').style.opacity=.2;setTimeout(function(){$('.pl i').style.opacity=1},120);if(b.dataset.p)ask(+b.dataset.p);else act(b.dataset.a)});
D.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;var k=e.key,a=/^\d$/.test(k)?k:{PageDown:'+',PageUp:'-',ArrowRight:'+',ArrowLeft:'-',ArrowDown:'sub',r:'c0',v:'c1',a:'c2',z:'c3',h:'hold','?':'rev',m:'mix',t:'tv',x:'text',i:'idx',Escape:'idx'}[k];if(a){e.preventDefault();act(a)}});
setInterval(function(){if(D.hidden)return;if(!want&&!buf||roll)header();var n=PG[cur].sub||PG[cur].s;if(!hold&&!want&&!rev&&n.length>1&&Date.now()-t0>(PG[cur].sub?3600:9000)){t0=Date.now();sub=(sub+1)%n.length;draw()}},1000);
addEventListener('resize',fit);var q=+location.hash.slice(1);if(PG[q])cur=q;draw();`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'teletexto-1980',
  title: 'Ceefax, teletexto (1980) — Iván Santander',
  render(p) {
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const b = (/** @type {string} */ a, /** @type {string} */ t, cls = '', al = '') => `<button type="button" data-a="${a}"${cls ? ` class="${cls}"` : ''}${al ? ` aria-label="${al}"` : ''}>${t}</button>`;
    /** @type {Record<string,string>} */ const L = { 'Escribir por LinkedIn': p.links.linkedin, 'Ver el código': p.links.github, 'Todas las versiones': '/versions/', 'ivansantander.com': '#todo' };
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio en Ceefax, el teletexto de la BBC</h1>
<main>
<div id="tv"><div id="tb"><div id="sc">${TV}<p id="sb" hidden><span></span></p><div id="tx"><div id="hd"></div><div id="bd" aria-live="polite" style="height:368px"></div><nav id="ft" aria-label="Enlaces de color"></nav></div></div></div><div class="pl"><span>COLOUR</span><span id="sn"></span><i></i></div></div>
<div id="rc" role="group" aria-label="Mando a distancia">
${b('tv', 'TV', 's')}${b('text', 'TEXTO', 's')}${b('mix', 'MEZCLA', 's')}
${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => b(String(n), String(n))).join('')}${b('-', '◀', '', 'Página anterior')}${b('0', '0')}${b('+', '▶', '', 'Página siguiente')}
${b('c0', '', 'k c0', 'Tecla roja')}${b('c1', '', 'k c1', 'Tecla verde')}${b('c2', '', 'k c2', 'Tecla amarilla')}${b('c3', '', 'k c3', 'Tecla azul')}
${b('hold', 'HOLD', 's', 'Detener la rotación')}${b('rev', 'REVELAR', 's')}${b('size', 'TAMAÑO', 's')}
${b('idx', 'ÍNDICE', 's')}${b('sub', 'SUBPÁG', 's', 'Siguiente subpágina')}<button type="button" class="s" data-p="199">AYUDA</button>
<div class="no">Marca tres cifras y espera el turno de la página, o toca su número en la pantalla. En el teclado, las teclas de color son R, V, A y Z.<br><a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></div></div>
</main>
<script>(function(){var PG=${j(pages(p))},LINK=${j(L)};${SCRIPT}})();</script>`;
  },
};
