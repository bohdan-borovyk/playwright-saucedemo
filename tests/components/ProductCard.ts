import {type Locator} from '@playwright/test';
import {SELECTORS} from "./selectors.js";

export class ProductCard {
    constructor(protected readonly root: Locator) {}

    get name(): Locator {
        return this.root.locator(SELECTORS.itemName);
    }

    get price(): Locator {
        return this.root.locator(SELECTORS.itemPrice);
    }

    get description(): Locator {
        return this.root.locator('[data-test="inventory-item-desc"]');
    }

}
