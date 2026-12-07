import { SITE, I18N } from '../data/site.mjs';
import { TOOLS } from '../data/tools.mjs';
import { escapeHtml } from './layout.mjs';
import { MINI_BELL_SVG, ANYWHERE_DOOR_SVG } from './icons.mjs';

export function renderHomePage(lang) {
  const t = I18N[lang];
  const toolCount = String(TOOLS.length).padStart(2, '0');

  const toolCards = TOOLS.map((tool, index) => {
    const loc = tool.locales[lang] || tool.locales.en;
    const idNum = tool.idNum || String(index + 1).padStart(2, '0');
    const tagsHtml = tool.tags
      .slice(0, 3)
      .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
      .join('');

    return `
        <article class="tool-card fade-up">
          <div>
            <div class="tool-card-top">
              <div class="tool-card-id-group">
                <span class="badge badge-gold">Gadget #${escapeHtml(idNum)}</span>
                <div class="tool-icon-box">${tool.iconSvg}</div>
              </div>
              <div class="tool-badges">
                <span class="badge badge-blue">${escapeHtml(tool.version)}</span>
                <span class="badge badge-neutral">${escapeHtml(tool.platform)}</span>
              </div>
            </div>
            <h3 class="tool-title">${escapeHtml(loc.name)}</h3>
            <p class="tool-tagline">${escapeHtml(loc.tagline)}</p>
            <div class="tool-tags">${tagsHtml}</div>
          </div>
          <div class="tool-actions">
            <a class="tool-link-primary" href="/${lang}/tools/${tool.slug}/">
              ${ANYWHERE_DOOR_SVG}
              <span>${escapeHtml(t.toolsSection.detailsCta)}</span>
            </a>
            <a class="tool-link-secondary" href="${tool.releaseUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.toolsSection.releaseCta)}</a>
          </div>
        </article>`;
  }).join('\n');

  const placeholderCard = `
        <div class="tool-card tool-card-placeholder" aria-hidden="true">
          <div class="tool-badges" style="margin-bottom: 12px;">
            <span class="badge badge-blue">${escapeHtml(t.toolsSection.placeholderBadge)}</span>
          </div>
          <h3 class="tool-title">${escapeHtml(t.toolsSection.placeholderTitle)}</h3>
          <p class="tool-tagline">${escapeHtml(t.toolsSection.placeholderDesc)}</p>
        </div>`;

  const principlesHtml = t.principlesSection.items
    .map(
      (item) => `
        <div class="principle-card">
          <div class="principle-head">
            <span class="principle-num badge-${escapeHtml(item.tone)}">${escapeHtml(item.index)}</span>
            <span class="principle-tag">${escapeHtml(item.tag)}</span>
          </div>
          <h3 class="principle-title">${escapeHtml(item.title)}</h3>
          <p class="principle-desc">${escapeHtml(item.desc)}</p>
        </div>`
    )
    .join('\n');

  return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="fade-up">
          <div class="status-pill">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${escapeHtml(t.hero.pill)}</span>
          </div>
          <h1 class="hero-title">
            ${escapeHtml(t.hero.titleLine1)}
            <span class="accent-line">${escapeHtml(t.hero.titleLine2)}</span>
          </h1>
          <p class="hero-subtitle">${escapeHtml(t.hero.subtitle)}</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="#tools">${escapeHtml(t.hero.ctaPrimary)}</a>
            <a class="btn btn-ghost" href="${SITE.githubOrgUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.hero.ctaSecondary)}</a>
          </div>
        </div>

        <div class="pocket-card fade-up" aria-label="${escapeHtml(t.hero.pocketTitle)}">
          <div class="pocket-collar">
            <div class="pocket-bell-badge" aria-hidden="true">
              ${MINI_BELL_SVG}
            </div>
          </div>
          <div class="pocket-head">
            <span class="pocket-title">${escapeHtml(t.hero.pocketTitle)}</span>
            <span class="badge badge-gold">${escapeHtml(t.hero.pocketBadge)}</span>
          </div>
          <div class="pocket-pouch">
            <button
              type="button"
              class="btn pocket-pull-btn"
              data-pocket-pull="true"
              data-label-idle="${escapeHtml(t.hero.pocketPullBtn)}"
              data-label-running="${escapeHtml(t.hero.pocketRunningBtn)}"
              data-label-rerun="${escapeHtml(t.hero.pocketRerunBtn)}"
            >${escapeHtml(t.hero.pocketPullBtn)}</button>
            <p class="pocket-hint" data-pocket-hint="true">${escapeHtml(t.hero.pocketIdleHint)}</p>

            <div class="pocket-metrics">
              <div class="pocket-metric">
                <span class="pocket-metric-val val-blue tabular" data-count-target="428">0</span>
                <span class="pocket-metric-lbl">${escapeHtml(t.hero.metricScanned)}</span>
              </div>
              <div class="pocket-metric">
                <span class="pocket-metric-val val-green tabular" data-count-target="12">0</span>
                <span class="pocket-metric-lbl">${escapeHtml(t.hero.metricProtected)}</span>
              </div>
              <div class="pocket-metric">
                <span class="pocket-metric-val val-red tabular" data-count-target="19">0</span>
                <span class="pocket-metric-lbl">${escapeHtml(t.hero.metricMarked)}</span>
              </div>
            </div>

            <div class="pocket-preview" data-pocket-preview="true" hidden>
              <div class="pocket-preview-row is-yellow">
                <span class="mono">@design_daily</span>
                <span class="badge badge-gold">${escapeHtml(t.hero.previewYellow)}</span>
              </div>
              <div class="pocket-preview-row is-green">
                <span class="mono">@creator_120k</span>
                <span class="badge badge-green">${escapeHtml(t.hero.previewGreen)}</span>
              </div>
              <div class="pocket-preview-row is-red">
                <span class="mono">@silent_bot_09</span>
                <span class="badge badge-red">${escapeHtml(t.hero.previewRed)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="tools" class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(t.toolsSection.title)}</h2>
          <span class="section-counter">${toolCount} ${escapeHtml(t.toolsSection.availableSuffix)}</span>
        </div>
        <div class="tools-grid">
          ${toolCards}
          ${placeholderCard}
        </div>
      </div>
    </section>

    <section id="principles" class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(t.principlesSection.title)}</h2>
        </div>
        <div class="principles-grid">
          ${principlesHtml}
        </div>
      </div>
    </section>

    <section id="privacy" class="section">
      <div class="container">
        <div class="privacy-box">
          <div class="privacy-box-head">
            ${MINI_BELL_SVG}
            <h2>${escapeHtml(t.privacySection.title)}</h2>
          </div>
          <p>${escapeHtml(t.privacySection.p1)}</p>
          <p>${escapeHtml(t.privacySection.p2)}</p>
          <p>${escapeHtml(t.privacySection.p3)}</p>
        </div>
      </div>
    </section>`;
}
