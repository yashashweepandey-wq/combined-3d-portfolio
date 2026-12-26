import * as THREE from 'three';
import { drawProceduralScreen, el } from '../utils/dom.js';

/**
 * Guide 1: Interactive WALKABLE 3D SKETCHBOOK GALLERY.
 * Walk forward/back/turn with WASD or Arrow keys, drag to look around, jump to rooms,
 * and toggle between Black Ink Pencil Sketch and Coloured-Pencil wash ("_painted").
 */
export function createSketchbook3D(config) {
  const root = el(
    'div',
    'sketch-3d-overlay',
    `
      <canvas class="sketch-3d-canvas" id="sketch3dCanvas"></canvas>
      <div class="sketch-3d-hud">
        <div class="sketch-3d-chip" id="sketchRoomLabel">Room: ${config.sketchbook3D.roomNames[0]}</div>
        <div style="display:flex;gap:10px">
          <button type="button" class="sketch-3d-chip" id="sketchPaintToggle">Colour Wash</button>
          <button type="button" class="sketch-3d-chip" id="sketch3dClose">Exit 3D Walk ✕</button>
        </div>
      </div>
      <div class="sketch-3d-controls">
        ${config.sketchbook3D.roomNames
          .map((name, i) => `<button type="button" class="sketch-3d-chip" data-room="${i}">${i + 1}. ${name}</button>`)
          .join('')}
        <span class="sketch-3d-chip" style="opacity:0.7">WASD / Drag to explore</span>
      </div>
    `
  );

  const canvas = root.querySelector('#sketch3dCanvas');
  const roomLabel = root.querySelector('#sketchRoomLabel');
  const paintBtn = root.querySelector('#sketchPaintToggle');

  let renderer, scene, camera;
  let initialized = false;
  let open = false;
  let painted = Boolean(config.sketchbook3D.defaultPainted);
  let rafId = null;

  const keys = new Set();
  const frameCanvases = [];
  const frameTextures = [];
  let yaw = 0;
  let isDragging = false;
  let lastX = 0;

  const targetRoomsZ = [6, -2, -10, -18];

  const makeWallTexture = (text, colorWash) => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = colorWash ? '#fffdf8' : '#f7f4ee';
    ctx.fillRect(0, 0, 512, 512);
    // Subtle hand-drawn grid lines
    ctx.strokeStyle = colorWash ? 'rgba(132,175,229,0.28)' : 'rgba(22,22,24,0.12)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + (Math.sin(i) * 2), 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i + (Math.cos(i) * 2));
      ctx.stroke();
    }
    if (text) {
      ctx.fillStyle = 'rgba(22,22,24,0.16)';
      ctx.font = 'bold 42px Georgia, serif';
      ctx.fillText(text, 34, 72);
    }
    return new THREE.CanvasTexture(c);
  };

  const buildScene = () => {
    if (initialized) return;
    initialized = true;

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    scene = new THREE.Scene();
    scene.background = new THREE.Color(painted ? '#efe8dc' : '#f5f2eb');
    scene.fog = new THREE.Fog(painted ? '#efe8dc' : '#f5f2eb', 14, 34);

    camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 1.85, 8.2);

    const floorGeo = new THREE.PlaneGeometry(14, 38);
    const floorMat = new THREE.MeshBasicMaterial({ map: makeWallTexture('', painted) });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = -8;
    scene.add(floor);

    // Hand-drawn corridor side walls & inked edges
    const wallMat = new THREE.MeshBasicMaterial({ map: makeWallTexture('SKETCHBOOK', painted), side: THREE.DoubleSide });
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(38, 6.2), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-5.8, 3.1, -8);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(38, 6.2), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(5.8, 3.1, -8);
    scene.add(rightWall);

    const endWall = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 6.2), wallMat);
    endWall.position.set(0, 3.1, -24.5);
    scene.add(endWall);

    // Place framed portfolio cards along left & right walls
    const inkMat = new THREE.LineBasicMaterial({ color: 0x161618 });
    config.workReel.slice(0, 8).forEach((item, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const z = 3.5 - Math.floor(i / 2) * 6.8;

      const fc = document.createElement('canvas');
      fc.width = 512;
      fc.height = 320;
      drawProceduralScreen(fc, item.media.preset, item.title, item.kind, !painted);
      frameCanvases.push({ canvas: fc, item });

      const fTex = new THREE.CanvasTexture(fc);
      fTex.colorSpace = THREE.SRGBColorSpace;
      frameTextures.push(fTex);

      const frameGeo = new THREE.PlaneGeometry(3.8, 2.35);
      const mesh = new THREE.Mesh(frameGeo, new THREE.MeshBasicMaterial({ map: fTex }));
      mesh.position.set(side * 5.65, 2.45, z);
      mesh.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
      scene.add(mesh);

      // Load real certificate image onto frame texture when available
      if (item.media?.src && item.media.type === 'image') {
        const loader = new THREE.TextureLoader();
        loader.load(item.media.src, (imgTex) => {
          imgTex.colorSpace = THREE.SRGBColorSpace;
          mesh.material.map = imgTex;
          mesh.material.needsUpdate = true;
        });
      }

      const border = new THREE.LineSegments(new THREE.EdgesGeometry(frameGeo), inkMat);
      border.position.copy(mesh.position);
      border.rotation.copy(mesh.rotation);
      scene.add(border);
    });

    // Centerpiece pencil portrait plinth at the end of the corridor
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.1, 1.4),
      new THREE.MeshBasicMaterial({ color: painted ? 0x84afe5 : 0xffffff })
    );
    plinth.position.set(0, 0.55, -21);
    scene.add(plinth);
    const plinthEdges = new THREE.LineSegments(new THREE.EdgesGeometry(plinth.geometry), inkMat);
    plinthEdges.position.copy(plinth.position);
    scene.add(plinthEdges);

    // Mount Yashashwee's hand-drawn ink portrait above the plinth!
    if (config.identity.sketchAvatarSrc) {
      const avatarLoader = new THREE.TextureLoader();
      avatarLoader.load(config.identity.sketchAvatarSrc, (avTex) => {
        avTex.colorSpace = THREE.SRGBColorSpace;
        const avPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(2.6, 3.9),
          new THREE.MeshBasicMaterial({ map: avTex, transparent: true, alphaTest: 0.05 })
        );
        avPlane.position.set(0, 3.05, -21);
        scene.add(avPlane);
        const avEdges = new THREE.LineSegments(new THREE.EdgesGeometry(avPlane.geometry), inkMat);
        avEdges.position.copy(avPlane.position);
        scene.add(avEdges);
      });
    }

    window.addEventListener('resize', () => {
      if (!initialized) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
    });
  };

  const repaintFrames = () => {
    if (!initialized) return;
    scene.background = new THREE.Color(painted ? '#e9eff8' : '#f5f2eb');
    scene.fog.color.set(painted ? '#e9eff8' : '#f5f2eb');
    frameCanvases.forEach(({ canvas: fc, item }, i) => {
      if (item.media?.src && item.media.type === 'image') return;
      drawProceduralScreen(fc, item.media.preset, item.title, item.kind, !painted);
      frameTextures[i].needsUpdate = true;
    });
  };

  const tick = () => {
    if (!open) return;
    rafId = requestAnimationFrame(tick);

    const speed = 0.14;
    if (keys.has('KeyW') || keys.has('ArrowUp')) {
      camera.position.z -= Math.cos(yaw) * speed;
      camera.position.x -= Math.sin(yaw) * speed;
    }
    if (keys.has('KeyS') || keys.has('ArrowDown')) {
      camera.position.z += Math.cos(yaw) * speed;
      camera.position.x += Math.sin(yaw) * speed;
    }
    if (keys.has('KeyA') || keys.has('ArrowLeft')) yaw += 0.025;
    if (keys.has('KeyD') || keys.has('ArrowRight')) yaw -= 0.025;

    camera.position.x = Math.max(-4.2, Math.min(4.2, camera.position.x));
    camera.position.z = Math.max(-20, Math.min(9.5, camera.position.z));
    camera.rotation.y = yaw;

    // Update current room HUD label
    const z = camera.position.z;
    const roomIdx = z > 2 ? 0 : z > -6 ? 1 : z > -14 ? 2 : 3;
    roomLabel.textContent = `Room: ${config.sketchbook3D.roomNames[roomIdx]}`;

    renderer.render(scene, camera);
  };

  window.addEventListener('keydown', (e) => {
    if (!open) return;
    keys.add(e.code);
    if (e.code === 'Escape') close();
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging || !open) return;
    yaw += (e.clientX - lastX) * 0.004;
    lastX = e.clientX;
  });
  window.addEventListener('pointerup', () => (isDragging = false));

  root.querySelectorAll('[data-room]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.room);
      camera.position.set(0, 1.85, targetRoomsZ[idx] ?? 6);
      yaw = 0;
    });
  });

  paintBtn.addEventListener('click', () => {
    painted = !painted;
    paintBtn.textContent = painted ? 'Ink Sketch' : 'Colour Wash';
    repaintFrames();
  });

  const openModal = () => {
    buildScene();
    open = true;
    root.classList.add('is-open');
    document.body.classList.add('lock-scroll');
    tick();
  };

  const close = () => {
    open = false;
    cancelAnimationFrame(rafId);
    root.classList.remove('is-open');
    document.body.classList.remove('lock-scroll');
  };

  root.querySelector('#sketch3dClose').addEventListener('click', close);

  return { root, open: openModal, close };
}
