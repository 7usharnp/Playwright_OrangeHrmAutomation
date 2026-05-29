import {test} from "@playwright/test";
import {LoginPage} from '../pages/LoginPage';

test.describe('Login page tests', ()=>{
    test('login with correct credential',async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.gotoOrangeHrm();
        await loginPage.loginOrangeHrm('Admin','admin123');
    })
})