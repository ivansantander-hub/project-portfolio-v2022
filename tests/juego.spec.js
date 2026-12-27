// @ts-check
/** /juego/: la bajada en carrito de rodillos. La física se prueba sin navegador; la página, de punta a punta. */
const { test, expect } = require('@playwright/test');
const { readdirSync } = require('node:fs');
const { join } = require('node:path');

const SITE = join(__dirname, '..', 'site');
const proyectos = readdirSync(join(SITE, 'src/content/work')).filter(f => f.endsWith('.es.md')).length;
test.use({ launchOptions: { ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--ignore-gpu-blocklist', process.platform === 'darwin' ? '--use-angle=metal' : '--enable-unsafe-swiftshader'] } });

test('la pista trae todos los proyectos, deja por dónde pasar y se puede terminar', async () => {
  const P = await import('../site/public/js/juego/pista.js');
  for (const n of [5, proyectos, 40]) {
    const p = P.crearPista(Array(n).fill({}));
    expect(p.cosas.filter(c => c.tipo === 'ficha')).toHaveLength(n);
    const cerrado = [];
    // En cada punto de la vía queda un hueco de al menos un carrito y medio entre lo que choca.
    for (let s = 60; s < p.meta; s += 2) {
      const A = p.ancho(s) - 0.55, B = p.cosas.filter(c => P.CHOCA.has(c.tipo) && Math.abs(c.s - s) < c.ms + 1);
      let cabe = false;
      for (let x = -A; x <= A && !cabe; x += 0.1) cabe = B.every(c => Math.abs(c.x - x) > c.mx + 0.65);
      if (!cabe) cerrado.push(s);
    }
    expect(cerrado, `metros sin paso con ${n} proyectos`).toEqual([]);
    const c = P.crearCarro(); let t = 0, fuera = 0;
    while (c.s < p.meta && t < 400) { P.rueda(c, { timon: P.tope(-c.x * 0.6 + p.curva(c.s) * 40, -1, 1), derrapa: false }, 1 / 60, p); t += 1 / 60; if (Math.abs(c.x) >= p.ancho(c.s)) fuera++; }
    expect(fuera).toBe(0);
    expect(t).toBeLessThan(330);
  }
});

test('derrapar y soltar da turbo', async () => {
  const P = await import('../site/public/js/juego/pista.js'), p = P.crearPista(Array(20).fill({})), c = P.crearCarro(300);
  c.v = 26; let turbo = 0;
  for (let i = 0; i < 100; i++) P.rueda(c, { timon: 0.5, derrapa: true }, 1 / 60, p);
  for (const [q] of P.rueda(c, { timon: 0, derrapa: false }, 1 / 60, p)) if (q === 'turbo') turbo++;
  expect(turbo).toBe(1);
  expect(c.turbo).toBeGreaterThan(0.5);
});

test('se juega de principio a fin y los proyectos se leen sin salir', async ({ page, isMobile }) => {
  test.setTimeout(90_000);
  const errores = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors(r); });
  const errors = r => errores.push(`${r.status()} ${r.url()}`);
  await page.goto('/juego/');
  await expect(page.locator('body')).toHaveClass(/listo/, { timeout: 30_000 });
  await expect(page.locator('#titulo h1')).toBeVisible();
  await page.locator('#jugar').click();
  await expect(page.locator('#titulo')).toBeHidden();
  if (isMobile) await expect(page.locator('#derrapa')).toBeVisible();
  // Con las manos quietas y sin esperar los dos minutos.
  const R = () => /** @type {any} */ (window).RODILLOS;
  await page.evaluate(`(${R})().solo(300, (y, o, P) => ({ timon: P.tope ? 0 : Math.max(-1, Math.min(1, -y.x * .5 + P.curva(y.s) * y.v * y.v * .052)), derrapa: false }))`);
  await expect(page.locator('#fin')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('#finli button')).toHaveCount(proyectos);
  expect(await page.evaluate(`(${R})().estado.est`)).toBe('fin');
  await page.locator('#finli [data-caso=sgc]').click();
  await expect(page.locator('#ctx')).toContainText('Qué haría distinto');
  expect(await page.locator('#ctx a[href^="http"], #ctx a[href^="/"]').count()).toBe(0);
  await page.keyboard.press('Escape');
  await expect(page.locator('#caso')).toBeHidden();
  await expect(page).toHaveURL(/\/juego\/$/);
  expect(errores).toEqual([]);
});

test('el teclado mueve el carrito y Escape pausa', async ({ page, isMobile }) => {
  test.skip(isMobile, 'en móvil se gira con el dedo');
  await page.goto('/juego/');
  await expect(page.locator('body')).toHaveClass(/listo/, { timeout: 30_000 });
  await page.locator('#jugar').click();
  await page.evaluate(() => /** @type {any} */ (window).RODILLOS.solo(4.5));
  const x = () => page.evaluate(() => /** @type {any} */ (window).RODILLOS.estado.x), a = await x();
  await page.keyboard.down('ArrowRight');
  await expect.poll(x, { timeout: 15_000 }).toBeGreaterThan(a + 0.8);
  await page.keyboard.up('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('#pausa')).toBeVisible();
  await page.locator('#seguir').click();
  await expect(page.locator('#pausa')).toBeHidden();
});

test('sin jugar también se llega a los proyectos, y la dirección vieja lleva al juego nuevo', async ({ page, request }) => {
  await page.goto('/juego/');
  await page.locator('[data-album]').click();
  await expect(page.locator('#albumli button')).toHaveCount(proyectos);
  const r = await request.get('/videogames/', { maxRedirects: 0 });
  expect(r.status()).toBe(301);
  expect(r.headers().location).toBe('/juego/');
});
