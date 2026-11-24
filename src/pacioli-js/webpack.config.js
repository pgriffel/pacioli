const fs = require("node:fs/promises");
const path = require("node:path");
const pkg = require("./package.json");

class CopyBundlePlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tapPromise(
      "CopyBundlePlugin",
      async (compilation) => {
        const source = path.resolve(
          compilation.outputOptions.path,
          `pacioli-${pkg.version}.bundle.js`,
        );
        const destination = path.resolve(
          __dirname,
          "../../js/pacioli.bundle.js",
        );

        await fs.copyFile(source, destination);
      },
    );
  }
}

module.exports = (_env, argv) => {
  const mode = argv.mode ?? "production";

  return {
    mode,
    target: ["web", "es2020"],
    entry: "./src/index.ts",
    devtool: mode === "development" ? "source-map" : false,

    output: {
      path: path.resolve(__dirname, "dist/browser"),
      filename: `pacioli-${pkg.version}.bundle.js`,
      library: { name: "Pacioli", type: "umd" },
      globalObject: "globalThis",
    },

    resolve: {
      extensions: [".ts", ".tsx", ".js"],
    },

    module: {
      rules: [
        {
          test: /\.tsx?$/,
          exclude: /node_modules/,
          use: "ts-loader",
        },
      ],
    },

    performance: {
      hints: "warning",
      maxAssetSize: 1000000,
      maxEntrypointSize: 1000000
    },

    optimization: { minimize: mode === "production" },

    plugins: [new CopyBundlePlugin()],
  };
};
