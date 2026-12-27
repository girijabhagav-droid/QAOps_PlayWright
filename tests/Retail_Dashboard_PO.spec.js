const {test, expect} = require('@playwright/test')
const {customtest}= require('../utils/test-base.js')
const {POManager} = require('../pageobjects/POManager.js')

//JSON->String->JS Object
const testData= JSON.parse(JSON.stringify(require('../utils/placeOrderTestData.json')))

for (const data of testData){
test(`@Tag Retail Place the order for ${data.productName}`, async ({page}) =>

{
    const url= "https://rahulshettyacademy.com/client/#/auth/login"
    const countryCode="Ind"
    const countryName="India"

    const poManager= new POManager(page)
    const loginPage= poManager.getLoginPage()
    await loginPage.goTo()
    await loginPage.validLogin(data.email,data.userPassword)
  
    const dashboardPage= poManager.getDashboardPage()
    await dashboardPage.searchPage(data.productName)
    await dashboardPage.navigateToCart()

    const cartPage=poManager.getCartPage()
    await cartPage.verifyProductDisplayed(data.productName)
    await cartPage.checkOut()

    const orderReviewPage=poManager.getOrderReviewPage()
    await orderReviewPage.searchCountryAndSelect(countryCode, countryName)
    await orderReviewPage.verifyEmail(data.email)
    const orderId= await orderReviewPage.submitAndGetOrder()

    await console.log(orderId);
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrderHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    await expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


})
}


customtest("Retail Place the order  for Custom test fixture", async ({page,testDataForOrder }) =>

{
    const url= "https://rahulshettyacademy.com/client/#/auth/login"
    const countryCode="Ind"
    const countryName="India"

    const poManager= new POManager(page)
    const loginPage= poManager.getLoginPage()
    await loginPage.goTo()
    await loginPage.validLogin(testDataForOrder.email,testDataForOrder.userPassword)
  
    const dashboardPage= poManager.getDashboardPage()
    await dashboardPage.searchPage(testDataForOrder.productName)
    await dashboardPage.navigateToCart()

    const cartPage=poManager.getCartPage()
    await cartPage.verifyProductDisplayed(testDataForOrder.productName)
    await cartPage.checkOut()


})