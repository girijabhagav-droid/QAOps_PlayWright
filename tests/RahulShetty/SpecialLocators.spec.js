const { test, expect}= require('@playwright/test')


test('Special Locatos', async ({page}) =>{

    const checkBox=page.getByLabel("Check me out if you Love IceCreams!")
    const employStatus=page.getByLabel("Employed")
    const gender= page.getByLabel("Gender")
    const pwd=page.getByPlaceholder("Password")
    const submitBtn=page.getByRole("button", {name: 'Submit'})
    const successMsg=page.getByText("Success! The Form has been submitted successfully!.")
    const shopLink=page.getByRole("link", {name: 'Shop'})

    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await checkBox.check()
    await employStatus.check()
    await gender.selectOption("Female")
    await expect(gender).toHaveValue("Female");
    await pwd.fill("Girija")
    await submitBtn.click()
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible()
    
    //5 sec default timeput for expect assertions. {timeout: 10000} step level
    await expect(successMsg).toBeVisible({timeout: 10000})// step level timeout for expect assertions
    await shopLink.click()
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click()
    
})


test('Playwright Test level timeout', async ({page}) =>{

    test.setTimeout(60000)// overall test level timeout
    const slowExpect= expect.configure({timeout: 9000})// step level timeout for expect assertions
    const checkBox=page.getByLabel("Check me out if you Love IceCreams!")
    const employStatus=page.getByLabel("Employed")
    const gender= page.getByLabel("Gender")
    const pwd=page.getByPlaceholder("Password")
    const submitBtn=page.getByRole("button", {name: 'Submit'})
    const successMsg=page.getByText("Success! The Form has been submitted successfully!.")
    const shopLink=page.getByRole("link", {name: 'Shop'})
    page.setDefaultTimeout(9000) // step level timeout for all actions in this test

    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await checkBox.check()
    await employStatus.check()
    await gender.selectOption("Female")
    await expect(gender).toHaveValue("Female");
    await pwd.fill("Girija")
    await submitBtn.click()
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible()
    
    //5 sec default timeput for expect assertions. {timeout: 10000} step level
    await slowExpect(successMsg).toBeVisible()
    await shopLink.click({timeout: 15000}) // step level timeout for all actions in this test
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop Name")
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click()
    
})