import { context } from "esbuild";
const watch = process.argv.includes("--watch");
const build = await context({
  entryPoints: ["src/extension/extension.ts"],
  platform: "node",
  target: "node18",
  format: "cjs",
  external: ["vscode"],
  bundle: true,
  sourcemap: true,
  outfile: "dist/extension.cjs",
});
if (watch) await build.watch();
else {
  try {
    await build.rebuild();
  } finally {
    await build.dispose();
  }
}
