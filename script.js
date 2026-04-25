/* ===== script.js — Portfolio Interactions ===== */
'use strict';

/* ─── Grain / Film-Noise Canvas ─── */
(function initGrain() {
  const canvas = document.getElementById('grain-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, animId;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  let lastGrain = 0;
  function drawGrain(ts) {
    animId = requestAnimationFrame(drawGrain);
    if (ts - lastGrain < 120) return; // ~8 fps — reduces CPU load
    lastGrain = ts;
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random() * 255 | 0;
      d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(drawGrain);
})();

/* ─── tsParticles ─── */
(async function initParticles() {
  if (typeof tsParticles === 'undefined') return;
  await tsParticles.load('tsparticles', {
    fpsLimit: 60,
    particles: {
      number: { value: 55, density: { enable: true, width: 1200 } },
      color: { value: '#39ff14' },
      shape: { type: 'circle' },
      opacity: { value: { min: 0.02, max: 0.12 }, animation: { enable: true, speed: 0.8, minimumValue: 0.02 } },
      size: { value: { min: 0.5, max: 2 } },
      links: {
        enable: true, distance: 140, color: '#39ff14',
        opacity: 0.06, width: 1
      },
      move: {
        enable: true, speed: 0.5, direction: 'none',
        random: true, straight: false, outModes: 'out'
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        onClick: { enable: true, mode: 'push' }
      },
      modes: {
        grab: { distance: 160, links: { opacity: 0.2 } },
        push: { quantity: 2 }
      }
    },
    detectRetina: true,
    background: { color: 'transparent' }
  });
})();

/* ─── Custom Cursor ─── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;
  let mx = 0, my = 0, fx = 0, fy = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function loop() {
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    fx += (mx - fx) * .12;
    fy += (my - fy) * .12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ─── Navbar scroll effect ─── */
(function initNav() {
  const nav = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  navLinks?.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ─── Typing Effect ─── */
(function initTyping() {
  const el = document.getElementById('typing-target');
  if (!el) return;
  const words = ['DATA ANALYST', 'DATA SCIENTIST', 'MACHINE LEARNING ENGINEER', 'DATA VISUALIZATION SPECIALIST'];
  let wi = 0, ci = 0, deleting = false;
  let cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.cssText = 'color:#39ff14;animation:blink .7s step-end infinite;margin-left:2px;';
  el.appendChild(cursor);

  const style = document.createElement('style');
  style.textContent = '@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}';
  document.head.appendChild(style);

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.firstChild?.nodeType === 3
        ? el.firstChild.textContent = word.slice(0, ci + 1)
        : el.insertBefore(document.createTextNode(word.slice(0, ci + 1)), cursor);
      ci++;
      if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
      setTimeout(type, 90);
    } else {
      if (el.firstChild?.nodeType === 3) el.firstChild.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 400); return; }
      setTimeout(type, 50);
    }
  }
  setTimeout(type, 1200);
})();

/* ─── Scroll Reveal ─── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
})();

/* ─── Skill Bar Animations ─── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar__fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => obs.observe(b));
})();

/* ─── Counter Animation (Creative DNA stats) ─── */
(function initCounters() {
  const nums = document.querySelectorAll('.dna-stat__num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const end = parseInt(el.dataset.target, 10);
      const dur = 1800;
      const step = dur / 60;
      let cur = 0;
      const timer = setInterval(() => {
        cur += end / step;
        if (cur >= end) { el.textContent = end + '+'; clearInterval(timer); }
        else el.textContent = Math.floor(cur);
      }, 16);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => obs.observe(n));
})();

/* ─── Parallax Portrait ─── */
(function initParallax() {
  const portrait = document.getElementById('hero-portrait');
  if (!portrait) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    portrait.style.transform = `translateY(${y * 0.22}px) scale(1.02)`;
  }, { passive: true });
})();

/* ─── Subtle Hero Name Tilt on mouse ─── */
(function initHeroTilt() {
  const hero = document.querySelector('.hero');
  const name = document.getElementById('hero-name');
  if (!hero || !name) return;
  hero.addEventListener('mousemove', e => {
    const { left, top, width, height } = hero.getBoundingClientRect();
    const rx = ((e.clientY - top) / height - .5) * 4;
    const ry = ((e.clientX - left) / width - .5) * -4;
    name.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    name.style.transition = 'transform .05s';
  });
  hero.addEventListener('mouseleave', () => {
    name.style.transform = 'perspective(600px) rotateX(0) rotateY(0)';
    name.style.transition = 'transform .6s ease';
  });
})();

/* ─── Contact Form ─── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const btn = document.getElementById('form-submit');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      feedback.textContent = 'Please fill in all fields.';
      feedback.style.color = '#ff4d4d';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.style.color = '#ff4d4d';
      return;
    }

    btn.textContent = 'Sending…'; btn.disabled = true;
    setTimeout(() => {
      feedback.textContent = '✓ Message sent! I\'ll get back to you soon.';
      feedback.style.color = '#39ff14';
      btn.textContent = 'Send Message →'; btn.disabled = false;
      form.reset();
      setTimeout(() => { feedback.textContent = ''; }, 5000);
    }, 1400);
  });
})();

/* ─── Smooth active nav link highlight ─── */
(function initActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav__link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    links.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
  }, { passive: true });
})();
