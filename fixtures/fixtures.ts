import { test as base } from "@playwright/test";
import Page from '../tests/pages/page';
import { LoginPage } from '../tests/pages/login.page';
import { HeaderComponent } from '../tests/components/header.component';
import { Helper } from '../tests/helpers/helper';

type MyFixtures = {
    basePage: Page;
    loginPage: LoginPage;
    headerComponent: HeaderComponent;
    helper: Helper;
}

export const test = base.extend<MyFixtures>({
    basePage: async ({ page }, use) => {
        await use(new Page(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    headerComponent: async ({ page }, use) => {
        await use(new HeaderComponent(page));
    },
    helper: async ({ loginPage, headerComponent }, use) => {
        await use(new Helper(loginPage, headerComponent));
    }
})