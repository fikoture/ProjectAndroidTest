import {test, expect} from '@playwright/test';

test('login_test', async ({page}) => {
    await page.goto('https://192.168.1.5')
    await expect(page).toHaveTitle('Poly')
});