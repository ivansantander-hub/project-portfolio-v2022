/**
 * check-version.mjs — revisa una o varias versiones sin construir el sitio.
 *
 *   node scripts/check-version.mjs windows-xp google-1998
 *   node scripts/check-version.mjs --all
 *   node scripts/check-version.mjs --shots=/ruta/carpeta windows-xp   (guarda capturas)
 *
 * Pulsa TODOS los controles (botones, enlaces «#», casillas, campos, y cualquier
 * cosa con cursor de mano) y falla si alguno no produce ningún efecto. También
 * revisa errores de consola, enlaces internos, desborde a lo ancho y emojis.
 * CHROMIUM_PATH permite usar un navegador ya instalado.
 */
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { portfolio } from '../src/data/portfolio.mjs';
import { lectorData, route, seal } from '../src/data/versions/_lector.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(join(root, '..', 'package.json'))('@playwright/test');
const args = process.argv.slice(2);
const shots = (args.find(a => a.startsWith('--shots=')) || '').slice(8);
const dir = join(root, 'src/data/versions');
const all = readdirSync(dir).filter(f => /^[a-z].*\.mjs$/.test(f) && f !== 'index.mjs').map(f => f.slice(0, -4));
const slugs = args.includes('--all') ? all : args.filter(a => !a.startsWith('--'));
if (shots) mkdirSync(shots, { recursive: true });

const pages = new Map();
const byslug = {};
for (const s of slugs) {
  const m = (await import(`../src/data/versions/${s}.mjs`)).default;
  if (m.slug !== s) throw new Error(`${s}: el slug del renderizador es "${m.slug}"`);
  byslug[s] = [];
  for (const p of m.pages ? m.pages(route(portfolio)) : [{ path: '', title: m.title, body: m.render(route(portfolio)) }]) {
    const url = `/versions/${s}/${p.path ? p.path + '/' : ''}`;
    byslug[s].push(url);
    pages.set(url, `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${p.title}</title></head><body>${seal(s, p.body, m.lector)}</body></html>`);
  }
}
/* Rutas del sitio que existen fuera de las versiones revisadas. */
const work = new Set(readdirSync(join(root, 'src/content/work')).map(f => f.replace(/\.(es|en)\.md$/, '')));
const known = u => {
  const x = u.split(/[?#]/)[0];
  if (pages.has(x) || ['/', '/en/', '/trabajo/', '/sobre-mi/', '/en/work/', '/en/about/', '/versions/', '/juego/', '/v1/'].includes(x)) return true;
  const w = x.match(/^\/(?:trabajo|en\/work)\/([\w-]+)\/$/);
  if (w) return work.has(w[1]);
  const v = x.match(/^\/versions\/([\w-]+)\/(?:[\w-]+\/)?$/);
  if (v) return all.includes(v[1]) && !byslug[v[1]];
  return existsSync(join(root, 'public', x)) && statSync(join(root, 'public', x)).isFile();
};
const TYPES = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf' };
const server = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (pages.has(u)) { r.setHeader('content-type', 'text/html'); return r.end(pages.get(u)); }
  const f = join(root, 'public', u);
  if (existsSync(f) && statSync(f).isFile()) { r.setHeader('content-type', TYPES[extname(f)] || 'text/plain'); return r.end(readFileSync(f)); }
  if (known(u)) { r.setHeader('content-type', 'text/html'); return r.end('<title>ok</title>'); }
  r.statusCode = 404; r.end();
}).listen(0);
await new Promise(r => server.once('listening', r));
const base = `http://localhost:${server.address().port}`;

/** Se instala antes que la página: cuenta los efectos que no se ven en el DOM. */
const spy = () => {
  const w = /** @type {any} */ (window);
  w.__fx = 0;
  const hit = (o, k) => { if (!o || !o[k]) return; const f = o[k]; o[k] = function (...a) { w.__fx++; return f.apply(this, a); }; };
  for (const c of ['OscillatorNode', 'AudioBufferSourceNode', 'AudioScheduledSourceNode']) hit(w[c] && w[c].prototype, 'start');
  hit(w.AudioContext && w.AudioContext.prototype, 'suspend'); hit(w.AudioContext && w.AudioContext.prototype, 'resume'); hit(w.AudioContext && w.AudioContext.prototype, 'close');
  hit(w.Storage.prototype, 'setItem'); hit(w.Element.prototype, 'scrollIntoView'); hit(w.Element.prototype, 'requestFullscreen');
  w.speechSynthesis && (w.SpeechSynthesis.prototype.speak = () => { w.__fx++; }, w.SpeechSynthesis.prototype.cancel = () => { w.__fx++; });
  const inside = u => { try { const x = new URL(String(u), location.href); return /^(blob|data):$/.test(x.protocol) || x.origin === location.origin && /^\/versions\//.test(x.pathname); } catch { return true; } };
  w.__out = [];
  w.open = u => { w.__fx++; if (!inside(u)) w.__out.push(String(u)); return null; }; w.print = () => { w.__fx++; };
  w.alert = w.prompt = w.confirm = () => { w.__dialog = true; w.__fx++; return null; };
  if (navigator.clipboard) navigator.clipboard.writeText = () => { w.__fx++; return Promise.resolve(); };
  if (w.navigation) w.navigation.addEventListener('navigate', e => { w.__fx++; if (!inside(e.destination.url)) w.__out.push(e.destination.url); if (e.cancelable && !e.destination.sameDocument) e.preventDefault(); });
};

/** Prueba los controles de la página; devuelve los que no hacen nada. */
const probe = async only => {
  const w = /** @type {any} */ (window);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const SEL = 'button,summary,[role=button],[role=tab],[role=menuitem],[role=option],a[href^="#"],a:not([href]),input,select,textarea';
  const list = () => {
    const out = [...document.querySelectorAll(SEL)];
    for (const e of document.querySelectorAll('body *')) {
      if (e.closest(SEL + ',a[href],label') || e.closest('svg') && e.tagName !== 'svg') continue;
      if (getComputedStyle(e).cursor === 'pointer' && getComputedStyle(e.parentElement).cursor !== 'pointer') out.push(e);
    }
    return out.filter(e => e.id !== 'fs' && !e.disabled && e.type !== 'hidden' && !e.readOnly && e.tagName !== 'TEXTAREA' && !e.closest('[inert],template'));
  };
  const noisy = new Set();
  const seen = [];
  const mo = new MutationObserver(ms => ms.forEach(m => seen.push(m.target)));
  mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
  await wait(only ? 700 : 1300);
  seen.forEach(t => noisy.add(t)); seen.length = 0;
  const canv = () => [...document.querySelectorAll('canvas')].map(c => { try { return c.toDataURL().length + ':' + c.toDataURL().slice(-60); } catch { return ''; } }).join();
  const c0 = canv(); await wait(120); const live = canv() !== c0;
  const state = () => [scrollY, document.activeElement && document.activeElement.tagName + (document.activeElement.id || ''), [...document.querySelectorAll('input,select,textarea')].map(i => i.type === 'checkbox' || i.type === 'radio' ? i.checked : i.value).join('|'), location.href, live ? '' : canv()].join('~');
  const act = async e => {
    seen.length = 0; const f0 = w.__fx;
    const t = e.tagName, ty = e.type;
    let s0 = state();
    if (t === 'TEXTAREA' || t === 'INPUT' && !/^(checkbox|radio|button|submit|range|color|image|reset|file|number|date|time)$/.test(ty)) {
      e.focus(); e.value = (e.value || '') + 'a'; s0 = state();
      e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true }));
      for (const k of ['keydown', 'keyup']) e.dispatchEvent(new KeyboardEvent(k, { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true, cancelable: true }));
      if (e.form && t === 'INPUT') e.form.requestSubmit();
    } else if (t === 'SELECT') { e.selectedIndex = (e.selectedIndex + 1) % Math.max(1, e.options.length); s0 = state(); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
    else if (/^(range|number|color|date|time)$/.test(ty || '')) { if (ty === 'color') e.value = '#123456'; else try { e.stepUp(); if (e.value === e.max) e.stepDown(3); } catch {} s0 = state(); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
    else {
      for (const k of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) e.dispatchEvent(new (k[0] === 'p' ? PointerEvent : MouseEvent)(k, { bubbles: true, cancelable: true, button: 0, pointerId: 1, detail: 1, clientX: e.getBoundingClientRect().x + 5, clientY: e.getBoundingClientRect().y + 5 }));
      if (e.click) e.click(); else e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    }
    for (let i = 0; i < 4; i++) {
      await wait(i ? 60 : 12);
      if (w.__fx !== f0 || seen.some(x => !noisy.has(x)) || state() !== s0) return true;
    }
    return false;
  };
  const name = e => (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '') + ' «' + (e.getAttribute('aria-label') || e.textContent.trim() || e.placeholder || e.title || e.name || '').slice(0, 40) + '»');
  const L = list(), bad = [];
  for (let i = 0; i < L.length; i++) {
    if (only != null && i !== only) continue;
    const e = L[i];
    if (!e.isConnected) continue;
    let ok = await act(e);
    if (!ok && only != null) { // ya estaba activo: se cambia un vecino y se vuelve
      const sib = [...(e.parentElement.parentElement || e.parentElement).querySelectorAll(SEL)].filter(x => x !== e);
      for (const x of sib.slice(0, 6)) { await act(x); if (e.isConnected && await act(e)) { ok = true; break; } }
    }
    if (!ok) bad.push([i, name(e)]);
  }
  return { bad, n: L.length, dialog: !!w.__dialog, out: [...new Set(w.__out)] };
};

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--enable-unsafe-swiftshader'] /* WebGL sin tarjeta gráfica */ });
let fails = 0;
const queue = [...slugs];
await Promise.all(Array.from({ length: Math.min(Number(process.env.JOBS || 5), queue.length) }, async () => {
  for (let s; (s = queue.shift());) {
    const out = [];
    let controls = 0;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.addInitScript(spy);
    await ctx.route(u => u.hostname !== 'localhost', r => r.abort());
    const open = async (url, c = ctx) => {
      const p = await c.newPage();
      p.on('pageerror', e => out.push(`${url} error JS: ${e.message}`));
      p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|sandboxed|favicon/.test(m.text() + m.location().url)) out.push(`${url} consola: ${m.text()}`); });
      await p.goto(base + url); await p.waitForTimeout(350);
      return p;
    };
    for (const url of byslug[s]) {
      const first = url === byslug[s][0];
      const p = await open(url);
      if (shots && (first || url === byslug[s][1])) await p.screenshot({ path: join(shots, `${s}${first ? '' : '-2'}.png`) });
      const info = await p.evaluate(() => ({
        over: document.documentElement.scrollWidth - innerWidth,
        links: [...new Set([...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href')))],
        back: !!document.querySelector('a[href="/versions/"]') || /href="\/versions\/"/.test(document.documentElement.innerHTML),
        emoji: [...new Set((document.body.innerText.match(/\p{Emoji_Presentation}/gu) || []))].join(' '),
        noalt: document.querySelectorAll('img:not([alt])').length,
        ext: [...document.querySelectorAll('img[src^="http"],script[src]')].map(e => e.getAttribute('src')),
      }));
      if (info.over > 1) out.push(`${url} se desborda ${info.over}px`);
      for (const l of info.links) if (!known(l)) out.push(`${url} enlace roto: ${l}`);
      if (!info.back) out.push(`${url} no enlaza a /versions/`);
      if (info.noalt) out.push(`${url} ${info.noalt} imagen(es) sin alt`);
      if (info.ext.length) out.push(`${url} recurso externo: ${info.ext.join(', ')}`);
      if (info.emoji && args.includes('--emoji')) out.push(`${url} emojis: ${info.emoji}`);
      /* Los escritorios traen todas sus ventanas en cada página: basta probar una. */
      if (!first && /window\.OS=/.test(pages.get(url))) { await p.close(); continue; }
      try {
        const r = await p.evaluate(probe, null);
        controls += r.n;
        for (const u of r.out) out.push(`${url} saca de la versión: ${u}`);
        if (r.dialog) out.push(`${url} usa alert/confirm/prompt`);
        for (const [i, name] of r.bad.slice(0, 40)) {
          const q = await open(url);
          const again = await q.evaluate(probe, i).catch(() => ({ bad: [] }));
          if (again.bad.length) out.push(`${url} no hace nada: ${name}`);
          await q.close();
        }
      } catch (e) { out.push(`${url} la prueba se cortó: ${String(e.message).slice(0, 120)}`); }
      await p.close();
    }
    const mob = await browser.newContext({ viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true });
    await mob.addInitScript(spy);
    await mob.route(u => u.hostname !== 'localhost', r => r.abort());
    for (const url of byslug[s]) {
      const p = await open(url, mob);
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 1) out.push(`${url} se desborda ${over}px en móvil`);
      if (shots && url === byslug[s][0]) await p.screenshot({ path: join(shots, `${s}-m.png`) });
      await p.close();
    }
    await ctx.close(); await mob.close();
    const u = [...new Set(out)];
    fails += u.length ? 1 : 0;
    console.log(`${u.length ? '✗' : '✓'} ${s} (${byslug[s].length} pág., ${controls} controles)${u.length ? '\n    ' + u.join('\n    ') : ''}`);
  }
}));
await browser.close();
server.close();
process.exit(fails ? 1 : 0);
