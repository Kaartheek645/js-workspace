const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3DorangeHrmdemo%26oq%3DorangeHrmdemo%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCTExMzAwajBqMqgCALACAQ%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DxSoMaajzBNjfseMP3eWjuQg&q=EgRn0yVIGMXVsMgGIjCPlyZM91goWfDapzKHojMZOfC1pQH70BEU0dISYN2JGFHCPqTSu_UsWyZryON4qJIyAVJaAUM');
  const page1 = await context.newPage();
  await page.close();

  // ---------------------
  await context.close();
  await browser.close();
})();