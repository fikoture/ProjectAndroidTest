import {test, expect} from "@playwright/test";
import { login } from '../helpers/login';

test('Negative log-in test', async ({page}) => {
    await login(page,'admin','1234')
    await expect(page.getByText('Invalid ID or password. Please check your' +
        ' credentials and try again')).toBeVisible()

});