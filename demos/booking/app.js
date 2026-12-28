/* Booking flow: services -> day -> slot -> details, stored in localStorage. */
(function () {
  var STORE = "booking-v1";
  var OPEN = 10;      /* 10:00 */
  var CLOSE = 18;     /* last slot starts before 18:00 */
  var STEP = 30;      /* minutes */
  var CLOSED_DOW = 5; /* Friday */

  var SERVICES = [
    { id: "cut", name: "قص وتصفيف", mins: 30, price: 120, note: "مع غسيل وتصفيف" },
    { id: "color", name: "صبغة كاملة", mins: 90, price: 600, note: "لون واحد + معالجة" },
    { id: "beard", name: "تنظيم لحية", mins: 30, price: 80, note: "تشطيب بالموس" },
    { id: "treat", name: "علاج وتنظيف", mins: 45, price: 250, note: "جلسة عناية" }
  ];

  var state = { service: null, date: null, time: null };
  var bookings = load();

  var elServices = document.getElementById("services");
  var elDays = document.getElementById("days");
  var elSlots = document.getElementById("slots");
  var elSum = document.getElementById("sum");
  var elErr = document.getElementById("err");
  var b1 = document.getElementById("b1"), b2 = document.getElementById("b2"), b3 = document.getElementById("b3"), b4 = document.getElementById("b4");
  var done = document.getElementById("done");
  var form = document.getElementById("form");

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { return []; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(bookings)); } catch (e) {}
  }

  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function label(hm) {
    var p = hm.split(":");
    var h = Number(p[0]);
    var suffix = h < 12 ? "ص" : "م";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + p[1] + " " + suffix;
  }
  function toMin(hm) { var p = hm.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function fromMin(m) { return pad(Math.floor(m / 60)) + ":" + pad(m % 60); }

  /* ---------- step 1 ---------- */

  SERVICES.forEach(function (s) {
    var li = document.createElement("li");
    li.innerHTML = '<button type="button" data-id="' + s.id + '">' +
      "<b>" + s.name + "</b><em>" + s.price + " ج</em>" +
      "<small>" + s.mins + " دقيقة · " + s.note + "</small></button>";
    li.querySelector("button").addEventListener("click", function () {
      state.service = s;
      state.time = null;
      document.querySelectorAll("#services button").forEach(function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-id") === s.id);
      });
      markStep(1);
      buildDays();
      b2.hidden = false;
      b3.hidden = true;
      b4.hidden = true;
      done.hidden = true;
      form.hidden = false;
      elErr.textContent = "";
      b2.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    elServices.appendChild(li);
  });

  /* ---------- step 2 ---------- */

  function buildDays() {
    elDays.innerHTML = "";
    var today = new Date();
    var nowMin = today.getHours() * 60 + today.getMinutes();
    for (var i = 0; i < 14; i++) {
      var d = new Date(today.getTime() + i * 864e5);
      var btn = document.createElement("button");
      btn.type = "button";
      var closed = d.getDay() === CLOSED_DOW || (i === 0 && nowMin >= CLOSE * 60 - 30);
      btn.disabled = closed;
      btn.innerHTML = '<span class="dow">' + d.toLocaleDateString("ar-EG", { weekday: "short" }) + "</span>" +
        '<span class="num">' + d.getDate() + "</span>" +
        '<span class="dow">' + d.toLocaleDateString("ar-EG", { month: "short" }) + "</span>";
      if (closed) btn.title = "مقفول";
      btn.addEventListener("click", function (date, node) {
        state.date = date;
        state.time = null;
        document.querySelectorAll("#days button").forEach(function (b) { b.classList.toggle("is-on", b === node); });
        markStep(2);
        buildSlots();
        b3.hidden = false;
        b4.hidden = true;
        form.hidden = false;
        done.hidden = true;
        b3.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }.bind(null, iso(d), btn));
      elDays.appendChild(btn);
    }
  }

  /* ---------- step 3 ---------- */

  function takenOn(date) {
    return bookings.filter(function (b) { return b.date === date; });
  }

  function overlaps(startA, durA, startB, durB) {
    return startA < startB + durB && startB < startA + durA;
  }

  function buildSlots() {
    elSlots.innerHTML = "";
    document.getElementById("b3-sub").textContent = state.service.name + " · " + state.service.mins + " دقيقة";
    var now = new Date();
    var isToday = state.date === iso(now);
    var nowMin = now.getHours() * 60 + now.getMinutes();
    var dayBookings = takenOn(state.date);
    var any = false;

    for (var m = OPEN * 60; m + state.service.mins <= CLOSE * 60; m += STEP) {
      var hm = fromMin(m);
      var busy = dayBookings.some(function (b) {
        return overlaps(m, state.service.mins, toMin(b.time), b.dur);
      });
      var past = isToday && m <= nowMin + 15;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label(hm);
      btn.disabled = busy || past;
      if (busy) btn.title = "محجوز";
      if (past && !busy) btn.title = "فات";
      if (!btn.disabled) any = true;
      btn.addEventListener("click", function (slot, node) {
        state.time = slot;
        document.querySelectorAll("#slots button").forEach(function (b) { b.classList.toggle("is-on", b === node); });
        markStep(3);
        buildSummary();
        b4.hidden = false;
        b4.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }.bind(null, hm, btn));
      elSlots.appendChild(btn);
    }

    if (!any) {
      var p = document.createElement("p");
      p.style.cssText = "font-size:13px;color:var(--muted);grid-column:1/-1";
      p.textContent = "مفيش مواعيد فاضية في اليوم ده — جرّب يوم تاني.";
      elSlots.appendChild(p);
    }
  }

  /* ---------- step 4 ---------- */

  function prettyDate(dstr) {
    var parts = dstr.split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });
  }

  function buildSummary() {
    elSum.innerHTML = "<b>" + state.service.name + "</b>" +
      "<span>" + prettyDate(state.date) + " · " + label(state.time) + "</span>" +
      "<span>" + state.service.mins + " دقيقة · " + state.service.price + " ج</span>";
    done.hidden = true;
    form.hidden = false;
    elErr.textContent = "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("f-name").value.trim();
    var phone = document.getElementById("f-phone").value.trim();
    if (name.length < 3) { elErr.textContent = "اكتب الاسم (٣ حروف على الأقل)."; return; }
    if (!/^01[0-9]{9}$/.test(phone)) { elErr.textContent = "رقم الموبايل لازم ١١ رقم ويبدأ بـ 01."; return; }
    elErr.textContent = "";

    var rec = {
      id: "b" + Date.now(),
      date: state.date,
      time: state.time,
      dur: state.service.mins,
      service: state.service.name,
      price: state.service.price,
      name: name,
      phone: phone
    };
    bookings.push(rec);
    save();
    markStep(4);

    var msg = "حجز جديد\n" + rec.service + "\n" + prettyDate(rec.date) + " الساعة " + label(rec.time) +
      "\nالاسم: " + rec.name + "\nالموبايل: " + rec.phone;
    document.getElementById("done-text").textContent =
      rec.name + "، حجزك اتسجل: " + rec.service + " — " + prettyDate(rec.date) + " الساعة " + label(rec.time) + ".";
    document.getElementById("wa").href = "https://wa.me/?text=" + encodeURIComponent(msg);

    form.hidden = true;
    done.hidden = false;
    renderOwner();
  });

  document.getElementById("again").addEventListener("click", function () {
    state.time = null;
    buildSlots();
    buildSummary();
    document.getElementById("f-name").value = "";
    document.getElementById("f-phone").value = "";
    b3.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });

  /* ---------- owner panel ---------- */

  function renderOwner() {
    var date = state.date || iso(new Date());
    document.getElementById("owner-date").textContent = prettyDate(date);
    var list = takenOn(date).slice().sort(function (a, b) { return toMin(a.time) - toMin(b.time); });
    var ul = document.getElementById("bookings");
    ul.innerHTML = "";
    if (!list.length) {
      var li = document.createElement("li");
      li.className = "empty";
      li.textContent = "مفيش حجوزات في اليوم ده.";
      ul.appendChild(li);
    }
    list.forEach(function (b) {
      var li = document.createElement("li");
      li.innerHTML = '<span class="t">' + b.time + '</span>' +
        '<span class="who">' + b.name + "<small>" + b.service + " · " + b.dur + "د · " + b.phone + "</small></span>" +
        '<button class="x" type="button" title="إلغاء الحجز">×</button>';
      li.querySelector(".x").addEventListener("click", function () {
        bookings = bookings.filter(function (x) { return x.id !== b.id; });
        save();
        renderOwner();
        if (state.service) buildSlots();
      });
      ul.appendChild(li);
    });
    var total = bookings.length;
    document.getElementById("owner-count").textContent = total
      ? total + " حجز محفوظ على الجهاز · آخر تحديث " + new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" })
      : "مفيش حجوزات محفوظة لسه.";
  }

  function markStep(n) {
    document.querySelectorAll(".step").forEach(function (s) {
      var k = Number(s.getAttribute("data-step"));
      s.classList.toggle("is-on", k === n);
      s.classList.toggle("is-done", k < n);
    });
  }

  renderOwner();
})();
