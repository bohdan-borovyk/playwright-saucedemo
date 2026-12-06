import {type Locator} from "@playwright/test";
import {ProductCard} from "./ProductCard.js";
import {SELECTORS} from "./selectors.js";

export class CartItem extends ProductCard {
    get quantity(): Locator {
        return this.root.locator(SELECTORS.elements.itemQuantity);
    }
}