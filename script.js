/* ==========================================
   KADIAG SERVICE AUTOMOBILE — script.js
   ========================================== */

/* ── Mobile menu toggle ── */
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

/* ── Navbar scroll effect ── */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(13,27,62,0.99)';
    nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
  } else {
    nav.style.background = 'rgba(13,27,62,0.97)';
    nav.style.boxShadow = 'none';
  }
});

/* ── Animated counter for hero stats ── */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1600;
  const step = 16;
  const increment = target / (duration / step);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start) + suffix;
  }, step);
}

/* ── Intersection Observer for stat counters ── */
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      const targets = [
        { el: document.getElementById('stat1'), val: 2, suffix: '+' },
        { el: document.getElementById('stat2'), val: 100, suffix: '%' },
        { el: document.getElementById('stat3'), val: 6, suffix: '' },
      ];
      targets.forEach(({ el, val, suffix }) => {
        if (el) animateCounter(el, val, suffix);
      });
    }
  });
}, { threshold: 0.5 });

const statsBlock = document.querySelector('.hero-stats');
if (statsBlock) statObserver.observe(statsBlock);

/* ── WhatsApp form sender ── */
function sendWhatsApp() {
  const name    = document.getElementById('f-name')?.value?.trim()    || 'Non précisé';
  const phone   = document.getElementById('f-phone')?.value?.trim()   || 'Non précisé';
  const service = document.getElementById('f-service')?.value         || 'Non précisé';
  const message = document.getElementById('f-message')?.value?.trim() || 'Aucun message';

  const text = `Bonjour KADIAG Service 👋\n\n` +
    `👤 Nom : ${name}\n` +
    `📞 Tél : ${phone}\n` +
    `🔧 Service : ${service}\n` +
    `💬 Message : ${message}`;

  window.open(`https://wa.me/237682900012?text=${encodeURIComponent(text)}`, '_blank');
}

/* ── Smooth close mobile menu on link click ── */
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('open');
  });
});

/* ── Fade-in on scroll for cards ── */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .testi-card, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});
