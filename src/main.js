// === Stars background ===
function createStars() {
  const container = document.getElementById('stars-bg');
  if (!container) return;
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText = `
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      --dur: ${Math.random() * 5 + 3}s;
      --delay: ${Math.random() * 6}s;
      box-shadow: 0 0 6px currentColor;
    `;
    container.appendChild(star);
  }
}

// === Portal gate opening sequence ===
function openPortal() {
  const gate = document.getElementById('portal-gate');
  if (!gate) return;

  setTimeout(() => {
    gate.classList.add('opening');
  }, 1200);

  setTimeout(() => {
    gate.classList.add('hidden');
  }, 2600);
}

// === Nav scroll effect ===
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// === Smooth scroll for anchor links ===
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// === Copy CA ===
window.copyCA = function () {
  const text = document.getElementById('ca-text').textContent;
  if (text === 'Coming Soon') return;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector('.copy-btn');
    if (btn) {
      btn.style.color = '#d4a843';
      setTimeout(() => { btn.style.color = ''; }, 1500);
    }
  });
};

// === Scroll reveal ===
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.about-card, .token-stat, .social-btn').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  openPortal();
  initNav();
  initSmoothScroll();
  initReveal();
});
