import{test,expect} from '@playwright/test'
test.skip('Page_Screenshot',async ({page}) =>{
  await page.goto("https://www.devsyncoffice.com/")
  await page.screenshot({path:'tests/Screenshots/'+Date.now()+'HomePage.png'})
  await page.close();
})
test.skip('Full_paage',async ({page}) =>{
  await page.goto("https://demo.nopcommerce.com/")
  await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Fullpage.png',fullPage:true})
})
test.only('Element_Screenshot',async ({page}) =>{
  await page.goto("https://demo.nopcommerce.com/");
  await page.locator("//section[contains(@class,'product-grid')]//div[@class='item-grid']//article[@data-productid='4']").screenshot({path:'tests/Screenshot/'+ Date.now()+'Elementpage.png'});
})