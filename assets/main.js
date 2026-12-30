(() => {
  'use strict';

  const header = document.getElementById('site-header');
  if (header) {
    const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealItems.length) {
    if (!('IntersectionObserver' in window) || reduceMotion) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      revealItems.forEach((el) => observer.observe(el));
    }
  }

  const copyBtn = document.getElementById('copy-url');
  const feedback = document.getElementById('copy-feedback');
  const copyLabel = copyBtn ? copyBtn.querySelector('.copy-label') : null;
  let resetTimer;
  let feedbackTimer;

  function legacyCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.className = 'clipboard-proxy';
    area.setAttribute('aria-hidden', 'true');
    area.tabIndex = -1;
    document.body.appendChild(area);
    let ok = false;
    try {
      area.select();
      area.setSelectionRange(0, area.value.length);
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        // Clipboard permission can be denied in embedded contexts; try the legacy path.
      }
    }
    return legacyCopy(text);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const url = copyBtn.dataset.url || window.location.origin + '/';
      window.clearTimeout(resetTimer);
      window.clearTimeout(feedbackTimer);
      let ok = false;
      try {
        ok = await copyText(url);
      } catch (error) {
        ok = false;
      }
      if (ok) {
        copyBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = '已复制链接';
        if (feedback) feedback.textContent = '✓ 已复制，快去分享吧';
      } else {
        copyBtn.classList.remove('is-copied');
        if (copyLabel) copyLabel.textContent = '复制本站链接';
        if (feedback) feedback.textContent = '复制失败，请手动复制地址栏链接';
      }
      resetTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (copyLabel) copyLabel.textContent = '复制本站链接';
      }, 2600);
      window.clearTimeout(feedbackTimer);
      feedbackTimer = window.setTimeout(() => {
        if (feedback) feedback.textContent = '';
      }, ok ? 5200 : 6000);
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
