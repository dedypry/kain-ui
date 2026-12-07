import { defineConfig } from "vite";
import solidPlugin from "vite-plugin-solid";

const uiEntry = decodeURIComponent(
  new URL("../../packages/ui/src/index.ts", import.meta.url).pathname,
);

export default defineConfig({
  base: "./",
  plugins: [solidPlugin()],
  resolve: {
    alias: [
      {
        find: /^@kain$/,
        replacement: uiEntry,
      },
    ],
  },
  server: {
    port: 3000,
  },
  build: {
    target: "esnext",
  },
});
