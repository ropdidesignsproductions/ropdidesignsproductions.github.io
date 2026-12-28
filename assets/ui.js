// outside links open in a new tab; app downloads stay in this one
document.querySelectorAll('a[href^="http"]:not([data-download])').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });

const up = document.createElement('button');
up.type = 'button'; up.className = 'totop'; up.hidden = true; up.setAttribute('aria-label', 'Back to top');
up.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>';
up.onclick = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
document.body.append(up);
addEventListener('scroll', () => up.hidden = scrollY < 600, { passive: true });

// discourages copying; form fields and checksums stay usable
const free = e => (e.target.closest ? e.target : e.target.parentElement)?.closest('input,textarea,select,dd,code,pre,a');
for (const type of ['copy', 'cut', 'contextmenu', 'dragstart'])
  document.addEventListener(type, e => { if (!free(e)) e.preventDefault(); });
