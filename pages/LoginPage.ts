import {type Page, type Locator} from '@playwright/test';

export class LoginPage {
    constructor(private readonly page: Page) {
    }

    // Locators

    get logo(): Locator {
        return this.page.locator('.login_logo');
    }

    get username(): Locator {
        return this.page.getByRole('textbox', {name: 'Username'});
    }

    get password(): Locator {
        return this.page.getByRole('textbox', {name: 'Password'});
    }

    get loginButton(): Locator {
        return this.page.getByRole('button', {name: 'Login'});
    }

    get errorMessage(): Locator {
        return this.page.locator('[data-test="error"]');
    }

    get dismissErrorButton(): Locator {
        return this.page.getByRole('button', {name: 'Dismiss error'});
    }

    // Navigation

    async open() {
        await this.page.goto('/');
    }

    // Actions

    async fillUsername(value: string) {
        await this.username.fill(value);
    }

    async fillPassword(value: string) {
        await this.password.fill(value);
    }

    async submitWithButton() {
        await this.loginButton.click();
    }

    async submitWithEnter(): Promise<void> {
        await this.password.press('Enter');
    }

    async dismissError() {
        await this.dismissErrorButton.click();
    }

    // Composite actions

    async login(username: string, password: string) {
        await this.open();
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.submitWithButton();
    }
}