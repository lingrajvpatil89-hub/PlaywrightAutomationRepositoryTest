import{test,expect} from '@playwright/test';


test('Sauceslogin',async({page})=>{


   await  page.goto("https://www.saucedemo.com/")

await page.pause()

   await page.locator('//input[@id="user-name"]').fill("standard_user")

   await page.locator('[id="password"]').fill("secret_sauce")

   await page.locator ('[id="login-button"]').click()










})
