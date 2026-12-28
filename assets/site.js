const S = window.SITE, $$ = s => document.querySelectorAll(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
$$('[data-price]').forEach(e => e.textContent = S.price[e.dataset.price]);

$$('[data-buy]').forEach(e => {
  const url = S.checkout[e.dataset.buy];
  if (url) e.href = url; else { e.textContent = 'Sales open soon'; e.setAttribute('aria-disabled', 'true'); }
});

$$('[data-download]').forEach(e => {
  const [app, os] = e.dataset.download.split('.'), f = S.apps[app][os];
  if (f.url) e.href = f.url; else { e.setAttribute('aria-disabled', 'true'); e.querySelector('small').textContent = 'Coming soon'; }
});
$$('[data-version]').forEach(e => e.textContent = 'Version ' + S.apps[e.dataset.version].version);
$$('[data-sha]').forEach(e => {
  const a = S.apps[e.dataset.sha];
  e.innerHTML = ['windows', 'android'].map(os => `<dt>${os === 'windows' ? 'Windows zip' : 'Android zip'}</dt><dd>${esc(a[os].sha256 || 'Published with the release')}</dd>`).join('');
});

$$('[data-reviews]').forEach(e => {
  const list = S.reviews.filter(r => r.app === e.dataset.reviews);
  if (!list.length) return;
  const avg = list.reduce((a, r) => a + r.stars, 0) / list.length;
  e.innerHTML = `<p><strong>${avg.toFixed(1)} ★</strong> from ${list.length} rating${list.length === 1 ? '' : 's'}</p>` +
    list.slice(-3).map(r => `<blockquote>${'★'.repeat(r.stars)}<br>${esc(r.text)}<cite>${esc(r.name)}, ${esc(r.date)}</cite></blockquote>`).join('');
});

// Feedback is sent by the visitor's own email app: the site itself collects nothing.
const modal = document.querySelector('#rate');
if (modal) {
  let app = '';
  $$('[data-rate]').forEach(b => b.onclick = () => { app = b.dataset.rate; modal.querySelector('h3').textContent = `Rate ${b.dataset.name}`; modal.showModal(); });
  modal.querySelector('.close').onclick = () => modal.close();
  modal.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const body = `Rating: ${d.stars}/5\nName to show: ${d.name || 'Anonymous'}\n\n${d.text}\n\nYou may publish this review on your website.`;
    location.href = `mailto:ropdidesignsproductions@gmail.com?subject=${encodeURIComponent(`Review: ${app}`)}&body=${encodeURIComponent(body)}`;
    modal.close();
  };
}

const tabs = [...$$('[role="tab"]')];
function select(t) {
  tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
}
tabs.forEach((t, i) => {
  t.onclick = () => select(t);
  t.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + 1) % tabs.length]; select(n); n.focus(); } };
});
if (tabs.length && /Android/i.test(navigator.userAgent)) select(tabs[1]);
