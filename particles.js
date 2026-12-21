/* =========================================================
   «Каждая частица на счету»: колесо логотипа AutoNeed
   из тысяч золотых пылинок (Three.js, свой шейдер).
   - при появлении на экране пыль слетается и собирается в колесо;
   - курсор (или палец) расталкивает частицы;
   - колесо можно крутить, потянув мышью или пальцем.
   ========================================================= */
import * as THREE from "three";

const host = document.getElementById("dustCanvas");
const section = document.getElementById("dust");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (host && section) {
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" }); } catch (e) { renderer = null; }

  if (renderer) {
    renderer.debug.checkShaderErrors = false;
    host.appendChild(renderer.domElement);
    section.classList.add("has-dust");
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    /* ---------- точки из нарисованного колеса ---------- */
    const mobile = window.innerWidth < 700;
    const maxDpr = window.AN.isPhone() ? 1.5 : 2;
    const lite = !!(window.AN && window.AN.isLite());
    const COUNT = lite ? (mobile ? 2500 : 5000) : (mobile ? 5000 : 11000);
    const S = 512;
    const cv = document.createElement("canvas");
    cv.width = cv.height = S;
    const x = cv.getContext("2d");
    const c = S / 2;
    x.strokeStyle = x.fillStyle = "#fff";
    x.lineCap = "round";
    x.lineWidth = 44; x.beginPath(); x.arc(c, c, 200, 0, Math.PI * 2); x.stroke();       // шина
    x.lineWidth = 12; x.beginPath(); x.arc(c, c, 150, 0, Math.PI * 2); x.stroke();       // обод
    x.lineWidth = 30;
    for (let i = 0; i < 7; i++) {                                                       // 7 спиц
      const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
      x.beginPath(); x.moveTo(c + Math.cos(a) * 52, c + Math.sin(a) * 52); x.lineTo(c + Math.cos(a) * 140, c + Math.sin(a) * 140); x.stroke();
    }
    x.beginPath(); x.arc(c, c, 38, 0, Math.PI * 2); x.fill();                             // ступица
    const data = x.getImageData(0, 0, S, S).data;
    const filled = [];
    for (let yy = 0; yy < S; yy += 2) for (let xx = 0; xx < S; xx += 2) if (data[(yy * S + xx) * 4 + 3] > 128) filled.push(xx, yy);

    const home = new Float32Array(COUNT * 3), from = new Float32Array(COUNT * 3), rnd = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const k = (Math.random() * (filled.length / 2)) | 0;
      home[i * 3] = (filled[k * 2] - c) / c * 2.2 + (Math.random() - 0.5) * 0.02;
      home[i * 3 + 1] = -(filled[k * 2 + 1] - c) / c * 2.2 + (Math.random() - 0.5) * 0.02;
      home[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
      // откуда пылинка прилетает: широкое облако вокруг
      const r = 5 + Math.random() * 6, th = Math.random() * Math.PI * 2, ph = (Math.random() - 0.5) * 1.6;
      from[i * 3] = Math.cos(th) * r; from[i * 3 + 1] = Math.sin(ph) * r * 0.6; from[i * 3 + 2] = Math.sin(th) * r - 2;
      rnd[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(home, 3));
    geo.setAttribute("aStart", new THREE.BufferAttribute(from, 3));
    geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uForce: { value: 0 },
      uAssemble: { value: reduced ? 1 : 0 },
      uSize: { value: mobile ? 34 : 30 },
      uPixel: { value: Math.min(window.devicePixelRatio || 1, maxDpr) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 aStart; attribute float aRnd;
        uniform float uTime, uForce, uAssemble, uSize, uPixel; uniform vec3 uMouse;
        varying float vR; varying float vGlow;
        void main(){
          float a = clamp((uAssemble - aRnd*0.35) / 0.65, 0.0, 1.0);
          a = a*a*(3.0 - 2.0*a);
          vec3 p = mix(aStart, position, a);
          // лёгкое «дыхание» пыли
          p += 0.03 * vec3(sin(uTime*1.3 + aRnd*40.0), cos(uTime*1.1 + aRnd*31.0), sin(uTime*0.9 + aRnd*17.0));
          // курсор расталкивает частицы
          vec2 d = p.xy - uMouse.xy; float dist = length(d);
          float f = smoothstep(1.3, 0.0, dist) * uForce;
          p.xy += normalize(d + 1e-4) * f * (0.7 + aRnd*0.9);
          p.z  += f * (aRnd - 0.3) * 2.2;
          vGlow = f;
          vR = aRnd;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (0.35 + aRnd*0.75) * uPixel / -mv.z;
        }`,
      fragmentShader: `
        varying float vR; varying float vGlow;
        void main(){
          vec2 q = gl_PointCoord - 0.5; float d = length(q);
          float a = smoothstep(0.5, 0.0, d);
          vec3 gold = vec3(0.788, 0.635, 0.153);
          vec3 milk = vec3(0.961, 0.961, 0.941);
          vec3 col = mix(gold, milk, step(0.9, vR) * 0.85 + vGlow*0.3);
          gl_FragColor = vec4(col, a * (0.55 + 0.45*vR));
        }`,
    });
    const wheel = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(wheel);
    scene.add(group);

    /* ---------- размер и раскладка: на компьютере колесо справа, на телефоне сверху ---------- */
    let W = 1, H = 1;
    function resize() {
      W = host.clientWidth; H = host.clientHeight;
      const isLite = window.AN && window.AN.isLite();
      renderer.setPixelRatio(isLite ? 0.85 : Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(W, H, false);
      camera.aspect = W / H; camera.updateProjectionMatrix();
      const viewH = 2 * Math.tan(THREE.MathUtils.degToRad(17.5)) * 9, viewW = viewH * camera.aspect;
      if (W >= 900) { group.position.set(viewW * 0.24, 0, 0); group.scale.setScalar(Math.min(1.0, viewH / 6.4, viewW / 11)); }
      else {
        // колесо встаёт ровно между шапкой и заголовком, на любой высоте экрана
        const top = 72, bottom = section.querySelector(".eyebrow").offsetTop - 14;
        const d = Math.max(120, Math.min(W * 0.82, bottom - top));
        group.position.set(0, viewH * (0.5 - (top + bottom) / 2 / H), 0);
        group.scale.setScalar(((d / H) * viewH) / 4.1);
      }
      uniforms.uPixel.value = isLite ? 0.85 : Math.min(window.devicePixelRatio || 1, maxDpr);
      if (!running) render(performance.now());
    }

    /* ---------- курсор / палец и вращение ---------- */
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
    let force = 0, forceT = 0, dragging = false, lastX = 0, lastY = 0, velY = 0, velX = 0, rotY = 0, rotX = 0;
    const toLocal = (e) => {
      const r = host.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      plane.normal.set(0, 0, 1).applyQuaternion(group.quaternion);
      plane.constant = -plane.normal.dot(group.position);
      if (ray.ray.intersectPlane(plane, hit)) { group.worldToLocal(hit); uniforms.uMouse.value.copy(hit); }
    };
    section.addEventListener("pointermove", (e) => {
      toLocal(e); forceT = 1;
      if (dragging) {
        velY = (e.clientX - lastX) * 0.006; velX = (e.clientY - lastY) * 0.004;
        lastX = e.clientX; lastY = e.clientY;
      }
    });
    section.addEventListener("pointerleave", () => { forceT = 0; dragging = false; });
    section.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; toLocal(e); forceT = 1; });
    window.addEventListener("pointerup", () => { dragging = false; if (matchMedia("(hover: none)").matches) forceT = 0; });

    /* ---------- кадр ---------- */
    let assembled = reduced;
    function render(now) {
      const t = now / 1000;
      uniforms.uTime.value = t;
      force += (forceT - force) * 0.08;
      uniforms.uForce.value = force;
      if (!assembled) uniforms.uAssemble.value = Math.min(1, uniforms.uAssemble.value + 0.008);
      rotY += velY; rotX += velX; velY *= 0.94; velX *= 0.9; rotX *= 0.96;
      group.rotation.set(rotX + Math.sin(t * 0.4) * 0.12, rotY + Math.sin(t * 0.3) * 0.25, t * 0.05);
      renderer.render(scene, camera);
    }

    let running = false, raf = 0;
    const loop = (now) => { render(now); raf = requestAnimationFrame(loop); };
    const start = () => { if (running) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !document.hidden) { start(); } else stop();
    }, { threshold: 0.05 }).observe(section);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else { const r = section.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) start(); } });
    new ResizeObserver(resize).observe(host);
    window.addEventListener("an:lite", resize);
    resize();
    if (reduced) { stop(); render(performance.now()); }
  }
}
