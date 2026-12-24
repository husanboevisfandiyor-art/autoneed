/* =========================================================
   Аналитика посещений.
   Впишите номер счётчика — и всё заработает само:
   - Яндекс Метрика: число, например 98765432
     (metrika.yandex.ru → «Добавить счётчик» → номер вверху)
   - Google Analytics 4: строка вида "G-XXXXXXXXXX"
     (analytics.google.com → Администратор → Потоки данных)
   Можно заполнить один или оба. Пока пусто — ничего не грузится.

   Цели (что считаем отдельно):
   - telegram — нажали «Перейти в Telegram» / «Telegram»
   - car_selected — выбрали модель в блоке «Выберите машину»
   - phone    — нажали на номер телефона
   - lang_uz / lang_ru — переключили язык
   ========================================================= */
(() => {
  "use strict";
  const ANALYTICS = {
    yandex: "",   // ← номер счётчика Яндекс Метрики
    // Google: тег G-1N1Z1RJ7BV уже вставлен прямо в <head> обеих страниц (как просит Google).
    // Сюда вписывать "G-..." нужно только если когда-нибудь понадобится второй, отдельный поток.
    google: "",
  };

  const ym_id = String(ANALYTICS.yandex || "").trim();
  const ga_id = String(ANALYTICS.google || "").trim();

  /* ---------- Яндекс Метрика ---------- */
  if (ym_id) {
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0];
      k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    window.ym(Number(ym_id), "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }

  /* ---------- Google Analytics 4 ---------- */
  if (ga_id && /^G-/.test(ga_id)) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga_id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga_id);
  }

  /* ---------- цели ---------- */
  function goal(name) {
    if (ym_id && window.ym) window.ym(Number(ym_id), "reachGoal", name);
    // тег Google из <head> (или отдельный G-поток) — событие уйдёт в Google Analytics
    if (window.gtag) window.gtag("event", name);
  }
  window.AN = window.AN || {};
  window.AN.goal = goal;

  document.addEventListener("click", (e) => {
    if (e.target.closest(".js-tg")) goal("telegram");
    else if (e.target.closest(".js-phone")) goal("phone");
    else {
      const l = e.target.closest("[data-lang-switch]");
      if (l) goal("lang_" + l.dataset.langSwitch);
    }
  }, true);
})();
