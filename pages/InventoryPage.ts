import {type Page, type Locator} from '@playwright/test';
import {SELECTORS} from "../components/selectors.js";
import {ProductCard} from "../components/ProductCard.js";
import {type SortOption} from "../utils/data.js";

class InventoryItem extends ProductCard {

    // Locators

    get addToCartButton(): Locator {
        return this.root.getByRole('button', {name: SELECTORS.buttons.addToCart});
    }

    get removeButton(): Locator {
        return this.root.getByRole('button', {name: SELECTORS.buttons.remove});
    }

    get image(): Locator {
        return this.root.locator('img');
    }

    // Actions

    async openByName() {
        await this.name.click();
    }

    async openByImage() {
        await this.image.click();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}

export class InventoryPage {
    constructor(private readonly page: Page) {
    }

    // Locators

    get logo(): Locator {
        return this.page.locator('.app_logo');
    }

    get inventoryList(): Locator {
        return this.page.locator('[data-test="inventory-list"]');
    }

    get title(): Locator {
        return this.page.locator('[data-test="title"]');
    }

    get cartBadge(): Locator {
        return this.page.locator('[data-test="shopping-cart-badge"]');
    }

    get productItems(): Locator {
        return this.page.locator(SELECTORS.elements.item);
    }

    get productNames(): Locator {
        return this.page.locator(SELECTORS.elements.itemName);
    }

    get productPrices(): Locator {
        return this.page.locator(SELECTORS.elements.itemPrice);
    }

    get sortSelect(): Locator {
        return this.page.locator('[data-test="product-sort-container"]');
    }

    get cartLink(): Locator {
        return this.page.locator('[data-test="shopping-cart-link"]');
    }

    get menuButton(): Locator {
        return this.page.getByRole('button', {name: 'Open Menu'});
    }

    get logoutButton(): Locator {
        return this.page.getByRole('button', {name: 'Logout'});
    }

    // Navigation

    async sortBy(value: SortOption) {
        await this.sortSelect.selectOption(value);
    }

    async logout(): Promise<void> {
        await this.menuButton.click();
        await this.logoutButton.click();
    }

    // Actions

    async openCart() {
        await this.cartLink.click();
    }

    // Data queries

    async getProductNames(): Promise<string[]> {
        return this.productNames.allTextContents();
    }

    async getProductPrices(): Promise<string[]> {
        return this.productPrices.allTextContents();
    }

    // Components

    product(name: string): InventoryItem {
        const root = this.page
            .locator(SELECTORS.elements.item)
            .filter({hasText: name});

        return new InventoryItem(root);
    }

    productAt(index: number): InventoryItem {
        return new InventoryItem(this.productItems.nth(index));
    }
}