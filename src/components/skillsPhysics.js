import { curveRiseSVG, el, sectionLabel } from '../utils/dom.js';

/**
 * Guide 3 Interactive glossy physics balls (3 tones: black, blazer blue, white)
 * layered over Guide 2's large sliding outlined skill names marquee.
 * Fixed 60 Hz step solver with gravity, wall/floor bounce, 6-iteration circle collision,
 * cursor push, and click/touch drag-and-throw. Only simulates while on screen.
 */
export function createSkillsPhysics(config) {
  const { skills } = config;
  const marqueeWords = [...skills.marquee, ...skills.marquee];

  const root = el(
    'section',
    'skills',
    `
      ${curveRiseSVG('#f4f4f2')}
      <div class="skills__head">
        <div>
          ${sectionLabel('Skills', 'blue')}
          <h2 class="skills__title">${skills.title} <span class="font-accent">${skills.titleAccent}</span></h2>
        </div>
        <div>
          <div class="skills__legend">
            <span class="skills__swatch"><i style="background:#07080c"></i>${skills.groups.black.label}</span>
            <span class="skills__swatch"><i style="background:#84afe5"></i>${skills.groups.blue.label}</span>
            <span class="skills__swatch"><i style="background:#ffffff;border:1px solid #07080c"></i>${skills.groups.white.label}</span>
          </div>
          <div class="font-mono" style="margin-top:8px;text-align:right;color:#555a66">${skills.hint}</div>
        </div>
      </div>

      <div class="skills__arena" id="skillsArena">
        <div class="skills__marquee" aria-hidden="true">
          <div class="skills__marquee-track">
            ${marqueeWords.map((w) => `<span>${w}</span>`).join('')}
          </div>
        </div>
        <canvas class="skills__canvas" id="skillsCanvas"></canvas>
      </div>
    `
  );
  root.id = 'skills';

  const arena = root.querySelector('#skillsArena');
  const canvas = root.querySelector('#skillsCanvas');
  const ctx = canvas.getContext('2d');

  let width = 1200;
  let height = 540;
  let balls = [];
  let inView = false;
  let spawned = false;
  let rafId = null;

  const pointer = { x: -999, y: -999, vx: 0, vy: 0, down: false, dragged: null };

  const allItems = [
    ...skills.groups.black.items.map((name) => ({ name, tone: 'black' })),
    ...skills.groups.blue.items.map((name) => ({ name, tone: 'blue' })),
    ...skills.groups.white.items.map((name) => ({ name, tone: 'white' })),
  ];

  const resize = () => {
    const rect = arena.getBoundingClientRect();
    width = Math.max(320, rect.width);
    height = Math.max(420, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const spawnBalls = () => {
    const baseR = Math.max(34, Math.min(58, Math.sqrt((width * height * 0.42) / (allItems.length * Math.PI))));
    balls = allItems.map((item, idx) => {
      const r = baseR * (0.9 + (idx % 3) * 0.09);
      return {
        ...item,
        r,
        x: r + Math.random() * Math.max(40, width - r * 2),
        y: -r - Math.random() * 280 - idx * 24,
        vx: (Math.random() - 0.5) * 2.2,
        vy: Math.random() * 2,
      };
    });
    spawned = true;
  };

  const stepPhysics = () => {
    const gravity = 0.52;
    const bounce = 0.48;
    const friction = 0.992;

    for (const b of balls) {
      if (b === pointer.dragged) {
        b.vx = (pointer.x - b.x) * 0.28;
        b.vy = (pointer.y - b.y) * 0.28;
        b.x = pointer.x;
        b.y = pointer.y;
        continue;
      }

      b.vy += gravity;
      b.vx *= friction;
      b.vy *= friction;
      b.x += b.vx;
      b.y += b.vy;

      // Cursor push (when moving freely over balls)
      if (!pointer.down) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const minPush = b.r + 34;
        if (dist > 0.1 && dist < minPush) {
          const force = (minPush - dist) * 0.09;
          b.vx += (dx / dist) * force + pointer.vx * 0.08;
          b.vy += (dy / dist) * force + pointer.vy * 0.08;
        }
      }

      // Floor / walls
      if (b.x - b.r < 0) {
        b.x = b.r;
        b.vx = Math.abs(b.vx) * bounce;
      } else if (b.x + b.r > width) {
        b.x = width - b.r;
        b.vx = -Math.abs(b.vx) * bounce;
      }
      if (b.y + b.r > height) {
        b.y = height - b.r;
        b.vy = -Math.abs(b.vy) * bounce;
        b.vx *= 0.92;
      }
    }

    // 6-iteration circle-to-circle collision solver (Guide 3 spec)
    for (let iter = 0; iter < 6; iter++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i];
          const b = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const minDist = a.r + b.r + 2;
          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (minDist - dist) * 0.5;
            if (a !== pointer.dragged) {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
            }
            if (b !== pointer.dragged) {
              b.x += nx * overlap;
              b.y += ny * overlap;
            }
            const dvx = b.vx - a.vx;
            const dvy = b.vy - a.vy;
            const rel = dvx * nx + dvy * ny;
            if (rel < 0) {
              const impulse = -0.68 * rel;
              if (a !== pointer.dragged) {
                a.vx -= impulse * nx * 0.5;
                a.vy -= impulse * ny * 0.5;
              }
              if (b !== pointer.dragged) {
                b.vx += impulse * nx * 0.5;
                b.vy += impulse * ny * 0.5;
              }
            }
          }
        }
      }
    }

    pointer.vx *= 0.8;
    pointer.vy *= 0.8;
  };

  const drawBalls = () => {
    ctx.clearRect(0, 0, width, height);
    for (const b of balls) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);

      // Glossy radial shading in the 3 allowed tones (Guide 3)
      const g = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.34, b.r * 0.1, b.x, b.y, b.r);
      if (b.tone === 'black') {
        g.addColorStop(0, '#343844');
        g.addColorStop(0.55, '#0b0d12');
        g.addColorStop(1, '#040507');
      } else if (b.tone === 'blue') {
        g.addColorStop(0, '#d2e5fc');
        g.addColorStop(0.5, '#84afe5');
        g.addColorStop(1, '#3d72bf');
      } else {
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.8, '#f0f2f6');
        g.addColorStop(1, '#d9dde6');
      }
      ctx.fillStyle = g;
      ctx.fill();

      ctx.lineWidth = b.tone === 'white' ? 1.2 : 0.6;
      ctx.strokeStyle = b.tone === 'white' ? 'rgba(7,8,12,0.28)' : 'rgba(255,255,255,0.22)';
      ctx.stroke();

      // Label
      ctx.fillStyle = b.tone === 'black' ? '#ffffff' : '#07080c';
      ctx.font = `500 ${Math.max(11, Math.min(14, b.r * 0.28))}px "Inter Tight Variable", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.name, b.x, b.y);
      ctx.restore();
    }
  };

  const loop = () => {
    rafId = requestAnimationFrame(loop);
    if (!inView || !spawned) return;
    stepPhysics();
    drawBalls();
  };

  const getLocalPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  canvas.addEventListener('pointerdown', (e) => {
    const p = getLocalPos(e);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.down = true;
    for (let i = balls.length - 1; i >= 0; i--) {
      if (Math.hypot(balls[i].x - p.x, balls[i].y - p.y) <= balls[i].r) {
        pointer.dragged = balls[i];
        canvas.setPointerCapture?.(e.pointerId);
        break;
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    const p = getLocalPos(e);
    pointer.vx = p.x - pointer.x;
    pointer.vy = p.y - pointer.y;
    pointer.x = p.x;
    pointer.y = p.y;
  });

  const endDrag = () => {
    pointer.down = false;
    pointer.dragged = null;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => {
    endDrag();
    pointer.x = -999;
    pointer.y = -999;
  });

  const init = () => {
    resize();
    window.addEventListener('resize', resize);
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView && !spawned) {
          resize();
          spawnBalls();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(root);
    loop();
  };

  return {
    root,
    init,
    destroy() {
      cancelAnimationFrame(rafId);
    },
  };
}
