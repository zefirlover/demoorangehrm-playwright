import { expect } from '@playwright/test';
import { test } from '../../fixtures/fixtures';

test.describe('Login page testing', () => {
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.openBaseUrl();
    })
    
    test('Verify all needed elements are visible', async ({ loginPage }) => {
        let webpageElements = [
            loginPage.getUsernameInput(),
            loginPage.getPasswordInput(),
            loginPage.getLoginButton()
        ]
        for (const element of webpageElements) {
            await expect.soft(await element).toBeVisible();
        }
    })

    test('Verify user can login with valid credentials', async ({ helper, headerComponent }) => {
        await helper.login(process.env.STANDART_USERNAME!, process.env.STANDART_PASSWORD!);
        await expect(await headerComponent.getUserDropdown()).toBeVisible();
    })

    test('Verify user can logout after login', async ({ helper, loginPage, headerComponent }) => {
        await helper.login(process.env.STANDART_USERNAME!, process.env.STANDART_PASSWORD!);
        await headerComponent.waitForUserDropdown();
        await helper.logout();
        await expect(await loginPage.getUsernameInput()).toBeVisible();
    })

    test.afterEach(async ({ helper }) => {
        await helper.logout();
    })
})