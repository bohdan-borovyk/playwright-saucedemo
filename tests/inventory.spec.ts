import {test, expect} from '../fixtures/fixtures.js';
import {SAUCE_PASSWORD} from '../utils/data.js';
import {parsePrice} from '../utils/price.js';

test.describe('Inventory for standard user', {tag: ['@regression']}, () => {
        test.beforeEach(async ({page, loginPage, inventoryPage}) => {
                await loginPage.login('standard_user', SAUCE_PASSWORD);
                await expect(inventoryPage.inventoryList).toBeVisible();
                await expect(page).toHaveURL(/inventory/)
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
