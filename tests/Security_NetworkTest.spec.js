const {test,expect, request} = require('@playwright/test')

test("Security test request intercept", async({page})=>

    {
    const email = page.getByPlaceholder("email@example.com")
    const userPassword = page.getByPlaceholder("enter your passsword")
    const loginBtn = page.getByRole("button", {name: 'Login'})
    const products = page.locator(".card-body")
    const ordersBtn=page.locator("[routerlink*='/dashboard/myorders']")
    const rows=page.locator(".table tbody tr")

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await email.fill("girija.bhagav@gmail.com")
    await userPassword.fill("Girija@123")
    await loginBtn.click()
    await products.first().waitFor()
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",

            route=> route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b2906a5e8731b32705627"}))

    
    await ordersBtn.click()
    await rows.first().waitFor()      
    await page.locator("button:has-text('View')").first().click()
    await expect(page.getByText(" You are not authorize to view this order")).toBeVisible()

    }

)