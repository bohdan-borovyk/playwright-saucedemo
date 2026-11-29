import {type Page, type Locator} from '@playwright/test';
import {SELECTORS} from "../components/selectors.js";
import {ProductCard} from "../components/ProductCard.js";

class CartItem extends ProductCard {
}

export class CartPage {
    constructor(private readonly page: Page) {
    }

    get itemQuantity(): Locator {
        return this.page.locator(SELECTORS.itemQuantity);
    }

    get checkoutButton(): Locator {
        return this.page.locator('[data-test="checkout"]');
    }

    async goToCheckout() {
        await this.checkoutButton.click();
    }

    product(name: string): CartItem {
        const root = this.page
            .locator(SELECTORS.item)
            .filter({hasText: name});

        return new CartItem(root);
    }
}