/* ============================================================
   Subash Santhakumar — Portfolio interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---- Static mode (for screenshots/SSR previews): ?static ---- */
  var STATIC = /[?&]static\b/.test(location.search);
  if (STATIC) {
    document.documentElement.classList.add("is-static");
  }

  /* ---- Loader ---- */
  const loader = document.getElementById("loader");
  const loaderCount = document.getElementById("loaderCount");
  let n = 0;
  const tick = setInterval(() => {
    n += Math.floor(Math.random() * 8) + 3;
    if (n >= 100) { n = 100; clearInterval(tick); }
    if (loaderCount) loaderCount.textContent = n;
  }, 80);

  if (STATIC) {
    clearInterval(tick);
    if (loaderCount) loaderCount.textContent = 100;
    loader && loader.parentNode && loader.parentNode.removeChild(loader);
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    document.documentElement.style.scrollBehavior = "auto";
    var ym = location.search.match(/[?&]y=(\d+)/);
    if (ym) {
      var doScroll = function () {
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, parseInt(ym[1], 10));
      };
      window.addEventListener("load", function () { setTimeout(doScroll, 400); });
      setTimeout(doScroll, 1200);
    }
  } else {
    window.addEventListener("load", () => {
      setTimeout(() => {
        if (loaderCount) loaderCount.textContent = 100;
        loader && loader.classList.add("done");
      }, 700);
    });
  }

  /* ---- Year ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Nav: scrolled state + scroll progress ---- */
  const nav = document.getElementById("nav");
  const progress = document.getElementById("scrollProgress");
  function onScroll() {
    const y = window.scrollY;
    if (nav) nav.classList.toggle("scrolled", y > 40);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  function closeMenu() {
    toggle && toggle.classList.remove("open");
    links && links.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = toggle.classList.toggle("open");
      links.classList.toggle("open", open);
      document.body.classList.toggle("no-scroll", open);
    });
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  }

  /* ---- Reveal on scroll ---- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---- Cursor glow (desktop only) ---- */
  const glow = document.getElementById("cursorGlow");
  if (glow && !STATIC && window.matchMedia("(pointer:fine)").matches) {
    let gx = 0, gy = 0, cx = 0, cy = 0;
    document.addEventListener("mousemove", (e) => {
      gx = e.clientX; gy = e.clientY; glow.style.opacity = "1";
    });
    (function loop() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---- Lightbox ---- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }
  function hideLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll("[data-img]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(el.getAttribute("data-img")));
  });
  lightboxClose && lightboxClose.addEventListener("click", hideLightbox);
  lightbox && lightbox.addEventListener("click", (e) => { if (e.target === lightbox) hideLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideLightbox(); });
})();
