import { randomBytes } from "node:crypto";
import * as vscode from "vscode";
export function getWebviewHtml(view: vscode.Webview, root: vscode.Uri) {
  const asset = (file: string) =>
    view.asWebviewUri(vscode.Uri.joinPath(root, file)).toString();
  const nonce = randomBytes(24).toString("base64");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${view.cspSource}; script-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CodeAtlas</title><link rel="stylesheet" href="${asset("app.css")}">
</head><body><div id="root"></div>
<script nonce="${nonce}" type="module" src="${asset("app.js")}"></script></body></html>`;
}
