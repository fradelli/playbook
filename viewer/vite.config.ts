// Builds the roadmap viewer page into dist/. viewer/start.mjs runs `vite build --watch`, and
// viewer/server.mjs serves dist/ with /data.json and /events. There is no dev server.
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500,
  },
});
