/**
 * Vite plugin for the docs site. Everything shown comes from the real files:
 *
 *   button/basic.tsx?code        the example's own source, highlighted
 *   src/components/button.tsx?props   its props, read from the types
 *   docs/THEMING.md?doc          a guide, as HTML with its headings
 */
import { readFile } from "node:fs/promises";
import { Marked } from "marked";
import { createCssVariablesTheme, createHighlighter } from "shiki";
import { readProps, resetProps } from "./read-props.mjs";

let highlighter;
async function highlight(code, lang) {
  highlighter ??= createHighlighter({
    themes: [createCssVariablesTheme({ name: "devign", variablePrefix: "--code-" })],
    langs: ["tsx", "ts", "css", "bash", "diff", "html"],
  });
  const h = await highlighter;
  const known = h.getLoadedLanguages().includes(lang) ? lang : "text";
  return h.codeToHtml(code.trimEnd(), { lang: known, theme: "devign", tabindex: false });
}

const slug = (text) => text.toLowerCase().replace(/<[^>]+>|&\w+;/g, "").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");

const COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/></svg>';

async function renderDoc(source) {
  const headings = [];
  let blocks = 0;
  let tables = 0;
  const marked = new Marked({
    async: true,
    async walkTokens(token) {
      if (token.type === "code") token.html = await highlight(token.text, token.lang || "text");
    },
    renderer: {
      code: (token) => `<div class="doc-code"><div class="doc-scroll" tabindex="0" role="region" aria-label="Code ${++blocks}">${token.html}</div><button type="button" class="doc-copy" aria-label="Copy code ${blocks}">${COPY}</button></div>`,
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const id = slug(html);
        if (depth === 2) headings.push({ id, title: html.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${html}</h${depth}>`;
      },
      table(token) {
        const row = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join("")}</tr>`;
        return `<div class="doc-table" tabindex="0" role="region" aria-label="Table: ${token.header.map((c) => c.text.replace(/[`"*]/g, "")).join(", ")}, ${++tables}"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows.map((r) => row(r, "td")).join("")}</tbody></table></div>`;
      },
    },
  });
  // The page has its own title.
  const html = await marked.parse(source.replace(/^# .+\n/, ""));
  return { html, headings };
}

export function docsPlugin() {
  return {
    name: "devign-docs",
    enforce: "pre",
    watchChange: resetProps,
    async load(id) {
      const [file, query] = id.split("?");
      if (!["code", "props", "doc"].includes(query)) return null;
      this.addWatchFile(file);
      const out = (value) => ({ code: `export default ${JSON.stringify(value)}`, moduleType: "js", map: null });
      if (query === "props") return out(readProps(file));
      const source = await readFile(file, "utf8");
      if (query === "doc") return out(await renderDoc(source));
      return out({ code: source.trimEnd(), html: await highlight(source, "tsx") });
    },
  };
}
