# CodeAtlas Onboarding — prototype

Open this extension folder in VS Code, run `npm install`, then press F5 (launch configuration included). In the Extension Development Host open a JS/TS project and run `CodeAtlas: Open Project Graph` from the command palette. Select a node or relationship, write documentation, and save. Commit `.codeatlas/docs.json` in the analyzed project to share documentation. Rescan manually after source changes.

Static file-level imports, re-exports, literal dynamic imports and require calls are resolved with TypeScript and nearest tsconfig. Only files within the first workspace folder are included. Maximum 5000 source files. Grid layout, path filter, pan and zoom. No symbol-level analysis, automatic layout, folder grouping, live file watcher, Markdown preview, or remote synchronization. Documentation keys are path-based and do not migrate on rename. Prototype has not been run inside VS Code.
