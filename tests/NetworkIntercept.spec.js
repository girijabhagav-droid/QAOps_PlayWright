const {customtest}= require('../utils/Fixtures.js')
const fakepayloadOrders= {data: [], message: "No Orders"}

customtest ('Network Request Intercept', async({authenticatedPage})=>

{

    const ordersBtn=authenticatedPage.locator("[routerlink*='/dashboard/myorders']")
    const rows=authenticatedPage.locator(".table tbody tr")


    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",

        async route => {

            const response = await route.fetch()
            await route.fulfill({response, json: fakepayloadOrders })
        }
    )
    
        await ordersBtn.click()
    
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await authenticatedPage.locator(".mt-4").textContent())

})