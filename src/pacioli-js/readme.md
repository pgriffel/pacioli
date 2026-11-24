# Library pacioli-ts

A runtime system for the Pacioli language.

## Summary

- `npm run test` tests the library
- `npm run lint` lints the library
- `npm run build` compiles the library with TypeScript
- `npm run build:dev` creates a fast esbuild bundle for local development
- `npm run package` packages (= build and pack) the library (.tgz)
- `npm run bundle` creates a production browser bundle with webpack and copies it to the `/js` directory
- `npm run bundle:dev` creates a development browser bundle with esbuild, a source map, and copies it to the `/js` directory

Requires Node.js 18 or above.

## Testing and linting the library

The tests run on the generated JavaScript code in directory test.
The test code has its own configuration in `tsconfig.test.json`.
This builds the test code to the separate test directory to avoid interfering with the normal build in directory dist.

To run the tests:

```
npm run test
```

This builds the code and runs the test. It should produce a jasmine-spec-reporter report.

Adjust the configuration in the `fc.configureGlobal` call.

To run linting do:

```
npm run lint
```

Linting errors are displayed on screen.

## Build the library

On the command line run

```
npm run package
```

This builds the library and packs it. It should produce a file `pacioli-test-x.x.x.tgz`.

Update the version in `package.json` if necessary.

For faster local iteration, run `npm run build:dev`. This bundles the runtime into
`dist/index.js` with a source map. It also runs TypeScript to check the code and emit
declarations. The bundled output has a different module layout from the normal TypeScript
build, so use `npm run build` for package builds and compatibility checks.

## Bundling the library

The browser bundle exposes the library as the `Pacioli` global.

On the command line run

```
npm run bundle
```

This produces `dist/browser/pacioli-<version>.bundle.js` and copies it to
`js/pacioli.bundle.js`.

The webpack bundle exposes the library as the `Pacioli` global and targets ES2020.

## Building a development bundle

On the command line run

```
npm run bundle:dev
```

This produces a development version of the bundle with esbuild in the `dist` directory and
copies it to the `/js` directory.

The same command works on Windows.

## Exports

All exports have to be put in `src/index.ts`

## Updating uom-ts

Library uom-ts is included as a file. Build and package the uom-ts library and replace the .tgz file in this
library's directory.
