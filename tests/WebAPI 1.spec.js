const {test, expect,request}=require('@playwright/test');
const {APIUtils}=require('../Utils/APIUtils')
const loginPayLoad = {userEmail:"anshika@gmail.com",userPassword:"Iamking@000"};
//const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"67a8dde5c0d3e6622a297cc8"}]};


const orderPayload = {
  orders: [
    {
      country: "India",
      productOrderedId: "67a8dde5c0d3e6622a297cc8"
    }
  ]
};



let response

test.beforeAll( async ()=>

{
    //Login API

   const apicontext= await request.newContext()
   const apiutils=new APIUtils(apicontext,loginPayLoad)
response=await apiutils.createOrder(orderPayload)
//Order API
const OrderResponse=await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        json:OrderPayload,
        headers:{
            'Authorization': token,
            'Content-Type':'application/json'

        },
    }


)
expect(OrderResponse.status()).toBe(201)
const orderResponseJson =await OrderResponse.json()
console.log(orderresponsejson)

 const OrderIdd=orderResponseJson.orders[0];
 console.log(OrderIdd)
})




test.only('Client app login', async({page})=>
{



    await page.addInitScript(value =>{

        window.localStorage.setItem('token',value)


    },response.token)

const products=page.locator(".card-body")
const prodname= "ZARA COAT 3"
await page.goto("https://rahulshettyacademy.com/client")
await page.getByRole('button', { name: 'ORDERS' }).click();

await page.locator("tbody").waitFor()//important we need to wait
const tablerow=await page.locator("tbody tr")
const tablecount=await tablerow.count()

for (let i=0;i< tablecount;i++){
  const row= tablerow.nth(i)
  const orderrefs=await row.locator("th").textContent()
  if(response.OrderIdd.includes(orderrefs))
    {

      await row.locator("button:has-text('View')").click()
      console.log("Im on view page")
      break
  }


}
}

)
