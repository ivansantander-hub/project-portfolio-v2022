// @ts-check
/**
 * «Commodore 64» (1982): la pantalla de encendido de 40 x 25, un BASIC pequeño que
 * de verdad interpreta (con editor de pantalla, POKE a los colores y al chip SID),
 * una unidad de disco cuyos programas, listables con LIST, muestran el portafolio,
 * y un juego. Paleta y presentación: en.wikipedia.org/wiki/Commodore_64.
 * Tipografía: la 8x8 de dominio público de Daniel Hepper (github.com/dhepper/font8x8).
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const clean = (/** @type {string} */ s) => s.replace(/["«»“”]/g, "'").replace(/[—–]/g, '-').replace(/·/g, '/').toUpperCase();
const wrap = (/** @type {string} */ s, w = 37) => {
  /** @type {string[]} */ const out = []; let l = '';
  for (const word of clean(s).split(' ')) { if ((l + ' ' + word).trim().length > w) { out.push(l); l = word; } else l = (l + ' ' + word).trim(); }
  return l ? [...out, l] : out;
};

/** Escribe un programa BASIC: bloques [color CHR$, texto]; pausa cada 19 filas. */
function program(/** @type {string} */ title, /** @type {[number,string][]} */ blocks, /** @type {number[]} */ colors, tail = '') {
  /** @type {string[]} */ const L = [];
  const add = (/** @type {string} */ t) => L.push(`${(L.length + 1) * 10} ${t}`);
  add(`POKE 53280,${colors[0]}:POKE 53281,${colors[1]}`);
  let row = 0;
  const head = () => { add(`PRINT CHR$(147)CHR$(5)CHR$(18)" ${clean(title)} "CHR$(146)`); add('PRINT'); row = 2; };
  head();
  for (const [c, t] of blocks) {
    const ls = wrap(t);
    if (row + ls.length > 20) { add('PRINT CHR$(5)"  -- PULSA UNA TECLA --"'); add('GOSUB 9000'); head(); }
    ls.forEach((l, i) => add(`PRINT ${i ? '' : `CHR$(${c})`}" ${l}"`));
    row += ls.length;
    if (row < 20) { add('PRINT'); row++; }
  }
  if (tail) L.push(...tail.split('\n'));
  else { add('PRINT CHR$(5)"  -- UNA TECLA PARA EL MENU --"'); add('GOSUB 9000'); add('LOAD"PORTAFOLIO",8,1'); }
  L.push('9000 GET K$:IF K$="" THEN 9000', '9010 RETURN');
  return L;
}

function disk(/** @type {Portfolio} */ p) {
  /** @type {[string,string[]][]} */ const D = [];
  /** @type {string[]} */ const urls = [];
  const url = (/** @type {string} */ u) => 50000 + urls.push(u) - 1;
  const cases = p.cases.map(c => clean(c.name));
  D.push(['PORTAFOLIO', [
    '10 POKE 53280,6:POKE 53281,0',
    '20 PRINT CHR$(147)CHR$(158)"  **** ' + clean(p.profile.name) + ' ****"',
    `30 PRINT:PRINT CHR$(5)"  ${clean(p.profile.statement)}"`,
    `40 PRINT CHR$(151)"  ${clean(p.profile.locationShort)}"`,
    '50 PRINT:PRINT CHR$(159)"  1. QUIEN ES":PRINT"  2. TRABAJO EN EMPRESA"',
    '60 PRINT"  3. PROYECTOS PROPIOS":PRINT"  4. TRAYECTORIA"',
    '70 PRINT"  5. COMO TRABAJA Y LIDERA":PRINT"  6. STACK Y AFICIONES"',
    '80 PRINT"  7. CONTACTO":PRINT CHR$(153)"  8. CAZABUGS (JUEGO)"',
    '90 PRINT"  9. LABERINTO DE UNA LINEA"',
    '100 PRINT:PRINT CHR$(154)"  ELIGE UN NUMERO ";',
    '110 GET K$:IF K$="" THEN 110',
    '120 IF K$="1" THEN LOAD"QUIEN",8,1', '130 IF K$="2" THEN LOAD"TRABAJO",8,1', '140 IF K$="3" THEN LOAD"PROYECTOS",8,1',
    '150 IF K$="4" THEN LOAD"TRAYECTORIA",8,1', '160 IF K$="5" THEN LOAD"METODO",8,1', '170 IF K$="6" THEN LOAD"STACK",8,1',
    '180 IF K$="7" THEN LOAD"CONTACTO",8,1', '190 IF K$="8" THEN LOAD"CAZABUGS",8,1', '200 IF K$="9" THEN LOAD"LABERINTO",8,1', '210 GOTO 110']]);
  D.push(['QUIEN', program(p.profile.name, [[158, p.profile.roleFull], [5, p.profile.lead], ...p.facts.map(f => /** @type {[number,string]} */([159, `${f.k}: ${f.v}`])), ...p.numbers.map(n => /** @type {[number,string]} */([153, `${n.value} ${n.label}`]))], [2, 0])]);
  D.push(['TRABAJO', ['10 POKE 53280,5:POKE 53281,0:PRINT CHR$(147)CHR$(5)CHR$(18)" ' + clean(p.copy.casesTitle) + ' "CHR$(146)', '20 PRINT',
    ...p.cases.map((c, i) => `${30 + i * 10} PRINT CHR$(158)"  ${i + 1}. ${cases[i]}":PRINT CHR$(155)"     ${clean(c.meta)}"`),
    '100 PRINT:PRINT CHR$(159)"  M. MENU"', '110 GET K$:IF K$="" THEN 110',
    ...p.cases.map((c, i) => `${120 + i * 10} IF K$="${i + 1}" THEN LOAD"${cases[i]}",8,1`), '190 IF K$="M" THEN LOAD"PORTAFOLIO",8,1', '200 GOTO 110']]);
  p.cases.forEach((c, i) => {
    const t = [`800 PRINT CHR$(153)"  V. VER PANTALLA${c.link ? `":PRINT"  E. ${clean(c.link.label)}` : ''}":PRINT"  M. MENU"`, '810 GET K$:IF K$="" THEN 810', `820 IF K$="V" THEN POKE 2,${i}:SYS 49152:GOTO 10`,
      ...(c.link ? [`830 IF K$="E" THEN SYS ${url(c.link.href)}`] : []), '840 IF K$="M" THEN LOAD"TRABAJO",8,1', '850 GOTO 810'].join('\n');
    D.push([cases[i], program(c.name, [[158, c.meta], [5, c.description], [159, 'HECHO CON: ' + c.stack.join(', ')]], [i + 2, 0], t)]);
  });
  D.push(['PROYECTOS', ['10 POKE 53280,4:POKE 53281,0:PRINT CHR$(147)CHR$(5)CHR$(18)" ' + clean(p.copy.projectsTitle) + ' "CHR$(146)', `15 PRINT CHR$(155)" ${wrap(p.copy.projectsIntro)[0]}"`, `16 PRINT" ${wrap(p.copy.projectsIntro)[1] || ''}":PRINT`,
    ...p.projects.map((pr, i) => `${20 + i * 5} PRINT CHR$(${i % 2 ? 159 : 158})" ${String.fromCharCode(65 + i)}. ${clean(pr.short)}"`),
    '100 PRINT:PRINT CHR$(5)" UNA LETRA, O 0 PARA EL MENU"', '110 GET K$:IF K$="" THEN 110', '120 IF K$="0" THEN LOAD"PORTAFOLIO",8,1',
    ...p.projects.flatMap((pr, i) => [`${200 + i * 10} IF K$="${String.fromCharCode(65 + i)}" THEN T$="${clean(pr.title).slice(0, 76)}":N$="${clean(pr.note).slice(0, 76)}":U=${url(projectUrl(pr))}:GOTO 500`]),
    '400 GOTO 110', '500 PRINT CHR$(147)CHR$(158):PRINT T$:PRINT:PRINT CHR$(155)N$:PRINT', '510 PRINT CHR$(153)"  L. LEER EL CASO COMPLETO":PRINT"  V. VOLVER A LA LISTA"', '520 GET K$:IF K$="L" THEN SYS U', '530 IF K$="V" THEN 10', '540 GOTO 520']]);
  D.push(['TRAYECTORIA', program(p.copy.experienceTitle, p.experience.flatMap(j => [[158, `${j.org} (${j.period})`], ...j.roles.map(r => [5, `${r.title} ${r.desc}`])].map(x => /** @type {[number,string]} */(x))), [8, 0])]);
  D.push(['METODO', program(p.copy.waysTitle, [...p.waysOfWorking, ...p.leadership].map((w, i) => /** @type {[number,string]} */([i % 2 ? 159 : 5, `${w.title} ${w.desc}`])), [3, 0])]);
  D.push(['STACK', program(p.copy.stackTitle, [...p.stackGroups.map(g => /** @type {[number,string]} */([158, `${g.label}: ${g.items.join(', ')}`])), ...p.hobbies.map(h => /** @type {[number,string]} */([153, `${h.title}: ${h.desc}`]))], [11, 0])]);
  D.push(['CONTACTO', program(p.copy.contactTitle, [[158, p.copy.contactHeading], [5, p.copy.contactBody], [159, p.profile.location]], [7, 0],
    `800 PRINT CHR$(153)"  L. LINKEDIN":PRINT"  G. GITHUB":PRINT"  M. MENU"\n810 GET K$:IF K$="L" THEN SYS ${url(p.links.linkedin)}\n820 IF K$="G" THEN SYS ${url(p.links.github)}\n830 IF K$="M" THEN LOAD"PORTAFOLIO",8,1\n840 GOTO 810`)]);
  D.push(['CAZABUGS', ['10 REM LAS TECLAS A Y D MUEVEN, ESPACIO DISPARA', '20 SYS 8192', '30 LOAD"PORTAFOLIO",8,1']]);
  D.push(['LABERINTO', ['10 PRINT CHR$(205.5+RND(1));', '20 GOTO 10']]);
  D.push(['SONIDO', ['10 REM TRES NOTAS EN EL CHIP SID', '20 S=54272:POKE S+24,15:POKE S+5,9:POKE S+6,0', '30 FOR I=1 TO 12:READ H', '40 POKE S+1,H:POKE S+4,33', '50 FOR T=1 TO 90:NEXT T', '60 POKE S+4,32:NEXT I', '70 PRINT"FIN DEL CONCIERTO"', '80 DATA 17,21,25,34,25,21,19,24,28,38,28,24']]);
  return { D, urls };
}

const STYLE = `<style>
@font-face{font-family:C64;src:url(data:font/woff2;base64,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) format("woff2")}
*{box-sizing:border-box;margin:0}
body{--fsr:12px;--fsb:12px;background:#2a2622 radial-gradient(#4a4139,#1d1a17);color:#e9dfcf;font:13px/1.45 "Helvetica Neue",Arial,sans-serif;min-height:100vh}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
main{display:flex;flex-direction:column;align-items:center;gap:14px;padding:14px 8px}
#tv{background:#1b1815;padding:14px;border-radius:16px;box-shadow:inset 0 0 0 2px #4b433b,0 14px 40px #000a}
#bo{background:#887ecb;padding:calc(var(--c)*3) calc(var(--c)*3.500);border-radius:12px/16px;overflow:hidden;position:relative}
#bo::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0001 2px 4px);box-shadow:inset 0 0 40px #0006}
#sc{position:relative;width:calc(var(--c)*40);height:calc(var(--c)*25);background:#50459b;font:var(--c)/1 C64,monospace;overflow:hidden;cursor:text}
#sc div{height:var(--c);white-space:pre}#cu{position:absolute;width:var(--c);height:var(--c);white-space:pre}
#pic{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
#ti{position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;border:0;padding:0;font-size:16px;caret-color:#0000;cursor:text;pointer-events:none}
.kb{background:linear-gradient(#cdbf9f,#a99a79);border-radius:10px 10px 16px 16px;padding:8px 12px 12px;box-shadow:0 10px 0 #7d7056,0 22px 30px #0009;width:min(760px,100%)}
.lb{display:flex;justify-content:space-between;color:#4c4130;font:700 12px/1.6 Helvetica,Arial,sans-serif;letter-spacing:.06em}.lb i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#5c1a12;margin-left:6px}.lb i.on{background:#ff3b1f;box-shadow:0 0 8px #f42}
.ks{display:flex;gap:10px}.ks>div:first-child{flex:1;min-width:0}.r{display:flex;gap:3px;margin-top:3px}
.kb button{flex:1;min-width:0;height:31px;padding:0;border:0;border-radius:4px;background:#3d3129;color:#f1e8d6;font:600 12px/1 Helvetica,Arial,sans-serif;box-shadow:inset 0 -3px #2a211b,inset 0 1px #6a584c;touch-action:manipulation;overflow:hidden}
.kb button:active,.kb button.on{background:#5a493d;box-shadow:inset 0 1px #2a211b}.kb .w{flex:1.700;font-size:10px}.kb .sp{flex:0 1 58%;margin:0 auto}
.fk{width:64px;display:grid;gap:3px;margin-top:3px}.kb .fk button{background:#8d8168;color:#fff;font-size:11px;box-shadow:inset 0 -3px #6d634f}
.cd{max-width:760px;width:100%;background:#f3ecd9;color:#2b2620;padding:12px 16px;border-radius:3px;box-shadow:0 6px 16px #0008}.cd h2{font-size:14px;margin-bottom:4px}.cd code{font:700 12px/1.5 "Courier New",monospace;background:#e0d5b8;padding:0 4px}.cd a{color:#5a2a8a}.cd p{margin:4px 0}
.jo{display:none}
@media (max-width:640px){main{padding:6px 4px;gap:8px}#tv{padding:6px}.kb{padding:6px}.kb button{height:36px;font-size:11px}.kb .w{font-size:8px}.fk{width:44px}.ks{gap:5px}.cd{padding:10px 60px 40px 12px}}
</style>`;

const K = [['←', ...'1234567890+-£'.split(''), 'HOME', 'DEL'], [...'QWERTYUIOP@*↑'.split(''), 'RESTORE'], ['STOP', ...'ASDFGHJKL:;='.split(''), 'RETURN'], ['SHIFT', ...'ZXCVBNM,./'.split(''), '▲', '▼', '◀', '▶']];
const NAMES = /** @type {Record<string,string>} */ ({ '▲': 'Cursor arriba', '▼': 'Cursor abajo', '◀': 'Cursor a la izquierda', '▶': 'Cursor a la derecha', '←': 'Flecha' });
const key = (/** @type {string} */ k) => `<button type="button" data-k="${esc(k)}"${k.length > 1 ? ' class="w"' : ''}${NAMES[k] ? ` aria-label="${NAMES[k]}"` : ''}>${k === 'STOP' ? 'RUN<br>STOP' : esc(k)}</button>`;

const SCRIPT = String.raw`
var $=function(s){return document.querySelector(s)},PAL=['000000','ffffff','9f4e44','6abfc6','a057a3','5cab5e','50459b','c9d487','a1683c','6d5412','cb7e75','626262','898989','9ae29b','887ecb','adadad'],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Pasa una imagen a la paleta de la máquina, con la trama ordenada de la época. */
function dither(cv,srcs,pal,fill,amp){var x=cv.getContext('2d',{willReadFrequently:true}),n=0,W=cv.width,H=cv.height,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],I;
function go(){if(++n<srcs.length)return;x.fillStyle=fill;x.fillRect(0,0,W,H);var ra=cv.dataset.ar?+cv.dataset.ar:1,t=0;I.forEach(function(k){t+=k.width/k.height});var h=Math.min(H,W*ra/t)*(+cv.dataset.zoom||1),o=(W-h*t/ra)/2;I.forEach(function(k){var w=h*k.width/k.height/ra;x.drawImage(k,o,(H-h)/2,w,h);o+=w});
var d=x.getImageData(0,0,W,H),a=d.data;for(var i=0;i<a.length;i+=4){var q=i/4,b=(B[(q/W|0)%4*4+q%W%4]-7.5)*amp,m=1e9,z=0;for(var j=0;j<pal.length;j++){var r=a[i]+b-pal[j][0],g=a[i+1]+b-pal[j][1],u=a[i+2]+b-pal[j][2],e=r*r*.3+g*g*.59+u*u*.11;if(e<m){m=e;z=j}}a[i]=pal[z][0];a[i+1]=pal[z][1];a[i+2]=pal[z][2];a[i+3]=255}x.putImageData(d,0,0)}
I=srcs.map(function(s){var i=new Image();i.onload=go;i.src=s;return i})}
var ch=[],co=[],wr=[],dirty=[],cx=0,cy=0,fg=14,rev=0,mem={646:14,53280:14,53281:6},sc=$('#sc'),rows=[],cu=$('#cu'),ti=$('#ti'),led=$('#led');
for(var i=0;i<25;i++){var d=document.createElement('div');sc.insertBefore(d,cu);rows.push(d)}
function size(){var w=innerWidth,c=Math.min((w-(w<641?24:60))/47,(innerHeight-300)/31);c=Math.max(7.4,Math.min(20,c));c=w<641?Math.floor((w-22)/47*4)/4:Math.floor(c/4)*4||8;document.documentElement.style.setProperty('--c',c+'px')}
addEventListener('resize',size);size();
function cls(){for(var i=0;i<1000;i++){ch[i]=' ';co[i]=fg}for(i=0;i<25;i++){wr[i]=0;dirty[i]=1}cx=cy=0}
function scroll(){ch.splice(0,40);co.splice(0,40);wr.shift();wr.push(0);for(var i=0;i<40;i++){ch.push(' ');co.push(fg)}for(i=0;i<25;i++)dirty[i]=1;cy--}
function put(c){var i=cy*40+cx;ch[i]=rev?'\u0001'+c:c;co[i]=fg;dirty[cy]=1;if(++cx>39){cx=0;cy++;if(cy>24)scroll();wr[cy]=1}}
function nl(){cx=0;cy++;if(cy>24)scroll();wr[cy]=0;rev=0}
var COLS={5:1,28:2,30:5,31:6,144:0,159:3,156:4,158:7,129:8,149:9,150:10,151:11,152:12,153:13,154:14,155:15};
function ctl(n){if(COLS[n]!=null){fg=COLS[n];mem[646]=fg}else if(n===147)cls();else if(n===19)cx=cy=0;else if(n===18)rev=1;else if(n===146)rev=0;else if(n===13)nl();else if(n===17){if(++cy>24)scroll()}else if(n===145)cy=Math.max(0,cy-1);else if(n===29){if(++cx>39){cx=0;if(++cy>24)scroll()}}else if(n===157){if(cx>0)cx--;else if(cy>0){cy--;cx=39}}else return 0;return 1}
function out(s){for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);if(c===10)nl();else if(c>=0xF000){ctl(c-0xF000)}else put(s[i].toUpperCase())}}
function chr(n){n=n|0;if(n===205)return'╲';if(n===206)return'╱';if(n<32||n>=129&&n<160)return String.fromCharCode(0xF000+n);return n===113?'●':n===115?'♥':n===97?'♠':n===120?'♣':n===122?'♦':n===166?'▒':n===160?' ':String.fromCharCode(n)}
function line(r){var h='',o=-1,ov=0;for(var i=0;i<40;i++){var k=ch[r*40+i],v=k[0]==='\u0001',c=co[r*40+i];if(c!==o||v!==ov){if(i)h+='</span>';h+='<span style="'+(v?'background:#'+PAL[c]+';color:#'+PAL[mem[53281]&15]:'color:#'+PAL[c])+'">';o=c;ov=v}k=v?k.slice(1):k;h+=k==='<'?'&lt;':k==='&'?'&amp;':k}return h+'</span>'}
function paint(){for(var i=0;i<25;i++)if(dirty[i]){rows[i].innerHTML=line(i);dirty[i]=0}sc.dataset.pos=cx+','+cy;cu.style.transform='translate('+cx+'em,'+cy+'em)';var k=ch[cy*40+cx];cu.textContent=k[0]==='\u0001'?k[1]:k;cu.style.background='#'+PAL[fg];cu.style.color='#'+PAL[mem[53281]&15]}
function border(){$('#bo').style.background='#'+PAL[mem[53280]&15];sc.style.background='#'+PAL[mem[53281]&15];for(var i=0;i<25;i++)dirty[i]=1}
/* SID: tres voces con sus registros. */
var AC,V=[{},{},{}];
function ac(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}return AC}
function noise(t,dur,f){if(!ac())return;var b=AC.createBuffer(1,AC.sampleRate*dur,AC.sampleRate),d=b.getChannelData(0),v=0,q=Math.max(1,AC.sampleRate/f|0);for(var i=0;i<d.length;i++){if(i%q===0)v=Math.random()*2-1;d[i]=v*(1-i/d.length)}var s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.12;s.buffer=b;s.connect(g).connect(AC.destination);s.start(AC.currentTime+t)}
function beep(f,t,dur,type,vol){if(!ac())return;var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=type||'square';o.frequency.value=f;g.gain.setValueAtTime(vol||.06,n);g.gain.exponentialRampToValueAtTime(.001,n+dur);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+dur)}
function sid(r){var v=(r/7)|0,b=54272+v*7;if(v>2||r%7!==4&&r%7!==1)return;var f=((mem[b+1]||0)*256+(mem[b]||0))*.0596,c=mem[b+4]||0,o=V[v];if(o.o&&r%7===1){o.o.frequency.value=f;return}if(r%7===1)return;
if(c&1&&!o.o&&f>0&&ac()){if(c&128){noise(0,.3,f*4);return}o.o=AC.createOscillator();o.g=AC.createGain();o.o.type=c&16?'triangle':c&32?'sawtooth':'square';o.o.frequency.value=f;o.g.gain.value=.1*((mem[54296]&15)/15);o.o.connect(o.g).connect(AC.destination);o.o.start()}else if(!(c&1)&&o.o){o.g.gain.setTargetAtTime(0,AC.currentTime,.05);o.o.stop(AC.currentTime+.3);o.o=null}}
function hush(){V.forEach(function(o){if(o.o){o.o.stop();o.o=null}})}
/* BASIC */
var prog={},L=[],vars={},st=[],fs=[],data=null,dp=0,s='',p=0,li=-1,direct='',run=0,busy=0,wait=null,keys=[],game=null,KW=['TO','THEN','AND','OR','STEP','GOTO'];
function E(m){throw{m:m}}
function ws(){while(s[p]===' ')p++}
function is(w){ws();if(s.substr(p,w.length)===w){p+=w.length;return 1}return 0}
function num(v){if(typeof v!=='number')E('TYPE MISMATCH');return v}
function str(v){if(typeof v!=='string')E('TYPE MISMATCH');return v}
function name(){ws();var a=s[p];if(!/[A-Z]/.test(a||''))E('SYNTAX');p++;while(/[A-Z0-9]/.test(s[p]||'')&&!KW.some(function(k){return s.substr(p,k.length)===k}))a+=s[p++];a=a.slice(0,2);if(s[p]==='$'||s[p]==='%')a+=s[p++];ws();if(s[p]==='('){p++;var i=[num(ex())|0];while(is(','))i.push(num(ex())|0);if(!is(')'))E('SYNTAX');a+='('+i.join()+')'}return a}
function ex(){var a=an();while(is('OR'))a=num(a)|num(an());return a}
function an(){var a=nt();while(is('AND'))a=num(a)&num(nt());return a}
function nt(){return is('NOT')?~num(nt()):cm()}
function cm(){var a=ad(),o,b;for(;;){o=is('<>')||is('><')?1:is('<=')||is('=<')?2:is('>=')||is('=>')?3:is('<')?4:is('>')?5:is('=')?6:0;if(!o)return a;b=ad();if(typeof a!==typeof b)E('TYPE MISMATCH');a=[0,a!==b,a<=b,a>=b,a<b,a>b,a===b][o]?-1:0}}
function ad(){var a=mu();for(;;){if(is('+')){var b=mu();if(typeof a!==typeof b)E('TYPE MISMATCH');a+=b}else if(is('-'))a=num(a)-num(mu());else return a}}
function mu(){var a=pw();for(;;){if(is('*'))a=num(a)*num(pw());else if(is('/')){var b=num(pw());if(!b)E('DIVISION BY ZERO');a=num(a)/b}else return a}}
function pw(){if(is('-'))return -num(pw());if(is('+'))return pw();var a=at();while(is('↑')||is('^'))a=Math.pow(num(a),num(at()));return a}
function ar(n){if(!is('('))E('SYNTAX');var a=[ex()];while(is(','))a.push(ex());if(!is(')'))E('SYNTAX');return a}
var FN={'CHR$':function(a){return chr(num(a[0]))},'LEFT$':function(a){return str(a[0]).slice(0,a[1])},'RIGHT$':function(a){return a[1]>0?str(a[0]).slice(-a[1]):''},'MID$':function(a){return str(a[0]).substr(a[1]-1,a[2]==null?999:a[2])},'STR$':function(a){return ns(num(a[0]))},LEN:function(a){return str(a[0]).length},VAL:function(a){return parseFloat(str(a[0]))||0},ASC:function(a){if(!a[0])E('ILLEGAL QUANTITY');var c=a[0].charCodeAt(0);return c>=0xF000?c-0xF000:c},INT:function(a){return Math.floor(num(a[0]))},RND:function(){return Math.random()},ABS:function(a){return Math.abs(num(a[0]))},SGN:function(a){return Math.sign(num(a[0]))},SQR:function(a){if(a[0]<0)E('ILLEGAL QUANTITY');return Math.sqrt(num(a[0]))},SIN:function(a){return Math.sin(num(a[0]))},COS:function(a){return Math.cos(num(a[0]))},TAN:function(a){return Math.tan(num(a[0]))},EXP:function(a){return Math.exp(num(a[0]))},LOG:function(a){if(a[0]<=0)E('ILLEGAL QUANTITY');return Math.log(num(a[0]))},PEEK:function(a){a=num(a[0]);if(a>=1024&&a<2024)return (ch[a-1024].slice(-1).charCodeAt(0))&63;return mem[a]||0},FRE:function(){return 38911}};
function at(){ws();if(s[p]==='"'){var e=s.indexOf('"',++p);if(e<0)e=s.length;var t=s.slice(p,e);p=e+1;return t}
if(is('(')){var v=ex();if(!is(')'))E('SYNTAX');return v}var m=/^(\d+\.?\d*(E[+-]?\d+)?|\.\d+)/.exec(s.slice(p));if(m){p+=m[0].length;return parseFloat(m[0])}
for(var k in FN)if(s.substr(p,k.length)===k){p+=k.length;return FN[k](ar())}if(is('π'))return Math.PI;var n=name();if(n==='TI')return performance.now()*.06|0;return vars[n]!=null?vars[n]:/\$/.test(n)?'':0}
function ns(n){var a=Math.abs(n),t=a!==0&&(a<.01||a>=1e9)?n.toExponential(8).replace(/\.?0+e/,'E').toUpperCase():String(+n.toPrecision(9)).replace(/^(-?)0\./,'$1.');return(n<0?'':' ')+t}
function lines(){L=Object.keys(prog).map(Number).sort(function(a,b){return a-b})}
function txt(){return li<0?direct:prog[L[li]]}
function go(n){var i=L.indexOf(n);if(i<0)E("UNDEF'D STATEMENT");li=i;p=0;s=txt();run=1}
function int(){ws();var m=/^\d+/.exec(s.slice(p));if(!m)E('SYNTAX');p+=m[0].length;return +m[0]}
function let_(v){var n=name();if(!is('='))E('SYNTAX');v=ex();if(/\$/.test(n)!==(typeof v==='string'))E('TYPE MISMATCH');vars[n]=/%/.test(n)?Math.floor(v):v;return n}
function clr(){vars={};st=[];fs=[];data=null;dp=0}
function poke(a,v){if(v<0||v>255||a<0||a>65535)E('ILLEGAL QUANTITY');mem[a]=v|0;if(a===53280||a===53281)border();else if(a===646)fg=v&15;else if(a>=1024&&a<2024){var c=v&63;ch[a-1024]=(v&128?'\u0001':'')+(v===81?'●':v===83?'♥':v===160?' ':String.fromCharCode(c<32?c+64:c));dirty[(a-1024)/40|0]=1}else if(a>=55296&&a<56296){co[a-55296]=v&15;dirty[(a-55296)/40|0]=1}else if(a>=54272&&a<54297)sid(a-54272)}
function step(){s=txt();while(s[p]===' '||s[p]===':')p++;if(p>=s.length){if(li<0||li+1>=L.length){stop();return}li++;p=0;return}
if(is('PRINT')||is('?')){var n=1;for(;;){ws();var c=s[p];if(c==null||c===':')break;if(c===';'){p++;n=0;continue}if(c===','){p++;do put(' ');while(cx%10);n=0;continue}if(is('TAB(')){var t=num(ex());is(')');while(cx<t&&cx<39)put(' ');n=0;continue}if(is('SPC(')){t=num(ex());is(')');while(t-->0)put(' ');n=0;continue}var v=ex();out(typeof v==='number'?ns(v)+' ':v);n=1}if(n)nl();return}
if(is('REM')){p=s.length;return}if(is('DATA')){while(p<s.length&&s[p]!==':')p++;return}
if(is('GOTO')||is('GO TO'))return go(int());if(is('GOSUB')){n=int();st.push([li,p]);return go(n)}
if(is('RETURN')){if(!st.length)E('RETURN WITHOUT GOSUB');v=st.pop();li=v[0];p=v[1];return}
if(is('IF')){v=ex();if(!is('THEN')&&!/^\s*GOTO/.test(s.slice(p)))E('SYNTAX');if(!v){p=s.length;return}ws();if(/\d/.test(s[p]||''))go(int());return}
if(is('FOR')){n=let_();if(!is('TO'))E('SYNTAX');t=num(ex());v=is('STEP')?num(ex()):1;fs=fs.filter(function(f){return f.n!==n});fs.push({n:n,t:t,v:v,li:li,p:p});return}
if(is('NEXT')){ws();n=/[A-Z]/.test(s[p]||'')?name():null;while(fs.length&&n&&fs[fs.length-1].n!==n)fs.pop();var f=fs[fs.length-1];if(!f)E('NEXT WITHOUT FOR');vars[f.n]+=f.v;if(f.v>=0?vars[f.n]<=f.t:vars[f.n]>=f.t){li=f.li;p=f.p}else fs.pop();return}
if(is('GET')){n=name();v=keys.shift()||'';vars[n]=/\$/.test(n)?v:+v||0;return 2}
if(is('INPUT')){ws();if(s[p]==='"'){out(at());is(';')}n=[name()];while(is(','))n.push(name());out('? ');wait={n:n,x:cx,y:cy};return}
if(is('READ')){if(!data){data=[];L.forEach(function(k){var m=/^\s*DATA(.*)/.exec(prog[k]);if(m)m[1].split(',').forEach(function(d){data.push(d.trim().replace(/"/g,''))})})}do{n=name();if(dp>=data.length)E('OUT OF DATA');v=data[dp++];vars[n]=/\$/.test(n)?v:+v||0}while(is(','));return}
if(is('RESTORE')){dp=0;return}if(is('POKE')){n=num(ex());if(!is(','))E('SYNTAX');poke(n,num(ex()));return}
if(is('SYS'))return sys(num(ex()));if(is('END'))return stop();if(is('STOP'))return brk();if(is('NEW')){prog={};lines();clr();return stop()}if(is('CLR')){clr();return}
if(is('DIM')){do name();while(is(','));return}
if(is('LIST')){ws();var m=/^(\d*)(-?)(\d*)/.exec(s.slice(p)),lo=m[1]?+m[1]:0,hi=m[3]?+m[3]:m[1]&&!m[2]?+m[1]:1e6,q=L.filter(function(k){return k>=lo&&k<=hi});listing=q;run=1;p=s.length;nl();return 2}
if(is('RUN')){ws();n=/\d/.test(s[p]||'')?int():null;clr();if(!L.length)return stop();if(n!=null)go(n);else{li=0;p=0;run=1}return}
if(is('LOAD'))return load();if(is('SAVE')){n=str(ex());while(p<s.length&&s[p]!==':')p++;if(!n)E('MISSING FILE NAME');var o=mine();o[n]=L.map(function(k){return k+' '+prog[k]});try{localStorage.setItem('commodore-64-1982-disco',JSON.stringify(o))}catch(e){}out('\nSAVING '+n);nl();return}
if(is('VERIFY')){p=s.length;out('\nVERIFYING\nOK');nl();return}is('LET');let_()}
var listing=null;
function mine(){try{return JSON.parse(localStorage.getItem('commodore-64-1982-disco')||'{}')}catch(e){return{}}}
function stop(){run=0;li=-1;st=[];hush();if(cx)nl();out('\nREADY.\n')}
function brk(){var n=li>=0?' IN '+L[li]:'';run=0;listing=null;hush();if(cx)nl();out('BREAK'+n);li=-1;nl();out('READY.\n')}
function err(m){var n=li>=0?' IN '+L[li]:'';run=0;if(cx)nl();out('?'+m+'  ERROR'+n);li=-1;nl();out('READY.\n');noise(0,.08,300)}
/* Unidad 8 */
function load(){ws();var n=p<s.length&&s[p]!==':'?str(ex()):'',a=[];while(is(','))a.push(num(ex()));if(!n&&!a.length){out('\nPRESS PLAY ON TAPE\n');busy=setTimeout(function(){out('OK\n');fetch_('*',1)},900);return}
if(!n)E('MISSING FILE NAME');if(!a.length)a=[1];fetch_(n,a[1]===1||li>=0)}
function fetch_(n,auto){var f,all=DISK.concat(Object.keys(mine()).map(function(k){return[k,mine()[k]]}));busy=1;run=0;led.className='on';out('\nSEARCHING FOR '+n);nl();paint();noise(0,.05,1200);noise(.12,.05,900);
f=n==='$'?1:n==='*'?all[0]:all.filter(function(x){return/\*$/.test(n)?x[0].indexOf(n.slice(0,-1))===0:x[0]===n})[0];
busy=setTimeout(function(){if(!f){busy=0;led.className='';err('FILE NOT FOUND');return}out('LOADING');nl();var t=0,bo=$('#bo'),N=n==='$'?5:16;
busy=setInterval(function(){if(!still||!t){var g=[],y=0;while(y<100){var h=2+Math.random()*7;g.push('#'+PAL[Math.random()*16|0]+' '+y+'% '+(y+h)+'%');y+=h}bo.style.background='linear-gradient('+g.join()+')'}if(t%3===0)noise(0,.06,2400);if(++t>N){clearInterval(busy);busy=0;led.className='';border();prog={};
if(n==='$'){prog[0]=String.fromCharCode(0xF012)+'"IVAN SANTANDER  " 82 2A'+String.fromCharCode(0xF092);all.forEach(function(x,i){var b=Math.ceil(x[1].join().length/254);prog[b+i/1000]='"'+x[0]+'"'+Array(18-x[0].length).join(' ')+'PRG'});prog[664.9]='BLOCKS FREE.';L=[0].concat(all.map(function(x,i){return Math.ceil(x[1].join().length/254)+i/1000}),664.9)}
else{f[1].forEach(function(l){var m=/^(\d+) (.*)/.exec(l);prog[m[1]]=m[2]});lines()}
if(auto&&n!=='$'){clr();li=0;p=0;run=1}else{li=-1;run=0;out('READY.\n')}}paint()},70)},500)}
function sys(a){if(a===64738){boot();return}if(a>=50000&&a<50000+URLS.length){var u=URLS[a-50000];if(u[0]==='/')location.href=u;else window.open(u,'_blank','noopener');return 2}
if(a===49152){var c=PICS[(mem[2]||0)%PICS.length],k=$('#pic');k.hidden=false;k.width=160;k.height=200;k.dataset.ar=1.6;dither(k,c,PAL.map(function(h){return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4),16)]}),'#000',5);poke(53280,0);keys=[];wait={pic:1};return}
if(a===8192){start();return}/* Un SYS a cualquier parte cuelga la máquina: como entonces. */wait={hang:1};cu.hidden=true}
function boot(){clr();prog={};lines();run=0;li=-1;wait=null;game=null;listing=null;keys=[];hush();clearInterval(busy);clearTimeout(busy);busy=0;led.className='';$('#pic').hidden=true;mem={646:14,53280:14,53281:6,54296:0};fg=14;rev=0;border();cls();out('\n    **** COMMODORE 64 BASIC V2 ****\n\n 64K RAM SYSTEM  38911 BASIC BYTES FREE\n\nREADY.\n');paint()}
/* CAZABUGS */
function start(){keys=[];game={x:20,b:[],s:[],n:0,v:3,t:0,o:0};poke(53280,11);poke(53281,0)}
function at2(x,y,c,k){if(x<0||x>39||y<0||y>24)return;ch[y*40+x]=c;co[y*40+x]=k;dirty[y]=1}
function tick(){var g=game,k,i;cls();while((k=keys.shift())){if(g.o){if(g.o++>1){game=null;fg=14;cls();poke(53281,6);return}}else if(k==='A'||k===LE)g.x=Math.max(1,g.x-2);else if(k==='D'||k===RI)g.x=Math.min(38,g.x+2);else if(k===' '){g.s.push([g.x,22]);beep(900,0,.08)}}
if(!g.o){g.t++;if(g.t%Math.max(5,14-g.n/4|0)===0)g.b.push([2+Math.random()*36|0,1,Math.random()<.3?1:0]);g.s.forEach(function(z){z[1]--});if(g.t%Math.max(2,5-(g.n/12|0))===0)g.b.forEach(function(z){z[1]++;if(z[2])z[0]+=Math.random()<.5?1:-1});
g.b=g.b.filter(function(z){for(i=0;i<g.s.length;i++)if(Math.abs(g.s[i][0]-z[0])<2&&Math.abs(g.s[i][1]-z[1])<2){g.s.splice(i,1);g.n++;noise(0,.12,700);return 0}if(z[1]>22){g.v--;beep(90,0,.3,'sawtooth');return 0}return 1});g.s=g.s.filter(function(z){return z[1]>0});if(g.v<1){g.o=1;keys=[];[400,320,250,180].forEach(function(f,i){beep(f,i*.14,.2)})}}
g.b.forEach(function(z){at2(z[0]-1,z[1],'(',5);at2(z[0],z[1],'●',z[2]?2:13);at2(z[0]+1,z[1],')',5)});g.s.forEach(function(z){at2(z[0],z[1],'│',7)});at2(g.x-1,23,'▄',14);at2(g.x,23,'█',14);at2(g.x,22,'▲',1);at2(g.x+1,23,'▄',14);for(i=0;i<40;i++)at2(i,24,'▒',9);
var h='BUGS '+g.n+'   VIDAS '+Math.max(0,g.v)+'   A D ESPACIO';for(i=0;i<h.length;i++)at2(i,0,h[i],1);if(g.o){h='SE FUERON A PRODUCCION';for(i=0;i<h.length;i++)at2(9+i,11,h[i],7);h='OTRA TECLA Y VUELVES';for(i=0;i<h.length;i++)at2(10+i,13,h[i],15)}cx=0;cy=24}
/* Editor de pantalla */
var LE=String.fromCharCode(0xF09D),RI=String.fromCharCode(0xF01D),UP=String.fromCharCode(0xF091),DO=String.fromCharCode(0xF011),shift=0;
function enter(){var a=cy,b;while(a>0&&wr[a])a--;b=a;while(b<24&&wr[b+1])b++;var t='';for(var i=a*40;i<(b+1)*40;i++)t+=ch[i].slice(-1);if(wait&&wait.n){var w=wait;t=ch.slice(w.y*40+w.x,(b+1)*40).map(function(c){return c.slice(-1)}).join('').trim();wait=null;cy=b;nl();var q=t.split(',');w.n.forEach(function(n,i){vars[n]=/\$/.test(n)?(q[i]||'').trim():+q[i]||0});return}
cy=b;nl();t=t.trim();if(!t)return;var m=/^(\d+)\s*(.*)$/.exec(t);if(m){if(m[2])prog[+m[1]]=m[2];else delete prog[+m[1]];lines();clr();return}direct=t;li=-1;p=0;run=1}
function press(k){if(AC&&AC.state==='suspended')AC.resume();
if(k==='STOP'){if(wait&&wait.pic)$('#pic').hidden=true;if(game){game=null;cls();fg=14;poke(53281,6);poke(53280,14)}cu.hidden=false;wait=null;if(busy){clearInterval(busy);clearTimeout(busy);busy=0;led.className='';border()}if(run)brk();else{keys=[];out('\nREADY.\n')}paint();return}
if(k==='RESTORE'){press('STOP');$('#pic').hidden=true;mem[53280]=14;mem[53281]=6;fg=14;rev=0;border();cls();out('\nREADY.\n');paint();return}
if(busy||wait&&wait.hang){noise(0,.03,2000);return}if(wait&&wait.pic){$('#pic').hidden=true;wait=null;return}
if(k==='SHIFT'){shift=!shift;return}
if((run||game)&&!(wait&&wait.n)){keys.push(k==='RETURN'?String.fromCharCode(0xF00D):k==='◀'?LE:k==='▶'?RI:k==='▲'?UP:k==='▼'?DO:k.toUpperCase());if(keys.length>10)keys.shift();return}
if(k==='RETURN')enter();else if(k==='DEL'){if(cx||cy&&wr[cy]){ctl(157);ch[cy*40+cx]=' ';dirty[cy]=1}else noise(0,.03,500)}else if(k==='HOME'){if(shift)cls();else cx=cy=0;if(cx+cy===0)dirty[0]=1}else if(k==='▲')ctl(145);else if(k==='▼')ctl(17);else if(k==='◀')ctl(157);else if(k==='▶')ctl(29);else if(k.length===1)put(k.toUpperCase());shift=0;paint()}
function type(t){press('STOP');var i=0;(function f(){if(i<t.length){press(t[i++]);setTimeout(f,still?0:28)}else press('RETURN')})()}
var SH={1:'!',2:'"',3:'#',4:'$',5:'%',6:'&',7:"'",8:'(',9:')',',':'<','.':'>','/':'?',':':'[',';':']'};
document.addEventListener('click',function(e){var b=e.target.closest('[data-k],[data-t]');if(!b)return;if(b.dataset.t){type(b.dataset.t);return}var k=b.dataset.k,h=shift;if(k==='SPACE')k=' ';if(h&&SH[k])k=SH[k];press(k);document.querySelector('[data-k=SHIFT]').classList.toggle('on',!!shift)});
$('.kb').addEventListener('mousedown',function(e){e.preventDefault()});
sc.addEventListener('click',function(e){var r=sc.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*25|0,t=ch.slice(y*40,y*40+40).map(function(c){return c.slice(-1)}).join(''),m=/^\s*([A-Z0-9])\. /.exec(t)||(y&&/^ {5}\S/.test(t)&&/^\s*([A-Z0-9])\. /.exec(ch.slice(y*40-40,y*40).join('')));if(wait&&wait.pic||run&&!m)press(' ');else if(run&&m)press(m[1]);ti.focus({preventScroll:true})});
addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.target.closest&&e.target.closest('a,button')&&(e.key==='Enter'||e.key===' '||e.key==='Tab'))return;var k={Enter:'RETURN',Backspace:'DEL',ArrowLeft:'◀',ArrowRight:'▶',ArrowUp:'▲',ArrowDown:'▼',Escape:'STOP',Home:'HOME'}[e.key];if(/^F[1357]$/.test(e.key)){e.preventDefault();$('[data-f='+e.key+']').click();return}if(!k&&e.key.length===1)k=e.key==='^'?'↑':e.key;if(!k)return;e.preventDefault();press(k)});
ti.addEventListener('input',function(){var v=ti.value;ti.value='';for(var i=0;i<v.length;i++)press(v[i])});
var bl=0,last=0,gt=0;
(function f(t){requestAnimationFrame(f);if(document.hidden)return;if(game&&!wait){if(t-gt>75){gt=t;tick();paint()}return}
if(run&&!busy&&!wait){try{if(listing){if(t-last>28){last=t;var n=listing.shift();if(n==null){listing=null;stop()}else{out((n|0)+' '+prog[n]);nl()}}}else for(var i=0;i<45&&run&&!busy&&!wait&&!game;i++)if(step()===2)break}catch(e){if(e.m)err(e.m);else throw e}paint()}
var on=!run&&!busy&&!game||wait&&wait.n;if(t-bl>400){bl=t;cu.style.visibility=on&&cu.style.visibility==='hidden'?'visible':on?'hidden':'hidden'}})(0);
boot();`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'commodore-64-1982',
  title: 'Commodore 64 (1982) — Iván Santander',
  render(p) {
    const { D, urls } = disk(p);
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    return `${STYLE}
<main>
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio en un Commodore 64</h1>
<div id="tv"><div id="bo"><div id="sc" role="log" aria-label="Pantalla del Commodore 64"><span id="cu" aria-hidden="true"></span><canvas id="pic" hidden role="img" aria-label="Pantalla del caso, en 16 colores"></canvas><input id="ti" aria-label="Escribir en el Commodore 64" autocomplete="off" autocapitalize="characters" spellcheck="false" readonly onfocus="this.readOnly=false" onblur="this.readOnly=true"></div></div></div>
<div class="kb" role="group" aria-label="Teclado"><div class="lb"><span>commodore 64</span><span>UNIDAD 8<i id="led"></i></span></div>
<div class="ks"><div>${K.map(r => `<div class="r">${r.map(key).join('')}</div>`).join('')}<div class="r"><button type="button" class="sp" data-k="SPACE" aria-label="Espacio"></button></div></div>
<div class="fk"><button type="button" data-f="F1" data-t='LOAD"*",8,1' title='LOAD"*",8,1'>f1 disco</button><button type="button" data-f="F3" data-t='LOAD"$",8' title='LOAD"$",8'>f3 dir</button><button type="button" data-f="F5" data-t="LIST" title="LIST">f5 list</button><button type="button" data-f="F7" data-t="RUN" title="RUN">f7 run</button></div></div></div>
<section class="cd"><h2>Primeros pasos</h2>
<p>Escribe <code>LOAD"*",8,1</code> y RETURN para cargar el portafolio (o pulsa f1). <code>LOAD"$",8</code> y luego <code>LIST</code> muestran el disco. Todo programa se puede detener con RUN/STOP, listar y cambiar.</p>
<p>Para presumir: <code>POKE 53280,2</code> cambia el borde, <code>POKE 53281,0</code> el fondo, y <code>LOAD"SONIDO",8,1</code> toca el chip SID. Guarda lo tuyo con <code>SAVE"NOMBRE",8</code>. Si algo se cuelga, RESTORE.</p>
<p><small>Recreación del Commodore 64, presentado en enero de 1982 en la feria CES. El intérprete, el juego y el atajo de las teclas f son propios. Recreación sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></small></p></section>
</main>
<script>(function(){var DISK=${j(D)},URLS=${j(urls)},PICS=${j(p.cases.map(c => c.media.images.map(i => i.src)))};${SCRIPT}})();</script>`;
  },
};
