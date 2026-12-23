const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

toggle?.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  nav?.classList.toggle('is-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  });
});

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
const closeButton = lightbox?.querySelector('.lightbox-close');

document.querySelectorAll('.image-button[data-full]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    const image = button.dataset.full;
    const thumb = button.querySelector('img');
    lightboxImage.src = image;
    lightboxImage.alt = thumb?.alt ?? 'Expanded project photo';
    lightbox.showModal();
  });
});

closeButton?.addEventListener('click', () => lightbox?.close());
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

// Reveal the page in calm, staggered beats as each section enters view.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealGroups = [
  '.intro-kicker, .intro-grid > *, .stat-row > *',
  '.section-heading > *, .service-card',
  '.process-band .process-grid > *',
  '.sector-card, .expertise-line',
  '.project-feature, .case-top > *, .shekar-gallery .image-button',
  '.register-card, .network-copy, .network-lists > *, .contact-grid > *'
];

if (!reduceMotion && 'IntersectionObserver' in window) {
  revealGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((item, index) => {
      item.classList.add('motion-reveal');
      item.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 85}ms`);
    });
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -42px 0px' });

  document.querySelectorAll('.motion-reveal').forEach((item) => revealObserver.observe(item));
}

// Add a slim reading-progress line and a restrained hero image drift.
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);

let scrollQueued = false;
const updateScrollMotion = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const amount = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progress.style.transform = `scaleX(${amount})`;
  const heroImage = document.querySelector('.hero-image');
  if (heroImage && !reduceMotion && window.scrollY < window.innerHeight) {
    heroImage.style.setProperty('--hero-drift', `${Math.min(window.scrollY * 0.12, 90)}px`);
  }
  scrollQueued = false;
};

window.addEventListener('scroll', () => {
  if (!scrollQueued) {
    window.requestAnimationFrame(updateScrollMotion);
    scrollQueued = true;
  }
}, { passive: true });
updateScrollMotion();
