class DashboardPage
{

constructor(page)
{
this.products=page.locator(".card-body")
this.productsTitle=page.locator("div.card-body b")
this.cart=page.locator("[routerlink='/dashboard/cart']")
 this.orders = page.locator("button[routerlink*='myorders']");
}


async searchProduct(productName){
const titles=await this.productsTitle.allTextContents()
console.log(titles)
const count=await this.products.count()

for(let i=0;i<count;i++){


if(await this.products.nth(i).locator("b").textContent() === productName)
{
  
    await this.products.nth(i).locator("text=Add To Cart").click()
    
    break;
}
  

}

}

async navigateToOrders()
{
    await this.orders.click();
}

async navigatetoCart()
{
   await this.cart.click() 
}

}

module.exports={DashboardPage}