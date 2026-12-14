import * as vscode from "vscode";
import { getWebviewHtml } from "./getWebviewHtml";
import { handleMessage } from "../messaging/messageHandler";
export class WebviewController implements vscode.Disposable {
  private panel?: vscode.WebviewPanel;
  constructor(private readonly extensionUri: vscode.Uri) {}
  open() {
    if (this.panel) {
      this.panel.reveal();
      return;
    }
    const root = vscode.Uri.joinPath(this.extensionUri, "dist", "webview");
    const panel = vscode.window.createWebviewPanel(
      "codeatlas",
      "CodeAtlas",
      vscode.ViewColumn.Active,
      { enableScripts: true, localResourceRoots: [root] },
    );
    this.panel = panel;
    const receiver = panel.webview.onDidReceiveMessage(
      async (input: unknown) => {
        const response = handleMessage(input, {
          folders: vscode.workspace.workspaceFolders?.map((f) => f.name) ?? [],
          trusted: vscode.workspace.isTrusted,
        });
        if (!response) {
          console.warn("CodeAtlas rejected an invalid message");
          return;
        }
        try {
          await panel.webview.postMessage(response);
        } catch (error) {
          console.error("CodeAtlas could not initialize the view", error);
        }
      },
    );
    panel.onDidDispose(() => {
      receiver.dispose();
      this.panel = undefined;
    });
    panel.webview.html = getWebviewHtml(panel.webview, root);
  }
  dispose() {
    this.panel?.dispose();
  }
}
