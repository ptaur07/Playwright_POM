const {expect}=require("@playwright/test")

class Loginpage

{
    constructor(page)
    {
        this.page=page
        this.header="//h2[text()='Sign In']"
        this.username="#email1"
        this.password="//input[@placeholder='Enter Password']"
        this.loginbutn="//button[text()='Sign in']"
    }

 async loginToApplication()
 {

    await this.page.fill(this.username,"admin@email.com")
    await this.page.fill(this.password,"admin@123")
    await this.page.click(this.loginbutn)
    
 }

   
   async VerifySignIn()
   {

   await expect(this.page.locator(this.header)).toBeVisible()

    }


}

module.exports=Loginpage;