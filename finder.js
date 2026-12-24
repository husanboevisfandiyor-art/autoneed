/* =========================================================
   Блок «Выберите машину»: марка → модель → год и двигатель →
   нужные фильтры → готовый запрос в Telegram.
   Марки, модели и артикулы лежат в cars.js.
   На страницах моделей (filtry/…) машина уже выбрана: data-cars у раздела.
   ========================================================= */
(() => {
  "use strict";
  const sec = document.getElementById("finder");
  if (!sec || !window.AN_CARS) return;
  const $ = (s) => sec.querySelector(s), $$ = (s) => [...sec.querySelectorAll(s)];
  const CARS = window.AN_CARS, PARTS = window.AN_PARTS || [];
  const UZ = document.documentElement.lang === "uz";
  const BOT = document.querySelector(".js-tg").href;

  const T = UZ ? {
    other: "Boshqa model", ask: "Telegramda aniqlaymiz", askBtn: "Telegramda narxini so'rash", vinBtn: "VIN bo'yicha tanlash",
    empty: "Mashinangizni tanlang", copied: "So'rov nusxalandi. Chatda ko'rinmasa, uni qo'yib yuboring.",
    all: "barchasi", engine: "dvigatel", year: "yil",
    msg: (car, list) => `Assalomu alaykum! ${car} uchun filtrlar kerak. Qaysilari: ${list}.`,
    types: { oil: "moy", air: "havo", cabin: "salon", fuel: "yoqilg'i", trans: "transmissiya", diff: "differensial" },
  } : {
    other: "Другая модель", ask: "Уточним в Telegram", askBtn: "Спросить цену в Telegram", vinBtn: "Подобрать по VIN",
    empty: "Выберите машину", copied: "Запрос скопирован. Если в чате его нет, вставьте и отправьте.",
    all: "все", engine: "двигатель", year: "год",
    msg: (car, list) => `Здравствуйте! Нужны фильтры для ${car}. Какие: ${list}.`,
    types: { oil: "масляный", air: "воздушный", cabin: "салонный", fuel: "топливный", trans: "трансмиссии", diff: "дифференциала" },
  };
  const brandLabel = (b) => (UZ && b === "КАМАЗ" ? "KAMAZ" : b);

  const fixed = sec.dataset.cars ? sec.dataset.cars.split("|") : null; // страница одной модели
  const brandBox = $("#fBrands"), modelBox = $("#fModels"), otherRow = $("#fOtherRow"), other = $("#fOther");
  const year = $("#fYear"), engine = $("#fEngine"), title = $("#fCar"), btn = $("#fSend"), note = $("#fNote"), card = $(".fcard");
  const rows = $$(".frow");
  const st = { brand: Object.keys(CARS)[0], model: "", other: false, picked: new Set() };

  const chip = (text, value) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "fchip"; b.textContent = text; b.dataset.v = value;
    b.setAttribute("aria-pressed", "false");
    return b;
  };
  const clearDetails = () => { year.value = ""; engine.value = ""; };
  const press = (box, v) => box.querySelectorAll(".fchip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.v === v)));

  if (!fixed) {
    Object.keys(CARS).forEach((b) => brandBox.append(chip(brandLabel(b), b)));
    for (let y = new Date().getFullYear(); y >= 1990; y--) year.add(new Option(y, y));
  }
  const cars = () => fixed || [`${st.brand} ${st.model}`]; // как машина записана в cars.js

  function drawModels() {
    modelBox.replaceChildren(...CARS[st.brand].map((m) => chip(m, m)), chip(T.other, "*"));
  }

  const inYears = (range, y) => {
    if (!range || !y) return true;
    const [a, b = a] = String(range).split("-").map(Number);
    return y >= a && y <= b;
  };
  function partsFor(type) {
    const e = engine.value.trim().replace(",", ".").toLowerCase();
    return PARTS.filter((p) => p.type === type && cars().includes(p.car) && inYears(p.years, +year.value) && (!p.engine || !e || String(p.engine).toLowerCase().includes(e) || e.includes(String(p.engine).toLowerCase())));
  }

  const modelName = () => (st.other ? other.value.trim() : st.model);
  const ready = () => !!fixed || !!modelName();
  const shortName = () => (fixed ? sec.dataset.name : `${brandLabel(st.brand)} ${modelName()}`);
  // «двигатель 1.5», но просто «электромобиль» и «гибрид DM-i»
  const engineLabel = () => { const e = engine.value.trim(); return !e ? "" : fixed && !/^\d/.test(e) ? e[0].toLowerCase() + e.slice(1) : `${T.engine} ${e}`; };
  const carName = () => [shortName(), year.value && `${year.value} ${T.year}`, engineLabel()].filter(Boolean).join(", ");
  function message() {
    const list = [...st.picked].map((t) => {
      const codes = partsFor(t).map((p) => p.code).filter(Boolean);
      return T.types[t] + (codes.length ? ` (${codes.join(", ")})` : "");
    });
    return T.msg(carName(), list.length ? list.join(", ") : T.all);
  }

  function draw() {
    const ok = ready();
    card.classList.toggle("is-ready", ok);
    if (!fixed) title.textContent = ok ? shortName() : T.empty;
    // если по этой машине уже есть артикулы, у остальных типов честно пишем «уточним»
    const known = ok && !st.other && PARTS.some((p) => cars().includes(p.car));
    rows.forEach((r) => {
      const type = r.dataset.type, found = ok && !st.other ? partsFor(type) : [];
      if (type === "diff") r.hidden = !found.length;
      else if (fixed) { // электромобилю нужен только салонный фильтр
        const o = engine.selectedOptions && engine.selectedOptions[0], only = o && o.dataset.only;
        r.hidden = !!only && only !== type;
      }
      if (r.hidden) st.picked.delete(type);
      r.disabled = !ok;
      r.setAttribute("aria-pressed", String(ok && st.picked.has(type)));
      r.querySelector(".frow__s").textContent = !known ? "" : found.length ? found.map((p) => [p.code, p.price].filter(Boolean).join(" · ")).join(", ") : T.ask;
      r.classList.toggle("has-code", !!found.length);
    });
    btn.querySelector("span").textContent = ok ? T.askBtn : T.vinBtn;
    btn.href = ok ? `${BOT}?text=${encodeURIComponent(message())}` : BOT;
    note.classList.remove("is-copied");
    note.textContent = note.dataset.text;
  }
  note.dataset.text = note.textContent;

  if (!fixed) brandBox.addEventListener("click", (e) => {
    const c = e.target.closest(".fchip"); if (!c) return;
    st.brand = c.dataset.v; st.model = ""; st.other = false; other.value = ""; otherRow.hidden = true;
    clearDetails(); press(brandBox, st.brand); drawModels(); draw();
  });
  if (!fixed) modelBox.addEventListener("click", (e) => {
    const c = e.target.closest(".fchip"); if (!c) return;
    st.other = c.dataset.v === "*"; st.model = st.other ? "" : c.dataset.v;
    clearDetails(); otherRow.hidden = !st.other; press(modelBox, c.dataset.v); draw();
    if (st.other) return other.focus();
    if (window.AN.goal) window.AN.goal("car_selected");
    // на телефоне карточка с фильтрами ниже: подводим к ней
    if (window.innerWidth <= 960) $(".finder__more").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  [other, engine].forEach((i) => i && i.addEventListener("input", draw));
  year.addEventListener("change", draw);
  rows.forEach((r) => r.addEventListener("click", () => {
    const t = r.dataset.type;
    st.picked.has(t) ? st.picked.delete(t) : st.picked.add(t);
    draw();
  }));
  // текст запроса ещё и копируем: не каждый Telegram подставляет его в чат с ботом
  btn.addEventListener("click", () => {
    if (!ready() || !navigator.clipboard) return;
    navigator.clipboard.writeText(message()).then(() => { note.textContent = T.copied; note.classList.add("is-copied"); }).catch(() => {});
  });

  // «Фильтры по моделям»: на телефоне марки раскрываются по нажатию, иначе список слишком длинный
  if (window.matchMedia("(max-width: 700px)").matches) $$(".fpb").forEach((row) => {
    const name = row.querySelector("b"), links = row.querySelector("p"), b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-expanded", "false");
    b.innerHTML = '<span></span><i></i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    b.querySelector("span").textContent = name.textContent;
    b.querySelector("i").textContent = links.children.length;
    b.addEventListener("click", () => b.setAttribute("aria-expanded", String(row.classList.toggle("is-open"))));
    name.replaceChildren(b); row.classList.add("is-fold");
  });

  if (!fixed) { press(brandBox, st.brand); drawModels(); }
  draw();
})();
