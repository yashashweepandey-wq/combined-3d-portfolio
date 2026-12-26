import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { curveRiseSVG, el, placeholderSilhouetteSVG, sectionLabel } from '../utils/dom.js';

/**
 * Guide 3: "Why Me, The Door" pinned ~5 screens of scroll:
 *   Blazer-blue panel -> shrinks to rounded arch -> 4 drawn counters ->
 *   arch splits into 2 3D swinging door leaves -> reveals About inside ->
 *   Guide 2 word-by-word glowing statement -> closes cleanly.
 */
export function createDoorway(config) {
  const { whyMe, about, identity } = config;

  const statementWords = about.statement.split(' ');
  const accentSet = new Set(about.accentPhrase.toLowerCase().split(/\s+/));

  const root = el(
    'section',
    'doorway',
    `
      ${curveRiseSVG('#2f66b8')}
      <div class="doorway__pin" id="doorwayPin">
        <!-- ABOUT layer inside the doorway -->
        <div class="about-reveal" id="aboutReveal">
          <div class="about-reveal__inner">
            <div>
              <div class="about-arch-frame">
                ${
                  identity.portraitSrc
                    ? `<img src="${identity.portraitSrc}" alt="${identity.fullName}" />`
                    : placeholderSilhouetteSVG('studio')
                }
              </div>
              <div class="about-arch-caption font-mono">${about.caption}</div>
            </div>
            <div>
              ${sectionLabel(about.label, 'blue')}
              <p class="about-reveal__statement" id="aboutStatement">
                ${statementWords
                  .map((w) => {
                    const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
                    const isAccent = accentSet.has(clean);
                    return `<span class="about-word${isAccent ? ' is-accent' : ''}">${w}</span>`;
                  })
                  .join(' ')}
              </p>
              <p class="about-reveal__para">${about.paragraph}</p>
              <div class="about-facts">
                ${about.facts
                  .map(
                    (f) => `
                  <div class="about-fact">
                    <div class="about-fact__key">${f.key}</div>
                    <div class="about-fact__val">${f.value}</div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Blazer-blue outer panel -->
        <div class="doorway__backdrop" id="doorBackdrop">
          <div class="doorway__grid" aria-hidden="true"></div>
          <div class="doorway__why-outline" id="whyOutline" aria-hidden="true">WHY</div>
        </div>

        <!-- 4 counters around the arch -->
        <div class="doorway__counters" id="doorCounters">
          ${whyMe.counters
            .map(
              (c, i) => `
            <div class="door-counter" data-idx="${i}">
              <div class="door-counter__num"><span class="dc-val">0</span>${c.suffix}</div>
              <div class="door-counter__rule"></div>
              <div class="door-counter__label font-mono">${c.label}</div>
            </div>`
            )
            .join('')}
        </div>

        <!-- Central arch door with 2 swinging 3D leaves -->
        <div class="door-arch" id="doorArch">
          <div class="door-arch__leaf door-arch__leaf--left" id="doorLeft"></div>
          <div class="door-arch__leaf door-arch__leaf--right" id="doorRight"></div>
          <div class="door-arch__front" id="doorFront">
            <div class="door-arch__kicker font-mono">${whyMe.kicker}</div>
            <h2 class="door-arch__title">${whyMe.title} <span class="font-accent" style="color:var(--blue-light)">${whyMe.titleAccent}</span></h2>
            <p class="door-arch__subtitle">${whyMe.subtitle}</p>
            <div class="door-arch__sig">${identity.signature}</div>
          </div>
        </div>

        <div class="doorway__hint font-mono" id="doorHint">${whyMe.hint} ↓</div>
      </div>
    `
  );
  root.id = 'about-anchor';

  const setupScroll = () => {
    const pin = root.querySelector('#doorwayPin');
    const backdrop = root.querySelector('#doorBackdrop');
    const arch = root.querySelector('#doorArch');
    const doorLeft = root.querySelector('#doorLeft');
    const doorRight = root.querySelector('#doorRight');
    const doorFront = root.querySelector('#doorFront');
    const counters = root.querySelector('#doorCounters');
    const hint = root.querySelector('#doorHint');
    const whyOutline = root.querySelector('#whyOutline');
    const aboutReveal = root.querySelector('#aboutReveal');
    const wordNodes = [...root.querySelectorAll('.about-word')];
    const numNodes = [...root.querySelectorAll('.dc-val')];

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      backdrop.style.opacity = '0';
      arch.style.opacity = '0';
      counters.style.opacity = '0';
      hint.style.opacity = '0';
      aboutReveal.style.opacity = '1';
      wordNodes.forEach((w) => w.classList.add('is-lit'));
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: '+=4200',
        scrub: 0.7,
        pin,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          // Count up the 4 metrics smoothly during the first 28% of doorway scroll
          const cp = Math.min(1, Math.max(0, (p - 0.05) / 0.25));
          whyMe.counters.forEach((c, idx) => {
            const val = c.target * cp;
            numNodes[idx].textContent = c.decimals ? val.toFixed(c.decimals) : Math.round(val);
          });

          // Word-by-word illumination inside About (Guide 2)
          const wp = Math.min(1, Math.max(0, (p - 0.52) / 0.34));
          const litCount = Math.floor(wp * wordNodes.length);
          wordNodes.forEach((node, idx) => {
            node.classList.toggle('is-lit', idx <= litCount);
          });
        },
      },
    });

    // Stage 1: Arch emerges & counters appear
    tl.fromTo(arch, { scale: 0.74, opacity: 0.2 }, { scale: 1, opacity: 1, duration: 1.0, ease: 'power2.out' })
      .fromTo(counters, { opacity: 0 }, { opacity: 1, duration: 0.6 }, '<0.2')
      .fromTo(whyOutline, { scale: 0.9, opacity: 0.15 }, { scale: 1.08, opacity: 0.32, duration: 1.0 }, '<')
      // Stage 2: Doors swing open in 3D, camera walks through into About
      .to([hint, doorFront], { opacity: 0, duration: 0.35 })
      .to(doorLeft, { rotateY: -108, filter: 'brightness(0.45)', duration: 1.1, ease: 'power2.inOut' }, '<0.08')
      .to(doorRight, { rotateY: 108, filter: 'brightness(0.45)', duration: 1.1, ease: 'power2.inOut' }, '<')
      .to(aboutReveal, { opacity: 1, duration: 0.7 }, '<0.25')
      .to([backdrop, counters, arch], { scale: 1.65, opacity: 0, duration: 1.0, ease: 'power2.in' }, '<0.25')
      // Hold About briefly so reader illuminates every word comfortably
      .to({}, { duration: 1.8 });

    return tl;
  };

  return { root, setupScroll };
}
