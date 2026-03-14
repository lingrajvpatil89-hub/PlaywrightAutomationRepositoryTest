import{test,expect} from '@playwright/test'

test('Login to app 1',async ({page})=>{

    await page.pause()

    await page.goto("https://demo.applitools.com/")
await page.pause()


await page.waitForTimeout(5000)

   await page.locator("//input[@id='username']")

     await page.locator("//input[@id='password']")

 await page.locator("//a[@id='log-in']")





})