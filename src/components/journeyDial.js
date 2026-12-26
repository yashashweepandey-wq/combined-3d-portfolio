import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { curveRiseSVG, el, sectionLabel } from '../utils/dom.js';

/**
 * Guide 3: "JOURNEY" — Blazer-blue rotating dial ring marked year by year
 * with quarter ticks, a turning black hand, white filling arc, and milestone crossfade.
 */
export function createJourneyDial(config) {
  const { journey } = config;
  const { startYear, endYear, milestones } = journey;
  const span = Math.max(1, endYear - startYear);
  const cx = 200;
  const cy = 200;
  const r = 158;
  const circumference = 2 * Math.PI * r;

  // Generate tick marks (year + quarter ticks)
  let ticksSVG = '';
  const totalTicks = span * 4;
  for (let i = 0; i <= totalTicks; i++) {
    const isMajor = i % 4 === 0;
    const frac = i / totalTicks;
    const angle = frac * Math.PI * 2 - Math.PI / 2;
    const inner = isMajor ? r - 18 : r - 9;
    const outer = r;
    const x1 = cx + Math.cos(angle) * inner;
    const y1 = cy + Math.sin(angle) * inner;
    const x2 = cx + Math.cos(angle) * outer;
    const y2 = cy + Math.sin(angle) * outer;
    ticksSVG += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? '#07080c' : 'rgba(7,8,12,0.45)'}" stroke-width="${isMajor ? 2.5 : 1.2}" />`;
    if (isMajor && i < totalTicks) {
      const lx = cx + Math.cos(angle) * (r + 22);
      const ly = cy + Math.sin(angle) * (r + 22);
      ticksSVG += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#07080c" font-family="Space Mono, monospace" font-size="11">${startYear + i / 4}</text>`;
    }
  }

  const root = el(
    'section',
    'journey',
    `
      ${curveRiseSVG('#2f66b8')}
      <div class="journey__pin" id="journeyPin">
        <div class="journey__head">
          <div>
            ${sectionLabel(journey.label, 'blue')}
            <h2 class="journey__title">${journey.title} <span class="font-accent">${journey.titleAccent}</span></h2>
          </div>
          <div class="font-mono" style="color:#ffffff">${startYear} — ${endYear}</div>
        </div>

        <div class="journey__grid">
          <div class="journey__dial-wrap">
            <svg class="journey__dial-svg" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(7,8,12,0.22)" stroke-width="5"></circle>
              <circle
                id="dialArc"
                cx="${cx}"
                cy="${cy}"
                r="${r}"
                fill="none"
                stroke="#ffffff"
                stroke-width="6"
                stroke-linecap="round"
                transform="rotate(-90 ${cx} ${cy})"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${circumference}"
              ></circle>
              ${ticksSVG}
              <g id="dialHand" transform="rotate(0 ${cx} ${cy})">
                <line x1="${cx}" y1="${cy - 68}" x2="${cx}" y2="${cy - r + 24}" stroke="#07080c" stroke-width="3.5" stroke-linecap="round"></line>
                <circle cx="${cx}" cy="${cy - r + 24}" r="6" fill="#07080c"></circle>
              </g>
            </svg>
            <div class="journey__dial-center">
              <div class="journey__year" id="dialYear">${milestones[0].yearDisplay}</div>
            </div>
          </div>

          <div class="journey__milestone">
            <div class="journey__period font-mono" id="jPeriod">${milestones[0].period}</div>
            <h3 class="journey__m-title" id="jTitle">${milestones[0].title}</h3>
            <div class="journey__m-place" id="jPlace">${milestones[0].place}</div>
            <p class="journey__m-summary" id="jSummary">${milestones[0].summary}</p>
          </div>
        </div>
      </div>
    `
  );
  root.id = 'journey';

  const arcEl = root.querySelector('#dialArc');
  const handEl = root.querySelector('#dialHand');
  const yearEl = root.querySelector('#dialYear');
  const periodEl = root.querySelector('#jPeriod');
  const titleEl = root.querySelector('#jTitle');
  const placeEl = root.querySelector('#jPlace');
  const summaryEl = root.querySelector('#jSummary');

  let curIdx = -1;

  const updateDial = (p) => {
    const deg = p * 360;
    handEl.setAttribute('transform', `rotate(${deg.toFixed(2)} ${cx} ${cy})`);
    arcEl.setAttribute('stroke-dashoffset', String((circumference * (1 - p)).toFixed(2)));

    const idx = Math.min(milestones.length - 1, Math.floor(p * milestones.length));
    if (idx !== curIdx) {
      curIdx = idx;
      const m = milestones[idx];
      yearEl.textContent = m.yearDisplay;
      periodEl.textContent = m.period;
      titleEl.textContent = m.title;
      placeEl.textContent = m.place;
      summaryEl.textContent = m.summary;
    }
  };

  updateDial(0);

  const setupScroll = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      updateDial(0.99);
      return;
    }

    ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: `+=${Math.max(2000, milestones.length * 520)}`,
      pin: root.querySelector('#journeyPin'),
      scrub: 0.6,
      anticipatePin: 1,
      onUpdate: (self) => updateDial(self.progress),
    });
  };

  return { root, setupScroll };
}
