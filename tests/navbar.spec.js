const { test, expect } = require('@playwright/test');

test.describe('Navigation bar', () => {
  test('navigates to home, products, contact, and login', async ({ page }) => {
    await page.goto('/');
    await page.locator('a[href="/products"]').click();
    await expect(page).toHaveURL(/\/products/);
    await page.locator('a[href="/contact_us"]').click();
    await expect(page).toHaveURL(/\/contact_us/);
    await page.locator('a[href="/login"]').click();
    await expect(page).toHaveURL(/\/login/);
  });
});
