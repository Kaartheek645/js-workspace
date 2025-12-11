import{test,expect} from '@playwright/test'
test('Retring_failed_Tcases',async({page}) =>{
  await page.goto("https://demo.nopcommerce.com/");
  await page.waitForTimeout(3000);
  await page.locator("//a[.='Register']").click();
  const title = await page.title();
  await expect(title).toBe("Karthik");

})