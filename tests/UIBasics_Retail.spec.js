const { test, expect } = require('@playwright/test')
const uniqueEmail = `girija.${Date.now()}.${Math.floor(Math.random() * 1000)}@gmail.com`;

test('Auth Register page', async ({ page }) => {


    const registerHere = page.locator("//a[text()='Register here']")
    const firstName = page.locator("#firstName")
    const lastName = page.locator("#lastName")
    const email = page.locator("#userEmail")
    const mobile = page.locator("#userMobile")
    const gender = page.locator("//span[contains(text(),'Female')]")
    const userPassword = page.locator("#userPassword")
    const confirmPassword = page.locator("#confirmPassword")
    const checkbox = page.locator("[type='checkbox']")
    const registerBtn = page.locator("#login")
    const successMess = page.getByRole("heading", { name: "Account Created Successfully" })
    const loginBtn = page.locator("[value='Login']")
    const products = page.locator(".card-body a")

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await registerHere.click()

    await firstName.fill("Girija")
    await lastName.fill("Bhagavantha")
    await email.fill(uniqueEmail)
    await mobile.fill("9538530378")
    await gender.click()
    await checkbox.click()
    await userPassword.fill("Girija@123")
    await confirmPassword.fill("Girija@123")
    await registerBtn.click()
    console.log(await successMess.textContent())

});

test("Auth Login Page", async ({ page }) => {

    const email = page.locator("#userEmail")
    const userPassword = page.locator("#userPassword")
    const loginBtn = page.locator("[value='Login']")
    const products = page.locator(".card-body b")

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await email.fill(uniqueEmail)
    await userPassword.fill("Girija@123")
    await loginBtn.click()
    //await page.waitForLoadState('networkidle')
    await products.first().waitFor()
    console.log(await products.allTextContents())
    console.log(await products.first().textContent())
})