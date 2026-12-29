import { expect, test, type Page } from '@playwright/test';

async function openProjects(page: Page) {
  await page.getByRole('link', { name: 'View Projects' }).click();
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('navigation selects sections and updates the active link', async ({ page, isMobile }) => {
  const navigation = page.getByRole('navigation', { name: isMobile ? 'Mobile navigation' : 'Main navigation' });
  if (isMobile) await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await navigation.getByRole('link', { name: 'Skills' }).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(page.locator('#skills')).toBeInViewport();
  await expect.poll(() => page.locator('#skills').evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(120);
  if (isMobile) {
    await expect(navigation).toBeHidden();
    await expect(page.locator('.desktop-links a[href="#skills"]')).toHaveAttribute('aria-current', 'location');
    const toggle = page.getByRole('button', { name: 'Open navigation menu' });
    const bounds = await toggle.boundingBox();
    if (!bounds) throw new Error('Mobile navigation toggle is not visible');
    await page.touchscreen.tap(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  }
  await expect(navigation.getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'location');
  await navigation.getByRole('link', { name: 'Experience' }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator('#experience')).toBeInViewport();
});

test('mobile menu opens, closes and restores scrolling', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile menu is only displayed on mobile');
  const toggle = page.getByRole('button', { name: 'Open navigation menu' });
  await toggle.click();
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('button', { name: 'Close navigation menu' }).locator('svg')).toHaveAttribute('width', '16');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('');
});

test('project dialog opens, keeps header and footer fixed, and restores focus', async ({ page }) => {
  await openProjects(page);
  const trigger = page.getByRole('button', { name: /^View project:/ }).first();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)));
  await expect(dialog.getByRole('button', { name: 'Close project details' })).toBeFocused();
  await expect(dialog.getByRole('button', { name: 'Close project details' })).toHaveCSS('width', '48px');
  await expect(dialog.getByRole('button', { name: 'Close project details' }).locator('svg')).toHaveAttribute('width', '16');
  const details = dialog.getByRole('region', { name: 'Project information' });
  const header = dialog.getByRole('heading', { level: 2 });
  const titleBounds = await header.boundingBox();
  const closeBounds = await dialog.getByRole('button', { name: 'Close project details' }).boundingBox();
  expect(Math.abs((titleBounds!.y + titleBounds!.height / 2) - (closeBounds!.y + closeBounds!.height / 2))).toBeLessThan(1);
  const footer = dialog.getByRole('button', { name: 'Close', exact: true });
  const before = await header.boundingBox();
  const footerBefore = await footer.boundingBox();
  await details.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  expect((await header.boundingBox())?.y).toBe(before?.y);
  expect((await footer.boundingBox())?.y).toBe(footerBefore?.y);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('');
});

test('modal scroll lock preserves page and navigation width', async ({ page }) => {
  await openProjects(page);
  const measure = () => page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    body: document.body.getBoundingClientRect().width,
    nav: document.querySelector('header.navigation')?.getBoundingClientRect().width
  }));
  const before = await measure();
  await page.getByRole('button', { name: /^View project:/ }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await measure()).toEqual(before);
  await page.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  expect(await measure()).toEqual(before);
});

test('Back to Top returns to the introduction', async ({ page }) => {
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.getByRole('link', { name: 'Back to Top' }).click();
  await expect(page).toHaveURL(/#home$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
});

test('reveal animation runs when content enters the viewport', async ({ page }) => {
  const card = page.locator('#projects .grid-item').last();
  await expect(card).toHaveAttribute('data-reveal', 'pending');
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('data-reveal', 'shown');
  await expect(card).toHaveCSS('opacity', '1');
});

test('reduced motion keeps content available and closes dialogs immediately', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
  await expect(page.locator('#projects .grid-item').last()).not.toHaveAttribute('data-reveal', 'pending');
  await openProjects(page);
  await page.getByRole('button', { name: /^View project:/ }).first().click();
  await expect(page.getByRole('dialog')).toHaveCSS('animation-name', 'none');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('icon buttons use square sizes and share button states', async ({ page, isMobile }) => {
  await page.goto('/?components');
  const iconButton = page.getByRole('button', { name: 'Ghost icon button' });
  await expect(iconButton).toBeVisible();
  const bounds = await iconButton.boundingBox();
  expect(bounds?.width).toBe(56);
  expect(bounds?.height).toBe(56);
  await expect(iconButton.locator('svg')).toHaveAttribute('width', '24');
  await expect(page.getByRole('button', { name: 'Disabled icon button' })).toBeDisabled();
  if (!isMobile) {
    const button = page.getByRole('button', { name: 'Ghost', exact: true });
    await button.hover();
    await expect(button).toHaveCSS('color', 'rgb(16, 83, 196)');
    const hoverColor = await button.evaluate((element) => getComputedStyle(element).color);
    await iconButton.hover();
    await expect(iconButton).toHaveCSS('color', hoverColor);
    await page.mouse.down();
    await expect(iconButton).toHaveCSS('transform', 'matrix(0.97, 0, 0, 0.97, 0, 0)');
    await page.mouse.up();
  }
});
