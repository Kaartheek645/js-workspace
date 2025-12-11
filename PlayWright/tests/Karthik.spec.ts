// const{test,expect} = require("@playwright/test")
import {test,expect} from '@playwright/test'
test('Syncoffice', async ({page}) => {
  await page.goto("https://www.devsyncoffice.com/");
  const links = await page.$$("//a");
  // await page.locator("placeholder=Enter Username...").fill("kaartheekreddym@syncoffice.com");
  // await page.locator("//button[.='Continue']").click();
  // const title = page.url();
  // console.log(title);
  for(const link of links)
  {
    const text = await link.textContent();
    console.log(text);
  }


})

