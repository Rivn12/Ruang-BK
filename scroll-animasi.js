// Muncul bertahap saat di-scroll + parallax hero yang lembut
(function () {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  const selectors = [
    '.edu-hero__inner > *',
    '.filter-bar',
    '#eduGrid .article',
    '.tanya-hero__inner > *',
    '.form-card',
    '.privacy-card',
    '.faq-card',
    '.about-hero__inner > *',
    '.campus-banner',
    '.section-head > *',
    '.member-card',
    '.value-card',
    '.about-cta',
    '.news__head > *',
    '.news__cover',
    '.news__body > *',
    '.news__foot',
    '.quiz-hero__inner > *',
    '.quiz-progress',
    '.quiz-options',
    '.quiz-nav',
    '.result-panel',
    '.footer'
  ];

  const targets = Array.from(document.querySelectorAll(selectors.join(',')));
  const targetSet = new Set(targets);

  targets.forEach((el) => {
    const siblings = Array.from(el.parentElement.children).filter((node) => targetSet.has(node));
    const index = Math.max(0, siblings.indexOf(el));
    el.style.setProperty('--reveal-delay', Math.min(index, 5) * 80 + 'ms');
    el.classList.add('scroll-reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach((el) => observer.observe(el));

  const hero = document.querySelector('.edu-hero__inner, .tanya-hero__inner, .about-hero__inner');
  if (!hero) return;

  hero.classList.add('scroll-parallax');
  let ticking = false;

  function updateParallax() {
    const shift = Math.min(window.pageYOffset || 0, 320) * 0.08;
    hero.style.setProperty('--scroll-shift', shift.toFixed(1) + 'px');
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateParallax);
    }
  }, { passive: true });

  updateParallax();
})();
