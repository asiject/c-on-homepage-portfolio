import react from "@vitejs/plugin-react";
import {viteCommonjs} from "@originjs/vite-plugin-commonjs";

import {defineConfig} from "vite";
import fs from "fs/promises";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({command, mode}) => {
  /*
    command: [build, serve]
    mode: --mode
  */
  return {
    server: {
      port: 3010,
      proxy: {
        "/api": {
          target: "http://127.0.0.1:4000/",
        },
        "/public": {
          target: "http://127.0.0.1:4000/",
        },
        "/file": {
          target: "http://127.0.0.1:4000/",
        },
      },
    },
    esbuild: {
      loader: "jsx",
      include: /src\/.*\.jsx?$/,
      exclude: [],
    },
    optimizeDeps: {
      esbuildOptions: {
        plugins: [
          {
            name: "load-js-files-as-jsx",
            setup(build) {
              build.onLoad({filter: /src\\.*\.js$/}, async args => ({
                // i modified the regex here
                loader: "jsx",
                contents: await fs.readFile(args.path, "utf8"),
              }));
            },
          },
        ],
      },
    },
    plugins: [react(), viteCommonjs()],
    build: {
      rollupOptions: {
        output: {
          dir: "./public/dist",
          sourcemap: false,
        },
      },
      sourcemap: false,
    },
  };
});
