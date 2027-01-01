// Counts button and link clicks in Umami (no cookies). Only the visible label is sent.
addEventListener('click', function (e) {
  var el = e.target.closest && e.target.closest('a[href], button');
  if (!el || !window.umami) return;
  var label = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50);
  if (label) umami.track(label);
}, true);
