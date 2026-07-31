/* ============================================================================
   analytics.js — подключение Яндекс.Метрики + цель «zapis» (клики по записи).
   Включается только если в config.js задан analytics.yandexMetrikaId.
   Данные отсюда читает бот-аналитик (agents/site-analyst).
   ========================================================================== */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var id = ((C.analytics && C.analytics.yandexMetrikaId) || "").toString().trim();
  if (!id) return; // Метрика не настроена — тихо выходим

  // --- Стандартный счётчик Яндекс.Метрики ---
  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    for (var j = 0; j < e.scripts.length; j++) { if (e.scripts[j].src === r) return; }
    k = e.createElement(t); a = e.getElementsByTagName(t)[0];
    k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
  })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

  window.ym(id, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: false,
  });

  // --- Цель «zapis»: клик по любой кнопке записи (ведёт в YCLIENTS) ---
  function bindGoals() {
    var sel = 'a[href*="yclients"], #hero-cta, .header-cta, .booking-cta a, .price-card .btn';
    document.querySelectorAll(sel).forEach(function (a) {
      if (a.__ymBound) return;
      a.__ymBound = true;
      a.addEventListener("click", function () {
        try { window.ym(id, "reachGoal", "zapis"); } catch (e) {}
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindGoals);
  else bindGoals();
  setTimeout(bindGoals, 1500); // повторно — после рендера main.js
})();
