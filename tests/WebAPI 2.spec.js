const {test, expect}=require('@playwright/test');
let webContext

test.beforeAll( async({browser})=>{

const context=await browser.newContext()
const page=await context.newPage()
await page.goto("https://rahulshettyacademy.com/client")
await page.locator("#userEmail").fill("Raj333@gmail.com")
await page.locator("#userPassword").fill("Password123")
await page.locator("#login").click()
await page.waitForLoadState('networkidle')
await context.storageState({path: 'state.json'})
 webContext=await browser.newContext({storageState:'state.json'})//injecting to other browser


})





test.only('Client app login', async()=>
{

const page=await webContext.newPage()
const products=page.locator(".card-body")
const prodname= "ZARA COAT 3"
await page.goto("https://rahulshettyacademy.com/client")


await page.locator("div.card-body b").first().waitFor()
const titles=await page.locator("div.card-body b").allTextContents()
console.log(titles)
const count=await products.count()

for(let i=0;i<count;i++){


if(await products.nth(i).locator("b").textContent() === prodname)
{
  
    await products.nth(i).locator("text=Add To Cart").click()
    
    break;
}
  

}
await page.locator("[routerlink='/dashboard/cart']").click()
await page.locator("div li").first().waitFor()//waits for 30s--wait for cannot be apply if is returns multiple elements, so we need to give first or last
const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
expect(bool).toBeTruthy()

await page.locator("text=Checkout").click()
await page.locator("div:has-text('CVV Code') + input").fill("565")
await page.locator("div:has-text('Name on Card') + input").fill("Nanditha")
await page.locator("[placeholder*='Country']").pressSequentially("ind")
const dropdown=await page.locator(".ta-results")
await dropdown.waitFor()
const optioncount=await dropdown.locator("button").count()
  for(let i=0;i<optioncount;i++){
     const text=await dropdown.locator("button").nth(i).textContent()
    if(text===" India")
    {
        dropdown.locator("button").nth(i).click()
        break
    }
  }

  expect(page.locator(".user__name [type='text']").first()).toHaveText("Raj333@gmail.com")
  await page.locator(".action__submit ").click()
  await expect( page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
  const orderId=await page.locator("label.ng-star-inserted").textContent()
  console.log(orderId)
//await page.locator("button[routerlink='/dashboard/myorders']").click()
await page.getByRole('button', { name: 'ORDERS' }).click();

await page.locator("tbody").waitFor()//important we need to wait
const tablerow=await page.locator("tbody tr")
const tablecount=await tablerow.count()

for (let i=0;i< tablecount;i++){
  const row= tablerow.nth(i)
  const orderrefs=await row.locator("th").textContent()
  if(orderId.includes(orderrefs))
    {

      await row.locator("button:has-text('View')").click()
      console.log("Im on view page")
      break
  }


}
await page.pause()
 


}


)