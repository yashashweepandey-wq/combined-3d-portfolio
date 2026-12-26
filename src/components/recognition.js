import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { curveRiseSVG, el, sectionLabel } from '../utils/dom.js';

/**
 * Guide 3: "RECOGNITION" — Left: giant rolling serif achievement number + progress bar.
 * Right: certifications register filling line by line with self-drawing hairlines.
 */
export function createRecognition(config) {
  const { recognition } = config;
  const achievements = recognition.achievements;
  const certs = recognition.certifications;
  const aTotal = String(achievements.length).padStart(2, '0');
  const cTotal = String(certs.length).padStart(2, '0');

  const root = el(
    'section',
    'recognition',
    `
      ${curveRiseSVG('#050304')}
      <div class="recognition__pin" id="recognitionPin">
        <div>
          ${sectionLabel(recognition.label, 'ox')}
          <h2 class="recognition__title">${recognition.title} <span class="font-accent">${recognition.titleAccent}</span></h2>
        </div>

        <div class="recognition__grid">
          <div>
            <div class="rec-big-num" id="recNum">${achievements[0].number}</div>
            <div class="rec-caption" id="recCaption">${achievements[0].caption}</div>
            <div class="font-mono" style="color:var(--text-dim)" id="recSub">${achievements[0].subline}</div>
            <div class="rec-progress"><div class="rec-progress__fill" id="recFill"></div></div>
            <div class="font-mono" style="margin-top:12px;color:var(--blue-main)" id="recCount">01 / ${aTotal} · Achievements</div>
          </div>

          <div class="cert-list">
            <div class="cert-list__head font-mono">
              <span>Certifications Register</span>
              <span id="certCount">01 / ${cTotal}</span>
            </div>
            ${certs
              .map(
                (c, i) => `
              <div class="cert-row" data-idx="${i}">
                <span class="font-mono" style="color:var(--blue-main)">${String(i + 1).padStart(2, '0')}</span>
                <span class="cert-row__name">${c.name}</span>
                <span class="cert-row__issuer font-mono">${c.issuer}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `
  );
  root.id = 'recognition';

  const numEl = root.querySelector('#recNum');
  const capEl = root.querySelector('#recCaption');
  const subEl = root.querySelector('#recSub');
  const fillEl = root.querySelector('#recFill');
  const countEl = root.querySelector('#recCount');
  const certCountEl = root.querySelector('#certCount');
  const certRows = [...root.querySelectorAll('.cert-row')];

  const update = (p) => {
    const aIdx = Math.min(achievements.length - 1, Math.floor(p * achievements.length));
    const a = achievements[aIdx];
    numEl.textContent = a.number;
    capEl.textContent = a.caption;
    subEl.textContent = a.subline;
    fillEl.style.width = `${((aIdx + 1) / achievements.length) * 100}%`;
    countEl.textContent = `${String(aIdx + 1).padStart(2, '0')} / ${aTotal} · Achievements`;

    const shown = Math.max(1, Math.min(certs.length, Math.ceil(p * certs.length)));
    certCountEl.textContent = `${String(shown).padStart(2, '0')} / ${cTotal}`;
    certRows.forEach((row, idx) => {
      row.classList.toggle('is-shown', idx < shown);
      row.classList.toggle('is-newest', idx === shown - 1);
    });
  };

  update(0);

  const setupScroll = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      update(1);
      return;
    }

    ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: '+=2000',
      pin: root.querySelector('#recognitionPin'),
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => update(self.progress),
    });
  };

  return { root, setupScroll };
}
