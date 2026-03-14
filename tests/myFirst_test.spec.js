const{test,expect}=require('@playwright/test')

test('my first test', async({page,context})=>{

    await context.tracing.start({ screenshots: true, snapshots: true });

await page.goto("https://www.google.com/")
await expect (page).toHaveTitle("Google")

await context.tracing.stop({path:'trace.zip'})




})