// JS du site – interactions légères (menu mobile, billetterie, smooth scroll)

document.addEventListener('DOMContentLoaded', () => {
  // Centraliser l’URL de billetterie ici ou via data attribute sur <html>
  const html = document.documentElement;
  const fallbackUrl = 'https://example.com/billetterie';
  const ticketUrl = html.getAttribute('data-billetterie-url') || fallbackUrl;

  // Brancher tous les liens billetterie
  document.querySelectorAll('.js-ticket-link').forEach((a) => {
    a.setAttribute('href', ticketUrl);
    a.setAttribute('rel', 'noopener');
    a.setAttribute('target', '_blank');
  });

  // Année dynamique footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Fermer le menu au clic sur un lien
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Smooth scroll interne
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href === '#0') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', href);
      }
    });
  });

  // Respect prefers-reduced-motion: pause la vidéo si l'utilisateur préfère réduire les animations
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const heroVideo = document.querySelector('.hero-video');
  const handleMotionPref = () => {
    if (!heroVideo) return;
    if (mediaQuery.matches) {
      heroVideo.pause();
    } else if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
    }
  };
  mediaQuery.addEventListener ? mediaQuery.addEventListener('change', handleMotionPref) : mediaQuery.addListener(handleMotionPref);
  handleMotionPref();
});

