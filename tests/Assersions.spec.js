import{test,expect} from '@playwright/test'

test ('Demo asserions 1', async ({page})=>{

await page.goto('https://kitchen.applitools.com/')

await page.pause()

await expect (page.locator("//h1[text()='The Kitchen']")).toHaveCount(1)

if (await page.$("//h1[text()='The Kitchen']"))
    
{
 await page.locator("//h1[text()='The Kitchen']").click()

}

await expect.soft(page).toHaveTitle(/.*he Kit*/) 

await expect(page).toHaveScreenshot()

})