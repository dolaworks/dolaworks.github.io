import { SITE, I18N } from '../data/site.mjs';
import { escapeHtml } from './layout.mjs';
import { MINI_BELL_SVG, ANYWHERE_DOOR_SVG } from './icons.mjs';

export function renderToolDetailPage(tool, lang) {
  const t = I18N[lang];
  const loc = tool.locales[lang] || tool.locales.en;
  const idNum = tool.idNum || '01';

  const badgeToneClass = {
    amber: 'badge-gold',
    blue: 'badge-blue',
    pink: 'badge-pink',
    green: 'badge-green',
    red: 'badge-red',
    neutral: 'badge-neutral'
  };

  const featuresHtml = loc.features
    .map(
      (f) => `
        <article class="feature-card">
          <span class="badge ${badgeToneClass[f.badgeTone] || 'badge-neutral'}">${escapeHtml(f.badge)}</span>
          <h3>${escapeHtml(f.title)}</h3>
          <p>${escapeHtml(f.desc)}</p>
        </article>`
    )
    .join('\n');

  const stepsHtml = loc.installSteps
    .map(
      (s) => `
        <article class="step-card">
          <span class="step-num">${escapeHtml(s.num)}</span>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
        </article>`
    )
    .join('\n');

  const faqHtml = loc.faq
    .map(
      (item, idx) => `
        <details class="faq-item"${idx === 0 ? ' open' : ''}>
          <summary>${escapeHtml(item.q)}</summary>
          <div class="faq-answer">${escapeHtml(item.a)}</div>
        </details>`
    )
    .join('\n');

  return `
    <section class="detail-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/${lang}/">${SITE.brand}</a>
          <span>/</span>
          <a href="/${lang}/#tools">${escapeHtml(t.detail.breadcrumbTools)}</a>
          <span>/</span>
          <span>Gadget #${escapeHtml(idNum)} · ${escapeHtml(tool.slug)}</span>
        </nav>

        <div class="detail-hero-grid">
          <div class="fade-up">
            <div class="tool-badges">
              <span class="badge badge-gold">Gadget #${escapeHtml(idNum)}</span>
              <span class="badge badge-blue">${escapeHtml(tool.version)}</span>
              <span class="badge badge-neutral">${escapeHtml(tool.platform)}</span>
              <span class="badge badge-green">${escapeHtml(tool.license)}</span>
            </div>
            <h1 class="detail-title">${escapeHtml(loc.name)}</h1>
            <p class="detail-subtitle">${escapeHtml(loc.tagline)}</p>
            <div class="cta-row">
              <a class="btn btn-primary" href="${tool.releaseUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.detail.downloadCta)}</a>
              <a class="btn btn-ghost" href="#install">${escapeHtml(t.detail.installCta)}</a>
              <a class="btn btn-door" href="${tool.sourceUrl}" target="_blank" rel="noopener noreferrer">
                ${ANYWHERE_DOOR_SVG}
                <span>${escapeHtml(t.detail.sourceCta)}</span>
              </a>
            </div>
          </div>

          <div class="product-mockup fade-up" aria-label="Product interface preview">
            <div class="mockup-feed">
              <div class="mockup-row is-amber">
                <div class="mockup-user">
                  <div class="mockup-avatar" aria-hidden="true"></div>
                  <div>
                    <div class="mockup-handle">@example_creator</div>
                    <div class="mockup-meta">Followers 1,240 · Ratio 0.42</div>
                  </div>
                </div>
                <span class="badge badge-gold">${escapeHtml(loc.mockup.nonMutualBadge)}</span>
              </div>
              <div class="mockup-row">
                <div class="mockup-user">
                  <div class="mockup-avatar" aria-hidden="true"></div>
                  <div>
                    <div class="mockup-handle">@official_studio</div>
                    <div class="mockup-meta">Followers 48,900 · Ratio 124.0</div>
                  </div>
                </div>
                <span class="badge badge-green">${escapeHtml(loc.mockup.protectedBadge)}</span>
              </div>
            </div>

            <div class="mockup-float-panel">
              <div class="panel-head">
                <span>${escapeHtml(loc.mockup.panelTitle)}</span>
                <span class="badge badge-gold">${escapeHtml(loc.mockup.panelBadge)}</span>
              </div>
              <div class="panel-stats">
                <div class="panel-stat">
                  <strong>128</strong>
                  <span>${escapeHtml(loc.mockup.statScanned)}</span>
                </div>
                <div class="panel-stat">
                  <strong class="val-red">24</strong>
                  <span>${escapeHtml(loc.mockup.statMarked)}</span>
                </div>
                <div class="panel-stat">
                  <strong class="val-green">19</strong>
                  <span>${escapeHtml(loc.mockup.statProtected)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(t.detail.highlightsTitle)}</h2>
        </div>
        <div class="features-grid">
          ${featuresHtml}
        </div>
      </div>
    </section>

    <section id="install" class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(t.detail.installTitle)}</h2>
        </div>
        <div class="steps-grid">
          ${stepsHtml}
        </div>
        <div class="copy-bar">
          <div>
            <span class="copy-hint">${escapeHtml(t.detail.copyHintLabel)}</span>
            <code class="copy-code">chrome://extensions</code>
          </div>
          <button
            type="button"
            class="copy-btn"
            data-copy-text="chrome://extensions"
            data-default-label="${escapeHtml(t.detail.copyBtn)}"
            data-copied-label="${escapeHtml(t.detail.copiedBtn)}"
          >${escapeHtml(t.detail.copyBtn)}</button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="privacy-box">
          <div class="privacy-box-head">
            ${MINI_BELL_SVG}
            <h2>${escapeHtml(t.detail.privacyTitle)}</h2>
          </div>
          <p>${escapeHtml(loc.privacy.p1)}</p>
          <p>${escapeHtml(loc.privacy.p2)}</p>
        </div>
      </div>
    </section>

    <section id="faq" class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(t.detail.faqTitle)}</h2>
        </div>
        <div class="faq-list">
          ${faqHtml}
        </div>
        <div class="detail-back-row">
          <a class="btn btn-door" href="/${lang}/#tools">
            ${ANYWHERE_DOOR_SVG}
            <span>${escapeHtml(t.detail.backToShelf)}</span>
          </a>
        </div>
      </div>
    </section>`;
}
