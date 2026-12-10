(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const share = document.querySelector('[data-share-url]');
  if (share) {
    share.addEventListener('click', async () => {
      const url = location.href.split("#")[0];
      try {
        await navigator.clipboard.writeText(url);
        share.querySelector('span').textContent = share.dataset.copied;
        document.querySelector('#share-status').textContent = share.dataset.copied;
      } catch (_) {
        let field = document.querySelector('.share-fallback');
        if (!field) {
          field = document.createElement('input');
          field.className = 'share-fallback';
          field.readOnly = true;
          field.value = url;
          field.setAttribute('aria-label', share.dataset.copyLabel);
          share.parentElement.append(field);
        }
        field.focus();
        field.select();
      }
    });
  }

  const toc = document.querySelector('.toc details');
  if (toc) {
    const links = [...toc.querySelectorAll('a')];
    function highlightTarget() {
      for (const link of links) {
        if (link.hash === location.hash) {
          link.setAttribute('aria-current', 'location');
          toc.open = true;
        }
        else link.removeAttribute('aria-current');
      }
    }
    window.addEventListener('hashchange', highlightTarget);
    highlightTarget();
  }
})();
