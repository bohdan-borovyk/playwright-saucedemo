import {type Page, type Locator} from '@playwright/test';
import {SELECTORS} from "../components/selectors.js";
import {ProductCard} from "../components/ProductCard.js";
import {type SortOption} from "../utils/data.js";

class InventoryItem extends ProductCard {
    get addToCartButton(): Locator {
        return this.root.getByRole('button', {name: 'Add to cart'});
    }

    get removeButton(): Locator {
        return this.root.getByRole('button', {name: 'Remove'});
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}

export class InventoryPage {
    constructor(private readonly page: Page) {
    }

    get inventoryList(): Locator {
        return this.page.locator('[data-test="inventory-list"]');
    }

    get pageTitle(): Locator {
        return this.page.locator('[data-test="title"]');
    }

    get cartBadge(): Locator {
        return this.page.locator('[data-test="shopping-cart-badge"]');
    }

    get productNames(): Locator {
        return this.page.locator(SELECTORS.itemName);
    }

    get productPrices(): Locator {
        return this.page.locator(SELECTORS.itemPrice);
    }

    get sortSelect(): Locator {
        return this.page.locator('[data-test="product-sort-container"]');
    }

    get cartLink(): Locator {
        return this.page.locator('[data-test="shopping-cart-link"]');
    }

    async openCart() {
        await this.cartLink.click();
    }

    async getProductNames(): Promise<string[]> {
        return this.productNames.allTextContents();
    }

    async getProductPrices(): Promise<string[]> {
        return this.productPrices.allTextContents();
    }

    async sortBy(value: SortOption) {
        await this.sortSelect.selectOption(value);
    }

    product(name: string): InventoryItem {
        const root = this.page
            .locator(SELECTORS.item)
            .filter({hasText: name});

        return new InventoryItem(root);
    }

    get menuButton(): Locator {
        return this.page.getByRole('button', {name: 'Open Menu',});
    }

    get logoutButton(): Locator {
        return this.page.getByRole('button', {name: 'Logout',});
    }

    async logout(): Promise<void> {
        await this.menuButton.click();
        await this.logoutButton.click();
    }
}