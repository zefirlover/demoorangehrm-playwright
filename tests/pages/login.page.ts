import Page from './page';

const usernameInput = 'input[name="username"]';
const passwordInput = 'input[name="password"]';
const loginButton = 'button[type="submit"]';
const errorAlert = '[role="alert"]';
const fieldError = '.oxd-input-field-error-message';
const usernameRequiredError = '.oxd-input-group:has('+usernameInput+') '+fieldError;
const passwordRequiredError = '.oxd-input-group:has('+passwordInput+') '+fieldError;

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

    async getErrorAlert() {
        return await super.getElement(errorAlert);
    }

    async getUsernameRequiredError() {
        return await super.getElement(usernameRequiredError);
    }

    async getPasswordRequiredError() {
        return await super.getElement(passwordRequiredError);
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