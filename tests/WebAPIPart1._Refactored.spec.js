const{test,expect, request } = require('@playwright/test')
const {customtest} = require("../utils/Fixtures.js")
let token
let orderId;


customtest('API Place Order', async ({page, createOrder}) =>

{

    const products = page.locator(".card-body")
    const productName="ZARA COAT 3"
    const cartBtn=page.locator("[routerLink*='cart']")
    const checkoutBtn= page.locator("text=Checkout")
    const selectCountry=page.locator("[placeholder='Select Country']")
    const countryList=page.locator(".ta-results")
    const submitBtn= page.locator(".action__submit")
    const orderConfirmation=page.locator(".hero-primary")
    const orderHistory=page.locator("label[routerlink*='myorders']")
    const ordersBtn=page.locator("[routerlink*='/dashboard/myorders']")
    const rows=page.locator(".table tbody tr")

    page.addInitScript(value=>{

        window.localStorage.setItem('token',value)
    }, createOrder.token)
    await page.goto("https://rahulshettyacademy.com/client/")
    await ordersBtn.click()

    await rows.first().waitFor()
    const rowsCount= await rows.count()
    
    await rows.filter({hasText: createOrder.orderId}).getByRole("button", {name: 'View'}).click()

   console.log(await page.locator("div .col-text").textContent())


   // await page.pause()

})