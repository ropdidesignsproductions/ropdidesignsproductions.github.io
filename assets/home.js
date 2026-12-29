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
    form.reset();
    note.textContent = 'Enquiry sent. Thank you, we will reply by email.';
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
