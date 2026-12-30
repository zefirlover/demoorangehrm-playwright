import { faker, fakerUK } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { AdminPage } from '../pages/admin.page';
import { AddUserPage } from '../pages/addUser.page';
import { VacanciesPage } from '../pages/vacancies.page';
import { AddVacancyPage } from '../pages/addVacancy.page';
import { HeaderComponent } from '../components/header.component';
import { AttachmentsComponent } from '../components/attachments.component';

const cyrillicLetters = 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя';

export class Helper {
    readonly loginPage: LoginPage;
    readonly headerComponent: HeaderComponent;
    readonly adminPage: AdminPage;
    readonly addUserPage: AddUserPage;
    readonly attachmentsComponent: AttachmentsComponent;
    readonly vacanciesPage: VacanciesPage;
    readonly addVacancyPage: AddVacancyPage;

    constructor(
        loginPage: LoginPage,
        headerComponent: HeaderComponent,
        adminPage: AdminPage,
        addUserPage: AddUserPage,
        attachmentsComponent: AttachmentsComponent,
        vacanciesPage: VacanciesPage,
        addVacancyPage: AddVacancyPage,
    ) {
        this.loginPage = loginPage;
        this.headerComponent = headerComponent;
        this.adminPage = adminPage;
        this.addUserPage = addUserPage;
        this.attachmentsComponent = attachmentsComponent;
        this.vacanciesPage = vacanciesPage;
        this.addVacancyPage = addVacancyPage;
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

    async createUser(employeeName: string, username: string, password: string) {
        await this.adminPage.clickAddButton();
        await this.addUserPage.waitForAddUserForm();
        await this.addUserPage.clickUserRoleDropdown();
        await this.addUserPage.clickEssOption();
        await this.addUserPage.clickStatusDropdown();
        await this.addUserPage.clickEnabledOption();
        await this.addUserPage.fillEmployeeNameInput(employeeName);
        await this.addUserPage.clickFirstEmployeeNameOption();
        await this.addUserPage.fillUsernameInput(username);
        await this.addUserPage.fillPasswordInput(password);
        await this.addUserPage.fillConfirmPasswordInput(password);
        await this.addUserPage.clickSubmitButton();
        await this.adminPage.waitForUsersList();
    }

    async searchByEmployeeName(employeeName: string) {
        await this.adminPage.fillEmployeeNameInput(employeeName);
        await this.adminPage.clickFirstEmployeeNameOption();
        await this.adminPage.clickSearchButton();
        await this.adminPage.waitForTableLoaded();
    }

    async uploadAttachment(filePath: string, description: string) {
        await this.attachmentsComponent.clickAddButton();
        await this.attachmentsComponent.selectFile(filePath);
        await this.attachmentsComponent.fillCommentInput(description);
        await this.attachmentsComponent.clickSaveButton();
        await this.attachmentsComponent.waitForAttachmentsLoaded();
    }

    async createVacancy(vacancyName: string, jobTitle: string, hiringManager: string) {
        await this.vacanciesPage.clickAddButton();
        await this.addVacancyPage.waitForAddVacancyForm();
        await this.addVacancyPage.fillVacancyNameInput(vacancyName);
        await this.addVacancyPage.selectJobTitle(jobTitle);
        await this.addVacancyPage.fillHiringManagerInput(hiringManager);
        await this.addVacancyPage.clickFirstHiringManagerOption();
        await this.addVacancyPage.clickSaveButton();
        await this.addVacancyPage.waitForVacancySaved();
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