// ================= NAV =================
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });

burger.addEventListener('click', () => {
  burger.classList.toggle('is-open');
  navLinks.classList.toggle('is-open');
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    burger.classList.remove('is-open');
    navLinks.classList.remove('is-open');
  })
);

// ================= LIVE TIMECODE =================
const tcEl = document.getElementById('timecode');
const pad = n => String(n).padStart(2, '0');
const start = performance.now();
function tickTimecode(now) {
  const elapsed = (now - start) / 1000;
  const frames = Math.floor((elapsed % 1) * 24);
  const total = Math.floor(elapsed);
  tcEl.textContent =
    `${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}:${pad(frames)}`;
  requestAnimationFrame(tickTimecode);
}
requestAnimationFrame(tickTimecode);

// ================= WAVEFORM BARS =================
const waveform = document.getElementById('waveform');
for (let i = 0; i < 90; i++) {
  const bar = document.createElement('i');
  const h = 15 + Math.abs(Math.sin(i * 0.55) * 55) + Math.random() * 25;
  bar.style.height = `${Math.min(h, 100)}%`;
  waveform.appendChild(bar);
}

// ================= SCROLL REVEAL =================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  observer.observe(el);
});

// ================= COUNTERS =================
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    const duration = 1400;
    const t0 = performance.now();
    (function step(now) {
      const p = Math.min((now - t0) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
    countObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.count').forEach(el => countObserver.observe(el));

// ================= WORK FILTERS =================
const filterBtns = document.querySelectorAll('.filter');
const workCards = document.querySelectorAll('.work-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    workCards.forEach(card => {
      const show = f === 'all' || card.dataset.category === f;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.style.animation = 'none';
        void card.offsetWidth; // restart animation
        card.style.animation = 'cardIn .45s ease both';
      }
    });
  });
});

// ================= CONTACT FORM =================
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
const toast = document.getElementById('toast');

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.name.value.trim() || !form.email.value.includes('@')) {
    note.textContent = '⚠ Please add your name and a valid email.';
    note.style.color = '#ff5a1f';
    return;
  }
  note.style.color = '';
  note.textContent = '✓ Sending…';
  setTimeout(() => {
    form.reset();
    note.textContent = '';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4200);
  }, 900);
});

// ================= FOOTER YEAR =================
document.getElementById('year').textContent = new Date().getFullYear();