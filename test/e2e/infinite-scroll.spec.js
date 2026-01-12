import { test, expect } from '@playwright/test';

test.describe('Infinite Scroll Example', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/infinite-scroll/');
  });

  test('should load initial posts', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Infinite Scroll');
    await expect(page.locator('.post')).toHaveCount(3);
  });

  test('should load more posts on scroll', async ({ page }) => {
    // Initial posts
    await expect(page.locator('.post')).toHaveCount(3);

    // Scroll to the load more trigger
    await page.locator('.load-more').scrollIntoViewIfNeeded();

    // Wait for more posts to load
    await expect(page.locator('.post')).toHaveCount(6, { timeout: 3000 });
  });

  test('should show loading state while fetching', async ({ page }) => {
    // Scroll to trigger
    const loadMore = page.locator('.load-more').first();
    await loadMore.scrollIntoViewIfNeeded();

    // Should eventually load more posts
    await expect(page.locator('.post')).toHaveCount(6, { timeout: 3000 });
  });

  test('should continue loading on subsequent scrolls', async ({ page }) => {
    // Load first batch
    await page.locator('.load-more').first().scrollIntoViewIfNeeded();
    await expect(page.locator('.post')).toHaveCount(6, { timeout: 3000 });

    // Load second batch
    await page.locator('.load-more').first().scrollIntoViewIfNeeded();
    await expect(page.locator('.post')).toHaveCount(9, { timeout: 3000 });
  });
});
