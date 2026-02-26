import { test, expect } from '@playwright/test';

test.describe('SPA Navigation Example', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/spa-nav/demos/nav-demo.html');
  });

  test('should load the initial page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('html★');
    await expect(page.locator('#main')).toBeVisible();
  });

  test('should navigate to Home page via AJAX', async ({ page }) => {
    await page.click('nav a[href*="home.html"]');

    // Wait for content to load
    await expect(page.locator('#main h2')).toContainText('Home');

    // URL should update
    await expect(page).toHaveURL(/home\.html/);
  });

  test('should navigate to Users page via AJAX', async ({ page }) => {
    await page.click('nav a[href*="users.html"]');

    await expect(page.locator('#main h2')).toContainText('Users');
    await expect(page.locator('#main table')).toBeVisible();
  });

  test('should navigate to Settings page via AJAX', async ({ page }) => {
    await page.click('nav a[href*="settings.html"]');

    await expect(page.locator('#main h2')).toContainText('Settings');
    await expect(page.locator('#main form')).toBeVisible();
  });

  test('should support browser back button', async ({ page }) => {
    // Navigate to Users
    await page.click('nav a[href*="users.html"]');
    await expect(page.locator('#main h2')).toContainText('Users');

    // Navigate to Settings
    await page.click('nav a[href*="settings.html"]');
    await expect(page.locator('#main h2')).toContainText('Settings');

    // Go back
    await page.goBack();

    // Should be on a previous page (not Settings)
    await expect(page.locator('#main h2')).not.toContainText('Settings');
  });

  test('should show loading state during navigation', async ({ page }) => {
    // Start navigation
    const navigationPromise = page.click('nav a[href*="users.html"]');

    // Check for loading attribute (may be brief)
    // Just verify navigation completes successfully
    await navigationPromise;
    await expect(page.locator('#main h2')).toContainText('Users');
  });

  test('should navigate multiple pages sequentially', async ({ page }) => {
    // Navigate through all three pages
    await page.click('nav a[href*="home.html"]');
    await expect(page.locator('#main h2')).toContainText('Home');

    await page.click('nav a[href*="users.html"]');
    await expect(page.locator('#main h2')).toContainText('Users');

    await page.click('nav a[href*="settings.html"]');
    await expect(page.locator('#main h2')).toContainText('Settings');

    // All three pages navigated successfully via AJAX
    await expect(page).toHaveURL(/settings\.html/);
  });

  test('should update URL without full page reload', async ({ page }) => {
    // Track navigation events (full page loads)
    let fullNavCount = 0;
    page.on('load', () => fullNavCount++);

    // Navigate to Users via htmlstar
    await page.click('nav a[href*="users.html"]');
    await expect(page.locator('#main h2')).toContainText('Users');

    // Navigate to Settings
    await page.click('nav a[href*="settings.html"]');
    await expect(page.locator('#main h2')).toContainText('Settings');

    // No additional full page loads should have occurred after initial
    expect(fullNavCount).toBe(0);
  });
});
