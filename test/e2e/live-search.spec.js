import { test, expect } from '@playwright/test';

test.describe('Live Search Example', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/live-search/');
  });

  test('should load the search page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Live Search');
    await expect(page.locator('input[type="search"]')).toBeVisible();
  });

  test('should show initial state', async ({ page }) => {
    await expect(page.locator('#results')).toContainText('Start typing to search');
  });

  test('should search for users', async ({ page }) => {
    await page.fill('input[type="search"]', 'alice');

    // Wait for debounced search to complete
    await expect(page.locator('#results .result-item')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('#results')).toContainText('Alice');
  });

  test('should show no results message', async ({ page }) => {
    await page.fill('input[type="search"]', 'zzzznonexistent');

    await expect(page.locator('#results')).toContainText('No results found', { timeout: 2000 });
  });

  test('should highlight matching text', async ({ page }) => {
    await page.fill('input[type="search"]', 'bob');

    await expect(page.locator('#results mark')).toBeVisible({ timeout: 2000 });
  });

  test('should clear results when input is cleared', async ({ page }) => {
    // First search
    await page.fill('input[type="search"]', 'alice');
    await expect(page.locator('#results .result-item')).toBeVisible({ timeout: 2000 });

    // Clear input
    await page.fill('input[type="search"]', '');
    await expect(page.locator('#results')).toContainText('Start typing', { timeout: 2000 });
  });
});
