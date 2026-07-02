/**
 * ============================================================
 * PRINCE DR. K. VASUDEVAN COLLEGE OF ENGINEERING
 * Main JavaScript - Core Functionality
 * ============================================================
 */

'use strict';

/* ── Utility helpers ── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);

/* ============================================================
   1. LOADING SCREEN
   ============================================================ */
function initLoader() {
  const screen = $('#loading-screen');
  if (!screen) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      screen.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1600);
  });
  document.body.style.overflow = 'hidden';
}

/* ============================================================
   2. NAVIGATION
   ============================================================ */
function initNavigation() {
  const nav = $('#main-nav');
  if (!nav) return;

  const hamburger = nav.querySelector('.nav-hamburger');
  const drawer    = $('#nav-drawer');
  const overlay   = $('#nav-overlay');
  const searchBtn = nav.querySelector('.nav-search-btn');
  const searchModal = $('#search-modal');
  const searchClose = $('#search-close');
  const drawerClose = $('#drawer-close');

  // Scroll behavior
  const handleScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('nav-solid');
      nav.classList.remove('nav-transparent');
    } else {
      nav.classList.remove('nav-solid');
      nav.classList.add('nav-transparent');
    }
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Active link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-link[href]', nav).forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Hamburger / Drawer
  function openDrawer() {
    drawer && drawer.classList.add('open');
    overlay && overlay.classList.add('visible');
    hamburger && hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer && drawer.classList.remove('open');
    overlay && overlay.classList.remove('visible');
    hamburger && hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }
  on(hamburger, 'click', openDrawer);
  on(drawerClose, 'click', closeDrawer);
  on(overlay, 'click', closeDrawer);

  // Drawer accordion
  $$('.drawer-toggle-btn').forEach(btn => {
    on(btn, 'click', () => {
      const sub = btn.nextElementSibling;
      if (sub) sub.classList.toggle('open');
    });
  });

  // Search modal
  on(searchBtn, 'click', () => searchModal && searchModal.classList.add('open'));
  on(searchClose, 'click', () => searchModal && searchModal.classList.remove('open'));
  on(searchModal, 'click', (e) => {
    if (e.target === searchModal) searchModal.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchModal && searchModal.classList.remove('open');
      closeDrawer();
    }
  });
}

/* ============================================================
   3. THEME TOGGLE (Dark / Light Mode)
   ============================================================ */
function initTheme() {
  const btns = $$('.nav-theme-toggle, #theme-toggle-drawer');
  const stored = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', stored);

  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
    // Update icons
    btns.forEach(btn => {
      const moonIcon = btn.querySelector('.icon-moon');
      const sunIcon  = btn.querySelector('.icon-sun');
      if (moonIcon) moonIcon.style.display = t === 'dark' ? 'none' : 'block';
      if (sunIcon)  sunIcon.style.display  = t === 'dark' ? 'block' : 'none';
    });
  }
  setTheme(stored);

  btns.forEach(btn => {
    on(btn, 'click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  });
}

/* ============================================================
   4. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
  const bar = $('#scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / total * 100) + '%';
  }, { passive: true });
}

/* ============================================================
   5. BACK TO TOP
   ============================================================ */
function initBackToTop() {
  const btn = $('#back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  on(btn, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   6. SCROLL REVEAL (Intersection Observer)
   ============================================================ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

/* ============================================================
   7. ANIMATED COUNTERS
   ============================================================ */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 2000;
  const start = performance.now();
  const isDecimal = target % 1 !== 0;

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  $$('[data-target]').forEach(el => observer.observe(el));
}

/* ============================================================
   8. PROGRESS BARS ANIMATION
   ============================================================ */
function initProgressBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.width || '0%';
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  $$('.progress-fill[data-width]').forEach(el => observer.observe(el));
}

/* ============================================================
   9. FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  $$('.faq-question').forEach(btn => {
    on(btn, 'click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      $$('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ============================================================
   10. TESTIMONIALS SLIDER
   ============================================================ */
function initSlider() {
  const track  = $('.testimonials-track');
  if (!track) return;
  const slides = $$('.testimonial-slide', track.parentElement);
  const dots   = $$('.slider-dot');
  const prevBtn = $('.slider-btn.prev');
  const nextBtn = $('.slider-btn.next');
  let current = 0;
  let autoPlay;

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  on(prevBtn, 'click', () => { goTo(current - 1); resetAuto(); });
  on(nextBtn, 'click', () => { goTo(current + 1); resetAuto(); });
  dots.forEach((d, i) => on(d, 'click', () => { goTo(i); resetAuto(); }));

  function resetAuto() {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => goTo(current + 1), 5000);
  }
  resetAuto();

  // Touch / swipe support
  let touchStartX = 0;
  on(track, 'touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  on(track, 'touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  });

  goTo(0);
}

/* ============================================================
   11. DEPARTMENT TABS
   ============================================================ */
function initDeptTabs() {
  const tabs   = $$('.dept-tab');
  const panels = $$('.dept-panel');
  if (!tabs.length) return;

  const activateTab = (deptName) => {
    const tab = tabs.find(t => t.dataset.dept === deptName);
    const panel = $(`#dept-${deptName}`);
    if (tab && panel) {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      panel.classList.add('active');
    }
  };

  tabs.forEach(tab => {
    on(tab, 'click', () => {
      const target = tab.dataset.dept;
      activateTab(target);
      history.replaceState(null, null, `#dept-${target}`);
    });
  });

  const handleHash = () => {
    const hash = location.hash;
    if (hash && hash.startsWith('#dept-')) {
      const deptName = hash.replace('#dept-', '');
      activateTab(deptName);
      const section = $('#departments-section');
      if (section) {
        setTimeout(() => {
          const navHeight = $('#main-nav')?.offsetHeight || 80;
          const top = section.getBoundingClientRect().top + window.scrollY - navHeight - 20;
          window.scrollTo({ top, behavior: 'smooth' });
        }, 100);
      }
    }
  };

  handleHash();
  window.addEventListener('hashchange', handleHash);
}

/* ============================================================
   12. PARTICLES BACKGROUND
   ============================================================ */
function initParticles() {
  const canvas = $('#particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;
  let W, H;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      o: Math.random() * 0.5 + 0.1,
    };
  }

  for (let i = 0; i < 80; i++) particles.push(createParticle());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246,185,59,${p.o})`;
      ctx.fill();
    });
    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    animFrame = requestAnimationFrame(draw);
  }
  draw();
}

/* ============================================================
   13. TOAST NOTIFICATIONS
   ============================================================ */
function showToast(msg, type = 'default', duration = 4000) {
  let container = $('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  // Icon
  const icons = {
    success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><polyline points="20,6 9,17 4,12"/></svg>`,
    error:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r="0.5" fill="currentColor"/></svg>`,
  };
  toast.innerHTML = (icons[type] || icons.default) + msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, duration);
}

/* ============================================================
   14. CONTACT FORM VALIDATION
   ============================================================ */
function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  const validators = {
    name:    v => v.trim().length >= 2,
    email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    phone:   v => !v || /^\+?[\d\s\-()]{8,}$/.test(v),
    subject: v => v.trim().length >= 3,
    message: v => v.trim().length >= 10,
  };

  function validate(input) {
    const name = input.name;
    const valid = !validators[name] || validators[name](input.value);
    input.classList.toggle('error', !valid);
    return valid;
  }

  $$('.form-control', form).forEach(inp => {
    on(inp, 'blur', () => validate(inp));
    on(inp, 'input', () => inp.classList.remove('error'));
  });

  on(form, 'submit', (e) => {
    e.preventDefault();
    let allValid = true;
    $$('.form-control', form).forEach(inp => { if (!validate(inp)) allValid = false; });
    if (allValid) {
      showToast('Thank you! Your message has been sent successfully.', 'success');
      form.reset();
    } else {
      showToast('Please fix the errors before submitting.', 'error');
    }
  });
}

/* ============================================================
   15. APPLICATION FORM VALIDATION
   ============================================================ */
function initAppForm() {
  const form = $('#application-form');
  if (!form) return;

  const validators = {
    firstname:  v => v.trim().length >= 2,
    lastname:   v => v.trim().length >= 1,
    email:      v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    phone:      v => /^\+?[\d\s\-()]{10,}$/.test(v.replace(/\s/g, '')),
    department: v => v !== '',
    quota:      v => v !== '',
    hsc_marks:  v => {
      const num = parseFloat(v);
      return !isNaN(num) && num >= 0 && num <= 100;
    },
    board:      v => v !== '',
  };

  function validate(input) {
    const name = input.name;
    const valid = !validators[name] || validators[name](input.value);
    input.classList.toggle('error', !valid);
    return valid;
  }

  $$('.form-control', form).forEach(inp => {
    on(inp, 'blur', () => validate(inp));
    on(inp, 'input', () => inp.classList.remove('error'));
  });

  on(form, 'submit', (e) => {
    e.preventDefault();
    let allValid = true;
    $$('.form-control', form).forEach(inp => {
      if (inp.hasAttribute('required') || inp.value.trim() !== '') {
        if (!validate(inp)) allValid = false;
      }
    });
    if (allValid) {
      showToast('Application submitted successfully! We\'ll contact you shortly.', 'success');
      form.reset();
    } else {
      showToast('Please fix the errors before submitting.', 'error');
    }
  });
}

/* ============================================================
   16. MARQUEE AUTO-DUPLICATE
   ============================================================ */
function initMarquee() {
  $$('.marquee-track').forEach(track => {
    const items = track.innerHTML;
    track.innerHTML = items + items; // Duplicate for seamless loop
  });
}

/* ============================================================
   17. SMOOTH ANCHOR SCROLL
   ============================================================ */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(link => {
    on(link, 'click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('main-nav')?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ============================================================
   18. HOVER PARALLAX ON CARDS
   ============================================================ */
function initCardParallax() {
  $$('.card-3d').forEach(card => {
    on(card, 'mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
    });
    on(card, 'mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ============================================================
   INIT ALL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavigation();
  initTheme();
  initScrollProgress();
  initBackToTop();
  initScrollReveal();
  initCounters();
  initProgressBars();
  initFAQ();
  initSlider();
  initDeptTabs();
  initParticles();
  initContactForm();
  initAppForm();
  initMarquee();
  initSmoothScroll();
  initCardParallax();
});
