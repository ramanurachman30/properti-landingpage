(function () {
  // 0a. Mobile Navigation Drawer Toggle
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

  // 0b. Project Catalog Data (for ?project=<slug> navigation from index.html)
  const PROJECTS = {
    'kebayoran-kitchen': {
      title: 'Kebayoran Residence \u2014 Warm Oak Kitchen',
      shortTitle: 'Kebayoran Residence',
      location: 'Kebayoran Baru \u00B7 South Jakarta',
      category: 'Interior Commission \u00B7 Completed 2026',
      isProperty: false,
      narrative: 'Designed around quiet morning rituals, this Kebayoran Baru kitchen pairs hand-fluted Indonesian white oak cabinetry with a monolithic honed Roman travertine island. Concealed pocket doors tuck away working appliances, allowing warm daylight from the adjacent courtyard to wash uninterrupted across limewash plaster walls.',
      area: '42 m\u00B2 (Kitchen & Dry Pantry)',
      materials: 'Fluted Solid White Oak, Honed Roman Travertine, Brushed Bronze',
      timeline: '8 Weeks (Fabrication & On-site Joinery)',
      lighting: '2700K Recessed Cove LEDs, Blum Legrabox Matte Charcoal',
      priceLabel: 'Estimated Package Price',
      priceText: 'IDR 265.0M',
      priceMillions: 265,
      priceNote: 'Turnkey architectural design, custom solid oak millwork, travertine slab, and installation.',
      photos: [
        'images/detail-kitchen-main.jpg',
        'images/detail-kitchen-pantry.jpg',
        'images/detail-kitchen-joinery.jpg'
      ],
      arPhoto: 'images/detail-kitchen-joinery.jpg'
    },
    'rumah-teduh': {
      title: 'Rumah Teduh Pavilion \u2014 Teak & Limewash',
      shortTitle: 'Rumah Teduh Pavilion',
      location: 'Kemang \u00B7 South Jakarta',
      category: 'Interior Commission \u00B7 Completed 2026',
      isProperty: false,
      narrative: 'A 185 m\u00B2 full-home sanctuary in Kemang defined by rhythmic Indonesian teak ceiling slats, sheer ivory linen drapes, and hand-troweled limewash walls that soften Jakarta\u2019s afternoon sun.',
      area: '185 m\u00B2 (Full-Home Interior)',
      materials: 'Kiln-Dried Teak Slats, Limewash Plaster, Honed Travertine, Natural Linen',
      timeline: '12 Weeks (Design & Full Renovation)',
      lighting: '2700K Warm Architectural Spots, Concealed Curtain Pelmet Lighting',
      priceLabel: 'Estimated Package Price',
      priceText: 'IDR 480.0M',
      priceMillions: 480,
      priceNote: 'Includes architectural design, custom teak joinery, limewash finishes, and site supervision.',
      photos: [
        'images/interior-rumah-teduh.jpg',
        'images/detail-kitchen-pantry.jpg',
        'images/detail-kitchen-joinery.jpg'
      ],
      arPhoto: 'images/detail-kitchen-joinery.jpg'
    },
    'travertine-loft': {
      title: 'The Travertine Loft \u2014 Senopati',
      shortTitle: 'The Travertine Loft',
      location: 'Senopati \u00B7 South Jakarta',
      category: 'Interior Commission \u00B7 Completed 2026',
      isProperty: false,
      narrative: 'An intimate 110 m\u00B2 urban residence anchored by a monolithic honed Roman travertine island, fluted oak millwork, and quiet architectural detailing tailored for effortless city living.',
      area: '110 m\u00B2 (Urban Residence)',
      materials: 'Honed Roman Travertine, Fluted White Oak, Brushed Bronze Hardware',
      timeline: '10 Weeks (Fabrication & Fit-Out)',
      lighting: '2700K Recessed Linear Cove LEDs, Dim-to-Warm Pendant Fixtures',
      priceLabel: 'Estimated Package Price',
      priceText: 'IDR 320.0M',
      priceMillions: 320,
      priceNote: 'Turnkey apartment interior design, custom stonework, millwork, and acoustic detailing.',
      photos: [
        'images/interior-travertine-loft.jpg',
        'images/detail-kitchen-main.jpg',
        'images/detail-kitchen-joinery.jpg'
      ],
      arPhoto: 'images/detail-kitchen-joinery.jpg'
    },
    'kayu-manis': {
      title: 'Kayu Manis Suite \u2014 Private Primary Wing',
      shortTitle: 'Kayu Manis Suite',
      location: 'Cilandak \u00B7 South Jakarta',
      category: 'Interior Commission \u00B7 Completed 2026',
      isProperty: false,
      narrative: 'A calm 72 m\u00B2 primary bedroom suite pairing warm solid oak wall paneling, upholstered boucl\u00E9 headboard joinery, and brass reading sconces framed by filtered garden light.',
      area: '72 m\u00B2 (Primary Suite & Dressing)',
      materials: 'Solid White Oak Paneling, Tactile Boucl\u00E9 Linen, Brushed Brass',
      timeline: '6 Weeks (Bespoke Joinery & Installation)',
      lighting: '2700K Indirect Headboard Wash, Dimmable Brass Wall Sconces',
      priceLabel: 'Estimated Package Price',
      priceText: 'IDR 215.0M',
      priceMillions: 215,
      priceNote: 'Complete suite redesign including bespoke bedframe, wardrobe millwork, and soft furnishings.',
      photos: [
        'images/interior-kayu-manis.jpg',
        'images/hero-living.jpg',
        'images/detail-kitchen-joinery.jpg'
      ],
      arPhoto: 'images/detail-kitchen-joinery.jpg'
    },
    'surya-townhouse': {
      title: 'Surya Townhouse IV \u2014 Dharmawangsa',
      shortTitle: 'Surya Townhouse IV',
      location: 'Dharmawangsa \u00B7 South Jakarta',
      category: 'Boutique Property \u00B7 Ready to Inhabit',
      isProperty: true,
      narrative: 'A 320 m\u00B2 turnkey boutique townhouse clad in honed travertine stone and vertical Indonesian teak louvers, crafted around a private sunlit courtyard in the heart of Dharmawangsa.',
      area: '320 m\u00B2 Building / 210 m\u00B2 Land',
      materials: 'Travertine Facade Cladding, Solid Teak Louvers, Honed Limestone Floors',
      timeline: 'Ready for Handover (SHM / Freehold)',
      lighting: 'Full Architectural Landscape & Interior Dimming System',
      priceLabel: 'Property Offering Price',
      priceText: 'IDR 6.8B',
      priceMillions: 6800,
      priceNote: 'Turnkey freehold residence including bespoke kitchen millwork, courtyard landscape, and smart lighting.',
      photos: [
        'images/property-surya-townhouse.jpg',
        'images/hero-living.jpg',
        'images/detail-kitchen-main.jpg'
      ],
      arPhoto: 'images/detail-kitchen-main.jpg'
    },
    'taman-hening': {
      title: 'Taman Hening Villa \u2014 Pondok Indah',
      shortTitle: 'Taman Hening Villa',
      location: 'Pondok Indah \u00B7 South Jakarta',
      category: 'Boutique Property \u00B7 Ready to Inhabit',
      isProperty: true,
      narrative: 'A 410 m\u00B2 architectural courtyard villa featuring expansive travertine terraces, a serene dark-stone reflection pond, and seamless indoor-outdoor tropical pavilions.',
      area: '410 m\u00B2 Building / 340 m\u00B2 Land',
      materials: 'Honed Travertine Terrace, Bangkirai Timber Soffits, Black Andesite Pond',
      timeline: 'Ready for Handover (SHM / Freehold)',
      lighting: '2700K Underwater & Courtyard Architectural Illumination',
      priceLabel: 'Property Offering Price',
      priceText: 'IDR 8.4B',
      priceMillions: 8400,
      priceNote: 'Freehold architectural residence with curated built-in cabinetry, reflection pool, and tropical garden.',
      photos: [
        'images/property-taman-hening.jpg',
        'images/renovation-after.jpg',
        'images/detail-kitchen-pantry.jpg'
      ],
      arPhoto: 'images/detail-kitchen-pantry.jpg'
    },
    'karya-sky': {
      title: 'Karya Sky Residence \u2014 Antasari',
      shortTitle: 'Karya Sky Residence',
      location: 'Antasari \u00B7 South Jakarta',
      category: 'Boutique Property \u00B7 Ready to Inhabit',
      isProperty: true,
      narrative: 'A sunlit 215 m\u00B2 double-height sky penthouse framed by tall timber-cased windows, honed travertine flooring, and bespoke Atelier Ruang furnishings overlooking South Jakarta.',
      area: '215 m\u00B2 (Double-Height Penthouse)',
      materials: 'Honed Travertine Slabs, Solid Oak Window Casings, Belgian Linen',
      timeline: 'Ready for Handover (Strata Title)',
      lighting: 'Motorized Daylight Sheers & Architectural Track Dimming',
      priceLabel: 'Property Offering Price',
      priceText: 'IDR 4.5B',
      priceMillions: 4500,
      priceNote: 'Move-in ready sky residence including complete custom millwork and curated designer furnishings.',
      photos: [
        'images/property-karya-sky.jpg',
        'images/hero-living.jpg',
        'images/detail-kitchen-main.jpg'
      ],
      arPhoto: 'images/detail-kitchen-main.jpg'
    }
  };

  const urlParams = new URLSearchParams(window.location.search);
  const projectKey = urlParams.get('project');
  const activeProject = PROJECTS[projectKey] || PROJECTS['kebayoran-kitchen'];

  function hydrateProject(project) {
    document.title = project.title + ' | Atelier Ruang';

    const setText = function (id, text) {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('project-location', project.location);
    setText('project-category', project.category);
    setText('project-title', project.title);
    setText('project-narrative', project.narrative);
    setText('spec-area', project.area);
    setText('spec-materials', project.materials);
    setText('spec-timeline', project.timeline);
    setText('spec-lighting', project.lighting);
    setText('price-label', project.priceLabel);
    setText('project-price', project.priceText);
    setText('project-price-note', project.priceNote);

    const priceEl = document.getElementById('project-price');
    if (priceEl && window.AtelierScrollAnim) {
      const isBillion = project.priceMillions >= 1000;
      const numericTarget = isBillion ? Number((project.priceMillions / 1000).toFixed(1)) : project.priceMillions;
      window.AtelierScrollAnim.setCounterTarget(priceEl, numericTarget, {
        prefix: 'IDR ',
        suffix: isBillion ? 'B' : 'M',
        decimals: 1
      });
    }
    setText('consult-modal-title', project.shortTitle);
    setText(
      'consult-modal-desc',
      'Share your WhatsApp number to receive the full ' + project.shortTitle + ' CAD floor plan and material sample schedule.'
    );

    const backLink = document.getElementById('back-to-catalog');
    if (backLink) {
      backLink.href = project.isProperty ? 'index.html?tab=properties#catalog' : 'index.html#catalog';
    }

    const mainImg = document.getElementById('stage-main-image');
    if (mainImg && project.photos[0]) {
      mainImg.src = project.photos[0];
      mainImg.alt = project.title;
    }

    project.photos.forEach(function (src, index) {
      const thumb = document.getElementById('thumb-img-' + index);
      if (thumb) thumb.src = src;
    });
  }

  hydrateProject(activeProject);

  // 1. 3D Stage Orbit, Zoom & Mode Switcher
  let currentPan = 0;
  let currentZoom = 1;
  let currentStageMode = 'tour';
  let stage3dViewer = null;
  let activeModelId = urlParams.get('model') || 'bench';

  const stageImg = document.getElementById('stage-main-image');
  const stage3dContainer = document.getElementById('stage-3d-viewer');
  const arInfoCard = document.getElementById('ar-info-card');
  const arModelName = document.getElementById('ar-model-name');
  const arModelMeta = document.getElementById('ar-model-meta');
  const arAngleReadout = document.getElementById('ar-angle-readout');
  const TOUR_STAGE_SRC = activeProject.photos[0];

  function updateModelButtons(selectedId) {
    document.querySelectorAll('[data-3d-model]').forEach(function (btn) {
      const isSelected = btn.getAttribute('data-3d-model') === selectedId;
      btn.classList.toggle('bg-light-primary', isSelected);
      btn.classList.toggle('text-light-on-primary', isSelected);
      btn.classList.toggle('text-light-on-surface-variant', !isSelected);
    });
  }

  function ensureStage3DViewer() {
    if (stage3dViewer || !stage3dContainer || typeof window.Atelier3DViewer !== 'function') {
      return;
    }
    stage3dViewer = new window.Atelier3DViewer(stage3dContainer, {
      initialModel: activeModelId,
      autoRotate: true,
      onModelChange: function (meta) {
        if (arModelName) arModelName.textContent = meta.name;
        if (arModelMeta) arModelMeta.textContent = meta.subtitle + ' \u00B7 ' + meta.dimensions;
        updateModelButtons(meta.id);
      },
      onAngleUpdate: function (az, el) {
        if (arAngleReadout) {
          const sign = el >= 0 ? '+' : '';
          arAngleReadout.textContent = 'AZ ' + az + '\u00B0 \u00B7 EL ' + sign + el + '\u00B0 \u00B7 Scroll to zoom';
        }
      }
    });
  }

  function applyTransform() {
    if (!stageImg) return;
    stageImg.style.transform = 'scale(' + currentZoom + ') translateX(' + currentPan + 'px)';
  }

  function panStage(delta) {
    if (currentStageMode === 'ar' && stage3dViewer) {
      stage3dViewer.rotateBy((delta / 18) * 0.42);
      return;
    }
    currentPan = Math.max(-48, Math.min(48, currentPan + delta));
    if (currentZoom === 1) currentZoom = 1.08;
    applyTransform();
  }

  function zoomStage(delta) {
    if (currentStageMode === 'ar' && stage3dViewer) {
      stage3dViewer.zoomBy(delta > 0 ? -0.35 : 0.35);
      return;
    }
    currentZoom = Math.max(1, Math.min(1.45, Number((currentZoom + delta).toFixed(2))));
    applyTransform();
  }

  function resetStage() {
    if (currentStageMode === 'ar' && stage3dViewer) {
      stage3dViewer.resetView();
      return;
    }
    currentPan = 0;
    currentZoom = 1;
    applyTransform();
  }

  function setPhoto(src) {
    if (!stageImg || !src) return;
    stageImg.src = src;
    resetStage();
  }

  function setStageMode(mode) {
    currentStageMode = mode;
    const btns = {
      photos: document.getElementById('mode-photos'),
      tour: document.getElementById('mode-tour'),
      ar: document.getElementById('mode-ar')
    };

    Object.keys(btns).forEach(function (key) {
      const btn = btns[key];
      if (!btn) return;
      const active = key === mode;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.classList.toggle('bg-light-on-surface', active);
      btn.classList.toggle('text-light-surface', active);
      btn.classList.toggle('text-light-on-surface-variant', !active);
    });

    const hotspots = document.getElementById('room-hotspots');
    const callout = document.getElementById('hotspot-callout');
    const orbit = document.getElementById('orbit-controls');
    const strip = document.getElementById('photos-strip');
    const arBanner = document.getElementById('ar-banner');

    if (mode === 'photos') {
      if (stage3dContainer) stage3dContainer.classList.add('hidden');
      if (stageImg) stageImg.classList.remove('hidden');
      if (arInfoCard) {
        arInfoCard.classList.add('hidden');
        arInfoCard.classList.remove('flex');
      }
      hotspots.classList.add('hidden');
      callout.classList.add('hidden');
      orbit.classList.add('hidden');
      arBanner.classList.add('hidden');
      arBanner.classList.remove('flex');
      strip.classList.remove('hidden');
      strip.classList.add('flex');
    } else if (mode === 'tour') {
      if (stage3dContainer) stage3dContainer.classList.add('hidden');
      if (stageImg) {
        stageImg.classList.remove('hidden');
        stageImg.src = TOUR_STAGE_SRC;
      }
      if (arInfoCard) {
        arInfoCard.classList.add('hidden');
        arInfoCard.classList.remove('flex');
      }
      hotspots.classList.remove('hidden');
      callout.classList.remove('hidden');
      orbit.classList.remove('hidden');
      strip.classList.add('hidden');
      strip.classList.remove('flex');
      arBanner.classList.add('hidden');
      arBanner.classList.remove('flex');
      resetStage();
    } else {
      if (stageImg) stageImg.classList.add('hidden');
      if (stage3dContainer) stage3dContainer.classList.remove('hidden');
      if (arInfoCard) {
        arInfoCard.classList.remove('hidden');
        arInfoCard.classList.add('flex');
      }
      hotspots.classList.add('hidden');
      callout.classList.add('hidden');
      orbit.classList.remove('hidden');
      strip.classList.add('hidden');
      strip.classList.remove('flex');
      arBanner.classList.remove('hidden');
      arBanner.classList.add('flex');
      ensureStage3DViewer();
      if (stage3dViewer) {
        window.requestAnimationFrame(function () {
          stage3dViewer.resize();
          stage3dViewer.resetView();
        });
      }
    }
  }

  document.querySelectorAll('[data-3d-model]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeModelId = btn.getAttribute('data-3d-model') || 'bench';
      ensureStage3DViewer();
      if (stage3dViewer) {
        stage3dViewer.setModel(activeModelId);
      }
    });
  });

  if (urlParams.get('view') === '3d') {
    setStageMode('ar');
  }

  document.querySelectorAll('[data-stage-pan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      panStage(Number(btn.dataset.stagePan));
    });
  });

  document.querySelectorAll('[data-stage-zoom]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      zoomStage(Number(btn.dataset.stageZoom));
    });
  });

  const resetBtn = document.querySelector('[data-stage-reset]');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetStage);
  }

  const photoThumbs = document.querySelectorAll('[data-photo-thumb]');
  photoThumbs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const thumbImg = btn.querySelector('img');
      if (thumbImg) {
        setPhoto(thumbImg.src);
      }
      photoThumbs.forEach(function (other) {
        const isCurrent = other === btn;
        other.classList.toggle('border-light-on-surface', isCurrent);
        other.classList.toggle('border-light-outline-variant', !isCurrent);
      });
    });
  });

  document.querySelectorAll('[data-stage-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setStageMode(btn.dataset.stageMode);
    });
  });

  // 2. Room Hotspots Data
  const hotspotData = [
    {
      tag: 'Material Pin \u00B7 Island',
      title: 'Honed Roman Travertine',
      desc: 'Unfilled 30mm monolithic slab with mitered waterfall edge.'
    },
    {
      tag: 'Material Pin \u00B7 Millwork',
      title: 'Fluted Solid White Oak',
      desc: 'Kiln-dried Indonesian oak finished in matte natural oil.'
    },
    {
      tag: 'Material Pin \u00B7 Fixtures',
      title: 'Brushed Bronze Tapware',
      desc: 'Unlacquered architectural bronze that develops a warm patina.'
    }
  ];

  function selectHotspot(idx) {
    const item = hotspotData[idx];
    if (!item) return;
    document.getElementById('hotspot-tag').textContent = item.tag;
    document.getElementById('hotspot-title').textContent = item.title;
    document.getElementById('hotspot-desc').textContent = item.desc;
  }

  document.querySelectorAll('[data-hotspot]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectHotspot(Number(btn.dataset.hotspot));
    });
  });

  // 3. Interactive 2D Floor Plan Blueprint Zones
  const blueprintZones = [
    {
      tag: 'Zone A \u00B7 Central Anchor',
      title: 'Monolithic Travertine Island (3.2m \u00D7 1.1m)',
      desc: 'Seats four comfortably with an integrated bronze prep sink and concealed induction zone.',
      dim: '14.2 m\u00B2 Zone'
    },
    {
      tag: 'Zone B \u00B7 Storage Wall',
      title: 'Fluted Oak Tall Cabinetry & Pocket Doors',
      desc: 'Full-height 2.8m joinery housing integrated refrigeration, ovens, and coffee station.',
      dim: '11.8 m\u00B2 Zone'
    },
    {
      tag: 'Zone C \u00B7 Service Core',
      title: 'Enclosed Dry Pantry & Prep Scullery',
      desc: 'Acoustic sliding timber screen separating heavy cooking and dishwashing.',
      dim: '9.5 m\u00B2 Zone'
    },
    {
      tag: 'Zone D \u00B7 Daylight Axis',
      title: 'Courtyard Glass Threshold',
      desc: 'Slender steel-framed pivot doors inviting morning cross-ventilation from the garden.',
      dim: '6.5 m\u00B2 Zone'
    }
  ];

  function selectBlueprintZone(idx) {
    const zone = blueprintZones[idx];
    if (!zone) return;
    document.getElementById('bp-zone-tag').textContent = zone.tag;
    document.getElementById('bp-zone-title').textContent = zone.title;
    document.getElementById('bp-zone-desc').textContent = zone.desc;
    const bpDimEl = document.getElementById('bp-zone-dim');
    if (bpDimEl) {
      bpDimEl.textContent = zone.dim;
      const parsedDim = parseFloat(zone.dim);
      if (window.AtelierScrollAnim && Number.isFinite(parsedDim)) {
        window.AtelierScrollAnim.setCounterTarget(bpDimEl, parsedDim, {
          prefix: '',
          suffix: ' m\u00B2 Zone',
          decimals: 1,
          animateNow: true
        });
      }
    }

    document.querySelectorAll('.bp-pin').forEach(function (btn, i) {
      const active = i === idx;
      btn.classList.toggle('bg-light-primary', active);
      btn.classList.toggle('text-light-on-primary', active);
      btn.classList.toggle('border-light-surface', active);
      btn.classList.toggle('bg-light-surface', !active);
      btn.classList.toggle('text-light-on-surface', !active);
      btn.classList.toggle('border-light-on-surface', !active);
    });
  }

  document.querySelectorAll('[data-bp-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectBlueprintZone(Number(btn.dataset.bpBtn));
    });
  });

  // 4. Mini KPR Simulator
  const tenorSlider = document.getElementById('mini-tenor-slider');
  const tenorLabel = document.getElementById('mini-tenor-label');
  const kprValue = document.getElementById('mini-kpr-value');
  const packageMillions = activeProject.priceMillions;

  function updateMiniKPR(fromUserInput) {
    if (!tenorSlider || !tenorLabel || !kprValue) return;
    const years = Number(tenorSlider.value);
    const monthlyRate = 0.075 / 12;
    const months = years * 12;
    const factor = (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const monthly = packageMillions * factor;

    tenorLabel.textContent = years + ' Years';
    kprValue.textContent = 'IDR ' + monthly.toFixed(1) + 'M / mo';

    if (window.AtelierScrollAnim) {
      if (fromUserInput) {
        window.AtelierScrollAnim.lockCounter(kprValue);
      } else {
        window.AtelierScrollAnim.setCounterTarget(kprValue, Number(monthly.toFixed(1)), {
          prefix: 'IDR ',
          suffix: 'M / mo',
          decimals: 1
        });
      }
    }
  }

  if (tenorSlider) {
    tenorSlider.addEventListener('input', function () {
      updateMiniKPR(true);
    });
    updateMiniKPR(false);
  }

  // 5. WhatsApp Consult Modal
  const consultModal = document.getElementById('consult-modal');
  const consultForm = document.getElementById('consult-form');

  function openConsultModal() {
    if (!consultModal) return;
    consultModal.classList.remove('hidden');
    consultModal.classList.add('flex');
  }

  function closeConsultModal() {
    if (!consultModal) return;
    consultModal.classList.add('hidden');
    consultModal.classList.remove('flex');
  }

  document.querySelectorAll('[data-open-consult-modal]').forEach(function (btn) {
    btn.addEventListener('click', openConsultModal);
  });

  document.querySelectorAll('[data-close-consult-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeConsultModal);
  });

  if (consultModal) {
    consultModal.addEventListener('click', function (e) {
      if (e.target === consultModal) closeConsultModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && consultModal && !consultModal.classList.contains('hidden')) {
      closeConsultModal();
    }
  });

  if (consultForm) {
    consultForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const status = document.getElementById('consult-status');
      if (status) {
        status.classList.remove('hidden');
      }
    });
  }
})();
