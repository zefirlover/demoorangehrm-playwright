import { AddUserPage } from './addUser.page';

const editUserTitle = '//h6[normalize-space(.)="Edit User"]';
const formLoader = '.oxd-form-loader';

export class EditUserPage extends AddUserPage {
    async getEditUserTitle() {
        return await super.getElement(editUserTitle);
    }

    async getFormLoader() {
        return await super.getElement(formLoader);
    }

    async waitForEditUserForm() {
        await super.waitForLocator(await this.getEditUserTitle());
        await super.waitForLocatorHidden(await this.getFormLoader());
    }
}
