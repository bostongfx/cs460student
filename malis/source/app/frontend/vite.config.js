import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the built site works from any folder, e.g. a GitHub Pages subpath.
  base: "./",
  build: { chunkSizeWarningLimit: 1000 }, // three.js is ~600 kB
  server: { port: 5173 },
});
