import { faker, fakerUK } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { HeaderComponent } from '../components/header.component';

const cyrillicLetters = 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя';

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

    async getInvalidCredentials() {
        const username = process.env.STANDARD_USERNAME!;
        const password = process.env.STANDARD_PASSWORD!;

        return [
            { username, password: faker.internet.password() },
            { username: faker.internet.username(), password },
            { username: faker.internet.username(), password: faker.internet.password() },
            { username, password: password.toUpperCase() },
            { username: fakerUK.internet.displayName(), password: fakerUK.string.fromCharacters(cyrillicLetters, 12) },
        ];
    }

    async getBlankCredentials() {
        const username = process.env.STANDARD_USERNAME!;
        const password = process.env.STANDARD_PASSWORD!;

        return [
            { username, password: '' },
            { username: '', password },
            { username: '', password: '' },
            { username, password: '   ' },
            { username: '   ', password },
            { username: '   ', password: '   ' },
        ];
    }
}