/* El sitio principal en un navegador anterior a 2022, como el Chromium de una Raspberry Pi. */
import { test, expect } from '@playwright/test';

/** Lo que entiende un Chromium sin `@layer`, `color-mix()` ni `svh`: descarta esos bloques. */
function comoViejo(css) {
  let out = '', i = 0;
  for (const m of css.matchAll(/@layer[^{;]*[{;]|@supports[^{]*color-mix[^{]*\{/g)) {
    if (m.index < i) continue;
    out += css.slice(i, m.index);
    let j = m.index + m[0].length;
    for (let d = m[0].endsWith('{') ? 1 : 0; d; j++) d += css[j] === '{' ? 1 : css[j] === '}' ? -1 : 0;
    i = j;
  }
  return (out + css.slice(i)).replace(/[\w-]+:[^;{}]*(color-mix\(|\d[sdl]vh)[^;{}]*;/g, '');
}

for (const url of ['/', '/trabajo/', '/trabajo/sgc/', '/sobre-mi/']) {
  test(`${url} conserva sus estilos en un navegador viejo`, async ({ page }) => {
    const rotos = [];
    page.on('response', r => { if (r.status() >= 400) rotos.push(r.url()); });
    await page.route('**/*.css*', async r => {
      const res = await r.fetch();
      await r.fulfill({ response: res, body: comoViejo((await res.text()).replace(/\/\*[\s\S]*?\*\//g, '')) });
    });
    await page.goto(url);
    const css = (sel, prop) => page.locator(sel).first().evaluate((e, p) => getComputedStyle(e)[p], prop);
    expect(await css('body', 'fontFamily')).toContain('Geist');
    expect(await css('body', 'backgroundColor')).not.toBe('rgba(0, 0, 0, 0)');
    expect(await css('.site-header', 'display')).toBe('flex');
    expect(await css('.bg-shader', 'position')).toBe('fixed');
    if (url === '/') expect(await css('.btn--primary', 'backgroundColor')).not.toBe('rgba(0, 0, 0, 0)');
    // La letra del sitio llega de verdad, no la del sistema.
    expect(await page.evaluate(async () => (await document.fonts.load('16px "Geist Variable"')).length)).toBeGreaterThan(0);
    expect(rotos).toEqual([]);
  });
}
