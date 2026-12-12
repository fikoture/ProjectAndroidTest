import {test, expect} from '@playwright/test';

test('login_test', async ({page}) => {
    await page.goto('/')
    await expect(page).toHaveTitle('Poly')
});