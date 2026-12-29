import Page from './page';

const usernameInput = 'input[name="username"]';
const passwordInput = 'input[name="password"]';
const loginButton = 'button[type="submit"]';

export class LoginPage extends Page {
    constructor(page: Page['page']) {
        super(page);
    }

    async getUsernameInput() {
        return await super.getElement(usernameInput);
    }

    async getPasswordInput() {
        return await super.getElement(passwordInput);
    }

    async getLoginButton() {
        return await super.getElement(loginButton);
    }

    async fillUsernameInput(text: string) {
        await super.enterText(await this.getUsernameInput(), text);
    }

    async fillPasswordInput(text: string) {
        await super.enterText(await this.getPasswordInput(), text);
    }

    async clickLoginButton() {
        await super.clickLocator(await this.getLoginButton());
    }
}