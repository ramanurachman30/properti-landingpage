(function (global) {
  'use strict';

  const prefersReducedMotion =
    global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Enable progressive enhancement CSS rules only when JS is running
  if (!prefersReducedMotion && document.documentElement) {
    document.documentElement.classList.add('js-scroll-anim');
  }

  // Track active rAF handles per element so rapid re-scrolls or manual input never collide
  const activeCountFrames = new WeakMap();
  const lockedCounters = new WeakSet();

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function formatCountValue(value, decimals, prefix, suffix) {
    const formatted = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
    return (prefix || '') + formatted + (suffix || '');
  }

  function cancelCount(el) {
    const rafId = activeCountFrames.get(el);
    if (rafId) {
      global.cancelAnimationFrame(rafId);
      activeCountFrames.delete(el);
    }
  }

  function animateCounter(el) {
    if (!el || lockedCounters.has(el)) return;
    const rawTarget = el.getAttribute('data-count-to');
    if (rawTarget === null || rawTarget === '') return;

    const target = Number(rawTarget);
    if (!Number.isFinite(target)) return;

    const prefix = el.getAttribute('data-count-prefix') || '';
    const suffix = el.getAttribute('data-count-suffix') || '';
    const decimals = Number(el.getAttribute('data-count-decimals') || 0);
    const duration = Number(el.getAttribute('data-count-duration') || 1100);

    if (prefersReducedMotion) {
      el.textContent = formatCountValue(target, decimals, prefix, suffix);
      return;
    }

    cancelCount(el);

    const startTime = performance.now();
    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutQuart(progress);
      const current = target * eased;
      el.textContent = formatCountValue(current, decimals, prefix, suffix);

      if (progress < 1) {
        activeCountFrames.set(el, global.requestAnimationFrame(tick));
      } else {
        el.textContent = formatCountValue(target, decimals, prefix, suffix);
        activeCountFrames.delete(el);
      }
    }

    activeCountFrames.set(el, global.requestAnimationFrame(tick));
  }

  function resetCounterVisual(el) {
    if (!el || lockedCounters.has(el) || prefersReducedMotion) return;
    cancelCount(el);
    const prefix = el.getAttribute('data-count-prefix') || '';
    const suffix = el.getAttribute('data-count-suffix') || '';
    const decimals = Number(el.getAttribute('data-count-decimals') || 0);
    el.textContent = formatCountValue(0, decimals, prefix, suffix);
  }

  // --- 1. Top Scroll Progress Hairline ---
  function initScrollProgress() {
    if (prefersReducedMotion) return;
    const bar = document.createElement('div');
    bar.className = 'scroll-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let ticking = false;
    function updateProgress() {
      ticking = false;
      const doc = document.documentElement;
      const scrollTop = global.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - global.innerHeight);
      const ratio = Math.max(0, Math.min(1, scrollTop / maxScroll));
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    global.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          global.requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // --- 2. Subtle Parallax for Editorial Images ---
  function initParallax() {
    if (prefersReducedMotion) return;
    const targets = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    if (!targets.length) return;

    let ticking = false;
    function updateParallax() {
      ticking = false;
      const vh = global.innerHeight || 800;
      const isMobile = (global.innerWidth || 1024) < 768;

      targets.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -50 || rect.top > vh + 50) return;
        const speed = Number(el.getAttribute('data-parallax') || 18) * (isMobile ? 0.45 : 1);
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-speed, Math.min(speed, centerOffset * speed * 1.4));
        el.style.transform = 'translate3d(0, ' + shift.toFixed(1) + 'px, 0) scale(1.06)';
      });
    }

    global.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          global.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // --- 3. Architectural SVG Blueprint Line-Draw ---
  function prepareBlueprintSvg(svg) {
    if (!svg || prefersReducedMotion) return;
    const shapes = svg.querySelectorAll('line, rect, path, polyline');
    shapes.forEach(function (shape, idx) {
      let len = 0;
      if (typeof shape.getTotalLength === 'function') {
        try {
          len = shape.getTotalLength();
        } catch (_) {
          len = 600;
        }
      } else {
        len = 600;
      }
      shape.classList.add('bp-stroke');
      shape.dataset.bpLength = String(Math.ceil(len));
      shape.style.strokeDasharray = String(Math.ceil(len));
      shape.style.strokeDashoffset = String(Math.ceil(len));
      shape.style.transitionDelay = Math.min(idx * 45, 520) + 'ms';
    });
  }

  function drawBlueprintSvg(svg, visible) {
    if (!svg || prefersReducedMotion) return;
    const shapes = svg.querySelectorAll('.bp-stroke');
    if (visible) {
      svg.classList.add('is-drawn');
      shapes.forEach(function (shape) {
        shape.style.strokeDashoffset = '0';
      });
    } else {
      svg.classList.remove('is-drawn');
      shapes.forEach(function (shape) {
        shape.style.strokeDashoffset = shape.dataset.bpLength || '600';
      });
    }
  }

  // --- 4. Before & After Gentle Interactive Sweep on Scroll ---
  function initCompareSweep() {
    if (prefersReducedMotion) return;
    const container = document.getElementById('compare-container');
    const range = document.getElementById('compare-range');
    const beforeLayer = document.getElementById('before-layer');
    const divider = document.getElementById('compare-divider');
    if (!container || !range || !beforeLayer || !divider) return;

    let userInteracted = false;
    let sweepRaf = null;

    ['pointerdown', 'touchstart', 'mousedown', 'input'].forEach(function (ev) {
      range.addEventListener(
        ev,
        function () {
          userInteracted = true;
          if (sweepRaf) {
            global.cancelAnimationFrame(sweepRaf);
            sweepRaf = null;
          }
        },
        { passive: true }
      );
    });

    function runSweep() {
      if (userInteracted) return;
      if (sweepRaf) global.cancelAnimationFrame(sweepRaf);

      const duration = 1500;
      const start = performance.now();

      function frame(now) {
        if (userInteracted) return;
        const t = Math.min(1, (now - start) / duration);
        // Smooth sine wave: 50% -> 63% -> 37% -> 50%
        const wave = Math.sin(t * Math.PI * 2) * (1 - t * 0.25) * 14;
        const val = 50 + wave;
        range.value = String(Math.round(val));
        beforeLayer.style.width = val.toFixed(2) + '%';
        divider.style.left = val.toFixed(2) + '%';

        if (t < 1) {
          sweepRaf = global.requestAnimationFrame(frame);
        } else {
          range.value = '50';
          beforeLayer.style.width = '50%';
          divider.style.left = '50%';
          sweepRaf = null;
        }
      }

      sweepRaf = global.requestAnimationFrame(frame);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !userInteracted) {
              runSweep();
            }
          });
        },
        { threshold: 0.45 }
      );
      obs.observe(container);
    }
  }

  // --- 5. Main Scroll Reveal & Counting Observer ---
  function initScrollObservers() {
    const animatedEls = Array.prototype.slice.call(document.querySelectorAll('[data-animate]'));
    const counterEls = Array.prototype.slice.call(document.querySelectorAll('[data-count-to]'));
    const blueprintSvgs = Array.prototype.slice.call(document.querySelectorAll('[data-blueprint-svg]'));

    // Apply per-element stagger delays
    animatedEls.forEach(function (el) {
      const delay = el.getAttribute('data-animate-delay');
      if (delay) {
        el.style.transitionDelay = delay + 'ms';
      }
    });

    blueprintSvgs.forEach(prepareBlueprintSvg);

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      animatedEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      counterEls.forEach(animateCounter);
      blueprintSvgs.forEach(function (svg) {
        drawBlueprintSvg(svg, true);
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      function (entries) {
        const vh = global.innerHeight || 800;
        entries.forEach(function (entry) {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
          } else if (entry.boundingClientRect.top > vh || entry.boundingClientRect.bottom < 0) {
            // Only reset when completely scrolled outside viewport (zero flicker, replays on every scroll)
            el.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    animatedEls.forEach(function (el) {
      revealObserver.observe(el);
    });

    const countObserver = new IntersectionObserver(
      function (entries) {
        const vh = global.innerHeight || 800;
        entries.forEach(function (entry) {
          const el = entry.target;
          if (entry.isIntersecting) {
            animateCounter(el);
          } else if (entry.boundingClientRect.top > vh || entry.boundingClientRect.bottom < 0) {
            resetCounterVisual(el);
          }
        });
      },
      {
        threshold: 0.2
      }
    );

    counterEls.forEach(function (el) {
      countObserver.observe(el);
    });

    if (blueprintSvgs.length) {
      const bpObserver = new IntersectionObserver(
        function (entries) {
          const vh = global.innerHeight || 800;
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              drawBlueprintSvg(entry.target, true);
            } else if (entry.boundingClientRect.top > vh || entry.boundingClientRect.bottom < 0) {
              drawBlueprintSvg(entry.target, false);
            }
          });
        },
        { threshold: 0.25 }
      );
      blueprintSvgs.forEach(function (svg) {
        bpObserver.observe(svg);
      });
    }
  }

  // Public helper API so tab switches & dynamic project hydration integrate cleanly
  const AtelierScrollAnim = {
    replayWithin: function (container) {
      if (!container || prefersReducedMotion) return;
      const items = container.querySelectorAll('[data-animate]');
      items.forEach(function (el) {
        el.classList.remove('is-visible');
      });
      const counters = container.querySelectorAll('[data-count-to]');
      counters.forEach(resetCounterVisual);

      global.requestAnimationFrame(function () {
        global.requestAnimationFrame(function () {
          items.forEach(function (el) {
            el.classList.add('is-visible');
          });
          counters.forEach(animateCounter);
        });
      });
    },
    setCounterTarget: function (el, value, options) {
      if (!el) return;
      const opts = options || {};
      el.setAttribute('data-count-to', String(value));
      if (opts.prefix !== undefined) el.setAttribute('data-count-prefix', opts.prefix);
      if (opts.suffix !== undefined) el.setAttribute('data-count-suffix', opts.suffix);
      if (opts.decimals !== undefined) el.setAttribute('data-count-decimals', String(opts.decimals));
      if (opts.animateNow) {
        animateCounter(el);
      }
    },
    lockCounter: function (el) {
      if (!el) return;
      cancelCount(el);
      lockedCounters.add(el);
    }
  };

  global.AtelierScrollAnim = AtelierScrollAnim;

  function boot() {
    initScrollProgress();
    initScrollObservers();
    initParallax();
    initCompareSweep();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
