const {test, expect}= require('@playwright/test')
const {customtest} = require("../utils/Fixtures.js")


customtest("Fixtures Demo", async({authenticatedPage, createOrder, testDataForOrder})=>
    
{

    const ordersBtn=authenticatedPage.locator("[routerlink*='/dashboard/myorders']")
    const rows=authenticatedPage.locator(".table tbody tr")

    await authenticatedPage.goto("https://rahulshettyacademy.com/client/")
    await ordersBtn.click()
    await rows.first().waitFor()
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible()
    console.log(createOrder.orderId)
    console.log(testDataForOrder.productName)

})