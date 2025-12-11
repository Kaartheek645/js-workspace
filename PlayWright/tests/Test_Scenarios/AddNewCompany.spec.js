import {test,expect} from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';
import {NavigateTocompany} from '../pom/NaviagteTocompany';
import {addCompany} from '../pom/addCompany';
import {fakerEN } from '@faker-js/faker';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '..', 'Test_data/.env') });

test('Addcompany', async({page}) =>{

// Values To Pass;
  const appurl = process.env.url;
  const uname = process.env.uname;
  const password = process.env.password;
  const company = fakerEN.company.buzzNoun();
  const code = process.env.compcode;
  const incorpDate = process.env.incorporation;
  const Lname = fakerEN.location.city();
  const Lcode = process.env.lcode;
  const Bname = fakerEN.location.street();
  const pcode = process.env.pcode;
  const currency = process.env.currency;


  // using pom classes ;
  // console.log(incorpDate);
  // Login page;
  const login = new LoginPage(page);
  await login.pageLogin(appurl);
  await login.afterLogin(uname,password);

  // //company page;
  const compPage = new NavigateTocompany(page);
  await compPage.ClickOnAdd();
  await page.waitForTimeout(5000);

  // // company Info Page ;
  const compInfo = new addCompany(page);
  await compInfo.enterCompanyInfo(company,code,incorpDate);
  await page.waitForTimeout(2000);
  
  // Location Info Page;
  await compInfo.locationInfo(Lname,Lcode,Bname,pcode);
  await page.waitForTimeout(2000);
  await compInfo.locationInfo1(currency);
  await page.waitForTimeout(2000);
})
