import { type Page, type Locator} from '@playwright/test';
import {ProductCard} from "../components/ProductCard.js";
import {SELECTORS} from "../components/selectors.js";

class CheckoutStepTwoItem extends ProductCard {

}

export class CheckoutStepTwoPage {

    constructor(private readonly page: Page) {
    }

    get itemQuantity(): Locator {
        return this.page.locator(SELECTORS.itemQuantity);
    }

    get subTotal(): Locator {
        return this.page.locator('[data-test="subtotal-label"]');
    }

    get tax(): Locator {
        return this.page.locator('[data-test="tax-label"]');
    }

    get total(): Locator {
        return this.page.locator('[data-test="total-label"]');
    }

    get finishButton(): Locator {
        return this.page.locator('[data-test="finish"]');
    }

    async finishOrder () {
        return this.finishButton.click();
    }

    product(name: string): CheckoutStepTwoItem {
        const root = this.page
            .locator(SELECTORS.item)
            .filter({hasText: name});

        return new CheckoutStepTwoItem(root);
    }

}