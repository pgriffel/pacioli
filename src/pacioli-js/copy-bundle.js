const fs = require("node:fs");
const path = require("node:path");
const pkg = require("./package.json");

const source = path.resolve(
  __dirname,
  "dist",
  "browser",
  `pacioli-${pkg.version}.bundle.js`,
);
const destination = path.resolve(__dirname, "../../js/pacioli.bundle.js");

fs.copyFileSync(source, destination);
