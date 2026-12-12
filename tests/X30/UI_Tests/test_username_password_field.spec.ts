import {test, expect} from '@playwright/test';


test('Username, Password and signin', async ({page}) => {
    await page.goto('/');
    await expect(page.getByPlaceholder('User Name')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button',{name:'Sign In'})).toBeVisible();


})