const{test,expect} = require('@playwright/test');
test('Auto Suggest',async ({page}) =>{
  await page.goto("https://www.abhibus.com/");
  await page.locator("//input[@placeholder='Leaving From']").fill('Delhi');
  await page.waitForSelector("//ul[contains(@class,'collection')]/li//div[contains(@class,'text-neutral')]")

  // capturing all the elements;
  const alloptions = await page.$$("//ul[contains(@class,'collection')]/li//div[contains(@class,'text-neutral')]")
  for(const op of alloptions){
    const value = await op.textContent();
    // console.log(value);
    if(value.includes('Visakhapatnam')){
      await op.click();
      break;
    }
  }
})