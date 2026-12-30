import Page, { confirmDeleteButton, firstAutocompleteOption, genericInput, genericTableRow } from './page';

const usersUrl = '/web/index.php/admin/viewSystemUsers';
const addButton = '//button[@type="button" and contains(., "Add")]';
const employeeNameInput = genericInput('Employee Name');
const userManagementTab = '//span[normalize-space(.)="User Management"]';
const usersOption = '//a[@role="menuitem" and normalize-space(.)="Users"]';
const searchButton = 'button[type="submit"]';
const userRow = (username: string) => genericTableRow(username);
const deleteButton = (username: string) => userRow(username) + '//button[i[contains(@class, "bi-trash")]]';
const editButton = (username: string) => userRow(username) + '//button[i[contains(@class, "bi-pencil-fill")]]';
const userStatus = (username: string) => userRow(username) + '//div[@role="cell"][5]';
const tableLoader = '.oxd-table-loader';

export class AdminPage extends Page {
    async openUsersPage() {
        await super.openUrl(usersUrl);
    }

    async getAddButton() {
        return await super.getElement(addButton);
    }

    async clickAddButton() {
        await super.clickLocator(await this.getAddButton());
    }

    async getUserManagementTab() {
        return await super.getElement(userManagementTab);
    }

    async getUsersOption() {
        return await super.getElement(usersOption);
    }

    async clickUserManagementTab() {
        await super.clickLocator(await this.getUserManagementTab());
    }

    async clickUsersOption() {
        await super.clickLocator(await this.getUsersOption());
    }

    async getEmployeeNameInput() {
        return await super.getElement(employeeNameInput);
    }

    async getFirstEmployeeNameOption() {
        return await super.getElement(firstAutocompleteOption);
    }

    async getSearchButton() {
        return await super.getElement(searchButton);
    }

    async getUserRow(username: string) {
        return await super.getElement(userRow(username));
    }

    async getDeleteButton(username: string) {
        return await super.getElement(deleteButton(username));
    }

    async getEditButton(username: string) {
        return await super.getElement(editButton(username));
    }

    async getUserStatus(username: string) {
        return await super.getElement(userStatus(username));
    }

    async getTableLoader() {
        return await super.getElement(tableLoader);
    }

    async getConfirmDeleteButton() {
        return await super.getElement(confirmDeleteButton);
    }

    async fillEmployeeNameInput(text: string) {
        await super.enterText(await this.getEmployeeNameInput(), text);
    }

    async clickFirstEmployeeNameOption() {
        await super.clickLocator(await this.getFirstEmployeeNameOption());
    }

    async clickSearchButton() {
        await super.clickLocator(await this.getSearchButton());
    }

    async clickEditButton(username: string) {
        await super.clickLocator(await this.getEditButton(username));
    }

    async waitForUsersList() {
        await super.waitForLocator(await this.getAddButton());
    }

    async waitForTableLoaded() {
        await super.waitForLocatorHidden(await this.getTableLoader());
    }

    async deleteUser(username: string) {
        await super.clickLocator(await this.getDeleteButton(username));
        await super.clickLocator(await this.getConfirmDeleteButton());
        await super.waitForLocatorHidden(await this.getUserRow(username));
        await this.waitForTableLoaded();
    }
}