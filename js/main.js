// Jamali Foundation - small helpers: mobile menu, active link, fade-in on scroll, footer year.
(function () {
  document.documentElement.classList.add('js');

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  var links = nav.querySelectorAll('a');

  // Mobile menu
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Header shadow after scrolling
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    // Fade sections in as they come into view
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

    // Highlight the menu item of the section on screen
    var ids = ['home', 'about', 'mission', 'vision', 'contact'];
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.getAttribute('data-spy');
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(function (id) {
      var el = id === 'home' ? document.querySelector('.hero') : document.getElementById(id);
      if (el) { el.setAttribute('data-spy', id); spy.observe(el); }
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  // Hero photo slider: changes photo every 5 seconds, pauses on hover or keyboard focus
  var hero = document.querySelector('.hero-media');
  var slides = hero ? hero.querySelectorAll('.slide') : [];
  if (slides.length > 1) {
    var dotsBox = hero.querySelector('.slide-dots');
    var current = 0, timer = null;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dots = Array.prototype.map.call(slides, function (img, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show photo ' + (i + 1));
      b.addEventListener('click', function () { show(i); restart(); });
      dotsBox.appendChild(b);
      return b;
    });
    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === current); });
      hero.classList.toggle('is-plain', slides[current].classList.contains('slide-plain'));
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === current ? 'true' : 'false'); });
    }
    function start() { if (!still && !timer) timer = setInterval(function () { show(current + 1); }, 5000); }
    function stop() { clearInterval(timer); timer = null; }
    function restart() { stop(); start(); }
    hero.querySelector('.prev').addEventListener('click', function () { show(current - 1); restart(); });
    hero.querySelector('.next').addEventListener('click', function () { show(current + 1); restart(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', start);
    // swipe on phones
    var x0 = null;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); restart(); }
      x0 = null;
    });
    show(0);
    start();
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
