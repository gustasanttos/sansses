// script.js — comportamento: menu, reveal, carousel, form validation
document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initReveal();
  initCarousel();
  initForm();
});

/* ---------- MENU: toggle + accessibility ---------- */
function initMenu() {
  const btn = document.getElementById('menuToggle');
  const menu = document.getElementById('mainMenu');
  if (!btn || !menu) return;

  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      menu.classList.add('open');
      btn.classList.add('is-open');
    } else {
      menu.classList.remove('open');
      btn.classList.remove('is-open');
    }
  };

  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  // close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
  // close when click a link (mobile)
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

/* ---------- REVEAL: IntersectionObserver ---------- */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
}

/* ---------- CAROUSEL: testimonials simple accessible ---------- */
function initCarousel() {
  const carousel = document.getElementById('testCarousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.carousel-slides .testimonial');
  const prevBtn = carousel.querySelector('.carousel-btn.prev');
  const nextBtn = carousel.querySelector('.carousel-btn.next');
  let index = 0;
  let interval = null;

  const show = (i) => {
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    index = (i + slides.length) % slides.length;
  };

  const next = () => show(index + 1);
  const prev = () => show(index - 1);

  nextBtn?.addEventListener('click', () => { next(); reset(); });
  prevBtn?.addEventListener('click', () => { prev(); reset(); });

  // autoplay (optional), pause on hover/focus
  const start = () => { interval = setInterval(next, 5000); };
  const stop = () => { clearInterval(interval); interval = null; };
  const reset = () => { stop(); start(); };

  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', start);

  // init
  show(0);
  start();
}

/* ---------- FORM: basic client validation + honeypot ---------- */
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    // Honeypot
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value) {
      e.preventDefault();
      status.textContent = 'Spam detectado.';
      status.style.color = '#f66';
      return;
    }

    // Basic email validation
    const email = form.querySelector('input[type="email"]');
    if (email && !/^\S+@\S+\.\S+$/.test(email.value)) {
      e.preventDefault();
      email.focus();
      status.textContent = 'Por favor, verifique o e-mail.';
      status.style.color = '#f66';
      return;
    }

    // Optional: show a friendly message and let the form submit (Formspree / Netlify)
    status.textContent = 'Enviando...';
    status.style.color = '';
    // If you want to submit via fetch, preventDefault and use fetch to endpoint here.
  });
}
