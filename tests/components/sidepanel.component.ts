import Page from '../pages/page';

const sidepanelOption = (link: string) => `ul li a[href*="${link}"]`;
const adminLink = sidepanelOption('/admin/viewAdminModule');
const myInfoLink = sidepanelOption('/viewMyDetails');
const dashboardLink = sidepanelOption('/dashboard/index');

export class SidepanelComponent extends Page {
    async getAdminLink() {
        return await super.getElement(adminLink);
    }

    async getMyInfoLink() {
        return await super.getElement(myInfoLink);
    }

    async getDashboardLink() {
        return await super.getElement(dashboardLink);
    }

    async clickAdminLink() {
        await super.clickLocator(await this.getAdminLink());
    }

    async clickMyInfoLink() {
        await super.clickLocator(await this.getMyInfoLink());
    }

    async clickDashboardLink() {
        await super.clickLocator(await this.getDashboardLink());
    }
}