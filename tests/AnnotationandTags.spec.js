

import{test,expect} from'@playwright/test'

test('Login Sacuces @reg', async({page})=>{

  await page.goto('https://www.saucedemo.com/')

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('[id="login-button"]').click();

    

})

    test('Sauces Add to cart @reg', async({page})=>{

         await page.goto('https://www.saucedemo.com/')

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('[id="login-button"]').click();



        await page.locator('id=add-to-cart-sauce-labs-backpack').click()

        await page.locator('id=add-to-cart-sauce-labs-bike-light').click()

        await page.locator('id=add-to-cart-sauce-labs-bolt-t-shirt').click()



    })

    test('verify remove button', async ({ page }) => {



        await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click()

        await page.locator('//button[@id="add-to-cart-sauce-labs-bike-light"]').click()

        await page.locator('//button[@id="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

        await expect(page.locator('//button[@id="remove-sauce-labs-backpack"]')).toBeVisible()

        await expect(page.locator('//button[@id="remove-sauce-labs-bike-light"]')).toBeVisible()

        await expect(page.locator('//button[@id="remove-sauce-labs-bolt-t-shirt"]')).toBeVisible()


    })

    test('Check the number of iteams added to cart', async ({ page }) => {



        await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click()

        await page.locator('//button[@id="add-to-cart-sauce-labs-bike-light"]').click()

        await page.locator('//button[@id="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

        await expect(page.locator("//a[@class='shopping_cart_link']/span")).toHaveText("3")



    })


    test('Logout test case', async ({ page }) => {


        await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click()

        await page.locator('//button[@id="add-to-cart-sauce-labs-bike-light"]').click()

        await page.locator('//button[@id="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

        await expect(page.locator("//a[@class='shopping_cart_link']/span")).toHaveText("3")

        await page.locator('//button[@id="react-burger-menu-btn"]').click()

        await page.locator('//a[@id="logout_sidebar_link"]').click()

        await expect(page).toHaveURL('https://www.saucedemo.com/')

    })
