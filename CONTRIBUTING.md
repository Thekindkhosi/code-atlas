# Contributing to CodeAtlas

Read the [roadmap](docs/roadmap/roadmap.md) and [community rules](CODE_OF_CONDUCT.md). Discuss major design changes in an issue first.

1. Fork the repository, create a topic branch and run `npm ci` with Node 22.13+.
2. Reproduce the problem using a small synthetic workspace. Keep private source and credentials out of fixtures.
3. Add a regression test and make one focused change. Keep VS Code imports out of shared contracts.
4. Run `npm run format`, `npm run check` and `npm run test:integration`. Document any skipped checks.
5. Use a Conventional Commit such as `fix(webview): handle empty workspaces`. Open a pull request with reproduction steps and screenshots for UI changes.

Changes are contributed under the [MIT license](LICENSE). Report vulnerabilities privately using [SECURITY.md](SECURITY.md).
