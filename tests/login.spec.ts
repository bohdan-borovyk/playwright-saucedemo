import {test, expect} from '../fixtures/fixtures.js';
import {PASSWORD} from '../utils/data.js';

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