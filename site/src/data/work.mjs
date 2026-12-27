// @ts-check
/**
 * work.mjs — los casos de `src/content/work/<slug>.es.md` convertidos en un arreglo.
 *
 * Es la única puerta entre los `.md` y `/versions/`: `portfolio.projects` y el texto
 * completo que abre cada versión salen de aquí. Añadir un `.md` añade el proyecto en
 * las 119 versiones, sin tocar ningún renderizador.
 */
import { closeSync, existsSync, openSync, readFileSync, readSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const here = dirname(fileURLToPath(import.meta.url));
/* El build copia `src/data` a `.build/data` y mini-astro lo carga desde allí. */
const workDir = [join(here, '../content/work'), join(here, '../../src/content/work')].find(existsSync) || '';
const publicDir = join(here, '../../public');

/** Ancho y alto de una imagen de `public/`, leídos de su cabecera (WebP, PNG o SVG). */
function size(/** @type {string} */ src) {
  const f = join(publicDir, src.split('?')[0]);
  if (!existsSync(f)) throw new Error(`work.mjs: no existe la imagen ${src}`);
  const b = Buffer.alloc(1024), fd = openSync(f, 'r');
  readSync(fd, b, 0, 1024, 0);
  closeSync(fd);
  const k = b.toString('latin1', 12, 16);
  if (k === 'VP8X') return { w: b.readUIntLE(24, 3) + 1, h: b.readUIntLE(27, 3) + 1 };
  if (k === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return { w: (n & 0x3fff) + 1, h: ((n >> 14) & 0x3fff) + 1 }; }
  if (k === 'IHDR') return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  const m = b.toString('utf8').match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/);
  return m ? { w: Math.round(+m[1]), h: Math.round(+m[2]) } : { w: 1600, h: 900 };
}

/** @type {import('./portfolio.types.d.ts').Work[]} */
export const works = readdirSync(workDir)
  .filter(f => f.endsWith('.es.md'))
  .map(f => {
    const { data: d, content } = matter(readFileSync(join(workDir, f), 'utf8').replace(/\r\n?/g, '\n'));
    const media = d.media || {};
    const img = (/** @type {any} */ g) => ({ src: String(g.src), alt: String(g.alt || d.title), caption: String(g.caption || ''), ...size(g.src) });
    const images = [
      ...(media.image ? [img({ src: media.image, alt: media.alt })] : []),
      ...(d.gallery || []).map(img),
      ...(!media.image && media.poster ? [img({ src: media.poster, alt: media.alt })] : []),
    ];
    if (!images.length) throw new Error(`work.mjs: ${f} no tiene ninguna imagen (media.image, media.poster o gallery).`);
    return {
      slug: f.slice(0, -6),
      order: Number(d.order),
      short: String(d.project || d.title),
      title: String(d.title),
      note: String(d.role),
      headline: String(d.headline || ''),
      domain: String(d.domain || ''),
      period: String(d.period || ''),
      summary: d.summary || [],
      metrics: d.metrics || [],
      points: d.points || [],
      stack: d.stack || [],
      tags: d.tags || [],
      links: d.links || [],
      video: media.video ? { src: String(media.video), poster: String(media.poster || ''), alt: String(media.alt || d.title) } : null,
      images,
      body: content,
    };
  })
  .sort((a, b) => a.order - b.order);
