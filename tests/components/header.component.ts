import Page from '../pages/page';

const pageTitle = '.oxd-topbar-header-breadcrumb-module';
const userProfileImg = 'img[alt="profile picture"]';
const userDropdown = 'li:has('+userProfileImg+')';
const logoutOption = userDropdown+' a[href*="/auth/logout"]';

export class HeaderComponent extends Page {
    async getPageTitle() {
        return await super.getElement(pageTitle);
    }

    async getUserDropdown() {
        return await super.getElement(userDropdown);
    }

    async getLogoutOption() {
        return await super.getElement(logoutOption);
    }

    async waitForUserDropdown() {
        await super.waitForLocator(await this.getUserDropdown());
    }

    async clickUserDropdown() {
        await super.clickLocator(await this.getUserDropdown());
    }

    async clickLogoutOption() {
        await super.clickLocator(await this.getLogoutOption());
    }
}
