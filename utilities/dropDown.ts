export async function dropDown(page:any,locator:any,value:any){
    await page.locator(locator).selectOption(value)
}

export async function waitForEvent(page:any,eventName:any,locator:any){
      await Promise.all([page.waitForEvent(eventName),
                    page.locator(locator).click()
      ])
}


