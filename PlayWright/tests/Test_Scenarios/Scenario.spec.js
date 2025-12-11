import {test,expect} from '@playwright/test'  
import dotenv from 'dotenv'
import path from 'path'

// dotenv.config({ path: path.resolve(__dirname, 'Test_data/.env') });
 dotenv.config({ path: path.resolve(__dirname, '..', 'Test_data/.env') });

test('Master Test Scenario', async({page}) => {
  const appurl = process.env.url 
  const username = process.env.uname 
  const password = process.env.password

  await page.goto(appurl);
  await page.locator("//a[.='Sign In']").click();
  await page.locator("//input[@placeholder='Enter Username...']").fill(username);
  await page.waitForTimeout(2000);
  await page.locator("//button[.='Continue']").click();
  await page.locator("//button[@id='radio-1']").click();
  await page.locator("//button[.='Continue']").click();
  await page.waitForTimeout(2000);
  await page.locator("//input[@type='password']").fill(password);
  await page.locator("//button[.='Login']").click();
  await page.waitForTimeout(2000);
  await page.locator("//span[.='Integrations Hub']").click();
  await page.locator("//a[.='Lead Link Generator']").click();
  await page.locator("//a[@aria-label = 'Add']").click();
  await page.waitForTimeout(2000);
  // Company Name;
  await page.locator("//input[@placeholder='Enter Name']").fill("QA Demo");
  await page.locator("//div[contains(@class,'grid-cols-1')]/div[2]/button").click();
  await page.locator("//input[@placeholder='Search Company Name...']").fill("SyncOffice_Testing");
  await page.waitForTimeout(2000);
  await page.locator("//div[contains(text(),'SyncOffice_Testing')]").click();
  await page.waitForTimeout(1000);
  // Role

  await page.locator("//div[contains(text(),'Select Role')]").click();
  await page.locator("//input[@placeholder='Search Role...']").fill("Staff");
  await page.waitForTimeout(2000);
  await page.locator("//div[contains(text(),'Staff')]").click();
  // await page.locator("//div[contains(@class,'w-full relative')]//div[contains(@class,'truncate text-sm')]");
  await page.locator("//div[.='Select Category']").click();
  await page.locator("//input[@placeholder='Search Category...']").fill("Finance data");
  await page.waitForTimeout(2000);
  await page.locator("//div[contains(text(),'Finance data')]").click();
  await page.waitForTimeout(1000);
  await page.locator("//button[.='Save']").click();
  await page.waitForTimeout(3000);
  
})
