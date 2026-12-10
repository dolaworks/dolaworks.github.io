import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, I18N } from '../data/site.mjs';
import { GITHUB_ICON, BELL_LOGO_SVG, COPTER_SVG } from './icons.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = resolve(__dirname, '../../assets');

function assetHash(filename) {
  const buf = readFileSync(resolve(assetsDir, filename));
  return createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

const ASSET_VERSIONS = {
  css: assetHash('styles.css'),
  js: assetHash('app.js'),
  favicon: assetHash('favicon.svg'),
  faviconPng: assetHash('favicon-192.png')
};

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function serializeJsonLd(data) {
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}

export function renderAnalyticsHead() {
  if (!SITE.gtmId) return '';
  return `  <!-- Google Tag Manager -->
  <link rel="preconnect" href="https://www.googletagmanager.com" />
  <script>
    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s),
        dl = l !== 'dataLayer' ? '&l=' + l : '';
      j.async = true;
      j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
      f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', '${SITE.gtmId}');
  </script>
  <!-- End Google Tag Manager -->`;
}

export function renderAnalyticsBody() {
  if (!SITE.gtmId) return '';
  return `  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${SITE.gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->`;
}

export function renderLayout({
  lang,
  title,
  description,
  routeSuffix,
  canonicalPath,
  bodyHtml,
  jsonLd = []
}) {
  const t = I18N[lang] || I18N.en;
  const langMeta = SITE.languages.find((l) => l.code === lang) || SITE.languages[0];
  const ogImageUrl = `${SITE.siteUrl}/assets/og-cover.png`;
  const jsonLdList = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
  const jsonLdScripts = jsonLdList
    .map((item) => `  <script type="application/ld+json">\n${serializeJsonLd(item)}\n  </script>`)
    .join('\n');

  const hreflangs = SITE.languages
    .map(
      (l) =>
        `  <link rel="alternate" hreflang="${l.htmlLang}" href="${SITE.siteUrl}/${l.code}${routeSuffix}" />`
    )
    .join('\n');

  const langSwitcher = SITE.languages
    .map((l) => {
      const activeClass = l.code === lang ? ' is-active' : '';
      return `<a class="lang-btn${activeClass}" href="/${l.code}${routeSuffix}" data-set-lang="${l.code}" hreflang="${l.htmlLang}">${l.label}</a>`;
    })
    .join('');

  const footerLangLinks = SITE.languages
    .map(
      (l) =>
        `<a href="/${l.code}${routeSuffix}" data-set-lang="${l.code}" hreflang="${l.htmlLang}">${l.label}</a>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${langMeta.htmlLang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${renderAnalyticsHead()}
  <meta name="google-site-verification" content="d7sdXX2JU3t0wrwNuBo6hPqeR_WyFYBh4xTHKMk0mXs" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${SITE.siteUrl}${canonicalPath}" />
${hreflangs}
  <link rel="alternate" hreflang="x-default" href="${SITE.siteUrl}/en${routeSuffix}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE.brand}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${SITE.siteUrl}${canonicalPath}" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:alt" content="${escapeHtml(title)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${ogImageUrl}" />
  <link rel="icon" href="/favicon.ico" sizes="32x32 48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png?v=${ASSET_VERSIONS.faviconPng}" />
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/favicon-48.png?v=${ASSET_VERSIONS.faviconPng}" />
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/favicon-96.png?v=${ASSET_VERSIONS.faviconPng}" />
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon-192.png?v=${ASSET_VERSIONS.faviconPng}" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg?v=${ASSET_VERSIONS.favicon}" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="stylesheet" href="/assets/styles.css?v=${ASSET_VERSIONS.css}" />${jsonLdScripts ? `\n${jsonLdScripts}` : ''}
</head>
<body id="top">
${renderAnalyticsBody()}
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/${lang}/">
        ${BELL_LOGO_SVG}
        <span class="brand-text">
          <span class="brand-name">${SITE.brand}</span>
          <span class="brand-sub">${SITE.subBrand}</span>
        </span>
      </a>
      <div class="header-actions">
        <nav class="nav-links" aria-label="Primary">
          <a class="nav-link" href="/${lang}/#tools">${escapeHtml(t.nav.tools)}</a>
          <a class="nav-link" href="/${lang}/#principles">${escapeHtml(t.nav.principles)}</a>
          <a class="nav-link" href="/${lang}/#privacy">${escapeHtml(t.nav.privacy)}</a>
        </nav>
        <a class="icon-link" href="${SITE.githubOrgUrl}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t.nav.githubLabel)}" title="${escapeHtml(t.nav.githubLabel)}">
          ${GITHUB_ICON}
        </a>
        <div class="lang-switcher" role="navigation" aria-label="Language">
          ${langSwitcher}
        </div>
      </div>
    </div>
  </header>

  <main>
${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>${escapeHtml(t.footer.tagline)}</div>
      <div class="footer-links">
        <a href="/privacy/">${escapeHtml(t.footer.privacyLink)}</a>
        <a href="${SITE.githubOrgUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.footer.githubLink)} ↗</a>
        ${footerLangLinks}
      </div>
    </div>
  </footer>

  <button
    type="button"
    class="copter-top-btn"
    data-scroll-top="true"
    aria-label="${escapeHtml(t.footer.backToTop)}"
    title="${escapeHtml(t.footer.backToTop)}"
  >
    ${COPTER_SVG}
  </button>

  <script src="/assets/app.js?v=${ASSET_VERSIONS.js}" defer></script>
</body>
</html>
`;
}
