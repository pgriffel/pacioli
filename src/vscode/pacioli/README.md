# Pacioli README

Pacioli is a statically typed matrix language.

This extension offers editor support for the Pacioli language. Visit [Pacioli on Github](http://pgriffel.github.io/pacioli/) for information about the language itself.

## Features

- Syntax highlighting
- Autocomplete
- Signature help
- Code snippets
- Error diagnostics
- Hover info
- Jump to source
- Menus for compiling and running .pacioli files
- Task definition for Pacioli commands

![Command menu](menu.png)

## Requirements

Java needs to be installed.

## Extension Settings

This extension contributes the following settings:

- `pacioli.libdir`: directory containing the Pacioli libraries.
- `pacioli.output.autoReveal`: automatically reveal the Pacioli Output webview panel when running a file or checking its types (default: `true`).

Run and Types output is streamed to the Pacioli Output webview panel and retained between runs, with a header marking each run. Use **Clear** in the panel to clear it. Other commands and tasks continue to use the integrated terminal. If auto-reveal is disabled, use **Pacioli: Show Output** to open the panel and view the buffered output.

The output panel opens beside the active editor and preserves editor focus. You can move its tab to the Secondary Side Bar; VS Code remembers the panel's location.

## Known Issues

- No debugger support
