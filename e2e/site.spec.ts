import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone', width: 400, height: 800 },
];

test.describe('AC-3: the hero headline is visible without scrolling', () => {
  for (const vp of viewports) {
    test(`at ${vp.name} width`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      const claim = page.getByRole('heading', { level: 1 });
      await expect(claim).toBeInViewport({ ratio: 1 });
    });
  }

  test('in Portuguese at /pt/', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 800 });
    await page.goto('/pt/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Trabalho real vira evidência.');
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 });
  });

  test('without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 400, height: 800 } });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#people')).toContainText('Alice Salim');
    await context.close();
  });
});

test.describe('AC-8: accessibility in both themes', () => {
  for (const [colorScheme, path] of [['dark', '/'], ['light', '/'], ['dark', '/pt/'], ['light', '/pt/']] as const) {
    test(`axe has no serious or critical violations (${colorScheme}, ${path})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(blocking.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }

  test('keyboard reaches the skip link first, with a visible focus ring', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    const outline = await skip.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe('none');
  });

  test('reduced motion leaves no running animations on the page', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    expect(running).toBe(0);
  });
});

test('the theme toggle shows the matching icon, switches theme and remembers it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const toggle = page.locator('.theme-toggle');
  await expect(toggle).toHaveAccessibleName('Switch to light theme');
  await expect(toggle.locator('.theme-icon--sun')).toBeVisible();
  await expect(toggle.locator('.theme-icon--moon')).toBeHidden();
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAccessibleName('Switch to dark theme');
  await expect(toggle.locator('.theme-icon--moon')).toBeVisible();
  await expect(toggle.locator('.theme-icon--sun')).toBeHidden();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('section navigation is available on phones', async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 800 });
  await page.goto('/');
  await expect(page.locator('.nav a[href="#vision"]')).toBeAttached();
  await expect(page.locator('.nav a[href="#belief"]')).toBeVisible();
  await expect(page.locator('.lang-switch')).toBeVisible();
  await expect(page.locator('.theme-toggle')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});

test('each language has its own PNG share image with absolute URLs from SITE_URL', async ({ page, request }) => {
  for (const [path, pattern] of [['/', /^http:\/\/localhost:4173\/opengraph-image[^/]*\.png/], ['/pt/', /^http:\/\/localhost:4173\/pt\/opengraph-image[^/]*\.png/]] as const) {
    await page.goto(path);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og).toMatch(pattern);
    const res = await request.get(new URL(og!).pathname);
    expect(res.headers()['content-type']).toBe('image/png');
  }
});

test('English is the default and the header switches language', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'Ver em português' }).click();
  await expect(page).toHaveURL(/\/pt\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'http://localhost:4173/');
  await page.getByRole('link', { name: 'View in English' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('unknown URLs get the bilingual 404 page', async ({ page }) => {
  const res = await page.goto('/does-not-exist/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page does not exist.');
  await expect(page.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', '/pt/');
});

test('the page makes no request outside its own origin', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (req) => {
    if (!req.url().startsWith('http://localhost')) external.push(req.url());
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
});

test('anchor navigation reaches every section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  for (const id of ['belief', 'vision', 'ecosystem', 'way', 'manifesto', 'people', 'contact']) {
    await page.locator(`.nav a[href="#${id}"]`).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});
