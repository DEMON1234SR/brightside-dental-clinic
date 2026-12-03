/* ═══════════════════════════════════════════
   BRIGHTSIDE DENTAL — script.js
   ═══════════════════════════════════════════ */

/* ── Nav scroll effect ───────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile nav ──────────────────────────── */
const burger  = document.querySelector('.nav__burger');
const drawer  = document.getElementById('navDrawer');
const overlay = document.getElementById('navOverlay');
const closeBtn = document.querySelector('.nav__drawer-close');

function openNav() {
  drawer.classList.add('open');
  overlay.classList.add('show');
  drawer.setAttribute('aria-hidden', 'false');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeNav() {
  drawer.classList.remove('open');
  overlay.classList.remove('show');
  drawer.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

burger.addEventListener('click', openNav);
closeBtn.addEventListener('click', closeNav);
overlay.addEventListener('click', closeNav);

drawer.querySelectorAll('.nav__drawer-link').forEach(link => {
  link.addEventListener('click', closeNav);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeNav();
});

/* ── Smooth-scroll for hash links ───────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav.offsetHeight + 16;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
  });
});

/* ── Fade-in on scroll ───────────────────── */
const fadeEls = document.querySelectorAll(
  '.service-card, .why-us__card, .gallery__item, .visit__content, .visit__map'
);

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => {
  el.classList.add('fade-up');
  io.observe(el);
});

/* ── Active nav link ─────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');

const activeLinkObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => activeLinkObserver.observe(s));

/* ── Hero parallax ───────────────────────── */
const heroImg = document.querySelector('.hero__image img');

if (heroImg) {
  const mq = window.matchMedia('(min-width: 901px)');
  let ticking = false;

  function onScroll() {
    if (!mq.matches) return;
    if (!ticking) {
      requestAnimationFrame(() => {
        heroImg.style.transform = `translateY(${window.scrollY * 0.4}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }

  function onResize() {
    if (!mq.matches) {
      heroImg.style.transform = '';
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
}
