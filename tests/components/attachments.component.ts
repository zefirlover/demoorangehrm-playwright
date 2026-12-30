import Page, { confirmDeleteButton } from '../pages/page';

const addButton = '//button[@type="button" and contains(., "Add")]';
const fileInput = 'input[type="file"]';
const commentInput = 'textarea';
const saveButton = 'form:has('+fileInput+') button[type="submit"]';
const recordsFound = '//span[contains(., "Found")]';
const loader = '.oxd-table-loader';
const attachmentRow = (description: string) => `//div[@role="row" and .//div[@role="cell" and normalize-space(.)="${description}"]]`;
const attachmentFileName = (description: string) => attachmentRow(description) + '//div[@role="cell"][2]';
const deleteButton = (description: string) => attachmentRow(description) + '//button[i[contains(@class, "bi-trash")]]';
const downloadButton = (description: string) => attachmentRow(description) + '//button[i[contains(@class, "bi-download")]]';

export class AttachmentsComponent extends Page {
    async getAddButton() {
        return await super.getElement(addButton);
    }

    async getFileInput() {
        return await super.getElement(fileInput);
    }

    async getCommentInput() {
        return await super.getElement(commentInput);
    }

    async getSaveButton() {
        return await super.getElement(saveButton);
    }

    async getRecordsFound() {
        return await super.getElement(recordsFound);
    }

    async getLoader() {
        return await super.getElement(loader);
    }

    async getAttachmentRow(description: string) {
        return await super.getElement(attachmentRow(description));
    }

    async getAttachmentFileName(description: string) {
        return await super.getElement(attachmentFileName(description));
    }

    async getDeleteButton(description: string) {
        return await super.getElement(deleteButton(description));
    }

    async getDownloadButton(description: string) {
        return await super.getElement(downloadButton(description));
    }

    async getConfirmDeleteButton() {
        return await super.getElement(confirmDeleteButton);
    }

    async clickAddButton() {
        await super.clickLocator(await this.getAddButton());
    }

    async selectFile(filePath: string) {
        await super.uploadFile(await this.getFileInput(), filePath);
    }

    async fillCommentInput(text: string) {
        await super.enterText(await this.getCommentInput(), text);
    }

    async clickSaveButton() {
        await super.clickLocator(await this.getSaveButton());
    }

    async waitForAttachmentsLoaded() {
        await super.waitForLocator(await this.getRecordsFound());
        await super.waitForLocatorHidden(await this.getLoader());
    }

    async downloadAttachment(description: string) {
        return await super.downloadFile(await this.getDownloadButton(description));
    }

    async deleteAttachment(description: string) {
        await super.clickLocator(await this.getDeleteButton(description));
        await super.clickLocator(await this.getConfirmDeleteButton());
        await super.waitForLocatorHidden(await this.getAttachmentRow(description));
        await this.waitForAttachmentsLoaded();
    }
}
