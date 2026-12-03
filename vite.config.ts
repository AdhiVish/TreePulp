import { defineConfig, type Plugin, type PluginOption } from "vite";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { PAGES, SITE_URL, structuredData } from "./src/data/seo";

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Link-preview tags (WhatsApp, LinkedIn, X…): need full URLs, so built from SITE_URL. */
function linkPreview(): Plugin {
  const img = `${SITE_URL}/og-image.png`;
  const tags: [string, string, string][] = [
    ["property", "og:url", `${SITE_URL}/`],
    ["property", "og:title", PAGES["/"].title],
    ["property", "og:description", PAGES["/"].description],
    ["property", "og:image", img],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["property", "og:image:alt", "Tree Pulp & Co"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", PAGES["/"].title],
    ["name", "twitter:description", PAGES["/"].description],
    ["name", "twitter:image", img],
  ];
  return {
    name: "link-preview",
    apply: "build",
    transformIndexHtml: () =>
      tags.map(([k, v, content]) => ({ tag: "meta", attrs: { [k]: v, content }, injectTo: "head" as const })),
  };
}

/**
 * SEO at build time (src/data/seo.ts is the source), same as Shaffedits:
 *  - every page gets the business + website structured data (JSON-LD) and a canonical
 *  - each route gets its own static HTML copy (dist/about.html + dist/about/index.html)
 *    with its title, description, canonical and preview tags baked in, so GitHub
 *    Pages answers /about with a 200 and the right tags instead of the 404 fallback
 *  - sitemap.xml and robots.txt
 * ADD NEW ROUTES TO PAGES in seo.ts or they get no static page / sitemap entry.
 */
function seoPages(): Plugin {
  let outDir = "dist";
  return {
    name: "seo-pages",
    apply: "build",
    configResolved: (c) => {
      outDir = c.build.outDir;
    },
    transformIndexHtml: () => [
      { tag: "link", attrs: { rel: "canonical", href: `${SITE_URL}/` }, injectTo: "head" },
      ...structuredData(SITE_URL).map((d) => ({
        tag: "script",
        attrs: { type: "application/ld+json" },
        children: JSON.stringify(d),
        injectTo: "head" as const,
      })),
    ],
    closeBundle() {
      const shell = readFileSync(join(outDir, "index.html"), "utf8");
      for (const [path, { title, description }] of Object.entries(PAGES)) {
        if (path === "/") continue;
        const url = `${SITE_URL}${path}`;
        const t = esc(title);
        const d = esc(description);
        const html = shell
          .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
          .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
          .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
        for (const file of [join(outDir, `${path.slice(1)}.html`), join(outDir, path.slice(1), "index.html")]) {
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, html);
        }
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = Object.keys(PAGES)
        .filter((p) => p !== "/privacy-policy")
        .map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`)
        .join("\n");
      writeFileSync(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      writeFileSync(join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    },
  };
}

// Served from the domain root locally. The GitHub Pages workflow sets BASE_PATH to "/<repo-name>/".
export default defineConfig(() => {
  const plugins: PluginOption[] = [react(), tailwindcss(), tsconfigPaths(), linkPreview(), seoPages()];
  return {
    base: process.env.BASE_PATH || "/",
    plugins,
    build: { outDir: "dist", sourcemap: false },
  };
});
