const { test, expect } = require('@playwright/test');

test.describe('Home page', () => {
  test('home page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/);
  });

  test('displays featured products', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.features_items')).toBeVisible();
  });
});
