// const{test,expect} = require('@playwright/test')
import {test,expect} from '@playwright/test'
test('Invalid_email_passing',async ({page}) =>{
  await page.goto("https://www.devsyncoffice.com/");
  // await page.waitForTimeout(3000);
  await page.locator("//ul[contains(@class,'space-x-4')]/li[1]//a").click();
  // await page.waitForTimeout(1000);
  await page.locator("//input[contains(@name,'username')]").fill("abc");
  await page.locator("//button[contains(text(),'Continue')]").click();
  // await page.waitForTimeout(3000);
  const error_msg = await page.locator("//div[.='Login']/following-sibling::p").textContent();
  expect(error_msg).toBe("User not found");
  console.log("error_msg : ",error_msg);
})


// forgot password
test("click_On_forgotPassword",async ({page}) =>{
  await page.goto("https://www.devsyncoffice.com/");
  await page.waitForTimeout(3000);
  await page.locator("//ul[contains(@class,'space-x-4')]/li[1]//a").click();
  await page.waitForTimeout(1000);
  await page.locator("//button[.='Forgot Password?']").click();
  await page.waitForTimeout(1000);
  await page.locator("//input[contains(@name,'username')]").fill("kaartheekreddym@syncoffice.com");
  await page.locator("//button[.='Submit']").click();

})