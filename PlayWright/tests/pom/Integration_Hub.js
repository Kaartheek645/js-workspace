exports.Integration_Hub = 
class Integration_Hub {


  // constructor 
  constructor(page){
    this.page = page ;
    this.Integration = "//span[.='Integrations Hub']";
    this.leadLink = "//a[.='Lead Link Generator']";
    this.createLead = "//a[@aria-label = 'Add']";
  }

  // functions to perform actions ;
  async leadLinkpage(){
    await this.page.locator(this.Integration).click();
    await this.page.locator(this.leadLink).click();
    await this.page.locator(this.createLead).click();
  }
}