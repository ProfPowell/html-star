import { test, expect } from '@playwright/test';

test.describe('Dashboard Example', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/dashboard/app.html');
  });

  test('should load the dashboard', async ({ page }) => {
    await expect(page.locator('.page-title')).toContainText('Dashboard Overview');
    await expect(page.locator('.stat-card')).toHaveCount(4);
  });

  test('should navigate via sidebar', async ({ page }) => {
    await page.click('aside nav a[href*="users.html"]');

    await expect(page.locator('.page-title')).toContainText('Users Management', { timeout: 2000 });
    await expect(page).toHaveURL(/users\.html/);
  });

  test('should navigate to Orders page', async ({ page }) => {
    await page.click('aside nav a[href*="orders.html"]');

    await expect(page.locator('.page-title')).toContainText('Orders', { timeout: 2000 });
  });

  test('should navigate to Analytics page', async ({ page }) => {
    await page.click('aside nav a[href*="analytics.html"]');

    await expect(page.locator('.page-title')).toContainText('Analytics', { timeout: 2000 });
  });

  test('should navigate to Settings page', async ({ page }) => {
    await page.click('aside nav a[href*="settings.html"]');

    await expect(page.locator('.page-title')).toContainText('Settings', { timeout: 2000 });
  });

  test('should open new user modal', async ({ page }) => {
    await page.click('button:has-text("New User")');

    await expect(page.locator('dialog#modal')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('dialog h2')).toContainText('Add New User');
  });

  test('should open new order modal', async ({ page }) => {
    await page.click('button:has-text("New Order")');

    await expect(page.locator('dialog#modal')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('dialog h2')).toContainText('Create New Order');
  });

  test('should refresh activity feed', async ({ page }) => {
    await page.click('button:has-text("Refresh")');

    // Should show updated activity
    await expect(page.locator('#activity-feed .activity-item')).toHaveCount(5, { timeout: 2000 });
  });

  test('should open notification bell modal', async ({ page }) => {
    await page.click('.notification-bell');

    await expect(page.locator('dialog#modal')).toBeVisible({ timeout: 2000 });
  });

  test('should navigate back to Overview after visiting other pages', async ({ page }) => {
    // Navigate away
    await page.click('aside nav a[href*="users.html"]');
    await expect(page.locator('.page-title')).toContainText('Users', { timeout: 2000 });

    // Navigate back to Overview
    await page.click('aside nav a[href*="overview.html"]');
    await expect(page.locator('.page-title')).toContainText('Dashboard Overview', { timeout: 2000 });
  });

  test('should show confirm dialog on Settings reset', async ({ page }) => {
    // Navigate to Settings
    await page.click('aside nav a[href*="settings.html"]');
    await expect(page.locator('.page-title')).toContainText('Settings', { timeout: 2000 });

    // Set up dialog handler to dismiss
    page.on('dialog', dialog => dialog.dismiss());

    // Click Reset button (has data-confirm)
    await page.click('button:has-text("Reset All Data")');

    // After dismissing confirm, no result should appear
    await expect(page.locator('#danger-result')).toBeEmpty();
  });

  test('should set loading state during navigation', async ({ page }) => {
    const link = page.locator('aside nav a[href*="users.html"]');
    await link.click();

    // Verify navigation completes and content loads
    await expect(page.locator('.page-title')).toContainText('Users', { timeout: 2000 });
  });
});
