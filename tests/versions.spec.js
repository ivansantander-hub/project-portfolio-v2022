// @ts-check
/**
 * /versions/: recorre TODAS las versiones del catálogo, en escritorio y en móvil.
 * La lista sale de `index.mjs`, así que una versión nueva queda cubierta sola.
 */
const { test, expect } = require('@playwright/test');
const { existsSync, readdirSync, statSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

const ROOT = join(__dirname, '..', 'site');
const DIST = join(ROOT, 'dist');
const src = readFileSync(join(ROOT, 'src/data/versions/index.mjs'), 'utf8');
const files = Object.fromEntries([...src.matchAll(/import (\w+) from '\.\/([\w-]+)\.mjs'/g)].map(m => [m[1], m[2]]));
const slugs = [...src.matchAll(/^\s*entry\((\w+),/gm)].map(m => files[m[1]]);
const DESKTOPS = slugs.filter(s => /makeDesktop\(/.test(readFileSync(join(ROOT, `src/data/versions/${s}.mjs`), 'utf8')));

const pagesOf = slug => ['', ...readdirSync(join(DIST, 'versions', slug)).filter(d => statSync(join(DIST, 'versions', slug, d)).isDirectory())]
  .map(p => `/versions/${slug}/${p ? p + '/' : ''}`);
const served = path => {
  const f = join(DIST, path.split(/[?#]/)[0]);
  return (existsSync(f) && statSync(f).isFile()) || existsSync(join(f, 'index.html'));
};

test.beforeEach(async ({ page }) => {
  // Sin red externa: las tipografías remotas no deben decidir si la prueba pasa.
  await page.route(u => u.hostname !== 'localhost', r => r.abort());
});

function watch(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return errors;
}

test('el catálogo no está vacío y no repite versiones', () => {
  expect(slugs.length).toBeGreaterThan(40);
  expect(slugs.every(Boolean)).toBe(true);
  expect(new Set(slugs).size).toBe(slugs.length);
});

for (const slug of slugs) {
  test(`${slug}: carga sin errores, enlaza bien y no se desborda`, async ({ page }) => {
    const errors = watch(page);
    for (const url of pagesOf(slug)) {
      await page.goto(url);
      const info = await page.evaluate(async () => {
        const wait = ms => new Promise(r => setTimeout(r, ms));
        const over = document.documentElement.scrollWidth - innerWidth;
        const links = [...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href'));
        const text = document.body.innerText.trim().length;
        // Un enlace "#" solo vale si al pulsarlo pasa algo.
        const dead = [];
        for (const a of document.querySelectorAll('a[href="#"]')) {
          if (!a.isConnected || !a.getClientRects().length) continue;
          let n = 0;
          const before = document.activeElement;
          const o = new MutationObserver(() => n++);
          o.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
          a.click();
          await wait(25);
          o.disconnect();
          if (!n && document.activeElement === before) dead.push(a.textContent.trim());
        }
        return { over, links, text, dead };
      });
      expect(info.over, `${url} se desborda a lo ancho`).toBeLessThanOrEqual(1);
      expect(info.text, `${url} está vacía`).toBeGreaterThan(20);
      expect(info.dead, `${url} tiene enlaces que no hacen nada`).toEqual([]);
      expect([...new Set(info.links)].filter(l => !served(l)), `${url} tiene enlaces rotos`).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

for (const slug of DESKTOPS) {
  test(`${slug}: abre todas sus ventanas, enfoca, cierra y actualiza la URL`, async ({ page }) => {
    const errors = watch(page);
    await page.goto(`/versions/${slug}/trabajo/`);
    // La ventana de entrada cambia según el sistema; los casos tienen que estar a la vista.
    await expect(page.locator('.w:visible', { hasText: 'LearUp' }).first()).toBeVisible();
    const bad = await page.evaluate(() => {
      const O = window['OS'], out = [];
      for (const w of O.wins) {
        const id = w.id.slice(2);
        O.guard = null;
        O.open(id);
        const r = w.getBoundingClientRect();
        if (r.width < 100 || r.height < 60) out.push(id + ' sin tamaño');
        if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1) out.push(id + ' fuera de pantalla');
        if (O.cur() !== w) out.push(id + ' no toma el foco');
        const c = w.querySelector('[data-do=close]');
        // En Chrome OS de 2011 el navegador era todo el sistema: se cierran pestañas, no la ventana.
        if (!c && location.pathname.includes('/chromeos-2011/') && id === 'nav') continue;
        if (!c) out.push(id + ' no se puede cerrar'); else { c.click(); if (!w.hidden) out.push(id + ' no cierra'); }
      }
      return out;
    });
    expect(bad).toEqual([]);
    // Chrome OS no tiene visor: cada documento es una pestaña del navegador.
    if (slug === 'chromeos-2011') await page.goto(`/versions/${slug}/sobre/`).then(() => page.locator('.w.act [data-go="ivan/trayectoria"]').first().click());
    else await page.evaluate(() => window['OS'].open('visor', 'trayectoria'));
    await expect(page.locator(slug === 'chromeos-2011' ? '.w.act' : '#w-visor')).toContainText('CogenTech');
    expect(errors).toEqual([]);
  });

  test(`${slug}: las secciones tienen URL propia`, async ({ page }) => {
    for (const s of ['trabajo', 'sobre', 'proyectos', 'contacto']) {
      await page.goto(`/versions/${slug}/${s}/`);
      await expect(page.locator('.w.act')).toBeVisible();
      await page.waitForTimeout(60);
      expect(new URL(page.url()).pathname).toBe(`/versions/${slug}/${s}/`);
    }
  });
}

test('un icono se abre con doble clic y la ventana se arrastra', async ({ page, isMobile }) => {
  test.skip(isMobile, 'en móvil se abre con un toque y las ventanas no flotan');
  await page.goto('/versions/windows-95/');
  await page.locator('#desk .dk .fi', { hasText: 'Buscaminas' }).dblclick();
  const w = page.locator('#w-minas');
  await expect(w).toBeVisible();
  const a = await w.boundingBox();
  await page.mouse.move(a.x + 60, a.y + 12);
  await page.mouse.down();
  await page.mouse.move(a.x + 160, a.y + 92, { steps: 5 });
  await page.mouse.up();
  const b = await w.boundingBox();
  expect(Math.round(b.x - a.x)).toBe(100);
  expect(Math.round(b.y - a.y)).toBe(80);
});

test('en móvil un icono se abre con un toque', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto('/versions/windows-xp/');
  await page.locator('#desk .dk .fi', { hasText: 'Messenger' }).tap();
  await expect(page.locator('#w-contacto')).toBeVisible();
});

test('la terminal recorre el portafolio', async ({ page }) => {
  await page.goto('/versions/windows-95/');
  await page.evaluate(() => window['OS'].open('dos'));
  const i = page.locator('#w-dos input');
  for (const c of ['CD TRABAJO', 'DIR', 'TYPE learup']) { await i.fill(c); await i.press('Enter'); }
  await expect(page.locator('#w-dos pre')).toContainText('investigación clínica');
});

test('el buscador de Windows 10 encuentra y abre', async ({ page }) => {
  await page.goto('/versions/windows-10/');
  await page.locator('[data-pop=srch]').click();
  await page.locator('#srch input').fill('blender');
  await page.locator('#srch [data-results] button').first().click();
  await expect(page.locator('#w-visor')).toBeVisible();
});

test('Vista pide permiso antes de abrir Contacto', async ({ page }) => {
  await page.goto('/versions/windows-vista/');
  await page.evaluate(() => window['OS'].open('contacto'));
  await expect(page.locator('#uac')).toBeVisible();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.locator('#w-contacto')).toBeVisible();
});

test('la dirección vieja de AltaVista redirige', async ({ request }) => {
  const r = await request.get('/versions/altavista-1995/trabajo/', { maxRedirects: 0 });
  expect(r.status()).toBe(301);
  expect(r.headers().location).toBe('/versions/altavista-1999/trabajo/');
});

test('la portada lista todo, filtra, cambia de vista y tiene miniaturas', async ({ page }) => {
  await page.goto('/versions/');
  await expect(page.locator('.row')).toHaveCount(slugs.length + 1);
  for (const s of slugs) expect(served(`/img/versions/${s}.jpg`), `falta la miniatura de ${s}`).toBe(true);
  await page.locator('#grep').fill('windows');
  const n = await page.locator('.row:visible').count();
  expect(n).toBeGreaterThan(8);
  expect(n).toBeLessThan(slugs.length);
  await page.locator('#grep').fill('');
  await expect(page.locator('.row:visible')).toHaveCount(slugs.length + 1);
  const v = page.locator('#vista'), was = await v.getAttribute('aria-pressed');
  await v.click();
  expect(await v.getAttribute('aria-pressed')).not.toBe(was);
});

test('pantalla completa: aguanta el cambio de página y al salir deja la última', async ({ page }) => {
  await page.goto('/versions/google-1998/');
  await page.locator('#fs').click();
  const f = page.frameLocator('#fsm iframe');
  await f.locator('a[href="/versions/google-1998/trabajo/"]').first().click();
  await expect(f.locator('h2.sec')).toHaveText('Trabajo en empresa');
  expect(await page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await f.locator('#fs').click();
  await expect(page).toHaveURL(/google-1998\/trabajo\/$/);
  await expect(page.locator('#fsm')).toHaveCount(0);
});

test('pantalla completa en un escritorio conserva las ventanas abiertas', async ({ page }) => {
  await page.goto('/versions/windows-xp/');
  await page.evaluate(() => window['OS'].open('minas'));
  await page.locator('#fs').click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await expect(page.locator('#w-minas')).toBeVisible();
  await page.locator('#fs').click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await expect(page.locator('#w-minas')).toBeVisible();
});

test('Vista falla en escalera y siempre se recupera', async ({ page, isMobile }) => {
  test.skip(isMobile, 'el rastro se deja arrastrando');
  const errors = watch(page);
  await page.goto('/versions/windows-vista/');
  const open = id => page.evaluate(i => window['OS'].open(i), id);
  await open('proyectos');
  const w = page.locator('#w-proyectos');
  await expect(w.locator('h2').first()).toContainText('(No responde)');
  const b = await w.boundingBox();
  await page.mouse.move(b.x + 200, b.y + 14);
  await page.mouse.down();
  await page.mouse.move(b.x + 320, b.y + 110, { steps: 8 });
  expect(await page.locator('.trail').count()).toBeGreaterThan(3);
  await page.mouse.up();
  await expect(page.locator('#w-wer')).toBeVisible({ timeout: 8000 });
  await expect(page.locator('.trail')).toHaveCount(0);
  await expect(w.locator('h2').first()).toHaveText('Proyectos');
  await expect(page.locator('[data-wt]')).toContainText('no encontró', { timeout: 6000 });
  for (const id of ['trabajo', 'sobre', 'visor']) await open(id);
  await expect(page.locator('body')).toHaveClass(/noaero/, { timeout: 6000 });
  await page.locator('#aero button').click();
  await expect(page.locator('body')).not.toHaveClass(/noaero/);
  for (const id of ['trabajo', 'sobre', 'pc', 'visor']) await open(id);
  await page.locator('#bsod').click({ timeout: 6000 });
  await expect(page.locator('#w-pc')).toBeVisible({ timeout: 5000 });
  await expect(page.locator('#bsod')).toBeHidden();
  expect(errors).toEqual([]);
});

/* ── Lo que se puede tocar en los perfiles ─────────────────────────────── */
const MALO = `<script>parent.__malo=1</script><img src=x onerror="parent.__malo=1"><svg onload="parent.__malo=1"></svg>
<iframe src="javascript:parent.parent.__malo=1"></iframe><details open ontoggle="parent.__malo=1"><summary>x</summary></details>
<meta http-equiv="refresh" content="0;url=/"><form action="/" target="_top"><button id="f">Enviar</button></form><h2>Sigo aquí</h2>`;

for (const slug of ['hi5-2006', 'myspace-2005']) {
  test(`${slug}: el HTML del visitante se ve, se guarda y no puede hacer daño`, async ({ page }) => {
    const url = `/versions/${slug}/`;
    await page.goto(url);
    await page.locator('[data-ed=open]').first().click();
    const code = page.locator('[data-code]');
    await code.fill(MALO);
    const f = page.frameLocator('[data-frame]');
    await expect(f.getByText('Sigo aquí')).toBeVisible();
    await f.locator('#f').click();
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => /** @type {any} */ (window).__malo)).toBeUndefined();
    await expect(page).toHaveURL(new RegExp(`${url}$`));
    expect(await page.locator('[data-frame]').getAttribute('sandbox')).not.toMatch(/scripts|forms|top-navigation/);

    await code.fill('<h2>Mi perfil</h2>');
    await page.locator('[data-ed=save]').click();
    await page.reload();
    await expect(f.getByText('Mi perfil')).toBeVisible();
    await page.locator('[data-ed=open]').first().click();
    await page.locator('[data-ed=reset]').click();
    await expect(f.locator('body')).not.toContainText('Mi perfil');
  });
}

test('MySpace: rap, corridos tumbados y rancheras, y acepta un enlace de YouTube', async ({ page }) => {
  await page.goto('/versions/myspace-2005/');
  const genres = await page.locator('[data-g]').evaluateAll(b => b.map(x => x.getAttribute('data-g') || ''));
  for (const g of [/rap/i, /tumbado/i, /ranchera/i]) expect(genres.some(x => g.test(x)), String(g)).toBe(true);
  const form = page.locator('[data-yt]');
  await form.locator('input[name=u]').fill('https://youtu.be/dQw4w9WgXcQ');
  await form.locator('button').first().click();
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/dQw4w9WgXcQ"]')).toHaveCount(1);
});

test('ninguna versión pide una contraseña', () => {
  for (const slug of slugs) for (const url of pagesOf(slug)) {
    expect(readFileSync(join(DIST, url, 'index.html'), 'utf8'), url).not.toMatch(/type=["']?password/i);
  }
});

/* ── Nada saca de la versión: los casos y las direcciones se abren dentro ──── */
const works = readdirSync(join(ROOT, 'src/content/work')).filter(f => f.endsWith('.es.md')).map(f => f.slice(0, -6));

test('todas las versiones traen todos los proyectos y ningún enlace sale', () => {
  for (const slug of slugs) {
    const html = pagesOf(slug).map(u => readFileSync(join(DIST, u, 'index.html'), 'utf8')).join('\n');
    const faltan = works.filter(w => !new RegExp(`#caso-${w}(?![\\w-])|id="d-proy-${w}"`).test(html));
    expect(faltan, `${slug} no trae estos proyectos`).toEqual([]);
    // El código que edita Dreamweaver muestra direcciones reales; su vista previa las intercepta.
    const salen = slug === 'dreamweaver-2000' ? [] : [...html.matchAll(/<a\b[^>]*?\bhref=\\?["']([^"'\\]+)/gi)].map(m => m[1])
      .filter(h => /^(https?:|mailto:|\/\/)/i.test(h) || (h[0] === '/' && !/^\/(versions|img|cv)\//.test(h)));
    expect([...new Set(salen)], `${slug} tiene enlaces que salen`).toEqual([]);
  }
});

for (const slug of slugs) {
  test(`${slug}: abre un caso completo sin salir y vuelve`, async ({ page }) => {
    const errors = watch(page);
    const urls = pagesOf(slug), url = urls.find(u => u.endsWith('/proyectos/')) || urls[0];
    await page.goto(url);
    await page.waitForTimeout(250);
    await page.evaluate(() => { location.hash = '#caso-sgc'; });
    const lector = page.locator(DESKTOPS.includes(slug) ? (slug === 'chromeos-2011' ? '#pg' : '.w.act [data-view]') : '.cz');
    // El primer párrafo y el último apartado: llegó el texto entero, no un resumen.
    await expect(lector).toContainText('Talonaria es un sistema de gestión comercial');
    await expect(lector).toContainText('Qué haría distinto');
    const box = await lector.boundingBox();
    expect(box && box.width, 'muy angosto para leer').toBeGreaterThan(190);
    expect(new URL(page.url()).pathname.startsWith(`/versions/${slug}/`)).toBe(true);
    if (!DESKTOPS.includes(slug)) {
      await page.locator('.cz a[href="#volver"]').first().click();
      await expect(page.locator('.cz')).toHaveCount(0);
      await expect(page.locator('.cz-off')).toHaveCount(0);
      expect(page.url()).not.toContain('#caso');
    }
    expect(errors).toEqual([]);
  });
}

test('un enlace a un caso, el botón Atrás y una dirección de fuera', async ({ page }) => {
  await page.goto('/versions/google-1998/proyectos/');
  await page.locator('a[href="#caso-kinora"]').first().click();
  await expect(page.locator('.cz h2').first()).toContainText('estudio creativo');
  await page.goBack();
  await expect(page.locator('.cz')).toHaveCount(0);
  await expect(page).toHaveURL(/\/versions\/google-1998\/proyectos\/$/);
  await page.goto('/versions/google-1998/contacto/');
  await page.locator('a[href^="#sitio="]').first().click();
  await expect(page.locator('.cz .cz-u')).toHaveText('https://www.linkedin.com/in/ivan-santander/');
  await expect(page).toHaveURL(/\/versions\/google-1998\/contacto\//);
  // Compartir la dirección de un caso lo abre directo.
  await page.goto('about:blank');
  await page.goto('/versions/gmail-2004/#caso-rosen');
  await expect(page.locator('.cz h2').first()).toContainText('navegador');
});
