import { test, expect } from '@playwright/test';

test.describe('Forms Example', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/forms/');
  });

  test('should load the forms page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Form Handling');
    await expect(page.locator('form')).toHaveCount(2);
  });

  test('should submit contact form', async ({ page }) => {
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'test@example.com');
    await page.fill('#message', 'This is a test message');

    await page.click('form[action="/api/contact"] button[type="submit"]');

    // Wait for success message
    await expect(page.locator('#contact-result .success')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('#contact-result')).toContainText('Message sent');
  });

  test('should submit subscribe form', async ({ page }) => {
    await page.fill('form[action="/api/subscribe"] input[type="email"]', 'subscriber@example.com');
    await page.click('form[action="/api/subscribe"] button[type="submit"]');

    await expect(page.locator('#subscribe-result .success')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('#subscribe-result')).toContainText('subscribed');
  });

  test('should persist form values', async ({ page }) => {
    // Fill in values
    await page.fill('#name', 'Persistent User');
    await page.fill('#email', 'persist@example.com');

    // Reload page
    await page.reload();

    // Values should be restored
    await expect(page.locator('#name')).toHaveValue('Persistent User');
    await expect(page.locator('#email')).toHaveValue('persist@example.com');

    // Clean up: clear localStorage
    await page.evaluate(() => {
      localStorage.removeItem('htmlstar:contact-name');
      localStorage.removeItem('htmlstar:contact-email');
      localStorage.removeItem('htmlstar:contact-message');
    });
  });
});
