import { test, expect } from '@playwright/test';

test.describe('Vanilla Breeze Integration', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/vanilla-breeze/app.html');
    await page.waitForLoadState('networkidle');
  });

  test('should load the app with navigation', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('html★');
    await expect(page.locator('aside nav a')).toHaveCount(4);
  });

  test('should navigate to About page', async ({ page }) => {
    const responsePromise = page.waitForResponse(/about\.html/);
    await page.click('aside nav a[href*="about.html"]');
    await responsePromise;

    await expect(page.locator('#content h2')).toContainText('About', { timeout: 5000 });
    await expect(page).toHaveURL(/about\.html/);
  });

  test('should navigate to Products page', async ({ page }) => {
    const responsePromise = page.waitForResponse(/products\.html/);
    await page.click('aside nav a[href*="products.html"]');
    await responsePromise;

    await expect(page.locator('#content h2')).toContainText('Products', { timeout: 5000 });
  });

  test('should navigate to Contact page', async ({ page }) => {
    const responsePromise = page.waitForResponse(/contact\.html/);
    await page.click('aside nav a[href*="contact.html"]');
    await responsePromise;

    await expect(page.locator('#content h2')).toContainText('Contact', { timeout: 5000 });
  });

  test('should support browser back after navigation', async ({ page }) => {
    const responsePromise = page.waitForResponse(/about\.html/);
    await page.click('aside nav a[href*="about.html"]');
    await responsePromise;
    await expect(page.locator('#content h2')).toContainText('About', { timeout: 5000 });

    const responsePromise2 = page.waitForResponse(/products\.html/);
    await page.click('aside nav a[href*="products.html"]');
    await responsePromise2;
    await expect(page.locator('#content h2')).toContainText('Products', { timeout: 5000 });

    await page.goBack();
    await expect(page.locator('#content h2')).not.toContainText('Products', { timeout: 5000 });
  });

  test('should open modal dialog', async ({ page }) => {
    await page.click('button:has-text("Open Modal")');

    await expect(page.locator('dialog#modal')).toBeVisible({ timeout: 2000 });
  });

  test('should have initial items in scroll list', async ({ page }) => {
    await expect(page.locator('#items-list .item-card')).toHaveCount(3);
  });
});
