import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import react from "@vitejs/plugin-react-swc";
import { build, defineConfig, type Plugin, type ResolvedConfig } from "vite";
import { loadPosts } from "./src/lib/markdown";
import type { CollectedHead } from "./src/lib/usePageMeta";

const SITE_URL = "https://garvata.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/garvata-labs-og.png`;
const POSTS_MODULE = "virtual:blog-posts";

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function gitLastMod(root: string, files: string[], fallback: string): string {
  try {
    const status = execFileSync(
      "git",
      ["status", "--porcelain", "--", ...files],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    if (status) return fallback;

    const committed = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", ...files],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    return committed || fallback;
  } catch {
    return fallback;
  }
}

function applyHead(
  template: string,
  head: CollectedHead | null,
  appHtml: string,
): string {
  let html = template;

  if (head) {
    const title = escapeHtml(head.title);
    const description = escapeHtml(head.description);
    const image = escapeHtml(head.image);
    const imageAlt = escapeHtml(head.imageAlt);
    const robots = escapeHtml(head.robots);

    const setContent = (source: string, selector: RegExp, value: string) =>
      source.replace(selector, (tag) =>
        tag.replace(/content="[^"]*"/, `content="${value}"`),
      );

    html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
    html = setContent(html, /<meta\s+name="description"[\s\S]*?\/>/, description);
    html = setContent(html, /<meta\s+name="robots"[^>]*\/>/, robots);
    html = setContent(html, /<meta\s+property="og:title"[^>]*\/>/, title);
    html = setContent(
      html,
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      description,
    );
    html = setContent(html, /<meta\s+property="og:type"[^>]*\/>/, head.type);
    html = setContent(html, /<meta\s+property="og:image"\s+content="[^"]*"[^>]*\/>/, image);
    html = setContent(html, /<meta\s+property="og:image:alt"[^>]*\/>/, imageAlt);
    html = setContent(html, /<meta\s+name="twitter:title"[^>]*\/>/, title);
    html = setContent(
      html,
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      description,
    );
    html = setContent(html, /<meta\s+name="twitter:image"\s+content="[^"]*"[^>]*\/>/, image);
    html = setContent(html, /<meta\s+name="twitter:image:alt"[^>]*\/>/, imageAlt);

    if (head.image !== DEFAULT_OG_IMAGE) {
      html = html
        .replace(/\s*<meta\s+property="og:image:type"[^>]*\/>/, "")
        .replace(/\s*<meta\s+property="og:image:width"[^>]*\/>/, "")
        .replace(/\s*<meta\s+property="og:image:height"[^>]*\/>/, "");
    }

    if (head.canonical) {
      const url = escapeHtml(head.url);
      html = html.replace(
        /<link\s+rel="canonical"[^>]*\/>/,
        `<link rel="canonical" href="${url}" />`,
      );
      html = setContent(html, /<meta\s+property="og:url"[^>]*\/>/, url);
    } else {
      html = html
        .replace(/\s*<link\s+rel="canonical"[^>]*\/>/, "")
        .replace(/\s*<meta\s+property="og:url"[^>]*\/>/, "");
    }

    if (head.jsonLd.length > 0) {
      const payload =
        head.jsonLd.length === 1 ? head.jsonLd[0] : head.jsonLd;
      const serialized = JSON.stringify(payload).replace(/</g, "\\u003c");
      html = html.replace(
        "</head>",
        `    <script id="route-jsonld" type="application/ld+json">${serialized}</script>\n  </head>`,
      );
    }
  }

  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`,
  );
}

// Parses Markdown files in src/content/blog at build/dev time so the browser
// receives ready-made HTML via `virtual:blog-posts` without shipping `marked`.
function blogContent(): Plugin {
  let blogDir = "";

  return {
    name: "blog-content",
    configResolved(resolved) {
      blogDir = path.resolve(resolved.root, "src/content/blog");
    },
    resolveId(id) {
      if (id === POSTS_MODULE) return `\0${POSTS_MODULE}`;
    },
    load(id) {
      if (id !== `\0${POSTS_MODULE}`) return;
      this.addWatchFile(blogDir);
      return `export default ${JSON.stringify(loadPosts(blogDir))};`;
    },
    configureServer(server) {
      server.watcher.add(blogDir);
      const reload = (file: string) => {
        if (!file.startsWith(blogDir) || !file.endsWith(".md")) return;
        const mod = server.moduleGraph.getModuleById(`\0${POSTS_MODULE}`);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", reload);
      server.watcher.on("change", reload);
      server.watcher.on("unlink", reload);
    },
  };
}

// Prerenders every public route, unlisted deck shell and 404.html at build time
// using React's server renderer, and emits a sitemap.xml with real lastmod dates.
function prerenderSite(): Plugin {
  let config: ResolvedConfig;

  return {
    name: "prerender-site",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      if (config.command !== "build" || config.build.ssr) return;

      const root = config.root;
      const outDir = path.resolve(root, config.build.outDir);
      const templatePath = path.join(outDir, "index.html");
      if (!fs.existsSync(templatePath)) return;

      const template = fs.readFileSync(templatePath, "utf8");
      const blogDir = path.resolve(root, "src/content/blog");
      const posts = loadPosts(blogDir);
      const ssrOutDir = path.resolve(root, "dist-ssr");

      try {
        await build({
          configFile: false,
          root,
          resolve: config.resolve,
          plugins: [react(), blogContent()],
          build: {
            ssr: "src/entry-server.tsx",
            outDir: ssrOutDir,
            emptyOutDir: true,
          },
          logLevel: "warn",
        });

        const entryModulePath = pathToFileURL(
          path.join(ssrOutDir, "entry-server.js"),
        ).href;
        const { renderRoute } = (await import(entryModulePath)) as {
          renderRoute: (url: string) => {
            appHtml: string;
            head: CollectedHead | null;
          };
        };

        const routesToRender: { url: string; file: string }[] = [
          { url: "/", file: "index.html" },
          {
            url: "/solutions/data-centers",
            file: "solutions/data-centers.html",
          },
          { url: "/solutions/commercial", file: "solutions/commercial.html" },
          { url: "/solutions/pharma", file: "solutions/pharma.html" },
          { url: "/products", file: "products.html" },
          { url: "/calculate", file: "calculate.html" },
          { url: "/demo", file: "demo.html" },
          { url: "/contact", file: "contact.html" },
          { url: "/privacy", file: "privacy.html" },
          { url: "/blog", file: "blog.html" },
          ...posts.map((post) => ({
            url: `/blog/${post.slug}`,
            file: `blog/${post.slug}.html`,
          })),
          { url: "/investors", file: "investors.html" },
          { url: "/product-deck-dc", file: "product-deck-dc.html" },
          { url: "/404", file: "404.html" },
        ];

        for (const route of routesToRender) {
          const { appHtml, head } = renderRoute(route.url);
          const html = applyHead(template, head, appHtml);
          const targetPath = path.join(outDir, route.file);
          fs.mkdirSync(path.dirname(targetPath), { recursive: true });
          fs.writeFileSync(targetPath, html);
        }

        const today = new Date().toISOString().slice(0, 10);
        const latestBlogMod = posts.reduce((latest, post) => {
          const fileMod = gitLastMod(
            root,
            [`src/content/blog/${post.slug}.md`],
            today,
          );
          const declared = post.updated ?? post.date;
          const postMod = fileMod > declared ? fileMod : declared;
          return postMod > latest ? postMod : latest;
        }, posts[0]?.updated ?? posts[0]?.date ?? today);

        const sitemapEntries: {
          loc: string;
          lastmod: string;
          changefreq: string;
          priority: string;
        }[] = [
          {
            loc: "/",
            lastmod: gitLastMod(
              root,
              ["src/pages/Index.tsx", "src/components/site/sections.tsx"],
              today,
            ),
            changefreq: "weekly",
            priority: "1.0",
          },
          {
            loc: "/solutions/data-centers",
            lastmod: gitLastMod(
              root,
              [
                "src/pages/Solutions.tsx",
                "src/components/solutions/DataCentersPanel.tsx",
              ],
              today,
            ),
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            loc: "/solutions/commercial",
            lastmod: gitLastMod(
              root,
              [
                "src/pages/Solutions.tsx",
                "src/components/solutions/CommercialPanel.tsx",
              ],
              today,
            ),
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            loc: "/solutions/pharma",
            lastmod: gitLastMod(
              root,
              [
                "src/pages/Solutions.tsx",
                "src/components/solutions/PharmaPanel.tsx",
              ],
              today,
            ),
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            loc: "/products",
            lastmod: gitLastMod(
              root,
              ["src/pages/Products.tsx", "src/content/catalog.ts"],
              today,
            ),
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            loc: "/demo",
            lastmod: gitLastMod(root, ["src/pages/Demo.tsx"], today),
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            loc: "/calculate",
            lastmod: gitLastMod(root, ["src/pages/Calculate.tsx"], today),
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            loc: "/contact",
            lastmod: gitLastMod(
              root,
              [
                "src/pages/Contact.tsx",
                "src/components/site/ContactSection.tsx",
                "src/content/contact.ts",
              ],
              today,
            ),
            changefreq: "yearly",
            priority: "0.7",
          },
          {
            loc: "/privacy",
            lastmod: gitLastMod(root, ["src/pages/Privacy.tsx"], today),
            changefreq: "yearly",
            priority: "0.3",
          },
          {
            loc: "/blog",
            lastmod: latestBlogMod,
            changefreq: "weekly",
            priority: "0.8",
          },
          ...posts.map((post) => {
            const fileMod = gitLastMod(
              root,
              [`src/content/blog/${post.slug}.md`],
              today,
            );
            const declared = post.updated ?? post.date;
            return {
              loc: `/blog/${post.slug}`,
              lastmod: fileMod > declared ? fileMod : declared,
              changefreq: "monthly",
              priority: "0.7",
            };
          }),
        ];

        const sitemapXml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...sitemapEntries.map(
            (entry) =>
              `  <url>\n` +
              `    <loc>${SITE_URL}${entry.loc}</loc>\n` +
              `    <lastmod>${entry.lastmod}</lastmod>\n` +
              `    <changefreq>${entry.changefreq}</changefreq>\n` +
              `    <priority>${entry.priority}</priority>\n` +
              `  </url>`,
          ),
          "</urlset>\n",
        ].join("\n");

        fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemapXml);
      } finally {
        fs.rmSync(ssrOutDir, { recursive: true, force: true });
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), blogContent(), prerenderSite()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
