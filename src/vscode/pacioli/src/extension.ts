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

// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
// import * as vscode from "vscode";
import { ChildProcess, spawn } from "child_process";
import {
  commands,
  ExtensionContext,
  languages,
  tasks,
  Uri,
  window,
  workspace,
} from "vscode";
import { PacioliClient } from "./client";
import {
  pacioliJarFile,
  pacioliLibDir,
  PacioliTaskProvider,
} from "./task-provider";
import { PacioliOutputPanel } from "./output-panel";

type CompileTarget = "mvm" | "javascript" | "lean" | "leaner" | "leanest";

type MenuCommand =
  | { id: string; command: "run" | "types" }
  | { id: string; command: "compile"; target: CompileTarget };

const MENU_COMMANDS: MenuCommand[] = [
  { id: "pacioli.run", command: "run" },
  { id: "pacioli.types", command: "types" },
  { id: "pacioli.compilemvm", command: "compile", target: "mvm" },
  { id: "pacioli.compilejs", command: "compile", target: "javascript" },
  { id: "pacioli.compilelean", command: "compile", target: "lean" },
  {
    id: "pacioli.compileleaner",
    command: "compile",
    target: "leaner",
  },
  {
    id: "pacioli.compileleanest",
    command: "compile",
    target: "leanest",
  },
];

const pacioliClient = new PacioliClient();

const diagnosticCollection = languages.createDiagnosticCollection("pacioli");

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: ExtensionContext) {
  // Use the console to output diagnostic information (console.log) and errors (console.error)
  // This line of code will only be executed once when your extension is activated
  // vscode.window.showInformationMessage("Activating Pacioli extension");

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json

  let runningProcess: ChildProcess | undefined;
  const outputPanel = new PacioliOutputPanel(() => stopRunningProcess());
  function stopRunningProcess() {
    const child = runningProcess;
    if (!child) {
      outputPanel.append("\nNo Pacioli process is running.\n");
      return false;
    }

    const sent = child.kill("SIGTERM");

    if (sent) {
      outputPanel.setStatus("Stopping");
    } else {
      outputPanel.append(
        `\nkill("SIGTERM") for Pacioli process ${
          child.pid ?? "with unknown PID"
        } returned ${sent}\n`,
      );
      outputPanel.setStatus("Kill failed");
    }
    return sent;
  }
  context.subscriptions.push(outputPanel);

  const runPacioliCommand = async (
    menuCommand: MenuCommand,
    resource?: Uri,
  ) => {
    const file = resource ?? window.activeTextEditor?.document.uri;
    if (!file || file.scheme !== "file") {
      window.showErrorMessage(
        "Open a Pacioli file before running this command.",
      );
      return;
    }

    if (workspace.getConfiguration("pacioli").get("output.autoReveal", true)) {
      await outputPanel.reveal();
    }

    if (runningProcess) {
      stopRunningProcess();
    }
    const description =
      menuCommand.command === "compile"
        ? `compile to ${menuCommand.target}`
        : menuCommand.command;
    outputPanel.append(`\n\n> ${description}: ${file.fsPath}\n`);
    outputPanel.setStatus(`Running ${description}: ${file.fsPath}`);

    const args = [
      "-jar",
      pacioliJarFile(context),
      menuCommand.command,
      file.fsPath,
      ...(menuCommand.command === "run" ? ["-debug"] : []),
      ...(menuCommand.command === "compile"
        ? ["-target", menuCommand.target]
        : []),
      "-lib",
      pacioliLibDir(context),
    ];
    const child = spawn("java", args, {
      cwd: workspace.workspaceFolders?.[0]?.uri.fsPath,
    });
    runningProcess = child;

    child.stdout.on("data", (data: Buffer) => {
      if (runningProcess === child) {
        outputPanel.append(data.toString());
      }
    });
    child.stderr.on("data", (data: Buffer) => {
      if (runningProcess === child) {
        outputPanel.append(data.toString());
      }
    });
    child.on("error", (error) => {
      if (runningProcess !== child) {
        return;
      }
      runningProcess = undefined;
      outputPanel.append(`\nPacioli process error: ${error.message}\n`);
      outputPanel.setStatus("Process error");
    });
    child.on("exit", (code, signal) => {
      if (runningProcess !== child) {
        return;
      }

      if (code !== 0) {
        outputPanel.append(
          `\nPacioli process ${child.pid ?? "with unknown PID"} exited: ${
            signal ? `signal ${signal}` : `code ${code}`
          }\n`,
        );
      }
      outputPanel.setStatus(
        signal
          ? `Stopped (${signal})`
          : code === 0
            ? "Finished successfully"
            : `Finished with exit code ${code}`,
      );
    });
    child.on("close", () => {
      if (runningProcess === child) {
        runningProcess = undefined;
      }
    });
  };

  for (const menuCommand of MENU_COMMANDS) {
    context.subscriptions.push(
      commands.registerCommand(menuCommand.id, (resource?: Uri) =>
        runPacioliCommand(menuCommand, resource),
      ),
    );
  }
  context.subscriptions.push(
    commands.registerCommand("pacioli.showOutput", () => outputPanel.reveal()),
  );

  context.subscriptions.push({
    dispose: () => {
      if (runningProcess) {
        stopRunningProcess();
      }
    },
  });

  let channel = window.createOutputChannel("Pacioli Language Client");

  const disposable = tasks.registerTaskProvider(
    "pacioli",
    new PacioliTaskProvider(context!, channel),
  );

  context.subscriptions.push(disposable);

  context.subscriptions.push(diagnosticCollection);

  //Set the context of the extension instance
  pacioliClient.setContext(context);

  //Initialize the LS Client extension instance.
  pacioliClient.init().catch((error) => {
    window.showErrorMessage(`Failed to activate pacioli extension: ${error}`);
  });
}

// This method is called when your extension is deactivated
export function deactivate() {
  window.showInformationMessage("Deactivating Pacioli extension");
}
