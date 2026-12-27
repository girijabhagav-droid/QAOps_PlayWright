const {test, expect}= require('@playwright/test')

class CartPage{

    constructor(page){

        this.page=page
        this.cartItems= page.locator("div li")
        this.checkoutBtn= page.getByRole("button", {name: 'Checkout'})
    }

    async verifyProductDisplayed(productName){

        await this.cartItems.first().waitFor()
            
        const bool =await this.getProductLocator(productName).isVisible()
        await expect(bool).toBeTruthy();
        
    }

    async checkOut(){

            await this.checkoutBtn.click()
    }

    getProductLocator(productName){

        return  this.page.locator("h3:has-text('"+productName+"')");
    }

}

module.exports={CartPage}