/* ======================================
   JERRY GURUKIRAN — PORTFOLIO SCRIPTS
   Matveyan-Inspired Dark HUD Interactions
   ====================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────── Preloader ───────────
  const preloader = document.getElementById('preloader');
  const loadFill = document.getElementById('loadFill');
  const loadPercent = document.getElementById('loadPercent');
  let loadCount = 0;

  const loadInterval = setInterval(() => {
    loadCount += Math.floor(Math.random() * 10) + 3;
    if (loadCount > 100) loadCount = 100;
    loadFill.style.width = loadCount + '%';
    loadPercent.textContent = loadCount + '%';
    if (loadCount >= 100) {
      clearInterval(loadInterval);
      setTimeout(() => preloader.classList.add('hidden'), 500);
    }
  }, 40);

  // Fallback
  setTimeout(() => {
    loadCount = 100;
    loadFill.style.width = '100%';
    loadPercent.textContent = '100%';
    preloader.classList.add('hidden');
  }, 3500);

  // ─────────── Footer Year ───────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ─────────── Scroll Progress Bar ───────────
  const progressFill = document.getElementById('progressFill');
  const debugScroll = document.getElementById('debugScroll');
  const debugTime = document.getElementById('debugTime');
  const startTime = Date.now();

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressFill) {
      progressFill.style.height = scrollPercent + '%';
    }

    // Debug readouts
    if (debugScroll) debugScroll.textContent = Math.round(scrollTop);

    requestAnimationFrame(updateProgress);
  }
  requestAnimationFrame(updateProgress);

  // Update time every second
  setInterval(() => {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    if (debugTime) debugTime.textContent = elapsed + 's';
  }, 1000);

  // ─────────── Active Section Highlighting ───────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { threshold: 0.15, rootMargin: '-60px 0px -40% 0px' }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // ─────────── Hamburger / Mobile Menu ───────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // ─────────── Scroll Reveal ───────────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ─────────── Smooth Scroll ───────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
