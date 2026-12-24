/* motion-kit.js — the shared front-end kit for the demo sites.
   Lenis (smooth scroll) + Motion (motion.dev: reveals, stagger, hover lift) +
   Lucide icons. Loaded with <script src="…/motion-kit.js" defer> and
   configured with data- attributes on that tag:

     data-kit-reveal=".card, .section-head"   elements that reveal on scroll
     data-kit-hover=".tile, .btn"             extra elements that lift on hover
     data-kit-icons="off"                     skip lucide.createIcons()

   Everything is optional on purpose. If a script is blocked, slow or throws,
   the page keeps its plain static look: nothing is hidden by CSS that this
   file did not add itself. */
(function () {
  "use strict";

  var tag = document.currentScript;
  function cfg(name, fallback) {
    var v = tag && tag.getAttribute("data-kit-" + name);
    return v === null || v === undefined || v === "" ? fallback : v;
  }
  function list(name) {
    var raw = cfg(name, "");
    return raw ? raw.split(",").map(function (s) { return s.trim(); }).filter(Boolean) : [];
  }

  var reduce = false;
  try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  // The only CSS this kit needs, added here so it exists only while the kit runs.
  function injectStyles() {
    var css =
      "html.motion-on [data-reveal]:not(.in){opacity:0;transform:translateY(14px)}" +
      ".ic{display:inline-block;width:1em;height:1em;flex:none;vertical-align:-.125em;stroke-width:1.9}" +
      ".btn .ic{width:1.05em;height:1.05em;vertical-align:-.16em;margin-inline-start:.1rem}" +
      ".lucide{stroke-width:1.9}";
    var s = document.createElement("style");
    s.id = "motion-kit-style";
    s.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(s);
  }

  function icons() {
    if (cfg("icons", "") === "off") return;
    if (!window.lucide || !window.lucide.createIcons) return;
    try { window.lucide.createIcons({ attrs: { "stroke-width": 1.9 } }); } catch (e) {}
  }

  function smoothScroll() {
    if (reduce || !window.Lenis) return null;
    var lenis = null;
    try {
      lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.6 });
      (function raf(t) { lenis.raf(t); window.requestAnimationFrame(raf); })(0);
    } catch (e) { return null; }
    var links = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function (ev) {
        var href = this.getAttribute("href");
        if (!href || href.length < 2) return;
        var target = document.querySelector(href);
        if (!target) return;
        ev.preventDefault();
        lenis.scrollTo(target, { offset: -76, duration: 1.1 });
        if (history.replaceState) history.replaceState(null, "", href);
      });
    }
    return lenis;
  }

  function reveals() {
    var selectors = list("reveal");
    if (!selectors.length) return;
    var items = [];
    selectors.forEach(function (sel) {
      var found = document.querySelectorAll(sel);
      for (var i = 0; i < found.length; i++) {
        if (found[i].hasAttribute("data-reveal")) continue;
        found[i].setAttribute("data-reveal", "");
        items.push(found[i]);
      }
    });
    if (!items.length) return;

    var M = window.Motion;
    if (reduce || !M || !M.inView || !M.animate) {
      for (var k = 0; k < items.length; k++) items[k].classList.add("in");
      return;
    }

    document.documentElement.classList.add("motion-on");
    var EASE = [0.22, 1, 0.36, 1];

    function delayFor(el) {
      var p = el.parentElement, sibs = [], i;
      if (!p) return 0;
      for (i = 0; i < p.children.length; i++) {
        if (p.children[i].hasAttribute && p.children[i].hasAttribute("data-reveal")) sibs.push(p.children[i]);
      }
      i = sibs.indexOf(el);
      return i < 1 ? 0 : Math.min(i, 6) * 0.055;
    }

    items.forEach(function (el) {
      M.inView(el, function () {
        el.classList.add("in");
        M.animate(el, { opacity: [0, 1], y: [14, 0] }, { duration: 0.6, delay: delayFor(el), ease: EASE });
      }, { amount: 0.1, margin: "0px 0px -6% 0px" });
    });

    // if nothing revealed at all, the script did not really run: show everything
    window.setTimeout(function () {
      if (!document.querySelector("[data-reveal].in")) {
        for (var j = 0; j < items.length; j++) items[j].classList.add("in");
      }
    }, 2500);
  }

  function hoverLift() {
    var M = window.Motion;
    if (reduce || !M || !M.hover || !M.animate) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    var selectors = list("hover");
    if (!selectors.length) return;
    var els = [];
    selectors.forEach(function (sel) {
      var found = document.querySelectorAll(sel);
      for (var i = 0; i < found.length; i++) els.push(found[i]);
    });
    els.forEach(function (el) {
      M.hover(el, function () {
        M.animate(el, { y: -3 }, { duration: 0.2, ease: [0.22, 1, 0.36, 1] });
        return function () { M.animate(el, { y: 0 }, { duration: 0.26, ease: [0.22, 1, 0.36, 1] }); };
      });
    });
  }

  ready(function () {
    injectStyles();
    icons();
    smoothScroll();
    reveals();
    hoverLift();
  });
})();
