import{test,expect} from '@playwright/test'
import { text } from 'stream/consumers';
test('ToBeVisible',async ({page}) => {
  // toBeVisible;
  // await page.goto("https://demo.nopcommerce.com/");
  // const logo = await page.locator("//div[@class='header-logo']")
  // await expect(logo).toBeVisible();

  // toBeEnabled;
  // await page.goto("https://demo.nopcommerce.com/");
  // const search = await page.locator("#small-searchterms");
  // expect(search).toBeEnabled();

  //toBeChecked
  // await page.goto("https://testautomationpractice.blogspot.com/");
  // const radio = await page.locator("#male");
  // await radio.click();
  // await expect(radio).toBeChecked();

  // toHaveText
  // await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");
  // const text = await page.locator("//h1[.='Register']");
  // expect(text).toHaveText("Register");

  //toHaveValue 
  await page.goto("https://testautomationpractice.blogspot.com/");
  const textbox = await page.locator("#name");
  await textbox.fill("Karthik");
  expect(textbox).toHaveText("Karthik");


})