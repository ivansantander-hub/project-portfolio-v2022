// @ts-check
const { test, expect } = require('@playwright/test');

test('/juego/ muestra Carritos sin salir del portafolio, y la dirección vieja lleva ahí', async ({ page, request }) => {
  await page.route(u => u.hostname !== 'localhost', r => r.fulfill({ contentType: 'text/html', body: '<title>juego</title>' }));
  await page.goto('/juego/');
  await expect(page.locator('iframe')).toHaveAttribute('src', /sketch-arcade\/#\/toy-racers$/);
  await expect(page.locator('a.v')).toHaveAttribute('href', '/versions/');
  const r = await request.get('/videogames/', { maxRedirects: 0 });
  expect(r.headers().location).toBe('/juego/');
});
