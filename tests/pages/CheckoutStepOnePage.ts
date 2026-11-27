import {type Page, type Locator} from '@playwright/test';

export class CheckoutStepOnePage {
    constructor(private readonly page: Page) {
    }

    get firstname(): Locator {
        return this.page.locator('[data-test="firstName"]');
    }

    get lastname(): Locator {
        return this.page.locator('[data-test="lastName"]');
    }

    get postalCode(): Locator {
        return this.page.locator('[data-test="postalCode"]');
    }

    get continue(): Locator {
        return this.page.locator('[data-test="continue"]');
    }

    async fillFirstname(value: string) {
        await this.firstname.fill(value);
    }

    async fillLastname(value: string) {
        await this.lastname.fill(value);
    }

    async fillPostalCode(value: string) {
        await this.postalCode.fill(value);
    }

    async continueToOverview() {
        await this.continue.click();
    }

}