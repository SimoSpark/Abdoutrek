(function () {
  'use strict';

  var header = document.getElementById('header');
  var body = document.body;

  // ─── En-tête : fond opaque après le héros ───
  function onScroll() {
    header.classList.toggle('is-solid', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ─── Menu mobile ───
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    body.style.overflow = open ? 'hidden' : '';
    if (open) { var first = nav.querySelector('a'); if (first) first.focus(); }
  }
  toggle.addEventListener('click', function () {
    setMenu(!body.classList.contains('menu-open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function (mq) {
    if (mq.matches) setMenu(false);
  });

  // ─── Lien actif dans la navigation ───
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) sectionObserver.observe(target);
    });
  }

  // ─── Apparition douce ───
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ─── Galerie : filtres ───
  var filters = document.querySelectorAll('.filter');
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));

  function applyFilter(cat) {
    filters.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === cat));
    });
    items.forEach(function (item) {
      item.hidden = !(cat === 'tout' || item.dataset.cat === cat);
    });
  }
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () { applyFilter(btn.dataset.filter); });
  });
  document.querySelectorAll('[data-filter-link]').forEach(function (link) {
    link.addEventListener('click', function () { applyFilter(link.dataset.filterLink); });
  });

  // ─── Visionneuse ───
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCaption = document.getElementById('lbCaption');
  var lbCount = document.getElementById('lbCount');
  var visible = [];
  var current = 0;
  var lastFocus = null;

  function show(index) {
    current = (index + visible.length) % visible.length;
    var item = visible[current];
    var thumb = item.querySelector('img');
    lbImg.src = item.querySelector('button').dataset.full;
    lbImg.alt = thumb.alt;
    lbCaption.textContent = item.querySelector('figcaption').textContent;
    lbCount.textContent = (current + 1) + ' / ' + visible.length;
  }
  function openLightbox(item) {
    visible = items.filter(function (i) { return !i.hidden; });
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    lightbox.classList.add('is-open');
    body.style.overflow = 'hidden';
    show(visible.indexOf(item));
    document.getElementById('lbClose').focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.hidden = true;
    body.style.overflow = '';
    lbImg.src = 'data:,';
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (item) {
    item.querySelector('button').addEventListener('click', function () { openLightbox(item); });
  });
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', function () { show(current - 1); });
  document.getElementById('lbNext').addEventListener('click', function () { show(current + 1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'Tab') {
      // garder le focus dans la visionneuse
      var focusable = lightbox.querySelectorAll('button');
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Balayage tactile
  var touchX = null;
  lightbox.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  // ─── Réservation directe : message WhatsApp prérempli ───
  var directForm = document.getElementById('directForm');
  var directLink = document.getElementById('directWhatsapp');
  if (directForm && directLink) {
    var arrival = document.getElementById('dfArrival');
    var departure = document.getElementById('dfDeparture');
    var guests = document.getElementById('dfGuests');

    var frDate = function (value) {
      if (!value) return '__';
      var p = value.split('-');
      return p[2] + '/' + p[1] + '/' + p[0];
    };
    var updateDirectLink = function () {
      if (arrival.value) departure.min = arrival.value;
      var n = parseInt(guests.value, 10);
      var message = 'Bonjour, je souhaite connaître les disponibilités et le tarif pour un séjour à Kasbah Abdou. ' +
        'Date d’arrivée : ' + frDate(arrival.value) + '. ' +
        'Date de départ : ' + frDate(departure.value) + '. ' +
        'Nombre de personnes : ' + (n > 0 ? n : '__') + '. Merci !';
      directLink.href = 'https://wa.me/212624419637?text=' + encodeURIComponent(message);
    };
    directForm.addEventListener('input', updateDirectLink);
    updateDirectLink();
  }

  // ─── Année du copyright ───
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
