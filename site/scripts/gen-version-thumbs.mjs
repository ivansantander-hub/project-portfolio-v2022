/**
 * gen-version-thumbs.mjs — miniaturas de la portada /versions/ (y del juego).
 *
 *   npm run thumbs                 todas
 *   npm run thumbs -- windows-xp   solo las indicadas
 *
 * Fotografía cada versión de `dist/` (hay que construir antes) y la guarda en
 * `public/img/versions/<slug>.jpg`, 640×400. Las imágenes van versionadas: el
 * build de Railway no tiene navegador. CHROMIUM_PATH permite usar uno ya instalado.
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { versions } from '../src/data/versions/index.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(join(root, '..', 'package.json'))('@playwright/test');
const only = process.argv.slice(2);
const list = versions.filter(v => !only.length || only.includes(v.slug));
const out = join(root, 'public', 'img', 'versions');
mkdirSync(out, { recursive: true });

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer((req, res) => {
  let f = join(root, 'dist', decodeURIComponent(req.url.split('?')[0]));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { res.statusCode = 404; return res.end(); }
  res.setHeader('content-type', TYPES[extname(f)] || 'application/octet-stream');
  res.end(readFileSync(f));
}).listen(0);
await new Promise(r => server.once('listening', r));

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--enable-unsafe-swiftshader'] /* WebGL sin tarjeta gráfica */ });
const queue = [...list];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let v; (v = queue.shift());) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await page.goto(`http://localhost:${server.address().port}/versions/${v.slug}/`);
    await page.waitForTimeout(1500);
    await sharp(await page.screenshot()).resize(640, 400).jpeg({ quality: 74, mozjpeg: true }).toFile(join(out, `${v.slug}.jpg`));
    await page.close();
  }
}));
await browser.close();
server.close();
console.log(`[thumbs] ${list.length} miniatura(s) en public/img/versions/`);
