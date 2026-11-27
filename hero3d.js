/* =========================================================
   3D-фильтры на первом экране (Three.js).
   Воздушный, топливный и салонный фильтр — настоящие 3D-модели
   со светом и бликами. Медленно вращаются и покачиваются,
   тянутся за курсором, а при прокрутке разлетаются в стороны.
   Если WebGL недоступен — остаются обычные картинки (SVG).
   ========================================================= */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const stage = document.querySelector(".hero__stage");
const hero = document.querySelector(".hero");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- renderer ---------- */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
} catch (e) {
  renderer = null;
}

if (renderer) {
  const canvas = renderer.domElement;
  canvas.className = "hero3d";
  canvas.setAttribute("aria-hidden", "true");
  stage.appendChild(canvas);
  stage.classList.add("has-3d");
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x0b2a16, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-4, 6, 8);
  scene.add(key);
  const rim = new THREE.PointLight(0x22c55e, 40, 30, 1.6);
  rim.position.set(5, -3, 4);
  scene.add(rim);

  /* ---------- materials ---------- */
  const M = {
    green: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.38, metalness: 0.15, envMapIntensity: 0.55, emissive: 0x0b4d22, emissiveIntensity: 0.25 }),
    black: new THREE.MeshStandardMaterial({ color: 0x141614, roughness: 0.55, metalness: 0.3 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xe9e8dc, envMapIntensity: 0.7, roughness: 0.9, metalness: 0, side: THREE.DoubleSide }),
    carbon: new THREE.MeshStandardMaterial({ color: 0x3a3d37, roughness: 0.85, metalness: 0.05, side: THREE.DoubleSide }),
    steel: new THREE.MeshStandardMaterial({ color: 0xd9dcd6, roughness: 0.22, metalness: 0.95 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0c0d0c, roughness: 0.7, metalness: 0.1 }),
  };

  const roundedRect = (w, h, r) => {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const ring = (ow, oh, or, iw, ih, ir, depth, mat) => {
    const shape = roundedRect(ow, oh, or);
    shape.holes.push(roundedRect(iw, ih, ir));
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 10 });
    g.translate(0, 0, -depth / 2);
    return new THREE.Mesh(g, mat);
  };

  /* панельный фильтр (воздушный / салонный) */
  function panelFilter(pleatMat) {
    const g = new THREE.Group();
    g.add(ring(2.16, 1.6, 0.24, 1.96, 1.4, 0.16, 0.24, M.green));        // зелёный уплотнитель
    const frame = ring(1.98, 1.42, 0.16, 1.7, 1.14, 0.08, 0.3, M.black); // чёрная рамка
    g.add(frame);

    // гофра: зигзаг из тонких пластин
    const n = 15, W = 1.7, L = 1.12, A = 0.13;
    const pitch = W / n, half = pitch / 2;
    const seg = Math.hypot(half, A), ang = Math.atan2(A, half);
    const plate = new THREE.BoxGeometry(seg, L, 0.012);
    for (let i = 0; i < n * 2; i++) {
      const m = new THREE.Mesh(plate, pleatMat);
      m.position.set(-W / 2 + half * i + half / 2, 0, 0.02);
      m.rotation.y = i % 2 ? ang : -ang;
      g.add(m);
    }
    // язычок снизу
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.16), M.green);
    tab.position.set(0, -0.84, 0);
    g.add(tab);
    return g;
  }

  /* топливный фильтр */
  function fuelFilter() {
    const g = new THREE.Group();
    const profile = [];
    // корпус с закруглёнными краями (Lathe)
    const R = 0.42, H = 1.5, r = 0.1;
    profile.push(new THREE.Vector2(0, -H / 2));
    for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); profile.push(new THREE.Vector2(R - r + Math.cos(a) * r, -H / 2 + r + Math.sin(a) * r)); }
    for (let i = 0; i <= 8; i++) { const a = (i / 8) * (Math.PI / 2); profile.push(new THREE.Vector2(R - r + Math.cos(a) * r, H / 2 - r + Math.sin(a) * r)); }
    profile.push(new THREE.Vector2(0, H / 2));
    g.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 48), M.steel));

    const band = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.012, R + 0.012, 0.6, 48, 1, true), M.black);
    g.add(band);
    for (const y of [-0.3, 0.3]) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(R + 0.012, 0.018, 8, 48), M.green);
      t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t);
    }
    for (const s of [-1, 1]) {
      const nip = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 24), M.rubber);
      nip.position.y = s * (H / 2 + 0.15); g.add(nip);
      const nr = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 8, 24), M.green);
      nr.rotation.x = Math.PI / 2; nr.position.y = s * (H / 2 + 0.2); g.add(nr);
    }
    // зелёная стрелка направления потока на ленте
    const arrow = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.03), M.green);
    shaft.position.y = 0.05;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.13, 3), M.green);
    head.rotation.z = Math.PI; head.position.y = -0.12;
    arrow.add(shaft, head);
    arrow.position.set(0, 0, R + 0.03);
    g.add(arrow);
    return g;
  }

  /* ---------- объекты и их места на экране ---------- */
  // x, y — место на экране (-1…1), size — ширина в долях от меньшей стороны экрана,
  // fly — куда улетает при прокрутке, spin — характер вращения
  const items = [
    { obj: panelFilter(M.paper),  base: 2.16, desk: { x: -0.64, y: 0.5, size: 0.2 }, mob: { x: -0.5, y: 0.6,  size: 0.3  }, fly: [-0.8, 1.0],  rot: [0.35, 0.5, -0.28], phase: 0 },
    { obj: fuelFilter(),          base: 2.2,  desk: { x: 0.7,  y: 0.56, size: 0.17 }, mob: { x: 0.64, y: 0.66, size: 0.25 }, fly: [0.8, 1.2],   rot: [0.2, 0, 0.5],      phase: 1.7, spinAxis: true },
    { obj: panelFilter(M.carbon), base: 2.16, desk: { x: 0.66, y: -0.54, size: 0.18 }, mob: { x: 0.5, y: -0.64, size: 0.27 }, fly: [0.8, -0.9], rot: [-0.4, -0.45, 0.2], phase: 3.1 },
  ];
  items.forEach((it) => scene.add(it.obj));

  /* ---------- размер ---------- */
  let W = 1, H = 1, viewW = 1, viewH = 1;
  function resize() {
    W = stage.clientWidth; H = stage.clientHeight;
    const mobile = W < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    viewW = viewH * camera.aspect;
    if (!running) render(performance.now());
  }

  /* ---------- курсор (на компьютере) ---------- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  /* ---------- кадр ---------- */
  function render(now) {
    const t = now / 1000;
    const p = parseFloat(getComputedStyle(hero).getPropertyValue("--p")) || 0;
    const mobile = W < 700;
    const vmin = Math.min(W, H);
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    items.forEach((it, i) => {
      const pos = mobile ? it.mob : it.desk;
      const px = pos.size * vmin * (mobile ? 1 : 1);
      const scale = (px / W) * viewW / it.base;
      const o = it.obj;
      o.scale.setScalar(scale * (1 + p * 0.25));

      const bob = reduced ? 0 : Math.sin(t * 0.9 + it.phase) * 0.012;
      o.position.x = ((pos.x + it.fly[0] * p) * viewW) / 2 + mouse.x * 0.15 * (i + 1);
      o.position.y = ((pos.y + it.fly[1] * p + bob * 8) * viewH) / 2 - mouse.y * 0.1 * (i + 1);
      o.position.z = Math.sin(t * 0.6 + it.phase) * 0.3;

      const k = reduced ? 0 : 1;
      if (it.spinAxis) {
        o.rotation.set(it.rot[0] + mouse.y * 0.2, t * 0.6 * k + p * 4, it.rot[2] + Math.sin(t * 0.7) * 0.12 * k + p * 1.2);
      } else {
        o.rotation.set(
          it.rot[0] + Math.sin(t * 0.55 + it.phase) * 0.28 * k + mouse.y * 0.25 + p * 1.2,
          it.rot[1] + Math.sin(t * 0.45 + it.phase) * 0.45 * k + mouse.x * 0.35 + p * 1.6,
          it.rot[2] + Math.sin(t * 0.35 + it.phase) * 0.08 * k + p * 0.8
        );
      }
    });

    renderer.domElement.style.opacity = String(Math.max(0, 1 - p * 0.6));
    renderer.render(scene, camera);
  }

  /* ---------- цикл: только пока первый экран виден ---------- */
  let running = false, raf = 0;
  const loop = (now) => { render(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (reduced) { render(performance.now()); return; } if (running) return; running = true; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())).observe(stage);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  new ResizeObserver(resize).observe(stage);
  resize();
  if (reduced) { window.addEventListener("scroll", () => render(performance.now()), { passive: true }); }
}
