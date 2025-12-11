// const { TIMEOUT } = require("dns/promises");

exports.CreateNewLeadLink =  
class CreateNewLeadLink {
  // constructor 
  constructor(page){
    this.page = page;
    // for LL Name and Select company Name;
    this.enterLLName = "//input[@placeholder='Enter Name']";
    this.clickToEnterCompany = "//div[contains(@class,'grid-cols-1')]/div[2]/button";

    // Print all companies;
    // this.printAllCompanies = "//div[@data-slot='command-group']//div[contains(@role,'option')]";

    this.entercompanyName = "//input[@placeholder='Search Company Name...']";
    this.selectTheCompany = "//div[contains(text(),'SyncOffice_Testing')]";
    
    // for Selecting role and categories;
    this.clickToEnterRole = "//div[contains(text(),'Select Role')]";
    this.enterTheRole = "//input[@placeholder='Search Role...']";
    this.selectTheRole = "//div[contains(text(),'Staff')]";
    
    // Selecting categories;
    this.clickToSelectCategories= "//div[.='Select Category']";
    this.enterTheCategories = "//input[@placeholder='Search Category...']";
    this.selectTheCategories = "//div[contains(text(),'Finance data')]";
    
    // Click on Save;
    this.save = "//button[.='Save']";
  }


  // Action Functions to perform ;
  async createNewLeadLink(Lname,company,role,categories){
    // Name and company ;
    
    await this.page.locator(this.enterLLName).fill(Lname);
    await this.page.locator(this.clickToEnterCompany).click();
    await this.page.locator(this.clickToEnterCompany).click();
    // const allcomp = await this.page.$$(this.printAllCompanies);
    // for(let option of allcomp){
    //   const value = await option.textContent();
    //   if(value.includes(company)){
    //     await value.click();
    //     break;
    //   }
    // }
    await this.page.locator(this.entercompanyName).fill(company);
    await this.page.locator(this.selectTheCompany).click();

    // Role ;
    await this.page.locator(this.clickToEnterRole).click();
    await this.page.locator(this.enterTheRole).fill(role);
    await this.page.locator(this.selectTheRole).click();
    
    // Categories;

    await this.page.locator(this.clickToSelectCategories).click();
    await this.page.locator(this.enterTheCategories).fill(categories);
    await this.page.locator(this.selectTheCategories).click();
    await this.page.locator(this.save).click();
  }

  // async printAllCompan(){
  //   await this.page.locator(this.clickToEnterCompany).click();
  //   const allcomp = await this.page.$$(this.printAllCompanies);
  //   for(let option of allcomp){
  //     const value = await option.textContent();
  //     if(value.includes(Passcompany)){
  //       await option.click();
  //       break;
  //     }
  //   }
  // }
  
}