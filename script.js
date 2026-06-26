const nav = document.getElementById('mainNav');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#mainNav .nav-link');
const navCollapse = document.getElementById('navLinks');
const heroSection = document.getElementById('hero');


function addRevealClass() {
  const elements = document.querySelectorAll(`
    .feature-card, .expertise-card, .audience-chip,
    .approach-card, .tool-badge, .service-card,
    .why-list li, .contact-info-chip
  `);

  elements.forEach(el => el.classList.add('reveal'));
}

function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}
function setActiveLink() {
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;

    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${currentSection}`;
    link.classList.toggle('active', isActive);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  addRevealClass();
  observeReveal();
  setActiveLink();
});

document.querySelectorAll('#navLinks .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const collapse = bootstrap.Collapse.getInstance(navCollapse);
    if (collapse) collapse.hide();
  });
});
window.addEventListener('scroll', setActiveLink);
setActiveLink();

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  nav.classList.toggle('scrolled', scrolled);
});

window.addEventListener('scroll', () => {
  if (window.innerWidth >= 768) {
    const moveY = window.scrollY * 0.25;
    heroSection.style.backgroundPositionY = `calc(50% + ${moveY}px)`;
  }
});