import {test, expect} from '@playwright/test';
import {PASSWORD, generateUser} from './utils/data.js';
import {TAX_RATE, parsePrice} from './utils/price.js';
import {LoginPage} from "./pages/LoginPage.js";
import {InventoryPage} from "./pages/InventoryPage.js";
import {CartPage} from "./pages/CartPage.js";
import {CheckoutStepOnePage} from "./pages/CheckoutStepOnePage.js";
import {CheckoutStepTwoPage} from "./pages/CheckoutStepTwoPage.js";
import {CheckoutCompletePage} from "./pages/CheckoutCompletePage.js";

test.describe('Login', () => {
        test('Scenario: Successful login for standard user', async ({page}) => {
            const loginPage = new LoginPage(page);
            const inventoryPage = new InventoryPage(page);
            await loginPage.login('standard_user', PASSWORD);
            await expect(inventoryPage.inventoryList).toBeVisible();
            await expect(page).toHaveURL(/inventory/)
            await expect(inventoryPage.pageTitle).toHaveText('Products');
        });

        test('Scenario: Unsuccessful login for locked out user', async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.login('locked_out_user', PASSWORD);
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
        });

        test('Scenario: Unsuccessful login for standard user with wrong password', async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.login('standard_user', 'wrongPassword');
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
        });

        test('Scenario: Unsuccessful login without username and password', async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.open();
            await loginPage.submit();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
        });

        test('Scenario: Unsuccessful login with only username filled', async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.open();
            await loginPage.fillUsername('standard_user');
            await loginPage.submit();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
        });

        test('Scenario: Unsuccessful login with only password filled', async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.open();
            await loginPage.fillPassword(PASSWORD);
            await loginPage.submit();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
        });
    }
)

test.describe('Inventory for standard user', () => {
        test.beforeEach(async ({page}) => {
                const loginPage = new LoginPage(page);
                const inventoryPage = new InventoryPage(page);
                await loginPage.login('standard_user', PASSWORD);
                await expect(inventoryPage.inventoryList).toBeVisible();
                await expect(page).toHaveURL(/inventory/)
            }
        )
        test('Scenario: Successfully add inventory item to cart', async ({page}) => {
            const inventoryPage = new InventoryPage(page);
            const product = inventoryPage.product('Sauce Labs Backpack');
            await product.addToCart();
            await expect(product.removeButton).toBeVisible();
            await expect(inventoryPage.cartBadge).toHaveText('1');
        });

        test('Scenario: Successfully get all inventory items and sort them', async ({page}) => {
            const inventoryPage = new InventoryPage(page);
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

        test('Scenario: Successfully make an order', async ({page}) => {
            const inventoryPage = new InventoryPage(page);
            const cartPage = new CartPage(page);
            const checkoutStepOnePage = new CheckoutStepOnePage(page);
            const checkoutStepTwoPage = new CheckoutStepTwoPage(page);
            const checkoutCompletePage = new CheckoutCompletePage(page);
            const productName = 'Sauce Labs Backpack';
            const product = inventoryPage.product(productName);
            await product.addToCart();
            const productPriceBeforeOrdering = parsePrice(await product.price.innerText());
            const productDescription = await product.description.innerText();
            await inventoryPage.openCart();

            await expect(page).toHaveURL(/cart/);
            const productCart = cartPage.product(productName);
            const productPriceCart = parsePrice(await productCart.price.innerText());
            const productDescriptionCart = await productCart.description.innerText();
            await expect(cartPage.itemQuantity).toHaveText('1');
            expect(productPriceCart).toEqual(productPriceBeforeOrdering);
            expect(productDescriptionCart).toEqual(productDescription);
            await cartPage.goToCheckout();

            await expect(page).toHaveURL(/checkout-step-one/);
            const user = generateUser();
            await checkoutStepOnePage.fillFirstname(user.firstName);
            await checkoutStepOnePage.fillLastname(user.lastName);
            await checkoutStepOnePage.fillPostalCode(user.postalCode);
            await checkoutStepOnePage.continueToOverview();

            await expect(page).toHaveURL(/checkout-step-two/);
            const productCheckoutStepTwo = checkoutStepTwoPage.product(productName);
            const productPriceCheckoutStepTwo = parsePrice(await productCheckoutStepTwo.price.innerText());
            const productDescriptionCheckoutStepTwo = await productCheckoutStepTwo.description.innerText();
            await expect(checkoutStepTwoPage.itemQuantity).toHaveText('1');
            expect(productPriceCheckoutStepTwo).toEqual(productPriceBeforeOrdering);
            expect(productDescriptionCheckoutStepTwo).toEqual(productDescription);
            const actualSubTotal = parsePrice(await checkoutStepTwoPage.subTotal.innerText());
            const actualTax = parsePrice(await checkoutStepTwoPage.tax.innerText());
            const actualTotal = parsePrice(await checkoutStepTwoPage.total.innerText());
            const expectedTax = actualSubTotal * TAX_RATE;
            const expectedTotal = actualSubTotal + expectedTax;
            expect(productPriceBeforeOrdering).toBe(actualSubTotal)
            expect(actualTax).toBeCloseTo(expectedTax, 2)
            expect(actualTotal).toBeCloseTo(expectedTotal, 2)
            await checkoutStepTwoPage.finishOrder();

            await expect(page).toHaveURL(/checkout-complete/);
            await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');

        });
    }
)
