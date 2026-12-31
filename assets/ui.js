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

// tap a logo: play its sound and run its animation once (one sound at a time)
const fxBase = document.currentScript.src.replace(/ui\.js.*$/, 'anim/fx/'), sounds = {};
let playing;
// fetch every sound up front, so the first tap is not late
addEventListener('load', () => document.querySelectorAll('[data-fx], .brand img').forEach(el => {
  const name = el.dataset.fx || 'mark';
  (sounds[name] ||= new Audio(fxBase + name + '.mp3?v=5')).preload = 'auto';
}));
function playFx(el, name) {
  playing?.pause();
  playing = sounds[name] ||= new Audio(fxBase + name + '.mp3?v=5');
  playing.currentTime = 0;
  el.classList.remove('on'); clearTimeout(el.fxDone); clearTimeout(el.fxLate);
  // the movement starts when the sound really starts (or anyway, if sound is blocked)
  const go = () => {
    clearTimeout(el.fxLate);
    if (el.classList.contains('on')) return;
    void el.offsetWidth; el.classList.add('on');
    el.fxDone = setTimeout(() => el.classList.remove('on'), 3000);
  };
  playing.addEventListener('playing', go, { once: true });
  el.fxLate = setTimeout(go, 700);
  playing.play().catch(go);
}
document.querySelectorAll('[data-fx]').forEach(el => el.onclick = () => playFx(el, el.dataset.fx));
document.querySelector('.brand img')?.addEventListener('click', e => { e.preventDefault(); playFx(e.currentTarget, 'mark'); });
