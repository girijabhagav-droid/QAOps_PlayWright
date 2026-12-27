class LoginPage{
 
    constructor(page){

        this.page= page
        this.userName = page.getByPlaceholder("email@example.com")
        this.userPassword = page.getByPlaceholder("enter your passsword")
        this.loginBtn = page.getByRole("button", {name: 'Login'})
        this.products = page.locator(".card-body")
    }

    async goTo(){

        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }
 
    async validLogin(email, userPassword){

    
        await this.userName.fill(email)
        await this.userPassword.fill(userPassword)
        await this.loginBtn.click()
        await this.products.first().waitFor()
    }
}

module.exports={LoginPage}