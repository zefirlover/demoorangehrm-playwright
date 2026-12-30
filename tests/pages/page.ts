import { Locator, Page as PlaywrightPage } from "@playwright/test";

export const genericDropdown = (label: string) => `//label[text()="${label}"]/../following-sibling::div`;
export const genericDropdownOption = (text: string) => `//div[@role="option" and normalize-space(.)="${text}"]`;
export const genericInput = (label: string) => `//label[text()="${label}"]/../following-sibling::div//input`;
export const firstAutocompleteOption = '(//div[@role="option" and not(contains(., "Searching"))])[1]';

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

    async waitForLocator(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async waitForLocatorHidden(locator: Locator) {
        await locator.waitFor({ state: 'hidden' });
    }

    async getInputValue(locator: Locator) {
        return await locator.inputValue();
    }
}