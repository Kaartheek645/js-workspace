import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.devsyncoffice.com/');
  await page.getByRole('link', { name: 'Sign In', exact: true }).click();
  await page.goto('https://www.devsyncoffice.com/userui/auth/login');
  await page.getByRole('textbox', { name: 'Username *' }).click();
  await page.getByRole('textbox', { name: 'Username *' }).fill('kaartheekreddym@syncoffice.com');
  await page.getByRole('button', { name: 'Sign in to your account' }).click();
  await page.getByRole('radio', { name: 'Test License' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Enter Password...' }).click();
  await page.getByRole('textbox', { name: 'Enter Password...' }).fill('Karthik@645');
  await page.getByRole('button', { name: 'Login' }).click();
});