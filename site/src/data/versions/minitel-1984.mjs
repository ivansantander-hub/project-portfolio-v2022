// @ts-check
/**
 * «Minitel» en 1984, el año en que abrió el «kiosque» del 3615: terminal francés con
 * teclado AZERTY y teclas Sommaire, Guide, Suite, Retour, Envoi… La pantalla llega a
 * 1200 bits por segundo, letra por letra, en ocho grises, y la factura corre.
 * Fuentes: fr.wikipedia.org/wiki/Minitel y los folletos de histelfrance.fr.
 * Tipografía: la 8x8 de dominio público de Daniel Hepper (github.com/dhepper/font8x8).
 */
import { esc, projectUrl } from './_shared.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const wrap = (/** @type {string} */ s, w = 38) => {
  /** @type {string[]} */ const o = []; let l = '';
  for (const x of s.split(' ')) { if ((l + ' ' + x).trim().length > w) { o.push(l); l = x; } else l = (l + ' ' + x).trim(); }
  return l ? [...o, l] : o;
};
/* Códigos: 1-7 gris de letra (azul 4, rojo 1, magenta 5, verde 2, cian 6, amarillo 3, blanco 7), 13 doble alto, 29 fondo, 8 parpadeo. */
const W = '\x07', CY = '\x06', GR = '\x02', BL = '\x04', YE = '\x03', DH = '\x0d', BG = '\x1d', FL = '\x08';
const head = (/** @type {string} */ t, c = BL) => ['', c + BG + W + DH + t, ''];
const para = (/** @type {string} */ c, /** @type {string} */ s) => wrap(s).map(l => c + l);

/** Cada servicio es una lista de pantallas; las largas se parten y se recorren con SUITE. */
function services(/** @type {Portfolio} */ p) {
  const c = p.copy;
  const cut = (/** @type {string} */ t, /** @type {string[][]} */ blocks, n = 17) => {
    /** @type {string[][]} */ const out = []; let cur = head(t);
    for (const b of blocks) { if (cur.length - 3 + b.length > n) { out.push(cur); cur = head(t); } cur.push(...b, ''); }
    return [...out, cur];
  };
  /** @type {Record<string, any>} */ const S = {};
  S.qui = { s: cut(p.profile.name, [para(YE, p.profile.roleFull), para(W, p.profile.lead), ...p.facts.map(f => [GR + f.k, W + f.v]), ...p.numbers.map(n => [CY + n.value.padStart(5) + W + n.label.slice(0, 31), ...(n.label.length > 31 ? [CY + '     ' + W + n.label.slice(31).trim()] : [])])]) };
  S.cas = { s: [[...head(c.casesTitle), ...para(CY, c.casesIntro), '', ...p.cases.flatMap((x, i) => [`${YE} ${i + 1}${W}${x.name}`, GR + '   ' + x.meta, ''])]], go: p.cases.map((_, i) => 'cas' + i) };
  p.cases.forEach((x, i) => { S['cas' + i] = { up: 'cas', s: [[...head(x.name), YE + x.meta, '', ...para(W, x.description), '', CY + 'Hecho con' + W + x.stack.join(', '), '', ...(x.link ? [GR + 'Enlace' + W + `>${x.link.href}|${x.link.label}<`, ''] : []), CY + FL + 'SUITE' + W + 'para ver la pantalla'], [`@${i}`]] }; });
  S.projets = { s: [[...head(c.projectsTitle), ...para(CY, c.projectsIntro), '', ...p.projects.map((x, i) => `${YE}${String(i + 1).padStart(2)}${W}${x.short.padEnd(14)}${GR}`)]], go: p.projects.map((_, i) => 'pr' + i) };
  p.projects.forEach((x, i) => { S['pr' + i] = { up: 'projets', s: [[...head(x.short), ...para(W, x.title), '', ...para(GR, x.note), '', '', CY + 'Fiche' + W + `>${projectUrl(x)}|Leer el caso completo<`]] }; });
  S.parcours = { s: cut(c.experienceTitle, p.experience.map(j => [YE + j.org + GR + j.period, ...j.roles.flatMap(r => [...para(W, r.title), ...para(CY, r.desc)])])) };
  S.methode = { s: cut(c.waysTitle, [...p.waysOfWorking, ...p.leadership].map(w => [...para(YE, w.title), ...para(W, w.desc)])) };
  S.outils = { s: [[...head(c.stackTitle), ...p.stackGroups.flatMap(g => [BL + BG + W + g.label + ' '.repeat(12), ...para(W, g.items.join(', ')), ''])]] };
  S.loisirs = { s: [[...head(c.hobbiesTitle), ...p.hobbies.flatMap(h => [...para(YE, h.title), ...para(W, h.desc), ''])]] };
  S.contact = { s: [[...head(c.contactHeading), ...para(W, c.contactBody), '', GR + 'LinkedIn' + W + `>${p.links.linkedin}|Escribir por LinkedIn<`, '', GR + 'GitHub' + W + `>${p.links.github}|Ver el código<`, '', CY + p.profile.location]] };
  S.guide = { up: 'sommaire', s: [[...head('GUIDE', '\x01'), YE + 'ENVOI' + W + 'manda lo que escribiste', YE + 'SUITE' + W + 'página siguiente', YE + 'RETOUR' + W + 'página anterior', YE + 'SOMMAIRE' + W + 'vuelve al menú', YE + 'RÉPÉTITION' + W + 'redibuja la pantalla', YE + 'CORRECTION' + W + 'borra una letra', YE + 'ANNULATION' + W + 'borra todo', YE + 'CONNEXION' + W + 'llama y cuelga', '', ...para(CY, 'Recrea un Minitel de 1984, cuando abrió el servicio del 3615. La red Télétel funcionó hasta el 30 de junio de 2012. El kiosque costaba cerca de 60 francos la hora; aquí nadie cobra.'), '', ...para(GR, 'Recreación sin relación con France Télécom.'), W + '>/versions/|Todas las versiones<  >/|ivansantander.com<']] };
  return S;
}

const STYLE = `<style>
@font-face{font-family:MT;src:url(data:font/woff2;base64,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) format("woff2")}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
body{--fsr:12px;--fsb:12px;min-height:100vh;font:13px/1.45 Helvetica,Arial,sans-serif;color:#2c241b;background:#d9c7a4;background-image:radial-gradient(circle at 25% 25%,#c9793a 0 18%,#0000 19%),radial-gradient(circle at 25% 25%,#e6d9bc 0 30%,#0000 31%),radial-gradient(circle at 75% 75%,#8a4a24 0 14%,#0000 15%),radial-gradient(circle at 75% 75%,#e0b070 0 26%,#0000 27%);background-size:120px 120px}
main{display:flex;justify-content:center;align-items:flex-start;gap:26px;padding:16px;min-height:100vh}
#mt{width:min(640px,100%);flex:none}
.bo{background:linear-gradient(#cdbd9d,#b7a683);border-radius:18px 18px 4px 4px;padding:20px 26px 12px;box-shadow:0 10px 0 #97876a,0 30px 40px #0006}
.gl{background:#14120f;border-radius:20px;padding:14px;box-shadow:inset 0 0 0 5px #3a3228}
#sc{position:relative;width:100%;aspect-ratio:320/262;background:#060606;border-radius:14px/12px;overflow:hidden}
#sc::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(#fff1,#0000 60%),repeating-linear-gradient(#0000 0 2px,#0003 2px 3px)}
#tx{position:absolute;left:0;top:0;width:320px;height:400px;transform-origin:0 0;font:16px/1 MT,monospace;color:#fff;white-space:pre}
#tx>div{height:16px;overflow:hidden}#tx .dh{height:32px}#tx .dh>span{display:inline-block;transform:scaleY(2);transform-origin:0 0;height:16px}
#tx a{color:#fff;text-decoration:underline}#tx a:hover,#tx a:focus-visible{background:#fff;color:#000;outline:0}
.f{animation:f 1s steps(1) infinite}@keyframes f{50%{opacity:0}}
#fl{background:#000;position:absolute;left:0;top:384px}#cu{background:#fff;color:#000;animation:f 1s steps(1) infinite}
.br{display:flex;justify-content:space-between;align-items:center;padding:9px 6px 0;font-size:11px;letter-spacing:.08em;color:#4b3f2d}.br b{font-size:15px;letter-spacing:.02em}.br label{display:flex;gap:6px;align-items:center}
.kb{background:linear-gradient(#bfae8b,#a99872);padding:12px 14px 16px;border-radius:3px 3px 14px 14px;margin:12px 6px 0;display:flex;gap:12px;box-shadow:0 8px 0 #84755a,0 22px 30px #0006}
.al{flex:1;min-width:0;display:grid;gap:5px}.r{display:flex;gap:4px}.r button{flex:1;min-width:0}
.kb button{height:29px;border:0;border-radius:4px;background:#5b4b38;color:#fbf1dc;font:700 12px/1 Helvetica,Arial,sans-serif;box-shadow:0 3px #3a2f22;cursor:pointer;touch-action:manipulation;padding:0 2px}.kb button:active{transform:translateY(2px);box-shadow:0 1px #3a2f22}
.fn{width:180px;display:grid;grid-template-columns:1fr 1fr;gap:5px;align-content:start}.fn button{background:#e9dcc0;color:#33291c;box-shadow:0 3px #8c7c5e;font-size:11px}.fn .cx{grid-column:span 2;background:#a33d1f;color:#fff;box-shadow:0 3px #6a2410}.fn .ev{background:#2f6b4a;color:#fff;box-shadow:0 3px #1b432d}
aside{width:236px;flex:none;display:grid;gap:18px}
.pa{background:#fffdf4;padding:14px;box-shadow:0 8px 18px #0005;transform:rotate(1.2deg)}.pa h2{font-size:15px;letter-spacing:.08em;border-bottom:2px solid #1b3f8b;color:#1b3f8b;margin-bottom:8px}.pa table{width:100%;border-collapse:collapse;font:12px/1.5 "Courier New",monospace}.pa td:last-child{text-align:right}.pa .to{font-weight:700;border-top:1px dashed #333}.pa small{color:#5b5346}
.tr{transform:rotate(-1deg);background:#f7e27c}.tr h2{color:#6a1b1b;border-color:#6a1b1b}.tr p{margin-bottom:6px}.tr a{color:#6a1b1b}
@media (max-width:960px){main{flex-direction:column;align-items:center;padding:8px;gap:20px}.bo{padding:10px 10px 8px}.gl{padding:7px;border-radius:14px}#sc{aspect-ratio:320/290}.kb{flex-direction:column-reverse;margin:8px 0 0;padding:10px 8px 12px}.fn{width:100%;grid-template-columns:repeat(3,1fr)}.fn .cx{grid-column:auto}.kb button{height:34px}aside{width:min(360px,94%);padding-bottom:70px}}
@media (prefers-reduced-motion:reduce){.f,#cu{animation:none}}
@media (max-width:760px){body{--fsb:340px}}
</style>`;

const SCRIPT = String.raw`
var D=document,$=function(s){return D.querySelector(s)},tx=$('#tx'),sc=$('#sc'),GY=['#000','#7f7f7f','#b2b2b2','#e5e5e5','#666','#999','#ccc','#fff'],LV=[0,102,127,153,178,204,229,255],rows=[],val='',page=null,on=0,t0=0,used={},stk=[],AC,still=matchMedia('(prefers-reduced-motion:reduce)').matches,job=0,done=1,mos={},cur='';
for(var i=0;i<25;i++){var d=D.createElement('div');tx.insertBefore(d,$('#fl'));rows.push(d)}
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}return AC}
function tone(f,t,d,v,ty){if(!ac())return;var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(v||.05,n);g.gain.setValueAtTime(v||.05,n+d-.01);g.gain.linearRampToValueAtTime(0,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d)}
function click(){tone(1800,0,.012,.03,'square')}function bip(){tone(880,0,.14,.05)}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function row(s,lim){var fg=7,bg=0,fl=0,o='',open=0,n=0,dh=s.indexOf('\r')>=0;function span(){if(open)o+='</span>';o+='<span'+(fl?' class="f"':'')+' style="color:'+GY[fg]+(bg?';background:'+GY[bg]:'')+'">';open=1}span();
for(var i=0;i<s.length&&n<40;i++){if(n>=lim)break;var c=s.charCodeAt(i);n++;if(c<8){o+=' ';fg=c;span()}else if(c===8){o+=' ';fl=1;span()}else if(c===29){bg=fg;span();o+=' '}else if(c===13)o+=' ';else if(c>=0xF000&&c<0xF040){fg=c&7;bg=(c>>3)&7;n--;span()}else if(c===62&&s.indexOf('|',i)>0){var e=s.indexOf('<',i),q=s.slice(i+1,e).split('|');o+='<a href="'+q[0]+'"'+(/^http/.test(q[0])?' target="_blank" rel="noopener noreferrer"':'')+'>'+esc(q[1])+'</a>';n+=q[1].length-1;i=e}else o+=esc(s[i])}
if(bg)while(n++<Math.min(40,lim))o+=' ';o+='</span>';return dh?'<span>'+o+'</span>':o}
function fit(){var r=sc.getBoundingClientRect();tx.style.transform='scale('+r.width/320+','+r.height/400+')'}
function status(m){rows[0].innerHTML=row((m||'')+Array(Math.max(1,38-(m||'').length)).join(' ')+(on?'C':'F'),40)}
function field(){var n=page&&page.max||10;$('#fl').innerHTML='<span style="color:#ccc">'+esc((page&&page.lab||'Número o tecla')+': ')+'</span>'+esc(val)+'<span id="cu"> </span>'+'<span style="color:#666">'+Array(Math.max(1,n-val.length)).join('.')+'</span>  <span style="color:#ccc">+ ENVOI</span>'}
/* A 1200 bits por segundo caben unas 120 letras en cada segundo. */
function send(L){clearInterval(job);for(var i=1;i<25;i++){rows[i].innerHTML='';rows[i].className='';rows[i].hidden=false}var r=0,c=0,acc=0,last=performance.now(),y=1,T=[];L.slice(0,23).forEach(function(l){if(y>23)return;T.push([y,l]);y++;if(l.indexOf('\r')>=0)y++});
T.forEach(function(t){if(t[1].indexOf('\r')>=0){rows[t[0]].className='dh';rows[t[0]+1].hidden=true}});
if(still||!on){T.forEach(function(t){rows[t[0]].innerHTML=row(t[1],40)});done=1;return}done=0;
job=setInterval(function(){var n=performance.now();acc+=Math.min(200,n-last)/1000*($('#sp').checked?480:120);last=n;while(acc>=1&&r<T.length){var t=T[r],len=t[1].replace(/[\uF000-\uF03F]/g,'').replace(/>[^|]*\|/g,'').length;var k=Math.min(acc,len-c);c+=Math.max(1,k|0);acc-=Math.max(1,k|0);rows[t[0]].innerHTML=row(t[1],c);if(c>=len){rows[t[0]].innerHTML=row(t[1],40);r++;c=0}}if(r>=T.length){clearInterval(job);done=1}},33)}
/* Captura del caso en mosaicos de ocho grises */
function mosaic(i,cb){if(mos[i])return cb(mos[i]);var W=76,H=57,cv=D.createElement('canvas'),x=cv.getContext('2d'),n=0,P=PIC[i],I;cv.width=W;cv.height=H;I=P.map(function(s){var m=new Image();m.onload=function(){if(++n<P.length)return;var t=0;x.fillRect(0,0,W,H);I.forEach(function(k){t+=k.width/k.height});var A=1.03,h=Math.min(H,W/t/A),o=(W-h*t*A)/2;I.forEach(function(k){var w=h*k.width/k.height*A;x.drawImage(k,o,(H-h)/2,w,h);o+=w});var d=x.getImageData(0,0,W,H).data,out=['\x07 '+NAMES[i]];
function q(v){var b=0;LV.forEach(function(l,j){if(Math.abs(l-v)<Math.abs(LV[b]-v))b=j});return[0,4,1,5,2,6,3,7][b]}
for(var r=0;r<19;r++){var s=' ',lp='';for(var k=0;k<38;k++){var L=[],a=0,j,b,m2=0,hi=0,hn=0,lo=0,ln=0;for(j=0;j<6;j++){b=((r*3+(j>>1))*W+k*2+(j&1))*4;L[j]=d[b]*.3+d[b+1]*.59+d[b+2]*.11;a+=L[j]/6}for(j=0;j<6;j++)if(L[j]>a+2){m2|=1<<j;hi+=L[j];hn++}else{lo+=L[j];ln++}var F=q(hn?hi/hn:0),K=q(ln?lo/ln:0),z=String.fromCharCode(0xF000+F+K*8);if(z!==lp){s+=z;lp=z}s+=m2?String.fromCharCode(0xE000+m2):' '}out.push(s)}mos[i]=out;cb(out)};m.src=s;return m})}
/* Pantallas */
var LOGO=['\x04\x1d                  ','\x04\x1d\x07\r   TELETEL','\x04\x1d                  '];
function idle(){on=0;stk=[];cur='idle';page={lab:'Teléfono',max:8,env:dial};val='';send(['','','\x06    M I N I T E L','','\x07 1. Descuelga y marca 3615.','\x07 2. Cuando oigas el pito, oprime','\x03    CONNEXION / FIN','','\x02 (O marca 11, la guía telefónica.)','','','\x05\x1d\x07 '+NAME+' tiene su servicio: ','\x05\x1d\x07       3615  código  IVAN    ','','','\x02 El servicio cobra por minuto.','\x02 La factura es de mentira, el','\x02 suspenso no.']);status();field()}
function dial(v){v=v||'3615';if(!/^(3615|3614|11|3611)$/.test(v)){val='';field();status('NUMÉRO INCONNU');bip();return}call(v)}
function call(v){if(job)clearInterval(job);status('APPEL '+v+'...');for(var i=0;i<v.length;i++){tone(697+ +v[i]*28,i*.13,.09);tone(1209+ +v[i]*31,i*.13,.09)}tone(1300,v.length*.13+.3,.7,.04);tone(2100,v.length*.13+.6,.4,.02);cur='call';page={lab:'Llamando',max:1,env:function(){}};val='';field();setTimeout(function(){if(cur!=='call')return;on=1;t0=Date.now();srv=/11$/.test(v)?'11 ANNUAIRE':'TELETEL';status('');if(/11$/.test(v))annu();else teletel()},still?100:v.length*130+900)}
var srv='';
function teletel(){cur='tel';page={lab:'Código',max:12,env:function(v){v=(v||'IVAN').toUpperCase();if(v==='IVAN'){srv='3615 IVAN';open('sommaire')}else if(/^ANNU/.test(v)){srv='11 ANNUAIRE';annu()}else if(v==='SM'||v==='FIN')fin();else{val='';field();status('CODE DE SERVICE INCONNU');bip()}}};val='IVAN';send(LOGO.concat(['','','\x07 Escribe el código del servicio','\x07 y oprime\x03ENVOI','','','\x06 Ya lo dejamos escrito:\x07IVAN','','\x02 También contesta\x07ANNU\x02(la guía)','','','','\x04 Tarifa: cerca de 1 F por minuto']));field();status('')}
var SM=[['qui','¿Quién es?'],['cas','Trabajo en empresa'],['projets','Proyectos propios'],['parcours','Trayectoria'],['methode','Cómo trabaja y lidera'],['outils','Stack'],['loisirs','Fuera del trabajo'],['chat','Mensajería en directo'],['contact','Contacto']];
function open(id,n){val='';var s=SV[id];cur=id;if(id==='chat')return chat();if(id==='sommaire'){page={lab:'Tu elección',max:2,up:null,go:SM.map(function(x){return x[0]}),i:0,s:[[]]};send(['\x05\x1d'+'                  ','\x05\x1d\x07\r  3615  IVAN','\x04 '+Array(38).join(String.fromCharCode(0xE00C)),'\x03 '+NAME,'\x06 '+ROLE,''].concat(SM.map(function(x,i){return'\x03 '+(i+1)+'\x07'+x[1]}),['','\x04 '+Array(38).join(String.fromCharCode(0xE00C)),'\x02 GUIDE explica las teclas']));field();status('');return}
page={lab:s.go?'Número':'Tecla',max:s.go?3:10,go:s.go,up:s.up||'sommaire',s:s.s,i:n||0};show()}
function show(){var L=page.s[page.i];if(/^@/.test(L[0]))mosaic(+L[0].slice(1),function(o){send(o)});else send(L);field();status(page.s.length>1?'Página '+(page.i+1)+'/'+page.s.length+(page.i<page.s.length-1?'  SUITE':'  RETOUR'):'')}
/* La guía: aquí el número de Iván está en la lista roja, como corresponde. */
var GENS=[['SANTANDER Iván','Medellín',ROLE,'sommaire'],['OCTET Capitaine','Brest','Navegante de disquetes'],['BAUD Lola','Lyon','Afinadora de módems'],['PIXEL Père et Fils','Rennes','Mosaicos 2 x 3, a domicilio']];
function annu(){cur='annu';page={lab:'Nombre',max:16,env:function(v){v=(v||'').toLowerCase();var r=GENS.filter(function(g){return(g[0]+g[1]).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').indexOf(v)>=0});var L=['','\x06\x1d\x04\r ANNUAIRE',''];if(!r.length)L.push('\x07 Nadie con ese nombre.','','\x02 Prueba SANTANDER, o deja vacío.');r.forEach(function(g,i){L.push('\x03 '+(i+1)+'\x07'+g[0],'\x02    '+g[2].slice(0,34),'\x06    '+g[1]+'\x04 Liste rouge','')});if(r[0]&&r[0][3])L.push('\x07 1 + ENVOI abre su servicio, 3615 IVAN');page={lab:'Número',max:2,up:'annu',s:[L],i:0,env:function(n){if(r[+n-1]&&r[+n-1][3]){srv='3615 IVAN';open('sommaire')}else if(r[+n-1]){val='';field();status('LISTE ROUGE: NO SE DA EL NÚMERO');bip()}else annu()}};val='';send(L);field();status('')}};val='SANTANDER';send(['','\x06\x1d\x04\r ANNUAIRE ÉLECTRONIQUE','','\x07 ¿A quién buscas?','','\x02 Escribe un apellido y ENVOI.','\x02 Vacío muestra toda la guía.','','\x06 Fue la razón oficial del Minitel:','\x06 reemplazar la guía de papel.']);field();status('')}
/* Mensajería: pseudónimos inventados que solo saben hablar de Iván. */
var CH=[],who=['CAPITAINE OCTET','LOLA 1200','MODEM TRISTE'],KB=[[/hola|bonjour|salut|buen/i,'Bonjour. ¿Edad, ciudad y stack?'],[/stack|react|python|lengua|tecno/i,'Me dijeron: '+STACK+'.'],[/donde|dónde|ciudad|vive|medell/i,'Está en Medellín y trabaja en remoto. Yo nunca salí de Brest.'],[/quien|quién|ivan|iván/i,LEAD],[/trabaj|empresa|learup/i,'Ahora está en LearUp. Mira el menú 2.'],[/proyecto/i,'Tiene '+NP+' proyectos propios. El menú 3 los lista y no se acaba.'],[/contact|correo|linkedin|telefono|teléfono/i,'Lista roja, amigo. Menú 9: LinkedIn.'],[/precio|cuanto|cuánto|factura|caro/i,'No mires la factura. Nadie la mira hasta fin de mes.']],EX=['¿Y eso cabe en 40 columnas?','Espera, mi mamá necesita el teléfono.','Oprime ENVOI más suave, que se oye.','Yo vine por el horario de trenes y llevo tres años aquí.'];
function chat(){cur='chat';page={lab:'Mensaje',max:27,s:[[]],i:0,up:'sommaire',env:function(v){if(!v){status('ESCRIBE ALGO');bip();return}CH.push(['TÚ',v]);val='';paint();var a=KB.filter(function(k){return k[0].test(v)})[0],w=who[Math.random()*3|0];setTimeout(function(){if(cur!=='chat')return;CH.push([w,a?a[1]:EX[Math.random()*EX.length|0]]);bip();paint()},still?60:900)}};if(!CH.length)CH.push(['LOLA 1200','Nuevo en el directo. Pregunta por Iván: stack, ciudad, proyectos...']);paint()}
function paint(){var L=['','\x05\x1d\x07\r EN DIRECTO','\x02 Conectados: tú y tres personajes'],B=[];CH.forEach(function(m){B.push((m[0]==='TÚ'?'\x07':'\x03')+' '+m[0]);var l='';(m[1]+' ').split(' ').forEach(function(w,i,a){if((l+' '+w).length>36||i===a.length-1){B.push('\x06  '+l);l=w}else l=(l+' '+w).trim()})});L=L.concat('',B.slice(-17));clearInterval(job);var o=on;on=0;send(L);on=o;field();status('')}
function fin(){bill();tone(400,0,.3,.04);clearInterval(job);var s=0;for(var k in used)s+=used[k];idle();status('FIN: '+cost(s)+' F EN TOTAL')}
function cost(s){return(s/60).toFixed(2).replace('.',',')}
function bill(){if(on){var n=Date.now();used[srv]=(used[srv]||0)+(n-t0)/1000;t0=n}var h='',s=0;for(var k in used){var u=used[k]|0;h+='<tr><td>'+k+'</td><td>'+(u/60|0)+':'+('0'+u%60).slice(-2)+'</td><td>'+cost(used[k])+'</td></tr>';s+=used[k]}$('#bi').innerHTML=(h||'<tr><td colspan="3">Sin llamadas todavía</td></tr>')+'<tr class="to"><td>TOTAL F</td><td></td><td>'+cost(s)+'</td></tr>'}
function act(a){if(a==='cx'){if(cur==='call'||on)fin();else dial(val);return}
if(a==='del'){if(val)val=val.slice(0,-1);else{bip();status('NADA QUE BORRAR')}field();return}if(a==='ann'){if(!val){bip();status('LÍNEA VACÍA')}val='';field();return}
if(!on){if(a==='ok'){dial(val)}else{bip();status('CONNEXION PRIMERO')}return}
if(a==='ok'){var v=val.trim();if(page.env)return page.env(v);if(page.go&&page.go[+v-1])return open(page.go[+v-1]);if(!v&&page.s&&page.i<page.s.length-1){page.i++;return show()}bip();status(v?'CHOIX INCORRECT: '+v:'ESCRIBE UN NÚMERO');val='';field()}
else if(a==='suite'){if(page.s&&page.i<page.s.length-1){page.i++;show()}else{bip();status('DERNIÈRE PAGE')}}else if(a==='ret'){if(page.s&&page.i>0){page.i--;show()}else if(page.up==='annu')annu();else if(page.up)open(page.up);else{bip();status('PREMIÈRE PAGE')}}
else if(a==='som'){if(cur==='sommaire'||cur==='tel')teletel();else if(cur==='annu')teletel();else open('sommaire')}else if(a==='gui'){srv=srv||'3615 IVAN';open('guide')}
else if(a==='rep'){if(cur==='sommaire')open('sommaire');else if(cur==='tel')teletel();else if(cur==='chat')paint();else if(cur==='annu')annu();else show()}}
function key(c){click();if(val.length>=(page.max||10)){bip();status('ZONE PLEINE');return}val+=c;field()}
D.addEventListener('click',function(e){var b=e.target.closest('[data-c],[data-f]');if(b){if(b.dataset.c)key(b.dataset.c);else{click();act(b.dataset.f)}return}});
sc.addEventListener('click',function(e){if(e.target.closest('a'))return;if(!on){if(cur==='idle')act('cx');return}var r=sc.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*25|0;while(y>0&&rows[y].hidden)y--;for(var k=0;k<3;k++){var m=/^\s*(\d{1,2})\s+\S/.exec((rows[y-k]||rows[0]).textContent);if(m&&(page.go&&page.go[m[1]-1]||cur==='annu')){val=m[1];act('ok');return}if(!page.go)break}if(page.s&&page.i<page.s.length-1)act('suite');else if(cur==='tel')act('ok')});
D.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest&&e.target.closest('a,label'))return;var k=e.key,f={Enter:'ok',Backspace:'del',Escape:'som',PageDown:'suite',ArrowDown:'suite',ArrowRight:'suite',PageUp:'ret',ArrowUp:'ret',ArrowLeft:'ret',Delete:'ann',F1:'gui',F5:0,End:'cx'}[k];if(f){if(e.target.closest('button')&&k==='Enter')e.target.blur();e.preventDefault();act(f)}else if(k.length===1){if(k===' ')e.preventDefault();key(on&&cur==='chat'?k:k.toUpperCase())}});
$('#sp').addEventListener('change',function(){status(this.checked?'4800 BITS/S: HAY PRISA':'1200 BITS/S: COMO EN 1984')});
setInterval(function(){if(on&&!D.hidden)bill()},1000);addEventListener('resize',fit);fit();idle();bill();`;

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default {
  slug: 'minitel-1984',
  title: 'Minitel (1984) — Iván Santander',
  render(p) {
    const j = (/** @type {unknown} */ x) => JSON.stringify(x).replace(/</g, '\\u003c');
    const r = (/** @type {string} */ s) => `<div class="r">${[...s].map(c => `<button type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
    const f = (/** @type {[string,string,string?][]} */ xs) => xs.map(([a, t, c]) => `<button type="button" data-f="${a}"${c ? ` class="${c}"` : ''}>${t}</button>`).join('');
    return `${STYLE}
<h1 class="vh">${esc(p.profile.name)}, ${esc(p.profile.roleFull)}: portafolio en un Minitel</h1>
<main>
<div id="mt"><div class="bo"><div class="gl"><div id="sc"><div id="tx" role="log" aria-label="Pantalla del Minitel"><span id="fl"></span></div></div></div>
<div class="br"><b>Minitel</b><label><input type="checkbox" id="sp"> con prisa (4800 bits/s)</label></div></div>
<div class="kb" role="group" aria-label="Teclado AZERTY"><div class="al">${['1234567890', 'AZERTYUIOP', 'QSDFGHJKLM', "WXCVBN,.'?"].map(r).join('')}<div class="r"><button type="button" data-c=" " aria-label="Espacio"></button></div></div>
<div class="fn">${f([['som', 'Sommaire'], ['gui', 'Guide'], ['ann', 'Annulation'], ['del', 'Correction'], ['ret', 'Retour'], ['suite', 'Suite'], ['rep', 'Répétition'], ['ok', 'Envoi', 'ev'], ['cx', 'Connexion / Fin', 'cx']])}</div></div></div>
<aside><section class="pa"><h2>FACTURE</h2><table id="bi"></table><small>Cerca de 1 franco por minuto. Es de adorno: aquí nada se cobra.</small></section>
<section class="pa tr"><h2>MODO DE EMPLEO</h2><p>Oprime <b>Connexion / Fin</b> y luego <b>Envoi</b>. Adentro, escribe un número y <b>Envoi</b>, o toca la línea en la pantalla.</p><p>Con tu teclado: Enter es Envoi, las flechas son Suite y Retour, Esc es Sommaire.</p><p><a href="/versions/">Todas las versiones</a><br><a href="/">ivansantander.com</a></p></section></aside>
</main>
<script>(function(){var SV=${j(services(p))},PIC=${j(p.cases.map(c => c.media.images.map(i => i.src)))},NAMES=${j(p.cases.map(c => c.name))},NAME=${j(p.profile.name)},ROLE=${j(p.profile.statement)},LEAD=${j(p.copy.aboutLead)},STACK=${j(p.stackGroups[0].items.join(', '))},NP=${p.projects.length};${SCRIPT}})();</script>`;
  },
};
