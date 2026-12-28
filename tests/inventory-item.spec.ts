import {test, expect} from '../fixtures/fixtures.js';
import {expectedProducts, SAUCE_USER, SAUCE_PASSWORD} from '../utils/data.js';

test.describe('Inventory item page', {tag: ['@regression']}, () => {
    test.beforeEach(async ({page, loginPage, inventoryPage}) => {
            await loginPage.login(SAUCE_USER, SAUCE_PASSWORD);

            await expect(page).toHaveURL(/inventory/);

            await expect(inventoryPage.inventoryList).toBeVisible();
        }
    )
    test.describe('UI', () => {
        test.beforeEach(async ({inventoryPage}) => {
            await inventoryPage.getProductData('Sauce Labs Backpack').openByName();
        });

        test('Header elements are visible and usable',
            {tag: ['@smoke']},
            async ({header}) => {
                await expect(header.logo).toBeVisible();
                await expect(header.logo).toHaveText('Swag Labs');

                await expect(header.cartLink).toBeVisible();
                await expect(header.cartLink).toBeEnabled();

                await expect(header.menuButton).toBeVisible();
                await expect(header.menuButton).toBeEnabled();
            });

        test('Header elements have correct attributes',
            async ({header}) => {
                await expect(header.cartLink).toHaveAttribute('role', 'button');
                await expect(header.cartLink).toHaveAttribute('aria-label', /\S+/);

                await expect(header.menuButton).toHaveAttribute('type', 'button');
            });
    });

    test.describe('Product cards', () => {
        for (const [index, expectedProduct] of expectedProducts.entries()) {
            test(`Product "${expectedProduct.name}" is displayed correctly`,
                async ({inventoryPage, inventoryItemPage}) => {
                    const product = inventoryPage.productAt(index);

                    await product.openByName();

                    await expect(inventoryItemPage.name).toBeVisible();
                    await expect(inventoryItemPage.description).toBeVisible();
                    await expect(inventoryItemPage.price).toBeVisible();

                    expect(await inventoryItemPage.getDetails()).toEqual(expectedProduct);

                    await expect(inventoryItemPage.image).toBeVisible();
                    await expect(inventoryItemPage.image).toHaveJSProperty('complete', true);
                    await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalWidth', 0);
                    await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalHeight', 0);

                    await expect(inventoryItemPage.addToCartButton).toBeVisible();
                    await expect(inventoryItemPage.addToCartButton).toBeEnabled()
                    await expect(inventoryItemPage.addToCartButton).toHaveText('Add to cart');

                    await expect(inventoryItemPage.backToProductsButton).toBeVisible();
                    await expect(inventoryItemPage.backToProductsButton).toBeEnabled();
                });

            test(`Product "${expectedProduct.name}" image and buttons have correct attributes`,
                async ({inventoryPage, inventoryItemPage}) => {
                    const product = inventoryPage.productAt(index);

                    await product.openByName();

                    await expect(inventoryItemPage.image).toHaveAttribute('alt', /\S+/);
                    await expect(inventoryItemPage.image).toHaveAttribute('src', /\S+/);

                    await expect(inventoryItemPage.addToCartButton).toHaveRole('button');
                });
        }
    });

    test.describe('Cart', () => {
        test.beforeEach(async ({inventoryPage}) => {
            await inventoryPage.getProductData('Sauce Labs Backpack').openByName();
        });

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
        test.beforeEach(async ({inventoryPage}) => {
            await inventoryPage.getProductData('Sauce Labs Backpack').openByName();
        });

        test('Inventory item page visual regression',
            async ({page}) => {
                await expect(page).toHaveScreenshot('inventory-item-page.png', {animations: 'disabled'});
            });
    });
});
