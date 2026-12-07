(() => {
  const LANG_KEY = 'dw_lang';
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let pocketTimer = null;

  function animateCounters(container) {
    const counters = container.querySelectorAll('[data-count-target]');
    const reduced = prefersReducedMotion();

    counters.forEach((el) => {
      const target = Number(el.getAttribute('data-count-target') || '0');
      if (reduced) {
        el.textContent = String(target);
        return;
      }

      const duration = 520;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = String(target);
        }
      };

      el.textContent = '0';
      window.requestAnimationFrame(step);
    });
  }

  document.addEventListener('click', (event) => {
    const langLink = event.target.closest('[data-set-lang]');
    if (langLink) {
      const lang = langLink.getAttribute('data-set-lang');
      if (lang) {
        try {
          localStorage.setItem(LANG_KEY, lang);
        } catch {
          // Ignore storage errors in restricted contexts
        }
      }
      return;
    }

    const copyBtn = event.target.closest('[data-copy-text]');
    if (copyBtn) {
      const text = copyBtn.getAttribute('data-copy-text');
      const copiedLabel = copyBtn.getAttribute('data-copied-label') || 'Copied';
      const defaultLabel = copyBtn.getAttribute('data-default-label') || copyBtn.textContent;
      if (!text) return;

      const markCopied = () => {
        copyBtn.textContent = copiedLabel;
        copyBtn.classList.add('is-copied');
        window.setTimeout(() => {
          copyBtn.textContent = defaultLabel;
          copyBtn.classList.remove('is-copied');
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(() => {});
      } else {
        const input = document.createElement('input');
        input.value = text;
        document.body.appendChild(input);
        input.select();
        try {
          document.execCommand('copy');
          markCopied();
        } catch {
          // Ignore fallback errors
        }
        document.body.removeChild(input);
      }
      return;
    }

    const pullBtn = event.target.closest('[data-pocket-pull]');
    if (pullBtn) {
      const pocketCard = pullBtn.closest('.pocket-card');
      if (!pocketCard) return;

      const preview = pocketCard.querySelector('[data-pocket-preview]');
      const hint = pocketCard.querySelector('[data-pocket-hint]');
      const runningLabel = pullBtn.getAttribute('data-label-running') || 'Scanning...';
      const rerunLabel = pullBtn.getAttribute('data-label-rerun') || 'Re-run';

      if (pocketTimer) {
        window.clearTimeout(pocketTimer);
      }

      pullBtn.disabled = true;
      pullBtn.textContent = runningLabel;
      pocketCard.classList.add('is-scanning');

      if (preview) {
        preview.hidden = false;
        preview.classList.remove('is-open');
      }

      const delay = prefersReducedMotion() ? 40 : 220;
      pocketTimer = window.setTimeout(() => {
        animateCounters(pocketCard);
        if (preview) {
          preview.classList.add('is-open');
        }
        if (hint) {
          hint.hidden = true;
        }
        pocketCard.classList.remove('is-scanning');
        pocketCard.classList.add('is-pulled');
        pullBtn.disabled = false;
        pullBtn.textContent = rerunLabel;
      }, delay);
      return;
    }

    const topBtn = event.target.closest('[data-scroll-top]');
    if (topBtn) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    }
  });
})();
