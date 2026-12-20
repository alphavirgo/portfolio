/* ===== script.js: all interactivity for the portfolio ===== */
document.documentElement.classList.add('js');   // lets CSS hide .reveal items only when JS works

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* 1. Theme toggle: remembers the choice (storage is wrapped in try/catch in case it is blocked) */
const themeBtn = $('#theme');
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let stored = null;
try { stored = localStorage.getItem('theme'); } catch (e) {}
setTheme(stored || 'dark');
themeBtn.addEventListener('click', () =>
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

/* 2. Mobile menu */
const burger = $('#burger');
const menu = $('#links');
function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#links a').forEach(a => a.addEventListener('click', closeMenu));   // close after choosing a link

/* 3. Active nav link: highlight the section currently in view */
const navLinks = $$('#links a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* 4. Scroll reveal */
const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => revealer.observe(el));

/* 5. Interactive project cards: gentle 3D tilt that follows the mouse */
const canHover = matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
if (canHover) {
  $$('.project').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* 6. Back-to-top button */
const toTop = $('#toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 500), { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* 7. Contact form validation
   There is no backend, so a valid form opens the visitor's email app with the message filled in.
   Change MY_EMAIL to your real address. */
const MY_EMAIL = 'your.email@example.com';
const form = $('#form');
const status = $('#status');

function check(input, ok, message) {
  const label = input.closest('label');
  label.classList.toggle('bad', !ok);
  $('small', label).textContent = ok ? '' : message;
  return ok;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#fName'), email = $('#fEmail'), subject = $('#fSubject'), msg = $('#fMessage');
  const results = [
    check(name, name.value.trim().length >= 2, 'Enter your name.'),
    check(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), 'Enter a valid email address.'),
    check(subject, subject.value.trim().length >= 3, 'Enter a subject.'),
    check(msg, msg.value.trim().length >= 10, 'Write at least 10 characters.')
  ];
  status.className = '';
  if (results.includes(false)) { status.textContent = 'Please fix the highlighted fields.'; return; }

  const body = `${msg.value.trim()}\n\nFrom: ${name.value.trim()} (${email.value.trim()})`;
  window.location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject.value.trim())}&body=${encodeURIComponent(body)}`;
  status.className = 'ok';
  status.textContent = 'Opening your email app to send the message.';
  form.reset();
});

/* 8. Footer year */
$('#year').textContent = new Date().getFullYear();
