// Premier Gas
(function () {
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  // Call tracking hook: fires a Google Ads / GA4 event if a tag is installed
  document.querySelectorAll('[data-call]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'phone_call_click', { link_url: a.getAttribute('href') });
      }
    });
  });

  // Menu (phones)
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('site-menu');
  if (btn && menu) {
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
      document.documentElement.classList.toggle('menu-open', open);
    };
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // Phones: the sticky call bar waits until the hero's own call button has scrolled away,
  // so the first screen never shows two call buttons and the bar never covers the hero button.
  var heroCall = document.querySelector('.hero .call--lg');
  if (heroCall && 'IntersectionObserver' in window) {
    var root = document.documentElement;
    root.classList.add('mbar-wait');
    new IntersectionObserver(function (entries) {
      root.classList.toggle('mbar-wait', entries[0].isIntersecting || entries[0].boundingClientRect.top > 0);
    }).observe(heroCall);
  }
})();

