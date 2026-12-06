/* =========================================================
   3D-тоннель: прокрутка проносит вас сквозь кольца плиток
   с марками авто, видами фильтров и преимуществами AutoNeed.
   В центре сменяется название марки. Чистый CSS 3D — лёгкий,
   работает и на телефоне.
   ========================================================= */
(() => {
  "use strict";
  const sec = document.getElementById("tunnel");
  if (!sec) return;
  const world = sec.querySelector(".tunnel__world");
  const brandEl = sec.querySelector(".tunnel__brand");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const UZ = document.documentElement.lang === "uz";
  const BRANDS = ["Chevrolet", "BYD", "Kia", "Hyundai", "Toyota", "Isuzu", "MAN", UZ ? "KAMAZ" : "КАМАЗ", "Volkswagen", "Mercedes-Benz", "Daewoo", "Lexus"];
  const TYPES = UZ ? ["Moy", "Havo", "Salon", "Yoqilg'i", "Transmissiya"] : ["Масляные", "Воздушные", "Салонные", "Топливные", "Трансмиссии"];
  const FACTS = UZ
    ? ["VIN bo'yicha tanlash", "Bir kunda yetkazish", "Olib ketishda −5%", "1 mln dan bepul", "Yengil", "Yuk", "09:00 — 21:00"]
    : ["Подбор по VIN", "Доставка за день", "−5% самовывоз", "Бесплатно от 1 млн", "Легковые", "Грузовые", "09:00 — 21:00"];
  const TYPE_LABEL = UZ ? "filtrlari" : "фильтры";

  let rings = [], spacing = 320, L = 1;

  function build() {
    const mobile = window.innerWidth < 700;
    const R = mobile ? 210 : Math.min(520, Math.max(380, window.innerWidth * 0.32));
    const tileW = mobile ? 130 : 190, tileH = mobile ? 210 : 280;
    spacing = tileH + 40;
    const per = Math.max(8, Math.floor((2 * Math.PI * R) / (tileW + 16)));
    const N = mobile ? 12 : 14;
    L = N * spacing + 600;
    world.innerHTML = "";
    rings = [];
    let b = 0, ty = 0, fa = 0;
    for (let i = 0; i < N; i++) {
      const ring = document.createElement("div");
      ring.className = "tring";
      const z = -i * spacing - 300;
      ring.dataset.z = z;
      for (let k = 0; k < per; k++) {
        const tile = document.createElement("div");
        const kind = (i * 7 + k * 3) % 5; // 0–1 марка, 2 вид фильтра, 3 факт, 4 пустая «гофра»
        if (kind <= 1) { tile.className = "ttile ttile--brand"; tile.innerHTML = `<span>${BRANDS[b++ % BRANDS.length]}</span>`; }
        else if (kind === 2) { tile.className = "ttile ttile--type"; tile.innerHTML = `<small>${TYPE_LABEL}</small><span>${TYPES[ty++ % TYPES.length]}</span>`; }
        else if (kind === 3) { tile.className = "ttile ttile--fact"; tile.innerHTML = `<span>${FACTS[fa++ % FACTS.length]}</span>`; }
        else { tile.className = "ttile ttile--pleat"; }
        const a = (k / per) * 360 + (i % 2) * (180 / per);
        tile.style.width = tileW + "px"; tile.style.height = tileH + "px";
        tile.style.margin = `${-tileH / 2}px 0 0 ${-tileW / 2}px`;
        tile.style.transform = `rotateZ(${a}deg) translateY(${R}px) rotateX(90deg)`;
        ring.appendChild(tile);
      }
      ring.style.transform = `translateZ(${z}px)`;
      world.appendChild(ring);
      rings.push({ el: ring, z });
    }
    update();
  }

  function progress() {
    const r = sec.getBoundingClientRect();
    const range = r.height - window.innerHeight;
    return range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0;
  }

  let lastBrand = -1;
  function update() {
    const p = reduced ? 0.3 : progress();
    const travel = p * (L - 300);
    world.style.transform = `translateZ(${travel}px) rotateZ(${p * 70}deg)`;
    rings.forEach((r) => {
      const ze = r.z + travel; // >0 — уже пролетели
      let o = ze > 0 ? 1 - ze / 260 : 1 + ze / 3600;
      o = Math.max(0, Math.min(1, o));
      r.el.style.setProperty("--o", o.toFixed(3)); // прозрачность на плитках: opacity на самом кольце «сплющила» бы 3D
      r.el.style.visibility = o < 0.01 ? "hidden" : "visible";
    });
    const idx = Math.min(BRANDS.length - 1, Math.floor(p * BRANDS.length));
    if (idx !== lastBrand) {
      lastBrand = idx;
      brandEl.classList.remove("is-in");
      void brandEl.offsetWidth;
      brandEl.textContent = BRANDS[idx];
      brandEl.classList.add("is-in");
    }
    sec.style.setProperty("--tp", p.toFixed(4));
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  // перестраиваем только при смене ширины (на телефоне высота меняется от панели адреса при прокрутке)
  let rt, lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastW) return update();
    lastW = window.innerWidth;
    clearTimeout(rt); rt = setTimeout(build, 200);
  });
  build();
})();
