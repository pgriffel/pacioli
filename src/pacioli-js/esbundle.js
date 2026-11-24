const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
const pkg = require("./package.json");

const args = process.argv.slice(2);
const mode = args.shift() ?? "production";
const copyToSamples = args.includes("--copy");

if (!["development", "production"].includes(mode)) {
  throw new Error(`Unsupported bundle mode: ${mode}`);
}

if (args.some((arg) => arg !== "--copy")) {
  throw new Error(
    `Unsupported argument: ${args.find((arg) => arg !== "--copy")}`,
  );
}

if (copyToSamples && mode !== "development") {
  throw new Error("The --copy option is only supported in development mode");
}

const outputFile = path.resolve(
  __dirname,
  "dist",
  "browser",
  `pacioli-${pkg.version}.bundle.js`,
);

async function build() {
  await esbuild.build({
    entryPoints: [path.resolve(__dirname, "src/index.ts")],
    outfile: outputFile,
    bundle: true,
    platform: "browser",
    target: "es2020",
    format: "iife",
    globalName: "Pacioli",
    define: { global: "globalThis" },
    minify: mode === "production",
    sourcemap: mode === "development",
  });

  if (copyToSamples) {
    const sampleBundle = path.resolve(__dirname, "../../js/pacioli.bundle.js");
    fs.copyFileSync(outputFile, sampleBundle);
  }
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
