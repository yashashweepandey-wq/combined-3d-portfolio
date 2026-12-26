/**
 * Small DOM helpers and curved SVG page-rise divider (Guide 3).
 */
export function el(tag, className = '', html = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html) node.innerHTML = html;
  return node;
}

export function sectionLabel(text, variant = 'blue') {
  const dotClass = variant === 'ox' ? 'section-label__dot section-label__dot--ox' : 'section-label__dot';
  return `<span class="section-label"><span class="${dotClass}"></span><span>${text}</span><span class="section-label__line"></span></span>`;
}

export function curveRiseSVG(fillColor) {
  return `
    <div class="curve-rise" aria-hidden="true">
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
        <path d="M0,200 L0,145 Q720,-60 1440,145 L1440,200 Z" fill="${fillColor}"></path>
      </svg>
    </div>
  `;
}

export function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = el('div', 'toast');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-show'), 2200);
}

/**
 * Generates a refined editorial figure SVG placeholder so the hero & doorway
 * look intentional immediately, before the user drops in portrait.png or sketch-avatar.png.
 */
export function placeholderSilhouetteSVG(mode = 'studio') {
  if (mode === 'sketch') {
    return `
      <svg class="hero__silhouette" viewBox="0 0 360 540" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Placeholder sketch portrait">
        <g stroke="#161618" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M180 76c34 0 56 26 56 62 0 38-22 68-56 68s-56-30-56-68c0-36 22-62 56-62Z" fill="#ffffff"/>
          <path d="M130 120c14-34 40-52 68-48 24 4 38 22 40 46-20-16-44-22-72-18-16 2-28 10-36 20Z" fill="#161618"/>
          <path d="M158 140h10M194 140h10" stroke-width="3"/>
          <path d="M168 168c8 7 18 7 26 0" stroke-width="2.4"/>
          <path d="M156 204v28M204 204v28"/>
          <path d="M84 538l16-248c3-36 24-56 56-64h48c32 8 53 28 56 64l16 248" fill="#ffffff"/>
          <path d="M156 226l24 88 24-88" fill="#ffffff"/>
          <path d="M142 226l38 118 38-118" stroke-width="2.6"/>
          <path d="M138 246l-18 142M222 246l18 142" stroke-dasharray="6 6" opacity="0.45"/>
          <path d="M108 320l22 18M112 340l20 16M250 320l-22 18" stroke-width="1.6" opacity="0.5"/>
        </g>
        <text x="180" y="510" text-anchor="middle" fill="#161618" font-family="Space Mono, monospace" font-size="11" letter-spacing="2">DROP SKETCH-AVATAR.PNG</text>
      </svg>
    `;
  }

  return `
    <svg class="hero__silhouette" viewBox="0 0 380 560" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Placeholder portrait figure">
      <defs>
        <linearGradient id="suitGrad" x1="190" y1="210" x2="190" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1e2430"/>
          <stop offset="55%" stop-color="#0d1017"/>
          <stop offset="100%" stop-color="#050608"/>
        </linearGradient>
        <linearGradient id="rimBlue" x1="60" y1="90" x2="320" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#84afe5" stop-opacity="0.72"/>
          <stop offset="48%" stop-color="#ede6df" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#b3202c" stop-opacity="0.72"/>
        </linearGradient>
        <radialGradient id="headShade" cx="44%" cy="34%" r="64%">
          <stop offset="0%" stop-color="#2c3342"/>
          <stop offset="68%" stop-color="#141821"/>
          <stop offset="100%" stop-color="#07080c"/>
        </radialGradient>
      </defs>
      <!-- Sculpted neck -->
      <path d="M164 196 L164 252 L216 252 L216 196 Z" fill="#0d1118"/>
      <!-- Tailored blazer shoulders & torso -->
      <path d="M36 560 L64 316 C70 264 106 234 156 226 L190 278 L224 226 C274 234 310 264 316 316 L344 560 Z" fill="url(#suitGrad)" stroke="url(#rimBlue)" stroke-width="1.6"/>
      <!-- Crisp lapels & inner shirt V -->
      <path d="M156 226 L190 368 L224 226" fill="#090c12" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"/>
      <path d="M156 226 L132 254 L182 376" stroke="rgba(132,175,229,0.32)" stroke-width="1.2" fill="none"/>
      <path d="M224 226 L248 254 L198 376" stroke="rgba(179,32,44,0.32)" stroke-width="1.2" fill="none"/>
      <!-- Sculpted oval head silhouette with soft side rim -->
      <path d="M190 58 C230 58 252 92 250 134 C248 176 224 212 190 212 C156 212 132 176 130 134 C128 92 150 58 190 58 Z" fill="url(#headShade)" stroke="url(#rimBlue)" stroke-width="1.5"/>
    </svg>
  `;
}

/**
 * Generates crisp procedural canvas artwork for Work Reel screens and
 * 3D Sketchbook gallery frames so there are zero broken images out of the box.
 */
export function drawProceduralScreen(canvas, preset = 'workspace', title = '', kind = '', sketchMode = false) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  if (sketchMode) {
    ctx.fillStyle = '#faf7f1';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#161618';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      const y = 78 + i * 32;
      ctx.moveTo(42, y);
      ctx.lineTo(w - 42, y + ((i % 2) * 3 - 1.5));
      ctx.strokeStyle = 'rgba(22,22,24,0.14)';
      ctx.stroke();
    }
    // Hand-drawn geometric motif
    ctx.strokeStyle = preset === 'spatial' || preset === 'sketch' ? '#8c0f1a' : '#2f66b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.5, 68, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#161618';
    ctx.strokeRect(w * 0.14, h * 0.34, w * 0.36, h * 0.36);

    ctx.fillStyle = '#161618';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText(title || 'Sketch Plate', 46, h - 72);
    ctx.font = '13px monospace';
    ctx.fillText((kind || 'ARCHIVE').toUpperCase(), 46, h - 46);
    return;
  }

  // Dark cinematic studio screen
  const isOx = preset === 'spatial' || preset === 'tokens' || preset === 'mobile' || preset === 'portal';
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#0a0b10');
  grad.addColorStop(0.55, isOx ? '#26080d' : '#0f1c33');
  grad.addColorStop(1, '#07080c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Ambient glow orb
  const orb = ctx.createRadialGradient(w * 0.68, h * 0.4, 16, w * 0.68, h * 0.4, w * 0.45);
  orb.addColorStop(0, isOx ? 'rgba(179,32,44,0.52)' : 'rgba(132,175,229,0.5)');
  orb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Distinct UI motif per preset
  ctx.strokeStyle = isOx ? 'rgba(237,230,223,0.45)' : 'rgba(163,196,241,0.55)';
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  if (preset === 'analytics' || preset === 'pipeline') {
    for (let i = 0; i < 6; i++) {
      const bh = 48 + ((i * 37) % 120);
      ctx.fillRect(w * 0.52 + i * 38, h * 0.68 - bh, 24, bh);
    }
  } else if (preset === 'spatial' || preset === 'sketch') {
    ctx.lineWidth = 1.6;
    for (let r = 36; r <= 126; r += 30) {
      ctx.beginPath();
      ctx.ellipse(w * 0.68, h * 0.44, r * 1.35, r * 0.62, -0.25, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.fillRect(w * 0.5, h * 0.24, w * 0.36, h * 0.34);
    ctx.strokeRect(w * 0.5, h * 0.24, w * 0.36, h * 0.34);
  }

  // Title & label
  ctx.fillStyle = isOx ? '#b3202c' : '#84afe5';
  ctx.font = '13px monospace';
  ctx.fillText((kind || 'WORK').toUpperCase(), 42, h - 82);

  ctx.fillStyle = '#f4f4f2';
  ctx.font = '400 34px Georgia, serif';
  ctx.fillText(title || 'Project Showcase', 42, h - 42);
}
