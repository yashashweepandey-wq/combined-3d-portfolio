import { el } from '../utils/dom.js';

/**
 * Guide 2: Preloader with large percentage counter.
 */
export function createPreloader() {
  const root = el(
    'div',
    'preloader',
    `
      <div class="preloader__inner">
        <div class="font-mono" style="opacity:0.65">Preparing Experience</div>
        <div class="preloader__count" id="preloaderCount">0%</div>
        <div class="preloader__bar"><div class="preloader__fill" id="preloaderFill"></div></div>
      </div>
    `
  );

  const countEl = root.querySelector('#preloaderCount');
  const fillEl = root.querySelector('#preloaderFill');

  return {
    root,
    setProgress(pct) {
      const val = Math.max(0, Math.min(100, Math.round(pct * 100)));
      countEl.textContent = `${val}%`;
      fillEl.style.width = `${val}%`;
    },
    finish() {
      this.setProgress(1);
      setTimeout(() => root.classList.add('is-done'), 220);
    },
  };
}
