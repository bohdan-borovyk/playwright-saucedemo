import {type Locator} from '@playwright/test';
import {SELECTORS} from "./selectors.js";
import {parsePrice} from "../utils/price.js";

export interface ProductDetails {
    name: string,
    price: number,
    description: string
}

export class ProductCard {
    constructor(protected readonly root: Locator) {
    }

    get name(): Locator {
        return this.root.locator(SELECTORS.elements.itemName);
    }

    get price(): Locator {
        return this.root.locator(SELECTORS.elements.itemPrice);
    }

    get description(): Locator {
        return this.root.locator('[data-test="inventory-item-desc"]');
    }

    async getDetails(): Promise<ProductDetails> {
        return {
            name: await this.name.textContent() ?? '',
            price: parsePrice(await this.price.textContent() ?? ''),
            description: await this.description.textContent() ?? ''
        };
    }
}
