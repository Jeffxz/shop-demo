// Turbopack (webpack-compatible) loader that adds Istanbul counters to app
// source. Enabled only when COVERAGE=1 (see next.config.ts). It runs on the
// original TS/TSX before SWC, so reports map straight to source lines.
// eslint-disable-next-line @typescript-eslint/no-require-imports -- webpack loaders are CommonJS
const { createInstrumenter } = require("istanbul-lib-instrument");

const instrumenter = createInstrumenter({
  esModules: true,
  compact: false,
  produceSourceMap: true,
  autoWrap: true,
  coverageVariable: "__coverage__",
  coverageGlobalScopeFunc: false,
  coverageGlobalScope: "globalThis",
  parserPlugins: ["typescript", "jsx", "importAttributes", "decorators-legacy"],
});

module.exports = function istanbulLoader(source, inputSourceMap) {
  const callback = this.async();
  try {
    const code = instrumenter.instrumentSync(source, this.resourcePath, inputSourceMap || undefined);
    callback(null, code, instrumenter.lastSourceMap() || undefined);
  } catch (err) {
    // Never break the app because of coverage: serve the file uninstrumented.
    this.emitWarning?.(new Error(`[coverage] could not instrument ${this.resourcePath}: ${err.message}`));
    callback(null, source, inputSourceMap);
  }
};
