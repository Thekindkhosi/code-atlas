import { build } from "esbuild";
import { runTests } from "@vscode/test-electron";
import path from "node:path";
const extensionTestsPath = path.resolve("dist/integration.cjs");
await build({
  entryPoints: ["tests/integration/extension.test.ts"],
  platform: "node",
  format: "cjs",
  external: ["vscode"],
  bundle: true,
  outfile: extensionTestsPath,
});
// Integrated terminals can inherit Node mode from the parent Electron process.
delete process.env.ELECTRON_RUN_AS_NODE;
await runTests({
  extensionDevelopmentPath: process.cwd(),
  extensionTestsPath,
  vscodeExecutablePath: process.env.VSCODE_EXECUTABLE_PATH,
  launchArgs: [
    "--disable-extensions",
    "--skip-welcome",
    "--disable-telemetry",
    "--user-data-dir=" + path.resolve(".vscode-test/profile"),
  ],
});
