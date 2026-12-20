import {test, expect} from '../fixtures/fixtures.js';
import {expectedProducts, SAUCE_PASSWORD} from '../utils/data.js';
import {Sorter} from "../utils/Sorter.js";

test.describe('Inventory page', {tag: ['@regression']}, () => {
    test.beforeEach(async ({page, loginPage, inventoryPage}) => {
            await loginPage.login('standard_user', SAUCE_PASSWORD);

            await expect(page).toHaveURL(/inventory/);

            await expect(inventoryPage.inventoryList).toBeVisible();
        }
    )
    test.describe('UI', () => {
        test('Inventory page elements are visible and usable',
            async ({header, inventoryPage}) => {
                await expect(header.logo).toBeVisible();
                await expect(header.logo).toHaveText('Swag Labs');

                await expect(inventoryPage.title).toBeVisible();
                await expect(inventoryPage.title).toHaveText('Products');

                await expect(inventoryPage.inventoryList).toBeVisible();
                await expect(inventoryPage.productItems).toHaveCount(6);

                await expect(inventoryPage.sortSelect).toBeVisible();
                await expect(inventoryPage.sortSelect).toBeEnabled();
                await expect(inventoryPage.sortSelect).toHaveValue('az');

                await expect(header.cartLink).toBeVisible();
                await expect(header.cartLink).toBeEnabled();

                await expect(header.menuButton).toBeVisible();
                await expect(header.menuButton).toBeEnabled();
            });

        // separate test suite for menu?
        test('Inventory page elements have correct attributes',
            async ({header}) => {
                await expect(header.cartLink).toHaveAttribute('role', 'button');
                await expect(header.cartLink).toHaveAttribute('aria-label', /\S+/);

                await expect(header.menuButton).toHaveAttribute('type', 'button');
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

    test.describe('Sorting', () => {
        test('Products are sorted by name from A to Z',
            async ({inventoryPage}) => {
                await inventoryPage.sortBy('az');

                const actualProducts = await inventoryPage.getProductsData();
                const expected = Sorter.byNameAsc(expectedProducts);

                expect(actualProducts).toEqual(expected);
            });

        test('Products are sorted by name from Z to A',
            async ({inventoryPage}) => {
                await inventoryPage.sortBy('za');

                const actualProducts = await inventoryPage.getProductsData();
                const expected = Sorter.byNameDesc(expectedProducts);

                expect(actualProducts).toEqual(expected);
            });

        test('Products are sorted by price from low to high',
            async ({inventoryPage}) => {
                await inventoryPage.sortBy('lohi');

                const actualProducts = await inventoryPage.getProductsData();
                const expected = Sorter.byPriceAsc(expectedProducts);

                expect(actualProducts).toEqual(expected);
            });

        test('Products are sorted by price from high to low',
            async ({inventoryPage}) => {
                await inventoryPage.sortBy('hilo');

                const actualProducts = await inventoryPage.getProductsData();
                const expected = Sorter.byPriceDesc(expectedProducts);

                expect(actualProducts).toEqual(expected);
            });
    });

    test.describe('Cart', () => {
        test('User can add multiple products to the cart',
            async ({header, inventoryPage}) => {
                for (let i = 0; i < expectedProducts.length; i++) {
                    const product = inventoryPage.getProductData(expectedProducts[i]!.name);

                    await product.addToCart();

                    await expect(header.cartBadge).toBeVisible();
                    await expect(header.cartBadge).toHaveText((i + 1).toString());
                }
            });

        test('User can remove multiple products from the cart',
            async ({header, inventoryPage}) => {
                for (let i = 0; i < expectedProducts.length; i++) {
                    const product = inventoryPage.getProductData(expectedProducts[i]!.name);

                    await product.addToCart();
                }

                for (let i = 0; i < expectedProducts.length; i++) {
                    const product = inventoryPage.getProductData(expectedProducts[i]!.name);

                    await product.removeFromCart();

                    if (expectedProducts.length != i + 1) {
                        await expect(header.cartBadge).toBeVisible();
                        await expect(header.cartBadge).toHaveText((expectedProducts.length - (i + 1)).toString());
                    } else {
                        await expect(header.cartBadge).toBeHidden();
                    }
                }
            });

        test('Add to cart button changes to Remove after adding a product',
            async ({inventoryPage}) => {
                const product = inventoryPage.getProductData('Sauce Labs Backpack');

                await product.addToCart();

                await expect(product.addToCartButton).toBeHidden();
                await expect(product.removeButton).toBeVisible();
            });

        test('Remove button changes to Add to cart after removing a product',
            async ({inventoryPage}) => {
                const product = inventoryPage.getProductData('Sauce Labs Backpack');

                await product.addToCart();

                await product.removeFromCart();

                await expect(product.removeButton).toBeHidden();
                await expect(product.addToCartButton).toBeVisible();
            });
    });

    test.describe('Navigation', () => {
        test('User can open the shopping cart', async ({page, header, cartPage}) => {
            await header.openCart();

            await expect(page).toHaveURL(/cart/);

            await expect(cartPage.title).toBeVisible();
            await expect(cartPage.title).toHaveText('Your Cart');
        });

        test('User can open the navigation menu', async ({header}) => {
            await header.openMenu();

            await expect(header.menu).toBeVisible();
            await expect(header.allItemsButton).toBeVisible();
            await expect(header.dynamicCatalogButton).toBeVisible();
            await expect(header.aboutLink).toBeVisible();
            await expect(header.logoutButton).toBeVisible();
            await expect(header.resetAppStateButton).toBeVisible();
        });

        test('User can close the navigation menu', async ({header}) => {

            await header.openMenu();

            await expect(header.menu).toBeVisible();

            await header.closeMenu();

            await expect(header.menu).toBeHidden();
        });

        test('User can navigate to All Items from the shopping cart', async ({page, header, cartPage, inventoryPage}) => {
            await header.openCart();

            await expect(cartPage.title).toBeVisible();
            await expect(cartPage.title).toHaveText('Your Cart');

            await header.openAllItems();

            await expect(page).toHaveURL(/inventory/);
            await expect(inventoryPage.title).toHaveText('Products');
        });

        test('User can log out from the inventory page', async ({page, header}) => {
            await header.logout();

            await expect(page).toHaveURL('/');
        });

        test('User can reset application state', async ({ header, inventoryPage }) => {

            const product = inventoryPage.getProductData('Sauce Labs Backpack');
            await product.addToCart();

            await expect(header.cartBadge).toBeVisible();
            await expect(header.cartBadge).toHaveText('1');

            await header.resetAppState();

            // Bug: Remove button remains visible after resetting app state
            await expect(product.removeButton).toBeVisible();

            await expect(header.cartBadge).toBeHidden();
        });

        test('Inventory page remains available after reload', async ({inventoryPage, page}) => {
            await page.reload();

            await expect(page).toHaveURL(/inventory/);
            await expect(inventoryPage.title).toHaveText('Products');
        });
    });

    test.describe('Visual regression', {tag: '@visual'}, () => {
        test('Inventory page visual regression',
            async ({page}) => {
                await expect(page).toHaveScreenshot('inventory-page.png', {animations: 'disabled'});
            });
    });
});
