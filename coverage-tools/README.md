# E2E code coverage

Measures which app code runs while UI tests drive the app in a real browser
(e.g. a Chrome agent clicking through the shop). It covers server components,
server actions, the proxy and client components, all mapped to `src/` lines.

## Run

```bash
npm run dev:coverage        # app on http://localhost:3000, instrumented
npm run coverage:reset      # optional: start from zero (see caveat below)
# ...run the UI tests in the browser...
npm run coverage:report     # text table + coverage/e2e/index.html
```

`dev:coverage` is the most accurate mode. `build:coverage` + `start:coverage`
also works, but pages that are fully prerendered at build time run no server
code per request, so their server lines only count during the build.

**Reset caveat:** `coverage:reset` zeroes server counters in place, so module
top-level code that already ran (constants, imports, module setup) is reported
as uncovered afterwards. For accurate numbers, restart `dev:coverage` before a
run instead of resetting a warm server.

Use another port or host with `COVERAGE_URL=http://localhost:4000 npm run coverage:report`.

## How it works

- `COVERAGE=1` turns on a Turbopack loader (`istanbul-loader.cjs`) for
  `src/**/*.{ts,tsx}` that adds Istanbul counters to the original source.
  Without it, nothing is instrumented and `/api/coverage` returns 404.
- Server counters live in the Next.js process (`globalThis.__coverage__`).
- In the browser, `<CoverageReporter />` (root layout, coverage mode only) posts
  `window.__coverage__` to `/api/coverage` every 3s and when the tab is hidden
  or closed. Each page load writes its own `.nyc_output/client-<id>.json`.
- `coverage:report` asks the server to dump its counters, adds untouched files
  at 0%, and runs `nyc report`.

## Endpoints (for the test agent)

| Request | Effect |
| --- | --- |
| `GET /api/coverage` | Dumps server counters; returns JSON totals and per-file % |
| `DELETE /api/coverage` | Resets client and server counters |
| `POST /api/coverage` | Used by the browser reporter |

From the page under test, `await window.__flushCoverage__()` sends the current
browser counters right away; call it at the end of a test before reading results.
The proxy lets `/api/coverage` through without a session.

## Not measured

- The coverage plumbing itself (`src/app/api/coverage/`, `coverage-reporter.tsx`).
- Files that import `next/font` (today only `src/app/layout.tsx`): Next requires
  font loader calls to stay bare, and Istanbul's counters break that.
