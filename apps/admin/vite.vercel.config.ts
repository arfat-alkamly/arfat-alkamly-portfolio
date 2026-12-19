import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Vercel serves the SPA assets; API requests run in the Node.js function.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true
  }
});
