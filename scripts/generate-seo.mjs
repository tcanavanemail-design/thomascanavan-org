import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  canonicalUrl,
  renderSeoHead,
  seoPages,
} from "../src/data/seo.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const templatePath = path.join(distDir, "index.html");
const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;

function applySeo(html, page) {
  if (!SEO_BLOCK.test(html)) {
    throw new Error("dist/index.html is missing the seo:start/seo:end markers");
  }
  return html.replace(
    SEO_BLOCK,
    `<!-- seo:start -->\n${renderSeoHead(page)}\n    <!-- seo:end -->`,
  );
}

function sitemapXml(lastmod) {
  const urls = seoPages
    .map(
      (page) => `  <url>
    <loc>${canonicalUrl(page.path)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const template = await readFile(templatePath, "utf8");
const lastmod = new Date().toISOString().slice(0, 10);

for (const page of seoPages) {
  const outputPath = path.join(distDir, page.outFile);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, applySeo(template, page));
  console.log(`Wrote ${page.outFile} (${canonicalUrl(page.path)})`);
}

await writeFile(path.join(distDir, "sitemap.xml"), sitemapXml(lastmod));
console.log("Wrote sitemap.xml");
