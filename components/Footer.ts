import {type Page, type Locator, expect} from '@playwright/test';

export class Footer {
    constructor(private readonly page: Page) {
    }

    // Locators

    get credentialsBlock(): Locator {
        return this.page.locator('[data-test="login-credentials"]');
    }

    get passwordBlock(): Locator {
        return this.page.locator('[data-test="login-password"]');
    }

    get usernamesHeading(): Locator {
        return this.page.getByRole('heading', {name: 'Accepted usernames are:'});
    }

    get passwordHeading(): Locator {
        return this.page.getByRole('heading', {name: 'Password for all users:'});
    }

    // Assertions helpers

    async expectUsernames(usernames: string[]) {
        for (const username of usernames) {
            await this.expectUsername(username);
        }
    }

    async expectUsername(username: string) {
        await expect(this.credentialsBlock).toContainText(username);
    }

    async expectPassword(password: string) {
        await expect(this.passwordBlock).toContainText(password);
    }
}
