/* =========================================================
   Облегчённый режим для слабых устройств.
   Включается сам, если:
   - у устройства мало памяти/ядер или включена «экономия трафика»;
   - сайт заметно тормозит (меньше ~30 кадров в секунду несколько секунд).
   Тогда на <html> появляется класс is-lite и событие "an:lite":
   тяжёлые шейдерные фоны выключаются, 3D рисуется в меньшем разрешении,
   частиц становится меньше, у линий пропадает свечение.
   Проверить вручную:  ?lite=1  — включить,  ?lite=0 — запретить.
   ========================================================= */
(() => {
  "use strict";
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);
  const forced = q.get("lite");
  const nav = navigator;
  const mem = nav.deviceMemory || 8;
  const cores = nav.hardwareConcurrency || 8;
  const saveData = !!(nav.connection && nav.connection.saveData);
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(nav.userAgent);

  const AN = (window.AN = window.AN || {});
  AN.isLite = () => root.classList.contains("is-lite");
  AN.goLite = (why) => {
    if (AN.isLite() || forced === "0") return;
    root.classList.add("is-lite");
    AN.liteReason = why;
    window.dispatchEvent(new Event("an:lite"));
  };

  /* ---------- телефон / планшет: облегчённая графика без потери красоты ---------- */
  const phoneQ = window.matchMedia("(max-width: 960px), (hover: none) and (pointer: coarse)");
  AN.isPhone = () => phoneQ.matches;
  AN.onPhoneChange = (fn) => phoneQ.addEventListener("change", fn);
  const markPhone = () => root.classList.toggle("is-phone", phoneQ.matches);
  markPhone();
  AN.onPhoneChange(markPhone);

  /* ---------- общая прокрутка ----------
     Положения блоков меряем один раз и помним, пока страница не изменит размер:
     иначе браузер пересчитывает всю раскладку по нескольку раз за кадр — от этого и лагало.
     AN.box(el)      — { top, height } блока на странице
     AN.onScroll(fn) — fn(y) один раз за кадр прокрутки
     AN.progress     — доля прокрутки раздела (0…1), её читают 3D и шейдеры */
  let boxes = new Map();
  AN.progress = new Map();
  AN.box = (el) => {
    let b = boxes.get(el);
    if (!b) { const r = el.getBoundingClientRect(); boxes.set(el, (b = { top: r.top + window.scrollY, height: r.height })); }
    return b;
  };
  AN.vh = window.innerHeight; // высота окна, обновляется раз в кадр
  AN.inView = (el, y) => { const b = AN.box(el); return b.top < y + AN.vh && b.top + b.height > y; };
  const scrollers = [];
  let queued = false;
  const flush = () => { queued = false; const y = window.scrollY; AN.vh = window.innerHeight; scrollers.forEach((fn) => fn(y)); };
  AN.refresh = () => { if (!queued) { queued = true; requestAnimationFrame(flush); } };
  AN.remeasure = () => { boxes = new Map(); AN.refresh(); };
  AN.onScroll = (fn) => { scrollers.push(fn); };
  window.addEventListener("scroll", AN.refresh, { passive: true });
  window.addEventListener("resize", AN.remeasure);
  document.addEventListener("DOMContentLoaded", () => new ResizeObserver(AN.remeasure).observe(document.body));

  if (forced === "1") AN.goLite("вручную (?lite=1)");
  else if (forced !== "0" && (saveData || mem <= 2 || cores <= 2 || (mobile && mem <= 3 && cores <= 4))) {
    AN.goLite("слабое устройство");
  }

  // Следим за плавностью: считаем кадры, пока вкладка видна
  if (forced === "0") return;
  let frames = 0, last = performance.now(), slow = 0, warm = 0;
  function tick(now) {
    frames++;
    const dt = now - last;
    if (dt >= 1000) {
      const fps = (frames * 1000) / dt;
      frames = 0; last = now;
      if (document.hidden) { slow = 0; }
      else if (++warm > 4) {                       // первые 4 секунды — загрузка (3D, шрифты), не считаем
        slow = fps < 28 ? slow + 1 : 0;
        if (slow >= 4) { AN.goLite("низкий FPS (" + Math.round(fps) + ")"); return; }
      }
    }
    if (!AN.isLite()) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
