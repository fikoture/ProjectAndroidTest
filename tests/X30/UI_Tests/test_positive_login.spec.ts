import {test, expect} from "@playwright/test";
import { login } from '../helpers/login';


const username = process.env.X30_USERNAME ?? '';
const password = process.env.X30_PASSWORD ?? '';

test('Positive Log-in',async({page})=>{
    await login(page,username,password)
    await expect(page.getByRole('heading',{name:'Last Login Information'})).toBeVisible()
    await expect(page.getByRole('button',{name:'OK'})).toBeVisible()

})
