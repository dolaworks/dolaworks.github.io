import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, I18N } from '../src/data/site.mjs';
import { TOOLS } from '../src/data/tools.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import { renderHomePage } from '../src/templates/home.mjs';
import { renderToolDetailPage } from '../src/templates/tool-detail.mjs';
import {
  renderRootRedirectPage,
  renderPrivacyPage,
  render404Page
} from '../src/templates/pages.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

function writeOutput(relPath, html) {
  const fullPath = resolve(rootDir, relPath);
  mkdirSync(dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, html, 'utf8');
  console.log(`Generated ${relPath}`);
}

// 1. Root language auto-redirect page
writeOutput('index.html', renderRootRedirectPage());

// 2. Standalone privacy policy & 404 fallback
writeOutput('privacy/index.html', renderPrivacyPage());
writeOutput('404.html', render404Page());

// 3. Localized home pages & tool detail pages
for (const { code: lang } of SITE.languages) {
  const t = I18N[lang];
  const homeHtml = renderLayout({
    lang,
    title: t.meta.title,
    description: t.meta.description,
    routeSuffix: '/',
    canonicalPath: `/${lang}/`,
    bodyHtml: renderHomePage(lang)
  });
  writeOutput(`${lang}/index.html`, homeHtml);

  for (const tool of TOOLS) {
    const loc = tool.locales[lang] || tool.locales.en;
    const detailHtml = renderLayout({
      lang,
      title: `${loc.name} — ${SITE.brand}`,
      description: loc.metaDescription,
      routeSuffix: `/tools/${tool.slug}/`,
      canonicalPath: `/${lang}/tools/${tool.slug}/`,
      bodyHtml: renderToolDetailPage(tool, lang)
    });
    writeOutput(`${lang}/tools/${tool.slug}/index.html`, detailHtml);
  }
}

// 4. Generate sitemap.xml and robots.txt for Google Search Console
const today = new Date().toISOString().slice(0, 10);
const urls = [
  ...SITE.languages.map((l) => `${SITE.siteUrl}/${l.code}/`),
  ...SITE.languages.flatMap((l) =>
    TOOLS.map((tool) => `${SITE.siteUrl}/${l.code}/tools/${tool.slug}/`)
  ),
  `${SITE.siteUrl}/privacy/`
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
writeOutput('sitemap.xml', sitemapXml);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE.siteUrl}/sitemap.xml
`;
writeOutput('robots.txt', robotsTxt);
