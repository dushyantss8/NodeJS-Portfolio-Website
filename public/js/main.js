/**
 * Core client interactions — theme, navbar, scroll, particles, typed, terminal.
 */
(function () {
  'use strict';

  const doc = document;
  const html = doc.documentElement;

  /* ---------- Loading screen ---------- */
  window.addEventListener('load', () => {
    const loader = doc.getElementById('page-loader');
    if (loader) {
      setTimeout(() => loader.classList.add('is-done'), 450);
    }
  });

  /* ---------- Theme toggle (dark default) ---------- */
  const themeToggle = doc.getElementById('theme-toggle');
  const themeIcon = doc.querySelector('[data-theme-icon]');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

  const applyTheme = (theme) => {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  };

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ---------- Navbar blur on scroll ---------- */
  const navbar = doc.getElementById('navbar');
  const backTop = doc.getElementById('back-to-top');
  const progress = doc.getElementById('scroll-progress');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    const docHeight = doc.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;

    if (navbar) navbar.classList.toggle('is-scrolled', y > 40);
    if (backTop) backTop.classList.toggle('is-visible', y > 500);
    if (progress) progress.style.width = `${pct}%`;

    // Active nav link
    const sections = doc.querySelectorAll('section[id]');
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (y >= top) current = section.getAttribute('id');
    });
    doc.querySelectorAll('.navbar .nav-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href.includes(`#${current}`));
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Close mobile nav on link click ---------- */
  doc.querySelectorAll('#primaryNav .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      const collapse = doc.getElementById('primaryNav');
      if (collapse && collapse.classList.contains('show') && window.bootstrap) {
        const instance = bootstrap.Collapse.getInstance(collapse);
        if (instance) instance.hide();
      }
    });
  });

  /* ---------- Cursor glow + follower ---------- */
  const glow = doc.getElementById('cursor-glow');
  const follower = doc.getElementById('mouse-follower');
  let fx = 0;
  let fy = 0;
  let mx = 0;
  let my = 0;

  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (glow) {
        glow.style.left = `${mx}px`;
        glow.style.top = `${my}px`;
      }
    });

    const follow = () => {
      fx += (mx - fx) * 0.18;
      fy += (my - fy) * 0.18;
      if (follower) {
        follower.style.left = `${fx}px`;
        follower.style.top = `${fy}px`;
      }
      requestAnimationFrame(follow);
    };
    follow();
  }

  /* ---------- AOS ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }

  /* ---------- Particles ---------- */
  if (window.particlesJS && doc.getElementById('particles-js') && window.PORTFOLIO_PARTICLES) {
    particlesJS('particles-js', window.PORTFOLIO_PARTICLES);
  }

  /* ---------- Typed.js ---------- */
  const typedEl = doc.getElementById('typed-roles');
  const typedData = doc.getElementById('typed-data');
  if (typedEl && typedData && window.Typed) {
    try {
      const strings = JSON.parse(typedData.textContent);
      // eslint-disable-next-line no-new
      new Typed('#typed-roles', {
        strings,
        typeSpeed: 55,
        backSpeed: 30,
        backDelay: 1600,
        loop: true,
        smartBackspace: true,
      });
    } catch (err) {
      console.warn('Typed.js init failed', err);
    }
  }

  /* ---------- Animated terminal ---------- */
  const termEl = doc.getElementById('hero-terminal');
  const termData = doc.getElementById('terminal-data');
  if (termEl && termData) {
    try {
      const commands = JSON.parse(termData.textContent);
      let index = 0;

      const runTerminal = async () => {
        const item = commands[index % commands.length];
        termEl.textContent = '';
        const prompt = `dv@ubuntu:~$ ${item.cmd}\n`;
        await typeText(termEl, prompt, 28);
        await typeText(termEl, `${item.out}\n`, 12);
        index += 1;
        setTimeout(runTerminal, 2200);
      };

      runTerminal();
    } catch (err) {
      console.warn('Terminal animation failed', err);
    }
  }

  function typeText(el, text, speed) {
    return new Promise((resolve) => {
      let i = 0;
      const tick = () => {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i += 1;
          setTimeout(tick, speed);
        } else {
          resolve();
        }
      };
      tick();
    });
  }

  /* ---------- Contribution graph placeholder ---------- */
  const graph = doc.getElementById('contrib-graph');
  if (graph) {
    const cells = 26 * 7;
    let htmlCells = '';
    for (let i = 0; i < cells; i += 1) {
      const level = Math.random() > 0.55 ? Math.ceil(Math.random() * 4) : 0;
      htmlCells += `<div class="contrib-cell${level ? ` l${level}` : ''}"></div>`;
    }
    graph.innerHTML = htmlCells;
  }
})();
