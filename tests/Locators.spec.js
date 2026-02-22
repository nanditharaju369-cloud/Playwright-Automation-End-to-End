import {test, expect} from '@playwright/test'

test('Playwright special locators', async({page})=>
{

    
//npx playwright test --ui---for tracer,see screenshots execution
await page.goto("https://rahulshettyacademy.com/angularpractice/")


//anything with label tag and has text inside it

await page.getByLabel("Check me out if you Love IceCreams!").click()
await page.getByLabel("Employed").click()
//selectoptions works if its inside <select> tag
await page.getByLabel("Gender").selectOption("Male")
await page.getByPlaceholder("Password").fill("Password")
//need to give name of that button visible to us
await page.getByRole("button",{name:'Submit'}).click()
await page.getByText(" The Form has been submitted successfully!.").isVisible()
//await page.locator("link",{name: "Shop"}).click()
await page.getByRole("link",{name : "Shop"}).click();
//If only one button present no need to mention name
await page.locator("app-card.col-lg-3").filter({hasText:'iPhone X'}).getByRole("Button").click()







}







)