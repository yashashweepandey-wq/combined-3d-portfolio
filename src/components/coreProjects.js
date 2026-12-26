import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { curveRiseSVG, el, sectionLabel } from '../utils/dom.js';

/**
 * Guide 3 Core Projects Stage (1 project at a time, 3 beats, clickable tabs, live animated
 * product browser mock) fused with Guide 2 3D mouse-tilting card motion.
 */
export function createCoreProjects(config) {
  const projects = config.coreProjects;
  const total = String(projects.length).padStart(2, '0');

  const root = el(
    'section',
    'core-projects',
    `
      ${curveRiseSVG('#0a0b0f')}
      <div class="core-projects__pin" id="corePin">
        <div class="core-projects__top">
          ${sectionLabel('Core projects', 'blue')}
          <div class="font-mono"><span id="coreCounter">01</span> / ${total}</div>
        </div>

        <div class="core-projects__stage">
          <div>
            <div class="core-proj__kind font-mono" id="coreKind"></div>
            <h2 class="core-proj__name" id="coreName"></h2>
            <p class="core-proj__hook" id="coreHook"></p>

            <div class="core-beat">
              <div class="core-beat__label font-mono" id="coreBeatLabel"></div>
              <p class="core-beat__text" id="coreBeatText"></p>
            </div>

            <div class="core-dots" id="coreDots">
              <span class="core-dot is-active"></span>
              <span class="core-dot"></span>
              <span class="core-dot"></span>
            </div>

            <div class="core-stack font-mono" id="coreStack"></div>
            <div id="coreActionWrap"></div>
          </div>

          <div class="core-browser-wrap">
            <div class="core-browser-glow" aria-hidden="true"></div>
            <div class="core-browser" id="coreBrowser">
              <div class="core-browser__bar">
                <span class="core-browser__dot"></span>
                <span class="core-browser__dot"></span>
                <span class="core-browser__dot"></span>
                <span class="core-browser__url" id="coreUrl"></span>
              </div>
              <div class="core-browser__body" id="coreMockBody"></div>
            </div>
          </div>
        </div>

        <div class="core-tabs" id="coreTabs">
          ${projects
            .map(
              (p, i) => `
            <button type="button" class="core-tab${i === 0 ? ' is-active' : ''}" data-idx="${i}">
              <span class="core-tab__num">0${i + 1}</span>
              <span>${p.name}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>
    `
  );
  root.id = 'projects';

  const counterEl = root.querySelector('#coreCounter');
  const kindEl = root.querySelector('#coreKind');
  const nameEl = root.querySelector('#coreName');
  const hookEl = root.querySelector('#coreHook');
  const beatLabelEl = root.querySelector('#coreBeatLabel');
  const beatTextEl = root.querySelector('#coreBeatText');
  const dots = [...root.querySelectorAll('.core-dot')];
  const stackEl = root.querySelector('#coreStack');
  const actionWrap = root.querySelector('#coreActionWrap');
  const urlEl = root.querySelector('#coreUrl');
  const mockBody = root.querySelector('#coreMockBody');
  const browser = root.querySelector('#coreBrowser');
  const tabs = [...root.querySelectorAll('.core-tab')];

  let curProj = -1;
  let curBeat = -1;

  const renderMock = (preset, beatIdx) => {
    if (preset === 'scanner') {
      const pct = beatIdx === 0 ? 35 : beatIdx === 1 ? 72 : 100;
      const status = beatIdx === 0 ? 'SIH 2026 · Team brief' : beatIdx === 1 ? 'Building Sportfit UI...' : 'Shortlisted · Internal Round';
      mockBody.innerHTML = `
        <div class="font-mono" style="color:#4f88d8;text-align:center">${status}</div>
        <div class="mock-ring" style="--ring-pct:${pct}%">
          <div class="mock-ring__inner">${pct === 100 ? '✓' : pct + '%'}</div>
        </div>
        <div style="height:8px;border-radius:99px;background:#edf1f8;overflow:hidden;max-width:260px;margin:0 auto;width:100%">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#2f66b8,#b3202c);transition:width 0.45s"></div>
        </div>
      `;
      return;
    }

    if (preset === 'heatmap') {
      const cells = Array.from({ length: 24 }, (_, idx) => {
        const threshold = (beatIdx + 1) * 7;
        let cls = 'mock-cell';
        if (idx < threshold && idx % 5 === 0) cls += ' is-peak';
        else if (idx < threshold && idx % 3 === 0) cls += ' is-high';
        else if (idx < threshold + 3) cls += ' is-mid';
        return `<span class="${cls}"></span>`;
      }).join('');
      const caption = beatIdx === 0 ? 'AICTE | IBM SkillsBuild' : beatIdx === 1 ? 'ML & Applied AI modules' : 'Certified · 04 Sep 2026';
      mockBody.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="font-mono" style="color:#2f66b8">${caption}</span>
          <span class="font-mono" style="color:#b3202c">Stage 0${beatIdx + 1}</span>
        </div>
        <div class="mock-heatmap">${cells}</div>
      `;
      return;
    }

    // Web-Designing with AI mock
    mockBody.innerHTML = `
      <div class="mock-chat">
        <div class="mock-bubble mock-bubble--user">Anudip Foundation · Web-Designing with AI (58 hrs)</div>
        <div class="mock-bubble mock-bubble--bot">${
          beatIdx === 0
            ? 'Supported by Cisco CSR · Ghaziabad Skill & Career Center'
            : beatIdx === 1
            ? 'Combining clean web layouts with AI-assisted design workflows...'
            : 'Ready: Practical web-design portfolio & responsive layouts.'
        }</div>
        ${
          beatIdx >= 1
            ? `<div class="mock-bubble mock-bubble--bot" style="border-color:${beatIdx >= 2 ? '#b3202c' : 'rgba(47,102,184,0.35)'};background:${beatIdx >= 2 ? '#fff4f5' : '#f4f7fc'}">${
                beatIdx >= 2 ? 'Awarded Certificate of Merit — Grade A1 (17 Oct 2026).' : 'Iterating responsive hierarchy, spacing, and typography...'
              }</div>`
            : `<div style="display:flex;gap:8px;margin-top:4px"><span class="font-mono" style="padding:5px 10px;border-radius:99px;background:#eef3fb;color:#2f66b8">58 hrs</span><span class="font-mono" style="padding:5px 10px;border-radius:99px;background:#fff1f2;color:#b3202c">Grade A1</span></div>`
        }
      </div>
    `;
  };

  const applyState = (pIdx, bIdx) => {
    const proj = projects[pIdx];
    const beat = proj.beats[bIdx];
    const projChanged = pIdx !== curProj;
    if (projChanged) {
      curProj = pIdx;
      counterEl.textContent = String(pIdx + 1).padStart(2, '0');
      kindEl.textContent = proj.kind;
      nameEl.textContent = proj.name;
      hookEl.textContent = proj.hook;
      stackEl.innerHTML = proj.stack.map((s) => `<span>${s}</span>`).join('<span>·</span>');
      urlEl.textContent = proj.urlLabel;
      actionWrap.innerHTML = proj.githubUrl
        ? `<a class="pill-cta pill-cta--blue" href="${proj.githubUrl}" target="_blank" rel="noopener"><span>View on GitHub</span><span class="pill-cta__icon">↗</span></a>`
        : '';
      tabs.forEach((t, idx) => t.classList.toggle('is-active', idx === pIdx));
    }
    if (projChanged || bIdx !== curBeat) {
      curBeat = bIdx;
      beatLabelEl.textContent = beat.label;
      beatTextEl.textContent = beat.text;
      dots.forEach((d, idx) => d.classList.toggle('is-active', idx === bIdx));
    }
    renderMock(proj.mockPreset, bIdx);
  };

  applyState(0, 0);

  // Guide 2 subtle 3D mouse-tilt on browser card
  browser.addEventListener('pointermove', (e) => {
    const rect = browser.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    browser.style.transform = `rotateY(${x * 9}deg) rotateX(${y * -7}deg)`;
  });
  browser.addEventListener('pointerleave', () => {
    browser.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });

  // Clickable bottom tabs
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.idx);
      applyState(idx, 0);
    });
  });

  const setupScroll = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: `+=${projects.length * 1150}`,
      pin: root.querySelector('#corePin'),
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const totalBeats = projects.length * 3;
        const g = Math.min(totalBeats - 1, Math.floor(self.progress * totalBeats));
        const pIdx = Math.floor(g / 3);
        const bIdx = g % 3;
        applyState(pIdx, bIdx);
      },
    });
  };

  return { root, setupScroll };
}
