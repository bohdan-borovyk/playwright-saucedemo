import {test, expect} from '../fixtures/fixtures.js';
import {SAUCE_USER, SAUCE_PASSWORD, ACCEPTED_USERNAMES} from '../utils/data.js';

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

                    // KNOWN BUG: the login form has no autocomplete attributes,
                    // so browsers/password managers cannot autofill credentials.
                    // Expected values would be 'username' and 'current-password'
                    // (see WCAG 1.3.5 Identify Input Purpose).
                    await expect(loginPage.username).not.toHaveAttribute('autocomplete');
                    await expect(loginPage.password).not.toHaveAttribute('autocomplete');
                });
            test('Footer lists all accepted usernames and password',
                async ({loginPage, footer}) => {
                    await loginPage.open();

                    await expect(footer.usernamesHeading).toBeVisible();
                    await expect(footer.passwordHeading).toBeVisible();

                    await footer.expectUsernames(ACCEPTED_USERNAMES);
                    await footer.expectPassword(SAUCE_PASSWORD);
                });
            test('Login page loads without unexpected console errors',
                async ({page, loginPage}) => {
                    const consoleErrors: string[] = [];
                    page.on('console', msg => {
                        if (msg.type() === 'error') {
                            consoleErrors.push(msg.text());
                        }
                    });
                    page.on('pageerror', err => consoleErrors.push(err.message));

                    await loginPage.open();
                    // Wait for the login form to render: app-level console errors arrive
                    // with the initial page render; third-party noise is filtered below.
                    await expect(loginPage.logo).toBeVisible();

                    // KNOWN BUGS:
                    // - "Permissions policy violation: unload is not allowed"
                    // - two "401 (Unauthorized)" failed resource loads
                    const knownErrors = [
                        /Permissions policy violation: unload/,
                        /Failed to load resource: the server responded with a status of 401/,
                    ];
                    const unexpectedErrors = consoleErrors.filter(
                        error => !knownErrors.some(known => known.test(error))
                    );

                    expect(unexpectedErrors).toEqual([]);
                });
            test('Tab moves focus through the login form in order',
                async ({page, loginPage}) => {
                    await loginPage.open();

                    await page.locator('body').press('Tab');
                    await expect(loginPage.username).toBeFocused();

                    await page.keyboard.press('Tab');
                    await expect(loginPage.password).toBeFocused();

                    await page.keyboard.press('Tab');
                    await expect(loginPage.loginButton).toBeFocused();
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
            test('Rejects login with whitespace-only username',
                async ({loginPage}) => {
                    await loginPage.open();

                    await loginPage.fillUsername('   ');
                    await loginPage.fillPassword(SAUCE_PASSWORD);

                    await loginPage.submitWithButton();

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
                });
            test('Rejects login with whitespace-only password',
                async ({loginPage}) => {
                    await loginPage.open();

                    await loginPage.fillUsername(SAUCE_USER);
                    await loginPage.fillPassword('   ');

                    await loginPage.submitWithButton();

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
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
            test('Marks both fields with error styling on failed login',
                async ({loginPage}) => {
                    await loginPage.open();

                    await loginPage.submitWithButton();

                    await expect(loginPage.errorMessage).toBeVisible();
                    await expect(loginPage.username).toHaveClass(/error/);
                    await expect(loginPage.password).toHaveClass(/error/);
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
                async ({page, header, loginPage, inventoryPage}) => {
                    await loginPage.login(SAUCE_USER, SAUCE_PASSWORD);

                    await expect(page).toHaveURL(/inventory/)
                    await expect(inventoryPage.title).toHaveText('Products');

                    await header.logout();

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