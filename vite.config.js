import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { routes, SITE } from "./src/routes.js";

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

// O GitHub Pages só serve arquivos. Cada rota ganha o próprio index.html, com
// título, descrição e endereço certos, e o 404.html cobre o resto.
const pagesPerRoute = () => ({
  name: "pages-per-route",
  enforce: "post",
  apply: "build",
  generateBundle(_, bundle) {
    const index = bundle["index.html"];
    const template = index.source;
    const home = routes["/"];

    for (const [path, { title, description }] of Object.entries(routes)) {
      if (path === "/") continue;
      this.emitFile({
        type: "asset",
        fileName: `${path.slice(1)}index.html`,
        source: template
          .replaceAll(escape(home.title), escape(title))
          .replaceAll(escape(home.description), escape(description))
          .replaceAll(`"${SITE}/"`, `"${SITE}${path}"`),
      });
    }
    this.emitFile({
      type: "asset",
      fileName: "404.html",
      source: template.replace("<head>", '<head>\n    <meta name="robots" content="noindex" />'),
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), pagesPerRoute()],
});
