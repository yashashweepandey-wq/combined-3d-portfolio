import { el } from '../utils/dom.js';

/**
 * Minimal fixed header (Guides 2 & 3) + live mode toggles (Guide 1 Sketchbook & Walk 3D).
 */
export function createHeader(config, { onNavigate, onToggleSketch, onOpenWalk3D }) {
  const navLinks = [
    { label: 'About', target: '#about-anchor' },
    { label: 'Work', target: '#work' },
    { label: 'Projects', target: '#projects' },
    { label: 'Skills', target: '#skills' },
    { label: 'Journey', target: '#journey' },
    { label: 'Contact', target: '#contact' },
  ];

  const resumeHTML = config.links.resume
    ? `<a class="site-header__resume" href="${config.links.resume}" target="_blank" rel="noopener">Resume ↗</a>`
    : `<a class="site-header__resume" href="#contact">Contact ↗</a>`;

  const root = el(
    'header',
    'site-header',
    `
      <a href="#hero" class="site-header__wordmark" data-nav="#hero">
        <span>${config.identity.wordmark}</span><span class="site-header__dot"></span>
      </a>
      <nav class="site-header__nav" aria-label="Primary">
        ${navLinks
          .map((l) => `<a class="site-header__link" href="${l.target}" data-nav="${l.target}">${l.label}</a>`)
          .join('')}
      </nav>
      <div class="site-header__actions">
        <button type="button" class="mode-btn" id="sketchToggle" title="Toggle pencil sketchbook theme">Sketch</button>
        <button type="button" class="mode-btn" id="walk3DToggle" title="Enter walkable 3D sketchbook gallery">3D Walk</button>
        ${resumeHTML}
      </div>
    `
  );

  root.querySelectorAll('[data-nav]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      onNavigate(a.dataset.nav);
    });
  });

  const sketchBtn = root.querySelector('#sketchToggle');
  sketchBtn.addEventListener('click', () => {
    const active = onToggleSketch();
    sketchBtn.classList.toggle('is-active', active);
    sketchBtn.textContent = active ? 'Cinema' : 'Sketch';
  });

  root.querySelector('#walk3DToggle').addEventListener('click', () => {
    onOpenWalk3D();
  });

  return { root };
}
