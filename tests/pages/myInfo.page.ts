import Page from './page';

const firstNameInput = 'input[name="firstName"]';
const middleNameInput = 'input[name="middleName"]';
const lastNameInput = 'input[name="lastName"]';
const formLoader = 'form:has('+firstNameInput+') .oxd-form-loader';

export class MyInfoPage extends Page {
    async getFirstNameInput() {
        return await super.getElement(firstNameInput);
    }

    async getMiddleNameInput() {
        return await super.getElement(middleNameInput);
    }

    async getLastNameInput() {
        return await super.getElement(lastNameInput);
    }

    async getFirstNameInputText() {
        await super.waitForLocator(await this.getFirstNameInput());
        return await super.getInputValue(await this.getFirstNameInput());
    }

    async getMiddleNameInputText() {
        await super.waitForLocator(await this.getMiddleNameInput());
        return await super.getInputValue(await this.getMiddleNameInput());
    }

    async getLastNameInputText() {
        await super.waitForLocator(await this.getLastNameInput());
        return await super.getInputValue(await this.getLastNameInput());
    }

    async getFormLoader() {
        return await super.getElement(formLoader);
    }

    async waitForFormLoaded() {
        await super.waitForLocator(await this.getFirstNameInput());
        await super.waitForLocatorHidden(await this.getFormLoader());
    }

    async getFullName() {
        await this.waitForFormLoaded();
        const names = [
            await this.getFirstNameInputText(),
            await this.getMiddleNameInputText(),
            await this.getLastNameInputText(),
        ];
        return names.filter(name => name !== '').join(' ');
    }
}