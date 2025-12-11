import {test,expect} from '@playwright/test'
import dotenv from 'dotenv'
import path from 'path'

// dotenv.config({ path: path.resolve(__dirname, 'Test_data/.env') });
 dotenv.config({ path: path.resolve(__dirname, '..', 'Test_data/.env') });


test('demo',async({page}) =>{
  const appurl = process.env.url;

  await page.goto(appurl);
})