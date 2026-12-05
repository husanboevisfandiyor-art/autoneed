/* =========================================================
   Фон первого экрана: тонкие золотые петли, похожие на гоночные
   трассы. Петли медленно перетекают, по каждой едет светящийся
   «болид», курсор слегка отталкивает линии, при прокрутке
   трассы разворачиваются и разлетаются.
   ========================================================= */
(() => {
  "use strict";
  const stage = document.querySelector(".hero__stage");
  const hero = document.querySelector(".hero");
  if (!stage) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "hero__tracks");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("preserveAspectRatio", "none");
  const gBase = document.createElementNS(NS, "g"), gGlow = document.createElementNS(NS, "g");
  gGlow.setAttribute("class", "hero__tracks-glow");
  svg.append(gBase, gGlow);
  const grid = stage.querySelector(".hero__grid");
  grid ? grid.replaceWith(svg) : stage.prepend(svg);

  let W = 1, H = 1, tracks = [];

  // одна «трасса»: замкнутая плавная кривая вокруг центра
  function makeTracks() {
    gBase.innerHTML = ""; gGlow.innerHTML = "";
    const mobile = W < 700;
    const defs = mobile
      ? [[0.15, 0.2, 0.42], [0.85, 0.32, 0.38], [0.2, 0.82, 0.4], [0.82, 0.86, 0.36], [0.5, 0.5, 0.62]]
      : [[0.12, 0.25, 0.3], [0.88, 0.2, 0.26], [0.1, 0.85, 0.34], [0.9, 0.8, 0.3], [0.5, 0.5, 0.58], [0.32, 0.08, 0.2], [0.68, 0.95, 0.22]];
    tracks = defs.map(([cx, cy, r], i) => {
      const n = 9;
      const seeds = Array.from({ length: n }, () => ({ a: Math.random() * 6.28, s: 0.25 + Math.random() * 0.45, f: 0.35 + Math.random() * 0.4 }));
      const base = document.createElementNS(NS, "path");
      base.setAttribute("class", "trk");
      const glow = document.createElementNS(NS, "path");
      glow.setAttribute("class", "trk-car");
      glow.setAttribute("pathLength", "1000");
      gBase.appendChild(base); gGlow.appendChild(glow);
      return { cx, cy, r, n, seeds, base, glow, speed: (i % 2 ? -1 : 1) * (18 + Math.random() * 22), rot: Math.random() * 6.28, off: Math.random() * 1000 };
    });
  }

  // Catmull-Rom → кубические кривые Безье (гладкая замкнутая линия)
  function smoothClosed(pts) {
    const n = pts.length;
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d + "Z";
  }

  const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 };
  window.addEventListener("pointermove", (e) => { const r = stage.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });

  function frame(now) {
    const t = now / 1000;
    const p = hero ? parseFloat(getComputedStyle(hero).getPropertyValue("--p")) || 0 : 0;
    mouse.sx += (mouse.x - mouse.sx) * 0.08; mouse.sy += (mouse.y - mouse.sy) * 0.08;
    const unit = Math.min(W, H);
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
        // курсор отталкивает линию
        const dx = x - mouse.sx, dy = y - mouse.sy, d2 = dx * dx + dy * dy, rad = unit * 0.22;
        if (d2 < rad * rad) { const d = Math.sqrt(d2) || 1, k2 = (1 - d / rad) * rad * 0.35; x += (dx / d) * k2; y += (dy / d) * k2; }
        pts.push([x, y]);
      }
      const d = smoothClosed(pts);
      tr.base.setAttribute("d", d);
      tr.glow.setAttribute("d", d);
      tr.glow.style.strokeDashoffset = String(-(tr.off + (reduced ? 0 : t * tr.speed)));
    });
    svg.style.opacity = String(Math.max(0, 1 - p * 0.7));
  }

  function resize() {
    W = stage.clientWidth; H = stage.clientHeight;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    makeTracks();
    frame(performance.now());
  }

  let running = false, raf = 0;
  const loop = (now) => { frame(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (running || reduced) return; running = true; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())).observe(stage);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else if (stage.getBoundingClientRect().bottom > 0) start(); });
  let lastW = 0;
  new ResizeObserver(() => { if (stage.clientWidth !== lastW) { lastW = stage.clientWidth; resize(); } else { H = stage.clientHeight; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); } }).observe(stage);
  if (reduced) window.addEventListener("scroll", () => frame(performance.now()), { passive: true });
})();
