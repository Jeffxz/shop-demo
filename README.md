This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## E2E code coverage

Run `npm run dev:coverage`, drive the UI tests in the browser, then `npm run coverage:report`. Details: [coverage-tools/README.md](coverage-tools/README.md).

## Playwright E2E tests

Tests live in `e2e/`. Install the Chromium browser once and run the suite:

```bash
npx playwright install chromium
npm run test:e2e
```

`e2e/pages/catalog-page.ts` provides the catalog page object for navigating
category cards and opening products from catalog listings.

By default, Playwright starts its own development server on port 3107. If a
development server is already running for this project, use it instead:

```bash
PLAYWRIGHT_BASE_URL=http://localhost:3001 npm run test:e2e
```

## Cypress E2E tests

Specs live in `cypress/e2e/` (`*.cy.ts`), with custom commands such as
`cy.signIn()` in `cypress/support/e2e.ts`.

```bash
npm run test:cypress   # starts a dev server on port 3108, runs headless, stops it
npm run cypress:open   # interactive runner (needs a running dev server)
```

To run against an already running server, set `CYPRESS_BASE_URL`:

```bash
CYPRESS_BASE_URL=http://localhost:3000 npm run cypress:run
```
