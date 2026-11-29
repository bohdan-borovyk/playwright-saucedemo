import {test, expect} from './fixtures.js';
import {PASSWORD, generateUser} from './utils/data.js';
import {TAX_RATE, parsePrice} from './utils/price.js';
import {type ProductDetails} from "./components/ProductCard.js";

test.describe('Login', () => {
        test('Scenario: Successful login for standard user', async ({page, loginPage, inventoryPage}) => {
            await loginPage.login('standard_user', PASSWORD);
            await expect(inventoryPage.inventoryList).toBeVisible();
            await expect(page).toHaveURL(/inventory/)
            await expect(inventoryPage.pageTitle).toHaveText('Products');
        });

        test('Scenario: Unsuccessful login for locked out user', async ({loginPage}) => {
            await loginPage.login('locked_out_user', PASSWORD);
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
        });

        test('Scenario: Unsuccessful login for standard user with wrong password', async ({loginPage}) => {
            await loginPage.login('standard_user', 'wrongPassword');
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
        });

        test('Scenario: Unsuccessful login without username and password', async ({loginPage}) => {
            await loginPage.open();
            await loginPage.submit();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
        });

        test('Scenario: Unsuccessful login with only username filled', async ({loginPage}) => {
            await loginPage.open();
            await loginPage.fillUsername('standard_user');
            await loginPage.submit();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
        });

        test('Scenario: Unsuccessful login with only password filled', async ({loginPage}) => {
            await loginPage.open();
            await loginPage.fillPassword(PASSWORD);
            await loginPage.submit();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
        });
    }
)

test.describe('Inventory for standard user', () => {
        test.beforeEach(async ({page, loginPage, inventoryPage}) => {
                await loginPage.login('standard_user', PASSWORD);
                await expect(inventoryPage.inventoryList).toBeVisible();
                await expect(page).toHaveURL(/inventory/)
            }
        )
        test('Scenario: Successfully add inventory item to cart', async ({inventoryPage}) => {
            const product = inventoryPage.product('Sauce Labs Backpack');
            await product.addToCart();
            await expect(product.removeButton).toBeVisible();
            await expect(inventoryPage.cartBadge).toHaveText('1');
        });

        test('Scenario: Successfully get all inventory items and sort them', async ({inventoryPage}) => {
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

        test('Scenario: Successfully make an order', async ({
                                                                page,
                                                                inventoryPage,
                                                                cartPage,
                                                                checkoutStepOnePage,
                                                                checkoutStepTwoPage,
                                                                checkoutCompletePage
                                                            }) => {
            const productName = 'Sauce Labs Backpack';
            const product = inventoryPage.product(productName);
            const productDetailsBeforeOrder: ProductDetails = {
                name: productName,
                price: parsePrice(await product.price.innerText()),
                description: await product.description.innerText()
            }
            await product.addToCart();
            await inventoryPage.openCart();

            await expect(page).toHaveURL(/cart/);
            expect(await cartPage.product(productName).getDetails()).toEqual(productDetailsBeforeOrder)
            await expect(cartPage.itemQuantity).toHaveText('1');
            await cartPage.goToCheckout();

            await expect(page).toHaveURL(/checkout-step-one/);
            await checkoutStepOnePage.fillInformation(generateUser());
            await checkoutStepOnePage.continueToOverview();

            await expect(page).toHaveURL(/checkout-step-two/);
            expect(await checkoutStepTwoPage.product(productName).getDetails()).toEqual(productDetailsBeforeOrder)
            await expect(checkoutStepTwoPage.itemQuantity).toHaveText('1');
            const actualSubTotal = parsePrice(await checkoutStepTwoPage.subTotal.innerText());
            const expectedTax = actualSubTotal * TAX_RATE;
            expect(actualSubTotal).toBe(productDetailsBeforeOrder.price)
            expect(parsePrice(await checkoutStepTwoPage.tax.innerText())).toBeCloseTo(expectedTax, 2)
            expect(parsePrice(await checkoutStepTwoPage.total.innerText())).toBeCloseTo(actualSubTotal + expectedTax, 2)
            await checkoutStepTwoPage.finishOrder();

            await expect(page).toHaveURL(/checkout-complete/);
            await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');

        });
    }
)
