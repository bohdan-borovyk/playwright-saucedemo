import {test, expect} from '../fixtures/fixtures.js';
import {SAUCE_USER, SAUCE_PASSWORD} from '../utils/data.js';

test.describe('Login page', {tag: ['@regression']}, () => {
        test.describe('UI', () => {
            test('Login form is empty initially',
                async ({loginPage}) => {
                    await loginPage.open();

                    await expect(loginPage.username).toHaveValue('');
                    await expect(loginPage.password).toHaveValue('');
                });
            test('Login page elements are visible and usable',
                async ({loginPage}) => {
                    await loginPage.open();

                    await expect(loginPage.logo).toBeVisible();
                    await expect(loginPage.logo).toHaveText('Swag Labs');

                    await expect(loginPage.username).toBeVisible();
                    await expect(loginPage.username).toBeEditable();

                    await expect(loginPage.password).toBeVisible();
                    await expect(loginPage.password).toBeEditable();

                    await expect(loginPage.loginButton).toBeVisible();
                    await expect(loginPage.loginButton).toBeEnabled();
                    await expect(loginPage.loginButton).toHaveValue('Login');
                });
            test('Login page elements have correct attributes',
                async ({loginPage}) => {
                    await loginPage.open();

                    await expect(loginPage.username).toHaveAttribute('type', 'text')
                    await expect(loginPage.username).toHaveAttribute('placeholder', 'Username')

                    await expect(loginPage.password).toHaveAttribute('type', 'password')
                    await expect(loginPage.password).toHaveAttribute('placeholder', 'Password')

                    await expect(loginPage.loginButton).toHaveAttribute('type', 'submit')
                });
        });
        test.describe('Authentication', () => {
            test('Logs in standard user with Login button',
                {tag: ['@smoke']},
                async ({page, loginPage, inventoryPage}) => {
                    await loginPage.login(SAUCE_USER, SAUCE_PASSWORD);

                    await expect(page).toHaveURL(/inventory/)
                    await expect(inventoryPage.title).toHaveText('Products');
                });
            test('Logs in standard user with Enter key',
                async ({page, loginPage, inventoryPage}) => {
                    await loginPage.open();

                    await loginPage.fillUsername(SAUCE_USER);
                    await loginPage.fillPassword(SAUCE_PASSWORD);
                    await loginPage.submitWithEnter();

                    await expect(page).toHaveURL(/inventory/)
                    await expect(inventoryPage.title).toHaveText('Products');
                });
            test('Preserves authenticated session after page reload',
                async ({page, loginPage, inventoryPage}) => {
                    await loginPage.login(SAUCE_USER, SAUCE_PASSWORD);

                    await expect(page).toHaveURL(/inventory/);
                    await expect(inventoryPage.title).toHaveText('Products');

                    await page.reload();

                    await expect(page).toHaveURL(/inventory/);
                    await expect(inventoryPage.title).toHaveText('Products');
                });
            test('Rejects unknown username',
                async ({loginPage}) => {
                    await loginPage.login('unknownUser', SAUCE_PASSWORD);

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
                });
            test('Rejects standard user with incorrect password',
                async ({loginPage}) => {
                    await loginPage.login(SAUCE_USER, 'wrongPassword');

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
                });
            test('Rejects username with incorrect letter case',
                async ({loginPage}) => {
                    await loginPage.login(
                        'STANDARD_USER',
                        SAUCE_PASSWORD
                    );

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
                });
            test('Rejects password with incorrect letter case',
                async ({loginPage}) => {
                    await loginPage.login(
                        SAUCE_USER,
                        'SECRET_SAUCE'
                    );

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
                });
        });
        test.describe('Validation', () => {
            test('Rejects login with empty credentials',
                async ({loginPage}) => {
                    await loginPage.open();

                    await loginPage.submitWithButton();

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
                });
            test('Rejects login with username only',
                async ({loginPage}) => {
                    await loginPage.open();

                    await loginPage.fillUsername(SAUCE_USER);

                    await loginPage.submitWithButton();

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
                });
            test('Rejects login with password only',
                async ({loginPage}) => {
                    await loginPage.open();

                    await loginPage.fillPassword(SAUCE_PASSWORD);

                    await loginPage.submitWithButton();

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
                });
            test('Handles non-standard username input',
                async ({loginPage, page,}) => {
                    const longUsername = 'a'.repeat(500);
                    const specialPassword = '!@#$%^&*()_+{}[]';

                    await loginPage.login(longUsername, specialPassword);

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
                });
            test('User can close login error message',
                async ({loginPage}) => {
                    await loginPage.login(SAUCE_USER, 'wrong_password');

                    await expect(loginPage.errorMessage).toBeVisible();

                    await loginPage.dismissError();

                    await expect(loginPage.errorMessage).toBeHidden();
                });
        });
        test.describe('Access control', () => {
            test('Rejects locked out user',
                async ({loginPage}) => {
                    await loginPage.login('locked_out_user', SAUCE_PASSWORD);

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
                });
            test('User cannot access inventory after logout',
                async ({page, loginPage, inventoryPage}) => {
                    await loginPage.login(SAUCE_USER, SAUCE_PASSWORD);

                    await expect(page).toHaveURL(/inventory/)
                    await expect(inventoryPage.title).toHaveText('Products');

                    await inventoryPage.logout();

                    await expect(page).toHaveURL('/');

                    await page.goto('/inventory.html');

                    await expect(page).toHaveURL('/');

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText(`Epic sadface: You can only access '/inventory.html' when you are logged in.`);
                });
            const protectedPaths = [
                '/inventory.html',
                '/cart.html',
                '/checkout-step-one.html',
                '/checkout-step-two.html',
                '/checkout-complete.html',
            ];
            for (const path of protectedPaths) {
                test(`Unauthenticated user cannot access ${path}`,
                    async ({page, loginPage}) => {
                        await page.goto(path);

                        await expect(page).toHaveURL('/');
                        await expect(loginPage.errorMessage).toHaveText(`Epic sadface: You can only access '${path}' when you are logged in.`);
                    });
            }
        });
        test.describe('Visual regression', {tag: '@visual'}, () => {
            test('Login page visual regression',
                async ({page, loginPage}) => {
                    await loginPage.open();

                    await expect(page).toHaveScreenshot('login-page.png', {animations: 'disabled'});
                });
            test('Login error visual regression',
                async ({page, loginPage}) => {
                    await loginPage.open();

                    await loginPage.submitWithButton();

                    await expect(page).toHaveScreenshot('login-page-error.png', {animations: 'disabled'});
                });
        });
    }
)