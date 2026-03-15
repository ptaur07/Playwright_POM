const {expect}=require("@playwright/test")

class Homepage{

    constructor({page}){

        this.page=page
        this.menu="//img[@alt='menu']"
        this.logout="//button[text()='Sign out']"
        this.manage="//span[text()='Manage']"
        
    }
 
    async VerifyMangeOption(){

    await expect(this.page.locator(this.manage)).toBeVisible()

    }


    async logoutFromApplication(){

       await  this.page.click(this.menu)
       await this.page.click(this.logout)


    }

    

}

module.exports =Homepage