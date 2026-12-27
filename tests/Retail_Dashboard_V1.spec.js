const {test, expect} = require('@playwright/test')

test('Retail Dashboard', async ({page}) =>

{
    const url= "https://rahulshettyacademy.com/client/#/auth/login"
    const productName="ZARA COAT 3"

    const email = page.getByPlaceholder("email@example.com")
    const userPassword = page.getByPlaceholder("enter your passsword")
    const loginBtn = page.getByRole("button", {name: 'Login'})
    const products = page.locator(".card-body")

    const cartBtn=page.getByRole("listitem").getByRole("button",{name:'Cart'})
    const checkoutBtn= page.getByRole("button", {name: 'Checkout'})
    const selectCountry=page.getByPlaceholder("Select Country")
    const countryList=page.locator(".ta-results")
    const submitBtn= page.getByText("PLACE ORDER")
    const orderConfirmation=page.locator(".hero-primary")
    const orderId=page.locator(".ng-star-inserted .em-spacer-1 label").nth(1)
    const orderHistory=page.locator("label[routerlink*='myorders']")
    const rows=page.locator(".table tbody tr")

   
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await email.fill("girija.bhagav@gmail.com")
    await userPassword.fill("Girija@123")
    await loginBtn.click()
    await products.first().waitFor()

    await page.locator(".card-body").filter({hasText:'ZARA COAT 3'}).getByRole("button", {name:' Add To Cart'}).click()
    await cartBtn.click()

    await page.locator("div li").first().waitFor()
    await expect(page.getByText("ZARA COAT 3")).toBeVisible()
    await checkoutBtn.click()
    await selectCountry.pressSequentially("Ind")
   // await countryList.waitFor()
    await page.getByRole("button", {name:'India'}).nth(1).click()
    await submitBtn.click()

    
    await expect (page.getByText("Thankyou for the order.")).toBeVisible()



})