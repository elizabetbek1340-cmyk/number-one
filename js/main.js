/* ============================================================================
   main.js — рендерит сайт из config.js. Менять НЕ нужно: кастомизация в config.js.
   ========================================================================== */

(function () {
  "use strict";
  const C = window.CONFIG || CONFIG;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  // Курсивный акцент: текст между |вертикальными чертами| становится курсивом
  const accent = (s) => (s || "").replace(/\|([^|]+)\|/g, '<span class="accent-italic">$1</span>');

  // Тонкие line-иконки (SVG). Ключ в config.features.items[].icon.
  const ICONS = {
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 12-9 12z"/><path d="M4 20c4-6 8-8 12-9"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4l2.3 4.9 5.2.7-3.8 3.6.9 5.2L12 16.9 7.4 18.4l.9-5.2L4.5 9.6l5.2-.7z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/><circle cx="12" cy="12" r="2"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6"/></svg>',
    lotus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4c2 3 2 6 0 9-2-3-2-6 0-9z"/><path d="M12 13c3-1 6 0 8 2-3 2-6 2-8 0M12 13c-3-1-6 0-8 2 3 2 6 2 8 0"/></svg>',
  };
  const iconHtml = (key) => ICONS[key] ? ICONS[key] : `<span style="font-size:1.6rem">${key || "•"}</span>`;

  function applyBrand() {
    const c = C.brand.colors || {};
    const r = document.documentElement.style;
    if (c.primary) r.setProperty("--primary", c.primary);
    if (c.accent) r.setProperty("--accent", c.accent);
    if (c.dark) r.setProperty("--dark", c.dark);
    if (c.light) r.setProperty("--light", c.light);
    if (c.bg) r.setProperty("--bg", c.bg);
    if (c.card) r.setProperty("--card", c.card);
    if (c.line) r.setProperty("--line", c.line);
    const f = C.brand.fonts || {};
    if (f.body) r.setProperty("--font", f.body);
    if (f.heading) r.setProperty("--font-heading", f.heading);

    document.title = C.meta.title || C.brand.fullName || C.brand.name;
    const md = $("#meta-description");
    if (md) md.setAttribute("content", C.meta.description || "");
    $("#brand-name").textContent = C.brand.name;
    $("#footer-name").textContent = C.brand.fullName || C.brand.name;
  }

  function renderTicker() {
    const track = $("#ticker-track");
    const words = C.ticker || [];
    const box = $("#ticker");
    if (!track || !words.length) { if (box) box.style.display = "none"; return; }
    // Дублируем список дважды для бесшовной прокрутки
    const build = () => words.forEach((w) => {
      track.appendChild(el("span", "ticker-word", w));
      track.appendChild(el("span", "ticker-dot", "✦"));
    });
    build(); build();
  }

  function renderStats() {
    const wrap = $("#stats-inner");
    const items = C.stats || [];
    const section = $("#stats");
    if (!wrap || !items.length) { if (section) section.style.display = "none"; return; }
    items.forEach((s) => {
      wrap.appendChild(el("div", "stat-item",
        `<div class="stat-value" data-count="${s.value}">${s.value}</div>
         <div class="stat-label">${s.label}</div>`));
    });
  }

  function renderPath() {
    const p = C.path || {};
    const grid = $("#path-grid");
    const section = $("#path");
    const steps = p.steps || [];
    if (!grid || !steps.length) { if (section) section.style.display = "none"; return; }
    if (p.title) $("#path-title").innerHTML = accent(p.title);
    steps.forEach((s) => {
      grid.appendChild(el("div", "path-card",
        `<div class="path-num">${s.n}</div>
         <h3>${s.title}</h3><p>${s.text}</p>`));
    });
  }

  function renderHero() {
    const h = C.hero || {};
    if (h.offer) $("#hero-offer").textContent = h.offer;
    $("#hero-title").innerHTML = accent(h.title);
    $("#hero-subtitle").innerHTML = accent(h.subtitle);
    $("#hero-cta").textContent = h.ctaText || "Записаться";
    const sec = $("#hero-secondary");
    if (h.secondaryText) { sec.innerHTML = h.secondaryText + " →"; if (h.secondaryHref) sec.href = h.secondaryHref; }
    else sec.style.display = "none";

    const info = $("#hero-info");
    (h.info || []).forEach((i) => info.appendChild(el("span", null, `${i.icon || ""} ${i.text}`)));
    if (!(h.info || []).length) info.style.display = "none";

    const img = $("#hero-img");
    if (h.image) img.style.backgroundImage = `url('${h.image}')`;
    else img.style.background = `linear-gradient(135deg, ${C.brand.colors.primary}, ${C.brand.colors.accent})`;
  }

  function renderFeatures() {
    const f = C.features || {};
    const section = $("#features");
    const items = f.items || [];
    if (!items.length) { if (section) section.style.display = "none"; return; }
    if (f.title) $("#features-title").innerHTML = accent(f.title);
    if (f.caption) $("#features-caption").textContent = f.caption;
    const media = document.querySelector(".features-media");
    if (f.image) {
      $("#features-img").style.backgroundImage = `url('${f.image}')`;
    } else {
      // Нет фото — прячем медиа-колонку, блок раскладываем на всю ширину
      if (media) media.style.display = "none";
      const inner = document.querySelector(".features-inner");
      if (inner) inner.classList.add("no-media");
    }
    const grid = $("#features-grid");
    items.forEach((it) => {
      grid.appendChild(el("div", "feature-card",
        `<div class="feature-icon">${iconHtml(it.icon)}</div>
         <h3>${it.title}</h3><p>${it.text}</p>`));
    });
  }

  function renderClasses() {
    const section = $("#classes");
    const list = C.classes || [];
    if (!list.length) { if (section) section.style.display = "none"; return; }
    if (C.classesTitle) $("#classes-title").innerHTML = accent(C.classesTitle);
    const grid = $("#classes-grid");
    const bookUrl = (C.booking || {}).primaryUrl || "#booking";
    list.forEach((c) => {
      const card = el("div", "class-card");
      const img = el("div", "class-card-img");
      if (c.image) img.style.backgroundImage = `url('${c.image}')`;
      card.appendChild(img);
      const body = el("div", "class-card-body");
      body.appendChild(el("h3", null, c.title));
      body.appendChild(el("p", null, c.desc || ""));
      const btn = el("a", "btn-text", "Записаться →");
      btn.href = bookUrl; if (bookUrl !== "#booking") { btn.target = "_blank"; btn.rel = "noopener"; }
      body.appendChild(btn);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderSchedule() {
    const grid = $("#schedule-grid");
    (C.schedule || []).forEach((day) => {
      const card = el("div", "schedule-day");
      card.appendChild(el("div", "schedule-day-head", day.day));
      (day.items || []).forEach((it) => {
        card.appendChild(el("div", "schedule-slot",
          `<div class="schedule-time">${it.time}</div>
           <div class="schedule-name">${it.name}</div>
           <div class="schedule-trainer">${it.trainer || ""}</div>`));
      });
      grid.appendChild(card);
    });
  }

  function renderAbout() {
    const a = C.about || {};
    if (a.title) $("#about-hero-text").innerHTML = accent(a.title);
    const body = $("#about-text");
    (a.text || "").split("\n").filter(Boolean).forEach((p) => body.appendChild(el("p", null, p)));

    // Карусель фото студии в тёмном блоке
    const slides = (a.slides && a.slides.length ? a.slides : (a.image ? [a.image] : [])).filter(Boolean);
    initAboutCarousel(slides);

    // Галерея под блоком (если задана отдельно)
    const grid = $("#gallery-grid");
    (C.gallery || []).filter(Boolean).forEach((src) => {
      const item = el("div", "gallery-item");
      item.style.backgroundImage = `url('${src}')`;
      grid.appendChild(item);
    });
  }

  function initAboutCarousel(slides) {
    const slidesBox = $("#about-slides");
    const dotsBox = $("#about-dots");
    const prev = $("#about-prev");
    const next = $("#about-next");
    if (!slides.length) return;

    const slideEls = slides.map((src, i) => {
      const s = el("div", "about-slide" + (i === 0 ? " active" : ""));
      s.style.backgroundImage = `url('${src}')`;
      slidesBox.appendChild(s);
      return s;
    });

    // Одно фото — карусель не нужна, прячем управление
    if (slides.length < 2) { prev.style.display = "none"; next.style.display = "none"; return; }

    const dotEls = slides.map((_, i) => {
      const d = el("button", "about-dot" + (i === 0 ? " active" : ""));
      d.setAttribute("aria-label", "Слайд " + (i + 1));
      d.addEventListener("click", () => go(i));
      dotsBox.appendChild(d);
      return d;
    });

    let idx = 0, timer;
    function go(n) {
      idx = (n + slides.length) % slides.length;
      slideEls.forEach((s, i) => s.classList.toggle("active", i === idx));
      dotEls.forEach((d, i) => d.classList.toggle("active", i === idx));
      restart();
    }
    function restart() { clearInterval(timer); timer = setInterval(() => go(idx + 1), 5000); }

    prev.addEventListener("click", () => go(idx - 1));
    next.addEventListener("click", () => go(idx + 1));
    restart();
  }

  function initials(name) {
    return (name || "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  }
  function renderTrainers() {
    const grid = $("#trainers-grid");
    (C.trainers || []).forEach((t) => {
      // Готовая фирменная карточка (фото+имя+регалии одним изображением)
      if (t.cardImage && t.photo) {
        const card = el("div", "trainer-card is-image");
        const img = el("img");
        img.src = t.photo;
        img.alt = t.name + (t.role ? " — " + t.role : "");
        img.loading = "lazy";
        card.appendChild(img);
        grid.appendChild(card);
        return;
      }
      const card = el("div", "trainer-card");
      const photo = el("div", "trainer-photo");
      if (t.photo) photo.style.backgroundImage = `url('${t.photo}')`;
      else {
        photo.style.background = `linear-gradient(135deg, ${C.brand.colors.primary}, ${C.brand.colors.accent})`;
        photo.appendChild(el("div", "trainer-initials", initials(t.name)));
      }
      card.appendChild(photo);
      card.appendChild(el("div", "trainer-body",
        `<h3>${t.name}</h3><div class="trainer-role">${t.role || ""}</div>
         <p class="trainer-bio">${t.bio || ""}</p>`));
      grid.appendChild(card);
    });
  }

  function renderPrices() {
    const grid = $("#prices-grid");
    (C.memberships || []).forEach((m) => {
      const card = el("div", "price-card" + (m.highlighted ? " highlighted" : ""));
      if (m.highlighted) card.appendChild(el("div", "price-badge", "Популярный"));
      card.appendChild(el("h3", null, m.name));
      card.appendChild(el("div", "price-value", m.price));
      card.appendChild(el("div", "price-period", m.period || ""));
      const ul = el("ul", "price-features");
      (m.features || []).forEach((f) => ul.appendChild(el("li", null, f)));
      card.appendChild(ul);
      const cta = el("a", "btn btn-primary", "Выбрать");
      const bookUrl = (C.booking || {}).primaryUrl || "#booking";
      cta.href = bookUrl; if (bookUrl !== "#booking") { cta.target = "_blank"; cta.rel = "noopener"; }
      card.appendChild(cta);
      grid.appendChild(card);
    });
  }

  function renderReviews() {
    const grid = $("#reviews-grid");
    const r = C.reviews || {};
    (r.items || []).forEach((rev) => {
      const stars = "★".repeat(rev.rating || 5) + "☆".repeat(5 - (rev.rating || 5));
      grid.appendChild(el("div", "review-card",
        `<div class="review-stars">${stars}</div>
         <p class="review-text">${rev.text}</p>
         <div class="review-author">${rev.author}</div>`));
    });
    if (r.mapsWidgetHtml) $("#maps-widget").innerHTML = r.mapsWidgetHtml;
  }

  function renderFAQ() {
    const list = $("#faq-list");
    const faq = C.faq || [];
    const section = $("#faq");
    if (!faq.length) { if (section) section.style.display = "none"; return; }
    faq.forEach((item) => {
      const wrap = el("div", "faq-item");
      const btn = el("button", "faq-q", `<span>${item.q}</span><span class="faq-icon">+</span>`);
      const ans = el("div", "faq-a");
      ans.appendChild(el("div", "faq-a-inner", item.a));
      btn.addEventListener("click", () => {
        const open = wrap.classList.toggle("open");
        ans.style.maxHeight = open ? ans.scrollHeight + "px" : "0";
      });
      wrap.appendChild(btn); wrap.appendChild(ans);
      list.appendChild(wrap);
    });
  }

  function renderContacts() {
    const k = C.contacts || {};
    const hide = (node, val) => { if (node && !val) node.closest(".contact-line").style.display = "none"; };
    $("#contact-address").textContent = "📍 " + (k.address || ""); hide($("#contact-address"), k.address);
    const phone = $("#contact-phone");
    phone.textContent = "📞 " + (k.phone || ""); phone.href = "tel:" + (k.phone || "").replace(/[^\d+]/g, ""); hide(phone, k.phone);
    const email = $("#contact-email");
    email.textContent = "✉ " + (k.email || ""); email.href = "mailto:" + (k.email || ""); hide(email, k.email);
    $("#contact-hours").textContent = "🕒 " + (k.workingHours || ""); hide($("#contact-hours"), k.workingHours);

    const socials = $("#socials");
    const map = { telegram: "TG", whatsapp: "WA", vk: "VK", instagram: "IG" };
    Object.entries(k.socials || {}).forEach(([key, url]) => {
      if (url) { const a = el("a", null, map[key] || key.slice(0, 2).toUpperCase()); a.href = url; a.target = "_blank"; a.rel = "noopener"; socials.appendChild(a); }
    });

    const mapBox = $("#contacts-map");
    if (k.mapEmbedHtml) mapBox.innerHTML = k.mapEmbedHtml;
    else {
      const fb = el("div", "map-fallback");
      const link = el("a", "btn btn-primary btn-lg", "Открыть на карте");
      link.href = k.mapLink || "#"; link.target = "_blank"; link.rel = "noopener";
      fb.appendChild(link); mapBox.appendChild(fb);
    }
  }

  function renderBooking() {
    const b = C.booking || {};
    const ul = $("#booking-benefits");
    (b.benefits || ["Первое пробное занятие", "Малые группы", "Дипломированные тренеры"])
      .forEach((t) => ul.appendChild(el("li", null, t)));

    const subtitle = $("#booking-subtitle");
    if (b.primaryUrl) {
      if (subtitle) subtitle.textContent = b.subtitle || "Онлайн-запись за минуту: выберите услугу, тренера и удобное время.";
      retargetBookingButtons(b.primaryUrl);
      renderBookingCta(b);
      return;
    }
    if (subtitle && b.subtitle) subtitle.textContent = b.subtitle;
    const dirs = new Set();
    (C.schedule || []).forEach((d) => (d.items || []).forEach((i) => dirs.add(i.name)));
    const sel = $("#booking-direction");
    sel.appendChild(new Option("Направление (любое)", ""));
    dirs.forEach((d) => sel.appendChild(new Option(d, d)));
    $("#booking-form").addEventListener("submit", onSubmit);
  }

  function retargetBookingButtons(url) {
    document.querySelectorAll('a[href="#booking"]').forEach((a) => { a.href = url; a.target = "_blank"; a.rel = "noopener"; });
  }

  function renderBookingCta(b) {
    const form = $("#booking-form");
    const cta = el("div", "booking-cta");
    const btn = el("a", "btn btn-primary btn-lg", b.ctaText || "Записаться онлайн");
    btn.href = b.primaryUrl; btn.target = "_blank"; btn.rel = "noopener";
    cta.appendChild(btn);
    const phone = (C.contacts || {}).phone;
    if (phone) {
      cta.appendChild(el("div", "booking-cta-alt", "или позвоните нам:"));
      const tel = el("a", "booking-cta-phone", phone);
      tel.href = "tel:" + phone.replace(/[^\d+]/g, "");
      cta.appendChild(tel);
    }
    form.replaceWith(cta);
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const status = $("#form-status");
    const data = { name: form.name.value.trim(), phone: form.phone.value.trim(), direction: form.direction.value, comment: form.comment.value.trim(), studio: C.brand.name };
    const b = C.booking || {};
    status.className = "form-status"; status.textContent = "Отправляем…";
    if (b.endpoint) {
      try {
        const res = await fetch(b.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error("bad status");
        form.reset(); status.className = "form-status ok"; status.textContent = b.successMessage || "Спасибо! Заявка отправлена.";
      } catch { status.className = "form-status err"; status.textContent = "Не удалось отправить. Позвоните нам, пожалуйста."; }
      return;
    }
    const text = `Заявка на пробное (${data.studio})\nИмя: ${data.name}\nТелефон: ${data.phone}\nНаправление: ${data.direction || "любое"}\nКомментарий: ${data.comment || "—"}`;
    let url = "";
    if (b.fallbackWhatsapp) url = `https://wa.me/${b.fallbackWhatsapp}?text=${encodeURIComponent(text)}`;
    else if (b.fallbackTelegram) url = `https://t.me/${b.fallbackTelegram}?text=${encodeURIComponent(text)}`;
    if (url) window.open(url, "_blank", "noopener");
    form.reset(); status.className = "form-status ok"; status.textContent = b.successMessage || "Спасибо! Заявка принята.";
  }

  function initBurgerMenu() {
    const burger = $("#burger"); const nav = $("#nav");
    if (burger) burger.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyBrand();
    renderHero();
    renderTicker();
    renderStats();
    renderPath();
    renderFeatures();
    renderClasses();
    renderSchedule();
    renderAbout();
    renderTrainers();
    renderPrices();
    renderReviews();
    renderFAQ();
    renderContacts();
    renderBooking();
    initBurgerMenu();
  });
})();
