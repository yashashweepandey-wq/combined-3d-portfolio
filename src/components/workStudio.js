import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { curveRiseSVG, drawProceduralScreen, el, sectionLabel } from '../utils/dom.js';

/**
 * Guide 3: "WORK, THE STUDIO" — Dark reflective studio with a 3D curved reel of films/screens.
 * Every screen bends away on entry/exit (rotateY + z curve) and mirrors onto the glossy floor.
 */
export function createWorkStudio(config) {
  const items = config.workReel;
  const total = String(items.length).padStart(2, '0');

  const root = el(
    'section',
    'work-studio',
    `
      ${curveRiseSVG('#050304')}
      <div class="work-studio__pin" id="workPin">
        <div class="work-studio__head">
          <div>
            ${sectionLabel('Selected work', 'blue')}
            <div class="font-mono" style="margin-top:8px;opacity:0.62">Now screening</div>
          </div>
          <div class="work-studio__counter"><span id="reelCurrent">01</span> <span style="opacity:0.3">/ ${total}</span></div>
        </div>

        <div class="work-studio__stage">
          <div class="reel-track" id="reelTrack"></div>
        </div>

        <div class="work-studio__foot">
          <div>
            <div class="font-mono" style="color:var(--blue-main)" id="reelKind">${items[0].kind}</div>
            <h3 class="work-studio__title" id="reelTitle">${items[0].title}</h3>
            <p class="work-studio__summary" id="reelSummary">${items[0].summary}</p>
          </div>
          <button type="button" class="pill-cta pill-cta--blue" id="reelExpand">
            <span>Watch full screen</span>
            <span class="pill-cta__icon" aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      <div class="lightbox" id="workLightbox" role="dialog" aria-modal="true" aria-label="Project preview">
        <div class="lightbox__panel glass-surface">
          <div class="lightbox__media" id="lightboxMedia"></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
            <div>
              <div class="font-mono" style="color:var(--blue-main)" id="lbKind"></div>
              <div class="font-serif" style="font-size:26px" id="lbTitle"></div>
            </div>
            <button type="button" class="mode-btn is-active" id="lbClose">Close ✕</button>
          </div>
        </div>
      </div>
    `
  );
  root.id = 'work';

  const track = root.querySelector('#reelTrack');
  const currentEl = root.querySelector('#reelCurrent');
  const kindEl = root.querySelector('#reelKind');
  const titleEl = root.querySelector('#reelTitle');
  const summaryEl = root.querySelector('#reelSummary');
  const lightbox = root.querySelector('#workLightbox');
  const lbMedia = root.querySelector('#lightboxMedia');
  const lbKind = root.querySelector('#lbKind');
  const lbTitle = root.querySelector('#lbTitle');

  let activeIdx = 0;
  let sketchMode = false;
  const cardData = [];

  const renderCardMedia = (container, item) => {
    container.innerHTML = '';
    if (item.media?.src && item.media.type === 'video') {
      const v = document.createElement('video');
      v.src = item.media.src;
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.autoplay = true;
      container.appendChild(v);
      return;
    }
    if (item.media?.src && item.media.type === 'image') {
      const img = document.createElement('img');
      img.src = item.media.src;
      img.alt = item.title;
      container.appendChild(img);
      return;
    }
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 400;
    drawProceduralScreen(c, item.media.preset, item.title, item.kind, sketchMode);
    container.appendChild(c);
  };

  items.forEach((item, i) => {
    const card = el(
      'article',
      'reel-card',
      `<div class="reel-card__screen"></div><div class="reel-card__reflection"></div>`
    );
    const screen = card.querySelector('.reel-card__screen');
    const refl = card.querySelector('.reel-card__reflection');
    renderCardMedia(screen, item);
    renderCardMedia(refl, item);

    card.addEventListener('click', () => openLightbox(i));
    track.appendChild(card);
    cardData.push({ card, screen, refl, item });
  });

  const openLightbox = (idx) => {
    const item = items[idx];
    lbKind.textContent = item.kind;
    lbTitle.textContent = item.title;
    renderCardMedia(lbMedia, item);
    lightbox.classList.add('is-open');
    document.body.classList.add('lock-scroll');
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lock-scroll');
  };

  root.querySelector('#reelExpand').addEventListener('click', () => openLightbox(activeIdx));
  root.querySelector('#lbClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  const positionReel = (progress) => {
    const pos = progress * (items.length - 1);
    const spacing = Math.min(620, window.innerWidth * 0.78);
    cardData.forEach(({ card }, i) => {
      const offset = i - pos;
      const absOff = Math.abs(offset);
      const x = offset * spacing;
      const rotY = Math.max(-52, Math.min(52, offset * -28));
      const z = -Math.pow(absOff, 1.35) * 180;
      const scale = Math.max(0.68, 1 - absOff * 0.14);
      const opacity = absOff > 2.3 ? 0 : Math.max(0.15, 1 - absOff * 0.42);
      card.style.transform = `translate(calc(-50% + ${x}px), -50%) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = Math.round(100 - absOff * 10);
    });

    const nearest = Math.round(pos);
    if (nearest !== activeIdx && items[nearest]) {
      activeIdx = nearest;
      currentEl.textContent = String(nearest + 1).padStart(2, '0');
      kindEl.textContent = items[nearest].kind;
      titleEl.textContent = items[nearest].title;
      summaryEl.textContent = items[nearest].summary;
    }
  };

  positionReel(0);

  const setupScroll = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: `+=${Math.max(2400, items.length * 420)}`,
      pin: root.querySelector('#workPin'),
      scrub: 0.6,
      anticipatePin: 1,
      onUpdate: (self) => positionReel(self.progress),
    });
  };

  const setSketchMode = (enabled) => {
    sketchMode = enabled;
    cardData.forEach(({ screen, refl, item }) => {
      renderCardMedia(screen, item);
      renderCardMedia(refl, item);
    });
  };

  return { root, setupScroll, setSketchMode };
}
