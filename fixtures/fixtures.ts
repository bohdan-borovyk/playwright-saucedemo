import {test as base} from '@playwright/test';

import {LoginPage} from "../pages/LoginPage.js";
import {InventoryPage} from "../pages/InventoryPage.js";
import {InventoryItemPage} from "../pages/InventoryItemPage.js";
import {CartPage} from "../pages/CartPage.js";
import {CheckoutStepOnePage} from "../pages/CheckoutStepOnePage.js";
import {CheckoutStepTwoPage} from "../pages/CheckoutStepTwoPage.js";
import {CheckoutCompletePage} from "../pages/CheckoutCompletePage.js";
import {Header} from "../components/Header.js";
import {Footer} from "../components/Footer.js";

type PageFixtures = {
    loginPage: LoginPage,
    inventoryPage: InventoryPage,
    inventoryItemPage: InventoryItemPage,
    cartPage: CartPage,
    checkoutStepOnePage: CheckoutStepOnePage,
    checkoutStepTwoPage: CheckoutStepTwoPage,
    checkoutCompletePage: CheckoutCompletePage,
    header: Header,
    footer: Footer
}

export const test = base.extend<PageFixtures>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({page}, use) => {
        await use(new InventoryPage(page));
    },
    inventoryItemPage: async ({page}, use) => {
        await use(new InventoryItemPage(page));
    },
    cartPage: async ({page}, use) => {
        await use(new CartPage(page));
    },
    checkoutStepOnePage: async ({page}, use) => {
        await use(new CheckoutStepOnePage(page));
    },
    checkoutStepTwoPage: async ({page}, use) => {
        await use(new CheckoutStepTwoPage(page));
    },
    checkoutCompletePage: async ({page}, use) => {
        await use(new CheckoutCompletePage(page));
    },
    header: async ({page}, use) => {
        await use(new Header(page));
    },
    footer: async ({page}, use) => {
        await use(new Footer(page));
    }
});

export { expect } from '@playwright/test';