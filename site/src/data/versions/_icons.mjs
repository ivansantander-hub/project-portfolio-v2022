// @ts-check
/**
 * Iconos de los escritorios, dibujados aquí y no con emojis: un emoji de 2023 en
 * Windows 95 rompe la ilusión. Un solo juego de formas y varias paletas:
 * `pixel` (bordes duros), `mono` (blanco y negro), `amiga` (4 colores),
 * `gloss` (degradados de los 2000) y `flat` (sin contorno, 2015 en adelante).
 */

/** @typedef {{k:string,sw:number,y:string,Y:string,w:string,g:string,G:string,b:string,B:string,r:string,n:string,t:string,o:string,s:string,crisp?:boolean,defs?:string}} Palette */

const grad = (/** @type {string} */ id, /** @type {string} */ a, /** @type {string} */ b) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

/** @type {Record<string, Palette>} */
export const PALETTES = {
  pixel: { k: '#000', sw: 1, y: '#ffe97f', Y: '#d8b040', w: '#fff', g: '#c0c0c0', G: '#808080', b: '#1084d0', B: '#000080', r: '#e02020', n: '#00a030', t: '#008080', o: '#f08020', s: '#f0c090', crisp: true },
  mono: { k: '#000', sw: 1.4, y: '#fff', Y: '#ccc', w: '#fff', g: '#ddd', G: '#555', b: '#bbb', B: '#444', r: '#888', n: '#aaa', t: '#fff', o: '#999', s: '#fff', crisp: true },
  amiga: { k: '#002', sw: 1.6, y: '#fff', Y: '#f80', w: '#fff', g: '#fff', G: '#002', b: '#05a', B: '#002', r: '#f80', n: '#f80', t: '#05a', o: '#f80', s: '#fff', crisp: true },
  gloss: {
    k: '#4a5a70', sw: 0.8, y: 'url(#gy)', Y: 'url(#gY)', w: 'url(#gw)', g: 'url(#gg)', G: '#76828f', b: 'url(#gb)', B: '#1c4f9c', r: 'url(#gr)', n: 'url(#gn)', t: 'url(#gt)', o: 'url(#go)', s: 'url(#gs)',
    defs: grad('gy', '#fff3b8', '#f2c44c') + grad('gY', '#f3cf69', '#cf972a') + grad('gw', '#fff', '#dfe8f2') + grad('gg', '#f6f8fa', '#b4bec9') + grad('gb', '#8cc7ff', '#1f6fd0') + grad('gr', '#ff9a86', '#cc2a1a') + grad('gn', '#b6ec84', '#3a9a22') + grad('gt', '#7cc4f4', '#144e96') + grad('go', '#ffcf86', '#e47a12') + grad('gs', '#fbdcb6', '#e0a872'),
  },
  flat: { k: '#8593a6', sw: 0.7, y: '#ffd35c', Y: '#e6a417', w: '#fbfcfe', g: '#cfd8e3', G: '#7b8794', b: '#2b88d8', B: '#0f4c8a', r: '#e2483d', n: '#36a852', t: '#1b6ec2', o: '#f58a1f', s: '#f4c9a0' },
};

const S = 'class="o"';
const L = 'fill="none" stroke="$G" stroke-width="1.3"';

/** Las formas, en una rejilla de 32. `$x` es un color de la paleta. */
const SHAPES = {
  folder: `<path d="M3 8h9l3 3h14v16H3z" fill="$Y" ${S}/><path d="M3 13h26v14H3z" fill="$y" ${S}/>`,
  drawer: `<path d="M3 9h26v16H3z" fill="$w" ${S}/><path d="M6 12h20v5H6zM6 18h20v5H6z" fill="$o" ${S}/><path d="M14 14.5h4M14 20.5h4" ${L}/>`,
  doc: `<path d="M7 3h13l6 6v20H7z" fill="$w" ${S}/><path d="M20 3v6h6z" fill="$g" ${S}/><path d="M10 13h13M10 17h13M10 21h13M10 25h8" ${L}/>`,
  note: `<path d="M6 5h20v24H6z" fill="$w" ${S}/><path d="M6 5h20v5H6z" fill="$b" ${S}/><path d="M9 14h14M9 18h14M9 22h14M9 26h9" ${L}/>`,
  pc: `<path d="M4 4h24v17H4z" fill="$g" ${S}/><path d="M7 7h18v11H7z" fill="$t" ${S}/><path d="M12 21h8v2h-8z" fill="$G"/><path d="M3 23h26v5H3z" fill="$g" ${S}/><path d="M20 25.5h6" ${L}/>`,
  web: `<circle cx="16" cy="16" r="12" fill="$b" ${S}/><path d="M9 8c4-2 6 1 4 4s-6 2-7 5-2-6 3-9zM19 14c3-2 7 0 7 3s-3 8-5 7-4-8-2-10z" fill="$n"/><path d="M4 16h24M16 4v24" fill="none" stroke="$w" stroke-width=".8" opacity=".6"/>`,
  ie: `<circle cx="16" cy="17" r="9.5" fill="none" stroke="$b" stroke-width="4.5"/><path d="M8 17h17" stroke="$b" stroke-width="4"/><path d="M19 21h9v3h-9z" fill="$bg"/><path d="M4 25C1 19 17 3 28 5c2 2-1 6-3 8" fill="none" stroke="$y" stroke-width="2.4"/>`,
  mail: `<path d="M3 8h26v17H3z" fill="$w" ${S}/><path d="M3 8l13 10L29 8M3 25l10-9M29 25l-10-9" ${L}/>`,
  user: `<circle cx="16" cy="10" r="6" fill="$s" ${S}/><path d="M5 29c0-8 5-11 11-11s11 3 11 11z" fill="$b" ${S}/>`,
  chat: `<circle cx="21" cy="11" r="5" fill="$b" ${S}/><path d="M13 28c0-7 4-10 8-10s8 3 8 10z" fill="$b" ${S}/><circle cx="11" cy="10" r="5.5" fill="$n" ${S}/><path d="M2 28c0-8 4-11 9-11s9 3 9 11z" fill="$n" ${S}/>`,
  term: `<path d="M3 5h26v22H3z" fill="#14161a" stroke="$g" stroke-width="1.5"/><path d="M7 11l4 4-4 4M13 20h7" fill="none" stroke="#fff" stroke-width="2"/>`,
  trash: `<path d="M8 10h16l-2 19H10z" fill="$g" ${S}/><path d="M13 4h6v3h7v3H6V7h7z" fill="$g" ${S}/><path d="M13 14v11M16 14v11M19 14v11" ${L}/>`,
  mine: `<path d="M16 4v24M4 16h24M8 8l16 16M24 8L8 24" stroke="#222" stroke-width="2"/><circle cx="16" cy="16" r="8" fill="#222"/><path d="M12 12h3v3h-3z" fill="#fff"/>`,
  paint: `<path d="M16 5C8 5 3 10 3 16s5 10 11 10c3 0 2-3 3-4s5 0 8-1 4-3 4-6c0-6-5-10-13-10z" fill="$s" ${S}/><circle cx="10" cy="12" r="2.2" fill="$r"/><circle cx="17" cy="9.500" r="2.2" fill="$b"/><circle cx="24" cy="13" r="2.2" fill="$n"/><circle cx="9" cy="19" r="2.2" fill="$Y"/>`,
  gear: `<circle cx="16" cy="16" r="11" fill="none" stroke="$G" stroke-width="4" stroke-dasharray="4.4 4.24"/><circle cx="16" cy="16" r="9.500" fill="$g" ${S}/><circle cx="16" cy="16" r="4" fill="$w" ${S}/>`,
  pic: `<path d="M3 5h26v22H3z" fill="$w" ${S}/><path d="M6 8h20v16H6z" fill="$b"/><path d="M6 24v-4l6-6 5 5 3-3 6 6v2z" fill="$n"/><circle cx="21" cy="12" r="2.500" fill="$y"/>`,
  disk: `<path d="M3 11h26v12H3z" fill="$g" ${S}/><path d="M6 18h4v2H6z" fill="$n"/><path d="M14 19h12M14 15h12" ${L}/>`,
  floppy: `<path d="M4 4h22l2 2v22H4z" fill="$b" ${S}/><path d="M9 4h13v8H9z" fill="$g" ${S}/><path d="M17 5.500h3v5h-3z" fill="$G"/><path d="M8 16h16v12H8z" fill="$w" ${S}/>`,
  help: `<circle cx="16" cy="16" r="12" fill="$b" ${S}/><path d="M12 13c0-6 9-5 8 0-.5 2.500-4 3-4 6" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M14.600 22h3v3h-3z" fill="#fff"/>`,
  info: `<circle cx="16" cy="16" r="12" fill="$w" ${S}/><path d="M14.500 8h3v3h-3zM13 13h4.500v9H20v2h-7v-2h1.500v-7H13z" fill="$B"/>`,
  net: `<path d="M3 5h13v10H3zM16 17h13v10H16z" fill="$g" ${S}/><path d="M5 7h9v6H5zM18 19h9v6h-9z" fill="$t" ${S}/><path d="M9 15v7h7" fill="none" stroke="$Y" stroke-width="2"/>`,
  power: `<circle cx="16" cy="16" r="12" fill="$r" ${S}/><path d="M11.500 11a7 7 0 1 0 9 0M16 8v8" fill="none" stroke="#fff" stroke-width="2.4"/>`,
  find: `<circle cx="13" cy="13" r="8.500" fill="$w" stroke="$G" stroke-width="2.4"/><path d="M19.500 19.500L28 28" stroke="$G" stroke-width="4"/>`,
  star: `<path d="M16 3l4 9 9 .8-7 6.200 2.200 9.200L16 23.300 7.800 28.200 10 19l-7-6.200 9-.8z" fill="$y" ${S}/>`,
  play: `<circle cx="16" cy="16" r="12" fill="$o" ${S}/><path d="M12.500 9.500v13l10-6.500z" fill="#fff"/>`,
  sticky: `<path d="M5 5h22v16l-6 6H5z" fill="$y" ${S}/><path d="M21 27v-6h6z" fill="$Y" ${S}/><path d="M9 11h14M9 15h14M9 19h8" ${L}/>`,
  cards: `<path d="M10 4h18v16H10z" fill="$g" ${S}/><path d="M7 8h18v16H7z" fill="$g" ${S}/><path d="M4 12h18v16H4z" fill="$w" ${S}/><path d="M7 16h12M7 20h12M7 24h7" ${L}/>`,
  ball: `<circle cx="16" cy="16" r="12" fill="#fff" ${S}/><path d="M16 4a12 12 0 0 1 8 3l-4 6-4-1zM8 7l5 5-3 6-6-2a12 12 0 0 1 4-9zM16 12l4 1 2 7-6 2zM28 16a12 12 0 0 1-3 8l-3-4zM10 18l6 4-1 6a12 12 0 0 1-8-4z" fill="#e02020"/>`,
  defrag: `<path d="M4 6h24v20H4z" fill="$w" ${S}/><path d="M6 8h5v4H6zM12 8h5v4h-5zM6 14h5v4H6z" fill="$b"/><path d="M18 8h5v4h-5zM12 14h5v4h-5z" fill="$r"/><path d="M18 14h5v4h-5zM6 20h5v4H6z" fill="$n"/>`,
  store: `<path d="M5 11h22l-1.500 17h-19z" fill="$b" ${S}/><path d="M11 13V8a5 5 0 0 1 10 0v5" fill="none" stroke="$B" stroke-width="2"/>`,
  talk: `<path d="M3 5h26v16H15l-6 7v-7H3z" fill="$w" ${S}/><path d="M8 11h16M8 15h11" ${L}/>`,
};

/** El sprite con todos los iconos en la paleta pedida (va una vez por página). */
export function sprite(/** @type {string} */ style) {
  const p = PALETTES[style];
  const color = (/** @type {string} */ s) => s.replace(/\$bg/g, 'none').replace(/\$([a-zA-Z])/g, (_, c) => /** @type {any} */ (p)[c]);
  const syms = Object.entries(SHAPES).map(([n, d]) =>
    `<symbol id="i-${n}" viewBox="0 0 32 32">${color(d)}</symbol>`).join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${p.defs || ''}</defs><style>.o{stroke:${p.k};stroke-width:${p.sw}}${p.crisp ? '.i{shape-rendering:crispEdges}' : ''}</style>${syms}</svg>`;
}

export const icon = (/** @type {string} */ n, cls = '') =>
  `<svg class="i ${cls}" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-${n}"/></svg>`;
