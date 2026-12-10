import {type Page, type Locator} from '@playwright/test';
import {SELECTORS} from "../components/selectors.js";
import {CartItem} from "../components/CartItem.js";

export class CartPage {
    constructor(private readonly page: Page) {
    }

    get checkoutButton(): Locator {
        return this.page.locator('[data-test="checkout"]');
    }

    get title(): Locator {
        return this.page.locator('[data-test="title"]');
    }

    async goToCheckout() {
        await this.checkoutButton.click();
    }

    product(name: string): CartItem {
        const root = this.page
            .locator(SELECTORS.elements.item)
            .filter({hasText: name});

        return new CartItem(root);
    }
}