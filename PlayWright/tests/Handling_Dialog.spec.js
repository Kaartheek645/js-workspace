import {test,expect} from '@playwright/test'
test.skip('Handling Pop ups', async({page}) => {
  await page.goto("https://testautomationpractice.blogspot.com/");


  // register or enabling the dialog handler; 
  page.on('alert', async dialog =>{
    expect(dialog.type()).toContain('alert');
    expect(dialog.message()).toContain('I am an alert box!');;
    await dialog.accept();
  })
  // click on button;
  await page.locator("//button[.='Simple Alert']").click();
  await page.waitForTimeout(2000);

})
test.skip('Confirmation', async({page}) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // register or enabling the dialog handler; 
  page.on('dialog', async dialog =>{
    expect(dialog.type()).toContain('confirm');
    expect(dialog.message()).toContain('Press a button!');;
    //await dialog.accept();
    await dialog.dismiss();
  })
  // click on button;
  await page.locator("//button[@id='confirmBtn']").click();
  await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed Cancel!");
  await page.waitForTimeout(2000);

})
test('prompt alert',async({page}) => {
  page.goto("https://testautomationpractice.blogspot.com/");

  // registering an event handler;
  page.on('dialog',async dialog =>{
    await expect(dialog.type()).toContain('prompt');
    await expect(dialog.message()).toContain('Please enter your name:');
    // Validating default value ;
    await expect(dialog.defaultValue()).toContain('Harry Potter');
    await dialog.accept('John');
  })
  await page.click("//button[.='Prompt Alert']");
  await expect(page.locator("//p[@id='demo']")).toHaveText("Hello John! How are you today?");
  await page.waitForTimeout(5000);
})  