import {test, expect} from "@playwright/test";

test('Negative log-in test', async ({page}) => {
    await page.goto('https://192.168.1.5');
    await page.getByPlaceholder('User Name').fill('admin');
    await page.getByPlaceholder('Password').fill('1234');
    await page.getByRole('button',{name:'Sign In'}).click();
    await expect(page.getByText('Invalid ID or password. Please check your credentials and try again')).toBeVisible()



});