class DashboardPage{

    constructor(page){

      this.products = page.locator(".card-body")
      this.productsText = page.locator(".card-body b")
      this.cartBtn=page.getByRole("listitem").getByRole("button",{name:'Cart'})
      this.ordersBtn=page.locator("label[routerlink*='myorders']")
    }

    async searchPage(productName){

        const titles= await this.productsText.allTextContents()
        await this.products.filter({hasText:productName}).getByRole("button", {name:' Add To Cart'}).click()

    }

    async navigateToCart(){

        await this.cartBtn.click()
    }


    async navigateToOrders()
    {
        await this.ordersBtn.click();
    }

}

module.exports={DashboardPage}