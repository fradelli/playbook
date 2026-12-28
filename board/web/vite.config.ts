import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const API = "http://localhost:5090";

// The API refuses a write from another origin, so the development server sends the one of the API.
const toApi = { target: API, headers: { Origin: API } };

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1") } },
  // The content policy of the API allows no inline file.
  build: { assetsInlineLimit: 0 },
  server: { port: 5173, strictPort: true, proxy: { "/api": toApi } },
  test: { include: ["src/**/*.test.ts"] },
});
