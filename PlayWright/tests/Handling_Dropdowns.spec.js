import{test,expect} from '@playwright/test'
test('Handling_DropDowns',async ({page}) =>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  // select By Label;
  // await page.locator("//select[@id='country']").selectOption({label:'India'});
  // await page.waitForTimeout(5000);
  
  // select By Value;
  // await page.locator("//select[@id='country']").selectOption('Germany');
  // await page.waitForTimeout(3000);

  // Select By Value;
  // await page.locator("//select[@id='country']").selectOption({value:'india'});
  // await page.waitForTimeout(3000);

  // select by index;
  // await page.locator("//select[@id='country']").selectOption({index:1});
  // await page.waitForTimeout(3000);


  // select by Value , alternative option
  // await page.selectOption('#country','india');
  // await page.waitForTimeout(3000);

  // Assertions
  //1.check no.of options;
  // const options = await page.locator("//select[@id='country']/option");
  // await expect(options).toHaveCount(10);
  //2.Approach 2
  // const options = await page.$$("//select[@id='country']/option");
  // console.log("no.of options:", options.length);

  // check particular value present in the dropdown or not?
  const content = await page.locator("//select[@id='country']").textContent();
  await expect(content.includes('India')).toBeTruthy();
  
})
