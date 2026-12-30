import { readFile } from 'node:fs/promises';
import { Locator, Page as PlaywrightPage } from "@playwright/test";

export const genericDropdown = (label: string) => `//label[text()="${label}"]/../following-sibling::div`;
export const genericDropdownOption = (text: string) => `//div[@role="option" and normalize-space(.)="${text}"]`;
export const genericInput = (label: string) => `//label[text()="${label}"]/../following-sibling::div//input`;
export const genericTableRow = (cellText: string) => `//div[@role="row" and .//div[@role="cell" and normalize-space(.)="${cellText}"]]`;
export const firstAutocompleteOption = '(//div[@role="option" and not(contains(., "Searching"))])[1]';
export const confirmDeleteButton = '//button[contains(., "Yes, Delete")]';

export default class Page {
    protected page: PlaywrightPage;

    /**
     * @param {PlaywrightPage} page
     */
    constructor(page: PlaywrightPage) {
        this.page = page;
    }

    async openUrl(path: string) {
        await this.page.goto(path, { waitUntil: "load" });
    }

    async openBaseUrl() {
        await this.openUrl("/");
    }

    async reloadPage() {
        await this.page.reload();
    }

    async getElement(selector: string) {
        return this.page.locator(selector);
    }

    async clickLocator(locator: Locator) {
        await locator.click();
    }

    async enterText(locator: Locator, text: string) {
        await locator.fill(text);
    }

    async clickAndWaitForResponse(locator: Locator, method: string, urlPart: string) {
        await Promise.all([
            this.page.waitForResponse(response => response.request().method() === method && response.url().includes(urlPart)),
            this.clickLocator(locator),
        ]);
    }

    async hoverLocator(locator: Locator, position: { x: number; y: number }) {
        await locator.hover({ position });
    }

    async uploadFile(locator: Locator, filePath: string) {
        await locator.setInputFiles(filePath);
    }

    async downloadFile(locator: Locator) {
        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.clickLocator(locator),
        ]);
        return {
            fileName: download.suggestedFilename(),
            content: await readFile(await download.path(), 'utf8'),
        };
    }

    async waitForLocator(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async waitForLocatorHidden(locator: Locator) {
        await locator.waitFor({ state: 'hidden' });
    }

    async getInputValue(locator: Locator) {
        return await locator.inputValue();
    }

    async getTexts(locator: Locator) {
        return await locator.allInnerTexts();
    }

    async getSize(locator: Locator) {
        const { width, height } = (await locator.boundingBox())!;
        return { width, height };
    }

    async sendGetRequest(path: string) {
        const response = await this.page.request.get(path);
        return await response.json();
    }
}