# Architecture

The codeatlas.open command owns one panel through WebviewController. The controller registers a listener before loading local assets. The view asks for initial state on mount. The host supplies folder names and trust status. The listener is disposed with the panel.

Build src/extension using esbuild for Node 18 with vscode external. Vite compiles React and Tailwind to local assets under dist/webview. No development server is needed.

Future analysis adapters will return nodes, directed edges, typed relationships and diagnostics independently of VS Code. Only the host may navigate files or persist data. Manual Markdown and automatic metadata have separate lifecycles. The legacy JavaScript files are references only.
