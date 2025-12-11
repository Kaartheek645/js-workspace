exports.addCompany = 
class addCompany{
  // costructor
  constructor(page){
    this.page = page;

    // company info page;
    this.enterCompanyName = "//input[@placeholder='Enter Company Name...']";
    this.enterCompanyCode = "//input[@placeholder='Enter Company Code...']";
    this.enterInconporationDate = "//input[@name='incorporation_date']";
    this.clickOnNext = "//button[.='Next']";

    // Location Info;
    this.enterLocationName = "//input[@placeholder='Enter Location Name...']";
    this.enterLoactionCode =  "//input[@placeholder='Enter Location Code...']";
    this.enterBuilding = "//input[@placeholder='Enter Building/Street...']";
    this.pincode = "//input[@name='pincode']";
    this.clickToSearchCurrency = "//div[contains(text(),'Select Currency...')]";
    this.selectCurrency = "//input[@type='search']";
    this.selectActualCurrency = "//div[contains(@role,'group')]//div[contains(@class,'absolute')]/div[1]";
    this.clickToSelectContactP = "//button[.='Select Contact Person']";
    this.selectContactPerson = "//div[@class='truncate text-sm w-full']";
    this.clickToSave = "//button[.='Save']";

  }

  // functions to perform actions ;
  async enterCompanyInfo(company,code,incorpDate){
    await this.page.locator(this.enterCompanyName).fill(company);
    await this.page.locator(this.enterCompanyCode).fill(code);
    await this.page.locator(this.enterInconporationDate).fill(incorpDate);
    await this.page.locator(this.clickOnNext).click();
  }

  async locationInfo(Lname,Lcode,Bname,pcode){
    await this.page.locator(this.enterLocationName).fill(Lname);
    await this.page.locator(this.enterLoactionCode).fill(Lcode);
    await this.page.locator(this.enterBuilding).fill(Bname);
    await this.page.locator(this.pincode).fill(pcode);
    await this.page.locator(this.clickToSearchCurrency).click();

    // await this.page.locator(this.selectCurrency).fill(currency);
    // await this.page.locator(this.selectActualCurrency).click();
    // await this.page.locator(this.clickToSelectContactP).click();
    // await this.page.locator(this.selectContactPerson).click();
    // await this.page.locator(this.clickToSave).click();

  }
  async locationInfo1(currency){
    await this.page.locator(this.selectCurrency).fill(currency);
    await this.page.locator(this.selectActualCurrency).click();
    await this.page.locator(this.clickToSelectContactP).click();
    await this.page.locator(this.selectContactPerson).click();
    await this.page.locator(this.clickToSave).click();

  }
}