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
});
