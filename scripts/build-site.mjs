/** Builds the docs site, then writes every page as real HTML. */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const OUT = "dist-site";
const SERVER = "node_modules/.site-server";

// Neither build reads what the other writes.
await Promise.all([
  build({ logLevel: "warn", build: { manifest: true } }),
  build({
    logLevel: "warn",
    build: {
      ssr: "site/entry-server.tsx",
      outDir: SERVER,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "[name].mjs", chunkFileNames: "chunks/[name]-[hash].mjs" } },
    },
  }),
]);

const { GROUPS, HOME, MISSING, ROUTES, SITE, componentPath, render } = await import(pathToFileURL(`${SERVER}/entry-server.mjs`));
const template = await readFile(`${OUT}/index.html`, "utf8");
const manifest = JSON.parse(await readFile(`${OUT}/.vite/manifest.json`, "utf8"));
const { version } = JSON.parse(await readFile("package.json", "utf8"));

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
const plain = (s) => s.replace(/`/g, "");

function head(route) {
  const missing = route === MISSING;
  const url = SITE + route.path;
  const title = route === HOME ? route.title : `${route.title} | Devign`;
  const about = plain(route.about);
  const component = route.path.startsWith("/components/");
  const description = component ? `${about} Live examples, code, props and keyboard support for the Devign React ${route.title.toLowerCase()}.` : about;
  const tags = [`<title>${escape(title)}</title>`, `<meta name="description" content="${escape(description)}" />`];
  if (missing) return [...tags, '<meta name="robots" content="noindex" />'].join("\n    ");
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
  );
  if (route === HOME) {
    tags.push(
      jsonLd({
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: "Devign",
        description,
        url,
        version,
        codeRepository: "https://github.com/SodiqOgundairo/Devign",
        programmingLanguage: "TypeScript",
        license: "https://opensource.org/licenses/MIT",
        author: { "@type": "Person", name: "Yemi Ogundairo", url: "https://github.com/SodiqOgundairo" },
      }),
    );
  } else if (component) {
    tags.push(
      jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Devign", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: route.title, item: url },
        ],
      }),
    );
  }
  return tags.join("\n    ");
}

/** The page's own chunks, asked for early so it does not wait in steps. */
function preloads(loaded, already) {
  const files = new Set();
  const walk = (key) => {
    const entry = manifest[key];
    if (!entry || files.has(entry.file)) return;
    files.add(entry.file);
    entry.imports?.forEach(walk);
  };
  if (loaded.kind === "builder") walk("site/pages/builder.tsx");
  if (loaded.kind === "component") {
    for (const example of loaded.page.examples) {
      const file = `site/examples/${loaded.page.slug}/${example.id}.tsx`;
      walk(file);
      walk(`${file}?code`);
    }
    for (const f of loaded.page.files) walk(`src/components/${f}.tsx?props`);
  }
  return [...files].filter((f) => !already.includes(f)).map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`).join("");
}

for (const route of [...ROUTES, MISSING]) {
  const { html, loaded } = await render(route);
  if (html.length < 2000 || !/<h1[ >]/.test(html)) throw new Error(`${route.path} came out empty`);
  const page = template
    .replace("<!--head-->", () => head(route) + preloads(loaded, template))
    .replace("<!--app-->", () => html);
  if (page.includes("<!--head-->") || !page.includes(html)) throw new Error("index.html has lost its placeholders");
  const file = route === HOME ? `${OUT}/index.html` : `${OUT}${route.path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}

const urls = ROUTES.map((r) => `  <url><loc>${SITE}${r.path}</loc></url>`).join("\n");
await writeFile(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// The list of pages is added to the hand-written part, so it is always complete.
const pages = GROUPS.map((g) => `### ${g.title}\n\n${g.pages.map((p) => `- [${p.title}](${SITE}${componentPath(p.slug)}): ${plain(p.about)}`).join("\n")}`).join("\n\n");
await writeFile(`${OUT}/llms.txt`, `${(await readFile("public/llms.txt", "utf8")).trimEnd()}\n\n## Pages\n\n${pages}\n`);

await rm(`${OUT}/.vite`, { recursive: true });
await rm(SERVER, { recursive: true });
console.log(`${ROUTES.length} pages written to ${OUT}`);
