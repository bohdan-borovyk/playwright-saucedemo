import {type Page, type Locator} from '@playwright/test';
import {SELECTORS} from "../components/selectors.js";
import {ProductCard} from "../components/ProductCard.js";

export class InventoryItemPage extends ProductCard {
    constructor(private readonly page: Page) {
        super(page.locator('div.inventory_details'));
    }

    // Locators

    get backToProductsButton(): Locator {
        return this.page.getByRole('button', {name: 'Back to products'});
    }

    get addToCartButton(): Locator {
        return this.root.getByRole('button', {name: SELECTORS.buttons.addToCart});
    }

    get removeButton(): Locator {
        return this.root.getByRole('button', {name: SELECTORS.buttons.remove});
    }

    get image(): Locator {
        return this.root.locator(SELECTORS.elements.image);
    }

    // Actions

    async backToProducts() {
        await this.backToProductsButton.click();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async removeFromCart() {
        await this.removeButton.click();
    }

}