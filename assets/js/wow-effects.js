/* ============================================================
   WOW EFFECTS — script condiviso per index.html / giochi.html / blog.html
   - Canvas particelle leggero (max ~80, pausa quando tab nascosto)
   - Scroll reveal via IntersectionObserver (funziona anche su card
     iniettate dinamicamente, es. carousel/griglie filtrate)
   - Tilt 3D on hover via event delegation (solo mouse, niente touch)
   Rispetta prefers-reduced-motion e non richiede librerie esterne.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var canHover = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  /* ---------------- 1. Particelle di sfondo (canvas 2D) ---------------- */
  function initParticles() {
    var canvas = document.getElementById('wow-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var w, h, particles = [], raf = null;
    var MAX_PARTICLES = 80;
    var MIN_PARTICLES = 40;
    var LINK_DIST = 130;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function countFor() {
      var area = window.innerWidth * window.innerHeight;
      var n = Math.round(area / 16000);
      return Math.max(MIN_PARTICLES, Math.min(MAX_PARTICLES, n));
    }

    function makeParticles() {
      var n = countFor();
      particles = [];
      for (var i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() * 1.4 + 0.6
        });
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(0,255,136,0.55)';
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(0,255,136,0.12)';
      ctx.lineWidth = 1;
      for (var a = 0; a < particles.length; a++) {
        for (var b = a + 1; b < particles.length; b++) {
          var dx = particles[a].x - particles[b].x;
          var dy = particles[a].y - particles[b].y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK_DIST) {
            ctx.globalAlpha = 1 - d / LINK_DIST;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function step() {
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; else if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; else if (p.y > h) p.y = 0;
      }
      drawFrame();
      raf = requestAnimationFrame(step);
    }

    function start() { if (!raf && !reduceMotion) raf = requestAnimationFrame(step); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    resize();
    makeParticles();
    drawFrame();

    if (reduceMotion) return; // frame statico, niente animazione continua

    start();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resize();
        makeParticles();
      }, 200);
    });
  }

  /* ---------------- 2. Scroll reveal (IntersectionObserver) ---------------- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.wow-reveal').forEach(function (el) { el.classList.add('wow-visible'); });
      return;
    }

    if (reduceMotion) {
      document.querySelectorAll('.wow-reveal').forEach(function (el) { el.classList.add('wow-visible'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('wow-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    function observe(root) {
      (root || document).querySelectorAll('.wow-reveal:not(.wow-observed)').forEach(function (el, i) {
        el.classList.add('wow-observed');
        if (!el.style.getPropertyValue('--wow-delay')) {
          el.style.setProperty('--wow-delay', (Math.min(i % 8, 7) * 0.06) + 's');
        }
        io.observe(el);
      });
    }

    observe();

    // Osserva anche le card iniettate dinamicamente (carousel, filtri, ecc.)
    var scheduled = false;
    var mo = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(function () {
        scheduled = false;
        observe();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------------- 3. Tilt 3D on hover (event delegation) ---------------- */
  function initTilt() {
    if (!canHover || reduceMotion) return;

    var current = null;
    var MAX_ROT = 9;
    var rafScheduled = false;
    var lastEvent = null;

    function apply(el, e) {
      var rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var px = (e.clientX - rect.left) / rect.width;
      var py = (e.clientY - rect.top) / rect.height;
      px = Math.min(1, Math.max(0, px));
      py = Math.min(1, Math.max(0, py));
      var rx = (0.5 - py) * MAX_ROT;
      var ry = (px - 0.5) * MAX_ROT;
      el.classList.add('wow-tilting');
      el.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale3d(1.025,1.025,1.025)';
      el.style.boxShadow = '0 22px 40px -14px rgba(0,0,0,.55), ' +
        (ry * 2).toFixed(1) + 'px ' + (-rx * 2).toFixed(1) + 'px 32px rgba(0,255,136,.16)';
    }

    function reset(el) {
      el.classList.remove('wow-tilting');
      el.style.transform = '';
      el.style.boxShadow = '';
    }

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      lastEvent = e;
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(function () {
        rafScheduled = false;
        if (!lastEvent) return;
        var ev = lastEvent;
        var el = ev.target && ev.target.closest ? ev.target.closest('.wow-tilt') : null;
        if (el !== current) {
          if (current) reset(current);
          current = el;
        }
        if (el) apply(el, ev);
      });
    }, { passive: true });

    // pointerleave non fa bubbling, ma con capture raggiungiamo comunque il target esatto.
    document.addEventListener('pointerleave', function (e) {
      if (current && e.target === current) {
        reset(current);
        current = null;
      }
    }, true);

    window.addEventListener('blur', function () {
      if (current) { reset(current); current = null; }
    });
  }

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    initParticles();
    initReveal();
    initTilt();
  });
})();
