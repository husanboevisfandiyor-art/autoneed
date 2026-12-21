(() => {
  "use strict";

  /* ===== Контакты — поменяйте на свои ===== */
  const CONFIG = {
    telegram: "https://t.me/autoneed_app",      // ссылка на Telegram-бота, например https://t.me/autoneed_bot
    phone: "+998998156009",
    phoneLabel: "+998 99 815 60 09",
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const AN = window.AN; // общие помощники из perf.js
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let uid = 0;

  /* =========================================================
     Иллюстрации фильтров (SVG)
     ========================================================= */
  /* Логотип AutoNeed: AUT + колесо + NEED, силуэт машины, круг.
     Зелёные части — фирменный акцент, NEED — currentColor (белый на тёмном, чёрный на светлом). */
  const G = "#C9A227";
  const logoWheel = (cx, cy) => {
    const spokes = Array.from({ length: 7 }, (_, k) => {
      const a = (k / 7) * Math.PI * 2 - Math.PI / 2;
      const c = Math.cos(a), s = Math.sin(a);
      return `<path d="M${cx + c * 17} ${cy + s * 17} L${cx + c * 44} ${cy + s * 44}" stroke="${G}" stroke-width="11" stroke-linecap="round"/>`;
    }).join("");
    return `<circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="${G}" stroke-width="13"/>
      <circle cx="${cx}" cy="${cy}" r="47" fill="none" stroke="${G}" stroke-width="4"/>
      ${spokes}<circle cx="${cx}" cy="${cy}" r="10" fill="${G}"/>`;
  };
  const logoCar = `
    <path d="M163 551 C250 505 350 488 470 486 C560 440 650 420 735 420 C830 421 905 446 968 472 C1050 481 1112 505 1133 551 C1100 515 1040 498 965 488 C900 470 820 440 735 438 C660 438 580 455 497 487 L690 500 C560 506 470 505 400 503 C300 505 230 520 163 551 Z" fill="${G}"/>
    <path d="M678 551 C740 510 820 482 882 470 C810 480 740 505 678 551 Z" fill="${G}"/>`;
  const logoWord = (id) => `
    <g transform="translate(0 705) skewX(-12) translate(0 -705)" font-family="Manrope, Arial Black, sans-serif" font-weight="800" font-size="178">
      <text x="88" y="705" textLength="385" lengthAdjust="spacingAndGlyphs" fill="${G}">AUT</text>
      <text x="676" y="705" textLength="515" lengthAdjust="spacingAndGlyphs" fill="currentColor">NEED</text>
    </g>
    ${logoWheel(592, 640)}`;

  const SVG = {
    // полный логотип с кругом
    logo: () => `<svg viewBox="60 90 1140 994" fill="none" role="img" aria-label="AutoNeed">
      <path d="M220 476 A405 405 0 0 1 1026 458" stroke="${G}" stroke-width="11" stroke-linecap="round"/>
      <path d="M230 746 A405 405 0 0 0 1024 746" stroke="${G}" stroke-width="11" stroke-linecap="round"/>
      ${logoCar}${logoWord()}</svg>`,
    // компактный: машина + надпись (для шапки и подвала)
    wordmark: () => `<svg viewBox="70 405 1135 315" fill="none" role="img" aria-label="AutoNeed">${logoCar}${logoWord()}</svg>`,

    mark: () => `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="17" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="20" r="6" fill="currentColor"/><g stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M20 3v7M20 30v7M3 20h7M30 20h7"/></g></svg>`,

    oil: () => {
      const i = ++uid;
      const holes = Array.from({ length: 8 }, (_, k) => {
        const a = (k / 8) * Math.PI * 2;
        return `<ellipse cx="${100 + Math.cos(a) * 33}" cy="${40 + Math.sin(a) * 8.5}" rx="4.6" ry="1.7" fill="#0b0b0b"/>`;
      }).join("");
      const ribs = Array.from({ length: 13 }, (_, k) => {
        const x = 36 + k * 10.6;
        return `<path d="M${x} 196 V226" stroke="rgba(255,255,255,${k % 2 ? .05 : .1})" stroke-width="3"/>`;
      }).join("");
      return `<svg viewBox="0 0 200 260">
        <defs>
          <linearGradient id="ob${i}" x1="0" x2="1">
            <stop offset="0" stop-color="#050505"/><stop offset=".22" stop-color="#2f322e"/>
            <stop offset=".38" stop-color="#55594f"/><stop offset=".55" stop-color="#1b1c1a"/>
            <stop offset="1" stop-color="#050505"/></linearGradient>
          <linearGradient id="og${i}" x1="0" x2="1">
            <stop offset="0" stop-color="#8A6D12"/><stop offset=".3" stop-color="#DDBB4A"/>
            <stop offset=".45" stop-color="#F0DC94"/><stop offset=".6" stop-color="#C9A227"/>
            <stop offset="1" stop-color="#7A5F0F"/></linearGradient>
          <linearGradient id="om${i}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#f2f3f0"/><stop offset=".5" stop-color="#9ea39a"/><stop offset="1" stop-color="#d9dcd5"/></linearGradient>
          <radialGradient id="os${i}"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        </defs>
        <ellipse cx="100" cy="246" rx="82" ry="12" fill="url(#os${i})"/>
        <path d="M30 40 V228 A70 16 0 0 0 170 228 V40 Z" fill="url(#ob${i})"/>
        ${ribs}
        <rect x="30" y="118" width="140" height="44" fill="url(#og${i})"/>
        <path d="M30 118 h140 M30 162 h140" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>
        <text x="100" y="146" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="17" letter-spacing="2" fill="#111111">AUTONEED</text>
        <path d="M44 60 V210" stroke="rgba(255,255,255,.18)" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="100" cy="40" rx="70" ry="16" fill="url(#om${i})"/>
        <ellipse cx="100" cy="40" rx="58" ry="12.6" fill="none" stroke="#1d1f1c" stroke-width="5"/>
        <ellipse cx="100" cy="40" rx="45" ry="10" fill="#c7cbc2"/>
        ${holes}
        <ellipse cx="100" cy="40" rx="17" ry="4.6" fill="#7f857a"/>
        <ellipse cx="100" cy="40.6" rx="11" ry="3" fill="#0b0b0b"/>
      </svg>`;
    },

    air: (dark = false) => {
      const i = ++uid;
      const n = 16, w = 200 / n;
      const pleats = Array.from({ length: n }, (_, k) =>
        `<rect x="${30 + k * w}" y="34" width="${w / 2}" height="132" fill="url(#ap${i}a)"/><rect x="${30 + k * w + w / 2}" y="34" width="${w / 2}" height="132" fill="url(#ap${i}b)"/>`
      ).join("");
      const [l1, l2, d1, d2] = dark ? ["#4a4d47", "#383a35", "#20221f", "#151614"] : ["#fbfbf6", "#ecebdf", "#cfd1c4", "#b7baab"];
      return `<svg viewBox="0 0 260 200">
        <defs>
          <linearGradient id="ap${i}a" y2="1" x2="0"><stop offset="0" stop-color="${l1}"/><stop offset="1" stop-color="${l2}"/></linearGradient>
          <linearGradient id="ap${i}b" y2="1" x2="0"><stop offset="0" stop-color="${d1}"/><stop offset="1" stop-color="${d2}"/></linearGradient>
          <linearGradient id="af${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2d28"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient>
          <radialGradient id="as${i}"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        </defs>
        <ellipse cx="130" cy="188" rx="120" ry="10" fill="url(#as${i})"/>
        <rect x="14" y="18" width="232" height="164" rx="16" fill="url(#af${i})"/>
        <rect x="14" y="18" width="232" height="164" rx="16" fill="none" stroke="#C9A227" stroke-width="5"/>
        ${pleats}
        <rect x="30" y="34" width="200" height="132" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/>
        <rect x="30" y="34" width="200" height="30" fill="rgba(255,255,255,.12)"/>
        <rect x="96" y="172" width="68" height="8" rx="4" fill="#C9A227"/>
      </svg>`;
    },

    cabin: () => SVG.air(true),

    fuel: () => {
      const i = ++uid;
      return `<svg viewBox="0 0 200 260">
        <defs>
          <linearGradient id="fb${i}" x1="0" x2="1">
            <stop offset="0" stop-color="#7c8278"/><stop offset=".25" stop-color="#f3f4f1"/>
            <stop offset=".45" stop-color="#c3c7bf"/><stop offset=".75" stop-color="#5b6058"/><stop offset="1" stop-color="#2c2f2a"/></linearGradient>
          <linearGradient id="fn${i}" x1="0" x2="1"><stop offset="0" stop-color="#111"/><stop offset=".4" stop-color="#4a4d47"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient>
          <radialGradient id="fs${i}"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        </defs>
        <ellipse cx="100" cy="248" rx="60" ry="9" fill="url(#fs${i})"/>
        <rect x="90" y="6" width="20" height="34" rx="4" fill="url(#fn${i})"/>
        <rect x="86" y="14" width="28" height="5" rx="2" fill="#C9A227"/>
        <rect x="90" y="214" width="20" height="30" rx="4" fill="url(#fn${i})"/>
        <rect x="86" y="230" width="28" height="5" rx="2" fill="#C9A227"/>
        <path d="M54 46 Q54 34 70 34 H130 Q146 34 146 46 V206 Q146 218 130 218 H70 Q54 218 54 206 Z" fill="url(#fb${i})"/>
        <rect x="54" y="92" width="92" height="66" fill="#111111"/>
        <path d="M86 106 v24 M86 106 l-7 9 M86 106 l7 9" stroke="#C9A227" stroke-width="4" stroke-linecap="round" fill="none" transform="rotate(180 86 120)"/>
        <text x="122" y="129" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="13" fill="#fff">AN</text>
        <path d="M54 60 H146 M54 196 H146" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
      </svg>`;
    },

    trans: () => {
      const i = ++uid;
      const mesh = Array.from({ length: 14 }, (_, k) => `<path d="M${46 + k * 13} 74 L${34 + k * 13} 148" stroke="rgba(255,255,255,.07)" stroke-width="2"/>`).join("");
      return `<svg viewBox="0 0 260 200">
        <defs>
          <linearGradient id="tb${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f38"/><stop offset=".5" stop-color="#151614"/><stop offset="1" stop-color="#050505"/></linearGradient>
          <linearGradient id="tt${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5f56"/><stop offset="1" stop-color="#1c1d1b"/></linearGradient>
          <radialGradient id="ts${i}"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        </defs>
        <ellipse cx="130" cy="184" rx="118" ry="11" fill="url(#ts${i})"/>
        <path d="M30 70 L230 60 L244 150 L18 162 Z" fill="url(#tb${i})"/>
        <path d="M30 70 L230 60 L232 76 L28 86 Z" fill="#C9A227"/>
        ${mesh}
        <path d="M18 162 L244 150 L244 160 L18 172 Z" fill="#050505"/>
        <ellipse cx="170" cy="40" rx="22" ry="9" fill="url(#tt${i})"/>
        <rect x="148" y="40" width="44" height="30" fill="url(#tt${i})"/>
        <ellipse cx="170" cy="40" rx="22" ry="9" fill="#C9A227"/>
        <ellipse cx="170" cy="40" rx="14" ry="5.5" fill="#111111"/>
      </svg>`;
    },
  };
  $$("[data-svg]").forEach((el) => (el.innerHTML = SVG[el.dataset.svg]()));

  /* =========================================================
     Текст, загорающийся по словам
     ========================================================= */
  const stmt = $("#statement");
  // слова, которые подсвечиваются золотом (свои для каждого языка — в data-hl)
  const HL = (stmt.dataset.hl || "двигатель.,чистое.").split(",");
  stmt.innerHTML = stmt.textContent.trim().split(/\s+/)
    .map((w) => `<span class="w${HL.includes(w.toLowerCase()) ? " hl" : ""}">${w}</span>`).join(" ");
  const words = $$(".w", stmt);

  /* =========================================================
     Марки (бегущая строка, двигается от скролла)
     ========================================================= */
  const UZ = document.documentElement.lang === "uz";
  const BRANDS = ["Chevrolet", "BYD", "Kia", "Hyundai", "Toyota", "Isuzu", "MAN", UZ ? "KAMAZ" : "КАМАЗ", "Volkswagen", "Mercedes-Benz", "Daewoo", "Lexus"];
  const rowHTML = (list) => list.concat(list).map((b) => `<span>${b}</span><i></i>`).join("");
  $("#rowA").innerHTML = rowHTML(BRANDS);
  $("#rowB").innerHTML = rowHTML([...BRANDS].reverse());

  /* =========================================================
     Анимация потока (canvas)
     ========================================================= */
  const canvas = $("#flow");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  const parts = [];
  let howP = 0, howVisible = false, flowRaf = 0;

  function sizeCanvas() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function spawn() {
    const dirty = Math.random() < 0.55;
    const k = clamp(W / 640, .55, 1); // мельче частицы на маленьком экране
    parts.push({
      x: -10, y: H * 0.18 + Math.random() * H * 0.7,
      vx: (1.2 + Math.random() * 1.6) * k, vy: (Math.random() - .5) * .4,
      r: (dirty ? 2.6 + Math.random() * 3 : 1.4 + Math.random() * 1.2) * k,
      dirty, stuck: false, life: 0,
    });
  }
  function drawFlow() {
    if (howVisible) {
      ctx.clearRect(0, 0, W, H);
      const mx = W * 0.52;                 // позиция фильтра
      const strength = clamp(howP * 1.6);  // насколько «включён» фильтр
      const rate = W < 500 ? 1 + Math.round(howP * 2) : 2 + Math.round(howP * 3);
      for (let k = 0; k < rate; k++) spawn();

      // поток
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        if (!p.stuck) {
          p.x += p.vx * (1 + howP); p.y += p.vy + Math.sin((p.x + p.life) * .03) * .3;
          if (p.dirty && p.x > mx - 14 - p.r && Math.random() < strength + .05) {
            p.stuck = true; p.x = mx - 14 - p.r - Math.random() * (6 + 30 * howP);
          }
        }
        if (p.x > W + 20 || p.life > 900) parts.splice(i, 1);
      }
      if (parts.length > 900) parts.splice(0, parts.length - 900);

      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.dirty) ctx.fillStyle = p.stuck ? "rgba(140,128,108,.85)" : "rgba(170,160,140,.75)";
        else ctx.fillStyle = p.x > mx ? "rgba(201,162,39,.95)" : "rgba(245,245,240,.5)";
        ctx.fill();
      }

      // фильтрующая мембрана (гофра)
      const top = H * 0.12, bot = H * 0.92, folds = 22;
      ctx.lineWidth = 3;
      ctx.strokeStyle = `rgba(201,162,39,${.25 + strength * .75})`;
      ctx.beginPath();
      for (let f = 0; f <= folds; f++) {
        const y = top + (bot - top) * (f / folds);
        ctx.lineTo(mx + (f % 2 ? 1 : -1) * (W < 500 ? 8 : 12), y);
      }
      ctx.stroke();
      ctx.fillStyle = `rgba(201,162,39,${.05 + strength * .1})`;
      ctx.fillRect(mx - 14, top, 28, bot - top);
      // свечение
      const g = ctx.createLinearGradient(mx, 0, W, 0);
      g.addColorStop(0, `rgba(201,162,39,${.12 * strength})`); g.addColorStop(1, "rgba(201,162,39,0)");
      ctx.fillStyle = g; ctx.fillRect(mx + 14, top, W - mx, bot - top);
    }
    // рисуем только пока раздел на экране
    flowRaf = howVisible ? requestAnimationFrame(drawFlow) : 0;
  }

  /* =========================================================
     Scroll-движок
     ========================================================= */
  const header = $("#header"), progress = $("#progress"), toTop = $("#toTop");
  const sections = $$("[data-scroll]");
  const typesSec = $(".types"), track = $("#track");
  const howSec = $(".how"), steps = $$(".step");
  const rowA = $("#rowA"), rowB = $("#rowB"), brands = $(".brands");
  const darkSections = $$("[data-dark]");
  const statement = $(".statement"), faq = $(".faq");
  // кому нужна доля прокрутки в CSS (--p): только этим элементам, а не всему разделу
  const pTargets = new Map([[".hero", ".hero__stage > div"], [".how", ".how__bar span"], [".order", ".order__line span"], [".cta", ".cta__ring"]]
    .map(([s, t]) => [$(s), $$(t, $(s))]));
  let svh = 0, pageH = 0, trackDist = 0, rowBHalf = 0, probe = 30, lit = -1, active = -1;

  let lastTopY = 0, goingUp = false;
  const heroIntro = $(".hero__intro");
  function sizeTypes() {
    // высота секции = горизонтальная длина дорожки + экран
    trackDist = Math.max(0, track.scrollWidth - window.innerWidth);
    typesSec.style.height = `calc(100svh + ${trackDist}px)`;
    // всё, что меряется, — здесь, а не на каждом кадре прокрутки
    svh = $(".sticky").offsetHeight;
    rowBHalf = rowB.scrollWidth / 2;
    probe = header.offsetHeight / 2;
    AN.remeasure();
  }

  function progressOf(el, y) {
    const b = AN.box(el), top = b.top - y;
    const range = b.height - svh;
    return range > 0 ? clamp(-top / range) : clamp((svh - top) / (svh + b.height));
  }

  function update(y) {
    const vh = AN.vh;
    // сначала все замеры, потом все изменения
    pageH = AN.box(document.documentElement).height;
    const ps = sections.map((s) => progressOf(s, y));
    const max = pageH - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (Math.abs(y - lastTopY) > 6) { goingUp = y < lastTopY; lastTopY = y; }
    toTop.classList.toggle("show", goingUp && y > vh * 1.5 && !(AN.isPhone() && AN.inView(faq, y))); // на телефоне не закрываем кнопки «+» в вопросах
    if (heroIntro) heroIntro.style.visibility = y > vh * 0.45 ? "hidden" : "";

    sections.forEach((s, i) => {
      const p = +ps[i].toFixed(4);
      if (AN.progress.get(s) === p) return;
      AN.progress.set(s, p);
      (pTargets.get(s) || []).forEach((t) => t.style.setProperty("--p", p));
    });

    // статья по словам
    const nowLit = Math.floor(clamp((AN.progress.get(statement) - .05) / .8) * words.length);
    if (nowLit !== lit) { lit = nowLit; words.forEach((w, i) => w.classList.toggle("on", i < lit)); }

    // как работает
    howP = AN.progress.get(howSec);
    howVisible = AN.inView(howSec, y);
    if (howVisible && !flowRaf) flowRaf = requestAnimationFrame(drawFlow);
    const nowActive = Math.min(2, Math.floor(howP * 3));
    if (nowActive !== active) { active = nowActive; steps.forEach((s, i) => s.classList.toggle("is-active", i === active)); }

    // горизонтальная галерея
    track.style.transform = `translate3d(${(-AN.progress.get(typesSec) * trackDist).toFixed(1)}px,0,0)`;

    // марки
    if (AN.inView(brands, y)) {
      const shift = (svh - (AN.box(brands).top - y)) * 0.5;
      rowA.style.transform = `translate3d(${-shift}px,0,0)`;
      rowB.style.transform = `translate3d(${shift - rowBHalf}px,0,0)`;
    }

    // шапка: тёмная или светлая в зависимости от фона под ней
    const overDark = darkSections.some((s) => { const b = AN.box(s); return b.top <= y + probe && b.top + b.height >= y + probe; });
    header.classList.toggle("is-light", !overDark);
    header.classList.toggle("is-dark", overDark && y > 40);
  }

  AN.onScroll(update);
  // на телефоне при прокрутке прячется панель адреса и меняется высота окна — на это не перестраиваемся
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (AN.isPhone() && window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    sizeCanvas(); sizeTypes();
  });

  /* ===== Появление и счётчики ===== */
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$("[data-count]", e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -10% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  function countUp(el) {
    const to = +el.dataset.count, t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const k = clamp((t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ===== Ссылки ===== */
  $$(".js-tg").forEach((a) => (a.href = CONFIG.telegram));
  $$(".js-phone").forEach((a) => { a.href = "tel:" + CONFIG.phone; a.textContent = CONFIG.phoneLabel; });

  /* ===== Кнопки с анимацией при наведении =====
     Текст уезжает вправо, точка разрастается и заливает кнопку,
     а слева въезжает тот же текст со стрелкой. */
  const ARROW = '<svg class="ihb__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  $$(".ihb").forEach((b) => {
    const text = b.textContent.trim();
    b.innerHTML = `<span class="ihb__dot" aria-hidden="true"></span><span class="ihb__label">${b.innerHTML}</span><span class="ihb__hover" aria-hidden="true"><span>${text}</span>${ARROW}</span>`;
  });

  /* ===== Меню-капсула: стеклянная подсветка едет за курсором,
     а без курсора стоит на разделе, который сейчас на экране ===== */
  const nav = $("#nav"), pill = $(".nav__pill", nav), navLinks = $$("a", nav);
  let hovered = null, current = null;

  function placePill() {
    const target = hovered || current;
    navLinks.forEach((a) => a.classList.toggle("is-hot", a === target));
    nav.classList.toggle("has-pill", !!target);
    if (!target) return;
    pill.style.width = target.offsetWidth + "px";
    pill.style.transform = `translateX(${target.offsetLeft}px)`;
  }
  navLinks.forEach((a) => {
    a.addEventListener("mouseenter", () => { hovered = a; placePill(); });
    a.addEventListener("focus", () => { hovered = a; placePill(); });
    a.addEventListener("blur", () => { hovered = null; placePill(); });
  });
  nav.addEventListener("mouseleave", () => { hovered = null; placePill(); });

  const navSecs = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
  const touch = window.matchMedia("(hover: none)");
  function spy(y) {
    // на телефоне «наведение» после тапа залипает — при прокрутке отпускаем его
    if (hovered && touch.matches) { hovered = null; placePill(); }
    const mid = y + AN.vh * 0.45;
    const found = navLinks.find((a, i) => {
      if (!navSecs[i]) return false;
      const b = AN.box(navSecs[i]);
      return b.top <= mid && b.top + b.height > mid;
    }) || null;
    if (found !== current) { current = found; placePill(); }
  }
  AN.onScroll(spy);
  window.addEventListener("resize", placePill);
  document.fonts && document.fonts.ready.then(placePill);
  spy(window.scrollY);

  /* ===== Частые вопросы: раскрытие ответа ===== */
  $$(".qa__q").forEach((q) => q.addEventListener("click", () => {
    const item = q.closest(".qa");
    const open = !item.classList.contains("open");
    item.classList.toggle("open", open);
    q.setAttribute("aria-expanded", String(open));
  }));

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  $("#year").textContent = new Date().getFullYear();

  /* ===== Старт ===== */
  sizeCanvas();
  sizeTypes();
  update(window.scrollY);
  document.fonts && document.fonts.ready.then(sizeTypes);
})();
