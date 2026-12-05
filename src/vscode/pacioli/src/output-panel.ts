/**
 * Copyright 2026 Paul Griffioen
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

import { randomBytes } from "crypto";
import {
  Disposable,
  ViewColumn,
  Webview,
  WebviewPanel,
  commands,
  window,
} from "vscode";

const MAX_OUTPUT_LENGTH = 250_000;
const OUTPUT_FLUSH_INTERVAL = 100;

export class PacioliOutputPanel implements Disposable {
  private panel?: WebviewPanel;
  private panelDisposables: Disposable[] = [];
  private output = "";
  private status = "Ready";
  private pendingOutput = "";
  private pendingSnapshot = false;
  private outputFlushTimer?: ReturnType<typeof setTimeout>;

  constructor(private readonly onStop: () => void) {}

  async reveal(): Promise<void> {
    if (this.panel) {
      this.panel.reveal(undefined, true);
      return;
    }

    this.createPanel();
  }

  clear(): void {
    this.output = "";
    this.pendingOutput = "";
    this.pendingSnapshot = false;
    this.clearOutputFlushTimer();
    this.post({ type: "clear" });
  }

  append(text: string): void {
    const combined = this.output + text;
    this.output = combined.slice(-MAX_OUTPUT_LENGTH);
    if (combined.length > MAX_OUTPUT_LENGTH) {
      this.pendingSnapshot = true;
      this.pendingOutput = "";
    } else if (!this.pendingSnapshot) {
      this.pendingOutput += text;
    }

    if (!this.outputFlushTimer) {
      this.outputFlushTimer = setTimeout(
        () => this.flushOutput(),
        OUTPUT_FLUSH_INTERVAL,
      );
    }
  }

  setStatus(status: string): void {
    this.status = status;
    this.post({ type: "status", status });
  }

  dispose(): void {
    const panel = this.panel;
    this.panel = undefined;
    this.clearOutputFlushTimer();
    this.pendingOutput = "";
    this.pendingSnapshot = false;
    this.clearPanelDisposables();
    panel?.dispose();
  }

  private createPanel(): void {
    const panel = window.createWebviewPanel(
      "pacioli.output",
      "Pacioli Output",
      {
        viewColumn: this.viewColumn(),
        preserveFocus: true,
      },
      {
        enableScripts: true,
        retainContextWhenHidden: true,
      },
    );
    this.panel = panel;
    panel.webview.html = this.html(panel.webview);
    this.panelDisposables.push(
      panel.webview.onDidReceiveMessage((message: { type?: string }) => {
        if (message.type === "ready") {
          this.clearOutputFlushTimer();
          this.pendingOutput = "";
          this.pendingSnapshot = false;
          panel.webview.postMessage({
            type: "snapshot",
            output: this.output,
            status: this.status,
          });
        } else if (message.type === "clear") {
          this.clear();
        } else if (message.type === "stop") {
          this.onStop();
        }
      }),
      panel.onDidDispose(() => {
        if (this.panel === panel) {
          this.panel = undefined;
          this.clearPanelDisposables();
        }
      }),
    );
  }

  private post(message: object): void {
    this.panel?.webview.postMessage(message);
  }

  private flushOutput(): void {
    this.outputFlushTimer = undefined;
    if (!this.panel || !this.pendingOutput) {
      this.pendingOutput = "";
      this.pendingSnapshot = false;
      return;
    }

    const message = this.pendingSnapshot
      ? { type: "snapshot", output: this.output, status: this.status }
      : { type: "append", text: this.pendingOutput };
    this.pendingOutput = "";
    this.pendingSnapshot = false;
    this.post(message);
  }

  private clearOutputFlushTimer(): void {
    if (this.outputFlushTimer) {
      clearTimeout(this.outputFlushTimer);
      this.outputFlushTimer = undefined;
    }
  }

  private viewColumn(): ViewColumn {
    const activeColumn = window.activeTextEditor?.viewColumn;
    return activeColumn === undefined ? ViewColumn.Two : activeColumn + 1;
  }

  private clearPanelDisposables(): void {
    for (const disposable of this.panelDisposables) {
      disposable.dispose();
    }
    this.panelDisposables = [];
  }

  private html(webview: Webview): string {
    const nonce = randomBytes(16).toString("base64");
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
  <style>
    body { box-sizing: border-box; height: 100vh; margin: 0; padding: 0; display: flex; flex-direction: column; color: var(--vscode-editor-foreground); font-family: var(--vscode-font-family); }
    .toolbar { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; flex: none; }
    #status { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--vscode-descriptionForeground); }
    button { color: var(--vscode-button-foreground); background: var(--vscode-button-background); border: 0; padding: 4px 8px; cursor: pointer; }
    button:hover { background: var(--vscode-button-hoverBackground); }
    #output { flex: 1; min-height: 0; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; margin: 0; }
  </style>
</head>
<body>
  <div class="toolbar">
    <span id="status">Ready</span>
    <button id="stop" type="button">Stop</button>
    <button id="clear" type="button">Clear</button>
  </div>
  <pre id="output"></pre>
  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    const output = document.getElementById("output");
    const status = document.getElementById("status");
    document.getElementById("stop").addEventListener("click", () => vscode.postMessage({ type: "stop" }));
    document.getElementById("clear").addEventListener("click", () => vscode.postMessage({ type: "clear" }));
    window.addEventListener("message", event => {
      const message = event.data;
      const followOutput = output.scrollHeight - output.clientHeight - output.scrollTop <= 2;
      if (message.type === "clear") output.textContent = "";
      if (message.type === "append") output.textContent += message.text;
      if (message.type === "status") status.textContent = message.status;
      if (message.type === "snapshot") {
        output.textContent = message.output;
        status.textContent = message.status;
      }
      if (followOutput) output.scrollTop = output.scrollHeight;
    });
    vscode.postMessage({ type: "ready" });
  </script>
</body>
</html>`;
  }
}
