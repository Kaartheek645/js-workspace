const{test,expect} = require('@playwright/test')
test('Maximize_Screen',async({page}) =>{
  await page.goto("https://www.devsyncoffice.com/");
  console.log(await page.viewportSize().height);
  console.log(await page.viewportSize().width);
})