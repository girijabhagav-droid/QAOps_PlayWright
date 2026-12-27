const base= require('@playwright/test')
const {expect, request}= require('@playwright/test')
const loginPayload={userEmail: "girija.bhagav@gmail.com", userPassword: "Girija@123"}
const orderPayload= {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}


exports.customtest = base.test.extend({

authenticatedPage: async({browser}, use)=>

    {

        const context = await browser.newContext()
        const page= await context.newPage()
        const email = page.getByPlaceholder("email@example.com")
        const userPassword = page.getByPlaceholder("enter your passsword")
        const loginBtn = page.getByRole("button", {name: 'Login'})
        const products = page.locator(".card-body")

        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await email.fill("girija.bhagav@gmail.com")
        await userPassword.fill("Girija@123")
        await loginBtn.click()
        await products.first().waitFor()
        await use(page)
        await context.close()

    },

createOrder: async({}, use)=>
    
{

        const apiContext =  await request.newContext()
        const loginPayload={userEmail: "girija.bhagav@gmail.com", userPassword: "Girija@123"}
        const orderPayload= {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
        const loginResp= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    
            {data:loginPayload}
        )
    
        expect((loginResp).ok()).toBeTruthy()
        const loginResponseJSON = await loginResp.json()
        const token=loginResponseJSON.token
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
        const orderId= orderResponseJson.orders[0]
        console.log(orderId)
        await use({token,orderId})
        await apiContext.dispose()

},

testDataForOrder:{

    productName: 'ADIDAS ORIGINAL',
    userEmail: 'girija.bhagav@gmail.com',
    userPwd: 'Girija@123'
}


})