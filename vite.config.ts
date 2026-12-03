import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import netlify from "@netlify/vite-plugin";

export default defineConfig({
  plugins: [react(), netlify({ edgeFunctions: { enabled: false } })],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: true,
    chunkSizeWarningLimit: 600,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (
            id.includes("recharts") ||
            id.includes("react-syntax-highlighter") ||
            id.includes("refractor") ||
            id.includes("prismjs") ||
            id.includes("react-markdown") ||
            id.includes("react-share") ||
            id.includes("unsplash-js")
          ) {
            return "vendor-heavy";
          }
          if (id.includes("framer-motion")) {
            return "vendor-animations";
          }
          if (
            id.includes("react-dom") ||
            id.includes("/react/") ||
            id.includes("scheduler")
          ) {
            return "vendor-react";
          }
          if (id.includes("react-router")) {
            return "vendor-router";
          }
          return "vendor";
        },
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash].[ext]",
      },
    },
    manifest: true,
    outDir: "dist",
    assetsDir: "assets",
  },
});
