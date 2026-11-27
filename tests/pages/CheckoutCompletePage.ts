import { type Page, type Locator} from '@playwright/test';

export class CheckoutCompletePage {

    constructor(private readonly page: Page) {
    }

    get completeHeader(): Locator {
        return this.page.locator('[data-test="complete-header"]');
    }

}