import {test,expect} from '@playwright/test';
test('one', async function({page}){
  page.goto("www.google.com");
})