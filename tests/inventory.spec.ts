import {test, expect} from '../fixtures/fixtures.js';
import {expectedProducts, SAUCE_PASSWORD} from '../utils/data.js';
import {parsePrice} from '../utils/price.js';

test.describe('Inventory for standard user', {tag: ['@regression']}, () => {
        test.beforeEach(async ({page, loginPage, inventoryPage}) => {
                await loginPage.login('standard_user', SAUCE_PASSWORD);

                await expect(page).toHaveURL(/inventory/);

                await expect(inventoryPage.inventoryList).toBeVisible();
            }
        )
        test('Scenario: Successfully add inventory item to cart',
            async ({inventoryPage}) => {
                const product = inventoryPage.product('Sauce Labs Backpack');
                await product.addToCart();
                await expect(product.removeButton).toBeVisible();
                await expect(inventoryPage.cartBadge).toHaveText('1');
            });

        test('Scenario: Successfully get all inventory items and sort them',
            async ({inventoryPage}) => {
                const names = await inventoryPage.getProductNames();
                expect(names).toEqual([...names].sort());
                const productsPricesBeforeSorting = await inventoryPage.getProductPrices();
                await inventoryPage.sortBy('lohi');
                const productPrices = productsPricesBeforeSorting.map(parsePrice)
                const expectedPricesOrder = productPrices.sort((a, b) => a - b)
                await expect.poll(async () => {
                    const currentPrices = await inventoryPage.getProductPrices();

                    return currentPrices.map(parsePrice);
                }).toEqual(expectedPricesOrder);
            });
    }
)

test.describe('Inventory page', {tag: ['@regression']}, () => {
    test.beforeEach(async ({page, loginPage, inventoryPage}) => {
            await loginPage.login('standard_user', SAUCE_PASSWORD);

            await expect(page).toHaveURL(/inventory/);

            await expect(inventoryPage.inventoryList).toBeVisible();
        }
    )
    test.describe('UI', () => {
        test('Inventory page elements are visible and usable',
            async ({inventoryPage}) => {
                await expect(inventoryPage.logo).toBeVisible();
                await expect(inventoryPage.logo).toHaveText('Swag Labs');

                await expect(inventoryPage.title).toBeVisible();
                await expect(inventoryPage.title).toHaveText('Products');

                await expect(inventoryPage.inventoryList).toBeVisible();
                await expect(inventoryPage.productItems).toHaveCount(6);

                await expect(inventoryPage.sortSelect).toBeVisible();
                await expect(inventoryPage.sortSelect).toBeEnabled();
                await expect(inventoryPage.sortSelect).toHaveValue('az');

                await expect(inventoryPage.cartLink).toBeVisible();
                await expect(inventoryPage.cartLink).toBeEnabled();

                await expect(inventoryPage.menuButton).toBeVisible();
                await expect(inventoryPage.menuButton).toBeEnabled();
            });

        test('Inventory page elements have correct attributes',
            async ({inventoryPage}) => {
                await expect(inventoryPage.cartLink).toHaveAttribute('role', 'button');
                await expect(inventoryPage.cartLink).toHaveAttribute('aria-label', /\S+/);

                await expect(inventoryPage.menuButton).toHaveAttribute('type', 'button');
            });

        test('Product cards contain required information',
            async ({inventoryPage}) => {
                const productCount = await inventoryPage.productItems.count();

                for (let index = 0; index < productCount; index++) {
                    const product = inventoryPage.productAt(index);

                    await expect(product.name).toBeVisible();
                    await expect(product.name).toHaveText(/\S+/);

                    await expect(product.description).toBeVisible();
                    await expect(product.description).toHaveText(/\S+/);

                    await expect(product.price).toBeVisible();
                    await expect(product.price).toHaveText(/^\$\d+\.\d{2}$/);

                    await expect(product.image).toBeVisible();
                    await expect(product.image).toHaveJSProperty('complete', true);
                    await expect(product.image).not.toHaveJSProperty('naturalWidth', 0);
                    await expect(product.image).not.toHaveJSProperty('naturalHeight', 0);

                    await expect(product.addToCartButton).toBeVisible();
                    await expect(product.addToCartButton).toBeEnabled();
                    await expect(product.addToCartButton).toHaveText('Add to cart');
                }
            });

        test('Product cards have correct attributes',
            async ({inventoryPage}) => {
                const productCount = await inventoryPage.productItems.count();

                for (let index = 0; index < productCount; index++) {
                    const product = inventoryPage.productAt(index);

                    await expect(product.image).toHaveAttribute('alt', /\S+/);
                    await expect(product.image).toHaveAttribute('src', /\S+/);

                    await expect(product.addToCartButton).toHaveRole('button');
                }
            });
    });

    test.describe('Products', () => {
        test('Product information is displayed correctly',
            async ({inventoryPage}) => {
                const productCount = await inventoryPage.productItems.count();

                for (let index = 0; index < productCount; index++) {
                    expect(await inventoryPage.productAt(index).getDetails()).toEqual(expectedProducts[index]);
                }
            });

        test('User can open product details by clicking product name',
            async ({page, inventoryPage, inventoryItemPage}) => {
                const productCount = await inventoryPage.productItems.count();

                for (let index = 0; index < productCount; index++) {

                    const product = inventoryPage.productAt(index);

                    await product.openByName();

                    await expect(page).toHaveURL(/inventory-item/);

                    await expect(inventoryItemPage.name).toBeVisible();
                    await expect(inventoryItemPage.price).toBeVisible();
                    await expect(inventoryItemPage.description).toBeVisible();
                    expect(await inventoryItemPage.getDetails()).toEqual(expectedProducts[index]);
                    await expect(inventoryItemPage.image).toBeVisible();
                    await expect(inventoryItemPage.image).toHaveJSProperty('complete', true);
                    await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalWidth', 0);
                    await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalHeight', 0);

                    await inventoryItemPage.backToProducts();

                    await expect(page).toHaveURL(/inventory/);

                    await expect(inventoryPage.inventoryList).toBeVisible();
                }
            });

        test('User can open product details by clicking product image',
            async ({page, inventoryPage, inventoryItemPage}) => {
                const productCount = await inventoryPage.productItems.count();

                for (let index = 0; index < productCount; index++) {

                    const product = inventoryPage.productAt(index);

                    await product.openByImage();

                    await expect(page).toHaveURL(/inventory-item/);

                    await expect(inventoryItemPage.name).toBeVisible();
                    await expect(inventoryItemPage.price).toBeVisible();
                    await expect(inventoryItemPage.description).toBeVisible();
                    expect(await inventoryItemPage.getDetails()).toEqual(expectedProducts[index]);
                    await expect(inventoryItemPage.image).toBeVisible();
                    await expect(inventoryItemPage.image).toHaveJSProperty('complete', true);
                    await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalWidth', 0);
                    await expect(inventoryItemPage.image).not.toHaveJSProperty('naturalHeight', 0);

                    await inventoryItemPage.backToProducts();

                    await expect(page).toHaveURL(/inventory/);

                    await expect(inventoryPage.inventoryList).toBeVisible();
                }
            });
    });

    test.describe('Visual regression', {tag: '@visual'}, () => {
        test('Inventory page visual regression',
            async ({page, loginPage, inventoryPage}) => {
                await loginPage.login('standard_user', SAUCE_PASSWORD);
                await expect(inventoryPage.inventoryList).toBeVisible();
                await expect(page).toHaveURL(/inventory/)

                await expect(page).toHaveScreenshot('inventory-page.png', {animations: 'disabled'});
            });
    });
});
