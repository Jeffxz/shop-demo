import type { NextConfig } from "next";

// COVERAGE=1 instruments app source with Istanbul so E2E runs (e.g. a browser
// agent clicking through the UI) can be measured. See coverage-tools/README.md.
const coverageEnabled = process.env.COVERAGE === "1";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    NEXT_PUBLIC_COVERAGE: coverageEnabled ? "1" : "",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      ...(coverageEnabled && {
        "*.{ts,tsx}": {
          condition: {
            all: [
              { not: "foreign" },
              { path: /^src\// },
              // Don't measure the coverage plumbing itself.
              { not: { path: /^src\/(app\/api\/coverage\/|components\/coverage-reporter\.tsx$)/ } },
              // next/font calls must stay bare `const x = Font({...})`; Istanbul's
              // counters break that, so files using next/font are skipped.
              { not: { content: /from\s+["']next\/font\// } },
            ],
          },
          loaders: [require.resolve("./coverage-tools/istanbul-loader.cjs")],
        },
      }),
    },
  },
};

export default nextConfig;
