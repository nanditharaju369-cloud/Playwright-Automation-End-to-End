class LoginPage
{
constructor(page)
    {
        this.page=page
this.username=page.locator("#userEmail")
this.password=page.locator("#userPassword")
this.signInbutton= page.locator("#login")
page.waitForLoadState('networkidle')
    }


    async gotoURL()
        {
            await this.page.goto("https://rahulshettyacademy.com/client")
        }
    


    async ValidLogin(email,password)
    {
        await this.username.fill(email)
        await this.password.fill(password)
        await this.signInbutton.click()
    }


}
module.exports={LoginPage}