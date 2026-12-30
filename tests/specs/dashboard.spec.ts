import { expect } from '@playwright/test';
import { test } from '../../fixtures/fixtures';
import { locationChart, subUnitChart, unassignedLabel } from '../pages/dashboard.page';

test.describe('Dashboard charts testing', () => {
    test.beforeEach(async ({ loginPage, helper, sidepanelComponent }) => {
        await loginPage.openBaseUrl();
        await helper.login(process.env.STANDARD_USERNAME!, process.env.STANDARD_PASSWORD!);
        await sidepanelComponent.clickDashboardLink();
    })

    test('Verify charts and their legends are visible', async ({ dashboardPage }) => {
        for (const chart of [subUnitChart, locationChart]) {
            await expect(await dashboardPage.getChart(chart)).toBeVisible();
            await expect(await dashboardPage.getLegend(chart)).toBeVisible();
        }
    });

    test('Verify legend labels match the data from the API', async ({ dashboardPage }) => {
        const subUnits = await dashboardPage.getSubUnits();
        const locations = await dashboardPage.getLocations();

        await expect(await dashboardPage.getLegendLabels(subUnitChart)).toHaveText(subUnits.map(({ label }) => label));
        await expect(await dashboardPage.getLegendLabels(locationChart)).toHaveText(locations.map(({ label }) => label));
    });

    test('Verify charts do not show labels of the other chart', async ({ dashboardPage }) => {
        const charts = [
            { title: subUnitChart, otherSlices: await dashboardPage.getLocations() },
            { title: locationChart, otherSlices: await dashboardPage.getSubUnits() },
        ];

        for (const { title, otherSlices } of charts) {
            const legend = await dashboardPage.getLegend(title);
            await expect(legend).toBeVisible();
            for (const { label } of otherSlices.filter(({ label }) => label !== unassignedLabel)) {
                await expect(legend).not.toContainText(label);
            }
        }
    });

    test('Verify chart percentages add up to 100%', async ({ dashboardPage }) => {
        const charts = [
            { title: subUnitChart, slices: await dashboardPage.getSubUnits() },
            { title: locationChart, slices: await dashboardPage.getLocations() },
        ];

        for (const { title, slices } of charts) {
            const percentages = await dashboardPage.getPercentages(title, slices);
            const sum = percentages.reduce((total, percentage) => total + percentage, 0);
            // chart rounds each percentage, so the sum can be slightly off, like 99.99
            expect(sum).toBeCloseTo(100, 1);
        }
    });

    test.afterEach(async ({ helper }) => {
        await helper.logout();
    })
})