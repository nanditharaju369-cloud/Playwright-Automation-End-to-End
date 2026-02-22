class APIUtils

{

    constructor(apicontext,loginpayload)
    {
       this.apicontext=apicontext 
       this.loginpayload=loginpayload
    }

async getToken()
{
   const loginresponse=await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:this.loginpayload
   }
)


const loginresjson=await loginresponse.json()
 const token=loginresjson.token
console.log(token)
return token
}



async  createOrder(OrderPayload)
{
    
let response={}
response.token=await this.getToken()
const OrderResponse=await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        json:OrderPayload,
        headers:{
            'Authorization': response.token,
            'Content-Type':'application/json'

        },
    }


)
const orderresponsejson=await OrderResponse.json()
console.log(orderresponsejson)
 OrderIdd=orderresponsejson.orders[0]
 response.OrderIdd=OrderIdd

 console.log(OrderIdd)
return response
    
}


}

module.exports={APIUtils}//its imp to do this else we cannot use in other class