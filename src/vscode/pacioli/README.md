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
- Unicode input (type a backslash)

## Requirements

Java needs to be installed.

## Extension Settings

This extension contributes the following settings:

- `pacioli.libdir`: directory containing the Pacioli libraries.
- `pacioli.output.autoReveal`: automatically reveal the Pacioli Output webview panel when running a file, checking its types, or compiling it (default: `true`).

Run, Types, and Compile menu output is streamed to the Pacioli Output webview panel and retained between commands, with a header marking each command. Use **Clear** in the panel to clear it. VS Code tasks continue to use the integrated terminal. To open or reopen the panel, run **Pacioli: Show Output Panel** from the Command Palette or the Pacioli editor context menu. If auto-reveal is disabled, this command also opens the panel with buffered output.

The output panel opens beside the active editor and preserves editor focus. You can move its tab to the Secondary Side Bar; VS Code remembers the panel's location.

## Known Issues

- No debugger support
