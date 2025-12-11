const{test,expect} = require('@playwright/test')
test.skip('Handling_Input_boxes',async ({page}) =>{
  await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");
  //Using Assertions to check;
  expect(await page.locator("//input[contains(@name,'FirstName')]")).toBeVisible();
  expect(await page.locator("//input[contains(@name,'FirstName')]")).toBeEmpty();
  expect(await page.locator("//input[contains(@name,'FirstName')]")).toBeEditable();
  expect(await page.locator("//input[contains(@name,'FirstName')]")).toBeEnabled();

  // passing the values;
  await page.locator("//input[contains(@name,'FirstName')]").fill("Kartheek");
  await page.waitForTimeout(3000);

})
// Handling Radio buttons.

test('handlig_radio',async ({page}) =>{
  await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");
  await page.locator("//label[.='Male']").click();
  // await page.waitForTimeout(3000);
  // await expect(await page.locator("//label[.='Male']")).toBeChecked();
  // await expect(await page.locator("//label[.='Male']").isChecked()).toBeTruthy();
  // await expect(await page.locator("//label[.='Female']").isChecked()).toBeFalsy();


})
