import { test, expect } from '@playwright/test';

test.describe('Contact Form Demo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/forms/demos/contact-form.html');
  });

  test('should load the contact form', async ({ page }) => {
    await expect(page.locator('form[action="/examples/forms/api/contact.html"]')).toBeVisible();
    await expect(page.locator('#contact-result')).toBeAttached();
  });

  test('should submit contact form', async ({ page }) => {
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'test@example.com');
    await page.fill('#message', 'This is a test message');

    await page.click('form[action="/examples/forms/api/contact.html"] button[type="submit"]');

    await expect(page.locator('#contact-result .success')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('#contact-result')).toContainText('Message sent');
  });

  test('should persist form values', async ({ page }) => {
    await page.fill('#name', 'Persistent User');
    await page.fill('#email', 'persist@example.com');

    await page.reload();

    await expect(page.locator('#name')).toHaveValue('Persistent User');
    await expect(page.locator('#email')).toHaveValue('persist@example.com');

    await page.evaluate(() => {
      localStorage.removeItem('htmlstar:contact-name');
      localStorage.removeItem('htmlstar:contact-email');
      localStorage.removeItem('htmlstar:contact-message');
    });
  });
});

test.describe('Subscribe Form Demo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/examples/forms/demos/subscribe-form.html');
  });

  test('should load the subscribe form', async ({ page }) => {
    await expect(page.locator('form[action="/examples/forms/api/subscribe.html"]')).toBeVisible();
    await expect(page.locator('#subscribe-result')).toBeAttached();
  });

  test('should submit subscribe form', async ({ page }) => {
    await page.fill('#subscribe-email', 'subscriber@example.com');
    await page.click('form[action="/examples/forms/api/subscribe.html"] button[type="submit"]');

    await expect(page.locator('#subscribe-result .success')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('#subscribe-result')).toContainText("You're subscribed");
  });
});
