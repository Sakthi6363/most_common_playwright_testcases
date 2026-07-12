const { test, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');
const { testData } = require('../utils/testData');

test.describe('Login flow', () => {
  test('valid login', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openLogin();
    await authPage.login(testData.validUser.email, testData.validUser.password);
    await expect(page).toHaveURL(/\/logged-in/);
  });

  test('invalid login', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openLogin();
    await authPage.login(testData.invalidUser.email, testData.invalidUser.password);
    await expect(page.locator('body')).toContainText('Your email or password is incorrect!');
  });

  test('empty fields', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openLogin();
    await authPage.login('', '');
    await expect(page.locator('body')).toContainText('Email Address');
  });
});
