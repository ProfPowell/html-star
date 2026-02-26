import { test, expect } from '@playwright/test';

test.describe('Live Search Example', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/live-search/demos/search-demo.html');
  });

  test('should load the search page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Live Search');
    await expect(page.locator('input[type="search"]')).toBeVisible();
  });

  test('should show initial state', async ({ page }) => {
    await expect(page.locator('#results')).toContainText('Start typing to search');
  });

  test('should search for users', async ({ page }) => {
    await expect(page.locator('#search-input')).toBeVisible();
    const responsePromise = page.waitForResponse(/\/examples\/live-search\/api\/search\.html/);
    await page.locator('#search-input').fill('alice');
    await responsePromise;
    const results = page.locator('#results .result-item');
    await expect(results).toHaveCount(5, { timeout: 2000 });
    await expect(results.first()).toBeVisible();
    await expect(page.locator('#results')).toContainText('Alice');
  });

  test('should replace placeholder after search', async ({ page }) => {
    await expect(page.locator('#search-input')).toBeVisible();
    const responsePromise = page.waitForResponse(/\/examples\/live-search\/api\/search\.html/);
    await page.locator('#search-input').fill('bob');
    await responsePromise;
    const results = page.locator('#results .result-item');
    await expect(results).toHaveCount(5, { timeout: 2000 });
    await expect(results.first()).toBeVisible();
    await expect(page.locator('#results .no-results')).toHaveCount(0);
  });
});
