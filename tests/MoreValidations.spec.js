const {test, expect} = require('@playwright/test')

//test.describe.configure({mode:'parallel'})
test.describe.configure({mode: 'serial'})
test('@Tag More Validations and Pop up validate', async ({page})=>
    
{

    const confirmBtn=page.locator("#confirmbtn")
    const mouseHover= page.locator("#mousehover")
    const hideBtn= page.locator("#displayed-text")
    const framePage= page.frameLocator("#courses-iframe")

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await page.goto("http://google.com")
    await page.goBack();
    await page.goForward()
    await page.goBack();
    await expect(hideBtn).toBeVisible()
    await page.locator("#hide-textbox").click();
    await expect(hideBtn).toBeHidden()
    await page.on("dialog", dialog=> dialog.accept())
    await confirmBtn.click()
    await mouseHover.hover()

    await framePage.locator("li a[href*='lifetime-access']:visible").click()
    const subscribersCount= await framePage.locator(".text h2 span").textContent()
    console.log(subscribersCount)
})

test('Screenshot and Visual Comparison', async ({page})=>
    
{

    const confirmBtn=page.locator("#confirmbtn")
    const mouseHover= page.locator("#mousehover")
    const hideBtn= page.locator("#displayed-text")
    const framePage= page.frameLocator("#courses-iframe")

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await page.goto("http://google.com")
    await page.goBack();
    await page.goForward()
    await page.goBack();
    await expect(hideBtn).toBeVisible()
    await page.locator("#displayed-text").screenshot({path: 'partial-screenshot.png'})
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screenshot.png'})
    await expect(hideBtn).toBeHidden()

})

test("Visual comparison", async({page})=>

{

    await page.goto("http://google.com")
    expect(await page.screenshot()).toMatchSnapshot('LandingPage.png')

})