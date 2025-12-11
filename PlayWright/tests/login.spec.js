const{test,expect} = require('@playwright/test')
test('LoginButton',async ({page})  => {
  await page.goto("https://www.devsyncoffice.com/");
  // await page.waitForTimeout(1500);
  await page.locator("//ul[contains(@class,'space-x-4')]/li[1]//a").click();
  // await page.waitForTimeout(1000);
  await page.locator("//input[contains(@name,'username')]").fill("kaartheekreddym@syncoffice.com");
  // await page.waitForTimeout(1000);
  // const errormsg =  await page.locator("//div[.='Login']/following-sibling::p").textContent();
  // console.log("error msg",errormsg);
  await page.locator("//button[contains(text(),'Continue')]").click();
  // await page.waitForTimeout(1000);
  await page.locator("//label[@for='radio-12']/preceding-sibling::button").click();
  await page.locator("//button[contains(text(),'Continue')]").click();
  // await page.waitForTimeout(1000);
  await page.locator("//input[contains(@name,'password')]").fill("Karthik@645");
  // await page.waitForTimeout(5000);
  await page.locator("//button[contains(text(),'Login')]").click();
  // await page.waitForTimeout(10000);
  
})