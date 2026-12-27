const {test,expect} = require('@playwright/test')

class OrderReviewPage{

    constructor(page){

        this.page=page
        this.selectCountryCode=page.getByPlaceholder("Select Country")

        this.submitBtn= page.getByText("PLACE ORDER")
        this.orderConfirmationText = page.locator(".hero-primary");
        this.emailInfo=page.locator(".user__name [type='text']").first()
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
     
    }

    async searchCountryAndSelect(countryCode,countryName){

        await this.selectCountryCode.pressSequentially(countryCode)
        await this.page.getByRole("button", {name:countryName}).nth(1).click()
     
    }

    async verifyEmail(email){

            await expect (this.emailInfo).toHaveText(email)
    }
    async submitAndGetOrder(){

         await this.submitBtn.click()
         await expect (this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
         return await this.orderId.textContent()
    }
}

module.exports={OrderReviewPage}