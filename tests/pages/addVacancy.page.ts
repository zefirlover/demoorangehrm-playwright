import Page, { firstAutocompleteOption, genericDropdown, genericDropdownOption, genericInput } from './page';

const addVacancyTitle = '//h6[normalize-space(.)="Add Vacancy"]';
const editVacancyTitle = '//h6[normalize-space(.)="Edit Vacancy"]';
const vacancyNameInput = genericInput('Vacancy Name');
const jobTitleDropdown = genericDropdown('Job Title');
const hiringManagerInput = genericInput('Hiring Manager');
const saveButton = 'button[type="submit"]';

export class AddVacancyPage extends Page {
    async getAddVacancyTitle() {
        return await super.getElement(addVacancyTitle);
    }

    async getEditVacancyTitle() {
        return await super.getElement(editVacancyTitle);
    }

    async getVacancyNameInput() {
        return await super.getElement(vacancyNameInput);
    }

    async getJobTitleDropdown() {
        return await super.getElement(jobTitleDropdown);
    }

    async getJobTitleOption(jobTitle: string) {
        return await super.getElement(genericDropdownOption(jobTitle));
    }

    async getHiringManagerInput() {
        return await super.getElement(hiringManagerInput);
    }

    async getFirstHiringManagerOption() {
        return await super.getElement(firstAutocompleteOption);
    }

    async getSaveButton() {
        return await super.getElement(saveButton);
    }

    async fillVacancyNameInput(text: string) {
        await super.enterText(await this.getVacancyNameInput(), text);
    }

    async selectJobTitle(jobTitle: string) {
        await super.clickLocator(await this.getJobTitleDropdown());
        await super.clickLocator(await this.getJobTitleOption(jobTitle));
    }

    async fillHiringManagerInput(text: string) {
        await super.enterText(await this.getHiringManagerInput(), text);
    }

    async clickFirstHiringManagerOption() {
        await super.clickLocator(await this.getFirstHiringManagerOption());
    }

    async clickSaveButton() {
        await super.clickLocator(await this.getSaveButton());
    }

    async waitForAddVacancyForm() {
        await super.waitForLocator(await this.getAddVacancyTitle());
    }

    // after saving, the site opens the "Edit Vacancy" page
    async waitForVacancySaved() {
        await super.waitForLocator(await this.getEditVacancyTitle());
    }
}