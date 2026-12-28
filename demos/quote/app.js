/* Quote builder: rows, live totals, amount in Arabic words, save/load, print, WhatsApp. */
(function () {
  var rowsEl = document.getElementById("rows");
  var tSub = document.getElementById("t-sub");
  var tTotal = document.getElementById("t-total");
  var tWords = document.getElementById("t-words");
  var fDisc = document.getElementById("f-disc");
  var fVat = document.getElementById("f-vat");
  var statusEl = document.getElementById("status");
  var STORE = "quote-v1";

  /* ---------- Arabic number to words ---------- */

  var ONES = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
  var TEENS = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
  var TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
  var HUND = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];

  function under1000(n) {
    var out = [];
    var h = Math.floor(n / 100);
    var r = n % 100;
    if (h) out.push(HUND[h]);
    if (r) {
      if (r < 10) out.push(ONES[r]);
      else if (r < 20) out.push(TEENS[r - 10]);
      else {
        var t = Math.floor(r / 10), o = r % 10;
        out.push(o ? ONES[o] + " و" + TENS[t] : TENS[t]);
      }
    }
    return out.join(" و");
  }

  function words(n) {
    n = Math.round(n);
    if (!n) return "صفر";
    var parts = [];
    var m = Math.floor(n / 1000000);
    var th = Math.floor((n % 1000000) / 1000);
    var rest = n % 1000;
    if (m) parts.push(m === 1 ? "مليون" : m === 2 ? "مليونان" : (m <= 10 ? under1000(m) + " ملايين" : under1000(m) + " مليون"));
    if (th) parts.push(th === 1 ? "ألف" : th === 2 ? "ألفان" : (th <= 10 ? under1000(th) + " آلاف" : under1000(th) + " ألف"));
    if (rest) parts.push(under1000(rest));
    return parts.join(" و");
  }

  /* ---------- rows ---------- */

  function rowEl(desc, qty, price) {
    var tr = document.createElement("tr");
    tr.innerHTML =
      '<td><input class="i-desc" type="text" placeholder="اسم البند أو الخدمة" value="' + esc(desc || "") + '"></td>' +
      '<td><input class="i-qty" type="number" min="0" step="1" inputmode="numeric" value="' + (qty == null ? 1 : qty) + '"></td>' +
      '<td><input class="i-price" type="number" min="0" step="1" inputmode="decimal" value="' + (price == null ? 0 : price) + '"></td>' +
      '<td class="cell-total">0</td>' +
      '<td class="no-print"><button class="del" type="button" title="حذف البند">×</button></td>';
    return tr;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function money(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function recalc() {
    var sub = 0;
    Array.prototype.forEach.call(rowsEl.rows, function (tr) {
      var qty = Number(tr.querySelector(".i-qty").value) || 0;
      var price = Number(tr.querySelector(".i-price").value) || 0;
      var line = qty * price;
      sub += line;
      tr.querySelector(".cell-total").textContent = money(line);
    });
    var disc = Math.min(Number(fDisc.value) || 0, sub);
    var vatPct = Math.max(0, Math.min(100, Number(fVat.value) || 0));
    var base = sub - disc;
    var vat = base * vatPct / 100;
    var total = base + vat;

    tSub.textContent = money(sub) + " ج";
    tTotal.textContent = money(total) + " ج";
    tWords.textContent = total > 0
      ? "فقط " + words(total) + " جنيهًا مصريًا لا غير."
      : "—";
    return { sub: sub, disc: disc, vat: vat, total: total, vatPct: vatPct };
  }

  function addRow(desc, qty, price) {
    rowsEl.appendChild(rowEl(desc, qty, price));
    recalc();
  }

  rowsEl.addEventListener("input", recalc);
  rowsEl.addEventListener("click", function (e) {
    if (!e.target.classList.contains("del")) return;
    if (rowsEl.rows.length === 1) { e.target.closest("tr").querySelectorAll("input").forEach(function (i) { i.value = i.classList.contains("i-qty") ? 1 : ""; }); }
    else e.target.closest("tr").remove();
    recalc();
  });
  fDisc.addEventListener("input", recalc);
  fVat.addEventListener("input", recalc);
  document.getElementById("add-row").addEventListener("click", function () { addRow("", 1, 0); });

  /* ---------- dates + number ---------- */

  function iso(d) {
    return d.getFullYear() + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + String(d.getDate()).padStart(2, "0");
  }

  function setDates() {
    var now = new Date();
    var valid = new Date(now.getTime() + 14 * 864e5);
    document.getElementById("m-date").textContent = iso(now);
    document.getElementById("m-valid").textContent = iso(valid);
    var seq = 1;
    try {
      var raw = JSON.parse(localStorage.getItem(STORE) || "null");
      if (raw && raw.seq) seq = raw.seq;
    } catch (e) {}
    document.getElementById("m-no").textContent = "Q-" + now.getFullYear() + "-" + String(seq).padStart(3, "0");
  }

  /* ---------- save / load / print / whatsapp ---------- */

  function collect() {
    var rows = Array.prototype.map.call(rowsEl.rows, function (tr) {
      return {
        d: tr.querySelector(".i-desc").value,
        q: tr.querySelector(".i-qty").value,
        p: tr.querySelector(".i-price").value
      };
    });
    return {
      rows: rows,
      client: document.getElementById("f-client").value,
      contact: document.getElementById("f-contact").value,
      notes: document.getElementById("f-notes").value,
      disc: fDisc.value,
      vat: fVat.value,
      no: document.getElementById("m-no").textContent,
      seq: (parseInt(String(document.getElementById("m-no").textContent).split("-")[2], 10) || 0) + 1
    };
  }

  document.getElementById("save").addEventListener("click", function () {
    try {
      localStorage.setItem(STORE, JSON.stringify(collect()));
      statusEl.textContent = "اتحفظ على الجهاز. هتلاقيه لما تفتح الصفحة تاني وتدوس «استرجاع المحفوظ».";
    } catch (e) {
      statusEl.textContent = "المتصفح رفض التخزين — يمكن في وضع تصفح خاص.";
    }
  });

  document.getElementById("load").addEventListener("click", function () {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) {}
    if (!raw) { statusEl.textContent = "مفيش عرض محفوظ لسه."; return; }
    rowsEl.innerHTML = "";
    (raw.rows || []).forEach(function (r) { rowsEl.appendChild(rowEl(r.d, r.q, r.p)); });
    if (!rowsEl.rows.length) addRow("", 1, 0);
    document.getElementById("f-client").value = raw.client || "";
    document.getElementById("f-contact").value = raw.contact || "";
    document.getElementById("f-notes").value = raw.notes || "";
    fDisc.value = raw.disc || 0;
    fVat.value = raw.vat == null ? 14 : raw.vat;
    recalc();
    statusEl.textContent = "رجّعت العرض المحفوظ" + (raw.no ? " (" + raw.no + ")" : "") + ".";
  });

  document.getElementById("print").addEventListener("click", function () {
    statusEl.textContent = "اختار «حفظ كـ PDF» من نافذة الطباعة.";
    window.print();
  });

  document.getElementById("wa").addEventListener("click", function () {
    var t = recalc();
    var lines = [];
    lines.push("عرض سعر " + document.getElementById("m-no").textContent);
    var client = document.getElementById("f-client").value.trim();
    if (client) lines.push("العميل: " + client);
    lines.push("");
    Array.prototype.forEach.call(rowsEl.rows, function (tr) {
      var d = tr.querySelector(".i-desc").value.trim();
      var q = Number(tr.querySelector(".i-qty").value) || 0;
      var p = Number(tr.querySelector(".i-price").value) || 0;
      if (!d && !p) return;
      lines.push("• " + (d || "بند") + " — " + q + " × " + money(p) + " = " + money(q * p) + " ج");
    });
    lines.push("");
    lines.push("المجموع: " + money(t.sub) + " ج");
    if (t.disc) lines.push("خصم: " + money(t.disc) + " ج");
    if (t.vatPct) lines.push("ضريبة " + t.vatPct + "%: " + money(t.vat) + " ج");
    lines.push("الإجمالي: " + money(t.total) + " ج");
    lines.push("صالح لحد: " + document.getElementById("m-valid").textContent);
    var notes = document.getElementById("f-notes").value.trim();
    if (notes) { lines.push(""); lines.push(notes); }
    var url = "https://wa.me/?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
    statusEl.textContent = "فتحت واتساب بنص العرض — اختار العميل وابعت.";
  });

  document.getElementById("reset").addEventListener("click", function () {
    rowsEl.innerHTML = "";
    addRow("موقع تعريفي — صفحة واحدة", 1, 3500);
    addRow("استضافة وربط الدومين", 1, 800);
    addRow("لوحة تحكم للمحتوى", 1, 2000);
    document.getElementById("f-client").value = "";
    document.getElementById("f-contact").value = "";
    document.getElementById("f-notes").value = "٥٠٪ مقدم عند الاتفاق، والباقي عند التسليم. التسليم خلال ١٠ أيام عمل من استلام المحتوى.";
    fDisc.value = 0;
    fVat.value = 14;
    setDates();
    recalc();
    statusEl.textContent = "عرض جديد — عدّل البنود على مزاجك.";
  });

  /* ---------- boot ---------- */

  setDates();
  addRow("موقع تعريفي — صفحة واحدة", 1, 3500);
  addRow("استضافة وربط الدومين", 1, 800);
  addRow("لوحة تحكم للمحتوى", 1, 2000);
  document.getElementById("f-notes").value = "٥٠٪ مقدم عند الاتفاق، والباقي عند التسليم. التسليم خلال ١٠ أيام عمل من استلام المحتوى.";
  recalc();
})();
