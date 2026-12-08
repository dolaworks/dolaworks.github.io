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
const ogImageUrl = `${SITE.siteUrl}/assets/og-cover.png`;

function buildHomeJsonLd(langMeta, t) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE.brand,
      url: `${SITE.siteUrl}/`,
      logo: ogImageUrl,
      sameAs: [SITE.githubOrgUrl],
      description: t.meta.description
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.brand,
      url: `${SITE.siteUrl}/${langMeta.code}/`,
      inLanguage: langMeta.htmlLang,
      description: t.meta.description,
      publisher: {
        '@type': 'Organization',
        name: SITE.brand,
        url: `${SITE.siteUrl}/`
      }
    }
  ];
}

function buildToolJsonLd(tool, langMeta, loc) {
  const softwareApp = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: loc.name,
    description: loc.metaDescription,
    url: `${SITE.siteUrl}/${langMeta.code}/tools/${tool.slug}/`,
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome, Edge, Arc, Brave (Chromium MV3)',
    softwareVersion: String(tool.version || '').replace(/^v/i, ''),
    inLanguage: langMeta.htmlLang,
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    downloadUrl: tool.releaseUrl,
    codeRepository: tool.sourceUrl,
    image: ogImageUrl,
    publisher: {
      '@type': 'Organization',
      name: SITE.brand,
      url: `${SITE.siteUrl}/`
    }
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: langMeta.htmlLang,
    mainEntity: (loc.faq || []).map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  return [softwareApp, faqPage];
}

for (const langMeta of SITE.languages) {
  const lang = langMeta.code;
  const t = I18N[lang];
  const homeHtml = renderLayout({
    lang,
    title: t.meta.title,
    description: t.meta.description,
    routeSuffix: '/',
    canonicalPath: `/${lang}/`,
    bodyHtml: renderHomePage(lang),
    jsonLd: buildHomeJsonLd(langMeta, t)
  });
  writeOutput(`${lang}/index.html`, homeHtml);

  for (const tool of TOOLS) {
    const loc = tool.locales[lang] || tool.locales.en;
    const detailHtml = renderLayout({
      lang,
      title: loc.metaTitle || `${loc.name} — ${SITE.brand}`,
      description: loc.metaDescription,
      routeSuffix: `/tools/${tool.slug}/`,
      canonicalPath: `/${lang}/tools/${tool.slug}/`,
      bodyHtml: renderToolDetailPage(tool, lang),
      jsonLd: buildToolJsonLd(tool, langMeta, loc)
    });
    writeOutput(`${lang}/tools/${tool.slug}/index.html`, detailHtml);
  }
}

// 4. Generate multilingual sitemap.xml (with xhtml:link hreflang alternates) and robots.txt
const today = new Date().toISOString().slice(0, 10);

function renderAlternates(routeSuffix) {
  const links = SITE.languages.map(
    (l) =>
      `    <xhtml:link rel="alternate" hreflang="${l.htmlLang}" href="${SITE.siteUrl}/${l.code}${routeSuffix}" />`
  );
  links.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.siteUrl}/en${routeSuffix}" />`
  );
  return links.join('\n');
}

const sitemapEntries = [
  ...SITE.languages.map((l) => ({
    loc: `${SITE.siteUrl}/${l.code}/`,
    routeSuffix: '/'
  })),
  ...SITE.languages.flatMap((l) =>
    TOOLS.map((tool) => ({
      loc: `${SITE.siteUrl}/${l.code}/tools/${tool.slug}/`,
      routeSuffix: `/tools/${tool.slug}/`
    }))
  ),
  {
    loc: `${SITE.siteUrl}/privacy/`,
    routeSuffix: null
  }
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries
  .map((entry) => {
    const alternates = entry.routeSuffix ? `\n${renderAlternates(entry.routeSuffix)}` : '';
    return `  <url>
    <loc>${entry.loc}</loc>${alternates}
    <lastmod>${today}</lastmod>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
writeOutput('sitemap.xml', sitemapXml);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE.siteUrl}/sitemap.xml
`;
writeOutput('robots.txt', robotsTxt);
