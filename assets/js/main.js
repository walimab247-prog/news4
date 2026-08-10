/* Polkadots — site scripts: mobile menu, smooth scroll, FAQ accordion,
   post filters + pagination, contact form. No external dependencies. */
(function () {
  'use strict';

  /* ---------- Fullscreen menu (open/close via the burger button) ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var menuOverlay = document.getElementById('menu-overlay');

  function setMenu(open) {
    if (!menuToggle || !menuOverlay) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuOverlay.style.clipPath = open
      ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
      : 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';
    var links = menuOverlay.querySelectorAll('.menu-link');
    links.forEach(function (link) {
      link.style.transform = open ? 'translateY(0%)' : 'translateY(100%)';
    });
    var bars = menuToggle.querySelectorAll('span');
    if (bars.length >= 2) {
      if (open) {
        bars[0].style.transform = 'translateY(0) rotate(45deg)';
        bars[1].style.transform = 'translateY(0) rotate(-45deg)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.transform = '';
      }
    }
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && menuOverlay) {
    var menuOpen = false;
    menuToggle.addEventListener('click', function () {
      menuOpen = !menuOpen;
      setMenu(menuOpen);
    });
    menuToggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        menuOpen = !menuOpen;
        setMenu(menuOpen);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOpen) {
        menuOpen = false;
        setMenu(false);
      }
    });
    menuOverlay.querySelectorAll('.menu-link').forEach(function (link) {
      link.addEventListener('click', function () {
        menuOpen = false;
        setMenu(false);
      });
    });
  }

  /* ---------- Smooth scrolling for same-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var answer = item.querySelector('.faq-answer');
    var icon = item.querySelector('svg');
    if (!answer) return;
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-expanded', 'false');

    function toggle() {
      var isOpen = item.getAttribute('aria-expanded') === 'true';
      item.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      answer.style.maxHeight = isOpen ? '0' : answer.scrollHeight + 'px';
      if (icon) icon.style.transform = isOpen ? '' : 'rotate(45deg)';
    }

    item.addEventListener('click', toggle);
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  /* ---------- Post filters + pagination (news.html / markets.html) ---------- */
  var grid = document.getElementById('post-grid');
  var filterWrap = document.getElementById('post-filters');
  var pagination = document.getElementById('pagination');

  if (grid) {
    var PER_PAGE = 6;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.post-card'));
    var activeFilter = 'all';
    var currentPage = 1;

    var visibleCards = function () {
      return cards.filter(function (c) {
        return activeFilter === 'all' || c.getAttribute('data-tag') === activeFilter;
      });
    };

    var render = function () {
      var visible = visibleCards();
      var pages = Math.max(1, Math.ceil(visible.length / PER_PAGE));
      if (currentPage > pages) currentPage = pages;
      var start = (currentPage - 1) * PER_PAGE;
      var pageSet = visible.slice(start, start + PER_PAGE);

      cards.forEach(function (c) {
        c.style.display = pageSet.indexOf(c) !== -1 ? '' : 'none';
      });

      if (pagination) {
        pagination.innerHTML = '';
        if (pages > 1) {
          for (var i = 1; i <= pages; i++) {
            (function (page) {
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.textContent = String(page);
              btn.className =
                'flex items-center justify-center size-9 text-sm rounded cursor-pointer ' +
                (page === currentPage
                  ? 'primary-button text-primary-cta-text'
                  : 'card hover:opacity-75 transition-opacity');
              btn.addEventListener('click', function () {
                currentPage = page;
                render();
                grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
              pagination.appendChild(btn);
            })(i);
          }
        }
      }
    };

    if (filterWrap) {
      filterWrap.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeFilter = btn.getAttribute('data-filter') || 'all';
          currentPage = 1;
          filterWrap.querySelectorAll('.filter-btn').forEach(function (b) {
            b.classList.remove('active-filter', 'primary-button', 'text-primary-cta-text');
            b.classList.add('card');
          });
          btn.classList.add('active-filter', 'primary-button', 'text-primary-cta-text');
          btn.classList.remove('card');
          render();
        });
      });
      var initial = filterWrap.querySelector('.active-filter');
      if (initial) {
        initial.classList.add('primary-button', 'text-primary-cta-text');
        initial.classList.remove('card');
      }
    }

    render();
  }

  /* ---------- Contact form (client-side only) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('cf-status');
      var name = document.getElementById('cf-name');
      var email = document.getElementById('cf-email');
      var message = document.getElementById('cf-message');
      if (!name || !email || !message || !status) return;

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!name.value.trim() || !emailOk || !message.value.trim()) {
        status.textContent = 'Please fill in all fields with a valid email address.';
        return;
      }
      status.textContent =
        'Thank you! Your message has been recorded. For urgent matters, email editor@polkadots.blog directly.';
      form.reset();
    });
  }
})();
