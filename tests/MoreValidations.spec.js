import {test, expect} from '@playwright/test'

//test.describe.configure({ mode: "serial" })

test.describe.configure({mode:"parallel"})
test('@Web More validations',async({page})=>
{


await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
// await page.goto("https://google.com")
// await page.goBack()
// await page.goForward()

await expect(page.locator("#displayed-text")).toBeVisible()
await page.locator("#hide-textbox").click()
await expect(page.locator("#displayed-text")).toBeHidden()

await page.pause()
await page.locator("#alertbtn").click()
//pop ups

await page.on('dialog', dialog=> dialog.accept())

//page.on('dialog', dialog=> dialog.dismiss())


await page.locator("#mousehover").hover()

//frames
const framepage=page.frameLocator("#courses-iframe")
await framepage.locator("vvvd").click()
}

)


test('@Web screenshot',async({page})=>
{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
await expect(page.locator("#displayed-text")).toBeVisible()
await page.locator("#displayed-text").screenshot({path:'PArtialscreenshot.png'})
await page.locator("#hide-textbox").click()
await page.screenshot({path:'screenshot.png'})

}
)

test('Visual testing',async({page})=>
{

await page.goto("https://www.rediff.com/")
expect(await page.screenshot()).toMatchSnapshot('landinf.png')

}
)