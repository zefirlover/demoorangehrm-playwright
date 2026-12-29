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
})