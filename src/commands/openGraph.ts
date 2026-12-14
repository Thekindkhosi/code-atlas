import * as vscode from "vscode";
import type { WebviewController } from "../extension/WebviewController";
export function registerOpenGraph(controller: WebviewController) {
  return vscode.commands.registerCommand("codeatlas.open", () =>
    controller.open(),
  );
}
