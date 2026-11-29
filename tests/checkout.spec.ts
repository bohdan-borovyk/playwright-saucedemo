import {test, expect} from '../fixtures/fixtures.js';
import {PASSWORD, generateUser} from '../utils/data.js';
import {TAX_RATE, parsePrice} from '../utils/price.js';
import {type ProductDetails} from "../components/ProductCard.js";

test.describe('Checkout for standard user', () => {
        test.beforeEach(async ({page, loginPage, inventoryPage}) => {
                await loginPage.login('standard_user', PASSWORD);
                await expect(inventoryPage.inventoryList).toBeVisible();
                await expect(page).toHaveURL(/inventory/)
            }
        )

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
            const productDetailsBeforeOrder: ProductDetails = await inventoryPage.product(productName).getDetails();
            await product.addToCart();
            await inventoryPage.openCart();

            await expect(page).toHaveURL(/cart/);
            expect(await cartPage.product(productName).getDetails()).toEqual(productDetailsBeforeOrder)
            await expect(cartPage.product(productName).quantity).toHaveText('1');
            await cartPage.goToCheckout();

            await expect(page).toHaveURL(/checkout-step-one/);
            await checkoutStepOnePage.fillInformation(generateUser());
            await checkoutStepOnePage.continueToOverview();

            await expect(page).toHaveURL(/checkout-step-two/);
            expect(await checkoutStepTwoPage.product(productName).getDetails()).toEqual(productDetailsBeforeOrder)
            await expect(checkoutStepTwoPage.product(productName).quantity).toHaveText('1');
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
