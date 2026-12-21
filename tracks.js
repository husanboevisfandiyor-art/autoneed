/* =========================================================
   Золотые линии-«трассы» в фоне разделов (как у сайта Хэмилтона).
   Петли медленно перетекают, по каждой едет светящийся «болид»,
   курсор отталкивает линии.
   Только на компьютере: на телефоне линии мешали читать, поэтому там
   не создаётся ни сами линии, ни их анимация.
   Подключение:  <div data-tracks>          — тёмный фон
                 <div data-tracks="light">  — молочный фон
                 <div data-tracks="hero">   — первый экран (больше петель,
                                              при прокрутке разлетаются)
   ========================================================= */
(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";
  const AN = window.AN;
  const mouse = { x: -9999, y: -9999 };
  window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  // места петель: [центр X, центр Y, радиус] в долях блока
  const LAYOUTS = {
    hero: {
      desk: [[0.12, 0.25, 0.3], [0.88, 0.2, 0.26], [0.1, 0.85, 0.34], [0.9, 0.8, 0.3], [0.5, 0.5, 0.58], [0.32, 0.08, 0.2], [0.68, 0.95, 0.22]],
      mob: [[0.15, 0.2, 0.42], [0.85, 0.32, 0.38], [0.2, 0.82, 0.4], [0.82, 0.86, 0.36], [0.5, 0.5, 0.62]],
    },
    section: {
      desk: [[0.06, 0.2, 0.34], [0.94, 0.3, 0.3], [0.1, 0.9, 0.3], [0.9, 0.88, 0.34], [0.55, 0.55, 0.45]],
      mob: [[0.1, 0.15, 0.5], [0.9, 0.55, 0.45], [0.2, 0.92, 0.45], [0.6, 0.35, 0.35]],
    },
  };

  // Catmull-Rom → кубические кривые Безье (гладкая замкнутая линия)
  function smoothClosed(pts) {
    const n = pts.length;
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d + "Z";
  }

  function mount(host) {
    const mode = host.dataset.tracks || "dark";
    const isHero = mode === "hero";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "tracks tracks--" + mode);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("preserveAspectRatio", "none");
    const gBase = document.createElementNS(NS, "g"), gGlow = document.createElementNS(NS, "g");
    gGlow.setAttribute("class", "tracks__glow");
    svg.append(gBase, gGlow);
    const grid = host.querySelector(":scope > .hero__grid");
    if (grid) grid.replaceWith(svg); else host.prepend(svg);
    const scrollHost = isHero ? host.closest("[data-scroll]") : null;

    let W = 1, H = 1, tracks = [];
    function build() {
      gBase.innerHTML = ""; gGlow.innerHTML = "";
      const set = LAYOUTS[isHero ? "hero" : "section"][W < 700 ? "mob" : "desk"];
      tracks = set.map(([cx, cy, r], i) => {
        const n = 9;
        const seeds = Array.from({ length: n }, () => ({ a: Math.random() * 6.28, s: 0.25 + Math.random() * 0.45, f: 0.35 + Math.random() * 0.4 }));
        const base = document.createElementNS(NS, "path"); base.setAttribute("class", "trk");
        const glow = document.createElementNS(NS, "path"); glow.setAttribute("class", "trk-car"); glow.setAttribute("pathLength", "1000");
        gBase.appendChild(base); gGlow.appendChild(glow);
        return { cx, cy, r, n, seeds, base, glow, speed: (i % 2 ? -1 : 1) * (18 + Math.random() * 22), rot: Math.random() * 6.28, off: Math.random() * 1000 };
      });
    }

    const sm = { x: -9999, y: -9999 };
    function frame(now) {
      const t = now / 1000;
      const p = AN.progress.get(scrollHost) || 0;
      const rect = host.getBoundingClientRect();
      sm.x += (mouse.x - rect.left - sm.x) * 0.08; sm.y += (mouse.y - rect.top - sm.y) * 0.08;
      // для высоких разделов размер петель считаем от ширины экрана, а не от высоты блока
      const unit = Math.min(W, Math.max(H, 1), window.innerHeight * 1.1);
      tracks.forEach((tr, ti) => {
        const cx = tr.cx * W + (tr.cx - 0.5) * W * p * 0.8;
        const cy = tr.cy * H + (tr.cy - 0.5) * H * p * 0.8;
        const R = tr.r * unit * (1 + p * 0.6);
        const pts = [];
        for (let k = 0; k < tr.n; k++) {
          const sd = tr.seeds[k];
          const ang = tr.rot + (k / tr.n) * Math.PI * 2 + p * (ti % 2 ? -1.2 : 1.2) + (reduced ? 0 : t * 0.03);
          const wob = reduced ? 0 : Math.sin(t * sd.f + sd.a) * 0.18;
          const rr = R * (1 - sd.s * 0.6 + wob);
          let x = cx + Math.cos(ang) * rr * 1.25, y = cy + Math.sin(ang) * rr;
          const dx = x - sm.x, dy = y - sm.y, d2 = dx * dx + dy * dy, rad = Math.min(W, window.innerHeight) * 0.22;
          if (d2 < rad * rad) { const d = Math.sqrt(d2) || 1, k2 = (1 - d / rad) * rad * 0.35; x += (dx / d) * k2; y += (dy / d) * k2; }
          pts.push([x, y]);
        }
        const d = smoothClosed(pts);
        tr.base.setAttribute("d", d);
        tr.glow.setAttribute("d", d);
        tr.glow.style.strokeDashoffset = String(-(tr.off + (reduced ? 0 : t * tr.speed)));
      });
      if (isHero) svg.style.opacity = String(Math.max(0, 1 - p * 0.7));
    }

    function resize() {
      const nw = host.clientWidth, rebuild = nw !== W || !tracks.length;
      W = nw; H = host.clientHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      if (rebuild) build();
      frame(performance.now());
    }

    let running = false, raf = 0;
    let fn = 0;
    // на слабом устройстве перерисовываем линии через кадр — глазу не заметно, нагрузка вдвое меньше
    const loop = (now) => { if (!(window.AN && window.AN.isLite() && (fn++ & 1))) frame(now); raf = requestAnimationFrame(loop); };
    const start = () => { if (running || reduced) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver((es) => (es[es.length - 1].isIntersecting && !document.hidden ? start() : stop()));
    const ro = new ResizeObserver(resize);
    io.observe(host); ro.observe(host);
    const onVis = () => {
      if (document.hidden) return stop();
      const r = host.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) start();
    };
    const onScroll = () => frame(performance.now());
    document.addEventListener("visibilitychange", onVis);
    if (reduced) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      stop(); io.disconnect(); ro.disconnect(); svg.remove();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
    };
  }

  // компьютер — рисуем; окно сузили до размера телефона — убираем совсем
  let unmount = [];
  const sync = () => {
    unmount.forEach((fn) => fn());
    unmount = AN.isPhone() ? [] : [...document.querySelectorAll("[data-tracks]")].map(mount);
  };
  sync();
  AN.onPhoneChange(sync);
})();
