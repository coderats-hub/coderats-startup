import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone', width: 400, height: 800 },
];

test.describe('AC-3: the hero claim is visible without scrolling', () => {
  for (const vp of viewports) {
    test(`at ${vp.name} width`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      const claim = page.getByText('Nenhuma versão é definitiva.').first();
      await expect(claim).toBeInViewport({ ratio: 1 });
    });
  }

  test('without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 400, height: 800 } });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByText('Nenhuma versão é definitiva.').first()).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#pessoas')).toContainText('Alice Salim');
    await context.close();
  });
});

test.describe('AC-8: accessibility in both themes', () => {
  for (const colorScheme of ['dark', 'light'] as const) {
    test(`axe has no serious or critical violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/');
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(blocking.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }

  test('keyboard reaches the skip link first, with a visible focus ring', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    const outline = await skip.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe('none');
  });

  test('reduced motion shows the final state with no running animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const names = await page.locator('.diff del').evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
    expect(names.every((n) => n === 'none')).toBe(true);
  });
});

test('the theme toggle switches to the opposite theme and remembers it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const toggle = page.locator('.theme-toggle');
  await expect(toggle).toHaveText('Usar tema claro');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveText('Usar tema escuro');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('high-contrast mode keeps a real strike-through on removed lines', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  const decoration = await page.locator('.diff del').first().evaluate((el) => getComputedStyle(el).textDecorationLine);
  expect(decoration).toContain('line-through');
});

test('section navigation is available on phones', async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 800 });
  await page.goto('/');
  await expect(page.locator('.nav a[href="#visao"]')).toBeAttached();
  await expect(page.locator('.nav a[href="#crenca"]')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});

test('social preview image is a PNG with absolute URLs from SITE_URL', async ({ page, request }) => {
  await page.goto('/');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(og).toMatch(/^http:\/\/localhost:4173\/opengraph-image\.png/);
  const res = await request.get(new URL(og!).pathname);
  expect(res.headers()['content-type']).toBe('image/png');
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
  for (const id of ['crenca', 'visao', 'ecossistema', 'jeito', 'manifesto', 'pessoas']) {
    await page.locator(`.nav a[href="#${id}"]`).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});
