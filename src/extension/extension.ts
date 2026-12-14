import * as vscode from "vscode";
import { WebviewController } from "./WebviewController";
import { registerOpenGraph } from "../commands/openGraph";
export function activate(context: vscode.ExtensionContext) {
  const controller = new WebviewController(context.extensionUri);
  context.subscriptions.push(controller, registerOpenGraph(controller));
}
