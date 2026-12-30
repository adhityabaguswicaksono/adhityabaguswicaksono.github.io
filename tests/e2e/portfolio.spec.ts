import { expect, test, type Page } from '@playwright/test';

async function openProjects(page: Page) {
  await page.getByRole('link', { name: 'View Projects' }).click();
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
}

test.describe('Portfolio interactions', () => {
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

  test('contact links point to the owner profiles in both languages', async ({ page }) => {
    for (const path of ['/', '/id/']) {
      await page.goto(path);
      const contact = page.locator('#contact');
      await expect(contact.getByRole('link', { name: 'Email', exact: true }))
        .toHaveAttribute('href', 'mailto:adhityabw0703@gmail.com');
      for (const [name, href] of [
        ['LinkedIn', 'https://www.linkedin.com/in/adhitya-bagus-wicaksono/'],
        ['GitHub', 'https://github.com/adhityabaguswicaksono']
      ]) {
        const link = contact.getByRole('link', { name, exact: true });
        await expect(link).toHaveAttribute('href', href);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      }
    }
  });

  test('navigation and Back to Top replace section history entries', async ({ page, isMobile }) => {
    await page.goto('/#about');
    await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
    for (const name of ['Skills', 'Experience', 'Projects', 'Contact']) {
      if (isMobile) await page.getByRole('button', { name: 'Open navigation menu' }).click();
      const navigation = page.getByRole('navigation', { name: isMobile ? 'Mobile navigation' : 'Main navigation' });
      await navigation.getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${name.toLowerCase()}$`));
    }
    await page.getByRole('link', { name: 'Back to Top' }).click();
    await expect(page).toHaveURL(/#home$/);
    await page.goBack();
    await expect(page).toHaveURL('/');
  });

  test('project dialog shows E-CPO and closes on backdrop', async ({ page }) => {
    await openProjects(page);
    const title = 'E-CPO (Electronic Crude Palm Oil)';
    const trigger = page.getByRole('button', { name: `View project: ${title}`, exact: true });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: title });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Overview' })).toBeVisible();
    await page.mouse.click(2, 2);
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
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

});

test.describe('Multilingual portfolio', () => {
  test('localized project titles and grouped galleries remain accessible', async ({ page }) => {
    for (const [path, action, close] of [
      ['/', 'View project', 'Close project details'],
      ['/id/', 'Lihat proyek', 'Tutup detail proyek']
    ]) {
      await page.goto(path);
      await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
      const title = 'UUD RI 1945';
      await page.getByRole('button', { name: `${action}: ${title}`, exact: true }).click();
      const dialog = page.getByRole('dialog', { name: title });
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole('img')).toHaveCount(6);
      await expect(dialog.locator('figure')).toHaveCount(4);
      await dialog.getByRole('button', { name: close }).click();
      await expect(dialog).toBeHidden();
    }
  });

  test.describe('Locale routes', () => {
    test('locale routes render the matching document language and profile', async ({ request }) => {
      const english = await request.get('/');
      const indonesian = await request.get('/id/');

      expect(english.ok()).toBeTruthy();
      expect(indonesian.ok()).toBeTruthy();
      const enHtml = await english.text();
      const idHtml = await indonesian.text();
      expect(enHtml).toContain('<html lang="en">');
      expect(idHtml).toContain('<html lang="id">');
      expect(enHtml).toContain('I build responsive web interfaces');
      expect(idHtml).toContain('Saya membangun antarmuka web yang responsif');
    });
  });
  test.describe('Language switching', () => {
    test('language switching preserves the section and localizes project details', async ({ page, isMobile }) => {
      await page.goto('/#projects');
      await expect(page).toHaveURL(/#projects$/);
      await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
      if (isMobile) await page.getByRole('button', { name: 'Open navigation menu' }).click();
      await page.getByRole('link', { name: 'Bahasa Indonesia' }).click();

      await expect(page).toHaveURL(/\/id\/#projects$/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'id');
      await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
      await expect(page.getByRole('heading', { name: 'Proyek', exact: true })).toBeVisible();
      await page.getByRole('button', { name: /Lihat proyek:/ }).first().click();
      const dialog = page.getByRole('dialog');
      await expect(dialog.getByRole('heading', { name: 'Ringkasan' })).toBeVisible();
      await dialog.getByRole('button', { name: 'Tutup detail proyek' }).click();
      await expect(dialog).toBeHidden();

      if (isMobile) await page.getByRole('button', { name: 'Buka menu', exact: true }).click();
      await page.getByRole('link', { name: 'English' }).click();
      await expect(page).toHaveURL(/\/#projects$/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
    });

    test('language changes replace the current history entry', async ({ page, isMobile }) => {
      await page.goto('/#about');
      await page.goto('/#projects');
      await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
      if (isMobile) await page.getByRole('button', { name: 'Open navigation menu' }).click();
      await page.getByRole('link', { name: 'Bahasa Indonesia' }).click();
      await expect(page).toHaveURL(/\/id\/#projects$/);
      await page.goBack();
      await expect(page).toHaveURL(/\/#about$/);
    });
  });
  test.describe('SEO and status pages', () => {
    const origin = 'https://adhityabaguswicaksono.github.io';

    test('localized pages expose matching SEO and reciprocal language links', async ({ request }) => {
      for (const locale of ['en', 'id'] as const) {
        const path = locale === 'en' ? '/' : '/id/';
        const response = await request.get(path);
        expect(response.ok()).toBeTruthy();
        const html = await response.text();
        expect(html).toContain(`<html lang="${locale}">`);
        expect(html).toContain(`rel="canonical" href="${origin}${path}"`);
        expect(html).toContain(`property="og:url" content="${origin}${path}"`);
        expect(html).toContain(`property="og:locale" content="${locale === 'en' ? 'en_US' : 'id_ID'}"`);
        expect(html).toContain(`og-portfolio${locale === 'id' ? '-id' : ''}.png`);
        for (const [language, href] of [['en', `${origin}/`], ['id', `${origin}/id/`], ['x-default', `${origin}/`]]) {
          expect(html).toContain(`hreflang="${language}" href="${href}"`);
        }
        expect(html).toContain(locale === 'id' ? 'Jelajahi portofolio' : 'Explore Adhitya');
      }
    });

    test('maintenance pages are localized and excluded from indexing', async ({ request }) => {
      for (const [path, lang, title] of [
        ['/maintenance/', 'en', 'Back soon.'],
        ['/id/maintenance/', 'id', 'Sebentar lagi kembali.']
      ]) {
        const response = await request.get(path);
        expect(response.ok()).toBeTruthy();
        const html = await response.text();
        expect(html).toContain(`<html lang="${lang}">`);
        expect(html).toContain(title);
        expect(html).toContain('noindex, follow');
      }
    });
  });
  test.describe('Responsive layout and keyboard focus', () => {
    test('localized layouts fit desktop, tablet, and narrow mobile', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const width of [320, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        for (const path of ['/', '/id/']) {
          await page.goto(path);
          await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
          const overflow = await page.evaluate(() => ({
            page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            clipped: Array.from(document.querySelectorAll<HTMLElement>('h1, h2, h3, .nav-link, .language-switcher a, .control'))
              .filter((element) => element.getClientRects().length && element.clientWidth > 0 &&
                element.scrollWidth > element.clientWidth + 1)
              .map((element) => element.textContent?.trim())
          }));
          expect(overflow.page, `${path} at ${width}px`).toBeLessThanOrEqual(1);
          expect(overflow.clipped, `${path} at ${width}px`).toEqual([]);
          if (width === 320 && path === '/id/') {
            await page.getByRole('button', { name: /Lihat proyek:/ }).first().click();
            const dialog = page.getByRole('dialog');
            await expect(dialog).toBeVisible();
            const dimensions = await dialog.evaluate((element) => ({
              width: element.clientWidth,
              scrollWidth: element.scrollWidth
            }));
            expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width + 1);
            await dialog.getByRole('button', { name: 'Tutup detail proyek' }).click();
            await expect(dialog).toBeHidden();
          }
        }
      }
    });

    test('keyboard language selection restores navigation focus', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('header.navigation')).toHaveAttribute('data-navigation-ready', 'true');
      const menu = page.getByRole('button', { name: 'Open navigation menu' });
      const mobile = await menu.isVisible();
      if (mobile) await menu.click();
      const language = page.getByRole('link', { name: 'Bahasa Indonesia' });
      await language.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/\/id\/$/);
      if (mobile) {
        await expect(page.getByRole('button', { name: 'Buka menu', exact: true })).toBeFocused();
      } else {
        await expect(page.getByRole('link', { name: 'Bahasa Indonesia' })).toBeFocused();
      }
    });
  });
});
