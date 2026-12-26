import { curveRiseSVG, el, sectionLabel, showToast } from '../utils/dom.js';

/**
 * Guide 3 Contact & Footer: Centered closing statement, copy-email pill with toast,
 * verified links only (hides empty URLs), script signature, live local clock, Back to top.
 */
export function createContact(config, { onTop }) {
  const { contact, identity, links } = config;
  const year = new Date().getFullYear();

  const socialItems = [
    links.github ? `<a href="${links.github}" target="_blank" rel="noopener">GitHub ↗</a>` : '',
    links.linkedin ? `<a href="${links.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>` : '',
    links.resume ? `<a href="${links.resume}" target="_blank" rel="noopener">Resume ↗</a>` : '',
  ]
    .filter(Boolean)
    .join('');

  const root = el(
    'footer',
    'contact',
    `
      ${curveRiseSVG('#0a0b0f')}
      <div class="contact__glow" aria-hidden="true"></div>
      <div class="contact__center">
        ${sectionLabel(contact.label, 'blue')}
        <h2 class="contact__headline">
          ${contact.headline}
          <span class="font-accent">${contact.headlineAccent}</span>
        </h2>
        <p class="contact__sub">${contact.subline}</p>

        <button type="button" class="contact__email-pill" id="copyEmailBtn" title="Copy email address">
          <span>${links.email}</span>
          <span class="font-mono" style="font-size:10px;opacity:0.55">Copy</span>
        </button>

        <div class="contact__links font-mono">
          ${socialItems || `<span style="opacity:0.45">Add GitHub / LinkedIn / Resume URLs in src/config/portfolio.js</span>`}
        </div>

        <div class="contact__sig">${identity.signature}</div>
      </div>

      <div class="contact__footer font-mono">
        <span>© ${year} ${identity.fullName}</span>
        <span id="liveClock">--:--:--</span>
        <button type="button" class="font-mono" id="backToTop">Back to top ↑</button>
      </div>
    `
  );
  root.id = 'contact';

  root.querySelector('#copyEmailBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      showToast('Email copied to clipboard');
    } catch {
      showToast(links.email);
    }
  });

  root.querySelector('#backToTop').addEventListener('click', onTop);

  const clockEl = root.querySelector('#liveClock');
  const tickClock = () => {
    try {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: identity.timezone || undefined,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `${identity.location} · ${formatted}`;
    } catch {
      clockEl.textContent = new Date().toLocaleTimeString();
    }
  };
  tickClock();
  const interval = setInterval(tickClock, 1000);

  return {
    root,
    destroy() {
      clearInterval(interval);
    },
  };
}
