import {Page ,Locator } from "@playwright/test";

export class LoginPage {
    readonly page: Page;
    readonly userNameInput:Locator;
    readonly passwordInput:Locator;
    readonly loginBtn:Locator;

    constructor(page:Page){
        this.page=page;
        this.userNameInput=page.getByRole('textbox', { name: 'Username' });
        this.passwordInput=page.getByRole('textbox', { name: 'Password' });
        this.loginBtn=page.getByRole('button', { name: 'Login' });
    }

    /**
     * To open orange hrm url in browser
     */
    async gotoOrangeHrm(){
       await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    /**
     * To login in orange hrm application
     * @param username 
     * @param password 
     */
    async loginOrangeHrm(username:string, password:string){
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }


}