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

    get menuButton(): Locator {
        return this.page.getByRole('button', {name: 'Open Menu'});
    }

    get logoutButton(): Locator {
        return this.page.getByRole('button', {name: 'Logout'});
    }

    // Navigation

    async logout(): Promise<void> {
        await this.menuButton.click();
        await this.logoutButton.click();
    }

    // Actions

    async openCart() {
        await this.cartLink.click();
    }
}