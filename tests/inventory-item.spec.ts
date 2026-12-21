import {test, expect} from '../fixtures/fixtures.js';
import {expectedProducts, SAUCE_PASSWORD} from '../utils/data.js';

test.describe('Inventory item page', {tag: ['@regression']}, () => {
    test.beforeEach(async ({page, loginPage, inventoryPage}) => {
            await loginPage.login('standard_user', SAUCE_PASSWORD);

            await expect(page).toHaveURL(/inventory/);

            await expect(inventoryPage.inventoryList).toBeVisible();

            const product = inventoryPage.getProductData('Sauce Labs Backpack');
            await product.openByName();
        }
    )
    test.describe('UI', () => {
        test('Inventory item page elements are visible and usable',
            {tag: ['@smoke']},
            async ({header, inventoryItemPage}) => {
                // Header
                await expect(header.logo).toBeVisible();
                await expect(header.logo).toHaveText('Swag Labs');

                await expect(header.cartLink).toBeVisible();
                await expect(header.cartLink).toBeEnabled();

                await expect(header.menuButton).toBeVisible();
                await expect(header.menuButton).toBeEnabled();

                // Inventory item
                await expect(inventoryItemPage.name).toBeVisible();
                await expect(inventoryItemPage.description).toBeVisible();
                await expect(inventoryItemPage.price).toBeVisible();
                expect(await inventoryItemPage.getDetails()).toEqual(expectedProducts[0]);

                // Product image
                await expect(inventoryItemPage.image).toBeVisible();
                await expect(inventoryItemPage.image).toHaveJSProperty('complete', true);
                await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalWidth', 0);
                await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalHeight', 0);

                // Actions
                await expect(inventoryItemPage.backToProductsButton).toBeVisible();
                await expect(inventoryItemPage.backToProductsButton).toBeEnabled();

                await expect(inventoryItemPage.addToCartButton).toBeVisible();
                await expect(inventoryItemPage.addToCartButton).toBeEnabled();
                await expect(inventoryItemPage.addToCartButton).toHaveText('Add to cart');
            });

        test('Inventory item page elements have correct attributes',
            async ({header}) => {
                await expect(header.cartLink).toHaveAttribute('role', 'button');
                await expect(header.cartLink).toHaveAttribute('aria-label', /\S+/);

                await expect(header.menuButton).toHaveAttribute('type', 'button');
            });

        test('Product card have correct attributes',
            async ({inventoryItemPage}) => {
                await expect(inventoryItemPage.image).toHaveAttribute('alt', /\S+/);
                await expect(inventoryItemPage.image).toHaveAttribute('src', /\S+/);

                await expect(inventoryItemPage.addToCartButton).toHaveRole('button');
            });
    });

    test.describe('Cart', () => {
        test('User can add product to the cart',
            async ({header, inventoryItemPage}) => {
                await inventoryItemPage.addToCart();

                await expect(header.cartBadge).toBeVisible();
                await expect(header.cartBadge).toHaveText((1).toString());
            });

        test('User can remove product from the cart',
            async ({header, inventoryItemPage}) => {
                await inventoryItemPage.addToCart();

                await inventoryItemPage.removeFromCart();

                await expect(header.cartBadge).toBeHidden();
            });

        test('Add to cart button changes to Remove after adding a product',
            async ({inventoryItemPage}) => {
                await inventoryItemPage.addToCart();

                await expect(inventoryItemPage.addToCartButton).toBeHidden();
                await expect(inventoryItemPage.removeButton).toBeVisible();
            });

        test('Remove button changes to Add to cart after removing a product',
            async ({inventoryItemPage}) => {
                await inventoryItemPage.addToCart();

                await inventoryItemPage.removeFromCart();

                await expect(inventoryItemPage.removeButton).toBeHidden();
                await expect(inventoryItemPage.addToCartButton).toBeVisible();
            });
    });

    test.describe('Visual regression', {tag: '@visual'}, () => {
        test('Inventory item page visual regression',
            async ({page}) => {
                await expect(page).toHaveScreenshot('inventory-item-page.png', {animations: 'disabled'});
            });
    });
});
