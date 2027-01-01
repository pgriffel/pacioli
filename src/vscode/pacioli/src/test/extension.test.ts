/**
 * Copyright 2027 Paul Griffioen
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import * as assert from "assert";

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from "vscode";
import {
  findUnicodeInput,
  findUnicodeInputPrefix,
  UNICODE_INPUTS,
} from "../unicode-input";

suite("Extension Test Suite", () => {
  vscode.window.showInformationMessage("Start all tests.");

  test("converts every supported shorthand", () => {
    for (const [shorthand, symbol] of Object.entries(UNICODE_INPUTS)) {
      const input = `x\\${shorthand}`;
      const match = findUnicodeInput(input, input.length);

      assert.ok(match, `Expected \\${shorthand} to match`);
      assert.strictEqual(match.text, symbol);
      assert.strictEqual(match.start, 1);
      assert.strictEqual(match.end, input.length);
    }
  });

  test("leaves incomplete and unknown shorthands unchanged", () => {
    assert.strictEqual(findUnicodeInput("x\\", 2), undefined);
    assert.strictEqual(findUnicodeInput("x\\di", 4), undefined);
    assert.strictEqual(findUnicodeInput("x\\unknown", 9), undefined);
  });

  test("finds completion prefixes after a backslash", () => {
    assert.deepStrictEqual(findUnicodeInputPrefix("x\\", 2), {
      start: 1,
      prefix: "",
    });
    assert.deepStrictEqual(findUnicodeInputPrefix("x\\di", 4), {
      start: 1,
      prefix: "di",
    });
    assert.strictEqual(findUnicodeInputPrefix('"\\tr"', 4), undefined);
    assert.strictEqual(findUnicodeInputPrefix("# \\tr", 5), undefined);
  });

  test("does not convert input in comments or strings", () => {
    const cases = [
      "# \\tr",
      "value # \\tr",
      "/* \\tr */",
      '"\\tr"',
      'value = "text \\tr"',
    ];

    for (const input of cases) {
      assert.strictEqual(
        findUnicodeInput(input, input.length),
        undefined,
        `Expected no conversion in ${input}`,
      );
    }
  });

  test("places the cursor between paired norm bars", () => {
    const input = "\\norm";
    const match = findUnicodeInput(input, input.length);

    assert.ok(match);
    assert.strictEqual(match.text, "‖‖");
    assert.strictEqual(match.cursorOffset, 1);
  });

  test("converts code after a comment or string", () => {
    for (const prefix of [
      "# comment\n",
      '"string" + ',
      '/* comment */ "x" + ',
    ]) {
      const input = `${prefix}\\tr`;
      const match = findUnicodeInput(input, input.length);

      assert.ok(match, `Expected conversion after ${prefix}`);
      assert.strictEqual(match.text, "ᵀ");
    }
  });

  test("replaces a shorthand typed in a Pacioli editor", async () => {
    const document = await vscode.workspace.openTextDocument({
      language: "pacioli",
      content: "",
    });
    await vscode.window.showTextDocument(document);
    const waitForText = (expected: string) =>
      new Promise<void>((resolve, reject) => {
        let subscription: vscode.Disposable | undefined;
        const timeout = setTimeout(() => {
          subscription?.dispose();
          reject(new Error(`Unicode input did not produce ${expected}`));
        }, 2000);
        subscription = vscode.workspace.onDidChangeTextDocument((event) => {
          if (event.document === document && document.getText() === expected) {
            clearTimeout(timeout);
            subscription?.dispose();
            resolve();
          }
        });
      });

    const converted = waitForText("ᵀ");
    await vscode.commands.executeCommand("type", { text: "\\tr" });
    await converted;
    assert.strictEqual(document.getText(), "ᵀ");

    const normConverted = waitForText("ᵀ‖‖");
    await vscode.commands.executeCommand("type", { text: "\\norm" });
    await normConverted;
  });

  test("places the cursor inside norm bars when typed in an editor", async () => {
    const document = await vscode.workspace.openTextDocument({
      language: "pacioli",
      content: "",
    });
    const editor = await vscode.window.showTextDocument(document);
    const converted = new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        subscription.dispose();
        reject(new Error("Norm shorthand was not converted"));
      }, 2000);
      const subscription = vscode.workspace.onDidChangeTextDocument((event) => {
        if (event.document === document && document.getText() === "‖‖") {
          clearTimeout(timeout);
          subscription.dispose();
          resolve();
        }
      });
    });

    await vscode.commands.executeCommand("type", { text: "\\norm" });
    await converted;
    await new Promise((resolve) => setTimeout(resolve, 25));
    assert.strictEqual(editor.selection.active.character, 1);
  });

  test("offers shorthand completions after typing a backslash", async () => {
    const document = await vscode.workspace.openTextDocument({
      language: "pacioli",
      content: "\\",
    });
    await vscode.window.showTextDocument(document);
    const completions =
      await vscode.commands.executeCommand<vscode.CompletionList>(
        "vscode.executeCompletionItemProvider",
        document.uri,
        new vscode.Position(0, 1),
        "\\",
      );

    assert.ok(completions);
    assert.deepStrictEqual(
      completions.items.map((item) => item.label),
      Object.keys(UNICODE_INPUTS).map((shorthand) => `\\${shorthand}`),
    );
    assert.strictEqual(completions.items[0].detail, "ᵀ");
  });
});
