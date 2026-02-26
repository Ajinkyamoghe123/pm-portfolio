// ── Scroll Reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.case-study, .about-card, .flow-step, .writing-card, .analysis-section-block, .analysis-intro, .persona-card'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.borderBottomColor = 'rgba(108,99,255,0.25)';
  } else {
    navbar.style.borderBottomColor = 'rgba(108,99,255,0.15)';
  }
});

// ── Active nav link ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const activateLink = () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = '#e8edf5';
    }
  });
};
window.addEventListener('scroll', activateLink);

// ── Hamburger menu ──
const hamburger = document.getElementById('hamburger');
const navLinksList = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinksList.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinksList.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinksList.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinksList.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── Counter animation for hero stats ──
const animateCounter = (el, target, suffix = '') => {
  const isFloat = target.toString().includes('.');
  let start = 0;
  const step = target / 40;
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = (isFloat ? start.toFixed(1) : Math.floor(start)) + suffix;
  }, 35);
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = entry.target.querySelectorAll('.stat-num');
      const targets = [10, 40, 30];
      const suffixes = ['+', '%', '%'];
      statNums.forEach((el, i) => animateCounter(el, targets[i], suffixes[i]));
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ── Subtle parallax on hero ──
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  if (hero) {
    const scrolled = window.scrollY;
    const heroBg = hero.querySelector('.hero-bg-grid');
    if (heroBg) heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// ── Typing cursor blink for hero title ──
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  // Add subtle shimmer animation to gradient text
  document.querySelectorAll('.gradient-text').forEach(el => {
    el.style.backgroundSize = '200% auto';
    let pos = 0;
    const shimmer = () => {
      pos = (pos + 0.5) % 200;
      el.style.backgroundPosition = `${pos}% center`;
      requestAnimationFrame(shimmer);
    };
    requestAnimationFrame(shimmer);
  });
}

// ── Staggered reveal for case study sections ──
document.querySelectorAll('.cs-section').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.08}s`;
  el.classList.add('reveal');
  revealObserver.observe(el);
});

console.log('✅ Portfolio loaded. Built with PM thinking & ☕');
