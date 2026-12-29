import { LoginPage } from '../pages/login.page';
import { HeaderComponent } from '../components/header.component';

export class Helper {
	readonly loginPage: LoginPage;
    readonly headerComponent: HeaderComponent;

    constructor(loginPage: LoginPage, headerComponent: HeaderComponent) {
        this.loginPage = loginPage;
        this.headerComponent = headerComponent;
    }

    async login(login: string, password: string) {
        await this.loginPage.fillUsernameInput(login);
        await this.loginPage.fillPasswordInput(password);
        await this.loginPage.clickLoginButton();
    }

    async logout() {
        if (await (await this.headerComponent.getUserDropdown()).isVisible()) {
            await this.headerComponent.clickUserDropdown();
            await this.headerComponent.clickLogoutOption();
        }
    }
}