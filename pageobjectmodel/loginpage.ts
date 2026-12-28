import { Page,Locator,expect } from "@playwright/test";

export class LoginPage{
page:Page;
username : Locator;
password : Locator;
btn : Locator

constructor(page:Page){
this.page = page
this.username = page.locator('#user-name')
this.password = page.locator('#password')
this.btn = page.getByRole('button',{name:"Login"})

}

async login(un:any,pw:any){
       await expect (this.page).toHaveURL('https://www.saucedemo.com')
       await expect(this.page).toHaveTitle('Swag Labs')
       await this.username.fill(un)
       await this.password.fill(pw)
       await this.btn.click()
       await expect(this.page.locator('//span[text()="Products"]')).toHaveText('Products')
}
}