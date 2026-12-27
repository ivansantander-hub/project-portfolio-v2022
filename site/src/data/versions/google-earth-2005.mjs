// @ts-check
/**
 * «Google Earth» — la primera versión gratuita, del 28 de junio de 2005 (3.0), hecha con la tecnología de Keyhole.
 * Se recrea el gesto: agarrar el globo, girarlo y volar desde el espacio hasta un punto. Panel de búsqueda
 * con Volar a, Búsqueda local y Cómo llegar; Lugares, Capas, regla y barra de estado con coordenadas.
 * El globo es propio: continentes simplificados a mano, proyección ortográfica píxel a píxel y un Valle de
 * Aburrá dibujado con ruido. No hay imágenes satelitales. El único lugar es el de los datos: Medellín.
 * Fuentes: en.wikipedia.org/wiki/Google_Earth, nota de prensa de Google (28 jun. 2005) y searchenginewatch.com.
 */
import { esc, shotImg, projectUrl } from './_shared.mjs';
import { kit } from './_kit.mjs';

/** @typedef {import('../portfolio.types.d.ts').Portfolio} Portfolio */

const ext = (/** @type {string} */ h, /** @type {string} */ l) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
const ul = (/** @type {{title:string,desc:string}[]} */ xs) => `<ul>${xs.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.desc)}</li>`).join('')}</ul>`;

/** Costas simplificadas, [lon, lat] en grados, dibujadas para esta página. `~` marca agua dentro de la tierra. */
const LAND = `-168 66 -156 71 -140 70 -125 70 -110 68 -95 69 -85 68 -87 64 -94 60 -93 57 -85 55 -80 51 -78 55 -77 62 -70 61 -65 59 -60 55 -56 52 -60 50 -66 50 -64 47 -60 46 -66 44 -70 43 -74 40 -76 35 -81 31 -80 26 -82 28 -84 30 -90 29 -97 27 -97 22 -94 18 -90 21 -87 21 -88 16 -83 15 -83 10 -79 9 -77 8 -80 7 -85 10 -88 13 -95 16 -105 20 -110 25 -113 31 -109 23 -115 29 -117 32 -121 35 -124 40 -124 48 -130 54 -138 59 -150 60 -158 57 -164 55 -158 59 -165 62 -162 65
-77.4 8.6 -75.5 10.7 -72 12.2 -71 11 -68 11 -62 10.5 -57 6 -51 4 -50 0 -44 -2.5 -35 -6 -35 -9 -39 -14 -39 -18 -42 -23 -48 -26 -49 -29 -53 -33 -57 -35 -57 -38 -62 -39 -65 -42 -66 -46 -69 -51 -65 -55 -72 -54 -75 -50 -74 -44 -73 -37 -71 -30 -70 -19 -76 -14 -81 -6 -80 -3 -80 .5 -78 2.5 -77.3 5 -77.8 7.5
-73 78 -60 82 -35 83.5 -20 80 -20 73 -25 70 -40 65 -43 60 -50 63 -53 68 -58 75
-6 35.8 10 37 11 34 20 31 25 32 32 31 35 25 37 20 39.5 15 43 11.5 51 11.8 46 3 40 -3 39 -8 40.5 -14 35 -20 35.5 -24 32 -28 27 -34 19 -34.5 15 -27 12 -17 13.5 -9 9 -1 9.5 4 4 6.3 -4 5.2 -8 4.4 -13 8.5 -17 14.7 -16 21 -13 27.5 -9.5 31
49 -12 50 -16 47 -25 44 -25 44 -17
-9 43 -9 37 -5.5 36 0 39 3 42 7 43.7 10 44 12.5 41.5 16 38 18.3 40 14 42.5 12.5 45 16 43 19.5 41 21.5 37 24 38 23.5 40.5 27 40.5 26.5 37.5 30 36.3 36 36.5 34.5 31.5 32.6 30 35 28 39 21 43 13 45 12.8 52 16 59.5 22 56.5 26 51 24.5 48 30 52 27.5 57 26.5 61.5 25 67 25 70 21 73 17 76.5 8.5 80 13 81 16 87 21.5 91 22.5 94 17 98 15 98.5 9 103.5 1.3 103 6 100.5 13.3 105 9 109 12 106 19 110 21 117 23.5 121.5 29 119 35 122 37 118 39 122 40.5 125 39.5 126.5 35 129 35.5 127.5 39.5 132 43 140 48 141 53 136 54.5 143 59 155 59.5 163 62 157 57 156.5 51 162 56 170 60 180 65 180 69 160 70 140 73 113 74 104 77.5 80 73 70 73 68 68.5 55 68.5 44 66 41 64 35 69 26 71 15 68.5 5 62 5.5 59 8 58 11 59 13 55.5 16.5 57 18.5 61 22 65.7 25 65 21.5 61 30 60 23.5 59 21 55 14 54 10.5 57.5 8.3 57 8.5 54 4.5 52.5 1.5 50.5 -4.5 48.5 -1.2 46 -1.8 43.4
-5.5 50 1.5 51.2 0 53.5 -2 56 -2 57.7 -5 58.6 -5.5 56 -3 54 -4.7 52
-10 52 -6.3 52.3 -6 55 -8.5 55
-24 65.5 -18 66.2 -14 65 -19 63.4
130 31.5 135 33.7 140.5 35.5 141.5 41 145 43.5 141.7 45.3 140 41 137 37 131 34
95.5 5.5 104 -2 105.5 -6 101 -2.5
105.3 -6.2 114.5 -7.5 114 -8.6 106 -7.3
109 1.5 117 7 119 5 116 -4 110.5 -3
119.5 -5 120 1 125 1.5 121 -1 123 -5
131 -1 141 -2.6 147.5 -6 150.5 -10.5 143 -9 138 -8 133 -4
120.5 18.5 122 18.3 124 12.5 126 7 122 7.5 120 14
114 -22 122 -18 129 -15 136 -12 136 -15.5 140.5 -17.5 142.5 -11 146 -19 153 -25.5 153 -31 150 -37.5 144 -38.5 138.5 -35 131 -31.5 124 -33 115.5 -34.3 113.5 -26
144.7 -41 148.2 -41 147 -43.6
173 -34.5 178.5 -37.7 175 -41.5 174 -39
172.7 -40.6 174 -41.7 168.5 -46.6 166.5 -46
-85 22 -80 23.1 -74.2 20.2 -77.5 19.9
-74.5 18.4 -73 19.9 -68.5 18.6
80 9.7 81.8 7 80.3 6
-80 73.7 -68 70 -62 66.5 -66 62 -75 64.5 -73 68 -88 71
-117 73 -102 73 -102 69 -116 69.5
-90 76.5 -78 76.5 -62 82.5 -90 82
-180 -78 -150 -77 -110 -74 -75 -73 -58 -63.5 -62 -74 -35 -78 -10 -71 40 -69 90 -66 140 -66.5 170 -72 165 -78 180 -78 180 -90 -180 -90
~47 46 53 46.5 53 41 54 37 49.5 37.5 49.5 41
~28 43 31 46.5 38 47 41.5 42 36 41.5 31 41.2
~-92 47 -84 46.5 -83 43 -87.5 42`;
const COL = '-77.4 8.6 -75.5 10.7 -72 12.2 -71.4 11.2 -72.9 9.2 -72.4 7.4 -70 7 -67.5 6.2 -67.3 2.8 -69.8 1.7 -69.5 -1 -70 -4.2 -72.5 -2.4 -75.3 0 -77.5 .5 -78.9 1.6 -77.1 3.9 -77.3 5 -77.8 7.5';

/** Marcas por capa. La posición solo evita que se tapen: no son direcciones. */
function places(/** @type {Portfolio} */ p) {
  const c = p.copy;
  /** @type {[string,string,[string,string,string][]][]} */
  const L = [
    ['quien', c.aboutTitle, [
      [p.profile.name, 'yo', `<p><b>${esc(p.profile.roleFull)}</b></p><p>${esc(p.profile.lead)}</p><ul>${p.facts.map(f => `<li><b>${esc(f.k)}:</b> ${esc(f.v)}</li>`).join('')}${p.numbers.map(f => `<li><b>${esc(f.value)}</b> ${esc(f.label)}</li>`).join('')}</ul>`],
      [c.waysTitle, 'nota', ul(p.waysOfWorking)], [c.leadershipTitle, 'nota', ul(p.leadership)],
      [c.stackTitle, 'nota', p.stackGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</p>`).join('')],
      [c.hobbiesTitle, 'nota', ul(p.hobbies)],
      [c.contactTitle, 'nota', `<p>${esc(c.contactHeading)} ${esc(c.contactBody)}</p><p>${ext(p.links.linkedin, 'LinkedIn')} · ${ext(p.links.github, 'GitHub')}</p>`]]],
    ['casos', c.casesTitle, p.cases.map(x => [x.name, 'foto', `<p><b>${esc(x.meta)}</b></p>${shotImg(x.media)}<p>${esc(x.description)}</p><p>${esc(x.stack.join(', '))}</p>${x.link ? `<p>${ext(x.link.href, x.link.label)}</p>` : ''}`])],
    ['tray', c.experienceTitle, p.experience.map(x => [x.org, 'casa', `<p>${esc(x.period)}</p>${ul(x.roles)}`])],
    ['proy', c.projectsTitle, p.projects.map(x => [x.short, 'pin', `<p><b>${esc(x.title)}</b></p><p>${esc(x.note)}</p><p><a href="${projectUrl(x)}">Ver el caso completo</a></p>`])],
  ];
  let n = 0;
  return L.map(([k, l, xs]) => ({ k, l, xs: xs.map(([t, i, h]) => { const a = n * 2.399963, r = 0.012 + 0.0195 * Math.sqrt(n++); return { t, i, h, la: 6.2442 + Math.sin(a) * r, lo: -75.5812 + Math.cos(a) * r * 1.35 }; }) }));
}

const CSS = `<style>
/* GENERADA desde src/data/portfolio.mjs. */
*{box-sizing:border-box}body{--fsr:14px;--fsb:150px;margin:0;height:100vh;height:100dvh;overflow:hidden;background:#ece9d8;font:11px/1.35 Tahoma,Arial,sans-serif;color:#000;display:flex;flex-direction:column}button,input,select{font:inherit;color:#000}
.tt{height:28px;background:linear-gradient(#0a5bea,#3f97ff 9%,#0a56e4 40%,#0650d6 88%,#003fae);color:#fff;display:flex;gap:8px;align-items:center;padding:0 8px;font:700 13px "Trebuchet MS",Tahoma,sans-serif;flex:none;text-shadow:1px 1px #0006}.tt h1{font:inherit;margin:0;flex:1}.tt a{color:#fff;font:11px Tahoma}.tt svg{width:18px;height:18px}
.mb{display:flex;padding:1px 4px;flex:none;border-bottom:1px solid #aca899}.mn{position:relative}.mn>button{border:0;background:none;padding:4px 8px}.mn>button:hover,.mn>button[aria-expanded=true]{background:#316ac5;color:#fff}.dd{position:absolute;left:0;top:100%;z-index:30;background:#fff;border:1px solid #aca899;box-shadow:2px 2px 3px #0005;padding:2px;min-width:190px}.dd button{display:block;width:100%;border:0;background:none;text-align:left;padding:5px 20px;white-space:nowrap}.dd button:hover,.dd button:focus{background:#316ac5;color:#fff;outline:0}
main{flex:1;min-height:0;display:grid;grid-template-columns:258px minmax(0,1fr)}.nl main{grid-template-columns:minmax(0,1fr)}.nl .sb{display:none}
.sb{display:flex;flex-direction:column;gap:5px;padding:5px;min-height:0;border-right:1px solid #aca899}.p{border:1px solid #919b9c;background:#fff;display:flex;flex-direction:column;min-height:0}.p>h2{margin:0;font:700 11px/19px Tahoma,sans-serif;background:linear-gradient(#fefefe,#dcd8c5);border-bottom:1px solid #aca899;padding:0 7px}.p.fx{flex:1}.sc{overflow:auto;padding:5px;flex:1}
.lg{font:700 19px "Catull","Book Antiqua",Georgia,serif;padding:4px 8px 2px;letter-spacing:-.5px}.lg small{font:14px Arial,sans-serif;color:#666;letter-spacing:0}.tb{display:flex;gap:1px;padding:0 5px;border-bottom:1px solid #919b9c}.tb button{border:1px solid #919b9c;border-bottom:0;border-radius:3px 3px 0 0;background:#ece9d8;padding:3px 8px;margin-bottom:-1px;flex:1;white-space:nowrap}.tb button[aria-selected=true]{background:#fff;border-top:2px solid #e68b2c}
form.f{display:flex;flex-wrap:wrap;gap:4px;padding:7px}form.f input,form.f select{flex:1;min-width:0;border:1px solid #7f9db9;height:23px;padding:0 5px;background:#fff}form.f small{flex:1 0 100%;color:#555}.go{border:1px solid #003c74;border-radius:3px;background:linear-gradient(#fff,#d8d0c4);padding:0 9px;height:23px}#fr{padding:0 8px 7px;max-height:130px;overflow:auto;line-height:1.45}#fr button{border:0;background:none;color:#00c;text-decoration:underline;padding:2px 0;display:block;text-align:left}
.tr{list-style:none;margin:0;padding:0 0 0 14px}.sc>.tr{padding:0}.tr li>label,.tr li>div{display:flex;align-items:center;gap:4px;padding:1px 0}.tr input{margin:1px 3px}.tr button{border:0;background:none;padding:2px 3px;text-align:left;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tr button:hover{text-decoration:underline}.tr button.on{background:#316ac5;color:#fff}.tr .ex{flex:none;width:13px;height:13px;border:1px solid #7f9db9;background:#fff;padding:0;font:10px/9px Tahoma;text-align:center}.tr svg{width:14px;height:14px;flex:none}
.vw{position:relative;display:flex;flex-direction:column;min-height:0;background:#000}#gl{flex:1;min-height:0;position:relative;overflow:hidden}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#cv.gb{cursor:grabbing}#cv.rl{cursor:crosshair}#cp{position:absolute;right:14px;top:12px;width:58px;height:58px;border:0;background:none;padding:0}#cp svg{width:100%;height:100%}
#bl{position:absolute;z-index:5;width:310px;max-width:calc(100% - 16px);background:#fff;border-radius:12px;box-shadow:0 4px 16px #000a;padding:12px 14px;font:12px/1.45 Arial,sans-serif}#bl::after{content:"";position:absolute;left:var(--t,50%);bottom:-15px;border:8px solid transparent;border-top-color:#fff;transform:translateX(-50%)}#bl h3{margin:0 18px 6px 0;font-size:15px}#bl .in{max-height:250px;overflow:auto}#bl p{margin:5px 0}#bl ul{padding-left:17px;margin:5px 0}#bl img{max-width:100%;height:auto}#bl .phones{display:flex;gap:5px}#bl .phones img{width:31%}#bx{position:absolute;right:8px;top:7px;width:19px;height:19px;border:0;border-radius:50%;background:#ddd;padding:0;font:700 12px/1 Arial}
.nv{flex:none;background:linear-gradient(#5a5f66,#2b2e33);border-top:1px solid #8b9098;display:flex;gap:12px;align-items:center;padding:6px 12px;color:#dfe3e8;justify-content:center;flex-wrap:wrap}.nv button{background:linear-gradient(#8a9099,#4a4f57);border:1px solid #1b1d20;color:#fff;border-radius:4px;height:26px;min-width:28px;padding:0 8px;box-shadow:inset 0 1px #fff5}.nv button:active,.nv button[aria-pressed=true]{background:#e68b2c;color:#000}.pad{display:grid;grid-template:repeat(3,17px)/repeat(3,22px);gap:1px}.pad button{min-width:0;height:17px;padding:0;font-size:9px;line-height:1}.nv label{display:flex;align-items:center;gap:6px}.nv input[type=range]{width:150px;accent-color:#e68b2c}
.st{flex:none;display:flex;gap:16px;background:#1a1c1f;color:#e8eaee;padding:3px 10px;white-space:nowrap;overflow:hidden}.st span{min-width:0;overflow:hidden;text-overflow:ellipsis}.st span:last-child{margin-left:auto}
#ru{position:absolute;left:12px;top:12px;background:#ece9d8;border:1px solid #0831d9;border-radius:6px 6px 0 0;width:225px;z-index:4}#ru h3{margin:0;background:#0a56e4;color:#fff;font:700 11px/20px Tahoma;padding:0 8px;border-radius:5px 5px 0 0}#ru div{padding:8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}#rv{font-size:16px;font-weight:700;flex:1 0 100%}
.d{position:fixed;z-index:50;left:50%;top:22%;transform:translateX(-50%);width:390px;max-width:94vw;background:#ece9d8;border:2px solid #0831d9;border-radius:8px 8px 0 0;padding:14px;line-height:1.55}.d h2{margin:0 0 6px;font-size:14px}
:focus-visible{outline:2px solid #e68b2c;outline-offset:1px}
@media (max-width:760px){body{--fsb:12px;height:auto;overflow:auto}main{display:flex;flex-direction:column-reverse}.vw{height:calc(100dvh - 64px);min-height:470px}.sb{border:0}.p.fx{max-height:330px}.nv{gap:7px;padding:6px}.nv input[type=range]{width:88px}.nv button{height:32px}.pad{grid-template:repeat(3,22px)/repeat(3,28px)}.pad button{height:22px}.st span:nth-child(2){display:none}.tr button{padding:6px 3px}.tt a+a{display:none}.mn:nth-child(n+3) .dd{left:auto;right:-30px}.dd button{padding:9px 16px}#bl .in{max-height:190px}form.f input,form.f select,.go{height:32px}}
</style>`;

const JS = String.raw`
(function(){var $=K.$,el=K.el,D=JSON.parse($('#dat').textContent),cv=$('#cv'),X=cv.getContext('2d'),RD=Math.PI/180,W=0,H=0,cam={la:12,lo:-62,alt:14000,h:0},HOME={la:6.2442,lo:-75.5812},low=document.createElement('canvas'),lx=low.getContext('2d'),opt={quien:1,casos:1,tray:1,proy:1,mios:1,costa:1,reja:0,relieve:1,estr:1},P=[],mine=K.mem('marcas',[]),ruler=null,RP=[],sel=null,fly=0,fine,TW=1440,TH=720,tex,MP=900,med,tour=0;
function parse(s){var n=s.trim().split(/\s+/).map(Number),o=[];for(var i=0;i<n.length;i+=2)o.push([n[i],n[i+1]]);return o}
var LAND=D.land.split('\n').map(function(l){return {w:l[0]==='~',p:parse(l.replace('~',''))}}),COL=parse(D.col);
/* Ruido propio, suave y repetible. */
function rnd(x,y){var n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967296}
function ns(x,y){var a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);var p=rnd(a,b),q=rnd(a+1,b),r=rnd(a,b+1),s=rnd(a+1,b+1);return p+(q-p)*u+(r-p)*v+(p-q-r+s)*u*v}
function fb(x,y){return ns(x,y)*.55+ns(x*2.1+9,y*2.1)*.28+ns(x*4.3,y*4.3+5)*.17}
function world(){var c=document.createElement('canvas');c.width=TW;c.height=TH;var x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,TW,TH);LAND.forEach(function(l){x.fillStyle=l.w?'#000':'#fff';x.beginPath();l.p.forEach(function(q,i){var a=(q[0]+180)*TW/360,b=(90-q[1])*TH/180;i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath();x.fill()});x.filter='blur(2px)';x.drawImage(c,0,0);var m=x.getImageData(0,0,TW,TH).data;tex=new Uint8ClampedArray(TW*TH*3);
 for(var j=0;j<TH;j++){var la=90-j*180/TH,al=Math.abs(la);for(var i=0;i<TW;i++){var k=j*TW+i,lo=i*360/TW-180,n=fb(i/22+50,j/22),n2=fb(i/7,j/7+30),g=m[k*4]/255+(n2-.5)*.5,r,G,b;
  if(g<.5){var s=Math.max(0,(g-.12)*2.200);r=8+s*28+n*10;G=22+s*62+n*14;b=62+s*62+n*22;if(al>74){r=200;G=215;b=226}}
  else{var ic=al>66&&(la<0||lo>-75&&lo<-15)||al>78,de=Math.max(0,1-Math.abs(al-24)/11)*(lo>-20&&lo<75||lo>112&&lo<145||lo<-100?1:.15),tr=Math.max(0,1-al/20),tu=Math.max(0,(al-52)/16);r=78+n*46;G=92+n*38;b=48+n*22;r+=(196+n*30-r)*Math.min(1,de*1.200);G+=(166+n*26-G)*Math.min(1,de*1.200);b+=(112+n*20-b)*Math.min(1,de*1.200);r+=(34+n*34-r)*tr*(1-de);G+=(66+n*40-G)*tr*(1-de);b+=(28+n*14-b)*tr*(1-de);r+=(118-r)*tu*.8;G+=(116-G)*tu*.8;b+=(98-b)*tu*.8;if(ic||n2*8+al>74){r=G=226+n*26;b=240}var t=(n2-.5)*56;r+=t;G+=t;b+=t}
  tex[k*3]=r;tex[k*3+1]=G;tex[k*3+2]=b}}}
/* Valle de Aburrá: esquema propio, 0,5 grados de lado. */
var MS=.5;function valley(){med=new Uint8ClampedArray(MP*MP*3);function hg(a,b){return fb(a*34+3,b*34+7)}for(var j=0;j<MP;j++)for(var i=0;i<MP;i++){var dy=.25-j/MP*MS,dx=i/MP*MS-.25,ax=dy*.42+Math.sin(dy*23)*.008+.006,d=dx-ax,wd=.040*Math.exp(-dy*dy/.021)+.006,u=Math.abs(d)/wd,h=hg(dx,dy),sl=(hg(dx+.0022,dy-.0022)-h)*16,k=(j*MP+i)*3,n=rnd(i,j),r,g,b,hi=Math.min(1,Math.max(0,(Math.abs(d)-wd)/.09));
  r=58+hi*8+h*34;g=84-hi*14+h*42;b=42+hi*4+h*18;var s=sl*40*(.4+hi);r+=s;g+=s;b+=s*.8;var ur=1-Math.min(1,Math.max(0,(u-.7-(h-.5)*1.700)/.5));if(ur>0){var gx=(i*.94+j*.34)%9,gy=(j*.94-i*.34+900)%7,st=gx<1.300||gy<1.200,q=rnd((i*.94+j*.34)/9|0,(j*.94-i*.34+900)/7|0),R=st?112:138+q*54,G=st?110:112+q*40+(q>.85?-16:0),B=st?108:94+q*36;if(q<.09&&!st){R=70;G=98;B=52}R+=n*16-8;G+=n*16-8;B+=n*16-8;r+=(R-r)*ur;g+=(G-g)*ur;b+=(B-b)*ur}var rv=Math.abs(d-.001);if(rv<.0011){r=96;g=94;b=72}else if(rv<.0021&&ur>.3){r=172;g=168;b=158}med[k]=r;med[k+1]=g;med[k+2]=b}}
function rad(){return Math.min(H,W*1.150)*.43*Math.pow(14000/cam.alt,1)*(cam.alt>3000?1:1)}
function basis(){var a=cam.la*RD,o=cam.lo*RD,sa=Math.sin(a),ca=Math.cos(a),so=Math.sin(o),co=Math.cos(o),h=cam.h*RD,ch=Math.cos(h),sh=Math.sin(h);var F=[ca*co,ca*so,sa],E=[-so,co,0],N=[-sa*co,-sa*so,ca];return {F:F,R:[0,1,2].map(function(i){return E[i]*ch+N[i]*sh}),U:[0,1,2].map(function(i){return N[i]*ch-E[i]*sh})}}
function vec(la,lo){var a=la*RD,o=lo*RD,c=Math.cos(a);return [c*Math.cos(o),c*Math.sin(o),Math.sin(a)]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function proj(la,lo,B,R){var v=vec(la,lo);return [W/2+dot(v,B.R)*R,H/2-dot(v,B.U)*R,dot(v,B.F)>0]}
function unproj(x,y){var B=basis(),R=rad(),a=(x-W/2)/R,b=(H/2-y)/R,q=1-a*a-b*b;if(q<0)return null;q=Math.sqrt(q);var v=[0,1,2].map(function(i){return B.F[i]*q+B.R[i]*a+B.U[i]*b});return [Math.asin(Math.max(-1,Math.min(1,v[2])))/RD,Math.atan2(v[1],v[0])/RD]}
function globe(q){var w=Math.max(2,Math.round(W/q)),h=Math.max(2,Math.round(H/q)),R=rad()/q,B=basis(),I,d,i,j,near=cam.alt<900;if(low.width!==w||low.height!==h){low.width=w;low.height=h}I=lx.createImageData(w,h);d=I.data;var fa=Math.min(1,Math.max(0,(700-cam.alt)/500)),re=opt.relieve,ds=Math.min(60,1500/cam.alt);
 for(j=0;j<h;j++){var b=(h/2-j)/R;for(i=0;i<w;i++){var a=(i-w/2)/R,t=1-a*a-b*b,k=(j*w+i)*4;if(t<0){var gl=Math.max(0,1+t*(R>w?40:9));if(gl>0){d[k]=70*gl*gl;d[k+1]=130*gl*gl;d[k+2]=235*gl*gl;d[k+3]=255*gl*gl}continue}t=Math.sqrt(t);var vx=B.F[0]*t+B.R[0]*a+B.U[0]*b,vy=B.F[1]*t+B.R[1]*a+B.U[1]*b,vz=B.F[2]*t+B.R[2]*a+B.U[2]*b,la=Math.asin(vz>1?1:vz<-1?-1:vz)/RD,lo=Math.atan2(vy,vx)/RD;
  var fx=(lo+180)*TW/360-.5,fy=(90-la)*TH/180-.5,x0=Math.floor(fx),y0=Math.floor(fy),u=fx-x0,v=fy-y0,x1=(x0+1+TW)%TW;x0=(x0+TW)%TW;y0=y0<0?0:y0>TH-2?TH-2:y0;var p=(y0*TW+x0)*3,p1=(y0*TW+x1)*3,p2=p+TW*3,p3=p1+TW*3,c0=(1-u)*(1-v),c1=u*(1-v),c2=(1-u)*v,c3=u*v,r=tex[p]*c0+tex[p1]*c1+tex[p2]*c2+tex[p3]*c3,g=tex[p+1]*c0+tex[p1+1]*c1+tex[p2+1]*c2+tex[p3+1]*c3,z=tex[p+2]*c0+tex[p1+2]*c1+tex[p2+2]*c2+tex[p3+2]*c3;
  if(fa>0){var land=z<r+30,n=(fb(lo*9,la*9)-.5)*(land?64:16)*fa+(cam.alt<250?(ns(lo*70,la*70)-.5)*(land?40:8)*fa:0);r+=n;g+=n;z+=n*.8;
   var mx=(lo+75.5812+MS/2)/MS,my=(6.2442+MS/2-la)/MS;if(mx>0&&mx<.998&&my>0&&my<.998){var e=Math.min(mx,my,1-mx,1-my)*7,f=(e>1?1:e)*fa,qx=mx*(MP-1),qy=my*(MP-1),X0=qx|0,Y0=qy|0,U=qx-X0,V=qy-Y0,m=(Y0*MP+X0)*3,m2=m+MP*3,C0=(1-U)*(1-V),C1=U*(1-V),C2=(1-U)*V,C3=U*V;r+=(med[m]*C0+med[m+3]*C1+med[m2]*C2+med[m2+3]*C3-r)*f;g+=(med[m+1]*C0+med[m+4]*C1+med[m2+1]*C2+med[m2+4]*C3-g)*f;z+=(med[m+2]*C0+med[m+5]*C1+med[m2+2]*C2+med[m2+5]*C3-z)*f}}
  var s=near?1:(.42+.62*t)*(re?1:.96),hz=near?0:Math.pow(1-t,3)*.75;if(!re){var y=(r+g+z)/3;r=r*.55+y*.45;g=g*.55+y*.45;z=z*.55+y*.45}d[k]=r*s*(1-hz)+120*hz;d[k+1]=g*s*(1-hz)+170*hz;d[k+2]=z*s*(1-hz)+245*hz;d[k+3]=255}}
 lx.putImageData(I,0,0)}
function line(pts,B,R,c,w,close){X.strokeStyle=c;X.lineWidth=w;X.beginPath();var on=0,L=close?pts.concat([pts[0]]):pts,i,k;for(i=0;i<L.length-1;i++){var a=L[i],b=L[i+1],n=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/4));for(k=i?1:0;k<=n;k++){var q=proj(a[1]+(b[1]-a[1])*k/n,a[0]+(b[0]-a[0])*k/n,B,R);if(!q[2]){on=0;continue}on?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]);on=1}}X.stroke()}
function label(t,x,y,b){X.font=(b?'700 13px':'11px')+' Arial,sans-serif';X.lineWidth=3;X.strokeStyle='#000c';X.strokeText(t,x,y);X.fillStyle='#fff';X.fillText(t,x,y)}
var IC={foto:'#3b8de0',casa:'#4db848',nota:'#fff',yo:'#e33',pin:'#ffd83c',mia:'#ff8ad0'};
function pin(x,y,i){X.save();X.translate(x,y);X.strokeStyle='#000';X.lineWidth=1;X.beginPath();X.moveTo(0,0);X.lineTo(5,-15);X.stroke();X.beginPath();X.arc(6,-19,6.500,0,7);X.fillStyle=IC[i]||'#ffd83c';X.fill();X.stroke();X.fillStyle='#fff9';X.beginPath();X.arc(4,-21,2,0,7);X.fill();X.restore()}
var SH=[];function draw(q){var r=cv.getBoundingClientRect();if(W!==(r.width|0)||H!==(r.height|0)){W=cv.width=r.width|0;H=cv.height=r.height|0}if(W<4||H<4)return;globe(q||1);var B=basis(),R=rad(),i;X.fillStyle='#000';X.fillRect(0,0,W,H);if(opt.estr&&cam.alt>2500)for(i=0;i<240;i++){var o=((rnd(i,1)*3-cam.lo/120)%1+1)%1;X.fillStyle='rgba(255,255,255,'+(.25+rnd(i,3)*.7)+')';X.fillRect(o*W,rnd(i,2)*H,rnd(i,4)>.9?2:1,1)}X.imageSmoothingEnabled=true;X.drawImage(low,0,0,W,H);
 if(opt.reja){for(i=-180;i<180;i+=15)line([[i,-85],[i,85]],B,R,'#ffffff55',1);for(i=-75;i<=75;i+=15)line([[-180,i],[-90,i],[0,i],[90,i],[180,i]],B,R,i?'#ffffff55':'#ffe14daa',1)}
 if(opt.costa&&cam.alt>180){LAND.forEach(function(l){line(l.p,B,R,'#ffffff40',1,1)});line(COL,B,R,'#ffe14d',cam.alt<6000?2:1.300,1)}
 SH=[];var all=marks(),far=cam.alt>120,hm=proj(HOME.la,HOME.lo,B,R);if(far){if(hm[2]){var n=all.filter(function(m){return m.k!=='mios'}).length;pin(hm[0],hm[1],'yo');label('Medellín, Colombia'+(n?' ('+n+' lugares)':''),hm[0]+16,hm[1]-15,1);SH.push([hm[0]+5,hm[1]-18,null])}}
 all.forEach(function(m){if(far&&m.k!=='mios')return;var p=proj(m.la,m.lo,B,R);if(!p[2]||p[0]<-60||p[0]>W+60||p[1]<-20||p[1]>H+40)return;pin(p[0],p[1],m.i);label(m.t,p[0]+15,p[1]-15,m===sel);SH.push([p[0]+5,p[1]-18,m])});
 if(RP.length){var g=RP.length>1?gc(RP[0],RP[1]):RP;line(g.map(function(z){return [z[1],z[0]]}),B,R,'#ff4',2.500);RP.forEach(function(z){var p=proj(z[0],z[1],B,R);if(p[2]){X.fillStyle='#f00';X.beginPath();X.arc(p[0],p[1],4,0,7);X.fill()}})}
 var sb=Math.pow(10,Math.floor(Math.log10(6371/R*130))),px;[5,2,1].some(function(m){if(m*sb*R/6371<150){sb*=m;return 1}});px=sb*R/6371;X.fillStyle='#fff';X.fillRect(14,H-16,px,2);X.fillRect(14,H-21,1,7);X.fillRect(14+px,H-21,1,7);label(fmt(sb),18,H-23);X.font='11px Arial';X.fillStyle='#fffb';X.textAlign='right';X.fillText('Dibujo propio, no es imagen satelital',W-10,H-10);X.textAlign='left';
 $('#cp g').setAttribute('transform','rotate('+cam.h+' 30 30)');$('#eh').textContent='Altura del ojo '+fmt(cam.alt);$('#zm').value=1000-(Math.log(cam.alt/4)/Math.log(25000/4))*1000;if(sel)bal()}
function fmt(k){return k<1?Math.round(k*1000)+' m':(k<10?k.toFixed(1).replace('.',','):Math.round(k).toLocaleString('es-CO'))+' km'}
function soon(q){cancelAnimationFrame(soon.r);soon.r=requestAnimationFrame(function(){draw(q)});clearTimeout(fine);if(q>1)fine=setTimeout(function(){draw(1)},180)}
function dms(v,a,b){var x=Math.abs(v),d=x|0,m=(x-d)*60|0,s=((x-d)*60-m)*60;return d+'°'+('0'+m).slice(-2)+"'"+('0'+s.toFixed(0)).slice(-2)+'" '+(v<0?b:a)}
function ptr(p){$('#pt').textContent=p?'Puntero '+dms(p[0],'N','S')+'  '+dms(p[1],'E','O'):'Puntero: espacio exterior'}
function gc(a,b){var u=vec(a[0],a[1]),v=vec(b[0],b[1]),w=Math.acos(Math.max(-1,Math.min(1,dot(u,v)))),o=[],i;if(w<1e-6)return [a,b];for(i=0;i<=40;i++){var s=Math.sin((1-i/40)*w)/Math.sin(w),t=Math.sin(i/40*w)/Math.sin(w),q=[0,1,2].map(function(k){return u[k]*s+v[k]*t});o.push([Math.asin(q[2])/RD,Math.atan2(q[1],q[0])/RD])}return o}
function dist(a,b){return Math.acos(Math.max(-1,Math.min(1,dot(vec(a[0],a[1]),vec(b[0],b[1])))))*6371}
/* Vuelo: círculo máximo, con salto si el destino está lejos. */
function go(la,lo,alt,cb){cancelAnimationFrame(fly);var a=[cam.la,cam.lo],b=[la,lo],A=cam.alt,h=cam.h,d=dist(a,b),path=gc(a,b),hump=Math.max(0,Math.log(Math.max(1,d*1.400/Math.max(A,alt)))),T=Math.min(4200,1300+Math.abs(Math.log(A/alt))*330+hump*500),t0=0;if(matchMedia('(prefers-reduced-motion:reduce)').matches)T=1;h=((h+180)%360+360)%360-180;$('#sm').textContent='Transmisión ||';
 fly=requestAnimationFrame(function f(ts){t0=t0||ts;var t=Math.min(1,(ts-t0)/T),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,i=e*(path.length-1),k=Math.min(path.length-2,i|0),g=path[k],n=path[k+1],u=i-k,dl=n[1]-g[1];if(dl>180)dl-=360;if(dl<-180)dl+=360;cam.la=g[0]+(n[0]-g[0])*u;cam.lo=g[1]+dl*u;cam.alt=Math.min(25000,Math.exp(Math.log(A)+(Math.log(alt)-Math.log(A))*e+Math.sin(Math.PI*e)*hump));cam.h=h*(1-e);$('#sm').textContent='Transmisión '+'||||||||||'.slice(0,2+e*8|0)+' '+(e*100|0)+'%';if(t<1){draw(3);fly=requestAnimationFrame(f)}else{cam.la=la;cam.lo=lo;cam.alt=alt;draw(1);cb&&cb()}})}
function marks(){var o=[];D.pl.forEach(function(g){if(opt[g.k])g.xs.forEach(function(m){if(!m.off){m.k=g.k;o.push(m)}})});if(opt.mios)mine.forEach(function(m){m.k='mios';m.i='mia';o.push(m)});return o}
function pick(m){sel=null;$('#bl').hidden=true;K.$$('.tr button.on').forEach(function(b){b.classList.remove('on')});if(m._b)m._b.classList.add('on');m.off=0;if(m._c)m._c.checked=true;opt[m.k]=1;go(m.la+.012,m.lo,11,function(){show(m)})}
function show(m){sel=m;var b=$('#bi');b.textContent='';b.appendChild(el('h3',0,m.t));if(m.h){var d=el('div');d.innerHTML=m.h;b.appendChild(d)}else{b.appendChild(el('p',0,dms(m.la,'N','S')+', '+dms(m.lo,'E','O')));var x=el('button','go','Quitar esta marca');x.type='button';x.onclick=function(){mine=mine.filter(function(q){return q!==m});keep();hide();tree();draw()};b.appendChild(x)}$('#bl').hidden=false;$('#bi').scrollTop=0;draw(1)}
function hide(){sel=null;$('#bl').hidden=true;draw(1)}
function bal(){var p=proj(sel.la,sel.lo,basis(),rad()),b=$('#bl'),w=b.offsetWidth,h=b.offsetHeight;if(!p[2]||p[0]<0||p[0]>W||p[1]<0||p[1]>H){b.hidden=true;sel=null;return}var x=Math.max(8,Math.min(W-w-8,p[0]+5-w/2));b.style.left=x+'px';b.style.top=Math.max(6,p[1]-h-42)+'px';b.style.setProperty('--t',Math.max(16,Math.min(w-16,p[0]+5-x))+'px')}
function keep(){K.mem('marcas',null,mine.map(function(m){return {t:m.t,la:m.la,lo:m.lo}}))}
/* Lugares y capas */
function tree(){var u=$('#pl');u.textContent='';D.pl.concat([{k:'mios',l:'Mis lugares',xs:mine}]).forEach(function(g){var li=el('li'),r=el('div'),x=el('button','ex',g.open?'-':'+'),c=el('input'),b=el('button',0,g.l+' ('+g.xs.length+')'),s=el('ul','tr');x.type=b.type='button';x.setAttribute('aria-label','Abrir '+g.l);c.type='checkbox';c.checked=!!opt[g.k];c.setAttribute('aria-label','Mostrar '+g.l);c.onchange=function(){opt[g.k]=c.checked;draw();msgS(g.l+(c.checked?' visible':' oculta'))};s.hidden=!g.open;x.onclick=b.onclick=function(){g.open=s.hidden;s.hidden=!s.hidden;x.textContent=s.hidden?'+':'-'};r.appendChild(x);r.appendChild(c);r.appendChild(b);li.appendChild(r);g.xs.forEach(function(m){m.k=g.k;var l=el('li'),d=el('div'),q=el('input'),n=el('button',0,m.t);q.type='checkbox';q.checked=!m.off;q.setAttribute('aria-label','Mostrar '+m.t);q.onchange=function(){m.off=!q.checked;draw();msgS(m.t+(q.checked?' visible':' oculto'))};n.type='button';n.onclick=function(){pick(m)};m._b=n;m._c=q;d.appendChild(q);d.appendChild(n);l.appendChild(d);s.appendChild(l)});if(!g.xs.length)s.appendChild(el('li',0,'Vacío. Usa Añadir, Marca de posición.'));li.appendChild(s);u.appendChild(li)})}
function msgS(t){$('#sm').textContent=t}
[['costa','Costas y fronteras'],['reja','Rejilla de coordenadas'],['relieve','Color y relieve'],['estr','Estrellas']].forEach(function(o){var l=el('li'),a=el('label'),c=el('input');c.type='checkbox';c.checked=!!opt[o[0]];c.onchange=function(){opt[o[0]]=c.checked;draw();msgS(o[1]+(c.checked?': sí':': no'))};a.appendChild(c);a.appendChild(document.createTextNode(o[1]));l.appendChild(a);$('#ly').appendChild(l)});
/* Búsqueda */
var mode='fly',HINT={fly:'Ej.: Medellín, LearUp, o 6.24, -75.58',loc:'Ej.: salud, React, pagos, 3D',dir:'Desde el centro de la pantalla hasta Medellín'};
function tab(m){mode=m;K.$$('[data-tab]').forEach(function(b){b.setAttribute('aria-selected',b.dataset.tab===m)});$('#fh').textContent=HINT[m];$('#fq').value=m==='fly'?'Medellín, Colombia':m==='loc'?'salud':'Donde estás mirando';$('#fq').readOnly=m==='dir';$('#fr').textContent=''}
function all(){return [].concat.apply([],D.pl.map(function(g){return g.xs})).concat(mine)}
$('#ff').addEventListener('submit',function(e){e.preventDefault();var v=$('#fq').value.trim(),q=K.norm(v),r=$('#fr'),m;r.textContent='';hideB();
 if(mode==='dir'){var c=[cam.la,cam.lo],d=dist(c,[HOME.la,HOME.lo]);RP=[c,[HOME.la,HOME.lo]];['1. Abre el portátil.','2. Conéctate a la llamada. Trabaja en remoto.','3. Has llegado.','Distancia en línea recta: '+fmt(d)+'. Distancia real: un enlace.'].forEach(function(t){r.appendChild(el('div',0,t))});return go((c[0]+HOME.la)/2,(c[1]+HOME.lo)/2,Math.max(300,Math.min(20000,d*1.700)))}
 if(mode==='loc'){var L=all().filter(function(m){return q&&K.norm(m.t+' '+(m.h||'').replace(/<[^>]+>/g,' ')).indexOf(q)>=0}).slice(0,10);r.appendChild(el('div',0,L.length?L.length+' resultados cerca de Medellín':'Nada con esa palabra. Prueba React, salud o pagos.'));L.forEach(function(m){var b=el('button',0,m.t);b.type='button';b.onclick=function(){pick(m)};r.appendChild(b)});if(L.length)go(HOME.la,HOME.lo,34);return}
 if(m=/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/.exec(v)){if(Math.abs(m[1])>90||Math.abs(m[2])>180)return r.appendChild(el('div',0,'Eso queda fuera del planeta.'));return go(+m[1],+m[2],300)}
 if(/casa/.test(q))return casa();if(/colombia$/.test(q)&&!/medell/.test(q))return go(4,-73.5,2300);if(!q||/medell/.test(q))return go(HOME.la,HOME.lo,34);if(/luna|marte/.test(q))return r.appendChild(el('div',0,'Todavía no. Por ahora solo hay un planeta.'));var a=all().filter(function(x){return K.norm(x.t).indexOf(q)>=0})[0];if(a)return pick(a);r.appendChild(el('div',0,'No encontramos «'+v+'». Este globo solo conoce Medellín, los lugares del panel y las coordenadas.'))});
function hideB(){sel=null;$('#bl').hidden=true;tour=0;$('[data-a=tour].tq').setAttribute('aria-pressed',false)}
function casa(){hideB();go(HOME.la-.03,HOME.lo-.02,4.2,function(){dlg('Buscar mi casa','Lo primero que hizo todo el mundo en 2005. Y ahí estaba: un borrón gris donde creías reconocer el techo del vecino.\nEste globo no sabe dónde vives, y no lo va a preguntar.')})}
function dlg(t,x){var d=$('#dlg');d.textContent='';d.appendChild(el('h2',0,t));if(typeof x==='string')x.split('\n').forEach(function(l){d.appendChild(el('p',0,l))});else d.appendChild(x);var b=el('button','go','Aceptar');b.type='button';b.onclick=function(){d.hidden=true};d.appendChild(b);d.hidden=false;b.focus()}
/* Regla */
function rul(){ruler=!ruler;RP=[];$('#ru').hidden=!ruler;cv.classList.toggle('rl',!!ruler);K.$$('.rq').forEach(function(b){b.setAttribute('aria-pressed',!!ruler)});meas();draw()}
function meas(){var u=$('#un').value,d=RP.length>1?dist(RP[0],RP[1]):0;$('#rv').textContent=RP.length<2?(RP.length?'Marca el segundo punto':'Marca dos puntos'):u==='km'?fmt(d):u==='mi'?(d*.621371).toLocaleString('es-CO',{maximumFractionDigits:1})+' millas':(d/.1046).toLocaleString('es-CO',{maximumFractionDigits:0})+' canchas de fútbol'}
$('#un').onchange=function(){meas();draw()};
/* Gestos */
var pt={},mvd=0,pd=0;function xy(e){var r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function turn(dx,dy){var R=rad(),h=cam.h*RD,x=dx*Math.cos(h)-dy*Math.sin(h),y=dx*Math.sin(h)+dy*Math.cos(h),k=Math.max(R,Math.min(W,H)*.32);cam.la=Math.max(-88,Math.min(88,cam.la+y/k/RD));cam.lo-=x/k/RD/Math.max(.2,Math.cos(cam.la*RD));cam.lo=((cam.lo+540)%360)-180}
cv.addEventListener('pointerdown',function(e){cancelAnimationFrame(fly);pt[e.pointerId]=xy(e);mvd=0;pd=0;try{cv.setPointerCapture(e.pointerId)}catch(x){}cv.classList.add('gb')});
cv.addEventListener('pointermove',function(e){var p=xy(e),o=pt[e.pointerId],k=Object.keys(pt);ptr(unproj(p[0],p[1]));if(!o)return;if(k.length>1){pt[e.pointerId]=p;var a=pt[k[0]],b=pt[k[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(pd/d);pd=d;mvd=9;return}mvd+=Math.abs(p[0]-o[0])+Math.abs(p[1]-o[1]);if(mvd>3){turn(p[0]-o[0],p[1]-o[1]);soon(2)}pt[e.pointerId]=p});
cv.addEventListener('pointerup',function(e){delete pt[e.pointerId];cv.classList.remove('gb');if(mvd>4)return;var p=xy(e),q=unproj(p[0],p[1]);if(ruler){if(!q)return;if(RP.length>1)RP=[];RP.push(q);meas();return draw()}for(var i=SH.length-1;i>=0;i--)if(Math.hypot(SH[i][0]-p[0],SH[i][1]-p[1])<16){hideB();return SH[i][2]?show(SH[i][2]):go(HOME.la,HOME.lo,34)}if(sel)hide()});cv.addEventListener('pointercancel',function(e){delete pt[e.pointerId]});
cv.addEventListener('dblclick',function(e){var p=xy(e),q=unproj(p[0],p[1]);if(q&&!ruler)go(q[0],q[1],Math.max(4,cam.alt*.35))});
function zoom(f){cam.alt=Math.max(4,Math.min(25000,cam.alt*f));soon(2)}cv.addEventListener('wheel',function(e){e.preventDefault();cancelAnimationFrame(fly);zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.006))},{passive:false});
cv.addEventListener('keydown',function(e){var m={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(m){e.preventDefault();turn(m[0],m[1]);soon(2)}if(e.key==='+')zoom(.7);if(e.key==='-')zoom(1.4)});
$('#zm').oninput=function(){cam.alt=4*Math.pow(25000/4,1-this.value/1000);soon(2)};
/* Recorrido */
function step(L,i){if(!tour)return;if(i>=L.length){tour=0;$('.tq').setAttribute('aria-pressed',false);return go(HOME.la,HOME.lo,34)}var m=L[i];sel=null;$('#bl').hidden=true;go(m.la+.012,m.lo,11,function(){if(!tour)return;show(m);tour=setTimeout(function(){step(L,i+1)},4200)})}
var act={tour:function(){if(tour){clearTimeout(tour);hideB();return draw()}tour=1;$('.tq').setAttribute('aria-pressed',true);msgS('Recorrido: '+marks().length+' paradas');step(marks(),0)},rule:rul,casa:casa,med:function(){hideB();go(HOME.la,HOME.lo,34)},esp:function(){hideB();go(12,-62,14000)},'in':function(){zoom(.6)},out:function(){zoom(1.7)},n:function(){turn(0,70);soon(2)},s:function(){turn(0,-70);soon(2)},e:function(){turn(-70,0);soon(2)},o:function(){turn(70,0);soon(2)},rl:function(){cam.h-=15;soon(2)},rr:function(){cam.h+=15;soon(2)},north:function(){cam.h=0;draw();msgS('Norte arriba')},
 side:function(){document.body.classList.toggle('nl');draw()},add:function(){var t='Marca '+(mine.length+1);mine.push({t:t,la:cam.la,lo:cam.lo});keep();D.mo=1;tree();draw();show(mine[mine.length-1])},clr:function(){RP=[];meas();draw();msgS('Regla borrada')},copy:function(){var t=cam.la.toFixed(5)+', '+cam.lo.toFixed(5);if(navigator.clipboard)navigator.clipboard.writeText(t);msgS('Copiado: '+t)},save:function(){var a=el('a');draw();a.download='tierra.png';a.href=cv.toDataURL('image/png');a.click();msgS('Imagen guardada como tierra.png')},about:function(){var d=el('div');d.innerHTML=$('#ab').innerHTML;dlg('Acerca de Google Earth',d)},close:hide};
function menus(){K.$$('[data-m]').forEach(function(b){b.setAttribute('aria-expanded',false);b.nextElementSibling.hidden=true})}
K.on('m',function(b){var o=b.getAttribute('aria-expanded')==='true';menus();if(!o){b.setAttribute('aria-expanded',true);b.nextElementSibling.hidden=false}});document.addEventListener('click',function(e){if(!e.target.closest('.mn'))menus()});document.addEventListener('keydown',function(e){if(e.key==='Escape'){menus();$('#dlg').hidden=true;hideB()}});
K.on('a',function(b,v){menus();act[v](b)});K.on('tab',function(b,v){tab(v)});addEventListener('resize',function(){draw()});
mine=Array.isArray(mine)?mine.filter(function(m){return m&&isFinite(m.la)&&isFinite(m.lo)}).map(function(m){return {t:String(m.t),la:+m.la,lo:+m.lo}}):[];D.pl[1].open=true;world();valley();tab('fly');tree();draw();ptr([cam.la,cam.lo]);msgS('Transmisión |||||||||| 100%');
})();`;

/** @type {[string,[string,string][]][]} */
const MENUS = [['Archivo', [['save', 'Guardar imagen...'], ['copy', 'Copiar coordenadas del centro']]], ['Ver', [['side', 'Barra lateral'], ['esp', 'Ver desde el espacio'], ['med', 'Volar a Medellín'], ['north', 'Norte arriba']]], ['Herramientas', [['rule', 'Regla'], ['tour', 'Reproducir recorrido'], ['casa', 'Buscar mi casa']]], ['Añadir', [['add', 'Marca de posición']]], ['Ayuda', [['about', 'Acerca de Google Earth']]]];

function render(/** @type {Portfolio} */ p) {
  return `${CSS}
<header class="tt"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f5fc4" stroke="#0a2a66"/><path d="M2 9c6-5 12 1 19-4M1 14c7-5 13 2 22-3M3 18c6-4 11 1 18-2" fill="none" stroke="#fff" stroke-width="2.200"/></svg><h1>Google Earth</h1><a href="/versions/">Versiones</a><a href="/">Inicio</a></header>
<nav class="mb" aria-label="Menús">${MENUS.map(([n, it]) => `<div class="mn"><button type="button" data-m aria-expanded="false" aria-haspopup="true">${n}</button><div class="dd" hidden>${it.map(([a, l]) => `<button type="button" data-a="${a}">${l}</button>`).join('')}</div></div>`).join('')}</nav>
<main><div class="sb"><section class="p" aria-label="Buscar"><h2>Buscar</h2><div class="tb" role="tablist" style="padding-top:5px"><button type="button" role="tab" data-tab="fly">Volar a</button><button type="button" role="tab" data-tab="loc">Local</button><button type="button" role="tab" data-tab="dir">Cómo llegar</button></div><form class="f" id="ff"><input type="text" id="fq" aria-label="Buscar en el globo" autocomplete="off"><button class="go">Ir</button><small id="fh"></small></form><div id="fr" aria-live="polite"></div></section>
<section class="p fx" aria-label="Lugares"><h2>Lugares</h2><div class="sc"><ul class="tr" id="pl"></ul></div></section><section class="p" aria-label="Capas"><h2>Capas</h2><div class="sc"><ul class="tr" id="ly"></ul></div></section></div>
<div class="vw"><div id="gl"><canvas id="cv" tabindex="0" aria-label="Globo terráqueo. Arrastra para girar, rueda o + y - para acercar"></canvas><button type="button" id="cp" data-a="north" aria-label="Brújula: poner el norte arriba"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="#0006" stroke="#fff" stroke-width="3"/><g><path d="M30 8l6 20H24z" fill="#e33"/><path d="M30 52l6-20H24z" fill="#fff"/><text x="30" y="26" font-family="Arial" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">N</text></g></svg></button>
<div id="ru" hidden><h3>Regla</h3><div><span id="rv"></span><select id="un" aria-label="Unidad"><option value="km">Kilómetros</option><option value="mi">Millas</option><option value="ca">Canchas de fútbol</option></select><button type="button" class="go" data-a="clr">Borrar</button><button type="button" class="go" data-a="rule">Cerrar</button></div></div>
<div id="bl" hidden role="dialog" aria-label="Lugar"><button type="button" id="bx" data-a="close" aria-label="Cerrar">&#215;</button><div class="in" id="bi"></div></div></div>
<div class="nv" role="group" aria-label="Navegación"><button type="button" data-a="rl" aria-label="Girar a la izquierda">&#8634;</button><div class="pad"><span></span><button type="button" data-a="n" aria-label="Norte">&#9650;</button><span></span><button type="button" data-a="o" aria-label="Oeste">&#9664;</button><button type="button" data-a="med" aria-label="Centrar en Medellín">&#9679;</button><button type="button" data-a="e" aria-label="Este">&#9654;</button><span></span><button type="button" data-a="s" aria-label="Sur">&#9660;</button><span></span></div><button type="button" data-a="rr" aria-label="Girar a la derecha">&#8635;</button><label><button type="button" data-a="out" aria-label="Alejar">&#8722;</button><input type="range" id="zm" min="0" max="1000" value="100" aria-label="Acercamiento"><button type="button" data-a="in" aria-label="Acercar">+</button></label><button type="button" data-a="rule" class="rq" aria-pressed="false">Regla</button><button type="button" data-a="tour" class="tq" aria-pressed="false">Recorrido</button><button type="button" data-a="casa">Buscar mi casa</button></div>
<div class="st"><span id="pt"></span><span id="sm" role="status"></span><span id="eh"></span></div></div></main>
<div class="d" id="dlg" role="dialog" aria-label="Aviso" hidden></div>
<template id="ab"><p>Recreación de la primera versión de Google Earth, del 28 de junio de 2005. Venía de EarthViewer, el programa de Keyhole, empresa que Google compró en octubre de 2004.</p><p>El mapa está dibujado a mano y con ruido matemático: las costas son aproximadas y el Valle de Aburrá es un esquema. Las marcas se reparten para que no se tapen; <b>no son direcciones</b>.</p><p>Recreación sin relación con la marca. <a href="/versions/">Todas las versiones</a> · <a href="/">ivansantander.com</a></p></template>
<script type="application/json" id="dat">${JSON.stringify({ land: LAND, col: COL, pl: places(p) }).replace(/</g, '\\u003c')}</script>${kit('google-earth-2005')}<script>${JS}</script>`;
}

/** @type {import('../portfolio.types.d.ts').VersionRenderer} */
export default { slug: 'google-earth-2005', title: 'Google Earth (2005) — Iván Santander', render };
