import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: "connect-development-prerender",
      apply: "serve",
      transformIndexHtml: {
        order: "pre",
        async handler(html, context) {
          if (!context.filename.endsWith(`${path.sep}connect${path.sep}index.html`) || !context.server) {
            return html;
          }

          const { renderConnect } = await context.server.ssrLoadModule("/src/entry-server.tsx");
          return html.replace('<div id="root"></div>', `<div id="root">${renderConnect()}</div>`);
        },
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  base: "/portfolio/",
  build: {
    target: "es2020",
    minify: "terser",
    cssMinify: true,
    copyPublicDir: !isSsrBuild,
    reportCompressedSize: true,
    chunkSizeWarningLimit: 500,
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            input: {
              main: path.resolve(__dirname, "index.html"),
              resume: path.resolve(__dirname, "resume/index.html"),
              connect: path.resolve(__dirname, "connect/index.html"),
            },
          },
        }),
  },
}));
