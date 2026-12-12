import {test, expect} from "@playwright/test";


const username = process.env.X30_USERNAME ?? '';
const password = process.env.X30_PASSWORD ?? '';

test('Positive Log-in',async({page})=>{
    await page.goto('/');
    await page.getByPlaceholder('User Name').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', {name: 'Sign In'}).click();
    await expect(page.getByRole('heading',{name:'Last Login Information'})).toBeVisible()
    await expect(page.getByRole('button',{name:'OK'})).toBeVisible()

})
