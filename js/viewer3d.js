(function (global) {
  'use strict';

  const MODEL_CATALOG = {
    bench: {
      id: 'bench',
      name: 'Teak & Linen Lounge Bench',
      subtitle: 'Solid Indonesian Teak · Bouclé Linen · Roman Travertine',
      dimensions: '180 × 62 × 46 cm',
      defaultTarget: [0, 0.34, 0],
      defaultRadius: 2.95,
      defaultTheta: 0.68,
      defaultPhi: 1.12
    },
    chair: {
      id: 'chair',
      name: 'White Oak Lounge Chair',
      subtitle: 'Kiln-Dried White Oak · Ivory Linen Upholstery',
      dimensions: '76 × 82 × 78 cm',
      defaultTarget: [0, 0.44, 0],
      defaultRadius: 2.45,
      defaultTheta: 0.62,
      defaultPhi: 1.15
    },
    island: {
      id: 'island',
      name: 'Honed Travertine Island',
      subtitle: '30mm Roman Travertine · Fluted Oak · Brushed Bronze',
      dimensions: '320 × 110 × 90 cm',
      defaultTarget: [0, 0.52, 0],
      defaultRadius: 3.65,
      defaultTheta: 0.72,
      defaultPhi: 1.12
    }
  };

  // --- Procedural Canvas Textures (Zero External CORS Dependencies) ---
  function createWoodTextures(baseHex, grainHex, streakHex) {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext('2d');

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, size, size);

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bctx = bumpCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 240; i++) {
      const y = (i / 240) * size;
      const h = 1 + (i % 4);
      ctx.fillStyle = i % 3 === 0 ? grainHex : streakHex;
      ctx.globalAlpha = 0.08 + ((i * 17) % 10) * 0.015;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= size; x += 32) {
        const wave = Math.sin((x / size) * Math.PI * 2 + i * 0.45) * 3.5;
        ctx.lineTo(x, y + wave);
      }
      ctx.lineTo(size, y + h);
      ctx.lineTo(0, y + h);
      ctx.closePath();
      ctx.fill();

      bctx.fillStyle = i % 2 === 0 ? '#969696' : '#6c6c6c';
      bctx.globalAlpha = 0.22;
      bctx.fillRect(0, y, size, 1.5);
    }

    const map = new THREE.CanvasTexture(colorCanvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.encoding = THREE.sRGBEncoding;
    map.anisotropy = 4;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;

    return { map: map, bumpMap: bumpMap };
  }

  function createTravertineTextures() {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, '#E3DACB');
    grad.addColorStop(0.35, '#D7CBB8');
    grad.addColorStop(0.68, '#E6DFD2');
    grad.addColorStop(1, '#D4C7B3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bctx = bumpCanvas.getContext('2d');
    bctx.fillStyle = '#888888';
    bctx.fillRect(0, 0, size, size);

    // Sedimentary travertine bands
    for (let i = 0; i < 110; i++) {
      const y = (i / 110) * size;
      const thickness = 2 + (i % 7);
      ctx.fillStyle = i % 2 === 0 ? '#C7B8A2' : '#EFE9DE';
      ctx.globalAlpha = 0.14 + ((i * 13) % 7) * 0.025;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= size; x += 24) {
        const dy = Math.sin((x / size) * Math.PI * 3 + i * 0.6) * 4;
        ctx.lineTo(x, y + dy);
      }
      ctx.lineTo(size, y + thickness);
      ctx.lineTo(0, y + thickness);
      ctx.closePath();
      ctx.fill();
    }

    // Subtle unfilled travertine pores
    for (let p = 0; p < 420; p++) {
      const px = (p * 97) % size;
      const py = (p * 53) % size;
      const pw = 3 + (p % 14);
      const ph = 1 + (p % 3);
      ctx.fillStyle = '#B8A891';
      ctx.globalAlpha = 0.22;
      ctx.fillRect(px, py, pw, ph);

      bctx.fillStyle = '#484848';
      bctx.globalAlpha = 0.45;
      bctx.fillRect(px, py, pw, ph);
    }

    const map = new THREE.CanvasTexture(colorCanvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.encoding = THREE.sRGBEncoding;
    map.anisotropy = 4;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;

    return { map: map, bumpMap: bumpMap };
  }

  function createLinenTextures() {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#EFECE5';
    ctx.fillRect(0, 0, size, size);

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bctx = bumpCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    for (let i = 0; i < size; i += 4) {
      ctx.fillStyle = i % 8 === 0 ? '#E3DDD2' : '#F8F5EE';
      ctx.globalAlpha = 0.45;
      ctx.fillRect(0, i, size, 1.5);
      ctx.fillRect(i, 0, 1.5, size);

      bctx.fillStyle = i % 8 === 0 ? '#A0A0A0' : '#656565';
      bctx.globalAlpha = 0.35;
      bctx.fillRect(0, i, size, 1.5);
      bctx.fillRect(i, 0, 1.5, size);
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(3, 3);
    map.encoding = THREE.sRGBEncoding;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(3, 3);

    return { map: map, bumpMap: bumpMap };
  }

  function createRoundedBoxGeometry(width, height, depth, radius, bevelSize) {
    const r = Math.min(radius, width * 0.45, depth * 0.45);
    const b = Math.min(bevelSize || r * 0.5, height * 0.4);
    const shape = new THREE.Shape();
    const hw = width / 2 - b;
    const hd = depth / 2 - b;
    const cr = Math.max(0.002, r - b);

    shape.moveTo(-hw + cr, -hd);
    shape.lineTo(hw - cr, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + cr);
    shape.lineTo(hw, hd - cr);
    shape.quadraticCurveTo(hw, hd, hw - cr, hd);
    shape.lineTo(-hw + cr, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - cr);
    shape.lineTo(-hw, -hd + cr);
    shape.quadraticCurveTo(-hw, -hd, -hw + cr, -hd);

    const extrudeDepth = Math.max(0.004, height - b * 2);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: extrudeDepth,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: b,
      bevelThickness: b,
      curveSegments: 10
    });

    geo.rotateX(-Math.PI / 2);
    geo.center();
    return geo;
  }

  function createSharedMaterials() {
    const teakTex = createWoodTextures('#9A6B46', '#724B2C', '#B6855C');
    const oakTex = createWoodTextures('#C4A076', '#9D7950', '#D7B790');
    const travTex = createTravertineTextures();
    const linenTex = createLinenTextures();

    return {
      teak: new THREE.MeshStandardMaterial({
        map: teakTex.map,
        bumpMap: teakTex.bumpMap,
        bumpScale: 0.006,
        roughness: 0.58,
        metalness: 0.04
      }),
      oak: new THREE.MeshStandardMaterial({
        map: oakTex.map,
        bumpMap: oakTex.bumpMap,
        bumpScale: 0.005,
        roughness: 0.62,
        metalness: 0.03
      }),
      travertine: new THREE.MeshStandardMaterial({
        map: travTex.map,
        bumpMap: travTex.bumpMap,
        bumpScale: 0.008,
        roughness: 0.72,
        metalness: 0.02
      }),
      linen: new THREE.MeshStandardMaterial({
        map: linenTex.map,
        bumpMap: linenTex.bumpMap,
        bumpScale: 0.006,
        roughness: 0.92,
        metalness: 0.0
      }),
      linenAccent: new THREE.MeshStandardMaterial({
        color: 0xD9CFC1,
        map: linenTex.map,
        bumpMap: linenTex.bumpMap,
        bumpScale: 0.006,
        roughness: 0.9,
        metalness: 0.0
      }),
      bronze: new THREE.MeshStandardMaterial({
        color: 0x8F6D48,
        roughness: 0.3,
        metalness: 0.82
      }),
      darkBronze: new THREE.MeshStandardMaterial({
        color: 0x3A312A,
        roughness: 0.42,
        metalness: 0.65
      }),
      terracotta: new THREE.MeshStandardMaterial({
        color: 0xA65E46,
        roughness: 0.78,
        metalness: 0.02
      })
    };
  }

  function enableShadows(group) {
    group.traverse(function (obj) {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return group;
  }

  // --- Model 1: Teak & Linen Architectural Lounge Bench ---
  function buildBenchModel(mats) {
    const group = new THREE.Group();

    const frameY = 0.34;
    const benchW = 2.04;
    const benchD = 0.64;

    // 4 tapered splayed solid teak legs with brushed bronze ferrules
    const legOffsets = [
      [-benchW / 2 + 0.14, -benchD / 2 + 0.09, 0.08, 0.07],
      [benchW / 2 - 0.14, -benchD / 2 + 0.09, -0.08, 0.07],
      [-benchW / 2 + 0.14, benchD / 2 - 0.09, 0.08, -0.07],
      [benchW / 2 - 0.14, benchD / 2 - 0.09, -0.08, -0.07]
    ];

    const legGeo = new THREE.CylinderGeometry(0.024, 0.017, 0.345, 18);
    const ferruleGeo = new THREE.CylinderGeometry(0.0185, 0.0172, 0.042, 18);

    legOffsets.forEach(function (cfg) {
      const legHolder = new THREE.Group();
      legHolder.position.set(cfg[0], 0.17, cfg[1]);
      legHolder.rotation.z = cfg[2];
      legHolder.rotation.x = cfg[3];

      const leg = new THREE.Mesh(legGeo, mats.teak);
      legHolder.add(leg);

      const ferrule = new THREE.Mesh(ferruleGeo, mats.bronze);
      ferrule.position.y = -0.152;
      legHolder.add(ferrule);

      group.add(legHolder);
    });

    // Lower H-stretcher rails for architectural rigidity (visible from below & sides)
    const sideStretcherGeo = new THREE.CylinderGeometry(0.012, 0.012, benchD - 0.16, 12);
    sideStretcherGeo.rotateX(Math.PI / 2);

    const leftStretcher = new THREE.Mesh(sideStretcherGeo, mats.teak);
    leftStretcher.position.set(-benchW / 2 + 0.15, 0.13, 0);
    group.add(leftStretcher);

    const rightStretcher = new THREE.Mesh(sideStretcherGeo, mats.teak);
    rightStretcher.position.set(benchW / 2 - 0.15, 0.13, 0);
    group.add(rightStretcher);

    const centerStretcherGeo = new THREE.CylinderGeometry(0.013, 0.013, benchW - 0.3, 12);
    centerStretcherGeo.rotateZ(Math.PI / 2);
    const centerStretcher = new THREE.Mesh(centerStretcherGeo, mats.teak);
    centerStretcher.position.set(0, 0.13, 0);
    group.add(centerStretcher);

    // Solid teak perimeter apron frame
    const frontRailGeo = createRoundedBoxGeometry(benchW, 0.052, 0.042, 0.008, 0.004);
    const frontRail = new THREE.Mesh(frontRailGeo, mats.teak);
    frontRail.position.set(0, frameY, benchD / 2 - 0.021);
    group.add(frontRail);

    const backRail = new THREE.Mesh(frontRailGeo, mats.teak);
    backRail.position.set(0, frameY, -benchD / 2 + 0.021);
    group.add(backRail);

    const sideRailGeo = createRoundedBoxGeometry(0.042, 0.052, benchD - 0.08, 0.008, 0.004);
    const leftRail = new THREE.Mesh(sideRailGeo, mats.teak);
    leftRail.position.set(-benchW / 2 + 0.021, frameY, 0);
    group.add(leftRail);

    const rightRail = new THREE.Mesh(sideRailGeo, mats.teak);
    rightRail.position.set(benchW / 2 - 0.021, frameY, 0);
    group.add(rightRail);

    // 14 spaced solid teak deck slats (crafted underside & tray base)
    const slatCount = 14;
    const slatGeo = createRoundedBoxGeometry(0.072, 0.022, benchD - 0.08, 0.006, 0.003);
    for (let i = 0; i < slatCount; i++) {
      const t = i / (slatCount - 1);
      const x = -benchW / 2 + 0.11 + t * (benchW - 0.22);
      const slat = new THREE.Mesh(slatGeo, mats.teak);
      slat.position.set(x, frameY + 0.008, 0);
      group.add(slat);
    }

    // Center longitudinal support beam underneath slats
    const underBeam = new THREE.Mesh(
      new THREE.BoxGeometry(benchW - 0.16, 0.026, 0.036),
      mats.teak
    );
    underBeam.position.set(0, frameY - 0.012, 0);
    group.add(underBeam);

    // Plush beveled bouclé-linen seat cushion on left 68% of bench
    const cushionW = 1.34;
    const cushionGeo = createRoundedBoxGeometry(cushionW, 0.115, benchD - 0.05, 0.05, 0.028);
    const cushion = new THREE.Mesh(cushionGeo, mats.linen);
    cushion.position.set(-0.31, frameY + 0.08, 0);
    group.add(cushion);

    // Subtle tufted linen bolster pillow on left side
    const bolsterGeo = new THREE.CylinderGeometry(0.082, 0.082, benchD - 0.13, 24);
    bolsterGeo.rotateX(Math.PI / 2);
    const bolster = new THREE.Mesh(bolsterGeo, mats.linenAccent);
    bolster.position.set(-0.82, frameY + 0.21, 0);
    group.add(bolster);

    // Rounded end caps for bolster
    const capGeo = new THREE.SphereGeometry(0.082, 20, 12);
    capGeo.scale(1, 1, 0.35);
    const capFront = new THREE.Mesh(capGeo, mats.linenAccent);
    capFront.position.set(-0.82, frameY + 0.21, (benchD - 0.13) / 2);
    group.add(capFront);

    const capBack = new THREE.Mesh(capGeo, mats.linenAccent);
    capBack.position.set(-0.82, frameY + 0.21, -(benchD - 0.13) / 2);
    group.add(capBack);

    // Integrated honed Roman travertine side table slab on right end
    const trayGeo = createRoundedBoxGeometry(0.56, 0.034, benchD - 0.06, 0.012, 0.005);
    const tray = new THREE.Mesh(trayGeo, mats.travertine);
    tray.position.set(0.69, frameY + 0.038, 0);
    group.add(tray);

    // Minimalist terracotta sculptural vessel resting on the travertine tray
    const vasePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.048, 0.0),
      new THREE.Vector2(0.072, 0.055),
      new THREE.Vector2(0.068, 0.125),
      new THREE.Vector2(0.036, 0.178),
      new THREE.Vector2(0.042, 0.205),
      new THREE.Vector2(0.032, 0.205),
      new THREE.Vector2(0.026, 0.17)
    ];
    const vaseGeo = new THREE.LatheGeometry(vasePoints, 28);
    const vase = new THREE.Mesh(vaseGeo, mats.terracotta);
    vase.position.set(0.73, frameY + 0.055, -0.08);
    group.add(vase);

    // Small brushed bronze tray accent
    const bronzeDish = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.055, 0.012, 24),
      mats.bronze
    );
    bronzeDish.position.set(0.61, frameY + 0.061, 0.12);
    group.add(bronzeDish);

    return enableShadows(group);
  }

  // --- Model 2: White Oak Lounge Chair ---
  function buildChairModel(mats) {
    const group = new THREE.Group();
    const w = 0.78;
    const armY = 0.56;

    // Left & right solid white oak A-frame side structures
    [-w / 2, w / 2].forEach(function (sideX) {
      // Front leg
      const frontLeg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.017, 0.57, 16),
        mats.oak
      );
      frontLeg.position.set(sideX, 0.28, 0.30);
      frontLeg.rotation.x = -0.07;
      group.add(frontLeg);

      // Rear splayed leg extending up to support backrest
      const rearLeg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.023, 0.017, 0.78, 16),
        mats.oak
      );
      rearLeg.position.set(sideX, 0.365, -0.27);
      rearLeg.rotation.x = 0.24;
      group.add(rearLeg);

      // Sculpted sloping oak armrest
      const arm = new THREE.Mesh(
        createRoundedBoxGeometry(0.058, 0.032, 0.68, 0.022, 0.008),
        mats.oak
      );
      arm.position.set(sideX, armY, 0.02);
      arm.rotation.x = 0.06;
      group.add(arm);

      // Side seat rail
      const sideRail = new THREE.Mesh(
        createRoundedBoxGeometry(0.034, 0.044, 0.62, 0.008, 0.004),
        mats.oak
      );
      sideRail.position.set(sideX, 0.33, 0.02);
      sideRail.rotation.x = 0.11;
      group.add(sideRail);

      // Bronze foot tips
      [0.32, -0.35].forEach(function (zPos) {
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.018, 0.017, 0.035, 16),
          mats.bronze
        );
        cap.position.set(sideX, 0.017, zPos);
        group.add(cap);
      });
    });

    // Crossbars & slatted seat base
    const frontBeam = new THREE.Mesh(
      createRoundedBoxGeometry(w, 0.042, 0.038, 0.008, 0.004),
      mats.oak
    );
    frontBeam.position.set(0, 0.36, 0.29);
    group.add(frontBeam);

    const rearBeam = new THREE.Mesh(
      createRoundedBoxGeometry(w, 0.042, 0.038, 0.008, 0.004),
      mats.oak
    );
    rearBeam.position.set(0, 0.295, -0.24);
    group.add(rearBeam);

    for (let s = 0; s < 6; s++) {
      const t = s / 5;
      const slat = new THREE.Mesh(
        createRoundedBoxGeometry(w - 0.04, 0.018, 0.055, 0.005, 0.002),
        mats.oak
      );
      slat.position.set(0, 0.355 - t * 0.055, 0.24 - t * 0.45);
      slat.rotation.x = 0.11;
      group.add(slat);
    }

    // Slatted oak backrest frame (so rear view is crafted!)
    const topCrest = new THREE.Mesh(
      createRoundedBoxGeometry(w + 0.02, 0.046, 0.036, 0.012, 0.006),
      mats.oak
    );
    topCrest.position.set(0, 0.77, -0.355);
    topCrest.rotation.x = 0.26;
    group.add(topCrest);

    for (let b = 0; b < 7; b++) {
      const bx = -0.27 + (b / 6) * 0.54;
      const spindle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.011, 0.011, 0.46, 12),
        mats.oak
      );
      spindle.position.set(bx, 0.55, -0.30);
      spindle.rotation.x = 0.25;
      group.add(spindle);
    }

    // Plush ivory linen seat cushion
    const seatCushion = new THREE.Mesh(
      createRoundedBoxGeometry(w - 0.08, 0.125, 0.59, 0.055, 0.032),
      mats.linen
    );
    seatCushion.position.set(0, 0.415, 0.03);
    seatCushion.rotation.x = 0.11;
    group.add(seatCushion);

    // Plush backrest cushion
    const backCushion = new THREE.Mesh(
      createRoundedBoxGeometry(w - 0.10, 0.44, 0.115, 0.05, 0.03),
      mats.linenAccent
    );
    backCushion.position.set(0, 0.62, -0.20);
    backCushion.rotation.x = -0.26;
    group.add(backCushion);

    return enableShadows(group);
  }

  // --- Model 3: Monolithic Honed Travertine Kitchen Island ---
  function buildIslandModel(mats) {
    const group = new THREE.Group();

    const w = 2.42;
    const h = 0.90;
    const d = 1.02;
    const slab = 0.058;

    // Monolithic Roman travertine top slab
    const topSlab = new THREE.Mesh(
      createRoundedBoxGeometry(w, slab, d, 0.008, 0.004),
      mats.travertine
    );
    topSlab.position.set(0, h - slab / 2, 0);
    group.add(topSlab);

    // Left & right mitered waterfall legs
    const sideGeo = createRoundedBoxGeometry(slab, h - slab, d, 0.006, 0.003);
    const leftWaterfall = new THREE.Mesh(sideGeo, mats.travertine);
    leftWaterfall.position.set(-w / 2 + slab / 2, (h - slab) / 2, 0);
    group.add(leftWaterfall);

    const rightWaterfall = new THREE.Mesh(sideGeo, mats.travertine);
    rightWaterfall.position.set(w / 2 - slab / 2, (h - slab) / 2, 0);
    group.add(rightWaterfall);

    // Fluted solid white oak cabinetry core (recessed for dining overhang on front)
    const coreW = w - slab * 2 - 0.01;
    const coreD = d - 0.28;
    const coreH = h - slab - 0.06;
    const core = new THREE.Mesh(
      new THREE.BoxGeometry(coreW, coreH, coreD),
      mats.oak
    );
    core.position.set(0, coreH / 2 + 0.06, -0.10);
    group.add(core);

    // Dark recessed plinth kickplate
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(coreW - 0.04, 0.06, coreD - 0.06),
      mats.darkBronze
    );
    plinth.position.set(0, 0.03, -0.10);
    group.add(plinth);

    // Architectural vertical flutes along front & rear oak faces
    const fluteCount = 34;
    const fluteGeo = new THREE.CylinderGeometry(0.014, 0.014, coreH - 0.02, 8);
    for (let i = 0; i < fluteCount; i++) {
      const fx = -coreW / 2 + 0.04 + (i / (fluteCount - 1)) * (coreW - 0.08);
      const frontFlute = new THREE.Mesh(fluteGeo, mats.oak);
      frontFlute.position.set(fx, coreH / 2 + 0.06, -0.10 + coreD / 2 + 0.004);
      group.add(frontFlute);

      const backFlute = new THREE.Mesh(fluteGeo, mats.oak);
      backFlute.position.set(fx, coreH / 2 + 0.06, -0.10 - coreD / 2 - 0.004);
      group.add(backFlute);
    }

    // Recessed brushed bronze prep sink rim & basin
    const sinkRim = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.01, 0.40),
      mats.darkBronze
    );
    sinkRim.position.set(-0.42, h + 0.002, -0.04);
    group.add(sinkRim);

    const sinkInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.49, 0.012, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x26221F, roughness: 0.5, metalness: 0.7 })
    );
    sinkInner.position.set(-0.42, h + 0.004, -0.04);
    group.add(sinkInner);

    // Unlacquered brushed bronze gooseneck architectural faucet
    const faucetBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.026, 0.028, 18),
      mats.bronze
    );
    faucetBase.position.set(-0.42, h + 0.014, -0.30);
    group.add(faucetBase);

    const faucetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.42, h + 0.02, -0.30),
      new THREE.Vector3(-0.42, h + 0.26, -0.30),
      new THREE.Vector3(-0.42, h + 0.34, -0.22),
      new THREE.Vector3(-0.42, h + 0.32, -0.13),
      new THREE.Vector3(-0.42, h + 0.25, -0.11)
    ]);
    const faucetTube = new THREE.Mesh(
      new THREE.TubeGeometry(faucetCurve, 28, 0.011, 14, false),
      mats.bronze
    );
    group.add(faucetTube);

    const faucetLever = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.006, 0.075, 10),
      mats.bronze
    );
    faucetLever.rotation.z = Math.PI / 2;
    faucetLever.position.set(-0.37, h + 0.07, -0.30);
    group.add(faucetLever);

    // Minimalist sculptural stone bowl on the island
    const bowlPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.075, 0.0),
      new THREE.Vector2(0.145, 0.032),
      new THREE.Vector2(0.155, 0.068),
      new THREE.Vector2(0.140, 0.068),
      new THREE.Vector2(0.125, 0.034),
      new THREE.Vector2(0.0, 0.018)
    ];
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPoints, 28), mats.terracotta);
    bowl.position.set(0.56, h, 0.06);
    group.add(bowl);

    // Two minimalist solid oak bar stools tucked on the overhang side
    [-0.52, 0.52].forEach(function (stoolX) {
      const stool = new THREE.Group();
      stool.position.set(stoolX, 0, 0.48);

      const sLegGeo = new THREE.CylinderGeometry(0.015, 0.012, 0.62, 12);
      [
        [-0.13, -0.13, 0.05, 0.05],
        [0.13, -0.13, -0.05, 0.05],
        [-0.13, 0.13, 0.05, -0.05],
        [0.13, 0.13, -0.05, -0.05]
      ].forEach(function (l) {
        const leg = new THREE.Mesh(sLegGeo, mats.oak);
        leg.position.set(l[0], 0.31, l[1]);
        leg.rotation.z = l[2];
        leg.rotation.x = l[3];
        stool.add(leg);
      });

      const footRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.145, 0.008, 10, 24),
        mats.bronze
      );
      footRing.rotation.x = Math.PI / 2;
      footRing.position.y = 0.20;
      stool.add(footRing);

      const seatBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.175, 0.165, 0.025, 24),
        mats.oak
      );
      seatBase.position.y = 0.615;
      stool.add(seatBase);

      const seatPad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.165, 0.168, 0.038, 24),
        mats.linen
      );
      seatPad.position.y = 0.642;
      stool.add(seatPad);

      group.add(stool);
    });

    return enableShadows(group);
  }

  // --- Architectural Ground Plinth & Compass Ring ---
  function buildStudioFloor() {
    const floorGroup = new THREE.Group();

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.receiveShadow = true;
    floorGroup.add(shadowPlane);

    const ringOuter = new THREE.Mesh(
      new THREE.RingGeometry(1.58, 1.60, 72),
      new THREE.MeshBasicMaterial({
        color: 0xC9C1B4,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide
      })
    );
    ringOuter.rotation.x = -Math.PI / 2;
    ringOuter.position.y = 0.002;
    floorGroup.add(ringOuter);

    const ringInner = new THREE.Mesh(
      new THREE.RingGeometry(1.02, 1.032, 64),
      new THREE.MeshBasicMaterial({
        color: 0xD8D2C7,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide
      })
    );
    ringInner.rotation.x = -Math.PI / 2;
    ringInner.position.y = 0.002;
    floorGroup.add(ringInner);

    return floorGroup;
  }

  // --- Main Reusable 3D Viewer Class ---
  function Atelier3DViewer(container, options) {
    this.container = container;
    this.options = options || {};
    this.isDisposed = false;
    this.rafId = null;
    this.autoRotate = this.options.autoRotate !== false;
    this.currentModelId = this.options.initialModel || 'bench';

    if (!global.THREE) {
      this._renderFallback('Three.js failed to load.');
      return;
    }

    try {
      this._initScene();
      this._bindEvents();
      this.setModel(this.currentModelId);
      this._animate();
    } catch (err) {
      this._renderFallback('WebGL 3D preview is unavailable in this browser.');
    }
  }

  Atelier3DViewer.prototype._renderFallback = function (message) {
    if (!this.container) return;
    this.container.innerHTML =
      '<div class="w-full h-full flex items-center justify-center p-6 text-center font-body text-body-md text-light-on-surface-variant">' +
      message +
      '</div>';
  };

  Atelier3DViewer.prototype._initScene = function () {
    const width = Math.max(this.container.clientWidth, 300);
    const height = Math.max(this.container.clientHeight, 240);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xF2EFE8);

    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.renderer.domElement.className = 'viewer3d-canvas';
    this.renderer.domElement.setAttribute('aria-label', 'Interactive 360 degree 3D architectural model canvas');
    this.container.classList.add('viewer3d-stage');
    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    // Editorial Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xFAF8F5, 0xD8D0C3, 0.92);
    this.scene.add(hemiLight);

    const isMobileViewport = (global.innerWidth || 1024) < 768;
    const shadowSize = isMobileViewport ? 1024 : 2048;

    const keyLight = new THREE.DirectionalLight(0xFFF6EA, 1.15);
    keyLight.position.set(3.8, 5.4, 3.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = shadowSize;
    keyLight.shadow.mapSize.height = shadowSize;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    const d = 2.6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xEAE4DA, 0.52);
    fillLight.position.set(-4.2, 2.5, -2.5);
    this.scene.add(fillLight);

    // Subtle under-light so underside craftsmanship is crisp when user rotates below
    const underLight = new THREE.DirectionalLight(0xF5EFE6, 0.35);
    underLight.position.set(0.5, -3.5, 1.5);
    this.scene.add(underLight);

    this.floor = buildStudioFloor();
    this.scene.add(this.floor);

    this.materials = createSharedMaterials();
    this.modelRoot = new THREE.Group();
    this.scene.add(this.modelRoot);

    this.modelsCache = {
      bench: buildBenchModel(this.materials),
      chair: buildChairModel(this.materials),
      island: buildIslandModel(this.materials)
    };

    // Spherical orbit camera state (current + target for smooth damping)
    this.target = new THREE.Vector3(0, 0.34, 0);
    this.desiredTarget = new THREE.Vector3(0, 0.34, 0);

    this.spherical = { radius: 2.95, theta: 0.68, phi: 1.12 };
    this.desiredSpherical = { radius: 2.95, theta: 0.68, phi: 1.12 };

    this.isMouseDragging = false;
    this.isTouchDragging = false;
    this.lastMouse = { x: 0, y: 0 };
    this.lastTouch = { x: 0, y: 0 };
    this.lastPinchDistance = null;
    this.lastTouchEndTime = 0;
    this.userInteracted = false;
  };

  Atelier3DViewer.prototype._getResponsiveRadius = function (baseRadius) {
    const w = Math.max(this.container ? this.container.clientWidth : 800, 1);
    const h = Math.max(this.container ? this.container.clientHeight : 500, 1);
    const aspect = w / h;
    // Pull camera back gently on narrow/portrait mobile screens so wide models never clip
    if (aspect < 1.15) {
      const scale = Math.min(1.55, 1.15 / Math.max(aspect, 0.65));
      return Number((baseRadius * scale).toFixed(2));
    }
    return baseRadius;
  };

  Atelier3DViewer.prototype._getTouchDistance = function (touches) {
    if (!touches || touches.length < 2) return 0;
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  Atelier3DViewer.prototype._bindEvents = function () {
    const dom = this.renderer.domElement;
    const self = this;

    // --- 1. Dedicated Mobile Touch Events (passive: false prevents page scroll hijack) ---
    this._onTouchStart = function (e) {
      if (!e.touches || e.touches.length === 0) return;
      e.preventDefault();
      self.userInteracted = true;

      if (e.touches.length === 1) {
        self.isTouchDragging = true;
        self.lastPinchDistance = null;
        self.lastTouch = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
        dom.classList.add('is-dragging');
      } else if (e.touches.length >= 2) {
        self.isTouchDragging = false;
        self.lastPinchDistance = self._getTouchDistance(e.touches);
      }
    };

    this._onTouchMove = function (e) {
      if (!e.touches || e.touches.length === 0) return;
      e.preventDefault();

      if (e.touches.length >= 2) {
        const dist = self._getTouchDistance(e.touches);
        if (self.lastPinchDistance !== null && dist > 0) {
          const delta = (self.lastPinchDistance - dist) * 0.013;
          self.zoomBy(delta);
        }
        self.lastPinchDistance = dist;
        return;
      }

      if (!self.isTouchDragging) {
        self.isTouchDragging = true;
        self.lastTouch = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
        return;
      }

      const tx = e.touches[0].clientX;
      const ty = e.touches[0].clientY;
      const dx = tx - self.lastTouch.x;
      const dy = ty - self.lastTouch.y;
      self.lastTouch = { x: tx, y: ty };

      const touchRotateSpeed = 0.0115;
      self.desiredSpherical.theta -= dx * touchRotateSpeed;
      self.desiredSpherical.phi = Math.max(
        0.08,
        Math.min(Math.PI - 0.12, self.desiredSpherical.phi - dy * touchRotateSpeed)
      );
    };

    this._onTouchEnd = function (e) {
      self.lastTouchEndTime = Date.now();
      if (e.touches && e.touches.length === 1) {
        self.isTouchDragging = true;
        self.lastPinchDistance = null;
        self.lastTouch = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
        return;
      }
      self.isTouchDragging = false;
      self.lastPinchDistance = null;
      dom.classList.remove('is-dragging');
    };

    // --- 2. Desktop Mouse Events ---
    this._onMouseDown = function (e) {
      if (e.button !== 0) return;
      if (Date.now() - self.lastTouchEndTime < 700) return;
      self.isMouseDragging = true;
      self.userInteracted = true;
      self.lastMouse = { x: e.clientX, y: e.clientY };
      dom.classList.add('is-dragging');
    };

    this._onMouseMove = function (e) {
      if (!self.isMouseDragging) return;
      const dx = e.clientX - self.lastMouse.x;
      const dy = e.clientY - self.lastMouse.y;
      self.lastMouse = { x: e.clientX, y: e.clientY };

      const mouseRotateSpeed = 0.0085;
      self.desiredSpherical.theta -= dx * mouseRotateSpeed;
      self.desiredSpherical.phi = Math.max(
        0.08,
        Math.min(Math.PI - 0.12, self.desiredSpherical.phi - dy * mouseRotateSpeed)
      );
    };

    this._onMouseUp = function () {
      if (!self.isMouseDragging) return;
      self.isMouseDragging = false;
      dom.classList.remove('is-dragging');
    };

    this._onWheel = function (e) {
      e.preventDefault();
      self.userInteracted = true;
      const delta = e.deltaY * 0.0022;
      self.zoomBy(delta);
    };

    this._onDoubleClick = function () {
      self.resetView();
    };

    dom.addEventListener('touchstart', this._onTouchStart, { passive: false });
    dom.addEventListener('touchmove', this._onTouchMove, { passive: false });
    dom.addEventListener('touchend', this._onTouchEnd, { passive: true });
    dom.addEventListener('touchcancel', this._onTouchEnd, { passive: true });

    dom.addEventListener('mousedown', this._onMouseDown);
    if (global.addEventListener) {
      global.addEventListener('mousemove', this._onMouseMove);
      global.addEventListener('mouseup', this._onMouseUp);
    }

    dom.addEventListener('wheel', this._onWheel, { passive: false });
    dom.addEventListener('dblclick', this._onDoubleClick);

    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(function () {
        self.resize();
      });
      this._resizeObserver.observe(this.container);
    } else if (global.addEventListener) {
      this._onWindowResize = function () {
        self.resize();
      };
      global.addEventListener('resize', this._onWindowResize);
    }
  };

  Atelier3DViewer.prototype.setModel = function (modelId) {
    const meta = MODEL_CATALOG[modelId] || MODEL_CATALOG.bench;
    this.currentModelId = meta.id;

    while (this.modelRoot.children.length > 0) {
      this.modelRoot.remove(this.modelRoot.children[0]);
    }
    this.modelRoot.add(this.modelsCache[meta.id]);

    this.desiredTarget.set(meta.defaultTarget[0], meta.defaultTarget[1], meta.defaultTarget[2]);
    this.desiredSpherical.radius = this._getResponsiveRadius(meta.defaultRadius);
    this.desiredSpherical.theta = meta.defaultTheta;
    this.desiredSpherical.phi = meta.defaultPhi;

    if (typeof this.options.onModelChange === 'function') {
      this.options.onModelChange(meta);
    }
  };

  Atelier3DViewer.prototype.rotateBy = function (deltaRadians) {
    this.userInteracted = true;
    this.desiredSpherical.theta += deltaRadians;
  };

  Atelier3DViewer.prototype.zoomBy = function (deltaRadius) {
    this.desiredSpherical.radius = Math.max(
      1.35,
      Math.min(7.2, this.desiredSpherical.radius + deltaRadius)
    );
  };

  Atelier3DViewer.prototype.resetView = function () {
    const meta = MODEL_CATALOG[this.currentModelId] || MODEL_CATALOG.bench;
    this.userInteracted = false;
    this.desiredTarget.set(meta.defaultTarget[0], meta.defaultTarget[1], meta.defaultTarget[2]);
    this.desiredSpherical.radius = this._getResponsiveRadius(meta.defaultRadius);
    this.desiredSpherical.theta = meta.defaultTheta;
    this.desiredSpherical.phi = meta.defaultPhi;
  };

  Atelier3DViewer.prototype.setAutoRotate = function (enabled) {
    this.autoRotate = Boolean(enabled);
    if (this.autoRotate) {
      this.userInteracted = false;
    }
  };

  Atelier3DViewer.prototype.resize = function () {
    if (this.isDisposed || !this.renderer || !this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width <= 0 || height <= 0) return;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  Atelier3DViewer.prototype._animate = function () {
    if (this.isDisposed) return;
    const self = this;

    this.rafId = global.requestAnimationFrame(function () {
      self._animate();
    });

    if (this.autoRotate && !this.isMouseDragging && !this.isTouchDragging && !this.userInteracted) {
      this.desiredSpherical.theta += 0.0038;
    }

    // Smooth inertial damping
    const damp = 0.14;
    this.spherical.radius += (this.desiredSpherical.radius - this.spherical.radius) * damp;
    this.spherical.theta += (this.desiredSpherical.theta - this.spherical.theta) * damp;
    this.spherical.phi += (this.desiredSpherical.phi - this.spherical.phi) * damp;
    this.target.lerp(this.desiredTarget, damp);

    const sinPhi = Math.sin(this.spherical.phi);
    this.camera.position.set(
      this.target.x + this.spherical.radius * sinPhi * Math.sin(this.spherical.theta),
      this.target.y + this.spherical.radius * Math.cos(this.spherical.phi),
      this.target.z + this.spherical.radius * sinPhi * Math.cos(this.spherical.theta)
    );
    this.camera.lookAt(this.target);

    // Hide studio floor gracefully when viewing from underneath
    if (this.floor) {
      this.floor.visible = this.camera.position.y > 0.04;
    }

    if (typeof this.options.onAngleUpdate === 'function') {
      const degAz = Math.round(((this.spherical.theta * 180) / Math.PI) % 360);
      const normAz = degAz < 0 ? degAz + 360 : degAz;
      const degEl = Math.round(90 - (this.spherical.phi * 180) / Math.PI);
      this.options.onAngleUpdate(normAz, degEl);
    }

    this.renderer.render(this.scene, this.camera);
  };

  Atelier3DViewer.prototype.destroy = function () {
    this.isDisposed = true;
    if (this.rafId) global.cancelAnimationFrame(this.rafId);
    if (this._resizeObserver) this._resizeObserver.disconnect();
    if (this._onWindowResize && global.removeEventListener) {
      global.removeEventListener('resize', this._onWindowResize);
    }
    if (global.removeEventListener) {
      global.removeEventListener('mousemove', this._onMouseMove);
      global.removeEventListener('mouseup', this._onMouseUp);
    }

    if (this.renderer && this.renderer.domElement) {
      const dom = this.renderer.domElement;
      dom.removeEventListener('touchstart', this._onTouchStart);
      dom.removeEventListener('touchmove', this._onTouchMove);
      dom.removeEventListener('touchend', this._onTouchEnd);
      dom.removeEventListener('touchcancel', this._onTouchEnd);
      dom.removeEventListener('mousedown', this._onMouseDown);
      dom.removeEventListener('wheel', this._onWheel);
      dom.removeEventListener('dblclick', this._onDoubleClick);
      this.renderer.dispose();
    }
  };

  global.Atelier3DViewer = Atelier3DViewer;
  global.ATELIER_3D_MODELS = MODEL_CATALOG;
})(window);
