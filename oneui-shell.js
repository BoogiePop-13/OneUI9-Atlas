// The document scrolls normally. Only the two title layers react to the scroll position.
const atlasShell = (() => {
  const body = document.body;
  const top = document.querySelector('.top');
  const heading = document.querySelector('.title-row');
  const compact = top.querySelector('.compact-title');
  const menu = document.getElementById('rail');
  const main = document.getElementById('main');
  const dock = document.querySelector('.bottom-nav');
  const more = dock.querySelector('.menu-toggle');
  const mobile = matchMedia('(max-width: 840px)');
  const searchButton = top.querySelector('.mobile-search');
  let collapseDistance = 1;
  let lastProgress = -1;

  function followScroll() {
    const progress = Math.min(1, Math.max(0, window.scrollY / collapseDistance));
    if (progress === lastProgress) return;
    lastProgress = progress;
    heading.style.setProperty('--collapse', progress);
    top.classList.toggle('over-content', progress > 0.05);
    top.classList.toggle('is-collapsed', progress >= 0.77);
  }

  new ResizeObserver(() => {
    collapseDistance = Math.max(1, heading.offsetHeight * (mobile.matches ? 0.67 : 1.25));
    followScroll();
  }).observe(heading);
  window.addEventListener('scroll', followScroll, { passive: true });
  compact.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });

  function setPage(title, page, searching) {
    compact.textContent = title;
    compact.setAttribute('aria-label', title + '，回到顶部');
    main.dataset.page = searching ? 'results' : page;
    const active = dock.querySelector('[data-page="' + page + '"]') || more;
    for (const tab of dock.children) {
      if (tab === active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }
  }

  function setMenu(open) {
    if (open === body.classList.contains('menu-open')) return;
    body.classList.toggle('menu-open', open);
    document.querySelector('.scrim').hidden = !open;
    more.setAttribute('aria-expanded', String(open));
    top.inert = dock.inert = main.inert = open;
    if (open) {
      menu.setAttribute('role', 'dialog');
      menu.setAttribute('aria-modal', 'true');
      menu.setAttribute('aria-labelledby', 'menu-heading');
      menu.querySelector('[data-menu-close]').focus({ preventScroll: true });
    } else {
      menu.removeAttribute('role');
      menu.removeAttribute('aria-modal');
      menu.removeAttribute('aria-labelledby');
      if (mobile.matches) more.focus({ preventScroll: true });
    }
  }

  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !body.classList.contains('menu-open')) return;
    const first = menu.querySelector('[data-menu-close]');
    const last = menu.querySelector('nav a[data-page="sources"]');
    if ((event.shiftKey && event.target === first) || (!event.shiftKey && event.target === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
  window.addEventListener('hashchange', () => setMenu(false));

  new MutationObserver(() => {
    const open = body.classList.contains('search-open');
    searchButton.setAttribute('aria-expanded', String(open));
    searchButton.setAttribute('aria-label', open ? '关闭搜索' : '打开搜索');
    searchButton.querySelector('use').setAttribute('href', 'assets/icons.svg#' + (open ? 'x' : 'search'));
  }).observe(body, { attributes: true, attributeFilter: ['class'] });

  return { setPage, setMenu };
})();
