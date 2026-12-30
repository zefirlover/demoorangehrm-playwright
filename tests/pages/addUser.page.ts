import Page, { firstAutocompleteOption, genericDropdown, genericDropdownOption, genericInput } from './page';

const userRoleDropdown = genericDropdown('User Role');
const statusDropdown = genericDropdown('Status');
const adminOption = genericDropdownOption('Admin');
const essOption = genericDropdownOption('ESS');
const enabledOption = genericDropdownOption('Enabled');
const disabledOption = genericDropdownOption('Disabled');
const employeeNameInput = genericInput('Employee Name');
const usernameInput = genericInput('Username');
const passwordInput = genericInput('Password');
const confirmPasswordInput = genericInput('Confirm Password');
const submitButton = 'button[type="submit"]';

export class AddUserPage extends Page {
    async getUserRoleDropdown() {
        return await super.getElement(userRoleDropdown);
    }

    async getStatusDropdown() {
        return await super.getElement(statusDropdown);
    }

    async getAdminOption() {
        return await super.getElement(adminOption);
    }

    async getEssOption() {
        return await super.getElement(essOption);
    }

    async getEnabledOption() {
        return await super.getElement(enabledOption);
    }

    async getDisabledOption() {
        return await super.getElement(disabledOption);
    }

    async getEmployeeNameInput() {
        return await super.getElement(employeeNameInput);
    }

    async getUsernameInput() {
        return await super.getElement(usernameInput);
    }

    async getPasswordInput() {
        return await super.getElement(passwordInput);
    }

    async getConfirmPasswordInput() {
        return await super.getElement(confirmPasswordInput);
    }

    async getSubmitButton() {
        return await super.getElement(submitButton);
    }

    async clickUserRoleDropdown() {
        await super.clickLocator(await this.getUserRoleDropdown());
    }

    async clickStatusDropdown() {
        await super.clickLocator(await this.getStatusDropdown());
    }

    async clickAdminOption() {
        await super.clickLocator(await this.getAdminOption());
    }

    async clickEssOption() {
        await super.clickLocator(await this.getEssOption());
    }

    async clickEnabledOption() {
        await super.clickLocator(await this.getEnabledOption());
    }

    async clickDisabledOption() {
        await super.clickLocator(await this.getDisabledOption());
    }

    async fillEmployeeNameInput(text: string) {
        await super.enterText(await this.getEmployeeNameInput(), text);
    }

    async fillUsernameInput(text: string) {
        await super.enterText(await this.getUsernameInput(), text);
    }

    async fillPasswordInput(text: string) {
        await super.enterText(await this.getPasswordInput(), text);
    }

    async fillConfirmPasswordInput(text: string) {
        await super.enterText(await this.getConfirmPasswordInput(), text);
    }

    async clickSubmitButton() {
        await super.clickLocator(await this.getSubmitButton());
    }

    async getFirstEmployeeNameOption() {
        return await super.getElement(firstAutocompleteOption);
    }

    async clickFirstEmployeeNameOption() {
        await super.clickLocator(await this.getFirstEmployeeNameOption());
    }

    async waitForAddUserForm() {
        await super.waitForLocator(await this.getConfirmPasswordInput());
    }
}
