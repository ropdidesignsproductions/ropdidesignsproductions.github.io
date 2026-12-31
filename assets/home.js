const form = document.querySelector('#enquiry'), note = document.querySelector('#formmsg');
form.onsubmit = async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form)), button = form.querySelector('button');
  button.disabled = true;
  note.textContent = 'Sending…';
  try {
    const r = await fetch('https://formspree.io/f/xoewrygj', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: `Website enquiry: ${data.topic}` }),
    });
    const answer = await r.json();
    if (!r.ok || !answer.ok) throw new Error(answer.error);
    // branded "we have your enquiry" email; the enquiry is already delivered, so a failure here is ignored
    fetch('https://script.google.com/macros/s/AKfycbxOJFS5jw1vww6fDzvsr_i-1FycjBKGbwcpXGlFkm7EXkrSfT60gQGoVP6QWSxMiQWm0g/exec',
      { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) }).catch(() => {});
    form.reset();
    note.textContent = 'Enquiry sent. Thank you, we will reply by email within 48 hours.';
  } catch {
    note.textContent = 'Your enquiry was not sent. Your message is still here, so please try again in a few minutes.';
  }
  button.disabled = false;
};

// light up the menu entry for the world on screen
const links = [...document.querySelectorAll('header.top nav a')];
const spy = new IntersectionObserver(seen => seen.forEach(s => {
  if (s.isIntersecting) links.forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + s.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section.world').forEach(el => spy.observe(el));

// touch the studio mark: sound and a quick spin
const sun = document.querySelector('.sun'), tap = new Audio('assets/anim/ropdi-tap-reveal.mp3');
tap.preload = 'none';
sun.onclick = () => {
  tap.currentTime = 0;
  tap.play().catch(() => {});
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // a fresh address each time, so the clip starts from its first frame
  const clip = new Image();
  clip.className = 'clip'; clip.alt = '';
  clip.onload = () => {
    sun.querySelector('.clip')?.remove();
    sun.append(clip); sun.classList.add('playing');
    clearTimeout(sun.done);
    sun.done = setTimeout(() => { clip.remove(); sun.classList.remove('playing'); }, 4200);
  };
  clip.src = 'assets/anim/ropdi-centre.webp?' + Date.now();
};
