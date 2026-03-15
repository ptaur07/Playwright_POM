import { test, expect } from '@playwright/test';
const LoginPage =require("../pages/loginpage")
const Homepage = require("../pages/homepage")
   

test("Login To Application Using POM",async function({page}){

    await  page.goto("https://freelance-learn-automation.vercel.app/login")

     const loginpage =new LoginPage(page)

     await loginpage.loginToApplication()

     const homepage = new Homepage({ page })

    await homepage.VerifyMangeOption()
   
    await homepage.logoutFromApplication()
     
  await loginpage.VerifySignIn()

})