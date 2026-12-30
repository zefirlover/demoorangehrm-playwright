import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { test } from '../../fixtures/fixtures';

const fileName = 'test.txt';
const filePath = resolve(__dirname, '../fixed-data', fileName);

test.describe('My Info attachments testing', () => {
    let uploadedDescription = '';

    test.beforeEach(async ({ loginPage, helper, sidepanelComponent, attachmentsComponent }) => {
        await loginPage.openBaseUrl();
        await helper.login(process.env.STANDARD_USERNAME!, process.env.STANDARD_PASSWORD!);
        await sidepanelComponent.clickMyInfoLink();
        await attachmentsComponent.waitForAttachmentsLoaded();
    })

    test('Verify user can upload attachment with description', async ({ attachmentsComponent, helper }) => {
        const description = faker.lorem.words(3) + faker.string.numeric(4);

        await helper.uploadAttachment(filePath, description);
        uploadedDescription = description;

        await expect(await attachmentsComponent.getAttachmentRow(description)).toBeVisible();
        await expect(await attachmentsComponent.getAttachmentFileName(description)).toHaveText(fileName);
    });

    test('Verify user can download attachment', async ({ attachmentsComponent, helper }) => {
        const description = faker.lorem.words(3) + faker.string.numeric(4);

        await helper.uploadAttachment(filePath, description);
        uploadedDescription = description;

        const downloadedFile = await attachmentsComponent.downloadAttachment(description);
        expect(downloadedFile.fileName).toBe(fileName);
        expect(downloadedFile.content).toBe(readFileSync(filePath, 'utf8'));
    });

    test('Verify user can delete attachment', async ({ attachmentsComponent, helper }) => {
        const description = faker.lorem.words(3) + faker.string.numeric(4);

        await helper.uploadAttachment(filePath, description);
        uploadedDescription = description;

        await expect(await attachmentsComponent.getAttachmentRow(description)).toBeVisible();
        await attachmentsComponent.deleteAttachment(description);

        await attachmentsComponent.reloadPage();
        await attachmentsComponent.waitForAttachmentsLoaded();
        await expect(await attachmentsComponent.getAttachmentRow(description)).toBeHidden();
        uploadedDescription = '';
    });

    test.afterEach(async ({ attachmentsComponent, helper }) => {
        if (uploadedDescription) {
            await attachmentsComponent.deleteAttachment(uploadedDescription);
            uploadedDescription = '';
        }
        await helper.logout();
    })
})
