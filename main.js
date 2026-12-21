(function () {
  "use strict";

  var KEY = "ismael-portfolio-lang";
  var html = document.documentElement;
  var btn = document.getElementById("lang");

  var titles = {
    ar: "اسماعيل محمد — مطوّر ويب Full-Stack",
    en: "Ismael Mohamed — Full-Stack Web Developer"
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
  apply(saved === "ar" ? "ar" : "en");

  if (btn) {
    btn.addEventListener("click", function () {
      apply(html.lang === "ar" ? "en" : "ar");
    });
  }

  // header border on scroll
  var hdr = document.getElementById("hdr");
  function onScroll() {
    if (!hdr) return;
    if (window.scrollY > 8) hdr.classList.add("is-scrolled");
    else hdr.classList.remove("is-scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // intro: click or Escape skips it
  var intro = document.getElementById("intro");
  if (intro) {
    var closeIntro = function () {
      document.documentElement.classList.remove("intro-on");
      intro.parentNode && intro.parentNode.removeChild(intro);
    };
    intro.addEventListener("click", closeIntro);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.keyCode === 27) closeIntro();
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll("[data-reveal]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    for (var k = 0; k < items.length; k++) items[k].classList.add("in");
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  for (var n = 0; n < items.length; n++) io.observe(items[n]);

  // safety net: never leave content hidden if the observer stays quiet
  window.setTimeout(function () {
    for (var m = 0; m < items.length; m++) items[m].classList.add("in");
  }, 1400);
})();
