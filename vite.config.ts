import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  esbuild: {
    // This will make esbuild ignore TypeScript errors
    logOverride: { "this-is-undefined-in-esm": "silent" },
  },
  build: {
    // Skip type checking during build
    rollupOptions: {
      onwarn: () => {}, // Suppress warnings
    },
  },
});
