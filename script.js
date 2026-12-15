(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  // Theme: dark by default, light on request
  var themeBtn = document.getElementById('theme');
  try { var saved = localStorage.getItem('theme'); if (saved) root.dataset.theme = saved; } catch (e) {}
  themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  // Mobile menu
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.textContent = open ? '✕' : '☰';
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Project accordion
  var heads = document.querySelectorAll('.proj-head');
  heads.forEach(function (h) {
    h.setAttribute('role', 'button');
    h.setAttribute('tabindex', '0');
    function toggle() {
      var open = h.getAttribute('aria-expanded') === 'true';
      heads.forEach(function (o) { o.setAttribute('aria-expanded', 'false'); });
      h.setAttribute('aria-expanded', String(!open));
    }
    h.addEventListener('click', toggle);
    h.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });

  // Active nav link and scroll reveal
  var links = document.querySelectorAll('#menu a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });

    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.sec h2,.big,.copy-p,.sec h3,.pills,.proj,.skills>div,.timeline li,.contact-head p,.cards li,.form,.more')
      .forEach(function (el, i) {
        el.classList.add('rv');
        el.style.transitionDelay = (i % 3) * 90 + 'ms';
        ro.observe(el);
      });
  }

  // Scroll progress and nav border
  var bar = document.getElementById('progress');
  var nav = document.getElementById('nav');
  function onScroll() {
    var p = root.scrollTop / ((root.scrollHeight - root.clientHeight) || 1);
    bar.style.transform = 'scaleX(' + Math.min(1, p) + ')';
    nav.classList.toggle('stuck', root.scrollTop > 10);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Contact form
  var form = document.getElementById('form');
  var err = document.getElementById('err');
  var hint = document.getElementById('hint');
  var fName = document.getElementById('f-name');
  var fEmail = document.getElementById('f-email');
  var fMsg = document.getElementById('f-msg');
  [fName, fEmail, fMsg].forEach(function (f) {
    f.addEventListener('input', function () { f.removeAttribute('aria-invalid'); err.textContent = ''; });
  });
  function bad(field, text) {
    field.setAttribute('aria-invalid', 'true');
    err.textContent = text;
    field.focus();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = fName.value.trim(), email = fEmail.value.trim(), msg = fMsg.value.trim();
    if (!name) return bad(fName, 'Enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(fEmail, 'Enter a valid email address.');
    if (msg.length < 5) return bad(fMsg, 'Write a short message.');
    var subject = encodeURIComponent('Portfolio message from ' + name);
    var body = encodeURIComponent(msg + '\n\n' + name + '\n' + email);
    hint.textContent = 'Opening your email app. If nothing happens, write to smithhamal7@icloud.com.';
    window.location.href = 'mailto:smithhamal7@icloud.com?subject=' + subject + '&body=' + body;
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();