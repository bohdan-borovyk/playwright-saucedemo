# Playwright SauceDemo Tests

QA automation pet project for practicing UI and end-to-end testing with Playwright and TypeScript.

## About

I am a QA Automation Engineer focused on backend/API testing and currently expanding my skill set with Playwright and TypeScript.

This project is currently under development.

## Tech Stack

- TypeScript
- Playwright
- Node.js
- Page Object Model

## Installation

```bash
npm install
npx playwright install
```

Create a `.env` file in the project root:

```env
SAUCE_USERNAME=standard_user
SAUCE_PASSWORD=secret_sauce
```

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run tests in UI mode:

```bash
npx playwright test --ui
```

Run type checking:

```bash
npx tsc --noEmit
```

Run tests with type checking:

```bash
npx tsc --noEmit && npx playwright test
```

## Project Structure

```text
tests/
├── login.spec.ts
├── inventory.spec.ts
└── checkout.spec.ts
components/
fixtures/
pages/
utils/
```

## Status

This project is currently under development.
