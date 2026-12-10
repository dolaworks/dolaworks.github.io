import { SITE, I18N } from '../data/site.mjs';
import { escapeHtml, renderAnalyticsHead, renderAnalyticsBody } from './layout.mjs';
import { BELL_LOGO_SVG, ANYWHERE_DOOR_SVG } from './icons.mjs';

const FAVICON_LINKS = `  <link rel="icon" href="/favicon.ico" sizes="32x32 48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/favicon-48.png" />
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/favicon-96.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon-192.png" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`;

export function renderRootRedirectPage() {
  const hreflangs = SITE.languages
    .map(
      (l) =>
        `  <link rel="alternate" hreflang="${l.htmlLang}" href="${SITE.siteUrl}/${l.code}/" />`
    )
    .join('\n');

  const fallbackLinks = SITE.languages
    .map(
      (l) =>
        `<a class="btn btn-ghost" href="/${l.code}/" data-set-lang="${l.code}">${l.label}</a>`
    )
    .join('\n        ');

  const ogImageUrl = `${SITE.siteUrl}/assets/og-cover.png`;
  const title = I18N.en.meta.title;
  const description = I18N.en.meta.description;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="google-site-verification" content="d7sdXX2JU3t0wrwNuBo6hPqeR_WyFYBh4xTHKMk0mXs" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${SITE.siteUrl}/en/" />
${hreflangs}
  <link rel="alternate" hreflang="x-default" href="${SITE.siteUrl}/en/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE.brand}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${SITE.siteUrl}/" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${ogImageUrl}" />
${FAVICON_LINKS}
  <link rel="stylesheet" href="/assets/styles.css" />
  <noscript>
    <meta http-equiv="refresh" content="0; url=/en/" />
  </noscript>
  <script>
    (function () {
      var supported = ['en', 'zh', 'ja'];
      var target = '';
      try {
        var saved = localStorage.getItem('dw_lang');
        if (saved && supported.indexOf(saved) !== -1) {
          target = saved;
        }
      } catch (e) {}

      if (!target) {
        var langs = (navigator.languages && navigator.languages.length)
          ? navigator.languages
          : [navigator.language || 'en'];
        for (var i = 0; i < langs.length; i++) {
          var code = String(langs[i] || '').toLowerCase();
          if (code.indexOf('zh') === 0) {
            target = 'zh';
            break;
          }
          if (code.indexOf('ja') === 0) {
            target = 'ja';
            break;
          }
          if (code.indexOf('en') === 0) {
            target = 'en';
            break;
          }
        }
      }
      if (!target) target = 'en';
      window.location.replace('/' + target + '/');
    })();
  </script>
</head>
<body>
  <main class="section">
    <div class="container" style="max-width: 640px; padding-top: 60px;">
      <div class="privacy-box">
        <p class="mono" style="color: var(--dw-blue-dark); font-weight: 700; margin: 0 0 8px;">DOLAWORKS // LANGUAGE_SELECT</p>
        <h1 style="margin: 0 0 12px; font-size: 24px;">Redirecting to DolaWorks…</h1>
        <p>Select your preferred language if automatic redirect does not start:</p>
        <div class="cta-row" style="margin-top: 18px;">
          ${fallbackLinks}
        </div>
      </div>
    </div>
  </main>
  <script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

export function renderPrivacyPage() {
  const ogImageUrl = `${SITE.siteUrl}/assets/og-cover.png`;
  const title = `Privacy Policy — ${SITE.brand}`;
  const description = I18N.en.meta.description;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${renderAnalyticsHead()}
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${SITE.siteUrl}/privacy/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE.brand}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${SITE.siteUrl}/privacy/" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${ogImageUrl}" />
${FAVICON_LINKS}
  <link rel="stylesheet" href="/assets/styles.css" />
</head>
<body>
${renderAnalyticsBody()}
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        ${BELL_LOGO_SVG}
        <span class="brand-text">
          <span class="brand-name">${SITE.brand}</span>
          <span class="brand-sub">${SITE.subBrand}</span>
        </span>
      </a>
      <div class="lang-switcher">
        <a class="lang-btn" href="/en/" data-set-lang="en">EN</a>
        <a class="lang-btn" href="/zh/" data-set-lang="zh">中文</a>
        <a class="lang-btn" href="/ja/" data-set-lang="ja">日本語</a>
      </div>
    </div>
  </header>

  <main class="section">
    <div class="container" style="max-width: 780px; display: grid; gap: 20px;">
      <div class="privacy-box">
        <h1>${escapeHtml(I18N.en.privacySection.title)}</h1>
        <p>${escapeHtml(I18N.en.privacySection.p1)}</p>
        <p>${escapeHtml(I18N.en.privacySection.p2)}</p>
        <p>${escapeHtml(I18N.en.privacySection.p3)}</p>
      </div>
      <div class="privacy-box">
        <h2>${escapeHtml(I18N.zh.privacySection.title)}</h2>
        <p>${escapeHtml(I18N.zh.privacySection.p1)}</p>
        <p>${escapeHtml(I18N.zh.privacySection.p2)}</p>
        <p>${escapeHtml(I18N.zh.privacySection.p3)}</p>
      </div>
      <div class="privacy-box">
        <h2>${escapeHtml(I18N.ja.privacySection.title)}</h2>
        <p>${escapeHtml(I18N.ja.privacySection.p1)}</p>
        <p>${escapeHtml(I18N.ja.privacySection.p2)}</p>
        <p>${escapeHtml(I18N.ja.privacySection.p3)}</p>
      </div>
    </div>
  </main>
  <script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

export function render404Page() {
  const t = I18N.en;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${renderAnalyticsHead()}
  <title>404 — ${SITE.brand}</title>
${FAVICON_LINKS}
  <link rel="stylesheet" href="/assets/styles.css" />
</head>
<body>
${renderAnalyticsBody()}
  <main class="section">
    <div class="container" style="max-width: 640px; padding-top: 72px;">
      <div class="privacy-box privacy-box-pink">
        <div class="privacy-box-head">
          ${ANYWHERE_DOOR_SVG}
          <span class="badge badge-pink">${escapeHtml(t.notFound.code)}</span>
        </div>
        <h1 style="margin: 8px 0 10px; font-size: 28px;">${escapeHtml(t.notFound.title)}</h1>
        <p>${escapeHtml(t.notFound.desc)}</p>
        <div class="cta-row" style="margin-top: 20px;">
          <a class="btn btn-primary" href="/en/" data-set-lang="en">${ANYWHERE_DOOR_SVG}<span>EN</span></a>
          <a class="btn btn-ghost" href="/zh/" data-set-lang="zh">${ANYWHERE_DOOR_SVG}<span>中文</span></a>
          <a class="btn btn-ghost" href="/ja/" data-set-lang="ja">${ANYWHERE_DOOR_SVG}<span>日本語</span></a>
        </div>
      </div>
    </div>
  </main>
  <script src="/assets/app.js" defer></script>
</body>
</html>
`;
}
