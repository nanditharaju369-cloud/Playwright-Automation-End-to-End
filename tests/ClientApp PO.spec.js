const {test, expect}=require('@playwright/test');
const{POManager}=require('../pageobjects/POManager')
//JSON->string->js object
const dataset=JSON.parse(JSON.stringify(require('../Utils/PlaceorderTestdata.json'))) //converting into js object


for(const data of dataset)//parametrization
  {
test.only(`Client app login PO ${data.productName}`, async({page})=>
{
const poManager=new POManager(page)

const products=page.locator(".card-body")

const lp=poManager.getLoginPage()
await lp.gotoURL()
await lp.ValidLogin(data.username,data.password)

const db=poManager.getDashboardPage()
await db.searchProduct("ZARA COAT 3")
await db.navigatetoCart()


 const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await db.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

 });

}
