// @ts-check
/** /taller/ (prototipo): las reglas del cuarto se prueban sin navegador; la página, con teclado de verdad. */
const { test, expect } = require('@playwright/test');
test.use({ launchOptions: { ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--ignore-gpu-blocklist', process.platform === 'darwin' ? '--use-angle=metal' : '--enable-unsafe-swiftshader'] } });
const cuarto = () => import('../site/public/js/taller/cuarto.js');

test('el cuarto se puede terminar, a 60 y a 120 pasos por segundo', async () => {
  const C = await cuarto();
  for (const hz of [60, 120]) {
    const j = C.crearPartida(), e = { i: 0 };
    for (let n = 0; n < hz * 90 && !j.fin; n++) C.avanza(j, C.piloto(j, e), 1 / hz);
    expect({ fin: j.fin, piezas: j.piezas, caidas: j.caidas }).toEqual({ fin: true, piezas: 3, caidas: 0 });
  }
});

test('cada técnica cambia las reglas', async () => {
  const C = await cuarto(), carton = C.CAJAS.find(b => b.tipo === 'carton'), plan = C.CAJAS.find(b => b.tipo === 'plan');
  expect([C.LAPIZ, C.PIXEL, C.PLANO].map(m => C.existe(carton, m))).toEqual([true, true, false]);
  expect([C.LAPIZ, C.PIXEL, C.PLANO].map(m => C.existe(plan, m))).toEqual([false, false, true]);
  // Sin haberla encontrado no se puede usar; y dentro del cartón no se puede volver a Lápiz.
  const j = C.crearPartida(); expect(C.cambia(j, C.PLANO)).toBe(false);
  j.sabe.add(C.PLANO); j.p = { x: 40, y: 3.4, z: -16 }; expect(C.cambia(j, C.PLANO)).toBe(true);
  j.p.x = (carton.x0 + carton.x1) / 2; expect(C.cambia(j, C.LAPIZ)).toBe(false);
});

test('se juega con el teclado y no da errores', async ({ page, isMobile }) => {
  test.skip(isMobile, 'en móvil se juega con el dedo');
  const errores = []; page.on('pageerror', e => errores.push(e.message));
  await page.goto('/taller/');
  await expect(page.locator('body')).toHaveClass(/listo/, { timeout: 30_000 });
  await page.locator('#jugar').click();
  const T = f => page.evaluate(f), x = () => T(() => /** @type {any} */ (window).TALLER.j.p.x), a = await x();
  await page.keyboard.down('ArrowRight'); await expect.poll(x).toBeGreaterThan(a + 2); await page.keyboard.up('ArrowRight');
  await page.keyboard.press('2'); // todavía no la tiene
  expect(await T(() => /** @type {any} */ (window).TALLER.j.modo)).toBe('lapiz');
  await T(() => /** @type {any} */ (window).TALLER.ir(0, 0, 0));
  for (const [k, m] of [['2', 'pixel'], ['3', 'plano'], ['1', 'lapiz']]) { await page.keyboard.press(k); await expect(page.locator('body')).toHaveAttribute('data-t', m); await page.waitForTimeout(700); }
  await page.keyboard.press('Escape'); await expect(page.locator('#pausa')).toBeVisible();
  expect(errores).toEqual([]);
});
