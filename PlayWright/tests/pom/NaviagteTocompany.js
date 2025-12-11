exports.NavigateTocompany = 
class NavigateTocompany {

  // constrcutor 
  constructor(page){
    this.page = page;
    this.clickOnMaster = "//button[.='Master']";
    this.clickOnCompany = "//a[.='Company']";
    this.clickOnCreate = "//a[@aria-label = 'Add']";
  }

  // function to perform;

  //1) click On Add;

  async ClickOnAdd(){
    await this.page.locator(this.clickOnMaster).click();
    await this.page.locator(this.clickOnCompany).click();
    await this.page.locator(this.clickOnCreate).click();
  }
  // 2) Enter company info ;
  async companyInfo(){
    
  }
}
