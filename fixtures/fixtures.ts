import { test as base } from "@playwright/test";
import Page from '../tests/pages/page';
import { LoginPage } from '../tests/pages/login.page';
import { AdminPage } from '../tests/pages/admin.page';
import { AddUserPage } from '../tests/pages/addUser.page';
import { EditUserPage } from '../tests/pages/editUser.page';
import { MyInfoPage } from '../tests/pages/myInfo.page';
import { DashboardPage } from '../tests/pages/dashboard.page';
import { VacanciesPage } from '../tests/pages/vacancies.page';
import { AddVacancyPage } from '../tests/pages/addVacancy.page';
import { HeaderComponent } from '../tests/components/header.component';
import { SidepanelComponent } from '../tests/components/sidepanel.component';
import { AttachmentsComponent } from '../tests/components/attachments.component';
import { Helper } from '../tests/helpers/helper';

type MyFixtures = {
    basePage: Page;
    loginPage: LoginPage;
    adminPage: AdminPage;
    addUserPage: AddUserPage;
    editUserPage: EditUserPage;
    myInfoPage: MyInfoPage;
    dashboardPage: DashboardPage;
    vacanciesPage: VacanciesPage;
    addVacancyPage: AddVacancyPage;
    headerComponent: HeaderComponent;
    sidepanelComponent: SidepanelComponent;
    attachmentsComponent: AttachmentsComponent;
    helper: Helper;
}

export const test = base.extend<MyFixtures>({
    basePage: async ({ page }, use) => {
        await use(new Page(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    adminPage: async ({ page }, use) => {
        await use(new AdminPage(page));
    },
    addUserPage: async ({ page }, use) => {
        await use(new AddUserPage(page));
    },
    editUserPage: async ({ page }, use) => {
        await use(new EditUserPage(page));
    },
    myInfoPage: async ({ page }, use) => {
        await use(new MyInfoPage(page));
    },
    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },
    vacanciesPage: async ({ page }, use) => {
        await use(new VacanciesPage(page));
    },
    addVacancyPage: async ({ page }, use) => {
        await use(new AddVacancyPage(page));
    },
    headerComponent: async ({ page }, use) => {
        await use(new HeaderComponent(page));
    },
    sidepanelComponent: async ({ page }, use) => {
        await use(new SidepanelComponent(page));
    },
    attachmentsComponent: async ({ page }, use) => {
        await use(new AttachmentsComponent(page));
    },
    helper: async ({
        loginPage, headerComponent, adminPage, addUserPage, attachmentsComponent, vacanciesPage, addVacancyPage,
    }, use) => {
        await use(new Helper(
            loginPage, headerComponent, adminPage, addUserPage, attachmentsComponent, vacanciesPage, addVacancyPage,
        ));
    }
})