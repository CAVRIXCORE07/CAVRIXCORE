// Year
document.getElementById('year')?.appendChild(document.createTextNode(new Date().getFullYear()));

// Theme toggle
(function(){
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    root.setAttribute('data-theme', 'light');
  }
  btn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    if (next === 'dark') root.removeAttribute('data-theme'); else root.setAttribute('data-theme','light');
    localStorage.setItem('theme', next);
  });
})();

// Nav toggle
const toggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');
if (toggle && navList) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('open');
  });
}

// Motion preference
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal fallback (IO)
if (!prefersReduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('animate');
        obs.unobserve(e.target);
      }
    }
  }, { rootMargin: '0% 0% -20% 0%' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

// Counters
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count') || '0', 10);
  const start = performance.now();
  const dur = 700;
  function step(t) {
    const p = Math.min(1, (t - start) / dur);
    el.textContent = String(Math.round(target * p));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
if (!prefersReduced && 'IntersectionObserver' in window) {
  const numbers = document.querySelectorAll('.stat-num');
  if (numbers.length) {
    const numObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    numbers.forEach((n) => numObs.observe(n));
  }
}

// Hero parallax
(function(){
  if (prefersReduced) return;
  const container = document.querySelector('.hero-layers');
  if (!container) return;
  const l1 = container.querySelector('.layer-1');
  const l2 = container.querySelector('.layer-2');
  const l3 = container.querySelector('.layer-3');
  let raf = null;
  let mx = 0, my = 0;
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    mx = x; my = y;
    if (!raf) {
      raf = requestAnimationFrame(() => {
        l1 && (l1.style.transform = `translate3d(${mx*10}px, ${my*10}px,0)`);
        l2 && (l2.style.transform = `translate3d(${mx*20}px, ${my*14}px,0)`);
        l3 && (l3.style.transform = `translate3d(${mx*6}px, ${my*6}px,0)`);
        raf = null;
      });
    }
  }, { passive:true });
})();

// Testimonials slider
(function(){
  const slider = document.querySelector('.slider .slides');
  if (!slider) return;
  const prev = document.querySelector('.slider .prev');
  const next = document.querySelector('.slider .next');
  let index = 0;
  let paused = false;

  function go(i){
    index = (i + slider.children.length) % slider.children.length;
    slider.scrollTo({ left: slider.clientWidth * index, behavior: 'smooth' });
  }
  prev?.addEventListener('click', () => go(index - 1));
  next?.addEventListener('click', () => go(index + 1));

  slider.addEventListener('mouseenter', () => paused = true);
  slider.addEventListener('mouseleave', () => paused = false);

  setInterval(() => { if (!paused && !prefersReduced) go(index + 1); }, 3500);
})();

// Contact form + honeypot
const form = document.getElementById('contact-form');
if (form) {
  const nameI = document.getElementById('name');
  const emailI = document.getElementById('email');
  const messageI = document.getElementById('message');
  const hpI = document.getElementById('hp');
  const errName = document.getElementById('err-name');
  const errEmail = document.getElementById('err-email');
  const errMsg = document.getElementById('err-message');
  const sent = document.getElementById('sent-msg');
  const btn = document.getElementById('send-btn');
  const validEmail = (v) => /\S+@\S+\.\S+/.test(v);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errName.textContent = '';
    errEmail.textContent = '';
    errMsg.textContent = '';
    sent.hidden = true;

    const errs = {};
    if (!nameI.value.trim()) errs.name = 'Name is required';
    if (!validEmail(emailI.value)) errs.email = 'Enter a valid email';
    if (!messageI.value.trim() || messageI.value.length < 10) errs.message = 'Message should be at least 10 characters';
    if (hpI.value) errs.bot = 'Spam detected';

    if (errs.name) errName.textContent = errs.name;
    if (errs.email) errEmail.textContent = errs.email;
    if (errs.message) errMsg.textContent = errs.message;

    if (Object.keys(errs).length === 0) {
      btn.disabled = true;
      const original = btn.textContent;
      btn.textContent = 'Sending…';
      await new Promise((r) => setTimeout(r, 700));
      sent.hidden = false;
      btn.disabled = false;
      btn.textContent = original;
      form.reset();
    }
  });
}
