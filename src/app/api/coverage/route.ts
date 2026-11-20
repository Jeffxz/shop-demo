import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { connection, NextResponse, type NextRequest } from "next/server";
import libCoverage, { type CoverageMapData } from "istanbul-lib-coverage";

// E2E coverage collector. Only active when the app was started with COVERAGE=1.
//   POST   /api/coverage  {id, coverage}  browser page reports its window.__coverage__
//   GET    /api/coverage                  dump server counters, return merged summary
//   DELETE /api/coverage                  reset client + server counters
// Raw data lands in .nyc_output/ for `npm run coverage:report`.

const OUT_DIR = path.join(process.cwd(), ".nyc_output");
const enabled = process.env.NEXT_PUBLIC_COVERAGE === "1";

type GlobalWithCoverage = typeof globalThis & { __coverage__?: CoverageMapData };
const serverCoverage = () => (globalThis as GlobalWithCoverage).__coverage__ ?? {};

const disabled = () =>
  NextResponse.json({ error: "Coverage is off. Start the app with COVERAGE=1." }, { status: 404 });

export async function POST(request: NextRequest) {
  if (!enabled) return disabled();
  const { id, coverage } = (await request.json()) as { id?: string; coverage?: CoverageMapData };
  if (!id || !/^[\w-]+$/.test(id) || !coverage) {
    return NextResponse.json({ error: "expected {id, coverage}" }, { status: 400 });
  }
  await mkdir(OUT_DIR, { recursive: true });
  // Counters are cumulative for a page load, so each report replaces the last.
  await writeFile(path.join(OUT_DIR, `client-${id}.json`), JSON.stringify(coverage));
  return new NextResponse(null, { status: 204 });
}

export async function GET() {
  await connection();
  if (!enabled) return disabled();
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(path.join(OUT_DIR, "server.json"), JSON.stringify(serverCoverage()));

  const map = libCoverage.createCoverageMap({});
  for (const file of await readdir(OUT_DIR)) {
    if (file.endsWith(".json")) map.merge(JSON.parse(await readFile(path.join(OUT_DIR, file), "utf8")));
  }
  const root = process.cwd() + path.sep;
  const files = Object.fromEntries(
    map.files().sort().map((f) => {
      const s = map.fileCoverageFor(f).toSummary();
      return [f.replace(root, ""), { lines: s.lines.pct, statements: s.statements.pct, functions: s.functions.pct, branches: s.branches.pct }];
    }),
  );
  return NextResponse.json({ total: map.getCoverageSummary().toJSON(), files });
}

export async function DELETE() {
  if (!enabled) return disabled();
  await rm(OUT_DIR, { recursive: true, force: true });
  // Zero server counters in place; the instrumented modules hold references to these objects.
  for (const fc of Object.values(serverCoverage())) {
    for (const k of Object.keys(fc.s)) fc.s[k] = 0;
    for (const k of Object.keys(fc.f)) fc.f[k] = 0;
    for (const k of Object.keys(fc.b)) fc.b[k] = fc.b[k].map(() => 0);
  }
  return new NextResponse(null, { status: 204 });
}
