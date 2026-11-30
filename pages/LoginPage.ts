import {type Page, type Locator} from '@playwright/test';
import {BASE_URL} from '../utils/data.js';

export class LoginPage {
    constructor(private readonly page: Page) {
    }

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

    async open() {
        await this.page.goto('/');
    }

    async fillUsername(value: string) {
        await this.username.fill(value);
    }

    async fillPassword(value: string) {
        await this.password.fill(value);
    }

    async submit() {
        await this.loginButton.click();
    }

    async dismissError() {
        await this.dismissErrorButton.click();
    }

    async login(username: string, password: string) {
        await this.open();
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.submit();
    }
}