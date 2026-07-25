/* AIOS — shared site chrome.
   Measures the fixed nav so anchor offsets and the mobile panel line up, and
   drives the mobile menu. Deferred; safe to run before paint. */
(function () {
  'use strict';

  var nav = document.querySelector('nav');
  if (!nav) return;

  var toggle = nav.querySelector('.nav-toggle');

  // The nav bar's height changes with viewport and with font loading, so
  // measure it rather than hard-coding it. On mobile the link panel is
  // position:fixed and therefore out of flow, so this stays correct while the
  // menu is open.
  function syncNavHeight() {
    document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
  }

  syncNavHeight();

  // A one-shot measurement races web font loading and initial layout, and
  // lands on a stale value. Observe the element instead so every reflow that
  // actually changes the bar's height re-syncs the token.
  //
  // border-box matters here: the desktop/mobile height difference comes purely
  // from the nav's own padding, which leaves the content box untouched, so a
  // default content-box observer would never fire on that breakpoint.
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncNavHeight).observe(nav, { box: 'border-box' });
  } else {
    window.addEventListener('resize', syncNavHeight);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncNavHeight);
    }
  }

  if (!toggle) return;

  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  function openMenu() {
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
  }

  toggle.addEventListener('click', function () {
    if (nav.classList.contains('open')) closeMenu();
    else openMenu();
  });

  // Same-page anchors don't reload, so close the panel by hand.
  nav.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  // Never leave the panel stranded open when we cross back to desktop.
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeMenu();
  });
})();
