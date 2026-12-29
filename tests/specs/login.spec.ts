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
        await helper.login(process.env.STANDARD_USERNAME!, process.env.STANDARD_PASSWORD!);
        await expect(await headerComponent.getUserDropdown()).toBeVisible();
    })

    test('Verify user can logout after login', async ({ helper, loginPage, headerComponent }) => {
        await helper.login(process.env.STANDARD_USERNAME!, process.env.STANDARD_PASSWORD!);
        await headerComponent.waitForUserDropdown();
        await helper.logout();
        await expect(await loginPage.getUsernameInput()).toBeVisible();
    })

    test('Verify user cannot login with invalid credentials', async ({ helper, loginPage }) => {
        for (const { username, password } of await helper.getInvalidCredentials()) {
            await loginPage.reloadPage();
            await helper.login(username, password);
            await expect.soft(await loginPage.getErrorAlert()).toHaveText('Invalid credentials');
        }
    })

    test('Verify username and password are required', async ({ helper, loginPage }) => {
        for (const { username, password } of await helper.getBlankCredentials()) {
            await loginPage.reloadPage();
            await helper.login(username, password);
            if (!username.trim() && password.trim()) {
                await expect.soft(await loginPage.getUsernameRequiredError()).toBeVisible();
            } else if (username.trim() && !password.trim()) {
                await expect.soft(await loginPage.getPasswordRequiredError()).toBeVisible();
            } else {
                await expect.soft(await loginPage.getUsernameRequiredError()).toBeVisible();
                await expect.soft(await loginPage.getPasswordRequiredError()).toBeVisible();
            }
        }
    })

    test.afterEach(async ({ helper }) => {
        await helper.logout();
    })
})