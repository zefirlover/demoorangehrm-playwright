import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { test } from '../../fixtures/fixtures';

test.describe('Admin page testing', () => {
    let createdUsername = '';
    let employeeName = '';

    test.beforeEach(async ({ loginPage, helper, sidepanelComponent, myInfoPage, adminPage }) => {
        await loginPage.openBaseUrl();
        await helper.login(process.env.STANDARD_USERNAME!, process.env.STANDARD_PASSWORD!);
        await sidepanelComponent.clickMyInfoLink();
        employeeName = await myInfoPage.getFullName();
        await sidepanelComponent.clickAdminLink();
        await adminPage.clickUserManagementTab();
        await adminPage.clickUsersOption();
    })

    test('Verify admin can add user', async ({ adminPage, helper }) => {
        test.slow();
        const username = faker.internet.username() + faker.string.numeric(4);
        const password = faker.internet.password({ length: 12, prefix: 'Aa1' });

        await helper.createUser(employeeName, username, password);
        createdUsername = username;
        await helper.searchByEmployeeName(employeeName);
        await expect(await adminPage.getUserRow(username)).toBeVisible();
    });

    test('Verify admin can edit user (update status)', async ({ adminPage, editUserPage, helper }) => {
        test.slow();
        const username = faker.internet.username() + faker.string.numeric(4);
        const password = faker.internet.password({ length: 12, prefix: 'Aa1' });

        await helper.createUser(employeeName, username, password);
        createdUsername = username;
        await helper.searchByEmployeeName(employeeName);
        await adminPage.clickEditButton(username);
        await editUserPage.waitForEditUserForm();
        await editUserPage.clickStatusDropdown();
        await editUserPage.clickDisabledOption();
        await editUserPage.clickSubmitButton();
        await adminPage.waitForUsersList();
        await helper.searchByEmployeeName(employeeName);
        await expect(await adminPage.getUserStatus(username)).toHaveText('Disabled');
    });

    test('Verify admin can delete user', async ({ adminPage, helper }) => {
        test.slow();
        const username = faker.internet.username() + faker.string.numeric(4);
        const password = faker.internet.password({ length: 12, prefix: 'Aa1' });

        await helper.createUser(employeeName, username, password);
        createdUsername = username;
        await helper.searchByEmployeeName(employeeName);
        await expect(await adminPage.getUserRow(username)).toBeVisible();
        await adminPage.deleteUser(username);
        await helper.searchByEmployeeName(employeeName);
        await expect(await adminPage.getUserRow(username)).toBeHidden();
        createdUsername = '';
    });

    test.afterEach(async ({ adminPage, helper }) => {
        if (createdUsername) {
            await adminPage.openUsersPage();
            await helper.searchByEmployeeName(employeeName);
            await adminPage.deleteUser(createdUsername);
            createdUsername = '';
        }
        await helper.logout();
    })
})