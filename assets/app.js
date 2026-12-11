// StreamerZone — original site script
(function () {
  'use strict';

  // Mobile menu
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !burger.contains(e.target)) {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // 3D tilt on cards (fine pointers only)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          'perspective(900px) rotateY(' + (x * 8).toFixed(2) + 'deg)' +
          ' rotateX(' + (-y * 8).toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

// Poster details modal (trailer-style, like the reference rows)
(function () {
  'use strict';
  var posters = document.querySelectorAll('.poster[data-title]');
  if (!posters.length) return;
  var backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML =
    '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
    '<button class="modal-close" aria-label="Close">&times;</button>' +
    '<div class="modal-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>' +
    '<p class="modal-kind"></p><h3 id="modal-title"></h3><p class="modal-genre"></p>' +
    '<p class="modal-text"></p>' +
    '<a class="btn btn-grad" target="_blank" rel="noopener" href="https://wa.me/447877815180?text=' +
    encodeURIComponent("Hi StreamerZone, I'd like to claim my free trial please.") + '">Watch With a Free Trial</a></div>';
  document.body.appendChild(backdrop);
  var titleEl = backdrop.querySelector('#modal-title');
  var kindEl = backdrop.querySelector('.modal-kind');
  var genreEl = backdrop.querySelector('.modal-genre');
  var textEl = backdrop.querySelector('.modal-text');
  function open(poster) {
    var title = poster.getAttribute('data-title');
    var genre = poster.getAttribute('data-genre');
    var kind = poster.getAttribute('data-kind');
    titleEl.textContent = title;
    kindEl.textContent = kind;
    genreEl.textContent = genre;
    textEl.textContent = title + ' is streaming now on StreamerZone in HD and 4K, alongside 60,000+ films & series. ' +
      'Claim a free trial on WhatsApp and watch it on your Firestick tonight — no card needed.';
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
  posters.forEach(function (poster) {
    poster.addEventListener('click', function () { open(poster); });
    poster.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(poster); }
    });
  });
  backdrop.addEventListener('click', function (e) { if (e.target === backdrop) close(); });
  backdrop.querySelector('.modal-close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
