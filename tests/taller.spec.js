// @ts-check
/** /taller/: las reglas de los cuartos se prueban sin navegador; la página, con teclado de verdad. */
const { test, expect } = require('@playwright/test');
test.use({ launchOptions: { ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--ignore-gpu-blocklist', process.platform === 'darwin' ? '--use-angle=metal' : '--enable-unsafe-swiftshader'] } });
const cuarto = () => import('../site/public/js/taller/cuarto.js');

for (let n = 0; n < 5; n++) test(`el cuarto ${n + 1} se puede terminar, a 60 y a 120 pasos por segundo`, async () => {
  const C = await cuarto();
  for (const hz of [60, 120]) {
    const j = C.crearPartida(n), e = { i: 0 };
    for (let k = 0; k < hz * 90 && !j.fin; k++) { const m = C.piloto(j, e); if (m.usa) (j.sabe.has('estado') ? C.estado : C.corta)(j); C.avanza(j, m, 1 / hz); }
    expect({ fin: j.fin, piezas: j.piezas, caidas: j.caidas }).toEqual({ fin: true, piezas: 3, caidas: 0 });
  }
});

test('cada técnica cambia las reglas', async () => {
  const C = await cuarto(), carton = C.SALAS[0].cajas.find(b => b.tipo === 'carton'), plan = C.SALAS[0].cajas.find(b => b.tipo === 'plan');
  expect([C.LAPIZ, C.PIXEL, C.PLANO].map(m => C.existe(carton, m))).toEqual([true, true, false]);
  expect([C.LAPIZ, C.PIXEL, C.PLANO].map(m => C.existe(plan, m))).toEqual([false, false, true]);
  // Sin haberla encontrado no se puede usar; y dentro del cartón no se puede volver a Lápiz.
  const j = C.crearPartida(); expect(C.cambia(j, C.PLANO)).toBe(false);
  j.sabe.add(C.PLANO); j.p = { x: 40, y: 3.4, z: -16 }; expect(C.cambia(j, C.PLANO)).toBe(true);
  j.p.x = (carton.x0 + carton.x1) / 2; expect(C.cambia(j, C.LAPIZ)).toBe(false);
});

test('el tiempo solo corre en Cine', async () => {
  const C = await cuarto(), j = C.crearPartida(1); j.sabe.add(C.CINE);
  const x = () => C.vivas(j)[1].x0, quieto = { x: 0, z: 0, salta: false }, a = x();
  for (let i = 0; i < 60; i++) C.avanza(j, quieto, 1 / 60);
  expect(x()).toBe(a);
  C.cambia(j, C.CINE); for (let i = 0; i < 60; i++) C.avanza(j, quieto, 1 / 60);
  expect(x()).not.toBe(a);
});

test('la balanza: lo que no existe no pesa, y la puerta abre solo si cuadra', async () => {
  const C = await cuarto(), j = C.crearPartida(2), quieto = { x: 0, z: 0, salta: false }; for (const t of [C.PLANO]) j.sabe.add(t);
  C.avanza(j, quieto, 1 / 60); expect(j.pesos[3]).toEqual([0, 0]); expect(j.pesos[2]).toEqual([2, 1]);
  C.cambia(j, C.PLANO); C.avanza(j, quieto, 1 / 60); expect(j.pesos[3]).toEqual([5, 0]);
  expect(Object.keys(j.fijas || {})).toEqual([]);
});

test('guardar y cargar deja un eco que repite; cortar y pegar copia una sola cosa a la vez', async () => {
  const C = await cuarto(), j = C.crearPartida(3), d = { x: 1, z: 0, salta: false }, quieto = { x: 0, z: 0, salta: false };
  j.sabe.add('estado'); C.avanza(j, quieto, 1 / 60); expect(C.estado(j)).toBe('guarda'); const x0 = j.p.x;
  for (let i = 0; i < 50; i++) C.avanza(j, d, 1 / 60); const x1 = j.p.x; expect(C.estado(j)).toBe('carga'); expect(j.p.x).toBe(x0);
  for (let i = 0; i < 80; i++) C.avanza(j, quieto, 1 / 60); expect(j.eco.p.x).toBeCloseTo(x1, 1);
  const k = C.crearPartida(4); k.sabe.add('corte'); k.p = { x: 4, y: 1.4, z: 0 }; C.avanza(k, quieto, 1 / 60); expect(C.corta(k)).toBe('corta');
  k.p = { x: 7, y: 0, z: 0 }; C.avanza(k, quieto, 1 / 60); expect(C.corta(k)).toBe('pega'); const a = k.pegada; k.mira = -1; k.p.x = 0; expect(C.corta(k)).toBe('pega'); expect(k.pegada).not.toBe(a);
  expect(C.vivas(k)).toHaveLength(C.SALAS[4].cajas.length + 1);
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
  await page.locator('#pausa [data-portada]').click(); await expect(page.locator('#cuartos button')).toHaveCount(5);
  for (let n = 1; n < 5; n++) { await page.locator(`[data-c="${n}"]`).click(); await page.waitForTimeout(500); expect(await T(() => /** @type {any} */ (window).TALLER.j.n)).toBe(n); await page.keyboard.press('Escape'); await page.locator('#pausa [data-portada]').click(); }
  expect(errores).toEqual([]);
});

test('al terminar un cuarto se guarda, se lee el proyecto y se pasa al siguiente', async ({ page }) => {
  await page.goto('/taller/');
  await expect(page.locator('body')).toHaveClass(/listo/, { timeout: 30_000 });
  await page.locator('[data-c="3"]').click();
  await page.evaluate(() => { const { TALLER: t } = /** @type {any} */ (window), m = t.j.sala.molde; t.j.piezas = 3; t.ir(m.x - 1, m.y + 0.5, m.z + 1); });
  await expect(page.locator('#fin')).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('#fn')).toHaveText('Modo 7');
  await page.locator('#leer').click(); await expect(page.locator('#ctx')).toContainText('WebAssembly'); await page.locator('#ccerrar').click();
  await page.locator('#sigue').click(); await expect(page.locator('#fin')).toBeHidden();
  expect(await page.evaluate(() => [/** @type {any} */ (window).TALLER.j.sala.id, Object.keys(JSON.parse(localStorage.getItem('taller-hechos') || '{}'))])).toEqual(['avatar-studio', ['modo-7']]);
});
