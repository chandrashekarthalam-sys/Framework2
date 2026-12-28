import { Locator, Page, expect } from "@playwright/test"
import { dropDown } from "../utilities/dropDown"

export class ProductPage{
    page:Page
    container : Locator
    firstProduct : Locator
    secondProduct : Locator
    cart : Locator
    checkout : Locator

    constructor(page:any){
       this.page = page
       this.container =  page.locator('.product_sort_container')
       this.firstProduct = page.locator('#add-to-cart-sauce-labs-onesie')
       this.secondProduct = page.locator('#add-to-cart-sauce-labs-bike-light')
       this.cart = page.locator('//a[@class="shopping_cart_link"]')
       this.checkout = page.locator('#checkout')
    }

    async product(){
          await this.container.click()
          await dropDown(this.page,".product_sort_container","Price (low to high)")
          await expect(this.page.locator('//div[text()="Sauce Labs Onesie"]')).toContainText('Labs Onesie')
          await this.firstProduct.hover()
          await this.firstProduct.click()
          await this.secondProduct.click()
          await expect (this.page.locator('//span[text()="2"]')).toHaveText("2")
          await this.cart.click()
    }
       // checkout
    async checkout1(){
         await this.checkout.click()
    }

}