import {type Page, type Locator} from '@playwright/test';
import {BASE_URL, type UserRole} from '../utils/data.js';

export class LoginPage {

    constructor(private readonly page: Page) {
    }

    get username(): Locator {
        return this.page.locator('[data-test="username"]');
    }

    get password(): Locator {
        return this.page.locator('[data-test="password"]');
    }

    get loginButton(): Locator {
        return this.page.locator('[data-test="login-button"]');
    }

    get errorMessage(): Locator {
        return this.page.locator('[data-test="error"]');
    }

    async open() {
        await this.page.goto(BASE_URL);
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

    async login(username: UserRole, password: string) {
        await this.open();
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.submit();
    }
}