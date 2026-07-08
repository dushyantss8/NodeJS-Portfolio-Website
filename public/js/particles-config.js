/**
 * Particles.js background configuration (dark, cyan/blue).
 */
window.PORTFOLIO_PARTICLES = {
  particles: {
    number: { value: 55, density: { enable: true, value_area: 900 } },
    color: { value: ['#3B82F6', '#06B6D4', '#94A3B8'] },
    shape: { type: 'circle' },
    opacity: { value: 0.35, random: true },
    size: { value: 2.5, random: true },
    line_linked: {
      enable: true,
      distance: 140,
      color: '#3B82F6',
      opacity: 0.15,
      width: 1,
    },
    move: {
      enable: true,
      speed: 1.1,
      direction: 'none',
      random: true,
      straight: false,
      out_mode: 'out',
      bounce: false,
    },
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: { enable: true, mode: 'grab' },
      onclick: { enable: true, mode: 'push' },
      resize: true,
    },
    modes: {
      grab: { distance: 140, line_linked: { opacity: 0.35 } },
      push: { particles_nb: 3 },
    },
  },
  retina_detect: true,
};
