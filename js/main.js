/* ============================================================
   main.js — Лига экспертов Потенциал
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── AOS Init ─────────────────────────────────────────────
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true, offset: 60 });
  }

  // ── Swiper: Reviews ──────────────────────────────────────
  if (typeof Swiper !== 'undefined') {
    new Swiper('.reviews-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        640:  { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }

  // ── Header: scroll effect ─────────────────────────────────
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // ── Mobile menu ───────────────────────────────────────────
  var burger = document.getElementById('burger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ── Smooth scroll for anchors ─────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 72;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  // ── Animated counters ────────────────────────────────────
  function animateCounter(el) {
    var target = parseInt(el.dataset.target, 10);
    var duration = 1800;
    var start = performance.now();

    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll('.counter');
  if (counters.length && 'IntersectionObserver' in window) {
    var counterObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (c) { counterObs.observe(c); });
  } else {
    // Fallback: set final values immediately
    counters.forEach(function (c) {
      c.textContent = c.dataset.target;
    });
  }

  // ── FAQ Accordion ─────────────────────────────────────────
  document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {
      var item = this.closest('.faq-item');
      var isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
      });

      // Open clicked (unless it was already open)
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Floating CTA visibility ───────────────────────────────
  var scrollCta = document.getElementById('scrollCta');
  var heroSection = document.getElementById('hero');

  if (scrollCta && heroSection) {
    window.addEventListener('scroll', function () {
      var heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      if (window.scrollY > heroBottom - 200) {
        scrollCta.classList.add('visible');
      } else {
        scrollCta.classList.remove('visible');
      }
    }, { passive: true });
  }

  // ── Phone mask (simple) ───────────────────────────────────
  var phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var val = this.value.replace(/\D/g, '');
      if (val.startsWith('8')) val = '7' + val.slice(1);
      if (!val.startsWith('7') && val.length > 0) val = '7' + val;
      var parts = val.match(/^(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
      if (!parts) return;
      var formatted = '';
      if (parts[1]) formatted = '+' + parts[1];
      if (parts[2]) formatted += ' (' + parts[2];
      if (parts[2] && parts[2].length === 3) formatted += ')';
      if (parts[3]) formatted += ' ' + parts[3];
      if (parts[4]) formatted += '-' + parts[4];
      if (parts[5]) formatted += '-' + parts[5];
      this.value = formatted;
    });
  }

  // ── Form: show success toast (FormSubmit redirects by default,
  //    but we catch the submit event for UX feedback) ──────────
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function () {
      var btn = form.querySelector('.form-submit');
      if (btn) {
        btn.textContent = 'Отправляем...';
        btn.disabled = true;
      }
    });
  }

});
