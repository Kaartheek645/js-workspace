import {test,expect} from '@playwright/test';
import {LoginPage} from '../pom/LoginPage';
import { Integration_Hub } from '../pom/Integration_HUb';
import { CreateNewLeadLink } from '../pom/CreateNewLeadLink';
import dotenv from 'dotenv';
import path from 'path';

import {fakerEN_IN} from '@faker-js/faker';
dotenv.config({ path: path.resolve(__dirname, '..', 'Test_data/.env') });


 test('Using POM class', async({page}) =>{
  const appurl = process.env.url;
  const uname = process.env.uname;
  const password = process.env.password;
  // const name = process.env.Name;
  const Lname = fakerEN_IN.animal.petName();
  const company = process.env.company;
  const role = process.env.role;
  const categories = process.env.categories;

  // Login Page ;
  const Login = new LoginPage(page);
  await Login.pageLogin(appurl);
  await Login.afterLogin(uname,password);
  await page.waitForTimeout(5000);

  // Lead Link Generator ;
  const IntegrationPage = new Integration_Hub(page);
  await IntegrationPage.leadLinkpage();
  await page.waitForTimeout(5000);

  // Create Lead Link ;
  const createLeadLink = new CreateNewLeadLink(page);
  // Printing all companies;
  // await createLeadLink.printAllCompan();
  await createLeadLink.createNewLeadLink(Lname,company,role,categories);
  await page.waitForTimeout(5000);

  
  

 })

 // const{checkly_user,checkly_pass} = process.env