// Gera o HTML estático de cada página depois do `vite build`.
//
// Por quê: o site é uma SPA em React. Sem isto, o servidor entrega uma página
// vazia (<div id="root"></div>) com o mesmo título para todas as URLs. O Google
// até executa o JavaScript, mas os robôs das IAs (ChatGPT, Claude, Perplexity…)
// em geral não — e não veriam nada das coleções.
//
// Saída em build/: index.html, colecoes.html, colecoes/<slug>.html, …
// (o firebase.json usa cleanUrls, então /colecoes/ternos serve colecoes/ternos.html),
// além de sitemap.xml e llms.txt.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "build");
const ssrEntry = pathToFileURL(path.join(root, "build-ssr", "entry-server.js")).href;

const {
  render,
  getPageMeta,
  getPageSchema,
  buildLlmsTxt,
  PRERENDER_PATHS,
  INDEXABLE_PATHS,
  absoluteUrl,
  OG_IMAGE,
} = await import(ssrEntry);

const escapeAttr = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeText = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const buildHead = (pagePath) => {
  const { title, description, noindex } = getPageMeta(pagePath);
  const url = absoluteUrl(pagePath);
  const image = absoluteUrl(OG_IMAGE);
  const tags = [
    `<title data-seo>${escapeText(title)}</title>`,
    `<meta data-seo name="description" content="${escapeAttr(description)}" />`,
    `<meta data-seo name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<link data-seo rel="canonical" href="${url}" />`,
    `<meta data-seo property="og:title" content="${escapeAttr(title)}" />`,
    `<meta data-seo property="og:description" content="${escapeAttr(description)}" />`,
    `<meta data-seo property="og:url" content="${url}" />`,
    `<meta data-seo property="og:image" content="${image}" />`,
    `<meta data-seo name="twitter:image" content="${image}" />`,
    ...getPageSchema(pagePath).map(
      (schema) => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
    ),
  ];
  return tags.map((tag) => `    ${tag}`).join("\n");
};

// O <Seo> (Helmet) gera <title>/<meta>/<link> no começo do HTML renderizado;
// eles já estão no <head>, então saem do corpo.
const stripHoistedTags = (html) => {
  let out = html;
  const leading = /^(<title>[\s\S]*?<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)/;
  while (leading.test(out)) out = out.replace(leading, "");
  return out;
};

const template = await fs.readFile(path.join(dist, "index.html"), "utf8");
const SEO_BLOCK = /[ \t]*<!--seo:start[\s\S]*?<!--seo:end-->/;
if (!SEO_BLOCK.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html sem o bloco <!--seo:start--> ou sem <div id=\"root\"></div>");
}

for (const pagePath of PRERENDER_PATHS) {
  const appHtml = stripHoistedTags(await render(pagePath));
  const html = template
    .replace(SEO_BLOCK, buildHead(pagePath))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const file = pagePath === "/" ? "index.html" : `${pagePath.slice(1)}.html`;
  await fs.mkdir(path.dirname(path.join(dist, file)), { recursive: true });
  await fs.writeFile(path.join(dist, file), html);
  console.log(`  ✓ ${pagePath} → ${file}`);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${INDEXABLE_PATHS.map(
  (pagePath) => `  <url><loc>${absoluteUrl(pagePath)}</loc><lastmod>${today}</lastmod></url>`
).join("\n")}
</urlset>
`;
await fs.writeFile(path.join(dist, "sitemap.xml"), sitemap);
await fs.writeFile(path.join(dist, "llms.txt"), buildLlmsTxt());

const robots = `# Todos os buscadores e assistentes de IA são bem-vindos.
User-agent: *
Allow: /
Disallow: /minha-selecao

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
await fs.writeFile(path.join(dist, "robots.txt"), robots);

await fs.rm(path.join(root, "build-ssr"), { recursive: true, force: true });
console.log("  ✓ sitemap.xml, llms.txt e robots.txt");
