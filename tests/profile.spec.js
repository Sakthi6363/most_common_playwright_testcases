const { test, expect } = require('@playwright/test');

test.describe('Profile', () => {
  test('profile page loads', async ({ page }) => {
    await page.goto('/view_account_detail');
    await expect(page.locator('body')).toContainText('Account Details');
  });
});
