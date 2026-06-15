// ============================================================
// SAHYADRI TREKKERS — Interactions
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Sticky header on scroll ----
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close mobile nav on link click
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---- Scroll reveal animations ----
  const revealEls = document.querySelectorAll(
    '.feature-card, .trek-card, .masonry-item, .testimonial-card, .about-media, .about-content, .section-head'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // small stagger for grouped items
        const delay = (index % 4) * 80;
        setTimeout(() => entry.target.classList.add('is-visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ---- Contact form (demo handler — no backend) ----
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    formNote.textContent = `Thanks${name ? ', ' + name.split(' ')[0] : ''} — we'll get back to you within 24 hours.`;
    form.reset();
  });

  // ---- Footer year ----
  document.getElementById('year').textContent = new Date().getFullYear();

});