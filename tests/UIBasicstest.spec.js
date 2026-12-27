const {test,expect} = require('@playwright/test')


test('Browser Context PlayWright Test', async({browser})=>
{

    const context =  await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/practice");
    console.log(await page.title());
    await expect(page).toHaveTitle("QA Automation Practice Sites | Playwright, Selenium & API Testing")
    await page.locator("#username").fill("poorvi.10gb@gmailcom")
    await page.locator("[type='password']").fill("Udemy@10")
    await page.locator("#signInBtn").click();

});

test('Page Playwright Test', async ({page})=>
{

    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google")

});

test('Login Validation', async({page}) =>

{
   
    const userName= page.locator("#username")
    const pwd= page.locator("[type='password']")
    const signIn= page.locator("#signInBtn")
    const errorMess= page.locator("[style*=block]")
    const cardTitles=page.locator(".card-body a")
    

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title())

    await userName.fill("poorvi.10gb@gmail.com")
    await pwd.fill("Udemy@11")
    await signIn.click()
    console.log(await errorMess.textContent())
    await expect(errorMess).toContainText("Incorrect")

    await userName.fill("")
    await userName.fill("rahulshettyacademy")
    await pwd.fill("")
    await pwd.fill("Learning@830$3mK2")
    await signIn.click()
    console.log(await cardTitles.first().textContent())
    console.log(await cardTitles.nth(1).textContent())
    console.log(await cardTitles.last().textContent())
    console.log(await cardTitles.allTextContents())
})

test("Dropdown validation", async({page})=>{

    const dropdown= page.locator("select.form-control")
    const terms= page.locator("#terms")
    const radioBtn= page.locator(".radiotextsty").nth(1)
    const okay= page.locator("#okayBtn")
    const blinkURL= page.locator("[href*='documents-request']")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await dropdown.selectOption("consult")

    await radioBtn.click()
    await okay.click()
    console.log (await radioBtn.isChecked())
    await expect(radioBtn).toBeChecked()
    await terms.check()
    await expect(terms).toBeChecked()
    await terms.uncheck()
    expect(await terms.isChecked()).toBeFalsy()
    expect(blinkURL).toHaveAttribute("class","blinkingText")

    })

test("Child window validation", async({browser}) =>
{

    const context = await browser.newContext()
    const page= await context.newPage()
    const blinkURL =page.locator("[href*='documents-request']") 
    const userName= page.locator("#username")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    const[newPage] = await Promise.all([
        context.waitForEvent('page'),
        blinkURL.click()
    ])

    const text=await newPage.locator(".red").textContent()
    const domain= text.split("@")[1].trim()
    console.log(domain)
    
    await userName.fill(domain)
    console.log(await userName.inputValue())
})