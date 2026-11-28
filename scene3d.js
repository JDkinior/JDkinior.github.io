import * as THREE from 'three';

/**
 * Deterministic 1,100-Particle 3D Morphing Engine for Jorge Delgado (JDkinior)
 * Morphs seamlessly between: Sphere -> Cloud -> DNA Helix -> 3D Gamepad -> Cyber Shield -> Neural Net -> Torus.
 * Reacts to pointer position in 3D space with zero conflicting ScrollTrigger timelines.
 */
export function initScene3D(canvasId = 'webgl-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return createNoopController();

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    canvas.style.display = 'none';
    return createNoopController();
  }

  const hasTouchPointer = window.matchMedia('(pointer: coarse)').matches;
  const isLowPower =
    hasTouchPointer || window.innerWidth < 768 ||
    (typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

  const scene = new THREE.Scene();
  let width = canvas.clientWidth;
  let height = canvas.clientHeight;
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0, 7.6);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowPower ? 1.5 : 2));
  renderer.setSize(width, height, false);
  renderer.setClearColor(0x000000, 0);

  const COUNT = isLowPower ? 650 : 1100;

  // Master group that smoothly interpolates position & rotation
  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  // ==========================================
  // 1. PRECOMPUTE 3D MORPH TARGET SHAPES
  // ==========================================
  function createShapes(n) {
    const shapes = {
      sphere: new Float32Array(n * 3),
      cloud: new Float32Array(n * 3),
      dna: new Float32Array(n * 3),
      gamepad: new Float32Array(n * 3),
      shield: new Float32Array(n * 3),
      neural: new Float32Array(n * 3),
      torus: new Float32Array(n * 3)
    };

    // Deterministic pseudo-random helper so shapes never flicker on resize
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // A) Sphere + Orbital Ring
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      if (i < n * 0.72) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / (n * 0.72));
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 1.68 + (rand() - 0.5) * 0.14;
        shapes.sphere[i3] = r * Math.sin(phi) * Math.cos(theta);
        shapes.sphere[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        shapes.sphere[i3 + 2] = r * Math.cos(phi);
      } else {
        const a = rand() * Math.PI * 2;
        const r = 2.35 + (rand() - 0.5) * 0.25;
        shapes.sphere[i3] = Math.cos(a) * r;
        shapes.sphere[i3 + 1] = (rand() - 0.5) * 0.14 + Math.sin(a) * 0.45;
        shapes.sphere[i3 + 2] = Math.sin(a) * r;
      }
    }

    // B) Cloud Matrix (Layered architecture grid + orbiting nodes)
    const side = Math.ceil(Math.cbrt(n));
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const gx = (i % side) / side - 0.5;
      const gy = (Math.floor(i / side) % side) / side - 0.5;
      const gz = (Math.floor(i / (side * side)) % side) / side - 0.5;
      shapes.cloud[i3] = gx * 3.6 + (rand() - 0.5) * 0.25;
      shapes.cloud[i3 + 1] = gy * 2.8 + (rand() - 0.5) * 0.25;
      shapes.cloud[i3 + 2] = gz * 2.6 + (rand() - 0.5) * 0.25;
    }

    // C) 3D Double-Helix DNA Strand (for MediDuo Medical Section)
    const dnaHeight = 6.5;
    const strandCount = Math.floor(n * 0.74);
    const rungCount = n - strandCount;
    for (let i = 0; i < strandCount; i++) {
      const i3 = i * 3;
      const t = (i / strandCount) * Math.PI * 5.2 - Math.PI * 2.6;
      const y = (i / strandCount - 0.5) * dnaHeight;
      const strandOffset = i % 2 === 0 ? 0 : Math.PI;
      const radius = 1.15 + (rand() - 0.5) * 0.12;
      shapes.dna[i3] = Math.cos(t + strandOffset) * radius;
      shapes.dna[i3 + 1] = y + (rand() - 0.5) * 0.08;
      shapes.dna[i3 + 2] = Math.sin(t + strandOffset) * radius;
    }
    const numRungs = 16;
    for (let j = 0; j < rungCount; j++) {
      const idx = (strandCount + j) * 3;
      const rIdx = j % numRungs;
      const frac = rIdx / (numRungs - 1);
      const t = frac * Math.PI * 5.2 - Math.PI * 2.6;
      const y = (frac - 0.5) * dnaHeight * (4.2 / 4.4);
      const lerpAmt = (Math.floor(j / numRungs) / Math.max(1, Math.floor(rungCount / numRungs))) * 2 - 1;
      shapes.dna[idx] = Math.cos(t) * 1.12 * lerpAmt;
      shapes.dna[idx + 1] = y;
      shapes.dna[idx + 2] = Math.sin(t) * 1.12 * lerpAmt;
    }

    // D) 3D Video Game Controller / Gamepad (for Proyecto Limbo Section)
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const part = i / n;
      let x = 0, y = 0, z = (rand() - 0.5) * 0.55;

      if (part < 0.26) {
        // Left & Right ergonomic grips
        const isLeft = i % 2 === 0;
        const a = rand() * Math.PI * 2;
        const u = rand();
        const rx = 0.52 * Math.sqrt(u);
        const ry = 0.95 * Math.sqrt(u);
        const cx = isLeft ? -1.45 : 1.45;
        const tilt = isLeft ? 0.28 : -0.28;
        const lx = Math.cos(a) * rx;
        const ly = Math.sin(a) * ry;
        x = cx + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        y = -0.68 + lx * Math.sin(tilt) + ly * Math.cos(tilt);
      } else if (part < 0.62) {
        // Main center body bridge
        const u = (rand() - 0.5) * 2.8;
        const v = (rand() - 0.5) * 1.28;
        x = u;
        y = 0.15 + v * (1 - 0.18 * Math.abs(u));
      } else if (part < 0.75) {
        // Left D-Pad Cross
        const horizontal = i % 2 === 0;
        x = -0.95 + (horizontal ? (rand() - 0.5) * 0.68 : (rand() - 0.5) * 0.22);
        y = 0.22 + (horizontal ? (rand() - 0.5) * 0.22 : (rand() - 0.5) * 0.68);
        z = 0.34 + rand() * 0.14;
      } else if (part < 0.88) {
        // Right ABXY 4 buttons
        const btn = i % 4;
        const bx = btn === 0 ? 0 : btn === 1 ? 0.3 : btn === 2 ? -0.3 : 0;
        const by = btn === 0 ? 0.3 : btn === 1 ? 0 : btn === 2 ? 0 : -0.3;
        const a = rand() * Math.PI * 2;
        const r = rand() * 0.13;
        x = 0.95 + bx + Math.cos(a) * r;
        y = 0.22 + by + Math.sin(a) * r;
        z = 0.34 + rand() * 0.14;
      } else {
        // Dual analog sticks
        const isLeft = i % 2 === 0;
        const a = rand() * Math.PI * 2;
        const r = 0.26 * Math.sqrt(rand());
        x = (isLeft ? -0.45 : 0.45) + Math.cos(a) * r;
        y = -0.25 + Math.sin(a) * r;
        z = 0.38 + rand() * 0.18;
      }

      shapes.gamepad[i3] = x * 1.15;
      shapes.gamepad[i3 + 1] = y * 1.15;
      shapes.gamepad[i3 + 2] = z;
    }

    // E) 3D Cyber Shield (for Invesoft & Patch Management Security Section)
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const u = (rand() - 0.5) * 2; // -1..1
      const v = rand() * 2 - 1;       // -1..1
      const maxWidth = v > 0 ? 1.55 : Math.max(0.08, 1.55 * (1 + v * 0.92));
      const x = u * maxWidth;
      const y = v * 1.75;
      const z = (1 - Math.abs(u) * 0.5) * 0.45 * (rand() - 0.3);
      shapes.shield[i3] = x;
      shapes.shield[i3 + 1] = y;
      shapes.shield[i3 + 2] = z;
    }

    // F) 3D Multi-Layer Neural Network (for AI / Deep Learning Section)
    const layers = [-2.0, -0.7, 0.7, 2.0];
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const l = i % layers.length;
      const nodeIdx = Math.floor(i / layers.length) % 6;
      const angle = (nodeIdx / 6) * Math.PI * 2;
      const ny = Math.sin(angle) * 1.35;
      const nz = Math.cos(angle) * 1.35;
      if (rand() < 0.65) {
        // Cluster around layer nodes
        shapes.neural[i3] = layers[l] + (rand() - 0.5) * 0.25;
        shapes.neural[i3 + 1] = ny + (rand() - 0.5) * 0.25;
        shapes.neural[i3 + 2] = nz + (rand() - 0.5) * 0.25;
      } else {
        // Synaptic bridges between consecutive layers
        const nextL = (l + 1) % layers.length;
        const mix = rand();
        shapes.neural[i3] = layers[l] * (1 - mix) + layers[nextL] * mix;
        shapes.neural[i3 + 1] = ny * (1 - mix) + Math.sin(angle + 1.1) * 1.35 * mix;
        shapes.neural[i3 + 2] = nz * (1 - mix) + Math.cos(angle + 1.1) * 1.35 * mix;
      }
    }

    // G) Orbital Torus (for Stack, Catalog, Contact)
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const u = rand() * Math.PI * 2;
      const v = rand() * Math.PI * 2;
      const R = 1.75;
      const r = 0.58;
      shapes.torus[i3] = (R + r * Math.cos(v)) * Math.cos(u);
      shapes.torus[i3 + 1] = (R + r * Math.cos(v)) * Math.sin(u);
      shapes.torus[i3 + 2] = r * Math.sin(v);
    }

    return shapes;
  }

  const shapes = createShapes(COUNT);
  const currentPositions = new Float32Array(shapes.sphere);

  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(currentPositions, 3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', posAttr);

  const mat = new THREE.PointsMaterial({
    color: 0x34d399,
    size: isLowPower ? 0.068 : 0.056,
    transparent: true,
    opacity: 0.88,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particleSystem = new THREE.Points(geo, mat);
  masterGroup.add(particleSystem);

  // Subtle ambient background starfield (reacts smoothly to mouse parallax & proximity)
  const bgCount = isLowPower ? 140 : 320;
  const bgPos = new Float32Array(bgCount * 3);
  for (let i = 0; i < bgCount; i++) {
    bgPos[i * 3] = (Math.random() - 0.5) * 20;
    bgPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    bgPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
  }
  const bgBasePos = new Float32Array(bgPos);
  const bgGeo = new THREE.BufferGeometry();
  const bgPosAttr = new THREE.BufferAttribute(bgPos, 3).setUsage(THREE.DynamicDrawUsage);
  bgGeo.setAttribute('position', bgPosAttr);
  const bgMat = new THREE.PointsMaterial({
    color: 0x6ee7b7,
    size: 0.036,
    transparent: true,
    opacity: 0.42,
    sizeAttenuation: true
  });
  const bgStars = new THREE.Points(bgGeo, bgMat);
  scene.add(bgStars);

  // Occasional deep-space shooting comets with glowing fading tails
  const COMET_POOL = 2;
  const TAIL_POINTS = 20;
  const comets = [];

  for (let c = 0; c < COMET_POOL; c++) {
    const tailPositions = new Float32Array(TAIL_POINTS * 3);
    const tailColors = new Float32Array(TAIL_POINTS * 3);
    const tailGeo = new THREE.BufferGeometry();
    const tailPosAttr = new THREE.BufferAttribute(tailPositions, 3).setUsage(THREE.DynamicDrawUsage);
    const tailColAttr = new THREE.BufferAttribute(tailColors, 3).setUsage(THREE.DynamicDrawUsage);
    tailGeo.setAttribute('position', tailPosAttr);
    tailGeo.setAttribute('color', tailColAttr);

    const tailMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.NormalBlending,
      depthWrite: false
    });
    const tailLine = new THREE.Line(tailGeo, tailMat);
    scene.add(tailLine);

    const headPositions = new Float32Array(3);
    const headGeo = new THREE.BufferGeometry();
    const headPosAttr = new THREE.BufferAttribute(headPositions, 3).setUsage(THREE.DynamicDrawUsage);
    headGeo.setAttribute('position', headPosAttr);

    const headMat = new THREE.PointsMaterial({
      color: 0x6ee7b7,
      size: 0.048,
      transparent: true,
      opacity: 0,
      blending: THREE.NormalBlending,
      depthWrite: false,
      sizeAttenuation: true
    });
    const headPoint = new THREE.Points(headGeo, headMat);
    scene.add(headPoint);

    comets.push({
      active: false,
      nextSpawnAt: c === 0 ? 1.8 : 6.2,
      life: 0,
      maxLife: 1.6,
      tailLen: 2.6,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      tailPosAttr,
      tailColAttr,
      headPosAttr,
      tailMat,
      headMat
    });
  }

  function spawnComet(comet) {
    const mode = Math.random();
    const fromLeft = Math.random() > 0.5;
    const signX = fromLeft ? -1 : 1;

    if (mode < 0.45) {
      // 1. Deep-space plunge: starts nearer and streaks far into the Z-depth background
      comet.pos.set(
        signX * (2.5 + Math.random() * 4.5),
        (Math.random() - 0.35) * 5.2,
        1.5 + Math.random() * 2.0
      );
      comet.vel.set(
        -signX * (2.2 + Math.random() * 3.5),
        (Math.random() - 0.65) * 3.2,
        -(10.0 + Math.random() * 6.5)
      );
      comet.maxLife = 1.6 + Math.random() * 0.7;
      comet.tailLen = 2.8 + Math.random() * 1.6;
    } else if (mode < 0.7) {
      // 2. Emerging from deep space toward the foreground edges
      comet.pos.set(
        signX * (1.2 + Math.random() * 3.0),
        (Math.random() - 0.45) * 4.0,
        -(13.0 + Math.random() * 4.0)
      );
      comet.vel.set(
        signX * (3.0 + Math.random() * 3.2),
        (Math.random() - 0.5) * 2.6,
        7.5 + Math.random() * 4.0
      );
      comet.maxLife = 1.5 + Math.random() * 0.6;
      comet.tailLen = 2.5 + Math.random() * 1.4;
    } else {
      // 3. 3D tilted diagonal flyby across X/Y with depth travel along Z
      const startX = signX * (8.5 + Math.random() * 3.5);
      const startY = 2.8 + Math.random() * 4.0;
      const startZ = -2.2 - Math.random() * 4.5;
      const speed = 10.5 + Math.random() * 4.5;
      const angle = (fromLeft ? -0.34 : -Math.PI + 0.34) + (Math.random() - 0.5) * 0.25;

      comet.pos.set(startX, startY, startZ);
      comet.vel.set(
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        (Math.random() > 0.35 ? -1 : 1) * (3.5 + Math.random() * 4.5)
      );
      comet.maxLife = 1.35 + Math.random() * 0.65;
      comet.tailLen = 2.3 + Math.random() * 1.4;
    }

    comet.life = 0;
    comet.active = true;
  }

  // Section -> Shape + Non-Overlapping Placement + Matching Chapter Color
  const CHAPTER_CONFIG = {
    hero: { shape: 'sphere', x: 2.35, y: 0.15, z: -0.2, color: 0x34d399, rotSpeed: 0.24 },
    about: { shape: 'cloud', x: -2.45, y: 0.25, z: -0.45, color: 0x2dd4bf, rotSpeed: 0.18 },
    'showcase-mediduo': { shape: 'dna', x: 2.55, mobileX: 0.5, y: 0, z: 0.15, color: 0x38bdf8, rotSpeed: 0.42 },
    'showcase-limbo': { shape: 'gamepad', x: -2.55, mobileX: -0.5, y: 0.3, z: 0.2, color: 0xfbbf24, rotSpeed: 0.28 },
    'showcase-security': { shape: 'shield', x: 2.45, mobileX: 0.5, y: 0.35, z: 0.1, color: 0x818cf8, rotSpeed: 0.22 },
    'ai-workflow': { shape: 'neural', x: 0, y: 0.45, z: -0.6, color: 0xc084fc, rotSpeed: 0.26 },
    skills: { shape: 'torus', x: 0, y: 0.15, z: -1.4, color: 0x2dd4bf, rotSpeed: 0.2 },
    projects: { shape: 'cloud', x: 0, y: 0.1, z: -1.8, color: 0x22d3ee, rotSpeed: 0.15 },
    contact: { shape: 'sphere', x: 2.1, y: 0.1, z: -0.3, color: 0x34d399, rotSpeed: 0.22 }
  };

  let isHidden = document.hidden;
  let activeChapter = 'hero';
  const pointerNDC = new THREE.Vector2(99, 99);
  const smoothPointer = new THREE.Vector2(0, 0);
  const pointerWorld = new THREE.Vector3(99, 99, 0);
  const bgPointerWorld = new THREE.Vector3(99, 99, 0);
  const raycaster = new THREE.Raycaster();
  const zPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

  const currentColor = new THREE.Color(0x34d399);
  const targetColor = new THREE.Color(0x34d399);
  const targetGroupPos = new THREE.Vector3(2.1, 0, 0);

  let isDarkTheme = document.documentElement.classList.contains('dark');

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointerNDC.x = (e.clientX / width) * 2 - 1;
    pointerNDC.y = -(e.clientY / height) * 2 + 1;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointerNDC.set(99, 99);
  });

  document.addEventListener('visibilitychange', () => {
    isHidden = document.hidden;
  });

  function renderOnce() {
    renderer.render(scene, camera);
  }

  // The CSS viewport size stays stable when mobile browser controls move.
  const canvasObserver = new ResizeObserver(() => {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height)) return;
    width = nextWidth;
    height = nextHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderOnce();
  });
  canvasObserver.observe(canvas);

  function setTheme(isDark) {
    isDarkTheme = Boolean(isDark);
    if (isDarkTheme) {
      mat.blending = THREE.AdditiveBlending;
      mat.opacity = 0.9;
      bgMat.opacity = 0.36;
    } else {
      mat.blending = THREE.NormalBlending;
      mat.opacity = 0.72;
      bgMat.opacity = 0.22;
    }
    comets.forEach(c => {
      c.tailMat.blending = THREE.NormalBlending;
      c.headMat.blending = THREE.NormalBlending;
      c.tailMat.needsUpdate = true;
      c.headMat.needsUpdate = true;
    });
    mat.needsUpdate = true;
    renderOnce();
  }

  let prevTime = 0;
  let spinAngle = 0;
  let starsDisplaced = false;

  function tick(timeSec) {
    if (isHidden) return;
    const t = timeSec || 0;
    const dt = Math.min(0.05, Math.max(0.001, t - prevTime));
    prevTime = t;

    const cfg = CHAPTER_CONFIG[activeChapter] || CHAPTER_CONFIG.hero;
    const targetArr = shapes[cfg.shape] || shapes.sphere;

    // Use smaller horizontal offsets on narrow screens.
    const mobile = width < 768;
    targetGroupPos.set(mobile ? (cfg.mobileX ?? 0) : cfg.x, cfg.y, mobile ? cfg.z - 1.2 : cfg.z);
    masterGroup.position.lerp(targetGroupPos, 0.055);

    // Smooth color transition
    targetColor.setHex(cfg.color);
    if (!isDarkTheme && cfg.color === 0x34d399) {
      targetColor.setHex(0x059669);
    }
    currentColor.lerp(targetColor, 0.05);
    mat.color.copy(currentColor);
    bgMat.color.copy(currentColor);

    // Unproject mouse pointer onto z = 0 plane in world space, then transform into local spaces
    let pointerActive = Math.abs(pointerNDC.x) <= 1 && Math.abs(pointerNDC.y) <= 1;
    if (pointerActive) {
      smoothPointer.x += (pointerNDC.x - smoothPointer.x) * 0.07;
      smoothPointer.y += (pointerNDC.y - smoothPointer.y) * 0.07;
      raycaster.setFromCamera(pointerNDC, camera);
      raycaster.ray.intersectPlane(zPlane, pointerWorld);
      bgPointerWorld.copy(pointerWorld);
      masterGroup.worldToLocal(pointerWorld);
      bgStars.worldToLocal(bgPointerWorld);
    } else {
      smoothPointer.x += (0 - smoothPointer.x) * 0.04;
      smoothPointer.y += (0 - smoothPointer.y) * 0.04;
    }

    // Smoothly rotate group
    spinAngle += dt * cfg.rotSpeed;
    const facesViewer = cfg.shape === 'gamepad' || cfg.shape === 'shield';
    const targetRotationY = facesViewer ? Math.sin(t * 0.65) * 0.42 : spinAngle;
    const targetRotationX = facesViewer ? Math.cos(t * 0.5) * 0.16 : Math.sin(t * 0.35) * 0.22;
    const deltaY = targetRotationY - masterGroup.rotation.y;
    masterGroup.rotation.y += Math.atan2(Math.sin(deltaY), Math.cos(deltaY)) * 0.05;
    masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x) * 0.05;

    // Morph every particle smoothly + apply 3D pointer repulsion/swirl
    const pos = posAttr.array;
    const morphRate = 0.068;
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      let tx = targetArr[i3];
      let ty = targetArr[i3 + 1];
      let tz = targetArr[i3 + 2];

      if (pointerActive) {
        const dx = pos[i3] - pointerWorld.x;
        const dy = pos[i3 + 1] - pointerWorld.y;
        const dz = pos[i3 + 2] - pointerWorld.z;
        const dSq = dx * dx + dy * dy + dz * dz;
        if (dSq < 1.8 && dSq > 0.0001) {
          const dist = Math.sqrt(dSq);
          const force = (1.35 - dist) * 0.65;
          tx += (dx / dist) * force;
          ty += (dy / dist) * force;
          tz += (dz / dist) * force;
        }
      }

      pos[i3] += (tx - pos[i3]) * morphRate;
      pos[i3 + 1] += (ty - pos[i3 + 1]) * morphRate;
      pos[i3 + 2] += (tz - pos[i3 + 2]) * morphRate;
    }
    posAttr.needsUpdate = true;

    // Mouse-reactive parallax & subtle proximity ripple on background starfield
    bgStars.rotation.y = t * 0.018 + smoothPointer.x * 0.14;
    bgStars.rotation.x = -smoothPointer.y * 0.1;
    bgStars.position.x = -smoothPointer.x * 0.4;
    bgStars.position.y = -smoothPointer.y * 0.28;

    if (pointerActive || starsDisplaced) {
      let stillDisplaced = false;
      const bgArr = bgPosAttr.array;
      for (let i = 0; i < bgCount; i++) {
        const i3 = i * 3;
        let tx = bgBasePos[i3];
        let ty = bgBasePos[i3 + 1];
        if (pointerActive) {
          const dx = bgArr[i3] - bgPointerWorld.x;
          const dy = bgArr[i3 + 1] - bgPointerWorld.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < 4.5 && dSq > 0.0001) {
            const dist = Math.sqrt(dSq);
            const push = (2.12 - dist) * 0.45;
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
          }
        }
        bgArr[i3] += (tx - bgArr[i3]) * 0.06;
        bgArr[i3 + 1] += (ty - bgArr[i3 + 1]) * 0.06;
        if (Math.abs(bgArr[i3] - bgBasePos[i3]) > 0.0001 ||
            Math.abs(bgArr[i3 + 1] - bgBasePos[i3 + 1]) > 0.0001) {
          stillDisplaced = true;
        }
      }
      if (!stillDisplaced && !pointerActive) bgArr.set(bgBasePos);
      starsDisplaced = stillDisplaced;
      bgPosAttr.needsUpdate = true;
    }

    // Update occasional background shooting comets
    for (let c = 0; c < comets.length; c++) {
      const comet = comets[c];
      if (!comet.active) {
        if (t >= comet.nextSpawnAt) {
          spawnComet(comet);
        }
        continue;
      }

      comet.life += dt;
      if (comet.life >= comet.maxLife) {
        comet.active = false;
        comet.tailMat.opacity = 0;
        comet.headMat.opacity = 0;
        comet.nextSpawnAt = t + 4.0 + Math.random() * 5.0;
        continue;
      }

      comet.pos.addScaledVector(comet.vel, dt);
      const progress = comet.life / comet.maxLife;
      const envelope = Math.sin(progress * Math.PI);
      const baseOpacity = (isDarkTheme ? 0.38 : 0.24) * envelope;

      comet.headPosAttr.setXYZ(0, comet.pos.x, comet.pos.y, comet.pos.z);
      comet.headPosAttr.needsUpdate = true;
      comet.headMat.color.copy(currentColor);
      comet.headMat.opacity = baseOpacity;
      comet.tailMat.opacity = baseOpacity * 0.85;

      const speedMag = comet.vel.length() || 1;
      const dirX = comet.vel.x / speedMag;
      const dirY = comet.vel.y / speedMag;
      const dirZ = comet.vel.z / speedMag;

      const tailArr = comet.tailPosAttr.array;
      const colArr = comet.tailColAttr.array;
      for (let k = 0; k < TAIL_POINTS; k++) {
        const frac = k / (TAIL_POINTS - 1);
        const distBack = frac * comet.tailLen;
        const k3 = k * 3;
        tailArr[k3] = comet.pos.x - dirX * distBack;
        tailArr[k3 + 1] = comet.pos.y - dirY * distBack;
        tailArr[k3 + 2] = comet.pos.z - dirZ * distBack;

        const fade = Math.pow(1 - frac, 1.8);
        colArr[k3] = currentColor.r * fade;
        colArr[k3 + 1] = currentColor.g * fade;
        colArr[k3 + 2] = currentColor.b * fade;
      }
      comet.tailPosAttr.needsUpdate = true;
      comet.tailColAttr.needsUpdate = true;
    }

    renderOnce();
  }

  setTheme(isDarkTheme);

  return {
    tick,
    setTheme,
    setChapter(id) {
      activeChapter = id;
    }
  };
}

function createNoopController() {
  return {
    tick() {},
    setTheme() {},
    setChapter() {}
  };
}
