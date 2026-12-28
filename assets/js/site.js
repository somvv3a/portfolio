/* Language toggle + work-index stage. No dependencies. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("lang");
  var KEY = "ismael-web-lang";

  function apply(lang) {
    var en = lang === "en";
    root.lang = en ? "en" : "ar";
    root.dir = en ? "ltr" : "rtl";
    document.querySelectorAll("[data-ar]").forEach(function (el) {
      if (el.querySelector("[data-ar]")) return; /* keep containers intact */
      var v = el.getAttribute(en ? "data-en" : "data-ar");
      if (v) el.textContent = v;
    });
    document.title = en
      ? "Ismael Mohamed — web and online stores"
      : "اسماعيل محمد — مواقع ومتاجر أونلاين";
    if (btn) {
      btn.textContent = en ? "ع" : "EN";
      btn.setAttribute("aria-label", en ? "التبديل للعربية" : "Switch to English");
    }
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "en") apply("en");

  if (btn) {
    btn.addEventListener("click", function () {
      apply(root.lang === "ar" ? "en" : "ar");
    });
  }

  /* Work index: hover / focus swaps the sticky preview. */
  var a = document.getElementById("stage-a");
  var b = document.getElementById("stage-b");
  var cap = document.getElementById("stage-cap");
  var front = a;
  var back = b;

  function show(src, label) {
    if (!front || !back) return;
    if (front.getAttribute("src") === src) {
      if (cap) cap.textContent = label;
      return;
    }
    back.setAttribute("src", src);
    back.classList.add("is-on");
    front.classList.remove("is-on");
    var t = front; front = back; back = t;
    if (cap) cap.textContent = label;
  }

  document.querySelectorAll(".row").forEach(function (row) {
    var src = row.getAttribute("data-img");
    var label = row.getAttribute("data-cap") || "";
    var link = row.querySelector(".row__link");
    if (!src || !link) return;
    ["mouseenter", "focusin"].forEach(function (ev) {
      link.addEventListener(ev, function () { show(src, label); });
    });
  });

  /* Keep the sticky nav from covering anchors. */
  document.querySelectorAll("main section[id]").forEach(function (s) {
    s.style.scrollMarginTop = "78px";
  });
})();
