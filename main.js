/* Ismael Mohamed — portfolio scripts */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language toggle ---------- */
  var langBtn = document.getElementById('lang');
  var langLabel = langBtn ? langBtn.querySelector('span') : null;

  function applyLang(lang) {
    var en = lang === 'en';
    root.setAttribute('lang', en ? 'en' : 'ar');
    root.setAttribute('dir', en ? 'ltr' : 'rtl');
    document.querySelectorAll('[data-en]').forEach(function (el) {
      var v = el.getAttribute(en ? 'data-en' : 'data-ar');
      if (v !== null) el.innerHTML = v;
    });
    if (langLabel) langLabel.textContent = en ? 'ع' : 'EN';
    if (langBtn) langBtn.setAttribute('aria-label', en ? 'Switch to Arabic' : 'تبديل اللغة');
    document.title = en
      ? 'Ismael Mohamed — Web & Flutter Developer'
      : 'اسماعيل محمد — مواقع ويب وتطبيقات فلاتر';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'en') applyLang('en');

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(root.getAttribute('lang') === 'en' ? 'ar' : 'en');
    });
  }

  /* ---------- nav state + scroll progress ---------- */
  var nav = document.getElementById('nav');
  var bar = document.querySelector('.progress i');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle('is-scrolled', y > 40);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- hero spotlight ---------- */
  var hero = document.querySelector('.hero');
  if (hero && !reduce && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      hero.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    }, { passive: true });
  }

  /* ---------- subtle hero parallax ---------- */
  var photo = document.querySelector('.hero__photo');
  var stage = document.querySelector('.hero__stage');
  if (photo && stage && !reduce) {
    var raf = null;
    window.addEventListener('scroll', function () {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        photo.style.transform = 'translateY(' + y * 0.06 + 'px)';
        raf = null;
      });
    }, { passive: true });
  }
})();
