import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page1.goto('chrome-error://chromewebdata/');
  await expect.soft(title).toHaveText();
  
});