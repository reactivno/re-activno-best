import { build } from "vite";
import { copyFile, mkdir, readFile } from "node:fs/promises";

const base = process.argv[2];
if (!/^\/(?:[\w.-]+\/)*pr-[1-9]\d*\/$/.test(base)) throw Error("Invalid preview base");

// Only the preview build rewrites root-relative public files and native links.
// React Router handles Link and navigate via basename.
await build({
  base,
  build: { sourcemap: false },
  // Suppress the application’s production API key fallbacks in public previews.
  define: {
    "import.meta.env.VITE_WORDSTAT_API_KEY": '""',
    "import.meta.env.VITE_LANDSCAPE_API_KEY": '""',
  },
  plugins: [{
    name: "pr-preview",
    enforce: "pre",
    transform(source, id) {
      if (!id.includes("/src/") || !/\.tsx?$/.test(id)) return;
      return source
        .replace(/(["'`])\/(?=(?:images|docs|pdf)\/|tracking-policy\.html|favicon\.ico|og\.png|placeholder\.svg)/g, "$1" + base)
        .replace(/href=(["'])\/(?=seo\/|["'])/g, "href=$1" + base);
    },
    transformIndexHtml() {
      return [
        { tag: "meta", attrs: { name: "robots", content: "noindex,nofollow" } },
        // Never load live CRM forms or tracking scripts from a public preview.
        { tag: "meta", injectTo: "head-prepend", attrs: {
          "http-equiv": "Content-Security-Policy",
          content: "script-src 'self' 'unsafe-inline'; form-action 'none'; frame-src 'none'",
        } },
      ];
    },
  }],
});

// Pages has no SPA rewrite rules. Serve real entry points for deep links.
const data = {
  "/context/cases": "data/contextProjectCases",
  "/context/landscape-design/cases": "lib/landscapeCases",
  "/seo/water-treatment/cases": "lib/waterCases",
  "/seo/water-treatment/blog": "lib/waterArticles",
  "/seo/china-delivery/cases": "lib/chinaCases",
  "/seo/agro-machinery/cases": "lib/agroCases",
  "/seo/certification-centers/cases": "lib/certificationCases",
  "/blog": "lib/blogArticles",
};
const app = await readFile("src/App.tsx", "utf8");
const paths = new Set();
for (const [, route] of app.matchAll(/<Route\s+path="(\/[^"]+)"/g)) {
  if (!route.includes(":")) {
    paths.add(route);
    continue;
  }
  const prefix = route.replace(/\/:slug$/, "");
  if (!data[prefix]) throw Error("Missing preview route data: " + route);
  const source = await readFile("src/" + data[prefix] + ".ts", "utf8");
  const slugs = [...source.matchAll(/\bslug:\s*["']([^"']+)["']/g)];
  if (!slugs.length) throw Error("No slugs for " + route);
  for (const [, slug] of slugs) paths.add(prefix + "/" + slug);
}
for (const path of paths) {
  if (!/^\/[\w/-]+$/.test(path)) throw Error("Invalid route: " + path);
  await mkdir("dist" + path, { recursive: true });
  await copyFile("dist/index.html", "dist" + path + "/index.html");
}
console.log("Direct preview routes:", paths.size);
