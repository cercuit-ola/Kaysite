import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  base: "/",
  plugins: [tanstackRouter(), viteReact(), tsConfigPaths()],
  build: {
    outDir: "dist-vercel",
    rollupOptions: {
      input: "index.vercel.html",
    },
  },
});
