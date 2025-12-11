import{test,expect} from '@playwright/test';
test('Page_screen',async ({page}) =>{
  await page.goto("https://demo.nopcommerce.com/");
  await page.screenshot({path:'tests/Practice/'+Date.now()+'Page_Screenshot.png'});
})
test('Full_Page',async ({page}) =>{
  await page.goto("https://demo.nopcommerce.com/");
  await page.screenshot({path:'tests/Practice/'+Date.now()+'Full_page.png',fullPage:true})
})
test('Web_Element', async ({page}) =>{
  await page.locator().screenshot({path:'tests/Practice/'+Date.now()+'Web_Element.png'});
})