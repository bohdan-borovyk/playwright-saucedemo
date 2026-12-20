import {type Page, type Locator} from '@playwright/test';

export class Header {
    constructor(private readonly page: Page) {
    }

    // Locators

    get logo(): Locator {
        return this.page.locator('.app_logo');
    }

    get cartLink(): Locator {
        return this.page.locator('[data-test="shopping-cart-link"]');
    }

    get cartBadge(): Locator {
        return this.page.locator('[data-test="shopping-cart-badge"]');
    }

    get menu(): Locator {
        return this.page.locator('.bm-menu');
    }

    get menuButton(): Locator {
        return this.page.getByRole('button', {name: 'Open Menu'});
    }

    get closeMenuButton(): Locator {
        return this.page.getByRole('button', {name: 'Close Menu'});
    }

    get allItemsButton(): Locator {
        return this.page.getByRole('button', {name: 'All Items'})
    }

    get dynamicCatalogButton(): Locator {
        return this.page.getByRole('button', {name: 'Dynamic Catalog'})
    }

    get aboutLink(): Locator {
        return this.page.getByRole('link', {name: 'About'})
    }

    get logoutButton(): Locator {
        return this.page.getByRole('button', {name: 'Logout'});
    }

    get resetAppStateButton(): Locator {
        return this.page.getByRole('button', {name: 'Reset App State'})
    }

    // Navigation

    async openMenu() {
        await this.menuButton.click();
    }

    async closeMenu() {
        await this.closeMenuButton.click();
    }

    async openAllItems() {
        await this.openMenu();
        await this.allItemsButton.click();
    }

    async resetAppState() {
        await this.openMenu();
        await this.resetAppStateButton.click();
    }

    async logout() {
        await this.openMenu();
        await this.logoutButton.click();
    }

    // Actions

    async openCart() {
        await this.cartLink.click();
    }
}