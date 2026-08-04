/* =========================================================
   SHAJID HASAN SHIHAB — PORTFOLIO SCRIPT
   Vanilla JS: nav, typing effect, reveal-on-scroll, skill bars,
   project filtering, contact form validation, network bg canvas.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Navbar scroll state ---------------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    toggleBackToTop();
    highlightActiveNav();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile hamburger menu ---------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------------- Active nav link on scroll ---------------- */
  const sections = document.querySelectorAll('main section, .hero');
  const navAnchors = document.querySelectorAll('.nav-link');

  function highlightActiveNav(){
    let currentId = 'home';
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navAnchors.forEach(link => {
      link.classList.toggle('active-link', link.dataset.section === currentId);
    });
  }

  /* ---------------- Typing animation for roles ---------------- */
  const roles = [
    'Cybersecurity Enthusiast',
    'Network Engineer',
    'Robotics Developer',
    'IoT Developer',
    'Computer Vision Enthusiast'
  ];
  const typedEl = document.getElementById('typedRole');
  let roleIndex = 0, charIndex = 0, isDeleting = false;

  function typeLoop(){
    const currentWord = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedEl.textContent = currentWord.substring(0, charIndex);

    let delay = isDeleting ? 40 : 85;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 1400;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    setTimeout(typeLoop, delay);
  }
  typeLoop();

  /* ---------------- Scroll reveal (IntersectionObserver) ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Animated stat counters ---------------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => statObserver.observe(el));

  function animateCount(el){
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();

    function step(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------------- Animated skill bars ---------------- */
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.dataset.level + '%';
        skillObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  skillFills.forEach(el => skillObserver.observe(el));

  /* ---------------- Project filtering ---------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const cats = card.dataset.category.split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------------- Contact form validation ---------------- */
  const form = document.getElementById('contactForm');
  const fields = {
    name: { el: document.getElementById('name'), error: document.getElementById('nameError') },
    email: { el: document.getElementById('email'), error: document.getElementById('emailError') },
    subject: { el: document.getElementById('subject'), error: document.getElementById('subjectError') },
    message: { el: document.getElementById('message'), error: document.getElementById('messageError') },
  };
  const formSuccess = document.getElementById('formSuccess');
  const submitText = document.getElementById('submitText');

  function setError(field, message){
    fields[field].el.closest('.form-group').classList.toggle('error', Boolean(message));
    fields[field].error.textContent = message || '';
  }

  function validateForm(){
    let valid = true;

    if (fields.name.el.value.trim().length < 2) {
      setError('name', 'Please enter your name.');
      valid = false;
    } else setError('name', '');

    const emailVal = fields.email.el.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setError('email', 'Please enter a valid email.');
      valid = false;
    } else setError('email', '');

    if (fields.subject.el.value.trim().length < 3) {
      setError('subject', 'Subject is too short.');
      valid = false;
    } else setError('subject', '');

    if (fields.message.el.value.trim().length < 10) {
      setError('message', 'Message should be at least 10 characters.');
      valid = false;
    } else setError('message', '');

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.classList.remove('show');

    if (!validateForm()) return;

    submitText.textContent = 'Sending...';
    setTimeout(() => {
      submitText.textContent = 'Send Message';
      formSuccess.classList.add('show');
      form.reset();
    }, 900);
  });

  Object.values(fields).forEach(({ el }) => {
    el.addEventListener('input', () => {
      const key = Object.keys(fields).find(k => fields[k].el === el);
      if (el.closest('.form-group').classList.contains('error')) {
        setError(key, '');
      }
    });
  });

  /* ---------------- Back to top button ---------------- */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop(){
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- GitHub contribution graph placeholder ---------------- */
  const graph = document.getElementById('contribGraph');
  if (graph) {
    const weeks = 52;
    for (let i = 0; i < weeks * 7; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      const intensity = Math.random();
      if (intensity > 0.85) cell.style.background = 'rgba(0,217,255,0.9)';
      else if (intensity > 0.65) cell.style.background = 'rgba(0,217,255,0.55)';
      else if (intensity > 0.45) cell.style.background = 'rgba(0,217,255,0.28)';
      graph.appendChild(cell);
    }
  }

  /* ---------------- Animated network background (canvas) ---------------- */
  const canvas = document.getElementById('netCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resizeCanvas(){
    width = canvas.width = window.innerWidth;
    height = canvas.height = Math.max(window.innerHeight, document.body.scrollHeight * 0);
    height = canvas.height = window.innerHeight;
  }

  function initParticles(){
    const count = Math.min(60, Math.floor(window.innerWidth / 24));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));
  }

  function drawNetwork(){
    ctx.clearRect(0, 0, width, height);
    const maxDist = 150;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.strokeStyle = `rgba(0,217,255,${0.12 * (1 - dist / maxDist)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      ctx.fillStyle = 'rgba(0,217,255,0.55)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!prefersReducedMotion) requestAnimationFrame(drawNetwork);
  }

  resizeCanvas();
  initParticles();
  drawNetwork();

  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
    if (prefersReducedMotion) drawNetwork();
  });

});
