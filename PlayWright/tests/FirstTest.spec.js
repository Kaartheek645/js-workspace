const{test,expect} = require("@playwright/test")
test.skip("testig syncoffice web",async function({page}){
  await page.goto("https://www.google.com/webhp?hl=en&sa=X&ved=0ahUKEwjw7v2lzPz-AhWtSWwGHRneC9kQPAgI");
  // const curUrl = await page.url();
  // console.log(curUrl);
  const title  = await page.title()
  console.log('title is ' + title);
  // expect(page).toHaveTitle("devsyncoffice.com");
  await expect(page).toHaveTitle("Karthik");

})
test.only('two',async function({page}){
  await page.goto("https://playwright.dev/");
  const title = await page.title();
  console.log("title of the page",title);

})
test.only("three", async function({page}){
  await page.goto(" https://cloud.syncoffice.com/cloudui/resource");
  const title = await page.title();
  console.log("title of the page", title);
})