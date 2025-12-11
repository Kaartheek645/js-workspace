const{test,expect} = require('@playwright/test')
test('Handle_CheckBox',async ({page}) =>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  const checkboxlocators = [
    "//input[@id='sunday' and @type='checkbox']",
    "//input[@id='monday' and @type='checkbox']",
    "//input[@id='tuesday' and @type='checkbox']"
  ];
  for(const checck of checkboxlocators){
    await page.locator(checck).check();
  }
  await page.waitForTimeout(3000);

  for(const c of checkboxlocators){
    await page.locator(c).uncheck();
  }


})