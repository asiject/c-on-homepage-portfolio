import react from "@vitejs/plugin-react"
import { viteCommonjs } from "@originjs/vite-plugin-commonjs"
import { defineConfig } from "vite"
import path from "path"
import fs from "fs/promises"

export default defineConfig(({ mode }) => ({
  plugins: [
    react({ include: /\.(jsx|tsx|js|ts)$/ }),
    viteCommonjs(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      plugins: [
        {
          name: "load-admin-js-as-jsx",
          setup(build) {
            build.onLoad({ filter: /src[\\/]admin[\\/].*\.js$/ }, async args => ({
              loader: "jsx",
              contents: await fs.readFile(args.path, "utf8"),
            }))
          },
        },
      ],
    },
  },
  server: {
    port: 3010,
    proxy: mode === "development" && process.env.VITE_USE_MOCK !== "true"
      ? {
          "/api": { target: "http://127.0.0.1:4000/" },
          "/file": { target: "http://127.0.0.1:4000/" },
        }
      : undefined,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("ckeditor")) return "ckeditor"
            if (id.includes("@mui")) return "mui"
            if (id.includes("react-slick") || id.includes("slick-carousel")) return "slider"
            if (id.includes("react-player")) return "player"
            if (id.includes("react-dom") || id.includes("react-router")) return "vendor"
            if (id.includes("react-hook-form") || id.includes("dompurify") || id.includes("axios")) return "forms"
            if (id.includes("@tanstack/react-query") || id.includes("notistack")) return "admin-vendor"
          }
          if (id.includes("/src/admin/")) return "admin"
        },
      },
    },
  },
}))
