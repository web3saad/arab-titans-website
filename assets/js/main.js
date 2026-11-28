// Arab Titans Trading Est. — interactions (language, header, side menu, reveals, counters, slider)

const TITLES = {
  en: "Arab Titans Trading Est. | Pipes, Fittings, Plates, Valves & Contracting Services",
  ar: "مؤسسة جبابرة العرب للتجارة | أنابيب وتجهيزات وألواح وصمامات وخدمات مقاولات",
};
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setLang(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = TITLES[lang];
  document.querySelectorAll("[data-ph-en]").forEach(el => {
    el.placeholder = el.getAttribute(lang === "ar" ? "data-ph-ar" : "data-ph-en");
  });
  document.querySelectorAll("[data-lang-toggle]").forEach(b =>
    b.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية"));
  try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
}

/* ---------- Header: transparent over hero → solid on scroll, plus reading progress ---------- */
function initHeader() {
  const header = document.getElementById("siteHeader");
  const bar = document.getElementById("scrollProgress");
  if (!header) return;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.setProperty("--p", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();

  // highlight the nav link of the section in view
  const links = [...document.querySelectorAll(".nav-link")];
  if ("IntersectionObserver" in window && links.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(l => { const s = document.querySelector(l.getAttribute("href")); if (s) io.observe(s); });
  }
}

/* ---------- Side menu (drawer) ---------- */
function initDrawer() {
  const drawer = document.getElementById("mobileMenu");
  const btn = document.getElementById("menuBtn");
  if (!drawer || !btn) return;
  drawer.querySelectorAll(".drawer-nav a").forEach((a, i) => a.style.setProperty("--i", i));

  const open = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    setTimeout(() => drawer.querySelector(".drawer-close")?.focus({ preventScroll: true }), 50);
  };
  const close = (returnFocus = true) => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (returnFocus) btn.focus({ preventScroll: true });
  };
  btn.addEventListener("click", open);
  drawer.querySelectorAll("[data-close-menu]").forEach(el => el.addEventListener("click", () => close()));
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => close(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("is-open")) close(); });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", e => { if (e.matches) close(false); });
}

/* ---------- Hero video: pause off-screen, respect reduced motion & data saver ---------- */
function initHeroVideo() {
  const v = document.getElementById("heroVideo");
  if (!v) return;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (REDUCED || saveData) {
    v.removeAttribute("autoplay");
    v.pause();
    if (saveData) { v.querySelectorAll("source").forEach(s => s.remove()); v.load(); }
    return;
  }
  const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  play();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()), { threshold: 0.05 }).observe(v);
  }
}

/* ---------- Wrap images so they can zoom / wipe inside a clipped frame ---------- */
function wrapMedia(img, reveal) {
  if (img.parentElement.classList.contains("media")) return img.parentElement;
  const wrap = document.createElement("div");
  wrap.className = "media " + img.className.replace(/\bobject-cover\b/g, "").trim();
  img.className = "";
  img.parentNode.insertBefore(wrap, img);
  wrap.appendChild(img);
  if (reveal) wrap.setAttribute("data-reveal", "img");
  return wrap;
}

/* ---------- Scroll reveals ---------- */
function initReveals() {
  // 1) card / feature images get a frame (hover zoom), standalone images get a curtain reveal
  document.querySelectorAll("#offer article > img, #crushers article > img").forEach(img => wrapMedia(img, false));
  document.querySelectorAll("main section:not(#home) img.object-cover").forEach(img => {
    if (img.closest("article") || img.closest(".media")) return;
    wrapMedia(img, true);
  });

  // 2) polish classes
  document.querySelectorAll("#offer article, #crushers article").forEach(a => a.classList.add("lift"));
  document.querySelectorAll("#approvals .grid > div").forEach(a => a.classList.add("approval", "lift"));
  document.querySelectorAll("#services .grid > div, #services .lg\\:grid > div").forEach(d => d.classList.add("svc"));

  // 3) tag elements to fade/slide in (containers first, then headings; never nest)
  const groups = [
    "#about .text-center.border-b",
    "#approvals .grid > div",
    ".svc",
    "#offer article", "#crushers article",
    "[data-single] > [data-item]",
    "#clients .bg-white",
    "footer .grid > div, footer > div:first-child > div",
    "main section:not(#home) .pill",
    "main section:not(#home) h2",
    "main section:not(#home) h2 ~ p",
    "main section:not(#home) .btn",
    ".marquee",
    "#catTabs",
  ];
  const tagged = [];
  groups.forEach(sel => document.querySelectorAll(sel).forEach(el => {
    if (el.hasAttribute("data-reveal") || el.closest("#home")) return;
    if (el.parentElement && el.parentElement.closest("[data-reveal]")) return;
    el.setAttribute("data-reveal", "up");
    tagged.push(el);
  }));
  // stagger siblings that enter together
  const all = [...document.querySelectorAll("[data-reveal]")];
  const byParent = new Map();
  all.forEach(el => {
    const p = el.parentElement;
    const n = byParent.get(p) || 0;
    byParent.set(p, n + 1);
    el.style.setProperty("--rd", Math.min(n, 5) * 0.09 + "s");
  });

  if (REDUCED || !("IntersectionObserver" in window)) {
    all.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("is-visible");
      io.unobserve(el);
      // hand the element back to its normal transitions (hover lift etc.) once revealed
      if (el.getAttribute("data-reveal") === "up") {
        const delay = parseFloat(getComputedStyle(el).getPropertyValue("--rd")) || 0;
        setTimeout(() => { el.removeAttribute("data-reveal"); el.classList.remove("is-visible"); }, 1100 + delay * 1000);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  all.forEach(el => io.observe(el));
}

/* ---------- Animated counters ---------- */
function initCounters() {
  const els = [...document.querySelectorAll("[data-count]")];
  if (!els.length) return;
  const run = el => {
    const target = +el.dataset.count;
    if (REDUCED) { el.textContent = target; return; }
    const dur = 1800, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - t0) / dur)); // rAF time can precede t0
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(target * eased);
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = "0";
    requestAnimationFrame(step);
    setTimeout(() => { el.textContent = target; }, dur + 300); // always land on the real number
  };
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
  }), { threshold: 0.6 });
  els.forEach(el => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  setLang(document.documentElement.lang === "ar" ? "ar" : "en");

  document.querySelectorAll("[data-lang-toggle]").forEach(b =>
    b.addEventListener("click", () => setLang(document.documentElement.lang === "ar" ? "en" : "ar")));

  // Duplicate logos so the marquee loops seamlessly
  const track = document.getElementById("logoTrack");
  if (track) {
    [...track.children].forEach(el => {
      const c = el.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      c.alt = "";
      track.appendChild(c);
    });
  }

  initHeader();
  initDrawer();
  initHeroVideo();
  initReveals();
  initCounters();

  // Toggles: [data-toggle] inside a [data-item] wrapper (works for content rendered later too).
  // Wrappers inside a [data-single] group close their siblings (accordion).
  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-toggle]");
    if (btn) {
      const item = btn.closest("[data-item]");
      const group = item.closest("[data-single]");
      const willOpen = !item.classList.contains("is-open");
      if (group) {
        group.querySelectorAll("[data-item].is-open").forEach(el => {
          el.classList.remove("is-open");
          el.querySelector("[data-toggle]")?.setAttribute("aria-expanded", "false");
        });
      }
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
      return;
    }
    // Links that open a specific catalog tab
    const link = e.target.closest("[data-open-cat]");
    if (link && window.showCategory) window.showCategory(link.dataset.openCat);
  });

  // Quote slider
  const slides = [...document.querySelectorAll(".slide")];
  let i = 0;
  const show = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
  };
  document.getElementById("prevSlide")?.addEventListener("click", () => show(i - 1));
  document.getElementById("nextSlide")?.addEventListener("click", () => show(i + 1));

  // Footer form -> email draft
  const form = document.getElementById("registerForm");
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const from = form.querySelector("input").value.trim();
    const body = encodeURIComponent(`Contact email: ${from}`);
    window.location.href = `mailto:info@arabtitan.com?subject=${encodeURIComponent("Company Registration / Enquiry")}&body=${body}`;
  });

  document.querySelectorAll(".year").forEach(el => (el.textContent = new Date().getFullYear()));
});
