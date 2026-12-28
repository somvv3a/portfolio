/* The page under test. Small on purpose: a filter, a cart, a form. */
(function () {
  var grid = document.querySelector('[data-test="grid"]');
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-test="item"]'));
  var countEl = document.querySelector('[data-test="cart-count"]');
  var totalEl = document.querySelector('[data-test="total"]');
  var cartEl = document.querySelector('[data-test="cart"]');
  var form = document.querySelector('[data-test="form"]');
  var errEl = document.querySelector('[data-test="error"]');
  var okEl = document.querySelector('[data-test="success"]');

  var cart = { count: 0, total: 0 };
  var cat = "all";

  function render() {
    countEl.textContent = cart.count;
    countEl.setAttribute("data-count", cart.count);
    totalEl.textContent = cart.total;
    totalEl.setAttribute("data-total", cart.total);
    cartEl.hidden = cart.count === 0;
  }

  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      cat = chip.getAttribute("data-cat");
      document.querySelectorAll(".chip").forEach(function (c) {
        c.classList.toggle("is-on", c === chip);
      });
      items.forEach(function (it) {
        var show = cat === "all" || it.getAttribute("data-cat") === cat;
        it.hidden = !show;
      });
      grid.setAttribute("data-visible", items.filter(function (i) { return !i.hidden; }).length);
    });
  });

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest('[data-test="add"]');
    if (!btn) return;
    var price = Number(btn.closest("[data-test=item]").querySelector("[data-price]").getAttribute("data-price"));
    cart.count += 1;
    cart.total += price;
    render();
  });

  document.querySelector('[data-test="cart-open"]').addEventListener("click", function () {
    cartEl.hidden = !cartEl.hidden || cart.count === 0 ? false : true;
    if (cart.count === 0) {
      cartEl.hidden = false;
      totalEl.textContent = "0";
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errEl.textContent = "";
    okEl.textContent = "";
    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.trim();
    if (name.length < 3) {
      errEl.textContent = "اكتب الاسم كامل (٣ حروف على الأقل).";
      return;
    }
    if (!/^01[0-9]{9}$/.test(phone)) {
      errEl.textContent = "رقم الموبايل لازم ١١ رقم ويبدأ بـ 01.";
      return;
    }
    okEl.textContent = "تم استلام الطلب باسم " + name + "، وهنكلمك على " + phone + ".";
    form.setAttribute("data-sent", "1");
  });

  grid.setAttribute("data-visible", items.length);
  render();
})();
