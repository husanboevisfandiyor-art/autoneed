/* =========================================================
   Анимации-«фишки» AutoNeed:
   заставка, золотой курсор, магнитные кнопки, заголовки,
   которые «выезжают» по словам, 3D-наклон карточек с бликом,
   наклон бегущих строк от скорости прокрутки, искры по клику,
   огромная надпись AUTONEED в подвале.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- 1. Заставка: колесо логотипа крутится, счётчик до 100, шторки разъезжаются ---------- */
  const intro = $("#intro");
  if (intro) {
    if (reduced || sessionStorage.getItem("an_intro")) {
      intro.remove();
    } else {
      sessionStorage.setItem("an_intro", "1");
      document.documentElement.classList.add("is-intro");
      const num = $(".intro__num", intro);
      const t0 = performance.now(), dur = 1500;
      const tick = (now) => {
        const k = clamp((now - t0) / dur, 0, 1);
        num.textContent = String(Math.round((1 - Math.pow(1 - k, 3)) * 100)).padStart(3, "0");
        if (k < 1) return requestAnimationFrame(tick);
        intro.classList.add("is-done");
        document.documentElement.classList.remove("is-intro");
        setTimeout(() => intro.remove(), 1100);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ---------- 2. Заголовки разделов выезжают из-под маски по словам ---------- */
  function splitWords(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/([ \t\r\n]+)/).forEach((part) => {
            if (!part) return;
            if (/^[ \t\r\n]+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const outer = document.createElement("span");
            outer.className = "sw";
            const inner = document.createElement("span");
            inner.textContent = part;
            inner.style.setProperty("--i", i++);
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1 && ch.tagName !== "BR") {
          walk(ch);
        }
      });
    };
    walk(el);
    el.classList.add("split");
  }
  const heads = $$(".finder h2, .service h2, .why h2, .order h2, .faq h2, .cta h2, .types__head h2, .dust__title");
  heads.forEach((h) => { h.classList.remove("reveal"); splitWords(h); });
  const headIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); headIO.unobserve(e.target); }
  }), { rootMargin: "0px 0px -12% 0px" });
  heads.forEach((h) => (reduced ? h.classList.add("in") : headIO.observe(h)));

  /* ---------- 3. Огромная надпись в подвале: буквы поднимаются, по ним бежит золотой блик ---------- */
  const big = $(".footer__big");
  if (big) {
    big.innerHTML = [...big.textContent].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
    new IntersectionObserver(([e]) => { if (e.isIntersecting) big.classList.add("in"); }, { threshold: 0.3 }).observe(big);
    // блик бежит, только пока надпись на экране
    new IntersectionObserver((es) => big.classList.toggle("run", es[es.length - 1].isIntersecting)).observe(big);
  }

  /* ---------- 4. Наклон бегущих строк от скорости прокрутки ---------- */
  let lastY = window.scrollY, curY = lastY, vel = 0, velRaf = 0;
  const marq = $$(".marquee"), brands = $(".brands");
  const velLoop = () => {
    vel += ((curY - lastY) - vel) * 0.12;
    lastY = curY;
    const rest = Math.abs(vel) < 0.05;
    const skew = rest ? 0 : clamp(vel * -0.35, -12, 12);
    marq.forEach((m, i) => (m.style.transform = `skewX(${(i ? -skew : skew).toFixed(2)}deg)`));
    velRaf = rest ? 0 : requestAnimationFrame(velLoop); // строки успокоились — цикл останавливается
  };
  if (!reduced && marq.length) window.AN.onScroll((y) => {
    curY = y;
    if (velRaf) return;
    if (window.AN.inView(brands, y)) velRaf = requestAnimationFrame(velLoop); else lastY = y;
  });

  /* ---------- 5. Искры при нажатии на золотую кнопку ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".btn--accent");
    if (!b || reduced) return;
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("i");
      s.className = "spark";
      const a = (i / 14) * Math.PI * 2 + Math.random() * 0.4, d = 40 + Math.random() * 50;
      s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
      s.style.setProperty("--dx", Math.cos(a) * d + "px");
      s.style.setProperty("--dy", Math.sin(a) * d + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 750);
    }
  });

  if (!finePointer || reduced) return; // всё, что ниже, — только для мыши

  /* ---------- 6. Золотой курсор: точка + кольцо, кольцо растёт на ссылках ---------- */
  const dot = document.createElement("div"), ring = document.createElement("div");
  dot.className = "cur-dot"; ring.className = "cur-ring";
  ring.innerHTML = "<span></span>";
  document.body.append(ring, dot);
  document.documentElement.classList.add("has-cursor");
  const pos = { x: innerWidth / 2, y: innerHeight / 2 }, rp = { x: pos.x, y: pos.y };
  window.addEventListener("pointermove", (e) => {
    pos.x = e.clientX; pos.y = e.clientY;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
  }, { passive: true });
  document.addEventListener("pointerdown", () => ring.classList.add("is-down"));
  document.addEventListener("pointerup", () => ring.classList.remove("is-down"));
  document.addEventListener("pointerleave", () => ring.classList.add("is-hidden"));
  document.addEventListener("pointerenter", () => ring.classList.remove("is-hidden"));
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest("a, button, .tcard, .qa__q");
    ring.classList.toggle("is-link", !!t);
    const label = e.target.closest(".tcard") ? "AUTONEED" : "";
    ring.firstChild.textContent = label;
    ring.classList.toggle("has-label", !!label);
  });
  const ringLoop = () => {
    rp.x += (pos.x - rp.x) * 0.16; rp.y += (pos.y - rp.y) * 0.16;
    ring.style.transform = `translate(${rp.x}px, ${rp.y}px)`;
    requestAnimationFrame(ringLoop);
  };
  requestAnimationFrame(ringLoop);

  /* ---------- 7. Магнитные кнопки: тянутся к курсору ---------- */
  $$(".btn, .totop").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
      b.style.translate = `${x}px ${y}px`;
    });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; });
  });

  /* ---------- 8. 3D-наклон карточек с золотым бликом под курсором ---------- */
  $$(".tcard, .why__card, .ostep").forEach((c) => {
    c.classList.add("tilt");
    if (!c.querySelector(".glare")) {
      const g = document.createElement("span");
      g.className = "glare"; g.setAttribute("aria-hidden", "true");
      c.appendChild(g);
    }
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty("--rx", ((0.5 - py) * 10).toFixed(2) + "deg");
      c.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
      c.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
      c.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
      c.classList.add("is-tilt");
    });
    c.addEventListener("pointerleave", () => {
      c.classList.remove("is-tilt");
      c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg");
    });
  });
})();
