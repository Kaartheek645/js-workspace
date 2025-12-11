
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '..', 'Test_data/.env') });

exports.LoginPage = 
class LoginPage {
    // constructor need to mention all required web Elements x-path;
    constructor(page){
      this.page = page ;
      this.signupButton = "//a[.='Sign In']";
      this.enterUserName = "//input[@placeholder='Enter Username...']";
      this.clickOnContinue = "//button[.='Continue']";
      this.selectLicenseType = "//button[@id='radio-1']"
      this.clickOnContinue2 = "//button[.='Continue']"
      this.enterPassword = "//input[@type='password']"
      this.LoginButton = "//button[.='Login']" 
    }

    // functions to perform actions
    async pageLogin(appurl){
      await this.page.goto(appurl);
    }
    async afterLogin(uname,password){
      await this.page.locator(this.signupButton).click();
      await this.page.locator(this.enterUserName).fill(uname);
      await this.page.locator(this.clickOnContinue).click();
      await this.page.locator(this.selectLicenseType).click();
      await this.page.locator(this.clickOnContinue2).click();
      await this.page.locator(this.enterPassword).fill(password);
      await this.page.locator(this.LoginButton).click();
    }
}