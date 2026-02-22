const { test, expect } = require('@playwright/test');


test('Calender', async({page})=>
{



    const month="6"
    const date="15"
    const year="2027"
    const ecxp=[month,date,year]
await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers")
await page.locator("div.react-date-picker__inputGroup").click()
await page.locator("span.react-calendar__navigation__label__labelText").click()
await page.locator("span.react-calendar__navigation__label__labelText").click()
await page.getByText(year).click()
await page.locator("button.react-calendar__year-view__months__month").nth(Number(month)-1).click()
await page.locator("//abbr[text()='"+date+"']").click()

const inputs=await page.locator(".react-date-picker__inputGroup__input")

for (let i=0;i<ecxp.length;i++)
{
   const vale= await inputs.nth(i).inputValue()
   expect(vale).toEqual(ecxp[i])
}

}





)