// Pré-renderização (padrão Claryon): roda depois do build do cliente e do build SSR.
// Grava dist/<rota>/index.html com o <head> da rota e o HTML do app, mais 404.html, sitemap.xml, robots.txt e llms.txt.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render, getRoutes, renderHead, hreflangs, buildLlms, NOT_FOUND_ROUTE, SITE_URL, HTML_LANG } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);

const template = await readFile(join(dist, "index.html"), "utf8");
const SEO_BLOCK = /<!--seo:start[\s\S]*?<!--seo:end-->/;
const ROOT_EMPTY = '<div id="root"></div>';
const HTML_TAG = '<html lang="pt-BR">';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_EMPTY) || !template.includes(HTML_TAG)) {
  throw new Error('index.html sem marcadores de SEO, sem #root vazio ou sem <html lang="pt-BR">');
}

// Google Search Console: só é preciso se a propriedade for "Prefixo do URL" com verificação por meta tag.
// Na Vercel, crie GOOGLE_SITE_VERIFICATION com o código que o Search Console mostrar (só o valor de content="...").
const gsc = (process.env.GOOGLE_SITE_VERIFICATION || "").trim().replace(/[^\w-]/g, "");
const verification = gsc ? `\n  <meta name="google-site-verification" content="${gsc}" />` : "";

const page = (route, html, attrs = "") =>
  template
    .replace(HTML_TAG, `<html lang="${HTML_LANG[route.lang]}">`)
    .replace(SEO_BLOCK, renderHead(route) + verification)
    .replace(ROOT_EMPTY, `<div id="root"${attrs}>${html}</div>`);

const routes = getRoutes();
for (const route of routes) {
  const file = join(dist, route.path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(route, render(route.path)));
}
await writeFile(join(dist, "404.html"), page(NOT_FOUND_ROUTE, render("/404"), ' data-page="404"'));

const indexable = routes.filter((r) => !r.noindex && r.sitemap);
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable
  .map((r) => [
    "  <url>",
    `    <loc>${SITE_URL}${r.path}</loc>`,
    ...hreflangs(r).map((h) => `    <xhtml:link rel="alternate" hreflang="${h.lang}" href="${h.href}" />`),
    `    <lastmod>${r.sitemap.lastmod}</lastmod>`,
    `    <changefreq>${r.sitemap.changefreq}</changefreq>`,
    `    <priority>${r.sitemap.priority.toFixed(1)}</priority>`,
    "  </url>",
  ].join("\n"))
  .join("\n")}
</urlset>
`,
);

// Preview da Vercel (VERCEL_ENV=preview) não deve ser indexado: robots bloqueia tudo fora de produção.
const isProd = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
const bots = [
  "# Buscadores", "Googlebot", "Bingbot",
  "# Redes sociais", "facebookexternalhit", "Twitterbot", "WhatsApp",
  "# OpenAI / ChatGPT", "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "# Anthropic / Claude", "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "# Google Gemini", "Google-Extended",
  "# Perplexity", "PerplexityBot", "Perplexity-User",
  "# Apple", "Applebot", "Applebot-Extended",
  "# Outros", "Amazonbot", "Meta-ExternalAgent", "CCBot",
];
const robots = isProd
  ? `# robots.txt — Black Helmet Team (gerado por scripts/prerender.mjs)
# Liberado para buscadores e IAs generativas.
# Resumo para IAs: ${SITE_URL}/llms.txt
${bots.map((l) => (l.startsWith("#") ? `\n${l}` : `User-agent: ${l}\nAllow: /\n`)).join("\n")}

# Demais robôs
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
  : `# Ambiente de preview: não indexar.\nUser-agent: *\nDisallow: /\n`;
await writeFile(join(dist, "robots.txt"), robots);
await writeFile(join(dist, "llms.txt"), buildLlms());

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${routes.length} rotas + 404 · sitemap ${indexable.length} URLs · robots (${isProd ? "produção" : "preview"}) · llms.txt`);
