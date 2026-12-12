import {Page} from '@playwright/test';



export async function login(page: Page, username: string, password: string) {

    await page.goto('/');
    await page.getByPlaceholder('User Name').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', {name: 'Sign In'}).click();
}
