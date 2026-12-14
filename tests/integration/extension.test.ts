import * as vscode from "vscode";
import assert from "node:assert/strict";
export async function run() {
  const command = "codeatlas.open";
  assert.ok(vscode.extensions.getExtension("local-dev.codeatlas-onboarding"));
  const tabs = () =>
    vscode.window.tabGroups.all
      .flatMap((g) => g.tabs)
      .filter((t) => t.label === "CodeAtlas");
  for (let i = 0; i < 2; i++) {
    await vscode.commands.executeCommand(command);
    assert.ok((await vscode.commands.getCommands()).includes(command));
    await vscode.commands.executeCommand(command);
    for (let retry = 0; retry < 50 && !tabs().length; retry++)
      await new Promise((resolve) => setTimeout(resolve, 100));
    assert.equal(tabs().length, 1);
    assert.ok(await vscode.window.tabGroups.close(tabs()));
  }
}
