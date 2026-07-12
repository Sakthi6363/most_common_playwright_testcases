const { test, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');

test.describe('Logout', () => {
  test('logs out and redirects to login', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openLogin();
    await authPage.logout();
    await expect(page).toHaveURL(/\/login/);
  });
});
