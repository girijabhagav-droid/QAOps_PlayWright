const{test,expect, request } = require('@playwright/test')
let token
let orderId;

test.beforeAll( async ()=>{

    const apiContext =  await request.newContext()
    const loginPayload={userEmail: "girija.bhagav@gmail.com", userPassword: "Girija@123"}
    const orderPayload= {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
    const loginResp= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",

        {data:loginPayload}
    )

    expect((loginResp).ok()).toBeTruthy()
    const loginResponseJSON = await loginResp.json()
    token=loginResponseJSON.token
    console.log(token)

    const orderResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    
        {
            data: orderPayload,
            headers: {

                    'Authorization': token,
                    'Content-Type': 'application/json' 
            }


        }
    )

    const orderResponseJson= await orderResponse.json()
    orderId= orderResponseJson.orders[0]
    console.log(orderId)

})

test('Retail Dashboard', async ({page}) =>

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
    }, token)
    await page.goto("https://rahulshettyacademy.com/client/")
    await ordersBtn.click()

    await rows.first().waitFor()
    const rowsCount= await rows.count()
    
    for (let i=0; i < rowsCount; i++){
       const rowID= await rows.nth(i).locator("th").textContent()
       console.log(rowID)
       if (orderId.includes(rowID)){

            await rows.nth(i).locator("button").first().click()
            break
       }


    }

   console.log(await page.locator("div .col-text").textContent())


   // await page.pause()

})