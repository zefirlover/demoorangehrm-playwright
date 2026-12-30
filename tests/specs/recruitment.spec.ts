import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { test } from '../../fixtures/fixtures';

test.describe('Recruitment vacancies testing', () => {
    let vacancyName = '';
    let jobTitle = '';
    let hiringManager = '';
    let isVacancyCreated = false;

    test.beforeEach(async ({ loginPage, helper, sidepanelComponent, myInfoPage, vacanciesPage }) => {
        await loginPage.openBaseUrl();
        await helper.login(process.env.STANDARD_USERNAME!, process.env.STANDARD_PASSWORD!);
        await sidepanelComponent.clickMyInfoLink();
        const employeeName = await myInfoPage.getFullName();
        hiringManager = await myInfoPage.getFirstNameInputText() + ' ' + await myInfoPage.getLastNameInputText();

        await sidepanelComponent.clickRecruitmentLink();
        await vacanciesPage.clickVacanciesTab();
        await vacanciesPage.waitForVacanciesPage();
        vacancyName = 'Test vacancy ' + faker.string.numeric(10);
        jobTitle = faker.helpers.arrayElement(await vacanciesPage.getJobTitles());
        await helper.createVacancy(vacancyName, jobTitle, employeeName);
        isVacancyCreated = true;

        await vacanciesPage.clickVacanciesTab();
        await vacanciesPage.waitForVacanciesPage();
    })

    test('Verify vacancy is found only by its job title', async ({ vacanciesPage }) => {
        test.slow();

        await vacanciesPage.selectJobTitle(jobTitle);
        await vacanciesPage.clickSearchButton();
        await expect(await vacanciesPage.getVacancyRow(vacancyName)).toBeVisible();

        const jobTitles = await vacanciesPage.getJobTitles();
        for (const otherJobTitle of jobTitles.filter(title => title !== jobTitle)) {
            await vacanciesPage.selectJobTitle(otherJobTitle);
            await vacanciesPage.clickSearchButton();
            await expect(await vacanciesPage.getVacancyRow(vacancyName), otherJobTitle).toBeHidden();
        }
    });

    test('Verify vacancy is found only by its status', async ({ vacanciesPage }) => {
        await vacanciesPage.selectStatus('Active');
        await vacanciesPage.clickSearchButton();
        await expect(await vacanciesPage.getVacancyRow(vacancyName)).toBeVisible();

        await vacanciesPage.selectStatus('Closed');
        await vacanciesPage.clickSearchButton();
        await expect(await vacanciesPage.getVacancyRow(vacancyName)).toBeHidden();
    });

    test('Verify vacancy is found by its name and hiring manager until it is deleted', async ({ vacanciesPage }) => {
        await vacanciesPage.selectVacancy(vacancyName);
        await vacanciesPage.clickSearchButton();
        await expect(await vacanciesPage.getVacancyRows()).toHaveCount(1);
        await expect(await vacanciesPage.getVacancyRow(vacancyName)).toBeVisible();

        await vacanciesPage.selectVacancy('-- Select --');
        await vacanciesPage.selectHiringManager(hiringManager);
        await vacanciesPage.clickSearchButton();
        await expect(await vacanciesPage.getVacancyRow(vacancyName)).toBeVisible();

        await vacanciesPage.deleteVacancy(vacancyName);
        isVacancyCreated = false;

        await vacanciesPage.clickVacanciesTab();
        await vacanciesPage.waitForVacanciesPage();
        await vacanciesPage.clickVacancyDropdown();
        await expect(await vacanciesPage.getDropdownOption('-- Select --')).toBeVisible();
        await expect(await vacanciesPage.getDropdownOption(vacancyName)).toBeHidden();
    });

    test.afterEach(async ({ vacanciesPage, helper }) => {
        if (isVacancyCreated) {
            await vacanciesPage.reloadPage();
            await vacanciesPage.waitForVacanciesPage();
            await vacanciesPage.deleteVacancy(vacancyName);
            isVacancyCreated = false;
        }
        await helper.logout();
    })
})