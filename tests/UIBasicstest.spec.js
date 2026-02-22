const {test, expect}=require('@playwright/test');


test('First Playwright test', async ({browser})=>
{
    
 const context= await browser.newContext()
const page= await context.newPage();

 const username=page.locator("#username")
 const cardtitles=page.locator(".card-body a")
await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
await username.fill("nanditha ")
//To erase contents
await username.fill("")
await username.fill("rahulshettyacademy")
await page.locator("#password").fill("Learning@830$3mK2")
await page.locator("#signInBtn").click()
//automatically wait untill it shows up
//const error=await page.locator("[style*='block']").textContent()
//console.log(error)
//await expect(page.locator("[style*='block']")).toContainText("Incorrect")
//const product=await cardtitles.nth(0).textContent()
//console.log(product)
//Page tab tak wait karega jab tak network requests almost khatam na ho jayein
//if we do without this, then it returns empty list
await page.waitForLoadState('networkidle')
const alltitles=await cardtitles.allTextContents()
console.log(alltitles)

}
);

test('Browser context', async({page})=>
{
const username=page.locator("#username")
const dropdown=page.locator("select.form-control")
 const cardtitles=page.locator(".card-body a")
await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
await username.fill("rahulshettyacademy")
await page.locator("#password").fill("Learning@830$3mK2")
await page.locator("span.checkmark").last().click()
await page.locator("#okayBtn").click()
console.log(await page.locator(".radiotextsty").last().isChecked())
await expect(page.locator(".radiotextsty").last()).toBeChecked()

await page.locator("select.form-control")
await dropdown.selectOption("consult")
await page.pause()
await page.locator("#terms").click()

await expect(page.locator("#terms")).toBeChecked()
await page.locator("#terms").uncheck()
 expect(await page.locator("#terms").isChecked()).toBeFalsy()
//await page.locator("#signInBtn").click()

}
);


test.only('Child window handle',async({browser})=>
{
    const context=await browser.newContext()
    const page=await context.newPage()
    const username=page.locator("#username")
await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
const doclink=page.locator("[href*='documents-request']")

 const [page2]=await Promise.all(
    
[
context.waitForEvent('page'),
doclink.click(),
])
let msg=await page2.locator("p.red").textContent()
const start=msg.indexOf('@')+1
const end=msg.indexOf('.',start)
const domain=msg.substring(start,end)


await username.fill(domain)
console.log(await username.inputValue())
}

);


