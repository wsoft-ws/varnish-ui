import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import pkg from "./package.json" with { type: "json" };

// Every runtime dependency and peer dependency stays external, including deep
// imports such as `react/jsx-runtime` or `use-sync-external-store/shim`.
// Bundling them would pull CJS-only modules (with `require()` calls) into the
// ESM build, which breaks native ESM loaders like Vitest.
const externalPackages = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})];
const isExternal = (id: string): boolean =>
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`));

export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ["src"],
      exclude: ["src/**/*.stories.tsx"],
    }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "VarnishUiReact",
      fileName: (format) => (format === "cjs" ? "varnish-ui-react.cjs" : "varnish-ui-react.js"),
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: isExternal,
      output: {
        assetFileNames: "style.css",
      },
    },
    sourcemap: true,
    cssCodeSplit: false,
  },
});
