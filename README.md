# CodeAtlas

An open-source VS Code extension for exploring code dependencies and sharing architectural knowledge. Licensed under [MIT](LICENSE).

**Phase 00** provides a workspace overview and three-panel UI. Dependency analysis, navigation and Markdown editing are planned. The original JavaScript prototype remains in the repository for migration. The active command does not scan files or write documentation.

## Install from source

Use VS Code Desktop 1.85+ and Node.js 22.13+ with npm.

```sh
git clone https://github.com/Thekindkhosi/code-atlas.git
cd code-atlas
npm ci
npm run build
code .
```

## Use

Press F5 to launch the Extension Development Host. In that window open a folder and run **CodeAtlas: Open Project Graph** from the Command Palette. The Explorer shows folder names, the center explains the current analysis status and the Inspector starts empty. Repeat the command to reveal the same panel. In an empty window the Explorer prompts you to open a folder.

## Develop

- `npm run watch` rebuilds both bundles. Reload the development window after changes.
- `npm run check` runs type checks, lint, formatting checks, unit tests and builds.
- `npm run test:integration` launches a separate VS Code profile. Set `VSCODE_EXECUTABLE_PATH` to a local executable to avoid downloading VS Code.
- CI runs checks and integration tests and retains the compiled bundles. No automatic Marketplace deployment is configured.

See the [product requirements](docs/product/PRD.md), [architecture](docs/architecture/overview.md), [roadmap](docs/roadmap/roadmap.md), [changelog](CHANGELOG.md), [contributing guide](CONTRIBUTING.md), [community rules](CODE_OF_CONDUCT.md) and [security policy](SECURITY.md).
