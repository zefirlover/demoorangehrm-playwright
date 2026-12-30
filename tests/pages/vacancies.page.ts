import Page, { confirmDeleteButton, genericDropdown, genericDropdownOption, genericTableRow } from './page';

const vacanciesApi = '/web/index.php/api/v2/recruitment/vacancies';
const vacanciesTab = '//a[normalize-space(.)="Vacancies"]';
const vacanciesTitle = '//h5[normalize-space(.)="Vacancies"]';
const addButton = '//button[@type="button" and contains(., "Add")]';
const searchButton = 'button[type="submit"]';
const jobTitleDropdown = genericDropdown('Job Title');
const vacancyDropdown = genericDropdown('Vacancy');
const hiringManagerDropdown = genericDropdown('Hiring Manager');
const statusDropdown = genericDropdown('Status');
const jobTitleOptions = '//div[@role="option" and not(contains(., "-- Select --"))]';
const vacancyRows = '//div[@role="row" and .//div[@role="cell"]]';
const deleteButton = (vacancyName: string) => genericTableRow(vacancyName) + '//button[i[contains(@class, "bi-trash")]]';
const tableLoader = '.oxd-table-loader';

export class VacanciesPage extends Page {
    async getVacanciesTab() {
        return await super.getElement(vacanciesTab);
    }

    async getVacanciesTitle() {
        return await super.getElement(vacanciesTitle);
    }

    async getAddButton() {
        return await super.getElement(addButton);
    }

    async getSearchButton() {
        return await super.getElement(searchButton);
    }

    async getJobTitleDropdown() {
        return await super.getElement(jobTitleDropdown);
    }

    async getVacancyDropdown() {
        return await super.getElement(vacancyDropdown);
    }

    async getHiringManagerDropdown() {
        return await super.getElement(hiringManagerDropdown);
    }

    async getStatusDropdown() {
        return await super.getElement(statusDropdown);
    }

    async getJobTitleOptions() {
        return await super.getElement(jobTitleOptions);
    }

    async getDropdownOption(text: string) {
        return await super.getElement(genericDropdownOption(text));
    }

    async getVacancyRows() {
        return await super.getElement(vacancyRows);
    }

    async getVacancyRow(vacancyName: string) {
        return await super.getElement(genericTableRow(vacancyName));
    }

    async getDeleteButton(vacancyName: string) {
        return await super.getElement(deleteButton(vacancyName));
    }

    async getConfirmDeleteButton() {
        return await super.getElement(confirmDeleteButton);
    }

    async getTableLoader() {
        return await super.getElement(tableLoader);
    }

    async clickVacanciesTab() {
        await super.clickAndWaitForResponse(await this.getVacanciesTab(), 'GET', vacanciesApi + '?model=summary');
    }

    async clickAddButton() {
        await super.clickLocator(await this.getAddButton());
    }

    // the site sends a request only if the filters have changed since the last search
    async clickSearchButton() {
        await super.clickAndWaitForResponse(await this.getSearchButton(), 'GET', vacanciesApi);
        await this.waitForTableLoaded();
    }

    async clickVacancyDropdown() {
        await super.clickLocator(await this.getVacancyDropdown());
    }

    async closeDropdown() {
        await super.clickLocator(await this.getVacanciesTitle());
    }

    async selectJobTitle(jobTitle: string) {
        await super.clickLocator(await this.getJobTitleDropdown());
        await super.clickLocator(await this.getDropdownOption(jobTitle));
    }

    async selectVacancy(vacancyName: string) {
        await this.clickVacancyDropdown();
        await super.clickLocator(await this.getDropdownOption(vacancyName));
    }

    async selectHiringManager(name: string) {
        await super.clickLocator(await this.getHiringManagerDropdown());
        await super.clickLocator(await this.getDropdownOption(name));
    }

    async selectStatus(status: string) {
        await super.clickLocator(await this.getStatusDropdown());
        await super.clickLocator(await this.getDropdownOption(status));
    }

    async waitForTableLoaded() {
        await super.waitForLocatorHidden(await this.getTableLoader());
    }

    async waitForVacanciesPage() {
        await super.waitForLocator(await this.getVacanciesTitle());
        await this.waitForTableLoaded();
    }

    async getJobTitles() {
        await super.clickLocator(await this.getJobTitleDropdown());
        // "-- Select --" appears together with the loaded job titles
        await super.waitForLocator(await this.getDropdownOption('-- Select --'));
        const jobTitles = await super.getTexts(await this.getJobTitleOptions());
        await this.closeDropdown();
        return jobTitles;
    }

    async deleteVacancy(vacancyName: string) {
        await super.clickLocator(await this.getDeleteButton(vacancyName));
        await super.clickAndWaitForResponse(await this.getConfirmDeleteButton(), 'DELETE', vacanciesApi);
        await super.waitForLocatorHidden(await this.getVacancyRow(vacancyName));
        await this.waitForTableLoaded();
    }
}