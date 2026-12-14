import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  root: "webview",
  base: "./",
  plugins: [react(), tailwind()],
  build: {
    outDir: "../dist/webview",
    emptyOutDir: true,
    target: "chrome114",
    rollupOptions: {
      output: { entryFileNames: "app.js", assetFileNames: "app[extname]" },
    },
  },
});
