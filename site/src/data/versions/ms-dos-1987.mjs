// @ts-check
/**
 * «MS-DOS» en 1987, con un gestor de archivos de dos paneles al estilo del Norton
 * Commander (la primera versión, de John Socha, es de 1986): paneles azules, F1 a F10,
 * visor, editor, copiar y mover entre paneles, y salida al intérprete con órdenes que
 * funcionan sobre el mismo disco. Fuentes: en.wikipedia.org/wiki/Norton_Commander y
 * /wiki/MS-DOS. Tipografía: la 8x8 de dominio público de Daniel Hepper, estirada como en CGA.
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */
/** @typedef {{n:string,d:string,k?:Node[],t?:string,g?:string[],x?:string}} Node */

const f83 = (/** @type {string} */ s) => s.normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8).toUpperCase();
const sec = (/** @type {string} */ t) => `${t.toUpperCase()}\n${'═'.repeat(t.length)}\n\n`;
const notes = (/** @type {{title:string,desc:string}[]} */ xs) => xs.map(x => `▪ ${x.title}\n  ${x.desc}`).join('\n\n');
const lk = (/** @type {string} */ u, /** @type {string} */ t) => `{{${u}|${t}}}`;

/** @returns {Node[]} */
function tree(/** @type {Portfolio} */ p) {
  const c = p.copy;
  return [
    { n: 'IVAN', d: '26-12-87', k: [
      { n: 'TRABAJO', d: '26-12-87', k: p.cases.flatMap(x => [
        { n: f83(x.name) + '.TXT', d: '26-12-87', t: `${sec(x.name)}${x.meta}\n\n${x.description}\n\nHecho con: ${x.stack.join(', ')}\n\nPantalla: abre ${f83(x.name)}.GIF con F3.${x.link ? `\nEnlace:   ${lk(x.link.href, x.link.label)}` : ''}` },
        { n: f83(x.name) + '.GIF', d: '26-12-87', g: x.media.images.map(i => i.src), t: x.media.images[0].alt }]) },
      { n: 'PROYECTO', d: '26-12-87', k: p.projects.map(x => ({ n: f83(x.short) + '.TXT', d: '26-12-87', t: `${sec(x.short)}${x.title}\n\n${x.note}\n\n${lk(projectUrl(x), 'Leer el caso completo')}` })) },
      { n: 'LEEME.TXT', d: '26-12-87', t: `${sec(p.profile.name)}${p.profile.roleFull}\n\n${p.profile.lead}\n\n${p.facts.map(f => `${(f.k + ':').padEnd(10)} ${f.v}`).join('\n')}\n\nLos casos de empresa están en TRABAJO y los proyectos propios en PROYECTO.` },
      { n: 'CARRERA.TXT', d: '26-12-87', t: sec(c.experienceTitle) + p.experience.map(j => `${j.org} (${j.period})\n${j.roles.map(r => `  ${r.title}\n  ${r.desc}`).join('\n')}`).join('\n\n') },
      { n: 'METODO.TXT', d: '26-12-87', t: sec(c.waysTitle) + notes(p.waysOfWorking) },
      { n: 'LIDERAR.TXT', d: '26-12-87', t: sec(c.leadershipTitle) + notes(p.leadership) },
      { n: 'STACK.TXT', d: '26-12-87', t: sec(c.stackTitle) + p.stackGroups.map(g => `${g.label}\n  ${g.items.join(', ')}`).join('\n\n') },
      { n: 'CIFRAS.TXT', d: '26-12-87', t: sec(c.numbersTitle) + p.numbers.map(n => `${n.value.padStart(5)}  ${n.label}`).join('\n') },
      { n: 'AFICION.TXT', d: '26-12-87', t: sec(c.hobbiesTitle) + notes(p.hobbies) },
      { n: 'CONTACTO.TXT', d: '26-12-87', t: `${sec(c.contactHeading)}${c.contactBody}\n\nLinkedIn:  ${lk(p.links.linkedin, 'ivan-santander')}\nGitHub:    ${lk(p.links.github, 'ivansantander-hub')}\n\n${p.profile.location}` },
    ] },
    { n: 'JUEGOS', d: '26-12-87', k: [{ n: 'LADRILLO.COM', d: '26-12-87', x: 'game' }, { n: 'LEEME.1ST', d: '26-12-87', t: 'LADRILLO.COM\n\nCada ladrillo es una pieza del stack. Mueve la paleta con las flechas,\nel ratón o el dedo. ESC sale. Si entra el jefe, también.' }] },
    { n: 'TEMP', d: '26-12-87', k: [] },
    { n: 'COMMAND.COM', d: '26-12-87', x: 'shell' },
    { n: 'NC.EXE', d: '26-12-87', x: 'nc' },
    { n: 'CONFIG.SYS', d: '26-12-87', t: 'FILES=20\nBUFFERS=20\nDEVICE=C:\\ANSI.SYS' },
    { n: 'AUTOEXEC.BAT', d: '26-12-87', t: 'ECHO OFF\nPROMPT $P$G\nVER\nECHO Hola. Este disco es de Ivan Santander.\nNC' },
  ];
}

const STYLE = `<style>
@font-face{font-family:VGA;src:url(data:font/woff2;base64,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) format("woff2")}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#000;overflow:hidden}
body{--fsr:4px;--fsb:calc(var(--f)*2.700);color:#aaa;font:var(--f)/1 VGA,"Courier New",monospace}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#s{position:relative;width:calc(var(--f)*.5*var(--k));height:calc(var(--f)*25);margin:0 auto;overflow:hidden;background:#000}
button,input,textarea{font:inherit;color:inherit;background:none;border:0;border-radius:0;outline:0;white-space:pre}
[hidden]{display:none!important}
a{color:#ff5}a:hover,a:focus-visible{background:#0aa;color:#000;outline:0}
#ps{display:flex;height:calc(var(--f)*23)}
.p{width:calc(var(--f)*20);background:#00a;color:#5ff;white-space:pre;flex:none}.p>div{height:var(--f);overflow:hidden}
.p button{width:calc(var(--f)*6);text-align:left;overflow:hidden;height:var(--f);vertical-align:top}.p.full button{width:calc(var(--f)*19)}.p button.t{color:#ff5}.on button.s{background:#0aa;color:#000}.on button.t.s{color:#ff5}.p i{font-style:normal;color:#ff5}.p .pt{display:inline}.on .pt{background:#0aa;color:#000}
#cl{display:flex;height:var(--f);white-space:pre;color:#aaa}#cl input,#in input{flex:1;min-width:0;color:#aaa;caret-color:#aaa}
#fk{display:flex;height:var(--f);background:#000}#fk button{flex:1;text-align:left;color:#aaa;overflow:hidden}#fk b{font-weight:400;background:#0aa;color:#000;display:inline-block;width:calc(100% - var(--f));margin-right:4px}#fk button:hover b{background:#5ff}#fk button:nth-child(10) b{width:calc(100% - var(--f)*1.500)}
.fu{position:absolute;inset:0;background:#00a;color:#5ff;z-index:3;display:flex;flex-direction:column}.fu .h{background:#0aa;color:#000;height:var(--f);white-space:pre;overflow:hidden;flex:none}.fu pre,.fu textarea{flex:1;min-height:0;overflow:auto;white-space:pre-wrap;padding:0 .5em;resize:none;font:inherit;scrollbar-color:#0aa #00a;overflow-wrap:anywhere}.fu .f{height:var(--f);display:flex;flex:none;background:#000}.fu .f button{padding-right:1em;color:#aaa}.fu .f b{font-weight:400;background:#0aa;color:#000}
#dos{position:absolute;inset:0;background:#000;color:#aaa;overflow:auto;z-index:2;padding-right:2px;scrollbar-width:none}#dos pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}#in{display:flex;white-space:pre}
#dl{position:absolute;z-index:6;left:50%;top:22%;transform:translateX(-50%);background:#aaa;color:#000;padding:1em;box-shadow:1em 1em #000a;max-width:96%;width:max-content}#dl.er{background:#a00;color:#fff}#dl fieldset{border:3px double currentColor;padding:.7em 1em;text-align:center;min-width:16em}#dl legend{padding:0 .5em}#dl p{white-space:pre-wrap;margin-bottom:.6em;overflow-wrap:anywhere}#dl input{background:#0aa;color:#000;width:100%;padding:0 4px;margin-bottom:.8em;display:block}#dl button{padding:0 .5em;margin:0 .3em}#dl button:focus,#dl button:hover{background:#000;color:#fff}#dl .v{display:block;width:100%;text-align:left}
#mn{position:absolute;inset:0 0 auto;z-index:5;background:#0aa;color:#000;display:flex}#mn>div{position:relative}#mn>div>button{padding:0 1em;height:var(--f)}#mn ul{list-style:none;position:absolute;top:var(--f);left:0;background:#0aa;border:3px double #000;padding:0;box-shadow:.5em 1em #0008;display:none}#mn>div.o ul{display:block}#mn .o>button,#mn li button:hover,#mn li button:focus{background:#000;color:#fff}#mn li button{padding:0 .5em;width:100%;text-align:left}
#gx{position:absolute;inset:0;z-index:8;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;gap:.5em}#gx canvas{height:88%;max-width:100%;aspect-ratio:4/3;image-rendering:pixelated}
#gm{position:absolute;inset:0;z-index:7;background:#000;touch-action:none;display:flex;flex-direction:column;align-items:center}#gm pre{font:inherit;line-height:1}
@media (max-width:699px){body{--fsb:12px}#s{height:auto;min-height:calc(var(--f)*28)}#fk{flex-wrap:wrap;height:auto;gap:6px 0;padding-top:8px}#fk button{flex:0 0 20%;height:calc(var(--f)*2)}#fk b,#fk button:nth-child(10) b{width:calc(100% - var(--f)*.650);line-height:calc(var(--f)*1.800);padding-left:2px}}
</style>`;

const SCRIPT = String.raw`
var D=document,$=function(s,r){return(r||D).querySelector(s)},S=$('#s'),AC,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Pasa una imagen a la paleta de la máquina, con la trama ordenada de la época. */
function dither(cv,srcs,pal,fill,amp){var x=cv.getContext('2d',{willReadFrequently:true}),n=0,W=cv.width,H=cv.height,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],I;
function go(){if(++n<srcs.length)return;x.fillStyle=fill;x.fillRect(0,0,W,H);var ra=cv.dataset.ar?+cv.dataset.ar:1,t=0;I.forEach(function(k){t+=k.width/k.height});var h=Math.min(H,W*ra/t)*(+cv.dataset.zoom||1),o=(W-h*t/ra)/2;I.forEach(function(k){var w=h*k.width/k.height/ra;x.drawImage(k,o,(H-h)/2,w,h);o+=w});
var d=x.getImageData(0,0,W,H),a=d.data;for(var i=0;i<a.length;i+=4){var q=i/4,b=(B[(q/W|0)%4*4+q%W%4]-7.5)*amp,m=1e9,z=0;for(var j=0;j<pal.length;j++){var r=a[i]+b-pal[j][0],g=a[i+1]+b-pal[j][1],u=a[i+2]+b-pal[j][2],e=r*r*.3+g*g*.59+u*u*.11;if(e<m){m=e;z=j}}a[i]=pal[z][0];a[i+1]=pal[z][1];a[i+2]=pal[z][2];a[i+3]=255}x.putImageData(d,0,0)}
I=srcs.map(function(s){var i=new Image();i.onload=go;i.src=s;return i})}
function beep(f,d,t){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+(t||0);o.type='square';o.frequency.value=f||880;g.gain.value=.05;o.connect(g).connect(AC.destination);o.start(n);o.stop(n+(d||.12))}catch(e){}}
var K=80;function size(){K=innerWidth<700?40:80;var f=Math.min(innerWidth/(K/2),innerHeight/25);f=Math.floor(f*2)/2;D.documentElement.style.setProperty('--f',f+'px');D.documentElement.style.setProperty('--k',K);if(P)draw()}
/* Disco C: los nodos con k son directorios. Lo que crea el visitante se guarda en su navegador. */
var ROOT={n:'',k:TREE},P=null,act=0,KEY='ms-dos-1987-disco';
function kids(path){var o=ROOT;for(var i=0;i<path.length;i++){o=o.k.filter(function(x){return x.k&&x.n===path[i]})[0];if(!o)return null}return o}
function str(path){return 'C:\\'+path.join('\\')}
function size_(x){return x.k?0:x.g?31744+x.n.charCodeAt(0)*97:x.x?25307+x.n.length*131:(x.t||'').replace(/\{\{[^|]*\|([^}]*)\}\}/g,'$1').length}
function mine(o,p,a){o.k.forEach(function(x){var q=p.concat(x.n);if(x.u)a.push([p,x.n,x.k?null:x.t]);if(x.k)mine(x,q,a)});return a}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mine(ROOT,[],[])))}catch(e){}}
try{JSON.parse(localStorage.getItem(KEY)||'[]').forEach(function(m){var o=kids(m[0]);if(!o)return;o.k=o.k.filter(function(x){return x.n!==m[1]});o.k.push({n:m[1],d:today(),u:1,k:m[2]==null?[]:undefined,t:m[2]==null?undefined:m[2]})})}catch(e){}
function today(){var d=new Date();return [d.getDate(),d.getMonth()+1,d.getFullYear()%100].map(function(x){return(x<10?'0':'')+x}).join('-')}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function pad(s,n){s=String(s);return s.length>n?s.slice(0,n):s+Array(n-s.length+1).join(' ')}
function lp(s,n){s=String(s);return Array(Math.max(0,n-s.length)+1).join(' ')+s}
function rep(c,n){return Array(Math.max(0,n)+1).join(c)}
P=[{p:['IVAN'],i:0,o:'name',m:'brief',tag:{}},{p:['IVAN','TRABAJO'],i:0,o:'name',m:'brief',tag:{}}];
function list(a){var o=kids(a.p);if(!o){a.p=[];o=ROOT}var k=o.k.slice().sort(function(x,y){if(!x.k!==!y.k)return x.k?-1:1;if(a.o==='size')return size_(y)-size_(x);if(a.o==='ext'){var e=x.n.split('.')[1]||'',f=y.n.split('.')[1]||'';if(e!==f)return e<f?-1:1}return x.n<y.n?-1:1});return a.p.length?[{n:'..',up:1,k:[],d:'26-12-87'}].concat(k):k}
function nm(x){if(x.up)return'..';var a=x.n.split('.'),s=pad(a[0],8)+(a[1]?' '+a[1]:'');return x.k?s:s.toLowerCase()}
function panel(a,q,w){var L=list(a),R=18,h='',t=' '+str(a.p)+' ',i,j;a.i=Math.max(0,Math.min(a.i,L.length-1));var per=a.m==='full'?R:R*3;a.top=a.top||0;if(a.i<a.top||a.i>=a.top+per)a.top=Math.floor(a.i/per)*per;
if(a.m==='info'){var o=P[1-q],n=list(o),b=n.reduce(function(s,x){return s+size_(x)},0),I=['','  The Norton Commander','  (recreación, 1986)','',rep('─',38),'','  655,360 bytes de memoria','  577,024 bytes libres','','  21,204,992 bytes en el disco C:',lp(n.length,12)+' archivos en','  '+str(o.p),lp(b,12)+' bytes','',rep('─',38),'','  Recreación sin relación con','  las marcas. F1 cuenta más.'];h='<div>╔'+rep('═',16)+'<span class="pt"> Info </span>'+rep('═',16)+'╗</div>';for(i=0;i<21;i++)h+='<div>║'+pad(I[i]||'',38)+'║</div>';w.innerHTML=h+'<div>╚'+rep('═',38)+'╝</div>';return}
var l=Math.floor((38-t.length)/2);h='<div>╔'+rep('═',l)+'<span class="pt">'+esc(t)+'</span>'+rep('═',38-t.length-l)+'╗</div>';
var full=a.m==='full';h+=full?'<div>║<i>    Name</i>    │<i>  Size</i>   │<i>  Date</i>  │<i>Time</i> ║</div>':'<div>║<i>    Name</i>    │<i>    Name</i>    │<i>    Name</i>    ║</div>';
for(i=0;i<R;i++){h+='<div>║';for(j=0;j<(full?1:3);j++){var z=a.top+j*R+i,x=L[z],c;if(x){c='class="'+(z===a.i?'s ':'')+(a.tag[x.n]?'t':'')+'" data-q="'+q+'" data-z="'+z+'"';h+='<button type="button" tabindex="-1" '+c+' aria-label="'+esc(x.up?'Subir un nivel':x.n)+'">'+(full?pad(nm(x),12)+'│'+(x.k?(x.up?'►UP--DIR◄':'►SUB-DIR◄').replace(/[►◄]/g,function(m){return m==='►'?'▶':'◀'}):lp(size_(x),9))+'│'+x.d+'│12:00':pad(nm(x),12))+'</button>'}else h+=full?rep(' ',12)+'│'+rep(' ',9)+'│'+rep(' ',8)+'│     ':rep(' ',12);if(!full&&j<2)h+='│'}h+='║</div>'}
x=L[a.i];var tg=Object.keys(a.tag).filter(function(k){return a.tag[k]});h+='<div>╟'+(full?rep('─',12)+'┴'+rep('─',9)+'┴'+rep('─',8)+'┴'+rep('─',6):rep('─',12)+'┴'+rep('─',12)+'┴'+rep('─',12))+'╢</div>';h=h.replace(rep('─',8)+'┴'+rep('─',6)+'╢',rep('─',8)+'┴'+rep('─',5)+'─╢');
h+='<div>║'+(tg.length?'<i>'+pad(' '+lp(L.reduce(function(s,y){return s+(a.tag[y.n]?size_(y):0)},0),8)+' bytes en '+tg.length+' marcados',38)+'</i>':x?pad(nm(x),13)+lp(x.k?(x.up?'▶UP--DIR◀':'▶SUB-DIR◀'):size_(x),10)+' '+x.d+' 12:00':pad('',38))+'║</div><div>╚'+rep('═',38)+'╝</div>';w.innerHTML=h;
if(full)[].forEach.call(w.querySelectorAll('div'),function(d,k){if(k>1&&k<20&&!d.querySelector('button'))0})}
var box=[$('#p0'),$('#p1')],off=0;
function draw(){for(var q=0;q<2;q++){box[q].className='p '+(P[q].m==='full'?'full ':'')+(q===act?'on':'');box[q].hidden=K===40&&q!==act;panel(P[q],q,box[q])}$('#pr').textContent=str(P[act].p)+'>'}
function cur(){return list(P[act])[P[act].i]}
function into(x){var a=P[act];if(x.up){var l=a.p.pop();a.i=0;a.top=0;list(a).forEach(function(y,i){if(y.n===l)a.i=i})}else{a.p=a.p.concat(x.n);a.i=0;a.top=0}a.tag={};draw()}
function open(x){if(!x)return;if(x.k)into(x);else if(x.x)exec(x);else if(/\.BAT$/.test(x.n)){shell();run(x.n.replace('.BAT',''))}else view(x)}
/* Visor, editor e imágenes */
function links(t){return esc(t).replace(/\{\{([^|]*)\|([^}]*)\}\}/g,function(m,u,l){return '<a href="'+u+'"'+(/^http/.test(u)?' target="_blank" rel="noopener noreferrer"':'')+'>'+l+'</a>'})}
function plain(t){return(t||'').replace(/\{\{([^|]*)\|([^}]*)\}\}/g,'$2')}
var ov=null,back=null;
function shut(){if(ov){ov.remove();ov=null}var b=back;back=null;if(b)b();else focus()}
function full(h,foot){if(ov)ov.remove();ov=D.createElement('section');ov.className='fu';ov.innerHTML='<div class="h">'+h+'</div>';var f=D.createElement('div');f.className='f';foot.forEach(function(b){var e=D.createElement('button');e.type='button';e.innerHTML=b[0]+'<b>'+b[1]+'</b>';e.onclick=b[2];f.appendChild(e)});ov.f=f;S.appendChild(ov);return ov}
function view(x){if(x.k){msg('Ver','«'+x.n+'» es un directorio. Con Enter se entra.');return}if(x.g)return gif(x);var t=x.x?'MZ'+rep('\u00b0\u00a7 ░▒ \u00ba',40)+'\n\nThis program must be run under DOS.\nPara ejecutarlo: Enter.':x.t||'',v=full(pad('View: '+x.n,K-26)+lp(size_(x),8)+' Bytes   100%',[[1,'Help  ',help],[4,'Edit  ',function(){edit(x)}],[7,'Search ',function(){ask('Buscar','Texto que buscas en '+x.n+':','',function(q){var p=$('pre',ov),s=getSelection();if(!q)return;p.focus();s.collapse(p,0);if(!(window.find&&window.find(q,false,false,true)))msg('Buscar','No aparece «'+q+'».',1)})}],[10,'Quit',shut]]);var p=D.createElement('pre');p.tabIndex=0;p.innerHTML=links(t);v.appendChild(p);v.appendChild(v.f);p.focus()}
function edit(x){if(!x||x.k||x.g||x.x){msg('Editar','Eso no es texto. Hay valientes que lo intentan con DEBUG.',1);return}var v=full(pad('Edit: '+x.n+(x.u?' *':''),K-10)+'  Line 1',[[1,'Help  ',help],[2,'Save  ',function(){x.t=t.value;x.u=1;save();$('.h',ov).textContent=pad('Edit: '+x.n+'  guardado',K-1);draw()}],[10,'Quit',shut]]),t=D.createElement('textarea');t.spellcheck=false;t.setAttribute('aria-label','Texto de '+x.n);t.value=x.u?x.t||'':plain(x.t);v.appendChild(t);v.appendChild(v.f);t.focus();t.setSelectionRange(0,0)}
var EGA=[[0,0,0],[0,0,170],[0,170,0],[0,170,170],[170,0,0],[170,0,170],[170,85,0],[170,170,170],[85,85,85],[85,85,255],[85,255,85],[85,255,255],[255,85,85],[255,85,255],[255,255,85],[255,255,255]];
function gif(x){var g=$('#gx');g.hidden=false;g.focus();var c=$('canvas',g);c.dataset.ar=1.2;c.setAttribute('aria-label',x.t);$('span',g).textContent=x.n+'  320x200x16   Una tecla para volver';dither(c,x.g,EGA,'#000',11)}
function ungif(){$('#gx').hidden=true;focus()}
$('#gx').onclick=ungif;
/* Diálogos */
var dl=$('#dl');
function dlg(t,html,btn,er){dl.className=er?'er':'';dl.innerHTML='<fieldset><legend>'+esc(t)+'</legend>'+html+'</fieldset>';var f=$('fieldset',dl);btn.forEach(function(b){var e;if(typeof b[1]==='string'){e=D.createElement('a');e.href=b[1];if(/^http/.test(b[1])){e.target='_blank';e.rel='noopener noreferrer'}e.style.color='#000';e.style.display='block';e.style.textAlign='left'}else{e=D.createElement('button');e.type='button';e.onclick=function(){hide();b[1]()};if(b[2])e.className='v'}e.textContent=b[0];f.appendChild(e)});dl.hidden=false;var i=$('input,button,a',dl);i.focus();if(i.select)i.select();if(er)beep(440,.2)}
function hide(){dl.hidden=true;if(!ov)focus()}
function msg(t,m,er){dlg(t,'<p>'+esc(m)+'</p>',[['[ Ok ]',function(){}]],er)}
function ask(t,m,v,cb){dlg(t,'<p>'+esc(m)+'</p><input aria-label="'+esc(t)+'" autocomplete="off" spellcheck="false" value="'+esc(v)+'">',[['[ Aceptar ]',function(){cb(val)}],['[ Cancelar ]',function(){}]]);var i=$('input',dl),val=v;i.oninput=function(){val=i.value};i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();e.stopPropagation();hide();cb(i.value)}}}
function good(n){n=n.trim().toUpperCase();var m=/^([A-Z0-9_$~!#%&@()-]{1,8})(\.[A-Z0-9_$~!#%&@()-]{1,3})?$/.exec(n);return m?n:null}
function sel(){var a=P[act],L=list(a),t=L.filter(function(x){return a.tag[x.n]});return t.length?t:cur()&&!cur().up?[cur()]:[]}
function copy(o,to){var n=JSON.parse(JSON.stringify(o));n.u=1;n.d=today();to.k=to.k.filter(function(y){return y.n!==n.n});to.k.push(n)}
function rm(p,x){var o=kids(p);o.k=o.k.filter(function(y){return y!==x})}
var F={
1:function(){help()},
2:function(){dlg('User menu','',[['L  Escribir por LinkedIn',LK.linkedin],['G  Ver el GitHub',LK.github],['S  ivansantander.com','#todo'],['V  Todas las versiones','/versions/'],['J  Jugar LADRILLO',function(){game()},1],['A  ¿Hay disco en A:?',adrive,1]])},
3:function(){view(cur())},4:function(){edit(cur())},
5:function(){var x=sel(),to=kids(P[1-act].p);if(!x.length)return msg('Copy','Elige un archivo primero.',1);if(str(P[0].p)===str(P[1].p))return msg('Copy','No se puede copiar un archivo sobre sí mismo.',1);dlg('Copy','<p>Copiar '+(x.length>1?x.length+' archivos':'«'+esc(x[0].n)+'»')+' a\n'+esc(str(P[1-act].p))+'</p>',[['[ Copy ]',function(){x.forEach(function(o){copy(o,to)});P[act].tag={};save();draw()}],['[ Cancel ]',function(){}]])},
6:function(){var x=sel()[0];if(!x)return msg('Rename','Elige un archivo primero.',1);ask('Rename','Nuevo nombre (8.3) para «'+x.n+'»:',x.n,function(v){var n=good(v);if(!n)return msg('Rename','Ocho letras, un punto y tres más. Así era la vida.',1);if(n!==x.n&&kids(P[act].p).k.some(function(y){return y.n===n}))return msg('Rename','Ya existe '+n+'.',1);x.n=n;x.u=1;save();draw()})},
7:function(){ask('Make directory','Crear el directorio:','NUEVO',function(v){var n=good(v),o=kids(P[act].p);if(!n)return msg('Make directory','Máximo 8 letras y sin espacios.',1);if(o.k.some(function(y){return y.n===n}))return msg('Make directory',n+' ya existe.',1);o.k.push({n:n,k:[],d:today(),u:1});save();draw()})},
8:function(){var x=sel();if(!x.length)return msg('Delete','Elige un archivo primero.',1);dlg('Delete','<p>¿Borrar '+(x.length>1?x.length+' archivos':'«'+esc(x[0].n)+'»')+'?\n(Al recargar vuelve lo que era de fábrica.)</p>',[['[ Delete ]',function(){x.forEach(function(o){rm(P[act].p,o)});P[act].tag={};save();draw()}],['[ Cancel ]',function(){}]],1)},
9:function(){var m=$('#mn');m.hidden=!m.hidden;if(!m.hidden)drop(act?2:0)},
10:function(){dlg('The Norton Commander','<p>¿Salir del Norton Commander?</p>',[['[ Yes ]',shell],['[ No ]',function(){}]])}};
function help(){var x={n:'AYUDA.HLP',t:HELP};if(ov){var b=ov;ov=null;b.style.display='none';view(x);back=function(){ov=b;b.style.display=''}}else view(x)}
function drop(i){[].forEach.call($('#mn').children,function(d,k){d.className=k===i?'o':''});$('#mn').children[i].querySelector('button').focus()}
$('#mn').onclick=function(e){var b=e.target.closest('button');if(!b)return;var d=b.parentNode;if(d.parentNode===this){drop([].indexOf.call(this.children,d));return}this.hidden=true;var q=b.closest('[data-side]'),c=b.dataset.c;q=q?+q.dataset.side:act;focus();
if(/brief|full|info/.test(c)){P[q].m=P[q].m===c&&c!=='brief'?'brief':c;if(c==='info'&&q===act)act=1-q;draw()}else if(/name|ext|size/.test(c)){P[q].o=c;P[q].m=P[q].m==='info'?'brief':P[q].m;draw();beep(1200,.02)}else if(c==='swap'){P.reverse();act=1-act;draw()}else if(c==='find')ask('Buscar archivo','Nombre o palabra:','react',find);else if(c==='tag'){list(P[act]).forEach(function(x){if(!x.k)P[act].tag[x.n]=!P[act].tag[x.n]});draw()}else if(c==='dos')shell();else if(c==='boot')post()};
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function find(q){var r=[];q=norm(q.trim());(function w(o,p){o.k.forEach(function(x){if(q&&(norm(x.n).indexOf(q)>=0||x.t&&norm(plain(x.t)).indexOf(q)>=0))r.push([p,x]);if(x.k)w(x,p.concat(x.n))})})(ROOT,[]);if(!r.length)return msg('Buscar archivo','Nada con «'+q+'» en C:',1);dlg('Buscar archivo: '+r.length,'',r.slice(0,12).map(function(x){return[str(x[0].concat(x[1].n)),function(){var a=P[act];a.p=x[0];a.tag={};a.i=list(a).indexOf(x[1]);if(a.m==='info')a.m='brief';draw()},1]}))}
/* COMMAND.COM */
var dos=$('#dos'),out=$('#out'),inp=$('#in input'),cwd=[],hist=[],hi=0,pend=null;
function say(t,h){var s=D.createElement('span');if(h)s.innerHTML=links(t);else s.textContent=t;out.appendChild(s);out.appendChild(D.createTextNode('\n'));dos.scrollTop=1e6}
function prom(){$('#in span').textContent=pend?'':str(cwd)+'>';dos.scrollTop=1e6}
function shell(){$('#mn').hidden=true;cwd=P[act].p.slice();dos.hidden=false;if(!out.textContent)say('\nMicrosoft(R) MS-DOS(R)  Version 3.30\nEscribe NC para volver al Norton Commander. DIR, CD, TYPE y las demás funcionan.\n');prom();inp.focus()}
function unshell(){dos.hidden=true;if(kids(cwd))P[act].p=cwd.slice();P[act].i=0;draw();focus()}
function exec(x){if(x.x==='game')game();else if(x.x==='shell')shell();else if(x.x==='nc'){dos.hidden?msg('The Norton Commander','Ya estás adentro.'):unshell()}}
function adrive(){shell();say(str(cwd)+'>A:');not()}
function not(){say('\nNot ready error reading drive A\nAbort, Retry, Fail?');beep(300,.3);pend=function(k){k=k.toUpperCase()[0];if(k==='R'){say('\nNot ready error reading drive A\nAbort, Retry, Fail? (sigue sin haber disquete)');return}say(k==='F'?'\nCurrent drive is no longer valid>\nVuelves a C: por tu bien.\n':'');pend=null}}
function res(a,dir){var p=cwd.slice();a=a.toUpperCase().replace(/^C:/,'').replace(/\//g,'\\');if(a[0]==='\\')p=[];a=a.split('\\').filter(Boolean);for(var i=0;i<a.length;i++){if(a[i]==='..')p.pop();else if(a[i]!=='.'){if(!dir&&i===a.length-1)return[p,a[i]];p.push(a[i])}}return[p,null]}
function file(a){var r=res(a),o=kids(r[0]);return o&&r[1]&&o.k.filter(function(x){return x.n===r[1]})[0]}
var C={
DIR:function(a){var w=/\/W/i.test(a),m=null;a=a.replace(/\/\w/g,'').trim();var p=a?res(a,1)[0]:cwd,o=kids(p);if(!o){var r=res(a);o=kids(r[0]);p=r[0];m=new RegExp('^'+(r[1]||'').replace(/[.$()]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$')}if(!o)return'File not found';var L=o.k.filter(function(x){return!m||m.test(x.n)||m.test(x.n+'.')});if(!L.length&&m)return'File not found';var h='\n Volume in drive C is IVAN\n Directory of  '+str(p)+'\n\n';if(w)L.forEach(function(x,i){h+=pad(pad(x.n.split('.')[0],9)+(x.n.split('.')[1]||''),K===40?19:15)+((i+1)%(K===40?2:5)?'':'\n')});else L.forEach(function(x){var n=x.n.split('.');h+=pad(n[0],9)+pad(n[1]||'',4)+(x.k?'<DIR>     ':lp(size_(x),9)+' ')+' '+x.d+'\n'});return h+'\n'+lp(L.length,9)+' File(s)  14,198,784 bytes free\n'},
CD:function(a){if(!a)return str(cwd)+'\n';var p=res(a,1)[0];if(!kids(p))return'Invalid directory\n';cwd=p;return''},
TYPE:function(a){var f=file(a);if(!a)return'Invalid number of parameters\n';if(!f||f.k)return'File not found\n';if(f.g||f.x){beep(700,.1);beep(500,.1,.15);return'GIF87a\u00a7 ░▒▓ \u00ba\u00a3 █ ▒░ \u00a7\u00a7 (y tres pitidos). Prueba con '+f.n.split('.')[0]+' a secas.\n'}say(f.t||'',1);return''},
CLS:function(){out.textContent='';return''},VER:function(){return'\nMS-DOS Version 3.30\n'},
DATE:function(){var d=new Date();return'Current date is '+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]+' '+d.toLocaleDateString('es-CO')+'\n'},TIME:function(){return'Current time is '+new Date().toLocaleTimeString('es-CO',{hour12:false})+'\n'},
ECHO:function(a){return a?(/^(on|off)$/i.test(a)?'':a):'ECHO is on'},VOL:function(){return'\n Volume in drive C is IVAN\n'},PATH:function(){return'PATH=C:\\;C:\\IVAN;C:\\JUEGOS\n'},PROMPT:function(){return''},REM:function(){return''},
MD:function(a){var n=good(a||''),o=kids(cwd);if(!n||o.k.some(function(x){return x.n===n}))return'Unable to create directory\n';o.k.push({n:n,k:[],d:today(),u:1});save();return''},
RD:function(a){var f=file(a||'');if(!f||!f.k||f.k.length)return'Invalid path, not directory,\nor directory not empty\n';rm(res(a)[0],f);save();return''},
DEL:function(a){var f=file(a||'');if(!f||f.k)return'File not found\n';rm(res(a)[0],f);save();return''},
REN:function(a){a=a.split(/\s+/);var f=file(a[0]),n=good(a[1]||'');if(!f||!n)return'Duplicate file name or File not found\n';f.n=n;f.u=1;save();return''},
COPY:function(a){a=a.split(/\s+/);if(/^con$/i.test(a[0])&&good(a[1]||'')){var t=[],n=good(a[1]);say('(Escribe líneas; una sola con .FIN cierra el archivo)');pend=function(l){if(l.toUpperCase()==='.FIN'){kids(cwd).k.push({n:n,t:t.join('\n'),d:today(),u:1});save();say('        1 File(s) copied\n');pend=null}else t.push(l)};return null}var f=file(a[0]);if(!f||f.k)return'File not found\n';var d=res(a[1]||'.',1)[0],o=kids(d);if(o)copy(f,o);else{var r=res(a[1]);o=kids(r[0]);if(!o||!good(r[1]||''))return'Invalid directory\n';copy(f,o);o.k[o.k.length-1].n=r[1]}save();return'        1 File(s) copied\n'},
TREE:function(){var h='C:.\n';(function w(o,p){var d=o.k.filter(function(x){return x.k});d.forEach(function(x,i){var l=i===d.length-1;h+=p+(l?'└───':'├───')+x.n+'\n';w(x,p+(l?'    ':'│   '))})})(ROOT,'');return h},
CHKDSK:function(){return'\nVolume IVAN\n\n 21204992 bytes total disk space\n 14198784 bytes available on disk\n\n   655360 bytes total memory\n   577024 bytes free\n'},
FORMAT:function(a){say('\nWARNING, ALL DATA ON NON-REMOVABLE DISK\nDRIVE C: WILL BE LOST!\nProceed with Format (Y/N)?');beep(200,.4);pend=function(k){pend=null;say(/^[ys]/i.test(k)?'\nSe necesitan dos opciones con sus costos y un plan de vuelta atrás.\nNo hay. Formato cancelado.\n':'\nSabia decisión.\n')};return null},
HELP:function(){return'En DOS 3.3 no había HELP: había un manual de anillos. Lo resumo:\n\nDIR  CD  TYPE  COPY  REN  DEL  MD  RD  TREE  CLS  VER  DATE  TIME\nCHKDSK  FORMAT  EDLIN  NC\n\nEl nombre de un archivo lo abre: LEEME, LEARUP.GIF, LADRILLO.\n'},
EDLIN:function(a){var f=file(a||'');if(!f||f.k)return'File name must be specified\n';edit(f);back=function(){inp.focus()};return''},
NC:function(){unshell();return null},EXIT:function(){unshell();return null},WIN:function(){location.href='/versions/windows-1-0/';return null}};
C.CHDIR=C.CD;C.MKDIR=C.MD;C.RMDIR=C.RD;C.ERASE=C.DEL;C.RENAME=C.REN;C['CD..']=function(){return C.CD('..')};C['CD\\']=function(){return C.CD('\\')};
function run(l){l=l.trim();if(!l)return;var m=/^(\S+)\s*(.*)$/.exec(l),c=m[1].toUpperCase();if(c==='A:'||c==='B:'){not();return}if(c==='C:')return;var g=/^(CD|DIR|MD)([\\.\/].*)$/.exec(l.toUpperCase());if(g){c=g[1];m[2]=g[2]}if(C[c]){var r=C[c](m[2]);if(r)say(r);return}
var f=file(m[1]);if(!f)['.COM','.EXE','.BAT','.TXT','.GIF'].some(function(e){return f=file(m[1]+e)});if(!f)f=ROOT.k.concat(kids(['JUEGOS'])?kids(['JUEGOS']).k:[]).filter(function(x){return(x.x||/BAT$/.test(x.n))&&x.n.split('.')[0]===c})[0];
if(!f||f.k){say('Bad command or file name\n');return}if(f.x)exec(f);else if(/\.BAT$/.test(f.n))(f.t||'').split('\n').forEach(run);else{view(f);back=function(){inp.focus()}}}
$('#in').onsubmit=function(e){e.preventDefault();var v=inp.value;inp.value='';if(pend){say(v);pend(v);prom();return}say(str(cwd)+'>'+v);if(v.trim()){hist.push(v);hi=hist.length}run(v);prom()};
dos.onclick=function(e){if(!e.target.closest('a')&&!String(getSelection()))inp.focus()};
/* Línea de órdenes del commander */
var ci=$('#cl input');function focus(){if(!$('#gx').hidden)return;if(!dos.hidden)inp.focus({preventScroll:true});else if(matchMedia('(hover:hover)').matches)ci.focus({preventScroll:true});else if(D.activeElement)D.activeElement.blur()}
$('#cl').onsubmit=function(e){e.preventDefault();var v=ci.value;ci.value='';if(!v.trim()){open(cur());return}shell();say(str(cwd)+'>'+v);run(v);prom()};
S.addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(b){var q=+b.dataset.q,z=+b.dataset.z,same=q===act&&P[q].i===z;act=q;P[q].i=z;if(same)open(cur());else{draw();focus()}return}b=e.target.closest('#fk button');if(b){F[b.dataset.n]();return}if(!$('#mn').hidden&&!e.target.closest('#mn'))$('#mn').hidden=true});
$('#tb').onclick=function(){act=1-act;draw();focus()};
D.addEventListener('keydown',function(e){var k=e.key;if(!$('#po').hidden){$('#po').hidden=true;return}if(!$('#gx').hidden){e.preventDefault();ungif();return}if(G){gkey(e);return}
if(!dl.hidden){if(k==='Escape'){e.preventDefault();hide()}else if(k==='ArrowRight'||k==='ArrowDown'||k==='ArrowLeft'||k==='ArrowUp'){if(e.target.tagName==='INPUT')return;var b=[].slice.call(dl.querySelectorAll('button,a')),i=b.indexOf(D.activeElement)+(k==='ArrowRight'||k==='ArrowDown'?1:-1);e.preventDefault();b[(i+b.length)%b.length].focus()}else if(k.length===1&&e.target.tagName!=='INPUT'){[].some.call(dl.querySelectorAll('button,a'),function(x){if(x.textContent.replace(/^\[ /,'')[0].toLowerCase()===k.toLowerCase()){x.click();return true}})}return}
if(ov){if(k==='Escape'||k==='F10'||(k==='F3'&&!$('textarea',ov))){e.preventDefault();shut()}else if(/^F\d/.test(k)){e.preventDefault();var n=k.slice(1);[].forEach.call(ov.f.children,function(b){if(b.firstChild.nodeValue===n)b.click()})}return}
if(!dos.hidden){if(k==='ArrowUp'){e.preventDefault();if(hi>0)inp.value=hist[--hi]}else if(k==='ArrowDown'){e.preventDefault();inp.value=hist[++hi]||'';hi=Math.min(hi,hist.length)}else if(k==='Escape')inp.value='';else if(k==='F3'){e.preventDefault();inp.value=hist[hist.length-1]||''}return}
if(!$('#mn').hidden&&!/^F\d/.test(k)){if(k==='Escape'){$('#mn').hidden=true;focus()}var o=$('#mn .o'),ks=[].slice.call(o.querySelectorAll('button')),j=ks.indexOf(D.activeElement);if(/^Arrow/.test(k)){e.preventDefault();if(k==='ArrowDown')ks[(j+1)%ks.length].focus();if(k==='ArrowUp')ks[(j-1+ks.length)%ks.length].focus();var c=[].indexOf.call($('#mn').children,o);if(k==='ArrowRight')drop((c+1)%3);if(k==='ArrowLeft')drop((c+2)%3)}return}
if(/^F([1-9]|10)$/.test(k)){e.preventDefault();F[+k.slice(1)]();return}var a=P[act];
if(e.ctrlKey&&(k==='o'||k==='u')){e.preventDefault();if(k==='u'){P.reverse();act=1-act;draw()}else shell();return}
if(e.metaKey||e.ctrlKey||e.altKey)return;if(k==='Tab'){e.preventDefault();act=1-act;draw();return}var m={ArrowUp:-1,ArrowDown:1,PageUp:-17,PageDown:17,Home:-999,End:999}[k];if((k==='ArrowLeft'||k==='ArrowRight')&&!ci.value)m=k==='ArrowLeft'?-18:18;
if(m){e.preventDefault();a.i+=m;draw()}else if(k==='Insert'||k===' '&&!ci.value){e.preventDefault();var x=cur();if(x&&!x.up)a.tag[x.n]=!a.tag[x.n];a.i++;draw()}else if(k==='Escape')ci.value='';else if(k.length===1&&D.activeElement!==ci&&!e.target.closest('button,a'))ci.focus()});
/* LADRILLO.COM */
var G=null,gt;
function game(){var w=40,b=[],n=0,q=0;for(var r=0;r<6;r++){var x=0;while(x<w-3){var t=WORDS[q++%WORDS.length],l=Math.min(t.length+2,w-x);if(w-x-l<5)l=w-x;b.push({x:x,y:2+r,l:l,t:t,c:[12,14,10,11,13,9][r]});x+=l}}G={b:b,x:18,bx:20,by:20,vx:.5,vy:-.5,v:3,n:0,w:0,m:0};$('#gm').hidden=false;$('#gm').focus();gd();clearInterval(gt);gt=setInterval(gs,40)}
function gend(){clearInterval(gt);G=null;$('#gm').hidden=true;focus()}
function gs(){var g=G;if(!g||g.w)return;if(g.m)g.x=Math.max(0,Math.min(34,g.x+g.m));g.bx+=g.vx;g.by+=g.vy;if(g.bx<0||g.bx>=39.5){g.vx=-g.vx;g.bx+=g.vx;beep(300,.02)}if(g.by<1){g.vy=-g.vy;g.by=1}var X=Math.round(g.bx),Y=Math.round(g.by);for(var i=0;i<g.b.length;i++){var k=g.b[i];if(k.y===Y&&X>=k.x&&X<k.x+k.l){g.b.splice(i,1);g.vy=-g.vy;g.n+=10;g.last=k.t;beep(600+k.y*90,.04);break}}if(Y>=21&&g.vy>0){if(X>=g.x-1&&X<=g.x+6){g.vy=-g.vy;g.vx=Math.max(-.9,Math.min(.9,(g.bx-g.x-2.5)*.22))||.2;beep(220,.03)}else if(Y>=22){g.v--;beep(110,.3);if(g.v<1)g.w=1;g.bx=g.x+3;g.by=20;g.vy=-.5;g.vx=.4}}if(!g.b.length)g.w=2;gd()}
function gd(){var g=G,A=[],i,j;for(i=0;i<24;i++){A[i]=[];for(j=0;j<40;j++)A[i][j]=[' ',7,0]}function put(x,y,t,f,b){for(var i=0;i<t.length;i++)if(A[y]&&A[y][x+i])A[y][x+i]=[t[i],f,b||0]}put(0,0,pad(' PUNTOS '+g.n+'   VIDAS '+g.v+(g.last?'   '+g.last:''),40),0,3);g.b.forEach(function(k){put(k.x,k.y,pad(' '+k.t,k.l-1)+'▐',0,k.c);A[k.y][k.x+k.l-1]=['▐',0,k.c]});put(Math.round(g.x),21,'▀▀▀▀▀▀',15);put(Math.round(g.bx),Math.round(g.by),'●',15);if(g.w){put(9,12,g.w===2?'  STACK COMPLETO. BIEN  ':'  SE ACABARON LAS BOLAS ',15,4);put(9,13,' ENTER otra vez, ESC sale',15,4)}else put(4,23,'← → ratón o dedo   ESC sale',8);
var h='';A.forEach(function(r){var o='',l='';r.forEach(function(c){var q=c[1]+','+c[2];if(q!==o){if(o)l+='</span>';l+='<span style="color:rgb('+EGA[c[1]]+');background:rgb('+EGA[c[2]]+')">';o=q}l+=c[0]});h+=l+'</span>\n'});$('#gm pre').innerHTML=h}
function gkey(e){var k=e.key;if(k==='Escape'){e.preventDefault();gend()}else if(G.w&&k==='Enter'){e.preventDefault();game()}else if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();G.m=k==='ArrowLeft'?-1.2:1.2}}
D.addEventListener('keyup',function(e){if(G&&/^Arrow/.test(e.key))G.m=0});
$('#gm').addEventListener('pointermove',function(e){if(!G)return;var r=$('#gm pre').getBoundingClientRect();G.x=Math.max(0,Math.min(34,(e.clientX-r.left)/r.width*40-3))});$('#gm').addEventListener('click',function(e){if(e.target.closest('button'))gend();else if(G&&G.w)game()});
/* Arranque en frío */
function post(){var o=$('#po'),p=$('pre',o),m=0;o.hidden=false;p.textContent='';beep(1000,.15,.9);if(still){p.textContent='640 KB OK';setTimeout(function(){o.hidden=true},900);return}var t=setInterval(function(){m+=32;p.textContent=lp(Math.min(m,640),4)+' KB OK'+(m>700?'\n\n\nStarting...':'');if(m>1100||o.hidden){clearInterval(t);o.hidden=true;focus()}},45)}
$('#po').onclick=function(){this.hidden=true};
addEventListener('resize',size);size();P[0].i=list(P[0]).map(function(x){return x.n}).indexOf('LEEME.TXT');draw();focus();`;

const HELP = (/** @type {Portfolio} */ p) => `THE NORTON COMMANDER: AYUDA
═══════════════════════════

El portafolio de ${p.profile.name} es este disco. Se recorre como se
recorría un PC a finales de los 80: con dos paneles y el teclado.

  Tab        cambia de panel          Enter   entra o abre
  F3         ver                      F4      editar
  F5  F6     copiar y renombrar       F7 F8   crear y borrar
  F2         menú de atajos           F9      menús desplegables
  Espacio    marca varios             F10     salir a C:\\>

Un clic elige y otro clic abre. Lo que escribas abajo va al DOS.

QUÉ SE RECREA
MS-DOS tal como se usaba en 1987, con el Norton Commander, que John Socha escribió y Peter Norton Computing
publicó en 1986. Los textos, el juego y las órdenes son de esta versión;
los tamaños de archivo son de mentira. Recreación sin relación con
Microsoft, Norton ni sus marcas.

${lk('/versions/', 'Todas las versiones')}     ${lk('#todo', 'ivansantander.com')}`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'ms-dos-1987',
  title: 'MS-DOS (1987) — Iván Santander',
  render(p) {
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const li = (/** @type {[string,string][]} */ xs) => `<ul>${xs.map(([c, t]) => `<li><button type="button" data-c="${c}">${t}</button></li>`).join('')}</ul>`;
    const side = /** @type {[string,string][]} */ ([['brief', 'Brief     nombres'], ['full', 'Full      con tamaño'], ['info', 'Info      del disco'], ['name', 'Name      ordenar'], ['ext', 'eXtension ordenar'], ['size', 'Size      ordenar']]);
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio en MS-DOS</h1>
<main id="s">
<div id="ps"><section class="p" id="p0" aria-label="Panel izquierdo"></section><section class="p" id="p1" aria-label="Panel derecho"></section></div>
<form id="cl"><span id="pr"></span><input aria-label="Orden de DOS" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" id="tb" aria-label="Cambiar de panel" style="color:#ff5">[Tab]</button></form>
<nav id="fk" aria-label="Teclas de función">${['Help', 'Menu', 'View', 'Edit', 'Copy', 'RenMov', 'Mkdir', 'Delete', 'PullDn', 'Quit'].map((t, i) => `<button type="button" data-n="${i + 1}" tabindex="-1">${i + 1}<b>${t}</b></button>`).join('')}</nav>
<div id="mn" hidden><div data-side="0"><button type="button">Left</button>${li(side)}</div><div><button type="button">Commands</button>${li([['find', 'Find file  buscar'], ['swap', 'Swap panels Ctrl-U'], ['tag', 'Marcar archivos'], ['dos', 'DOS        Ctrl-O'], ['boot', 'Reiniciar el PC']])}</div><div data-side="1"><button type="button">Right</button>${li(side)}</div></div>
<div id="dos" hidden><pre id="out" role="log"></pre><form id="in"><span></span><input aria-label="Orden en C:" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div>
<div id="dl" role="dialog" aria-label="Aviso" hidden></div>
<div id="gx" hidden tabindex="-1"><canvas width="320" height="200" role="img"></canvas><span></span></div>
<div id="gm" hidden tabindex="-1" aria-label="Juego Ladrillo"><pre></pre><button type="button" style="color:#ff5">[ Salir ]</button></div>
<div id="po" class="fu" style="background:#000;color:#aaa;z-index:9" hidden><pre></pre></div>
</main>
<noscript><p>${esc(p.profile.lead)} <a href="/versions/">Todas las versiones</a> <a href="/">ivansantander.com</a></p></noscript>
<script>(function(){var TREE=${j(tree(p))},LK=${j(p.links)},HELP=${j(HELP(p))},WORDS=${j(p.stackGroups.flatMap(g => g.items))};${SCRIPT}})();</script>`;
  },
};
