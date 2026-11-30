# Playwright SauceDemo Tests

QA automation pet project for practicing UI and end-to-end testing with Playwright and TypeScript.

## About

I am a QA Automation Engineer focused on backend/API testing and currently expanding my skill set with Playwright and TypeScript.

This project automates SauceDemo user flows using the Page Object Model and reusable components.

## Tech Stack

- TypeScript
- Playwright
- Node.js
- Page Object Model
- GitHub Actions
- Chromium, Firefox and WebKit

## Installation

```bash
npm install
npx playwright install
```

Create a `.env` file in the project root and add the SauceDemo test credentials:

```env
SAUCE_USER=standard_user
SAUCE_PASSWORD=secret_sauce
```

The SauceDemo credentials are configured as GitHub Actions repository secrets for CI runs.

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run tests in UI mode:

```bash
npx playwright test --ui
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run type checking:

```bash
npx tsc --noEmit
```

Run tests with type checking:

```bash
npx tsc --noEmit && npx playwright test
```

## Test Suites

- Login scenarios
- Inventory and product sorting
- Cart validation
- Checkout flow
- Order completion
- Cross-browser execution

## Project Structure

```text
components/
├── CartItem.ts
├── ProductCard.ts
└── selectors.ts

fixtures/
└── fixtures.ts

pages/
├── CartPage.ts
├── CheckoutCompletePage.ts
├── CheckoutStepOnePage.ts
├── CheckoutStepTwoPage.ts
├── InventoryPage.ts
└── LoginPage.ts

tests/
├── checkout.spec.ts
├── inventory.spec.ts
└── login.spec.ts

utils/
├── data.ts
├── env.ts
└── price.ts

playwright.config.ts
tsconfig.json
```

## CI

Tests are executed with GitHub Actions:

- Daily at 07:00 UTC
- On pull requests targeting `main`
- Manually with a selectable test suite: `smoke` or `regression`

The workflow performs TypeScript validation, installs Playwright browsers, runs the selected tests across Chromium, Firefox and WebKit, and uploads the Playwright HTML report as an artifact.

## Status

This project is currently under development.
