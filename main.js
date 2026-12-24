(function () {
  "use strict";

  var KEY = "ismael-portfolio-lang";
  var html = document.documentElement;
  var btn = document.getElementById("lang");

  var titles = {
    ar: "اسماعيل محمد — مواقع ويب وتطبيقات فلاتر",
    en: "Ismael Mohamed — Web & Flutter Developer"
  };
  var labels = {
    ar: { btn: "EN", aria: "Switch to English" },
    en: { btn: "العربية", aria: "التبديل إلى العربية" }
  };

  function apply(lang) {
    if (lang !== "en") lang = "ar";
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    html.setAttribute("data-lang", lang);

    var nodes = document.querySelectorAll("[data-ar][data-en]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].innerHTML = nodes[i].getAttribute("data-" + lang);
    }

    var wa = document.querySelectorAll("[data-wa-" + lang + "]");
    for (var w = 0; w < wa.length; w++) {
      wa[w].setAttribute("href", wa[w].getAttribute("data-wa-" + lang));
    }

    var imgs = document.querySelectorAll("img[data-alt-ar]");
    for (var j = 0; j < imgs.length; j++) {
      var alt = imgs[j].getAttribute("data-alt-" + lang);
      if (alt) imgs[j].alt = alt;
    }

    if (btn) {
      btn.textContent = labels[lang].btn;
      btn.setAttribute("aria-label", labels[lang].aria);
    }
    document.title = titles[lang];
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var q = "";
  try { q = new URLSearchParams(location.search).get("lang") || ""; } catch (e) {}
  apply(q === "en" ? "en" : (q === "ar" ? "ar" : (saved === "en" ? "en" : "ar")));

  if (btn) {
    btn.addEventListener("click", function () {
      apply(html.lang === "ar" ? "en" : "ar");
    });
  }

  // header rule on scroll
  var hdr = document.getElementById("hdr");
  function onScroll() {
    if (!hdr) return;
    if (window.scrollY > 8) hdr.classList.add("is-scrolled");
    else hdr.classList.remove("is-scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ---- motion kit: Lenis smooth scroll, Motion reveals, Lucide icons ----
  // Runs after the deferred CDN scripts. Every part is optional: if a script
  // is slow, blocked or fails, the page keeps its static look and stays usable.
  document.addEventListener("DOMContentLoaded", function () {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var root = document.documentElement;
    var M = window.Motion;
    var EASE = [0.22, 1, 0.36, 1];

    // Lucide icons
    if (window.lucide && window.lucide.createIcons) {
      try { window.lucide.createIcons({ attrs: { "stroke-width": 1.9 } }); } catch (e) {}
    }

    // Lenis smooth scrolling
    var lenis = null;
    if (!reduce && window.Lenis) {
      try {
        lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.6 });
        (function raf(t) { lenis.raf(t); window.requestAnimationFrame(raf); })(0);
      } catch (e) { lenis = null; }
    }
    if (lenis) {
      var anchors = document.querySelectorAll('a[href^="#"]');
      for (var a = 0; a < anchors.length; a++) {
        anchors[a].addEventListener("click", function (ev) {
          var href = this.getAttribute("href");
          if (!href || href.length < 2) return;
          var target = document.querySelector(href);
          if (!target) return;
          ev.preventDefault();
          lenis.scrollTo(target, { offset: -72, duration: 1.1 });
          if (history.replaceState) history.replaceState(null, "", href);
        });
      }
    }

    // Motion scroll reveals
    var items = document.querySelectorAll("[data-reveal]");
    function showAll() {
      for (var i = 0; i < items.length; i++) items[i].classList.add("in");
    }
    if (reduce || !M || !M.inView || !M.animate) { showAll(); return; }

    root.classList.add("motion-on");

    function delayFor(el) {
      var p = el.parentElement;
      if (!p) return 0;
      var sibs = [], i;
      for (i = 0; i < p.children.length; i++) {
        if (p.children[i].hasAttribute && p.children[i].hasAttribute("data-reveal")) sibs.push(p.children[i]);
      }
      i = sibs.indexOf(el);
      return i < 1 ? 0 : Math.min(i, 6) * 0.055;
    }

    for (var n = 0; n < items.length; n++) {
      (function (el) {
        M.inView(el, function () {
          el.classList.add("in");
          M.animate(el, { opacity: [0, 1], y: [30, 0], scale: [0.975, 1] },
            { duration: 0.8, delay: delayFor(el), ease: EASE });
        }, { amount: 0.1, margin: "0px 0px -6% 0px" });
      })(items[n]);
    }

    // hover lift, with the CSS transition as the fallback
    if (M.hover && window.matchMedia("(hover: hover)").matches) {
      var lift = document.querySelectorAll(".btn, .item__shot, .shot");
      for (var h = 0; h < lift.length; h++) {
        (function (el) {
          M.hover(el, function () {
            M.animate(el, { y: -3 }, { duration: 0.2, ease: EASE });
            return function () { M.animate(el, { y: 0 }, { duration: 0.26, ease: EASE }); };
          });
        })(lift[h]);
      }
    }

    // safety net: if nothing at all revealed, the script did not run properly,
    // so put the page back to its static, fully visible state
    window.setTimeout(function () {
      if (!document.querySelector("[data-reveal].in")) showAll();
    }, 2500);
  });
})();
