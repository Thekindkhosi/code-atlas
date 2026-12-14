import ts from "typescript-eslint";
export default [
  { ignores: ["dist/**", ".vscode-test*/**", "extension.js", "webview.js"] },
  ...ts.configs.recommended,
];
