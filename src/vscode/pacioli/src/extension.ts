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

/**
 * These commands are used by the menus to call the required tasks. Directly
 * coupling the tasks with the menu declarations in package.json does not
 * seem possible.
 *
 * Must match the "commands" section in package.json.
 */
const MENU_TASK_COMMANDS = [
  { id: "pacioli.compilemvm", task: "pacioli: Compile pacioli file to mvm" },
  { id: "pacioli.compilejs", task: "pacioli: Compile pacioli file to js" },
  { id: "pacioli.compilelean", task: "pacioli: Compile pacioli file to lean" },
  {
    id: "pacioli.compileleaner",
    task: "pacioli: Compile pacioli file to leaner",
  },
  {
    id: "pacioli.compileleanest",
    task: "pacioli: Compile pacioli file to leanest",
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
  const outputPanel = new PacioliOutputPanel(() => {
    runningProcess?.kill();
  });
  context.subscriptions.push(outputPanel);

  const runPacioliCommand = async (
    command: "run" | "types",
    resource?: Uri,
  ) => {
    const file = resource ?? window.activeTextEditor?.document.uri;
    if (!file || file.scheme !== "file") {
      window.showErrorMessage("Open a Pacioli file before running this command.");
      return;
    }

    if (workspace.getConfiguration("pacioli").get("output.autoReveal", true)) {
      await outputPanel.reveal();
    }

    runningProcess?.kill();
    outputPanel.append(`\n\n> ${command}: ${file.fsPath}\n`);
    outputPanel.setStatus(`Running ${command}: ${file.fsPath}`);

    const args = [
      "-jar",
      pacioliJarFile(context),
      command,
      file.fsPath,
      ...(command === "run" ? ["-debug"] : []),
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
      outputPanel.append(`\nFailed to start Pacioli: ${error.message}\n`);
      outputPanel.setStatus("Failed to start");
    });
    child.on("close", (code, signal) => {
      if (runningProcess !== child) {
        return;
      }
      runningProcess = undefined;
      outputPanel.setStatus(
        signal
          ? `Stopped (${signal})`
          : code === 0
            ? "Finished successfully"
            : `Finished with exit code ${code}`,
      );
    });
  };

  context.subscriptions.push(
    commands.registerCommand("pacioli.run", (resource?: Uri) =>
      runPacioliCommand("run", resource),
    ),
    commands.registerCommand("pacioli.types", (resource?: Uri) =>
      runPacioliCommand("types", resource),
    ),
    commands.registerCommand("pacioli.showOutput", () => outputPanel.reveal()),
  );

  for (let command of MENU_TASK_COMMANDS) {
    const disposable = commands.registerCommand(command.id, (args) => {
      commands.executeCommand("workbench.action.tasks.runTask", command.task);
    });
    context.subscriptions.push(disposable);
  }

  context.subscriptions.push({
    dispose: () => runningProcess?.kill(),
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
