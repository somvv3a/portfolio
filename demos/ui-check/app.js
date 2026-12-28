/* UI Check: drives the page in the iframe, asserts results, audits the layout
   and diffs it against a stored baseline. Everything runs in the browser. */
(function () {
  var frame = document.getElementById("frame");
  var stage = document.getElementById("stage");
  var logEl = document.getElementById("log");
  var scoreEl = document.getElementById("score");
  var auditEl = document.getElementById("audit");
  var urlEl = document.getElementById("stage-url");

  var state = { w: 390, h: 940 };
  var KEY = "uicheck-baseline-v1";
  var errors = [];

  /* ---------- stage sizing ---------- */

  function layout() {
    var avail = stage.clientWidth || 390;
    var scale = Math.min(1, avail / state.w);
    frame.style.width = state.w + "px";
    frame.style.height = state.h + "px";
    frame.style.transform = "scale(" + scale + ")";
    stage.style.height = Math.round(state.h * scale) + "px";
    urlEl.textContent = "target/index.html · " + state.w + "px";
  }

  document.querySelectorAll(".size").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".size").forEach(function (x) { x.classList.toggle("is-on", x === b); });
      state.w = Number(b.getAttribute("data-w"));
      state.h = state.w >= 768 ? 820 : 940;
      layout();
    });
  });

  window.addEventListener("resize", layout);

  /* ---------- helpers ---------- */

  function doc() {
    return frame.contentDocument;
  }

  function wait(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function nextFrame() {
    return new Promise(function (r) { requestAnimationFrame(function () { r(); }); });
  }

  function q(sel) {
    var d = doc();
    return d ? d.querySelector(sel) : null;
  }

  function qa(sel) {
    var d = doc();
    return d ? Array.prototype.slice.call(d.querySelectorAll(sel)) : [];
  }

  function text(sel) {
    var el = q(sel);
    return el ? (el.textContent || "").trim() : "";
  }

  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return !el.hidden && r.width > 0 && r.height > 0;
  }

  function click(el) {
    if (!el) throw new Error("العنصر مش موجود");
    el.click();
    return nextFrame();
  }

  function fill(el, value) {
    if (!el) throw new Error("الخانة مش موجودة");
    el.value = value;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function reload() {
    errors = [];
    return new Promise(function (resolve) {
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        resolve();
      }
      frame.addEventListener("load", finish, { once: true });
      frame.src = "target/index.html?t=" + Date.now();
      setTimeout(finish, 4000);
    });
  }

  /* ---------- the suite ---------- */

  var tests = [
    {
      name: "الصفحة فتحت وعنوانها ظاهر",
      fn: function () {
        var t = text('[data-test="title"]');
        if (!t || t.indexOf("حاجات بسيطة") === -1) throw new Error("العنوان مش زي المتوقع: «" + t + "»");
      }
    },
    {
      name: "٦ منتجات ظاهرة في الأول",
      fn: function () {
        var items = qa('[data-test="item"]').filter(visible);
        if (items.length !== 6) throw new Error("لقيت " + items.length + " منتج بدل ٦");
      }
    },
    {
      name: "فلتر «أدوات» بيسيب ٣ منتجات",
      fn: function () {
        var chip = qa(".chip").filter(function (c) { return c.getAttribute("data-cat") === "tools"; })[0];
        return click(chip).then(function () {
          var n = qa('[data-test="item"]').filter(visible).length;
          if (n !== 3) throw new Error("بعد الفلتر ظهر " + n + " بدل ٣");
        });
      }
    },
    {
      name: "فلتر «الكل» بيرجّع الستة",
      fn: function () {
        var chip = qa(".chip").filter(function (c) { return c.getAttribute("data-cat") === "all"; })[0];
        return click(chip).then(function () {
          var n = qa('[data-test="item"]').filter(visible).length;
          if (n !== 6) throw new Error("بعد الرجوع ظهر " + n + " بدل ٦");
        });
      }
    },
    {
      name: "دوس «أضف للسلة» بيزوّد العدّاد لـ ١",
      fn: function () {
        var btn = qa('[data-test="add"]')[0];
        return click(btn).then(function () {
          var n = text('[data-test="cart-count"]');
          if (n !== "1") throw new Error("العدّاد بقى " + n + " بدل ١");
        });
      }
    },
    {
      name: "الإجمالي بيساوي سعر المنتج اللي اتضاف",
      fn: function () {
        var price = qa('[data-test="item"]')[0].querySelector("[data-price]").getAttribute("data-price");
        var total = text('[data-test="total"]');
        if (total !== price) throw new Error("الإجمالي " + total + " والسعر " + price);
      }
    },
    {
      name: "السلة بتفتح وتظهر بالإجمالي",
      fn: function () {
        return click(q('[data-test="cart-open"]')).then(function () {
          if (!visible(q('[data-test="cart"]'))) throw new Error("السلة لسه مخفية");
        });
      }
    },
    {
      name: "طلب فاضي بيطلع رسالة خطأ",
      fn: function () {
        return click(q('[data-test="submit"]')).then(function () {
          var e = text('[data-test="error"]');
          if (!e) throw new Error("مفيش رسالة خطأ");
        });
      }
    },
    {
      name: "رقم موبايل غلط بيتمسك",
      fn: function () {
        fill(q('[data-test="name"]'), "اسماعيل محمد");
        fill(q('[data-test="phone"]'), "12345");
        return click(q('[data-test="submit"]')).then(function () {
          var e = text('[data-test="error"]');
          if (e.indexOf("01") === -1) throw new Error("الرسالة مش بتحذّر من الرقم: «" + e + "»");
        });
      }
    },
    {
      name: "بيانات صح = رسالة نجاح",
      fn: function () {
        fill(q('[data-test="name"]'), "اسماعيل محمد");
        fill(q('[data-test="phone"]'), "01040685877");
        return click(q('[data-test="submit"]')).then(function () {
          var ok = text('[data-test="success"]');
          if (!ok) throw new Error("مفيش رسالة نجاح");
          if (q('[data-test="form"]').getAttribute("data-sent") !== "1") throw new Error("النموذج ما اتسجلش كمرسل");
        });
      }
    }
  ];

  /* ---------- audits ---------- */

  function luminance(rgb) {
    var c = rgb.map(function (v) {
      v = v / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function parseColor(str) {
    var m = (str || "").match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    var parts = m[1].split(",").map(function (v) { return parseFloat(v); });
    return { rgb: parts.slice(0, 3), a: parts.length > 3 ? parts[3] : 1 };
  }

  function bgOf(el) {
    var d = doc();
    while (el && el !== d.documentElement) {
      var c = parseColor(getComputedStyle(el).backgroundColor);
      if (c && c.a > 0.5) return c.rgb;
      el = el.parentElement;
    }
    return [255, 255, 255];
  }

  function contrast(el) {
    var fg = parseColor(getComputedStyle(el).color);
    if (!fg) return null;
    var l1 = luminance(fg.rgb);
    var l2 = luminance(bgOf(el));
    var hi = Math.max(l1, l2), lo = Math.min(l1, l2);
    return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
  }

  function audits() {
    var d = doc();
    var out = [];
    var de = d.documentElement;
    var over = de.scrollWidth - de.clientWidth;
    out.push(over > 1
      ? { ok: false, name: "مفيش سحب أفقي", detail: "الصفحة أوسع من الشاشة بـ " + over + "px" }
      : { ok: true, name: "مفيش سحب أفقي", detail: "العرض " + de.clientWidth + "px ومفيش محتوى خارج الشاشة" });

    var small = qa("button, a").filter(function (el) {
      if (!visible(el)) return false;
      var r = el.getBoundingClientRect();
      return r.width < 40 || r.height < 40;
    });
    out.push(small.length
      ? { ok: false, name: "أهداف اللمس ٤٠px على الأقل", detail: small.length + " عنصر أصغر من كده، منها «" + (small[0].textContent || "").trim().slice(0, 18) + "»" }
      : { ok: true, name: "أهداف اللمس ٤٠px على الأقل", detail: "كل الأزرار واللينكات كبيرة كفاية" });

    var noAlt = qa("img").filter(function (img) { return !img.hasAttribute("alt"); });
    out.push(noAlt.length
      ? { ok: false, name: "كل صورة ليها alt", detail: noAlt.length + " صورة من غير وصف" }
      : { ok: true, name: "كل صورة ليها alt", detail: "مفيش صور من غير وصف" });

    var lede = q('[data-test="title"]') ? q(".lede") : null;
    if (lede) {
      var ratio = contrast(lede);
      out.push(ratio && ratio < 4.5
        ? { ok: false, name: "تباين النص 4.5:1 على الأقل", detail: "نص الفقرة تباينه " + ratio + ":1" }
        : { ok: true, name: "تباين النص 4.5:1 على الأقل", detail: "نص الفقرة تباينه " + ratio + ":1" });
    }

    out.push(errors.length
      ? { ok: false, name: "مفيش أخطاء JavaScript", detail: errors[0] }
      : { ok: true, name: "مفيش أخطاء JavaScript", detail: "الصفحة اشتغلت من غير أخطاء" });

    return out;
  }

  /* ---------- layout snapshot + diff ---------- */

  function snapshot() {
    var d = doc();
    var map = {};
    var seen = {};
    Array.prototype.forEach.call(d.body.querySelectorAll("[data-test]"), function (el) {
      var k = el.getAttribute("data-test");
      seen[k] = (seen[k] || 0) + 1;
      var key = k + "#" + seen[k];
      var r = el.getBoundingClientRect();
      map[key] = {
        x: Math.round(r.left + d.documentElement.scrollLeft),
        y: Math.round(r.top + d.documentElement.scrollTop),
        w: Math.round(r.width),
        h: Math.round(r.height)
      };
    });
    try { localStorage.setItem(KEY, JSON.stringify(map)); } catch (e) {}
    return Object.keys(map).length;
  }

  function diff() {
    var before = null;
    try { before = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!before) return { error: "مفيش بصمة محفوظة — اضغط «خد بصمة للتخطيط» الأول." };
    var after = {};
    var d = doc();
    var seen = {};
    Array.prototype.forEach.call(d.body.querySelectorAll("[data-test]"), function (el) {
      var k = el.getAttribute("data-test");
      seen[k] = (seen[k] || 0) + 1;
      var r = el.getBoundingClientRect();
      after[k + "#" + seen[k]] = {
        x: Math.round(r.left + d.documentElement.scrollLeft),
        y: Math.round(r.top + d.documentElement.scrollTop),
        w: Math.round(r.width),
        h: Math.round(r.height)
      };
    });

    var moved = [], gone = [], added = [];
    Object.keys(before).forEach(function (k) {
      if (!after[k]) { gone.push(k); return; }
      var a = before[k], b = after[k];
      var dx = Math.abs(a.x - b.x), dy = Math.abs(a.y - b.y);
      var dw = Math.abs(a.w - b.w), dh = Math.abs(a.h - b.h);
      var dmax = Math.max(dx, dy, dw, dh);
      if (dmax > 2) {
        var bits = [];
        if (dy) bits.push("اتحرك " + (b.y > a.y ? "لتحت" : "لفوق") + " " + dy + "px");
        if (dx) bits.push((b.x > a.x ? "يمين" : "شمال") + " " + dx + "px");
        if (dh) bits.push((b.h > a.h ? "أطول" : "أقصر") + " " + dh + "px");
        if (dw) bits.push((b.w > a.w ? "أعرض" : "أضيق") + " " + dw + "px");
        moved.push({ key: k, delta: dmax, what: bits.join(" · ") });
      }
    });
    Object.keys(after).forEach(function (k) { if (!before[k]) added.push(k); });
    moved.sort(function (a, b) { return b.delta - a.delta; });
    return { moved: moved, gone: gone, added: added, total: Object.keys(after).length };
  }

  /* ---------- rendering ---------- */

  function row(mark, markClass, name, detail, ms) {
    var li = document.createElement("li");
    li.innerHTML =
      '<span class="mark ' + markClass + '">' + mark + '</span>' +
      '<span class="log__name">' + name + (detail ? '<small>' + detail + '</small>' : '') + '</span>' +
      '<span class="log__ms">' + (ms == null ? "" : ms + "ms") + '</span>';
    return li;
  }

  function clearLog() {
    logEl.innerHTML = "";
    auditEl.hidden = true;
    auditEl.innerHTML = "";
  }

  function runAll() {
    clearLog();
    scoreEl.textContent = "بيشتغل…";
    var t0 = performance.now();
    var passed = 0;
    var chain = reload().then(function () {
      doc().defaultView.addEventListener("error", function (e) {
        errors.push(String(e.message));
      });
      return tests.reduce(function (p, t) {
        return p.then(function () {
          var s = performance.now();
          return Promise.resolve().then(function () { return t.fn(); }).then(function () {
            passed++;
            logEl.appendChild(row("✓", "mark--ok", t.name, "", Math.round(performance.now() - s)));
          }).catch(function (err) {
            logEl.appendChild(row("✗", "mark--no", t.name, String(err && err.message ? err.message : err), Math.round(performance.now() - s)));
          });
        });
      }, Promise.resolve());
    });

    chain.then(function () {
      var list = audits();
      var okAudits = list.filter(function (a) { return a.ok; }).length;
      auditEl.hidden = false;
      auditEl.innerHTML = "<h2>تدقيق الصفحة</h2>";
      var ul = document.createElement("ul");
      list.forEach(function (a) {
        var li = document.createElement("li");
        li.innerHTML = '<span class="mark ' + (a.ok ? "mark--ok" : "mark--warn") + '">' + (a.ok ? "✓" : "!") + '</span>' +
          '<span><b>' + a.name + '</b><small style="display:block;color:var(--muted);font-size:12px">' + a.detail + '</small></span>';
        ul.appendChild(li);
      });
      auditEl.appendChild(ul);

      var total = tests.length;
      var ms = Math.round(performance.now() - t0);
      scoreEl.innerHTML = "<b>" + passed + " من " + total + "</b> اختبار · <b>" + okAudits + " من " + list.length + "</b> تدقيق · " + ms + "ms";
      logEl.appendChild(row(passed === total ? "✓" : "✗", passed === total ? "mark--ok" : "mark--no",
        passed === total ? "كل الخطوات نجحت" : "فيه خطوات فشلت", passed === total ? "" : "التفاصيل فوق", ms));
    });
  }

  /* ---------- wiring ---------- */

  document.getElementById("run").addEventListener("click", runAll);

  document.getElementById("snap").addEventListener("click", function () {
    var n = snapshot();
    scoreEl.innerHTML = "البصمة اتخدت: <b>" + n + "</b> عنصر";
    auditEl.hidden = false;
    auditEl.innerHTML = "<h2>البصمة</h2><ul><li><span class=\"mark mark--ok\">✓</span><span>سجّلت مكان وحجم " + n +
      " عنصر في الذاكرة. دلوقتي اعمل التعديل الصغير واضغط «قارن بالبصمة».</span></li></ul>";
  });

  document.getElementById("diff").addEventListener("click", function () {
    var r = diff();
    auditEl.hidden = false;
    if (r.error) {
      auditEl.innerHTML = "<h2>المقارنة</h2><ul><li><span class=\"mark mark--warn\">!</span><span>" + r.error + "</span></li></ul>";
      return;
    }
    var html = "<h2>المقارنة بالبصمة</h2>";
    if (!r.moved.length && !r.gone.length && !r.added.length) {
      html += '<ul><li class="empty"><span class="mark mark--ok">✓</span> مفيش أي فرق — التخطيط زي ما هو بالظبط.</li></ul>';
    } else {
      html += "<ul>";
      r.moved.slice(0, 8).forEach(function (m) {
        html += '<li><span><code>' + m.key + "</code><small style=\"display:block;color:var(--muted);font-size:12px\">" + m.what + "</small></span><span class=\"delta\">" + m.delta + "px</span></li>";
      });
      r.gone.forEach(function (k) {
        html += '<li><span><code>' + k + '</code><small style="display:block;color:var(--muted);font-size:12px">العنصر مشي</small></span><span class="delta">—</span></li>';
      });
      r.added.forEach(function (k) {
        html += '<li><span><code>' + k + '</code><small style="display:block;color:var(--muted);font-size:12px">عنصر جديد</small></span><span class="delta">+</span></li>';
      });
      html += "</ul>";
    }
    auditEl.innerHTML = html;
  });

  document.getElementById("mutate").addEventListener("click", function () {
    var b = doc().body;
    b.classList.toggle("shifted");
    auditEl.hidden = false;
    auditEl.innerHTML = "<h2>تعديل تجريبي</h2><ul><li><span class=\"mark mark--warn\">!</span><span>" +
      (b.classList.contains("shifted")
        ? "زوّدت مسافات الهيدر وكبّرت الأزرار — نفس الشكل اللي بيحصل لما حد يعدّل CSS من غير ما يفحص. اضغط «قارن بالبصمة»."
        : "رجّعت الصفحة زي ما كانت. اضغط «قارن بالبصمة» تاني.") +
      "</span></li></ul>";
  });

  frame.addEventListener("load", function () {
    layout();
    try {
      doc().defaultView.addEventListener("error", function (e) { errors.push(String(e.message)); });
    } catch (e) {}
  });

  layout();
})();
