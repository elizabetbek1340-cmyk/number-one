/* ============================================================================
   anim.js — слой «бережной» анимации (оригинальный, не из референса).
   Работает поверх main.js: scroll-reveal появления, count-up статистики,
   лёгкий вход hero, компактная шапка при скролле.
   Полностью отключается при prefers-reduced-motion.
   ========================================================================== */

(function () {
  "use strict";

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Элементы, которые мягко «всплывают» при появлении
  const REVEAL_SELECTOR = [
    ".section-title", ".stat-item", ".feature-card", ".class-card",
    ".path-card", ".schedule-day", ".trainer-card", ".price-card",
    ".review-card", ".faq-item", ".about-hero", ".about-body",
    ".hero-info", ".hero-img", ".contacts-map", ".contacts-info",
    ".booking-inner", ".section-subtitle",
  ].join(", ");

  function run() {
    // Мягкий вход hero — сразу после загрузки
    const heroBits = document.querySelectorAll(
      ".hero-offer, .hero-left h1, .hero-subtitle, .hero-cta-row"
    );
    heroBits.forEach((n, i) => {
      n.classList.add("hero-enter");
      if (!reduce) n.style.animationDelay = (0.08 * i) + "s";
    });

    // Компактная шапка при прокрутке
    const header = document.getElementById("site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const revealEls = Array.from(document.querySelectorAll(REVEAL_SELECTOR));

    // Без анимации — просто показываем всё и «доводим» счётчики
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((n) => n.classList.add("reveal", "in"));
      document.querySelectorAll(".stat-value[data-count]").forEach((n) => {
        n.textContent = n.getAttribute("data-count");
      });
      return;
    }

    // Готовим элементы к появлению + stagger внутри одной сетки
    revealEls.forEach((n) => {
      n.classList.add("reveal");
      const siblings = n.parentElement
        ? Array.from(n.parentElement.children).filter((c) => c.classList.contains("reveal"))
        : [n];
      const idx = Math.max(0, siblings.indexOf(n));
      n.style.transitionDelay = Math.min(idx * 70, 420) + "ms";
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        e.target.querySelectorAll(".stat-value[data-count]").forEach(animateCount);
        io.unobserve(e.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

    revealEls.forEach((n) => io.observe(n));

    // Страховка: если IntersectionObserver по каким-то причинам не сработал
    // (нестандартное окружение) — гарантированно показываем контент.
    setTimeout(() => {
      revealEls.forEach((n) => {
        if (!n.classList.contains("in")) {
          const r = n.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.1) n.classList.add("in");
        }
      });
    }, 1800);
  }

  // Число плавно «набегает» до целевого, сохраняя префикс/суффикс (₽, .0)
  function animateCount(node) {
    if (node.dataset.counted) return;
    node.dataset.counted = "1";
    const raw = node.getAttribute("data-count") || node.textContent;
    const m = raw.match(/(\d[\d\s]*[.,]?\d*)/);
    if (!m) return;
    const numStr = m[1].replace(/\s/g, "").replace(",", ".");
    const target = parseFloat(numStr);
    if (isNaN(target)) return;
    const decimals = /[.,]/.test(m[1]) ? 1 : 0;
    const prefix = raw.slice(0, m.index);
    const suffix = raw.slice(m.index + m[1].length);
    const dur = 1100, start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      node.textContent = prefix +
        (decimals ? val.toFixed(1) : Math.round(val).toLocaleString("ru-RU")) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else node.textContent = raw;
    }
    requestAnimationFrame(tick);
  }

  // main.js уже отрисовал DOM в своём DOMContentLoaded (скрипт подключён раньше)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
