import { test as base } from "@playwright/test";
import Page from '../tests/pages/page';
import { LoginPage } from '../tests/pages/login.page';

type MyFixtures = {
    basePage: Page;
    loginPage: LoginPage;
}

export const test = base.extend<MyFixtures>({
    basePage: async ({ page }, use) => {
        await use(new Page(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    }
})