import {type Page, type Locator} from '@playwright/test';
import {ProductCard} from "../components/ProductCard.js";
import {SELECTORS} from "../components/selectors.js";
import {CartItem} from "../components/CartItem.js";

export class CheckoutStepTwoPage {
    constructor(private readonly page: Page) {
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

    async finishOrder() {
        await this.finishButton.click();
    }

    product(name: string): CartItem {
        const root = this.page
            .locator(SELECTORS.elements.item)
            .filter({hasText: name});

        return new CartItem(root);
    }
}