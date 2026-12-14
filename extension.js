const vscode = require("vscode");
const ts = require("typescript");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("codeatlas.open", async () => {
      const root = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
      if (!root)
        return vscode.window.showErrorMessage("Open a workspace first.");
      const panel = vscode.window.createWebviewPanel(
        "codeatlas",
        "CodeAtlas",
        vscode.ViewColumn.One,
        { enableScripts: true, retainContextWhenHidden: true },
      );
      const docsPath = path.join(root, ".codeatlas", "docs.json");
      let docs = {};
      let nodes = [];
      let edges = [];
      async function scan() {
        const uris = await vscode.workspace.findFiles(
          new vscode.RelativePattern(
            root,
            "**/*.{ts,tsx,js,jsx,mts,cts,mjs,cjs}",
          ),
          "**/{node_modules,dist,build,.git,coverage,.next}/**",
          5001,
        );
        const files = uris.slice(0, 5000).map((u) => u.fsPath);
        const ids = new Map(
          files.map((f) => [
            path.normalize(f),
            path.relative(root, f).split(path.sep).join("/"),
          ]),
        );
        nodes = files.map((f) => ({ id: ids.get(path.normalize(f)) }));
        edges = [];
        const configs = new Map();
        for (const f of files) {
          let opts = {
            allowJs: true,
            moduleResolution: ts.ModuleResolutionKind.Bundler,
            module: ts.ModuleKind.ESNext,
          };
          const config = ts.findConfigFile(path.dirname(f), ts.sys.fileExists);
          if (config) {
            if (!configs.has(config)) {
              const r = ts.readConfigFile(config, ts.sys.readFile);
              configs.set(
                config,
                ts.parseJsonConfigFileContent(
                  r.config || {},
                  ts.sys,
                  path.dirname(config),
                ).options,
              );
            }
            opts = { ...opts, ...configs.get(config) };
          }
          let source;
          try {
            source = ts.createSourceFile(
              f,
              fs.readFileSync(f, "utf8"),
              ts.ScriptTarget.Latest,
              true,
            );
          } catch {
            continue;
          }
          const seen = new Set();
          function visit(n) {
            let spec, kind;
            if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) {
              spec = n.moduleSpecifier;
              kind = ts.isExportDeclaration(n)
                ? "re-export"
                : n.importClause?.isTypeOnly
                  ? "type import"
                  : "import";
            } else if (
              ts.isCallExpression(n) &&
              (n.expression.kind === ts.SyntaxKind.ImportKeyword ||
                (ts.isIdentifier(n.expression) &&
                  n.expression.text === "require"))
            ) {
              spec = n.arguments[0];
              kind = "dynamic/require";
            }
            if (spec && ts.isStringLiteralLike(spec)) {
              const resolved = ts.resolveModuleName(spec.text, f, opts, ts.sys)
                .resolvedModule?.resolvedFileName;
              const target = resolved && ids.get(path.normalize(resolved));
              const key = target + "|" + kind;
              if (target && !seen.has(key)) {
                seen.add(key);
                edges.push({
                  from: ids.get(path.normalize(f)),
                  to: target,
                  kind,
                });
              }
            }
            ts.forEachChild(n, visit);
          }
          visit(source);
        }
        try {
          docs = JSON.parse(fs.readFileSync(docsPath, "utf8"));
        } catch (e) {
          if (e.code !== "ENOENT") throw e;
          docs = {};
        }
        panel.webview.postMessage({
          type: "graph",
          nodes,
          edges,
          docs,
          truncated: uris.length > 5000,
        });
      }
      panel.webview.onDidReceiveMessage(async (m) => {
        try {
          if (m.type === "scan") await scan();
          if (m.type === "open" && nodes.some((n) => n.id === m.id))
            await vscode.window.showTextDocument(
              vscode.Uri.file(path.join(root, m.id)),
              { viewColumn: vscode.ViewColumn.Beside },
            );
          if (
            m.type === "save" &&
            typeof m.text === "string" &&
            m.text.length < 100000 &&
            (nodes.some((n) => n.id === m.id) ||
              edges.some(
                (e) => JSON.stringify([e.from, e.to, e.kind]) === m.id,
              ))
          ) {
            let latest = {};
            try {
              latest = JSON.parse(fs.readFileSync(docsPath, "utf8"));
            } catch (e) {
              if (e.code !== "ENOENT") throw e;
            }
            latest[m.id] = m.text;
            fs.mkdirSync(path.dirname(docsPath), { recursive: true });
            fs.writeFileSync(docsPath, JSON.stringify(latest, null, 2) + "\n");
            docs = latest;
            panel.webview.postMessage({ type: "saved", docs });
          }
        } catch (e) {
          vscode.window.showErrorMessage("CodeAtlas: " + e.message);
        }
      });
      const nonce = crypto.randomBytes(16).toString("hex");
      panel.webview.html = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'"><style>body{margin:0;color:var(--vscode-foreground);font:13px var(--vscode-font-family)}header{padding:12px;display:flex;gap:8px}input,textarea,select{background:var(--vscode-input-background);color:var(--vscode-input-foreground);border:1px solid var(--vscode-input-border,#777);padding:8px}button{background:var(--vscode-button-background);color:var(--vscode-button-foreground);border:0;padding:8px;cursor:pointer}main{display:flex;height:calc(100vh - 60px)}#viewport{flex:1;overflow:hidden;min-width:0}svg{width:100%;height:100%;touch-action:none}aside{width:290px;padding:12px;border-left:1px solid #777;overflow:auto}textarea{width:94%;height:220px}select{width:100%}p{overflow-wrap:anywhere}</style></head><body><header><input id="search" placeholder="Filter file paths"><button id="refresh">Rescan</button><button id="reset">Reset view</button><span id="stats"></span></header><main><div id="viewport"><svg id="svg"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#8190a5"/></marker></defs><g id="world"></g></svg></div><aside><h3 id="title">Select a file or edge</h3><p id="detail"></p><button id="open">Open file</button><h4>Documentation</h4><textarea id="doc" placeholder="Purpose, architecture decisions, usage, pitfalls..."></textarea><button id="save">Save documentation</button><p id="status"></p><h4>Connections</h4><select id="connections" size="8"></select></aside></main><script nonce="${nonce}">${fs.readFileSync(path.join(__dirname, "webview.js"), "utf8")}</script></body></html>`;
    }),
  );
}
exports.activate = activate;
