import * as THREE from 'three';
import { gsap } from 'gsap';
import { drawProceduralScreen, el, placeholderSilhouetteSVG } from '../utils/dom.js';
import { FrameSequencePlayer } from '../utils/frameSequence.js';

/**
 * Combined HERO:
 * - Guide 3: Three.js curved 8-screen horizontal cylinder ring rotating behind portrait
 * - Guide 2: Near-black oxblood glow, giant Anton first name behind character, optional
 *            scroll-scrubbed frame sequence canvas, cursor parallax shift
 * - Guide 1: Seamless swap to hand-drawn sketch portrait & ink screens in Sketch mode
 */
export function createHero(config, { onSeeWork }) {
  const { identity, quote } = { identity: config.identity, quote: config.identity.quote };

  const root = el(
    'section',
    'hero',
    `
      <div class="hero__glow" aria-hidden="true"></div>
      <canvas class="hero__ring-canvas" aria-hidden="true"></canvas>
      <div class="hero__shade" aria-hidden="true"></div>
      <div class="hero__giant-name" aria-hidden="true">${identity.firstName}</div>
      <div class="hero__stage" id="heroStage"></div>

      <div class="hero__left">
        <div class="hero__hi font-mono">Hi, I'm ${identity.firstName}</div>
        <h1 class="hero__title">
          <span class="hero__title-mask"><span class="hero__title-line">${identity.roleLines[0] || ''}</span></span>
          <span class="hero__title-mask"><span class="hero__title-line hero__title-line--accent">${identity.roleLines[1] || ''}</span></span>
        </h1>
        <p class="hero__sub">${identity.heroLine}</p>
        <button type="button" class="pill-cta" id="heroCta">
          <span>See my work</span>
          <span class="pill-cta__icon" aria-hidden="true">↗</span>
        </button>
      </div>

      <div class="hero__right">
        <p class="hero__quote">
          ${quote.before} <strong>${quote.highlightOne}</strong> ${quote.middle} <strong>${quote.highlightTwo}</strong>${quote.after}
        </p>
        <div class="hero__sig">${identity.signature}</div>
      </div>
    `
  );
  root.id = 'hero';

  root.querySelector('#heroCta').addEventListener('click', onSeeWork);

  const stage = root.querySelector('#heroStage');
  let framePlayer = null;
  let sketchMode = false;

  const renderPortrait = () => {
    if (framePlayer && framePlayer.active && !sketchMode) return;
    if (sketchMode && identity.sketchAvatarSrc) {
      stage.innerHTML = `<img class="hero__portrait" src="${identity.sketchAvatarSrc}" alt="${identity.fullName} sketch portrait" />`;
      return;
    }
    if (!sketchMode && identity.portraitSrc) {
      stage.innerHTML = `<img class="hero__portrait" src="${identity.portraitSrc}" alt="${identity.fullName} portrait" />`;
      return;
    }
    stage.innerHTML = placeholderSilhouetteSVG(sketchMode ? 'sketch' : 'studio');
  };

  renderPortrait();

  // Optional Guide 2 WebP frame sequence setup
  const initFrameSequence = async (onProgress) => {
    if (!config.frameSequence?.enabled) return false;
    const canvas = document.createElement('canvas');
    canvas.className = 'hero__frame-canvas';
    canvas.width = 1280;
    canvas.height = 720;
    stage.innerHTML = '';
    stage.appendChild(canvas);
    framePlayer = new FrameSequencePlayer(canvas, config.frameSequence, onProgress);
    const ok = await framePlayer.preload();
    if (!ok) {
      framePlayer = null;
      renderPortrait();
    }
    return ok;
  };

  // Three.js horizontal cylinder ring of 8 curved project screens (Guide 3)
  const canvas = root.querySelector('.hero__ring-canvas');
  let renderer, scene, camera, ringGroup;
  const screenTextures = [];
  const screenCanvases = [];
  let inView = true;
  let rafId = null;
  let pointerX = 0;
  let pointerY = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(root.clientWidth || window.innerWidth, root.clientHeight || window.innerHeight, false);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(
      46,
      (root.clientWidth || window.innerWidth) / (root.clientHeight || window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.15, 0.2);

    ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 6 : Math.min(8, config.workReel.length);
    const radius = isMobile ? 5.6 : 6.4;
    const arcSpan = (Math.PI * 2) / count;
    const segAngle = arcSpan * 0.72;
    const screenHeight = isMobile ? 1.55 : 2.15;

    for (let i = 0; i < count; i++) {
      const item = config.workReel[i % config.workReel.length];
      const texCanvas = document.createElement('canvas');
      texCanvas.width = 640;
      texCanvas.height = 400;
      drawProceduralScreen(texCanvas, item.media.preset, item.title, item.kind, false);
      screenCanvases.push({ canvas: texCanvas, item });

      const tex = new THREE.CanvasTexture(texCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      // Flip U so text reads left-to-right when viewed from inside the cylinder (BackSide)
      tex.wrapS = THREE.RepeatWrapping;
      tex.repeat.x = -1;
      tex.offset.x = 1;
      screenTextures.push(tex);

      const geom = new THREE.CylinderGeometry(
        radius,
        radius,
        screenHeight,
        18,
        1,
        true,
        -segAngle / 2,
        segAngle
      );
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.4,
      });

      const mesh = new THREE.Mesh(geom, mat);
      mesh.rotation.y = i * arcSpan;
      ringGroup.add(mesh);

      // Load real certificate image onto hero ring when available
      if (item.media?.src && item.media.type === 'image') {
        const loader = new THREE.TextureLoader();
        loader.load(item.media.src, (imgTex) => {
          imgTex.colorSpace = THREE.SRGBColorSpace;
          imgTex.wrapS = THREE.RepeatWrapping;
          imgTex.repeat.x = -1;
          imgTex.offset.x = 1;
          mesh.material.map = imgTex;
          mesh.material.needsUpdate = true;
        });
      }
    }

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView) return;
      if (!reducedMotion) {
        ringGroup.rotation.y += 0.0014;
      }
      camera.rotation.y += (pointerX * -0.055 - camera.rotation.y) * 0.05;
      camera.rotation.x += (pointerY * -0.035 - camera.rotation.x) * 0.05;
      if (framePlayer && framePlayer.active) framePlayer.tick();
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = root.clientWidth || window.innerWidth;
      const h = root.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', onResize);

    // Pause WebGL ring rendering when hero scrolls off screen (Guide 3)
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(root);
  } catch {
    // Graceful fallback if WebGL is unavailable
    canvas.style.display = 'none';
  }

  window.addEventListener('pointermove', (e) => {
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    if (framePlayer && framePlayer.active) {
      framePlayer.setCursorShift(pointerX * 1.8);
    }
  });

  const playIntro = () => {
    if (reducedMotion) return;
    gsap.fromTo(
      root.querySelectorAll('.hero__title-line'),
      { yPercent: 112 },
      { yPercent: 0, duration: 1.05, stagger: 0.12, ease: 'power4.out' }
    );
    gsap.fromTo(
      [root.querySelector('.hero__hi'), root.querySelector('.hero__sub'), root.querySelector('#heroCta'), root.querySelector('.hero__right')],
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, delay: 0.25, ease: 'power3.out' }
    );
    gsap.fromTo(
      root.querySelector('.hero__giant-name'),
      { scale: 1.06, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.4, ease: 'power3.out' }
    );
  };

  const setSketchMode = (enabled) => {
    sketchMode = enabled;
    renderPortrait();
    screenCanvases.forEach(({ canvas: c, item }, i) => {
      drawProceduralScreen(c, item.media.preset, item.title, item.kind, enabled);
      if (screenTextures[i]) screenTextures[i].needsUpdate = true;
    });
  };

  return {
    root,
    initFrameSequence,
    playIntro,
    setSketchMode,
    setScrollProgress(p) {
      if (framePlayer && framePlayer.active) framePlayer.setProgress(p);
    },
    destroy() {
      cancelAnimationFrame(rafId);
      renderer?.dispose();
    },
  };
}
