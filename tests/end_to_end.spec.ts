import {test,expect} from "@playwright/test"
import end_to_end from "../testdata/end_to_end.json"
import {dropDown} from "../utilities/dropDown"
import { LoginPage } from "../pageobjectmodel/loginpage"
import { ProductPage } from "../pageobjectmodel/productpage"



test("Assertions",async({page})=>{
    await page.goto("https://www.saucedemo.com")

    //!hardcode
    // await expect (page).toHaveURL('https://www.saucedemo.com')
    // await expect(page).toHaveTitle('Swag Labs')
    // await page.locator('#user-name').fill("standard_user")
    // await page.locator('#password').fill("secret_sauce")

    // await page.getByRole('button',{name:"Login"}).click()

    // await expect(page.locator('//span[text()="Products"]')).toHaveText('Products')

    // await page.locator('.product_sort_container').click()
    // await page.locator('.product_sort_container').selectOption('Price (low to high)')

    // await expect(page.locator('//div[text()="Sauce Labs Onesie"]')).toContainText('Labs Onesie')

    // await page.locator('#add-to-cart-sauce-labs-onesie').hover()
    // await page.locator('#add-to-cart-sauce-labs-onesie').click()
    // await page.locator('#add-to-cart-sauce-labs-bike-light').click()
    // await expect (page.locator('//span[text()="2"]')).toHaveText("2")
    // await page.locator('//a[@class="shopping_cart_link"]').click()
    // await page.locator('[name="checkout"]').click()
    // await page.locator('#first-name').fill("sri")
    // await page.locator('#last-name').fill("kana")
    // await page.locator('#postal-code').fill("500060")
    // await page.locator('#continue').click()

    // await expect(page.locator('//span[text()="Checkout: Overview"]')).toContainText('Checkout')

    // await page.locator('#finish').click()

    // await expect(page.locator('//h2[text()="Thank you for your order!"]')).toHaveText('Thank you for your order!')
    // await page.locator('#back-to-products').click()

    //!implementing json(ddt)

    // await expect (page).toHaveURL('https://www.saucedemo.com')
    // await expect(page).toHaveTitle('Swag Labs')
    // await page.locator('#user-name').fill(end_to_end.user_name)
    // await page.locator('#password').fill(end_to_end.password)

    // await page.getByRole('button',{name:"Login"}).click()

    // await expect(page.locator('//span[text()="Products"]')).toHaveText('Products')

    // await page.locator('.product_sort_container').click()
    // await page.locator('.product_sort_container').selectOption('Price (low to high)')

    // await expect(page.locator('//div[text()="Sauce Labs Onesie"]')).toContainText('Labs Onesie')

    // await page.locator('#add-to-cart-sauce-labs-onesie').hover()
    // await page.locator('#add-to-cart-sauce-labs-onesie').click()
    // await page.locator('#add-to-cart-sauce-labs-bike-light').click()
    // await expect (page.locator('//span[text()="2"]')).toHaveText("2")

    // await page.locator('//a[@class="shopping_cart_link"]').click()
    // await page.locator('#checkout').click()
    // await page.locator('#first-name').fill(end_to_end.first_name)
    // await page.locator('#last-name').fill(end_to_end.last_name)
    // await page.locator('#postal-code').fill(end_to_end.postal_code)
    // await page.locator('#continue').click()

    // await expect(page.locator('//span[text()="Checkout: Overview"]')).toContainText('Checkout')

    // await page.locator('#finish').click()

    // await expect(page.locator('//h2[text()="Thank you for your order!"]')).toHaveText('Thank you for your order!')
    // await page.locator('#back-to-products').click()


    // ! implementing ddt, utilities
    // await expect (page).toHaveURL('https://www.saucedemo.com')
    // await expect(page).toHaveTitle('Swag Labs')
    // await page.locator('#user-name').fill(end_to_end.first_name)
    // await page.locator('#password').fill(end_to_end.password)
    // await page.getByRole('button',{name:"Login"}).click()
    // await expect(page.locator('//span[text()="Products"]')).toHaveText('Products')


    // await page.locator('.product_sort_container').click()
    // // await page.locator('.product_sort_container').selectOption('Price (low to high)')
    // await dropDown(page,".product_sort_container","Price (low to high)")
    
    // await expect(page.locator('//div[text()="Sauce Labs Onesie"]')).toContainText('Labs Onesie')
    // await page.locator('#add-to-cart-sauce-labs-onesie').hover()
    // await page.locator('#add-to-cart-sauce-labs-onesie').click()
    // await page.locator('#add-to-cart-sauce-labs-bike-light').click()
    // await expect (page.locator('//span[text()="2"]')).toHaveText("2")
    // await page.locator('//a[@class="shopping_cart_link"]').click()
    // await page.locator('#checkout').click()


    // await page.locator('#first-name').fill(end_to_end.first_name)
    // await page.locator('#last-name').fill(end_to_end.last_name)
    // await page.locator('#postal-code').fill(end_to_end.postal_code)
    // await page.locator('#continue').click()
    // await expect(page.locator('//span[text()="Checkout: Overview"]')).toContainText('Checkout')
    // await page.locator('#finish').click()
    // await expect(page.locator('//h2[text()="Thank you for your order!"]')).toHaveText('Thank you for your order!')
    // await page.locator('#back-to-products').click()


    // await page.locator('#react-burger-menu-btn').click()
    // await page.locator('#logout_sidebar_link').click()

    

//!implementing ddt,utilities,pom

let login1 = new LoginPage(page)
await login1.login(end_to_end.user_name,end_to_end.password)

let p1 = new ProductPage(page)
await p1.product()
await p1.checkout1()
})