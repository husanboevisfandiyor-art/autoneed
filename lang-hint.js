/* =========================================================
   Подсказка о версии на родном языке.
   Если у человека браузер на русском, а он открыл узбекскую
   страницу (или наоборот) — внизу появится плашка
   «Есть русская версия → Перейти». Показывается один раз,
   и не показывается, если человек сам выбрал этот язык.
   ========================================================= */
(() => {
  "use strict";
  const page = document.documentElement.lang;           // "ru" или "uz"
  const prefs = (navigator.languages || [navigator.language || ""]).map((l) => l.toLowerCase());
  const first = prefs.find((l) => l.startsWith("ru") || l.startsWith("uz")) || "";
  const want = first.startsWith("uz") ? "uz" : first.startsWith("ru") ? "ru" : "";

  // запоминаем, если человек сам переключил язык
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-lang-switch]");
    if (s) try { localStorage.setItem("an_lang", s.dataset.langSwitch); } catch (_) {}
  });

  let chosen = "";
  try { chosen = localStorage.getItem("an_lang") || ""; } catch (_) {}
  if (!want || want === page || chosen === page || sessionStorage.getItem("an_langhint")) return;

  const T = want === "ru"
    ? { text: "Есть русская версия сайта", go: "Перейти", close: "Закрыть" }
    : { text: "Saytning o'zbekcha versiyasi bor", go: "O'tish", close: "Yopish" };

  // адрес той же страницы на другом языке берём у переключателя в шапке
  const to = document.querySelector(`.lang [data-lang-switch="${want}"]`).getAttribute("href");

  setTimeout(() => {
    const bar = document.createElement("div");
    bar.className = "langhint";
    bar.setAttribute("role", "dialog");
    bar.innerHTML = `<span>${T.text}</span>
      <a class="langhint__go" href="${to}" data-lang-switch="${want}">${T.go} →</a>
      <button class="langhint__x" type="button" aria-label="${T.close}">×</button>`;
    document.body.appendChild(bar);
    requestAnimationFrame(() => bar.classList.add("is-in"));
    const hide = () => { sessionStorage.setItem("an_langhint", "1"); bar.classList.remove("is-in"); setTimeout(() => bar.remove(), 400); };
    bar.querySelector(".langhint__x").addEventListener("click", hide);
    setTimeout(hide, 12000);
  }, 2600);
})();
