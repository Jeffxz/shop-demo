// Pull the latest server counters from the running COVERAGE=1 app, then build
// an HTML + text report from everything in .nyc_output/.
//   npm run coverage:report            (app on http://localhost:3000)
//   COVERAGE_URL=http://localhost:4000 npm run coverage:report
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { createInstrumenter } = require("istanbul-lib-instrument");

const base = process.env.COVERAGE_URL ?? "http://localhost:3000";
try {
  const res = await fetch(`${base}/api/coverage`);
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
} catch (err) {
  console.warn(`[coverage] could not refresh server coverage from ${base}: ${err.message}`);
  console.warn("[coverage] reporting whatever is already in .nyc_output/");
}

// Files no test touched never reach __coverage__; add them at 0% so totals
// reflect the whole app. Keep this scope in sync with next.config.ts.
const OUT = ".nyc_output";
mkdirSync(OUT, { recursive: true });
const seen = new Set();
for (const f of readdirSync(OUT)) {
  if (f.endsWith(".json") && f !== "untouched.json") {
    for (const k of Object.keys(JSON.parse(readFileSync(path.join(OUT, f), "utf8")))) seen.add(k);
  }
}
const instrumenter = createInstrumenter({ esModules: true, parserPlugins: ["typescript", "jsx", "importAttributes", "decorators-legacy"] });
const untouched = {};
for (const rel of readdirSync("src", { recursive: true })) {
  const file = path.resolve("src", rel);
  const relPath = path.join("src", rel).split(path.sep).join("/");
  if (!/\.tsx?$/.test(file) || /\.d\.ts$/.test(file) || seen.has(file)) continue;
  if (/^src\/(app\/api\/coverage\/|components\/coverage-reporter\.tsx$)/.test(relPath)) continue;
  const source = readFileSync(file, "utf8");
  if (/from\s+["']next\/font\//.test(source)) continue;
  try {
    instrumenter.instrumentSync(source, file);
    untouched[file] = instrumenter.lastFileCoverage();
  } catch {}
}
writeFileSync(path.join(OUT, "untouched.json"), JSON.stringify(untouched));

const { status } = spawnSync(
  "npx",
  ["nyc", "report", "--temp-dir", ".nyc_output", "--report-dir", "coverage/e2e",
   "--reporter", "html", "--reporter", "text", "--reporter", "json-summary", "--reporter", "lcov"],
  { stdio: "inherit" },
);
if (status === 0) console.log("\nHTML report: coverage/e2e/index.html");
process.exit(status ?? 1);
