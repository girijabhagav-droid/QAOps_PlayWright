const{test, expect, request}= require('@playwright/test')
let webContext

test.beforeAll( async({browser})=>{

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
    await context.storageState({path:'state.json'})
    webContext = await browser.newContext({storageState: 'state.json'})
})

test('Retail Dashboard', async () =>

{
    const page= await webContext.newPage()
    const url= "https://rahulshettyacademy.com/client/#/auth/login"
    const email = page.locator("#userEmail")
    const userPassword = page.locator("#userPassword")
    const loginBtn = page.locator("[value='Login']")
    const products = page.locator(".card-body")
    const productName="ZARA COAT 3"
    const cartBtn=page.locator("[routerLink*='cart']")
    const checkoutBtn= page.locator("text=Checkout")
    const selectCountry=page.locator("[placeholder='Select Country']")
    const countryList=page.locator(".ta-results")
    const submitBtn= page.locator(".action__submit")
    const orderConfirmation=page.locator(".hero-primary")
    const orderId=page.locator(".ng-star-inserted .em-spacer-1 label").nth(1)
    const orderHistory=page.locator("label[routerlink*='myorders']")
    const rows=page.locator(".table tbody tr")

    await page.goto("https://rahulshettyacademy.com/client")
    const titles= await page.locator(".card-body b").allTextContents()
    await console.log(titles)

    const count = await products.count()

    for ( let i=0; i < count; i++){

        if (await products.nth(i).locator("b").textContent() === productName){

            await products.nth(i).locator("text= Add To Cart").click()
            break;
        }
    }

    await cartBtn.click()
    await page.locator("div li").first().waitFor()
    const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    await console.log(bool)
    await  expect(bool).toBeTruthy()

    await checkoutBtn.click()
    await selectCountry.pressSequentially("Ind", {delay: 150})
    await countryList.waitFor()
    const countryCount= await countryList.locator("button").count()

    for (let i=0; i < countryCount; i++){

        const text=await countryList.locator("button").nth(i).textContent()
        console.log(text)
        if (text?.trim() === "India"){

            await countryList.locator("button").nth(i).click()
            break
        }
    }

    
    await expect (page.locator(".user__name [type='text']").first()).toHaveText("girija.bhagav@gmail.com")
    await submitBtn.click()
    await expect (orderConfirmation).toHaveText(" Thankyou for the order. ")
    console.log(await orderId.textContent())
    const orderIdText=await orderId.textContent()

    await orderHistory.click()
    await rows.first().waitFor()
    const rowsCount= await rows.count()
    
    for (let i=0; i < rowsCount; i++){
       const rowID= await rows.nth(i).locator("th").textContent()
       console.log(rowID)
       if (orderIdText.includes(rowID)){

            await rows.nth(i).locator("button").first().click()
            break
       }


    }

   console.log(await page.locator("div .col-text").textContent())


})

test('Test case 3', async () =>

{
    const page= await webContext.newPage()
    const email = page.getByPlaceholder("email@example.com")
    const userPassword = page.getByPlaceholder("enter your passsword")
    const loginBtn = page.getByRole("button", {name: 'Login'})
    const products = page.locator(".card-body")

    await page.goto("https://rahulshettyacademy.com/client")
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

})

