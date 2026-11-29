import {type Page, type Locator} from '@playwright/test';
import type {CheckoutData} from "../utils/data.js";

export class CheckoutStepOnePage {
    constructor(private readonly page: Page) {
    }

    get firstName(): Locator {
        return this.page.locator('[data-test="firstName"]');
    }

    get lastName(): Locator {
        return this.page.locator('[data-test="lastName"]');
    }

    get postalCode(): Locator {
        return this.page.locator('[data-test="postalCode"]');
    }

    get continueButton(): Locator {
        return this.page.locator('[data-test="continue"]');
    }

    async fillFirstName(value: string) {
        await this.firstName.fill(value);
    }

    async fillLastName(value: string) {
        await this.lastName.fill(value);
    }

    async fillPostalCode(value: string) {
        await this.postalCode.fill(value);
    }

    async continueToOverview() {
        await this.continueButton.click();
    }

    async fillInformation(user: CheckoutData) {
        await this.fillFirstName(user.firstName);
        await this.fillLastName(user.lastName);
        await this.fillPostalCode(user.postalCode);
    }
}