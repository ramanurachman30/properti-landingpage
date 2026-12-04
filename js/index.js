(function () {
  // 0. Mobile Navigation Drawer Toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuIcon = document.getElementById('mobile-menu-icon');

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenu || !mobileMenuToggle) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    mobileMenuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (mobileMenuIcon) {
      mobileMenuIcon.textContent = isOpen ? 'close' : 'menu';
    }
  }

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function () {
      setMobileMenuOpen(mobileMenu.classList.contains('hidden'));
    });

    document.querySelectorAll('[data-mobile-nav-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });
  }

  // 1. Catalog Split Tabs
  const tabs = document.querySelectorAll('.catalog-tab');
  const panels = {
    'tab-interior': document.getElementById('panel-interior'),
    'tab-properties': document.getElementById('panel-properties')
  };

  function activateTab(selectedTab) {
    tabs.forEach(function (tab) {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      tab.classList.toggle('border-light-primary', isSelected);
      tab.classList.toggle('text-light-on-surface', isSelected);
      tab.classList.toggle('border-transparent', !isSelected);
      tab.classList.toggle('text-light-on-surface-variant', !isSelected);

      const panel = panels[tab.id];
      if (panel) {
        if (isSelected) {
          panel.removeAttribute('hidden');
          if (window.AtelierScrollAnim) {
            window.AtelierScrollAnim.replayWithin(panel);
          }
        } else {
          panel.setAttribute('hidden', '');
        }
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateTab(tab);
    });
  });

  document.querySelectorAll('[data-nav-tab="properties"]').forEach(function (propNavLink) {
    propNavLink.addEventListener('click', function () {
      const propTab = document.getElementById('tab-properties');
      if (propTab) activateTab(propTab);
    });
  });

  // Activate Properties tab when navigated via ?tab=properties
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('tab') === 'properties') {
    const propTab = document.getElementById('tab-properties');
    if (propTab) activateTab(propTab);
  }

  // 2. Interactive Cost & KPR Estimator
  const areaSlider = document.getElementById('area-slider');
  const tierSlider = document.getElementById('tier-slider');
  const areaValue = document.getElementById('area-value');
  const tierValue = document.getElementById('tier-value');
  const totalEstimate = document.getElementById('total-estimate');
  const tierDescription = document.getElementById('tier-description');
  const designFee = document.getElementById('design-fee');
  const buildFee = document.getElementById('build-fee');
  const kprMonthly = document.getElementById('kpr-monthly');

  const tiers = {
    1: {
      name: 'HPL Architectural',
      ratePerSqm: 3.8,
      desc: 'Includes architectural design, high-pressure laminate millwork, and site supervision.'
    },
    2: {
      name: 'Duco Matte',
      ratePerSqm: 5.0,
      desc: 'Includes architectural design, custom Duco cabinetry, and site supervision.'
    },
    3: {
      name: 'Solid Wood & Stone',
      ratePerSqm: 7.2,
      desc: 'Includes architectural design, solid teak joinery, honed travertine, and supervision.'
    }
  };

  function updateEstimator(fromUserInput) {
    if (!areaSlider || !tierSlider) return;
    const sqm = Number(areaSlider.value);
    const tier = tiers[Number(tierSlider.value)];
    const buildMillions = sqm * tier.ratePerSqm;
    const designMillions = sqm * 0.5;
    const totalMillions = buildMillions + designMillions;

    // Indicative KPR 10-year @ 7.5% p.a. (~0.01187 factor per month)
    const monthlyMillions = totalMillions * 0.01187;

    if (fromUserInput && window.AtelierScrollAnim) {
      [areaValue, designFee, buildFee, totalEstimate, kprMonthly].forEach(function (el) {
        window.AtelierScrollAnim.lockCounter(el);
      });
    }

    areaValue.textContent = sqm + ' m\u00B2';
    tierValue.textContent = tier.name;
    tierDescription.textContent = tier.desc;
    designFee.textContent = 'IDR ' + designMillions.toFixed(1) + 'M';
    buildFee.textContent = 'IDR ' + buildMillions.toFixed(1) + 'M';
    totalEstimate.textContent = 'IDR ' + totalMillions.toFixed(1) + 'M';
    kprMonthly.textContent = 'IDR ' + monthlyMillions.toFixed(1) + 'M / mo';
  }

  if (areaSlider && tierSlider) {
    areaSlider.addEventListener('input', function () {
      updateEstimator(true);
    });
    tierSlider.addEventListener('input', function () {
      updateEstimator(true);
    });
    updateEstimator(false);
  }

  // 3. Before & After Comparison Slider
  const container = document.getElementById('compare-container');
  const beforeLayer = document.getElementById('before-layer');
  const beforeImg = document.getElementById('before-img');
  const divider = document.getElementById('compare-divider');
  const range = document.getElementById('compare-range');

  function syncWidth() {
    if (container && beforeImg) {
      beforeImg.style.width = container.offsetWidth + 'px';
    }
  }

  function updateCompare(val) {
    if (!beforeLayer || !divider) return;
    beforeLayer.style.width = val + '%';
    divider.style.left = val + '%';
  }

  if (range) {
    range.addEventListener('input', function () {
      updateCompare(range.value);
    });
    window.addEventListener('resize', syncWidth);
    syncWidth();
  }

  // 4. WhatsApp Lead Capture Feedback
  const whatsappForm = document.getElementById('whatsapp-form');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = document.getElementById('whatsapp-feedback');
      if (feedback) {
        feedback.classList.remove('hidden');
      }
    });
  }

  // 5. 3D Tour Preview Modal with Interactive Three.js Model Viewer
  const tourModal = document.getElementById('tour-modal');
  const tourModalTitle = document.getElementById('tour-modal-title');
  const tourModalDesc = document.getElementById('tour-modal-desc');
  const tourModalDetailLink = document.getElementById('tour-modal-detail-link');
  const modal3dContainer = document.getElementById('modal-3d-viewer');
  const modal3dName = document.getElementById('modal-3d-name');
  const modal3dAngle = document.getElementById('modal-3d-angle');
  const modal3dMeta = document.getElementById('modal-3d-meta');

  let modal3dViewer = null;
  let currentBaseDetailUrl = 'detail.html';
  let currentModalModel = 'bench';

  function updateModalDetailHref() {
    if (!tourModalDetailLink) return;
    const sep = currentBaseDetailUrl.indexOf('?') === -1 ? '?' : '&';
    tourModalDetailLink.href = currentBaseDetailUrl + sep + 'view=3d&model=' + encodeURIComponent(currentModalModel);
  }

  function updateModal3dButtons(selectedId) {
    document.querySelectorAll('[data-modal-3d-model]').forEach(function (btn) {
      const isSelected = btn.getAttribute('data-modal-3d-model') === selectedId;
      btn.classList.toggle('bg-light-primary', isSelected);
      btn.classList.toggle('text-light-on-primary', isSelected);
      btn.classList.toggle('text-light-on-surface-variant', !isSelected);
    });
  }

  function ensureModal3DViewer() {
    if (modal3dViewer || !modal3dContainer || typeof window.Atelier3DViewer !== 'function') {
      return;
    }
    modal3dViewer = new window.Atelier3DViewer(modal3dContainer, {
      initialModel: currentModalModel,
      autoRotate: true,
      onModelChange: function (meta) {
        if (modal3dName) modal3dName.textContent = meta.name;
        if (modal3dMeta) modal3dMeta.textContent = meta.subtitle + ' \u00B7 ' + meta.dimensions;
        updateModal3dButtons(meta.id);
      },
      onAngleUpdate: function (az, el) {
        if (modal3dAngle) {
          const sign = el >= 0 ? '+' : '';
          modal3dAngle.textContent = 'AZ ' + az + '\u00B0 \u00B7 EL ' + sign + el + '\u00B0 \u00B7 Drag 360\u00B0';
        }
      }
    });
  }

  function openTourModal(title, desc, detailUrl) {
    if (!tourModal) return;
    currentBaseDetailUrl = detailUrl || 'detail.html';
    if (tourModalTitle) tourModalTitle.textContent = title;
    if (tourModalDesc) tourModalDesc.textContent = desc;
    updateModalDetailHref();

    tourModal.classList.remove('hidden');
    tourModal.classList.add('flex');

    ensureModal3DViewer();
    if (modal3dViewer) {
      window.requestAnimationFrame(function () {
        modal3dViewer.resize();
        modal3dViewer.resetView();
      });
    }
  }

  function closeTourModal() {
    if (!tourModal) return;
    tourModal.classList.add('hidden');
    tourModal.classList.remove('flex');
  }

  document.querySelectorAll('[data-tour-title]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openTourModal(btn.dataset.tourTitle, btn.dataset.tourDesc || '', btn.dataset.tourUrl || 'detail.html');
    });
  });

  document.querySelectorAll('[data-close-tour-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeTourModal);
  });

  if (tourModal) {
    tourModal.addEventListener('click', function (e) {
      if (e.target === tourModal) closeTourModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && tourModal && !tourModal.classList.contains('hidden')) {
      closeTourModal();
    }
  });

  document.querySelectorAll('[data-modal-3d-model]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentModalModel = btn.getAttribute('data-modal-3d-model') || 'bench';
      updateModalDetailHref();
      ensureModal3DViewer();
      if (modal3dViewer) {
        modal3dViewer.setModel(currentModalModel);
      }
    });
  });

  document.querySelectorAll('[data-modal-3d-pan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (modal3dViewer) {
        modal3dViewer.rotateBy(Number(btn.getAttribute('data-modal-3d-pan')) * 0.45);
      }
    });
  });

  document.querySelectorAll('[data-modal-3d-zoom]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (modal3dViewer) {
        modal3dViewer.zoomBy(Number(btn.getAttribute('data-modal-3d-zoom')));
      }
    });
  });

  const modal3dResetBtn = document.querySelector('[data-modal-3d-reset]');
  if (modal3dResetBtn) {
    modal3dResetBtn.addEventListener('click', function () {
      if (modal3dViewer) modal3dViewer.resetView();
    });
  }

  // 6. Smooth Scroll Buttons
  document.querySelectorAll('[data-scroll-to]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = document.getElementById(btn.dataset.scrollTo);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
