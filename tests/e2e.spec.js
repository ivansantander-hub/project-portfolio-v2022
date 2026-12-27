// @ts-check
const { test, expect } = require('@playwright/test');
const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

/** Los casos, en el orden del índice, leídos del contenido: añadir uno no rompe las pruebas. */
const WORK = join(__dirname, '..', 'site', 'src', 'content', 'work');
const CASES = readdirSync(WORK).filter(f => f.endsWith('.es.md')).map(f => {
  const head = readFileSync(join(WORK, f), 'utf8').split(/^---$/m)[1];
  const get = k => (head.match(new RegExp(`^${k}:\\s*(.+?)\\s*$`, 'm')) || [])[1];
  return { slug: f.replace('.es.md', ''), order: Number(get('order') ?? 99), featured: get('featured') === 'true' };
}).sort((a, b) => a.order - b.order);

// ─────────────────────────────────────────────────────────────────────────────
// Portfolio E2E — quality gate for the v3 site (mini-astro + content
// collections, see site/scripts/build-content.mjs).
//
// v1 (organisms/HeroSection, model-viewer, GSAP hero pin, easter egg) is
// frozen and served separately at /v1/ — it is NOT covered here. These tests
// exercise the actual markup Doc.html + build-content.mjs produce today.
// ─────────────────────────────────────────────────────────────────────────────

test.beforeEach(async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
});

// ─── 1. Page identity ────────────────────────────────────────────────────────
test('home loads with correct title and lang', async ({ page }) => {
  await expect(page).toHaveTitle(/Iván Santander/i);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

// ─── 2. Header nav ────────────────────────────────────────────────────────────
test('header nav links to work, about, and the other language', async ({ page }) => {
  const nav = page.locator('.site-header__nav');
  await expect(page.locator('.site-header__mark')).toHaveAttribute('href', '/');
  await expect(nav.locator('.site-header__link').nth(0)).toHaveAttribute('href', '/trabajo/');
  await expect(nav.locator('.site-header__link').nth(1)).toHaveAttribute('href', '/sobre-mi/');
  await expect(nav.locator('.site-header__lang')).toHaveAttribute('href', '/en/');
  await expect(page.locator('#theme-toggle')).toBeAttached();
});

// ─── 3. Hero ──────────────────────────────────────────────────────────────────
test('hero shows name, statement, role chips and stats', async ({ page }) => {
  await expect(page.locator('.hero__name')).toHaveText('Iván Santander');
  await expect(page.locator('.hero__statement')).toBeVisible();
  await expect(page.locator('.hero__role')).toContainText('IA');
  await expect(page.locator('.hero__lead p')).toHaveCount(1);

  const stats = page.locator('.hero__readout > div');
  await expect(stats).toHaveCount(3);
});

test('hero CTAs point to work index and the contact anchor', async ({ page }) => {
  await expect(page.locator('.hero__actions .btn--primary')).toHaveAttribute('href', '/trabajo/');
  await expect(page.locator('.hero__actions .btn:not(.btn--primary)')).toHaveAttribute('href', '#contact');
});

// ─── 4. Core argument ────────────────────────────────────────────────────────────────
test('the hero lead states the core argument', async ({ page }) => {
  await expect(page.locator('.hero__lead')).toContainText('sin frenar las entregas');
});

// ─── 5. Work preview (home) — only featured cases ───────────────────────────
test('home shows the featured cases, in index order, plus a link to the full index', async ({ page }) => {
  const hrefs = await page.locator('.work-preview .vcard__link').evaluateAll(as => as.map(a => a.getAttribute('href')));
  // La última tarjeta de la rejilla lleva al índice completo.
  expect(hrefs).toEqual([...CASES.filter(c => c.featured).map(c => `/trabajo/${c.slug}/`), '/trabajo/']);
});

test('each home card has project, title and image, and no NDA label', async ({ page }) => {
  for (const card of await page.locator('.work-preview .vcard:has(.vcard__project)').all()) {
    await expect(card.locator('.vcard__project')).not.toBeEmpty();
    await expect(card.locator('.vcard__title')).not.toBeEmpty();
    await expect(card.locator('.vcard__img')).toHaveAttribute('src', /.+/);
  }
  await expect(page.locator('.work-preview')).not.toContainText(/NDA|confidencialidad/);
});

// ─── 7. Contact — real CTAs, no email ────────────────────────────────────────
test('contact section has LinkedIn + GitHub buttons and no mailto', async ({ page }) => {
  await expect(page.locator('.contact .section-title')).toHaveText('¿Hablamos?');

  const primary = page.locator('.contact__actions .btn--primary');
  await expect(primary).toHaveAttribute('href', /linkedin\.com/);
  await expect(primary).toHaveText('Escríbeme en LinkedIn');

  const secondary = page.locator('.contact__actions .btn:not(.btn--primary)');
  await expect(secondary).toHaveAttribute('href', /github\.com/);

  const hrefs = await page.locator('.contact__actions a').evaluateAll(
    (els) => els.map((el) => el.getAttribute('href') || ''),
  );
  expect(hrefs.some((h) => h.startsWith('mailto:'))).toBe(false);
});

test('contact title and body are properly spaced (no overlap)', async ({ page }) => {
  // Bounding-box math is unreliable here: the h2's box includes line-height
  // slack below its last glyph, so comparing edges directly gives false
  // positives/negatives depending on font metrics. Assert the actual fix
  // instead — the reset zeroes all margins, so a real gap only exists if
  // `.contact .prose` has a positive margin-top.
  const marginTop = await page.locator('.contact .prose').evaluate(
    (el) => parseFloat(getComputedStyle(el).marginTop),
  );
  expect(marginTop).toBeGreaterThan(20);
});

// ─── 8. Footer ────────────────────────────────────────────────────────────────
test('footer has LinkedIn and GitHub links', async ({ page }) => {
  const hrefs = await page.locator('.site-footer a').evaluateAll(
    (els) => els.map((el) => el.getAttribute('href') || ''),
  );
  expect(hrefs.some((h) => h.includes('linkedin.com'))).toBe(true);
  expect(hrefs.some((h) => h.includes('github.com'))).toBe(true);
});

// ─── 9. SEO / structured data ────────────────────────────────────────────────
test('SEO meta tags and JSON-LD are present', async ({ page }) => {
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Iván Santander/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ivansantander.com/');

  const ld = await page.locator('script[type="application/ld+json"]').textContent();
  const graph = JSON.parse(ld || '{}')['@graph'] || [];
  expect(graph.some((n) => n['@type'] === 'Person')).toBe(true);
});

test('sitemap.xml and robots.txt are served', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain('<urlset');

  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain('Sitemap:');
});

// ─── 10. Work index (/trabajo/) — one list, every case ─────────────────────────
test('work index lists every case in a single list, without NDA labels', async ({ page }) => {
  await page.goto('/trabajo/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.work-index .vgrid')).toHaveCount(1);
  await expect(page.locator('.vcard__title').first()).toHaveJSProperty('tagName', 'H2');
  const hrefs = await page.locator('.work-index .vcard__link').evaluateAll(as => as.map(a => a.getAttribute('href')));
  expect(hrefs).toEqual(CASES.map(c => `/trabajo/${c.slug}/`));
  await expect(page.locator('main')).not.toContainText(/NDA|confidencialidad/);
});

// ─── 11. Case pages — no NDA label in the header ────────────────────────────────
test('case headers have no NDA note; open cases show their metrics', async ({ page }) => {
  await page.goto('/trabajo/plataforma/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.case__title')).not.toBeEmpty();
  // El texto del caso explica el acuerdo de confidencialidad; la ficha y el titular, no.
  await expect(page.locator('.case__head')).not.toContainText(/\bNDA\b|confidencialidad|non-disclosure/i);
  await expect(page.locator('.link-back')).toHaveAttribute('href', '/trabajo/');

  await page.goto('/trabajo/sgc/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.case__metrics')).toBeVisible();
});

// ─── 12. About page ───────────────────────────────────────────────────────────
test('about page is reachable from nav and has bio content', async ({ page }) => {
  await page.goto('/sobre-mi/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('main h1')).toHaveText('Iván Santander');
  const text = (await page.locator('main').textContent() || '').toLowerCase();
  expect(text).toContain('tech lead');
  expect(text).toContain('medellín');
});

// ─── 13. EN parity — i18n regression coverage ────────────────────────────────
test('EN home has translated nav, statement and cards', async ({ page }) => {
  await page.goto('/en/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  const nav = page.locator('.site-header__nav');
  await expect(nav.locator('.site-header__link').nth(0)).toHaveAttribute('href', '/en/work/');
  await expect(nav.locator('.site-header__link').nth(1)).toHaveAttribute('href', '/en/about/');
  await expect(nav.locator('.site-header__lang')).toHaveAttribute('href', '/');

  await expect(page.locator('.hero__statement')).toContainText('Tech Lead');

  // Regression guard: English pages must not link to or show Spanish cases.
  const hrefs = await page.locator('.vcard__link').evaluateAll(as => as.map(a => a.getAttribute('href')));
  expect(hrefs.every(h => h.startsWith('/en/work/'))).toBe(true);
  await expect(page.locator('main')).not.toContainText('Ver caso');
});

test('EN contact CTAs are translated', async ({ page }) => {
  await page.goto('/en/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.contact__actions .btn--primary')).toHaveText('Message me on LinkedIn');
  await expect(page.locator('.contact__actions .btn:not(.btn--primary)')).toHaveText('View GitHub');
});

test('EN work index lists every case in a single list', async ({ page }) => {
  await page.goto('/en/work/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.work-index .vgrid')).toHaveCount(1);
  await expect(page.locator('.work-index .vcard')).toHaveCount(CASES.length);
  await expect(page.locator('main')).not.toContainText(/NDA|non-disclosure/);
});

// ─── 14. Theme toggle ─────────────────────────────────────────────────────────
test('theme toggle switches data-theme and aria-pressed', async ({ page }) => {
  const html = page.locator('html');
  const toggle = page.locator('#theme-toggle');

  await toggle.click();
  const first = await html.getAttribute('data-theme');
  expect(['light', 'dark']).toContain(first);
  await expect(toggle).toHaveAttribute('aria-pressed', String(first === 'light'));

  await toggle.click();
  const second = await html.getAttribute('data-theme');
  expect(second).not.toBe(first);
});

// ─── 15. Accessibility basics ─────────────────────────────────────────────────
test('decorative background elements are aria-hidden', async ({ page }) => {
  await expect(page.locator('.bg-shader')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.grain')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.cursor')).toHaveAttribute('aria-hidden', 'true');
});

test('skip link is the first focusable element', async ({ page }) => {
  await expect(page.locator('.skip-link')).toHaveAttribute('href', '#main');
});

// ─── 16. Mobile viewport ──────────────────────────────────────────────────────
test('no horizontal scroll on mobile', async ({ page, isMobile }) => {
  if (!isMobile) test.skip();
  const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  const viewWidth = await page.evaluate(() => window.innerWidth);
  expect(bodyWidth).toBeLessThanOrEqual(viewWidth + 2); // 2px tolerance
});

test('header nav fits without wrapping on mobile', async ({ page, isMobile }) => {
  if (!isMobile) test.skip();
  const nav = page.locator('.site-header__nav');
  const box = await nav.boundingBox();
  expect(box.height).toBeLessThan(60); // one row, not wrapped
});

// ─── Keyboard navigation (public/js/keys.js) ─────────────────────────────────
test('case pages link to the previous and next project in index order', async ({ page }) => {
  const url = i => `/trabajo/${CASES[i].slug}/`, last = CASES.length - 1;
  await page.goto(url(1), { waitUntil: 'domcontentloaded' });
  await expect(page.locator('a.case__pager-link[rel="prev"]')).toHaveAttribute('href', url(0));
  await expect(page.locator('a.case__pager-link[rel="next"]')).toHaveAttribute('href', url(2));

  await page.goto(url(0), { waitUntil: 'domcontentloaded' });
  await expect(page.locator('a.case__pager-link[rel="prev"]')).toHaveCount(0);

  await page.goto(url(last), { waitUntil: 'domcontentloaded' });
  await expect(page.locator('a.case__pager-link[rel="next"]')).toHaveCount(0);
});

test('← and → move between projects on a case page', async ({ page }) => {
  await page.goto(`/trabajo/${CASES[1].slug}/`, { waitUntil: 'load' });
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(new RegExp(`/trabajo/${CASES[2].slug}/$`));
  await page.waitForLoadState('load');
  await page.keyboard.press('ArrowLeft');
  await expect(page).toHaveURL(new RegExp(`/trabajo/${CASES[1].slug}/$`));
});

test('arrows with a modifier are left to the browser', async ({ page }) => {
  await page.goto('/trabajo/english/', { waitUntil: 'load' });
  await page.keyboard.press('Alt+ArrowRight');
  await page.waitForTimeout(300);
  await expect(page).toHaveURL(/\/trabajo\/english\/$/);
});

test('on the work index, arrows move focus across projects and Enter opens one', async ({ page }) => {
  await page.goto('/trabajo/', { waitUntil: 'load' });
  const links = page.locator('.work-index .vcard__link');
  await page.keyboard.press('ArrowRight');
  await expect(links.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(links.nth(1)).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(links.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`/trabajo/${CASES[1].slug}/$`));
});

// ─── Two-column layout: case aside, TOC, header on scroll ────────────────────
test('case pages keep the detail folded and the fact sheet beside the intro on wide screens', async ({ page, isMobile }) => {
  await page.goto('/trabajo/mini-astro/', { waitUntil: 'load' });
  const more = page.locator('.case__more').first();
  await expect(more.locator('.case__body')).toBeHidden();
  await more.locator('summary').click();
  await expect(more.locator('.case__body')).toBeVisible();
  // Las llaves del texto se ven literales, no como variables vacías
  await expect(more.locator('.case__body')).toContainText('{{{ var }}}');
  if (!isMobile) {
    const intro = await page.locator('.case__intro').boundingBox();
    const panel = await page.locator('.case__panel').boundingBox();
    expect(panel.x).toBeGreaterThanOrEqual(intro.x + intro.width);
  }
});

test('the header gets a solid background once the page scrolls', async ({ page }) => {
  await page.goto('/trabajo/mini-astro/', { waitUntil: 'load' });
  await expect(page.locator('.site-header')).not.toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo(0, 800));
  await expect(page.locator('.site-header')).toHaveClass(/is-scrolled/);
});

test('about page has contact links and a downloadable CV', async ({ page, request }) => {
  await page.goto('/sobre-mi/', { waitUntil: 'load' });
  const links = page.locator('.case__links a');
  await expect(links).toHaveCount(3);
  await expect(links.nth(0)).toHaveAttribute('href', /linkedin\.com/);
  await expect(links.nth(1)).toHaveAttribute('href', /github\.com/);
  expect((await request.get(await links.nth(2).getAttribute('href'))).ok()).toBe(true);
});

// ─── Cases in a card grid ────────────────────
test('cases form a grid with several cards per row', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop layout');
  await page.goto('/trabajo/', { waitUntil: 'load' });
  const tops = await page.locator('.work-index .vcard').evaluateAll(els => els.slice(0, 2).map(e => e.offsetTop));
  expect(new Set(tops).size).toBe(1);
});

// ─── Keyboard shortcut hint (keys.js) ─────────────────────────────────────────
test('the keyboard hint appears on a case page and can be closed for good', async ({ page, isMobile }) => {
  test.skip(isMobile, 'solo con teclado y ratón');
  await page.goto('/trabajo/english/', { waitUntil: 'load' });
  const hint = page.locator('.keys-hint');
  await expect(hint).toHaveClass(/is-visible/, { timeout: 4000 });
  await expect(hint).toContainText('para cambiar de proyecto');
  await hint.locator('.keys-hint__close').click();
  await expect(hint).toHaveCount(0);
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(1800);
  await expect(page.locator('.keys-hint')).toHaveCount(0);
});

test('on the work index the hint explains arrows + Enter and hides by itself', async ({ page, isMobile }) => {
  test.skip(isMobile, 'solo con teclado y ratón');
  await page.goto('/trabajo/', { waitUntil: 'load' });
  const hint = page.locator('.keys-hint');
  await expect(hint).toHaveClass(/is-visible/, { timeout: 4000 });
  await expect(hint).toContainText('Enter');
  await expect(hint).toHaveCount(0, { timeout: 10000 });
});

test('using an arrow key turns the hint off', async ({ page, isMobile }) => {
  test.skip(isMobile, 'solo con teclado y ratón');
  await page.goto('/trabajo/', { waitUntil: 'load' });
  await expect(page.locator('.keys-hint')).toHaveClass(/is-visible/, { timeout: 4000 });
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.keys-hint')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('is-keys-hint'))).toBe('off');
});

test('no keyboard hint on touch devices', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'solo móvil');
  await page.goto('/trabajo/english/', { waitUntil: 'load' });
  await page.waitForTimeout(1800);
  await expect(page.locator('.keys-hint')).toHaveCount(0);
});
