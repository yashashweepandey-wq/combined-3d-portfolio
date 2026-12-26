/**
 * Guide 2: Optional scroll-scrubbed image sequence player for a 10-second character video.
 * Loads WebP frames ahead of scroll direction, never flashes blank, and crossfades
 * neighboring frames by their fractional index.
 */
export class FrameSequencePlayer {
  constructor(canvas, config, onProgress = () => {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.config = config;
    this.onProgress = onProgress;
    this.frames = new Array(config.count).fill(null);
    this.loaded = 0;
    this.lastReadyIndex = -1;
    this.currentFloat = 0;
    this.targetFloat = 0;
    this.cursorShift = 0;
    this.active = false;
  }

  frameUrl(index) {
    const num = String(index + this.config.startIndex).padStart(this.config.padDigits, '0');
    return `${this.config.path}${this.config.prefix}${num}.${this.config.extension}`;
  }

  async preload() {
    const tasks = [];
    for (let i = 0; i < this.config.count; i++) {
      tasks.push(
        new Promise((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            this.frames[i] = img;
            this.loaded++;
            if (this.lastReadyIndex === -1) this.lastReadyIndex = i;
            this.onProgress(this.loaded / this.config.count);
            resolve();
          };
          img.onerror = () => {
            this.loaded++;
            this.onProgress(this.loaded / this.config.count);
            resolve();
          };
          img.src = this.frameUrl(i);
        })
      );
    }
    await Promise.all(tasks);
    this.active = this.frames.some(Boolean);
    if (this.active) this.render();
    return this.active;
  }

  setProgress(p) {
    const clamped = Math.max(0, Math.min(1, p));
    this.targetFloat = clamped * Math.max(0, this.config.count - 1);
  }

  setCursorShift(shift) {
    this.cursorShift = Math.max(-2, Math.min(2, shift));
  }

  tick() {
    if (!this.active) return;
    const goal = Math.max(
      0,
      Math.min(this.config.count - 1, this.targetFloat + this.cursorShift)
    );
    this.currentFloat += (goal - this.currentFloat) * 0.14;
    this.render();
  }

  getNearestReady(idx) {
    if (this.frames[idx]) return this.frames[idx];
    return this.lastReadyIndex >= 0 ? this.frames[this.lastReadyIndex] : null;
  }

  render() {
    const i0 = Math.floor(this.currentFloat);
    const i1 = Math.min(this.config.count - 1, i0 + 1);
    const frac = this.currentFloat - i0;

    const imgA = this.getNearestReady(i0);
    if (!imgA) return;
    if (this.frames[i0]) this.lastReadyIndex = i0;

    const cw = this.canvas.width;
    const ch = this.canvas.height;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, cw, ch);

    const drawFit = (img, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      const scale = Math.min(cw / img.width, ch / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (cw - dw) / 2;
      const dy = ch - dh;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    drawFit(imgA, 1);
    const imgB = this.frames[i1];
    if (imgB && frac > 0.01) drawFit(imgB, frac);
  }
}
