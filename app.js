// =========================================================================
// ChemEng 3D — Interactive 3D Atom Engine, Reaction Lab, i18n & Periodic Table
// Pure HTML5 Canvas 3D projection (zero external library dependencies)
// =========================================================================

(() => {
  const ELEMENTS = window.ELEMENTS || [];
  const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
  let currentLang = 'en';
  const editTableBtn = document.getElementById('editTableBtn');
  const resetTableBtn = document.getElementById('resetTableBtn');
  const tableEditHelp = document.getElementById('tableEditHelp');
  const elementEditDialog = document.getElementById('elementEditDialog');
  const elementEditForm = document.getElementById('elementEditForm');
  const editElementTitle = document.getElementById('editElementTitle');
  const wavelengthInput = elementEditForm.elements.wavelengthNm;
  const photonEnergyInput = elementEditForm.elements.photonEv;
  const becherA = document.getElementById('becherA');
  const becherB = document.getElementById('becherB');
  const becherRun = document.getElementById('becherRun');
  const becherTemperature = document.getElementById('becherTemperature');
  const becherTemperatureValue = document.getElementById('becherTemperatureValue');
  const becherProduct = document.getElementById('becherProduct');
  const becherEquation = document.getElementById('becherEquation');
  const becherState = document.getElementById('becherState');
  const becherVisual = document.getElementById('becherVisual');

  // DOM References
  const canvas = document.getElementById('atomCanvas');
  const ctx = canvas.getContext('2d');
  const stageLayout = document.getElementById('stageLayout');
  const infoPanel = document.getElementById('infoPanel');
  const moreTabBtn = document.getElementById('moreTabBtn');
  const reactionTabBtn = document.getElementById('reactionTabBtn');
  const periodicSection = document.getElementById('periodicSection');
  const reactionSection = document.getElementById('reactionSection');
  const ptableGrid = document.getElementById('ptableGrid');
  const elementSearch = document.getElementById('elementSearch');
  const stateBtns = document.querySelectorAll('.state-btn');
  const langSelect = document.getElementById('langSelect');

  const atomNumberBadge = document.getElementById('atomNumberBadge');
  const atomPhaseBadge = document.getElementById('atomPhaseBadge');
  const atomCategoryBadge = document.getElementById('atomCategoryBadge');
  const atomSymbolTitle = document.getElementById('atomSymbolTitle');
  const atomNameTitle = document.getElementById('atomNameTitle');
  const atomHint = document.getElementById('atomHint');
  const navElPill = document.getElementById('navElPill');

  const hudStateChip = document.getElementById('hudStateChip');
  const hudStateText = document.getElementById('hudStateText');
  const toggleBreakdownBtn = document.getElementById('toggleBreakdownBtn');
  const toggleBreakdownLabel = document.getElementById('toggleBreakdownLabel');
  const toggleSpinBtn = document.getElementById('toggleSpinBtn');
  const resetViewBtn = document.getElementById('resetViewBtn');
  const closePanelBtn = document.getElementById('closePanelBtn');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const brandReset = document.getElementById('brandReset');
  const navPeriodicBtn = document.getElementById('navPeriodicBtn');

  // Panel fields
  const panelTitle = document.getElementById('panelTitle');
  const panelConfig = document.getElementById('panelConfig');
  const panelShells = document.getElementById('panelShells');
  const panelMassNum = document.getElementById('panelMassNum');
  const panelNucleonFormula = document.getElementById('panelNucleonFormula');
  const panelProtons = document.getElementById('panelProtons');
  const panelNeutrons = document.getElementById('panelNeutrons');
  const panelElectrons = document.getElementById('panelElectrons');
  const ratioProtons = document.getElementById('ratioProtons');
  const ratioNeutrons = document.getElementById('ratioNeutrons');
  const quarkNote = document.getElementById('quarkNote');
  const panelPropsGrid = document.getElementById('panelPropsGrid');
  const panelNote = document.getElementById('panelNote');
  const panelSpecimenImg = document.getElementById('panelSpecimenImg');
  const specimenRotation = document.getElementById('specimenRotation');
  const specimenRotationValue = document.getElementById('specimenRotationValue');
  const panelSpecimenDesc = document.getElementById('panelSpecimenDesc');
  const panelPhotoBadge = document.getElementById('panelPhotoBadge');

  // Reaction Lab DOM
  const rxCanvas = document.getElementById('reactionCanvas');
  const rxCtx = rxCanvas.getContext('2d');
  const rxSlots = document.getElementById('rxSlots');
  const rxAddSlotBtn = document.getElementById('rxAddSlotBtn');
  const rxCombineBtn = document.getElementById('rxCombineBtn');
  const rxReplayBtn = document.getElementById('rxReplayBtn');
  const rxClearBtn = document.getElementById('rxClearBtn');
  const rxStatusChip = document.getElementById('rxStatusChip');
  const rxStatusText = document.getElementById('rxStatusText');
  const rxResultCard = document.getElementById('rxResultCard');
  const rxEquation = document.getElementById('rxEquation');
  const rxProductName = document.getElementById('rxProductName');
  const rxNothingBadge = document.getElementById('rxNothingBadge');
  const rxMetaGrid = document.getElementById('rxMetaGrid');
  const rxDesc = document.getElementById('rxDesc');

  // =========================================================================
  // Shared 3D Math & Render Helpers
  // =========================================================================
  const FOV = 560;

  function hash(seed) {
    const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  function rotate3D(p, ax, ay) {
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);
    const x1 = p.x * cosY + p.z * sinY;
    const z1 = -p.x * sinY + p.z * cosY;

    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
  }

  function rotateAroundAxis(v, axis, angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const dot = v.x * axis.x + v.y * axis.y + v.z * axis.z;
    const cx = axis.y * v.z - axis.z * v.y;
    const cy = axis.z * v.x - axis.x * v.z;
    const cz = axis.x * v.y - axis.y * v.x;
    return {
      x: v.x * c + cx * s + axis.x * dot * (1 - c),
      y: v.y * c + cy * s + axis.y * dot * (1 - c),
      z: v.z * c + cz * s + axis.z * dot * (1 - c),
    };
  }

  function norm(v) {
    const len = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function drawGlowingSphereOn(targetCtx, sx, sy, radius, coreColor, midColor, glowColor, alpha = 1) {
    targetCtx.save();
    targetCtx.globalAlpha = alpha;

    const halo = targetCtx.createRadialGradient(sx, sy, radius * 0.15, sx, sy, radius * 2.5);
    halo.addColorStop(0, glowColor);
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    targetCtx.fillStyle = halo;
    targetCtx.beginPath();
    targetCtx.arc(sx, sy, radius * 2.5, 0, Math.PI * 2);
    targetCtx.fill();

    const body = targetCtx.createRadialGradient(
      sx - radius * 0.34,
      sy - radius * 0.34,
      radius * 0.08,
      sx,
      sy,
      radius
    );
    body.addColorStop(0, '#FFFFFF');
    body.addColorStop(0.28, coreColor);
    body.addColorStop(0.75, midColor);
    body.addColorStop(1, '#120306');

    targetCtx.fillStyle = body;
    targetCtx.beginPath();
    targetCtx.arc(sx, sy, radius, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.restore();
  }

  function drawBlueElectronOn(targetCtx, sx, sy, radius, alpha = 1) {
    targetCtx.save();
    targetCtx.globalAlpha = alpha;

    const halo = targetCtx.createRadialGradient(sx, sy, radius * 0.1, sx, sy, radius * 3.1);
    halo.addColorStop(0, 'rgba(0, 210, 255, 0.72)');
    halo.addColorStop(0.45, 'rgba(30, 144, 255, 0.25)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    targetCtx.fillStyle = halo;
    targetCtx.beginPath();
    targetCtx.arc(sx, sy, radius * 3.1, 0, Math.PI * 2);
    targetCtx.fill();

    const body = targetCtx.createRadialGradient(sx - radius * 0.3, sy - radius * 0.3, radius * 0.1, sx, sy, radius);
    body.addColorStop(0, '#FFFFFF');
    body.addColorStop(0.45, '#5AD8FF');
    body.addColorStop(1, '#005EFF');
    targetCtx.fillStyle = body;
    targetCtx.beginPath();
    targetCtx.arc(sx, sy, radius, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.restore();
  }

  function drawFloatingLabelOn(targetCtx, wCanvas, hCanvas, x, y, text, borderColor, textColor, alpha) {
    if (alpha <= 0.02) return;
    targetCtx.save();
    targetCtx.globalAlpha = alpha;
    targetCtx.font = '600 11px "JetBrains Mono", monospace';
    const padX = 8;
    const w = targetCtx.measureText(text).width + padX * 2;
    const h = 21;
    const cx = Math.max(w / 2 + 12, Math.min(wCanvas - w / 2 - 12, x));
    const cy = Math.max(54, Math.min(hCanvas - 64, y));
    const rx = cx - w / 2;
    const ry = cy - h / 2;

    targetCtx.fillStyle = 'rgba(2, 5, 10, 0.88)';
    targetCtx.strokeStyle = borderColor;
    targetCtx.lineWidth = 1;
    targetCtx.beginPath();
    if (typeof targetCtx.roundRect === 'function') {
      targetCtx.roundRect(rx, ry, w, h, 999);
    } else {
      targetCtx.rect(rx, ry, w, h);
    }
    targetCtx.fill();
    targetCtx.stroke();

    targetCtx.fillStyle = textColor;
    targetCtx.textAlign = 'center';
    targetCtx.textBaseline = 'middle';
    targetCtx.fillText(text, cx, cy + 0.5);
    targetCtx.restore();
  }

  // =========================================================================
  // Primary 3D Atom Engine State
  // =========================================================================
  let currentElement = ELEMENTS[0];
  const originalElements = ELEMENTS.map((el) => ({ ...el, shells: [...el.shells] }));
  let elementEdits = {};
  try { elementEdits = JSON.parse(localStorage.getItem('chemeng-element-edits') || '{}'); } catch (_) { elementEdits = {}; }
  ELEMENTS.forEach((el) => Object.assign(el, elementEdits[el.symbol] || {}));
  let tableEditMode = false;
  let editingElement = null;
  let becherReaction = null;
  let isBroken = false;
  let breakdown = 0;
  let targetBreakdown = 0;
  let shockwave = 0;
  let autoSpin = true;

  let rotX = 0.34;
  let rotY = -0.25;
  let velX = 0;
  let velY = 0;
  let isDragging = false;
  let dragMoved = false;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let pointerDownX = 0;
  let pointerDownY = 0;
  let hoverAtom = false;

  let width = 760;
  let height = 460;
  let dpr = 1;
  let simTime = 0;

  let nucleons = [];
  let shells = [];
  let quarkParticles = [];
  const stars = [];

  for (let i = 0; i < 65; i++) {
    stars.push({
      x: (Math.random() - 0.5) * 2.2,
      y: (Math.random() - 0.5) * 2.2,
      z: Math.random() * 1.6 + 0.4,
      r: Math.random() * 1.35 + 0.35,
      twinkle: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.72 ? 'blue' : Math.random() > 0.85 ? 'red' : 'white',
    });
  }

  function projectMain(p) {
    const depth = 460 + p.z;
    const scale = FOV / Math.max(80, depth);
    return { sx: width * 0.5 + p.x * scale, sy: height * 0.5 + p.y * scale, scale, z: p.z };
  }

  function buildAtom(el) {
    nucleons = [];
    shells = [];
    quarkParticles = [];

    const totalReal = el.protons + el.neutrons;
    const visCount = Math.min(totalReal, 56);
    const visProtons =
      el.number === 1 ? 1 : Math.max(1, Math.min(visCount, Math.round((el.protons / totalReal) * visCount)));

    const types = [];
    for (let i = 0; i < visCount; i++) {
      types.push(i < visProtons ? 'proton' : 'neutron');
    }
    if (visCount > 2) {
      for (let i = types.length - 1; i > 0; i--) {
        const j = Math.floor(hash(el.number * 37 + i * 13) * (i + 1));
        [types[i], types[j]] = [types[j], types[i]];
      }
    }

    const baseNuclR = visCount === 1 ? 0 : 12 + Math.pow(visCount, 0.37) * 6.5;
    const particleRadius = visCount === 1 ? 26 : Math.max(6.2, 13.5 - Math.pow(visCount, 0.25) * 2.2);
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < visCount; i++) {
      let x = 0, y = 0, z = 0;
      if (visCount > 1) {
        const t = i / (visCount - 1);
        const yUnit = 1 - 2 * t;
        const rXZ = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
        const theta = golden * i;
        const radialShell = 0.55 + 0.45 * Math.pow(hash(el.number * 11 + i * 7), 0.38);
        x = Math.cos(theta) * rXZ * baseNuclR * radialShell;
        y = yUnit * baseNuclR * radialShell;
        z = Math.sin(theta) * rXZ * baseNuclR * radialShell;
      }

      const dir =
        visCount === 1
          ? { x: 0, y: 0, z: 0 }
          : norm({
              x: x + (hash(i * 19 + el.number) - 0.5) * 18,
              y: y + (hash(i * 23 + el.number) - 0.5) * 18,
              z: z + (hash(i * 29 + el.number) - 0.5) * 18,
            });
      const explodeDist =
        visCount === 1 ? 0 : (types[i] === 'proton' ? 68 : 108) + hash(i * 41 + el.number) * 44;

      nucleons.push({
        type: types[i],
        x, y, z,
        radius: particleRadius,
        explodeX: dir.x * explodeDist,
        explodeY: dir.y * explodeDist,
        explodeZ: dir.z * explodeDist,
        phase: hash(i * 17 + el.number) * Math.PI * 2,
      });
    }

    if (el.number === 1) {
      quarkParticles = [
        { label: 'u (+⅔e)', x: -58, y: -34, z: 18, color: '#FF334B', phase: 0.2 },
        { label: 'u (+⅔e)', x: 52, y: -26, z: -24, color: '#FF334B', phase: 2.1 },
        { label: 'd (−⅓e)', x: -4, y: 58, z: 16, color: '#FF6B4A', phase: 4.0 },
      ];
    }

    const numShells = el.shells.length;
    const minShellR = numShells === 1 ? 108 : Math.max(54, baseNuclR + 36);
    const maxShellR = Math.min(174, minShellR + (numShells - 1) * 24);

    el.shells.forEach((eCount, idx) => {
      const r = numShells === 1 ? minShellR : minShellR + (idx / (numShells - 1)) * (maxShellR - minShellR);
      const tiltX = numShells === 1 ? 0.58 : (idx % 2 === 0 ? 1 : -1) * (0.42 + idx * 0.22);
      const tiltZ = numShells === 1 ? -0.34 : (idx * 1.18 + el.number * 0.31) % Math.PI;
      const tiltY = numShells === 1 ? 0.12 : (idx * 0.72) % Math.PI;

      const u = norm(rotate3D({ x: 1, y: 0, z: 0 }, tiltX, tiltY));
      const vBase = rotate3D({ x: 0, y: 1, z: 0 }, tiltX, tiltY);
      const v = norm(rotateAroundAxis(vBase, u, tiltZ));
      const normal = norm({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });

      const electrons = [];
      for (let e = 0; e < eCount; e++) {
        const angle = (e / eCount) * Math.PI * 2 + idx * 0.55;
        const burstDir = norm({
          x: u.x * Math.cos(angle) + v.x * Math.sin(angle) + normal.x * (hash(e + idx * 17) - 0.5) * 0.5,
          y: u.y * Math.cos(angle) + v.y * Math.sin(angle) + normal.y * (hash(e + idx * 23) - 0.5) * 0.5,
          z: u.z * Math.cos(angle) + v.z * Math.sin(angle) + normal.z * (hash(e + idx * 29) - 0.5) * 0.5,
        });
        electrons.push({
          angle,
          burstDist: 142 + hash(e * 31 + idx * 7) * 34,
          burstDir,
          phase: hash(e * 13 + idx * 29) * Math.PI * 2,
        });
      }

      shells.push({
        index: idx,
        radius: r,
        u, v, normal,
        speed: (idx % 2 === 0 ? 1 : -1) * (numShells === 1 ? 1.15 : 1.05 / (1 + idx * 0.28)),
        electrons,
      });
    });
  }

  function shellPoint(shell, angle, radiusOverride) {
    const r = radiusOverride !== undefined ? radiusOverride : shell.radius;
    return {
      x: (shell.u.x * Math.cos(angle) + shell.v.x * Math.sin(angle)) * r,
      y: (shell.u.y * Math.cos(angle) + shell.v.y * Math.sin(angle)) * r,
      z: (shell.u.z * Math.cos(angle) + shell.v.z * Math.sin(angle)) * r,
    };
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width && rect.height) {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const rxRect = rxCanvas.getBoundingClientRect();
    if (rxRect.width && rxRect.height) {
      const rdpr = Math.min(window.devicePixelRatio || 1, 2);
      rxWidth = rxRect.width;
      rxHeight = rxRect.height;
      rxCanvas.width = Math.round(rxWidth * rdpr);
      rxCanvas.height = Math.round(rxHeight * rdpr);
      rxCtx.setTransform(rdpr, 0, 0, rdpr, 0, 0);
    }
  }

  // =========================================================================
  // Reaction Lab 3D Animation State
  // =========================================================================
  let rxWidth = 640;
  let rxHeight = 360;
  let rxSelected = ['H', 'O'];
  let rxActiveReaction = null;
  let rxAnimProgress = 0; // 0 (apart) -> 1 (collided/formed or combined inertly)
  let rxRotY = 0;
  let rxFlash = 0;

  function phaseColor(el) {
    if (!el) return '#C084FC';
    if (el.phase === 'gas') return '#FF3B4E';
    if (el.phase === 'liquid') return '#00FF88';
    return '#FFD600';
  }

  function renderReactionFrame(dt) {
    if (reactionSection.hidden || rxWidth < 10 || rxHeight < 10) return;

    rxAnimProgress = Math.min(1, rxAnimProgress + dt * 0.42);
    rxRotY += dt * 0.55;
    if (rxFlash > 0) rxFlash = Math.max(0, rxFlash - dt * 1.6);

    const isNothing = !rxActiveReaction;
    const cx = rxWidth * 0.5;
    const cy = rxHeight * 0.5;
    const fit = Math.min(rxWidth, rxHeight) / 340;

    rxCtx.clearRect(0, 0, rxWidth, rxHeight);

    // Background glow (purple when no reaction forms, cyan/green when formed)
    const aura = rxCtx.createRadialGradient(cx, cy, 8, cx, cy, 175 * fit);
    if (isNothing) {
      aura.addColorStop(0, `rgba(192, 132, 252, ${0.24 * (0.4 + 0.6 * rxAnimProgress)})`);
      aura.addColorStop(0.55, 'rgba(139, 92, 246, 0.08)');
    } else {
      aura.addColorStop(0, `rgba(0, 210, 255, ${0.18 + 0.1 * rxAnimProgress})`);
      aura.addColorStop(0.5, 'rgba(255, 36, 56, 0.08)');
    }
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    rxCtx.fillStyle = aura;
    rxCtx.beginPath();
    rxCtx.arc(cx, cy, 175 * fit, 0, Math.PI * 2);
    rxCtx.fill();

    // Reaction trigger wave right at collision (~0.52)
    if (rxAnimProgress >= 0.48 && rxAnimProgress <= 0.54 && rxFlash <= 0.05) {
      rxFlash = 1;
    }

    if (rxFlash > 0) {
      const rWave = (1 - rxFlash) * 150 * fit;
      rxCtx.save();
      rxCtx.strokeStyle = isNothing
        ? `rgba(192, 132, 252, ${rxFlash * 0.9})`
        : `rgba(74, 222, 128, ${rxFlash * 0.9})`;
      rxCtx.lineWidth = 3 * rxFlash;
      rxCtx.beginPath();
      rxCtx.arc(cx, cy, rWave, 0, Math.PI * 2);
      rxCtx.stroke();
      rxCtx.restore();
    }

    const ui = window.tUI(currentLang);
    const uniqueSyms = [...new Set(rxSelected.filter(Boolean))];
    const approach = Math.min(1, rxAnimProgress / 0.55);
    const post = Math.max(0, (rxAnimProgress - 0.55) / 0.45);
    const easeApp = easeOutCubic(approach);
    const easePost = easeOutCubic(post);

    if (rxAnimProgress < 0.55 || isNothing) {
      // Update HUD text
      if (isNothing && rxAnimProgress >= 0.55) {
        rxStatusChip.className = 'hud-chip is-broken';
        rxStatusChip.style.borderColor = 'rgba(192,132,252,0.65)';
        rxStatusChip.style.color = '#E9D5FF';
        rxStatusText.textContent = ui.rxInert;
      } else {
        rxStatusChip.className = 'hud-chip';
        rxStatusChip.style.borderColor = '';
        rxStatusChip.style.color = '';
        rxStatusText.textContent = ui.rxReacting;
      }

      // Draw approaching reactant atoms (red nucleus + blue energy ring)
      // Even when nothing forms, animate them merging/overlapping in a purple aura then gently oscillating together!
      const n = Math.max(2, uniqueSyms.length);
      const startR = 118 * fit;
      const mergeR = isNothing ? 28 * fit + Math.sin(simTime * 3) * 14 * fit * easePost : 20 * fit;

      const items = uniqueSyms.map((sym, i) => {
        const el = ELEMENTS.find((e) => e.symbol === sym) || ELEMENTS[0];
        const ang = (i / n) * Math.PI * 2 + rxRotY * 0.65;
        const rNow = startR + (mergeR - startR) * easeApp;
        const px = Math.cos(ang) * rNow;
        const pz = Math.sin(ang) * rNow * 0.7;
        const py = Math.sin(ang * 2 + simTime) * 10 * fit;
        const depth = 460 + pz;
        const scale = FOV / Math.max(100, depth);
        return { el, sx: cx + px * scale, sy: cy + py * scale, z: pz, scale };
      });

      // Purple overlap halo when combining without a stable product
      if (isNothing && rxAnimProgress > 0.4) {
        const pulse = 0.5 + 0.5 * Math.sin(simTime * 4);
        rxCtx.save();
        rxCtx.strokeStyle = `rgba(192, 132, 252, ${(0.35 + pulse * 0.35) * easePost})`;
        rxCtx.lineWidth = 2;
        rxCtx.setLineDash([6, 6]);
        rxCtx.lineDashOffset = -simTime * 22;
        rxCtx.beginPath();
        rxCtx.arc(cx, cy, (48 + pulse * 10) * fit, 0, Math.PI * 2);
        rxCtx.stroke();
        rxCtx.restore();
      }

      items.sort((a, b) => b.z - a.z);
      items.forEach((it) => {
        const ringR = (28 + Math.min(it.el.shells.length, 4) * 7) * fit * it.scale;
        // Blue energy level ring
        rxCtx.save();
        rxCtx.strokeStyle = isNothing && rxAnimProgress > 0.5 ? 'rgba(192,132,252,0.75)' : 'rgba(0,210,255,0.8)';
        rxCtx.lineWidth = 1.6;
        rxCtx.beginPath();
        rxCtx.ellipse(it.sx, it.sy, ringR, ringR * 0.48, simTime * 0.9, 0, Math.PI * 2);
        rxCtx.stroke();

        // Orbiting blue electron
        const ex = it.sx + Math.cos(simTime * 3 + it.el.number) * ringR;
        const ey = it.sy + Math.sin(simTime * 3 + it.el.number) * ringR * 0.48;
        rxCtx.restore();

        drawGlowingSphereOn(
          rxCtx,
          it.sx,
          it.sy,
          17 * fit * it.scale,
          '#FF3B4E',
          '#A11224',
          'rgba(255, 36, 56, 0.55)',
          1
        );
        drawBlueElectronOn(rxCtx, ex, ey, 4 * fit * it.scale, 1);

        rxCtx.save();
        rxCtx.font = '700 12px "JetBrains Mono", monospace';
        rxCtx.fillStyle = '#FFFFFF';
        rxCtx.textAlign = 'center';
        rxCtx.textBaseline = 'middle';
        rxCtx.fillText(it.el.symbol, it.sx, it.sy + 0.5);
        rxCtx.restore();
      });

      // Purple floating title inside canvas if no reaction occurs
      if (isNothing && rxAnimProgress >= 0.55) {
        const combinedLabel = `${uniqueSyms.join(' + ')} → ∅`;
        drawFloatingLabelOn(
          rxCtx,
          rxWidth,
          rxHeight,
          cx,
          rxHeight - 36,
          combinedLabel,
          'rgba(192, 132, 252, 0.78)',
          '#E9D5FF',
          easePost
        );
      }
    } else {
      // Valid reaction formed! Render spinning 3D product molecule with bonds & atoms
      rxStatusChip.className = 'hud-chip';
      rxStatusChip.style.borderColor = 'rgba(74, 222, 128, 0.55)';
      rxStatusChip.style.color = '#86EFAC';
      rxStatusText.textContent = ui.rxFormed;

      const mol = rxActiveReaction;
      const projAtoms = mol.atoms3d.map((a) => {
        const p3 = rotate3D({ x: a.x * fit * easePost, y: a.y * fit * easePost, z: a.z * fit * easePost }, 0.32, rxRotY);
        const depth = 420 + p3.z;
        const scale = FOV / Math.max(100, depth);
        return { ...a, sx: cx + p3.x * scale, sy: cy + p3.y * scale, z: p3.z, scale };
      });

      // Draw covalent / ionic bonds (single, double, or triple)
      mol.bonds.forEach(([i, j, order]) => {
        const a = projAtoms[i];
        const b = projAtoms[j];
        if (!a || !b) return;
        const dx = b.sx - a.sx;
        const dy = b.sy - a.sy;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const offsets = order === 1 ? [0] : order === 2 ? [-4, 4] : [-5.5, 0, 5.5];

        rxCtx.save();
        rxCtx.strokeStyle = 'rgba(0, 210, 255, 0.8)';
        rxCtx.lineWidth = 2.6 * fit;
        rxCtx.shadowColor = '#00BFFF';
        rxCtx.shadowBlur = 10;
        offsets.forEach((off) => {
          rxCtx.beginPath();
          rxCtx.moveTo(a.sx + nx * off, a.sy + ny * off);
          rxCtx.lineTo(b.sx + nx * off, b.sy + ny * off);
          rxCtx.stroke();
        });
        rxCtx.restore();
      });

      // Sort & render 3D molecule atoms
      const sorted = [...projAtoms].sort((a, b) => b.z - a.z);
      sorted.forEach((a) => {
        const r = Math.max(8, a.r * fit * a.scale);
        drawGlowingSphereOn(rxCtx, a.sx, a.sy, r, a.color, '#1E293B', 'rgba(0, 210, 255, 0.3)', 1);
        rxCtx.save();
        rxCtx.font = `700 ${Math.round(11 * Math.max(0.85, fit))}px "JetBrains Mono", monospace`;
        rxCtx.fillStyle = '#030508';
        rxCtx.textAlign = 'center';
        rxCtx.textBaseline = 'middle';
        rxCtx.fillText(a.sym, a.sx, a.sy + 0.5);
        rxCtx.restore();
      });

      drawFloatingLabelOn(
        rxCtx,
        rxWidth,
        rxHeight,
        cx,
        rxHeight - 36,
        `${mol.productFormula} · ${mol.hybridization}`,
        'rgba(74, 222, 128, 0.65)',
        '#DCFCE7',
        easePost
      );
    }
  }

  // =========================================================================
  // Main 60 FPS Render Loop (Atom Stage + Reaction Lab)
  // =========================================================================
  let lastFrame = performance.now();

  function render(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    simTime += dt;

    breakdown += (targetBreakdown - breakdown) * Math.min(1, dt * 5.2);
    if (Math.abs(targetBreakdown - breakdown) < 0.001) breakdown = targetBreakdown;
    const easeB = easeOutCubic(breakdown);

    if (shockwave > 0) shockwave = Math.max(0, shockwave - dt * 1.45);

    if (!isDragging) {
      if (autoSpin) {
        rotY += dt * (isBroken ? 0.14 : 0.34);
        rotX += Math.sin(simTime * 0.4) * dt * 0.04;
      }
      rotY += velY;
      rotX += velX;
      velX *= 0.92;
      velY *= 0.92;
    }

    ctx.clearRect(0, 0, width, height);

    // Subtle quantum background dust
    stars.forEach((s) => {
      const tw = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(simTime * 1.6 + s.twinkle));
      const px = width * 0.5 + ((s.x + rotY * 0.08 * s.z) % 1.15) * width * 0.52;
      const py = height * 0.5 + ((s.y + rotX * 0.08 * s.z) % 1.15) * height * 0.52;
      ctx.fillStyle =
        s.hue === 'blue'
          ? `rgba(0, 200, 255, ${tw})`
          : s.hue === 'red'
          ? `rgba(255, 65, 85, ${tw * 0.85})`
          : `rgba(255, 255, 255, ${tw * 0.7})`;
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    const fitScale = Math.min(width, height) / 470;
    const cx = width * 0.5;
    const cy = height * 0.5;

    const coreGlowR = (135 + easeB * 55) * fitScale;
    const coreAura = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreGlowR);
    coreAura.addColorStop(0, `rgba(255, 36, 56, ${0.22 - easeB * 0.06})`);
    coreAura.addColorStop(0.45, `rgba(30, 144, 255, ${0.09 + easeB * 0.04})`);
    coreAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = coreAura;
    ctx.beginPath();
    ctx.arc(cx, cy, coreGlowR, 0, Math.PI * 2);
    ctx.fill();

    if (shockwave > 0) {
      const swProgress = 1 - shockwave;
      const swR = (20 + swProgress * 220) * fitScale;
      ctx.save();
      ctx.strokeStyle = isBroken
        ? `rgba(255, 50, 70, ${shockwave * 0.8})`
        : `rgba(0, 210, 255, ${shockwave * 0.7})`;
      ctx.lineWidth = 2.5 * shockwave;
      ctx.beginPath();
      ctx.arc(cx, cy, swR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(0, 180, 255, ${shockwave * 0.5})`;
      ctx.lineWidth = 1.5 * shockwave;
      ctx.beginPath();
      ctx.arc(cx, cy, swR * 1.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawOrbitalRings(half) {
      const segs = 76;
      shells.forEach((shell) => {
        const ringR = shell.radius * (1 + easeB * 0.42) * fitScale;
        const alphaBase = (0.72 - shell.index * 0.05) * (1 - easeB * 0.72);
        if (alphaBase <= 0.03) return;

        ctx.save();
        ctx.beginPath();
        let penDown = false;
        for (let i = 0; i <= segs; i++) {
          const theta = (i / segs) * Math.PI * 2;
          const rotPt = rotate3D(shellPoint(shell, theta, ringR), rotX, rotY);
          const isBack = rotPt.z > 0;
          if ((half === 'back' && isBack) || (half === 'front' && !isBack)) {
            const p = projectMain(rotPt);
            if (!penDown) {
              ctx.moveTo(p.sx, p.sy);
              penDown = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            penDown = false;
          }
        }
        if (easeB > 0.12) {
          ctx.setLineDash([8, 10]);
          ctx.lineDashOffset = -simTime * 28;
        }
        ctx.strokeStyle =
          half === 'front'
            ? `rgba(0, 210, 255, ${Math.min(1, alphaBase * 1.15)})`
            : `rgba(30, 118, 255, ${alphaBase * 0.52})`;
        ctx.lineWidth = (half === 'front' ? 2.1 : 1.35) * Math.max(0.85, fitScale);
        if (half === 'front') {
          ctx.shadowColor = '#00BFFF';
          ctx.shadowBlur = 12;
        }
        ctx.stroke();
        ctx.restore();
      });
    }

    drawOrbitalRings('back');

    const renderItems = [];
    if (currentElement.number === 1) {
      const protonScale = 1 - easeB * 0.85;
      if (protonScale > 0.08) {
        const pt = projectMain({ x: 0, y: 0, z: 0 });
        renderItems.push({
          type: 'proton',
          sx: pt.sx, sy: pt.sy, z: pt.z,
          r: 26 * fitScale * pt.scale * Math.max(0.25, 1 - easeB * 0.65),
          alpha: Math.max(0, 1 - easeB * 1.1),
        });
      }
      if (easeB > 0.04) {
        const projectedQuarks = quarkParticles.map((q) => {
          const wobbleX = Math.sin(simTime * 2.2 + q.phase) * 5 * easeB;
          const wobbleY = Math.cos(simTime * 1.9 + q.phase) * 5 * easeB;
          const pos = rotate3D(
            { x: (q.x * easeB + wobbleX) * fitScale, y: (q.y * easeB + wobbleY) * fitScale, z: q.z * easeB * fitScale },
            rotX, rotY
          );
          return { q, pr: projectMain(pos) };
        });

        ctx.save();
        ctx.strokeStyle = `rgba(255, 80, 100, ${easeB * 0.55})`;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 5]);
        ctx.lineDashOffset = -simTime * 24;
        for (let i = 0; i < projectedQuarks.length; i++) {
          const a = projectedQuarks[i].pr;
          const b = projectedQuarks[(i + 1) % projectedQuarks.length].pr;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
        ctx.restore();

        projectedQuarks.forEach(({ q, pr }) => {
          renderItems.push({
            type: 'quark',
            sx: pr.sx, sy: pr.sy, z: pr.z,
            r: 13 * fitScale * pr.scale * (0.35 + 0.65 * easeB),
            color: q.color, alpha: easeB, label: q.label,
          });
        });
      }
    } else {
      nucleons.forEach((n) => {
        const wob = easeB * 4.5;
        const px = (n.x + n.explodeX * easeB + Math.sin(simTime * 1.8 + n.phase) * wob) * fitScale;
        const py = (n.y + n.explodeY * easeB + Math.cos(simTime * 1.6 + n.phase) * wob) * fitScale;
        const pz = (n.z + n.explodeZ * easeB + Math.sin(simTime * 1.4 + n.phase) * wob) * fitScale;
        const pr = projectMain(rotate3D({ x: px, y: py, z: pz }, rotX, rotY));
        renderItems.push({ type: n.type, sx: pr.sx, sy: pr.sy, z: pr.z, r: Math.max(3.2, n.radius * fitScale * pr.scale), alpha: 1 });
      });
    }

    shells.forEach((shell) => {
      shell.electrons.forEach((e) => {
        const liveAngle = e.angle + simTime * shell.speed;
        const orbitPos = shellPoint(shell, liveAngle, shell.radius * fitScale);
        const burstPos = {
          x: e.burstDir.x * e.burstDist * fitScale + Math.sin(simTime * 1.9 + e.phase) * 6,
          y: e.burstDir.y * e.burstDist * fitScale + Math.cos(simTime * 1.7 + e.phase) * 6,
          z: e.burstDir.z * e.burstDist * fitScale,
        };
        const mixed = {
          x: orbitPos.x + (burstPos.x - orbitPos.x) * easeB,
          y: orbitPos.y + (burstPos.y - orbitPos.y) * easeB,
          z: orbitPos.z + (burstPos.z - orbitPos.z) * easeB,
        };
        const pr = projectMain(rotate3D(mixed, rotX, rotY));

        if (easeB < 0.85 && shells.length <= 4) {
          const trailSteps = shells.length === 1 ? 16 : 8;
          ctx.save();
          ctx.beginPath();
          for (let t = 0; t <= trailSteps; t++) {
            const ta = liveAngle - (t / trailSteps) * (shell.speed > 0 ? 0.52 : -0.52);
            const tpr = projectMain(rotate3D(shellPoint(shell, ta, shell.radius * fitScale), rotX, rotY));
            if (t === 0) ctx.moveTo(tpr.sx, tpr.sy);
            else ctx.lineTo(tpr.sx, tpr.sy);
          }
          ctx.strokeStyle = `rgba(0, 210, 255, ${(1 - easeB) * 0.45})`;
          ctx.lineWidth = (shells.length === 1 ? 3.2 : 1.9) * fitScale;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        }

        const baseR = shells.length === 1 ? 8.2 : Math.max(4.4, 6.8 - shells.length * 0.4);
        renderItems.push({
          type: 'electron', sx: pr.sx, sy: pr.sy, z: pr.z,
          r: baseR * fitScale * pr.scale, alpha: 1,
          label: currentElement.number === 1 ? 'e⁻ (−1e)' : null,
        });
      });
    });

    renderItems.sort((a, b) => b.z - a.z);
    const labelsToDraw = [];
    renderItems.forEach((item) => {
      if (item.type === 'proton') {
        drawGlowingSphereOn(ctx, item.sx, item.sy, item.r, '#FF4054', '#C41024', 'rgba(255, 36, 56, 0.52)', item.alpha);
      } else if (item.type === 'neutron') {
        drawGlowingSphereOn(ctx, item.sx, item.sy, item.r, '#B02E40', '#690D19', 'rgba(161, 18, 36, 0.36)', item.alpha);
      } else if (item.type === 'quark') {
        drawGlowingSphereOn(ctx, item.sx, item.sy, item.r, item.color, '#8E1326', 'rgba(255, 65, 85, 0.58)', item.alpha);
        if (item.label && easeB > 0.3) {
          labelsToDraw.push({ x: item.sx, y: item.sy - item.r - 15, text: item.label, border: 'rgba(255,60,80,0.65)', color: '#FFD3D8', alpha: Math.min(1, (easeB - 0.3) / 0.5) });
        }
      } else if (item.type === 'electron') {
        drawBlueElectronOn(ctx, item.sx, item.sy, item.r, item.alpha);
        if (item.label && easeB > 0.3) {
          labelsToDraw.push({ x: item.sx, y: item.sy - item.r - 15, text: item.label, border: 'rgba(0,210,255,0.65)', color: '#CCF2FF', alpha: Math.min(1, (easeB - 0.3) / 0.5) });
        }
      }
    });

    drawOrbitalRings('front');
    labelsToDraw.forEach((l) => drawFloatingLabelOn(ctx, width, height, l.x, l.y, l.text, l.border, l.color, l.alpha));

    const ui = window.tUI(currentLang);
    if (currentElement.number > 1 && easeB > 0.38) {
      const a = Math.min(1, (easeB - 0.38) / 0.45);
      drawFloatingLabelOn(ctx, width, height, cx - 108 * fitScale, cy - 126 * fitScale, `${currentElement.protons} ${ui.protons} (p⁺)`, 'rgba(255,36,56,0.65)', '#FFD3D8', a);
      drawFloatingLabelOn(ctx, width, height, cx + 112 * fitScale, cy - 126 * fitScale, `${currentElement.neutrons} ${ui.neutrons} (n⁰)`, 'rgba(184,41,61,0.65)', '#F2BAC2', a);
      drawFloatingLabelOn(ctx, width, height, cx, cy + 130 * fitScale, `${currentElement.protons} ${ui.electrons} (e⁻)`, 'rgba(0,210,255,0.65)', '#CCF2FF', a);
    }

    if (hoverAtom && !isBroken) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 65, 85, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, 48 * fitScale + Math.sin(simTime * 5) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    renderReactionFrame(dt);
    requestAnimationFrame(render);
  }

  // =========================================================================
  // Multilingual UI & Element Updates
  // =========================================================================
  function formatTemp(kelvin) {
    if (kelvin == null) return 'N/A';
    const c = kelvin - 273.15;
    return `${kelvin.toFixed(kelvin < 100 ? 1 : 0)} K (${c.toFixed(0)} °C)`;
  }

  function updateElementHeader(el) {
    const ui = window.tUI(currentLang);
    atomNumberBadge.textContent = `Z = ${el.number}`;
    atomSymbolTitle.textContent = el.symbol;
    atomNameTitle.textContent = displayElementName(el);
    atomCategoryBadge.textContent = window.tCategory(el.category, currentLang);
    navElPill.textContent = `${String(el.number).padStart(3, '0')} · ${el.symbol}`;
    atomPhaseBadge.textContent = `${window.tPhase(el.phase, currentLang).toUpperCase()} · STP`;
    atomPhaseBadge.className = `phase-pill phase-${el.phase}`;
    atomHint.textContent = isBroken ? ui.hintBroken : ui.hintAssembled;
    hudStateText.textContent = isBroken ? ui.stateBroken : ui.stateAssembled;
    toggleBreakdownLabel.textContent = isBroken ? ui.reassemble : ui.breakDown;
  }

  function elementPhotonEv(el) {
    return el.wavelengthNm > 0 ? 1239.841984 / el.wavelengthNm : null;
  }

  function wavelengthColor(nm) {
    if (!(nm > 0)) return '#8995a5';
    if (nm < 380) return '#875dff';
    if (nm > 780) return '#e54d3e';
    return `hsl(${Math.round(270 - (nm - 380) * 270 / 400)} 88% 62%)`;
  }

  function displayElementName(el) {
    return elementEdits[el.symbol]?.name || window.tElementName(el, currentLang);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function updateInfoPanel(el) {
    const ui = window.tUI(currentLang);
    const localName = displayElementName(el);
    panelTitle.innerHTML = `${escapeHtml(localName)} <span class="panel-sym">${el.symbol}</span>`;

    // Real-Life Specimen Image
    const app = window.getElementAppearance(el, currentLang);
    panelSpecimenImg.onerror = () => {
      panelSpecimenImg.onerror = null;
      panelSpecimenImg.src = app.fallbackSrc;
      panelPhotoBadge.textContent = ui.synthLabel;
    };
    panelSpecimenImg.src = app.imgSrc;
    specimenRotation.value = '0';
    panelSpecimenImg.style.transform = 'rotate(0deg)';
    specimenRotationValue.value = '0°';
    panelSpecimenImg.alt = `${localName} (${el.symbol}) — ${app.desc}`;
    panelPhotoBadge.textContent = app.hasPhoto ? ui.photoLabel : ui.synthLabel;
    panelSpecimenDesc.textContent = app.desc;

    panelConfig.textContent = el.config;
    panelShells.innerHTML = el.shells
      .map((count, i) => `<span class="shell-chip">${SHELL_NAMES[i] || `n${i + 1}`}: ${count}</span>`)
      .join('');

    panelMassNum.textContent = String(el.massNumber);
    panelProtons.textContent = String(el.protons);
    panelNeutrons.textContent = String(el.neutrons);
    panelElectrons.textContent = String(el.protons);
    panelNucleonFormula.textContent = `${el.protons} p⁺ + ${el.neutrons} n⁰`;

    const total = Math.max(1, el.protons + el.neutrons);
    ratioProtons.style.width = `${(el.protons / total) * 100}%`;
    ratioNeutrons.style.width = `${(el.neutrons / total) * 100}%`;

    quarkNote.textContent = el.number === 1 ? ui.quarkNoteH : '';

    const props = [
      [ui.atomicMass, `${el.mass} u`],
      [ui.stateSTP, window.tPhase(el.phase, currentLang)],
      [ui.category, window.tCategory(el.category, currentLang)],
      [ui.eneg, el.eneg != null ? `${el.eneg.toFixed(2)} (Pauling)` : 'N/A'],
      [ui.density, el.density || 'Unknown'],
      [ui.shellsLabel, `${el.shells.length}`],
      [ui.meltPt, formatTemp(el.meltK)],
      [ui.boilPt, formatTemp(el.boilK)],
      ['Spectral wavelength', el.wavelengthNm ? `${el.wavelengthNm} nm` : 'Not set'],
      ['Photon energy', elementPhotonEv(el) ? `${elementPhotonEv(el).toFixed(3)} eV` : 'Not set'],
    ];

    panelPropsGrid.innerHTML = props
      .map(([k, v]) => `<div class="prop-item"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');

    panelNote.textContent = window.tRole(el, currentLang);
  }

  specimenRotation.addEventListener('input', () => {
    const degrees = Number(specimenRotation.value);
    panelSpecimenImg.style.transform = `rotate(${degrees}deg)`;
    specimenRotationValue.value = `${degrees}°`;
  });

  function applyStaticTranslations() {
    const ui = window.tUI(currentLang);
    const meta = window.I18N_LANGS.find((l) => l.code === currentLang) || window.I18N_LANGS[0];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = meta.dir === 'rtl' ? 'rtl' : 'ltr';

    const setTxt = (id, val) => {
      const node = document.getElementById(id);
      if (node) node.textContent = val;
    };

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (ui[k]) el.textContent = ui[k];
    });

    setTxt('moreTabText', ui.more);
    setTxt('reactionTabText', ui.reactions);
    setTxt('panelKicker', ui.panelKicker);
    setTxt('panelRealLifeLabel', ui.realLife);
    setTxt('panelConfigLabel', ui.config);
    setTxt('panelNucleonPrefix', ui.nucleons);
    setTxt('lblProtons', ui.protons);
    setTxt('lblNeutrons', ui.neutrons);
    setTxt('lblElectrons', ui.electrons);
    setTxt('panelPropsLabel', ui.properties);
    setTxt('panelRoleLabel', ui.chemEngRole);
    toggleSpinBtn.textContent = autoSpin ? ui.pauseSpin : ui.resumeSpin;

    setTxt('tableKicker', ui.tableKicker);
    setTxt('tableTitle', ui.tableTitle);
    setTxt('tableSub', ui.tableSub);
    elementSearch.placeholder = ui.searchPh;
    setTxt('filterAllBtn', ui.all118);
    setTxt('filterSolidLbl', ui.solid);
    setTxt('filterLiquidLbl', ui.liquid);
    setTxt('filterGasLbl', ui.gas);
    setTxt('legSolid', ui.solid);
    setTxt('legLiquid', ui.liquid);
    setTxt('legGas', ui.gas);
    setTxt('footerLeft', ui.footerLeft);

    setTxt('eng1Kicker', ui.eng1Kicker);
    setTxt('eng1Title', ui.eng1Title);
    setTxt('eng1Desc', ui.eng1Desc);
    setTxt('eng2Kicker', ui.eng2Kicker);
    setTxt('eng2Title', ui.eng2Title);
    setTxt('eng2Desc', ui.eng2Desc);
    setTxt('eng3Kicker', ui.eng3Kicker);
    setTxt('eng3Title', ui.eng3Title);
    setTxt('eng3Desc', ui.eng3Desc);

    setTxt('rxKicker', ui.rxKicker);
    setTxt('rxTitle', ui.rxTitle);
    setTxt('rxSub', ui.rxSub);
    setTxt('rxPresetsLabel', ui.rxPresets);
    rxAddSlotBtn.textContent = ui.rxAdd;
    rxCombineBtn.textContent = ui.rxCombine;
    rxReplayBtn.textContent = ui.rxReplay;
    rxClearBtn.textContent = ui.rxClear;
    setTxt('rxEqLabel', ui.rxEquation);

    updateElementHeader(currentElement);
    updateInfoPanel(currentElement);
    buildPeriodicTable();
    buildReactionSlots();
    updateReactionResultCard();
  }

  // Optional live Google Website Translate trigger for ANY language worldwide
  let webTranslateLoaded = false;
  function enableWebTranslate() {
    const bar = document.getElementById('google_translate_element');
    if (bar) bar.hidden = false;
    if (webTranslateLoaded) return;
    webTranslateLoaded = true;
    window.googleTranslateElementInit = function () {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          { pageLanguage: 'en', layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE },
          'google_translate_element'
        );
      }
    };
    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.head.appendChild(script);
  }

  langSelect.addEventListener('change', () => {
    if (langSelect.value === '__web__') {
      enableWebTranslate();
      langSelect.value = currentLang;
      return;
    }
    currentLang = langSelect.value;
    const bar = document.getElementById('google_translate_element');
    if (bar) bar.hidden = true;
    applyStaticTranslations();
  });

  // =========================================================================
  // Atom Interaction Controls
  // =========================================================================
  function setBrokenState(broken, forceOpenPanel = false) {
    isBroken = broken;
    targetBreakdown = broken ? 1 : 0;
    shockwave = 1;

    hudStateChip.classList.toggle('is-broken', broken);
    toggleBreakdownBtn.classList.toggle('is-broken', broken);
    updateElementHeader(currentElement);

    if (broken || forceOpenPanel) {
      stageLayout.classList.add('has-panel');
      infoPanel.setAttribute('aria-hidden', 'false');
    } else {
      stageLayout.classList.remove('has-panel');
      infoPanel.setAttribute('aria-hidden', 'true');
    }
    requestAnimationFrame(resizeCanvas);
    setTimeout(resizeCanvas, 220);
    setTimeout(resizeCanvas, 460);
  }

  function selectElement(atomicNumber, openPanel = true, scrollToStage = false) {
    const el = ELEMENTS.find((e) => e.number === atomicNumber);
    if (!el) return;
    currentElement = el;

    buildAtom(el);
    isBroken = false;
    targetBreakdown = 0;
    shockwave = 0.85;
    hudStateChip.classList.remove('is-broken');
    toggleBreakdownBtn.classList.remove('is-broken');
    updateElementHeader(el);
    updateInfoPanel(el);

    if (openPanel) {
      stageLayout.classList.add('has-panel');
      infoPanel.setAttribute('aria-hidden', 'false');
    }

    document.querySelectorAll('.el-tile').forEach((tile) => {
      tile.classList.toggle('is-selected', Number(tile.dataset.z) === el.number);
    });

    requestAnimationFrame(resizeCanvas);
    setTimeout(resizeCanvas, 240);

    if (scrollToStage) {
      document.getElementById('stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    velX = 0;
    velY = 0;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const dist = Math.hypot(e.clientX - rect.left - rect.width * 0.5, e.clientY - rect.top - rect.height * 0.5);
    hoverAtom = dist < Math.min(rect.width, rect.height) * 0.34;
    canvas.classList.toggle('hover-atom', hoverAtom && !isDragging);

    if (!isDragging) return;
    const dx = e.clientX - lastPtrX;
    const dy = e.clientY - lastPtrY;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) dragMoved = true;

    rotY += dx * 0.008;
    rotX = Math.max(-1.45, Math.min(1.45, rotX + dy * 0.008));
    velY = dx * 0.003;
    velX = dy * 0.003;
  });

  canvas.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    if (!dragMoved) setBrokenState(!isBroken, !isBroken);
  });

  canvas.addEventListener('pointerleave', () => {
    hoverAtom = false;
    canvas.classList.remove('hover-atom');
  });

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setBrokenState(!isBroken, !isBroken);
    }
  });

  toggleBreakdownBtn.addEventListener('click', () => setBrokenState(!isBroken, !isBroken));
  closePanelBtn.addEventListener('click', () => setBrokenState(false, false));
  toggleSpinBtn.addEventListener('click', () => {
    autoSpin = !autoSpin;
    toggleSpinBtn.setAttribute('aria-pressed', String(autoSpin));
    toggleSpinBtn.textContent = autoSpin ? window.tUI(currentLang).pauseSpin : window.tUI(currentLang).resumeSpin;
  });
  resetViewBtn.addEventListener('click', () => { rotX = 0.34; rotY = -0.25; velX = 0; velY = 0; });
  btnPrev.addEventListener('click', () => selectElement(currentElement.number > 1 ? currentElement.number - 1 : 118, stageLayout.classList.contains('has-panel'), false));
  btnNext.addEventListener('click', () => selectElement(currentElement.number < 118 ? currentElement.number + 1 : 1, stageLayout.classList.contains('has-panel'), false));
  brandReset.addEventListener('click', (e) => { e.preventDefault(); selectElement(1, false, true); setBrokenState(false, false); });

  // =========================================================================
  // Reaction Lab Controls
  // =========================================================================
  function populateBecherSelectors() {
    [becherA, becherB].forEach((select, i) => {
      select.replaceChildren(...ELEMENTS.map((el) => {
        const option = document.createElement('option');
        option.value = el.symbol;
        option.textContent = `${el.symbol} — ${el.name}`;
        return option;
      }));
      select.value = i === 0 ? 'H' : 'O';
    });
  }

  const productTransitions = {
    H2O: { melt: 273.15, boil: 373.15 }, NaCl: { melt: 1074, boil: 1738 }, NH3: { melt: 195.4, boil: 239.8 },
    CH4: { melt: 90.7, boil: 111.7 }, CO2: { melt: 216.6, boil: 194.7 },
  };
  function updateBecherState() {
    const kelvin = Number(becherTemperature.value);
    becherTemperatureValue.value = `${kelvin} K`;
    becherTemperatureValue.textContent = `${kelvin} K`;
    if (!becherReaction) return;
    const formula = becherReaction.productFormula.replace(/[₂₃₄₅₆₇₈₉]/g, (d) => String('₂₃₄₅₆₇₈₉'.indexOf(d) + 2));
    const limits = productTransitions[formula];
    let state = becherReaction.phase || 'unknown';
    if (limits) {
      if (limits.melt > limits.boil) state = kelvin < limits.boil ? 'solid' : kelvin < limits.melt ? 'liquid' : 'gas';
      else state = kelvin < limits.melt ? 'solid' : kelvin < limits.boil ? 'liquid' : 'gas';
    }
    becherVisual.dataset.state = state;
    becherState.textContent = limits ? `${state[0].toUpperCase()}${state.slice(1)} at ${kelvin} K` : `${state[0].toUpperCase()}${state.slice(1)} · transition temperatures unavailable`;
    becherVisual.style.setProperty('--fill', state === 'gas' ? '18%' : state === 'solid' ? '48%' : '68%');
  }
  becherRun.addEventListener('click', () => {
    const symbols = [becherA.value, becherB.value];
    becherReaction = window.findReaction(symbols);
    if (!becherReaction) {
      becherProduct.textContent = 'No product in the reaction database';
      becherEquation.textContent = `${symbols.join(' + ')} → no modeled reaction`;
      becherState.textContent = 'No modeled reaction';
      becherVisual.dataset.state = 'empty';
      return;
    }
    becherProduct.textContent = `${becherReaction.names[currentLang] || becherReaction.names.en} (${becherReaction.productFormula})`;
    becherEquation.textContent = becherReaction.formula;
    updateBecherState();
  });
  becherTemperature.addEventListener('input', updateBecherState);

  function buildReactionSlots() {
    rxSlots.innerHTML = '';
    rxSelected.forEach((sym, idx) => {
      if (idx > 0) {
        const plus = document.createElement('span');
        plus.className = 'rx-plus';
        plus.textContent = '+';
        rxSlots.appendChild(plus);
      }
      const wrap = document.createElement('div');
      wrap.className = 'rx-slot';

      const sel = document.createElement('select');
      sel.setAttribute('aria-label', `Element ${idx + 1}`);
      ELEMENTS.forEach((el) => {
        const opt = document.createElement('option');
        opt.value = el.symbol;
        opt.textContent = `${el.number}. ${el.symbol} — ${window.tElementName(el, currentLang)}`;
        if (el.symbol === sym) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener('change', () => {
        rxSelected[idx] = sel.value;
      });
      wrap.appendChild(sel);

      if (rxSelected.length > 2) {
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'rx-slot-remove';
        rm.textContent = '×';
        rm.title = 'Remove';
        rm.addEventListener('click', () => {
          rxSelected.splice(idx, 1);
          buildReactionSlots();
        });
        wrap.appendChild(rm);
      }
      rxSlots.appendChild(wrap);
    });
    rxAddSlotBtn.disabled = rxSelected.length >= 4;
  }

  function updateReactionResultCard() {
    const ui = window.tUI(currentLang);
    const uniqueSyms = [...new Set(rxSelected.filter(Boolean))];
    const rx = rxActiveReaction;

    if (!rx) {
      // Never an error! Display purple combined name & "Result: Nothing"
      rxResultCard.classList.add('is-nothing');
      rxNothingBadge.hidden = false;
      rxNothingBadge.textContent = ui.rxNothing;
      rxEquation.textContent = `${uniqueSyms.join(' + ')} → ∅`;
      const localNames = uniqueSyms
        .map((s) => {
          const el = ELEMENTS.find((e) => e.symbol === s);
          return el ? window.tElementName(el, currentLang) : s;
        })
        .join(' + ');
      rxProductName.innerHTML = `${localNames} <span class="rx-prod-formula">(${ui.rxNoResultTitle})</span>`;
      rxMetaGrid.innerHTML = `
        <div class="prop-item"><span>${ui.rxHybrid}</span><strong>—</strong></div>
        <div class="prop-item"><span>${ui.rxGeom}</span><strong>—</strong></div>
        <div class="prop-item"><span>${ui.rxAngle}</span><strong>—</strong></div>
        <div class="prop-item"><span>${ui.rxBondType}</span><strong>${ui.rxNoResultTitle}</strong></div>
      `;
      rxDesc.textContent = ui.rxNoResultDesc;
      return;
    }

    rxResultCard.classList.remove('is-nothing');
    rxNothingBadge.hidden = true;
    rxEquation.textContent = rx.formula;
    const prodName = rx.names[currentLang] || rx.names.en;
    const geomText = rx.geometry[currentLang] || rx.geometry.en;
    const propText = rx.properties[currentLang] || rx.properties.en;
    rxProductName.innerHTML = `${prodName} <span class="rx-prod-formula">${rx.productFormula}</span>`;
    rxMetaGrid.innerHTML = `
      <div class="prop-item"><span>${ui.rxHybrid}</span><strong>${rx.hybridization}</strong></div>
      <div class="prop-item"><span>${ui.rxGeom}</span><strong>${geomText}</strong></div>
      <div class="prop-item"><span>${ui.rxAngle}</span><strong>${rx.bondAngle}</strong></div>
      <div class="prop-item"><span>${ui.rxBondType}</span><strong>${rx.bondType}</strong></div>
      <div class="prop-item"><span>${ui.rxEnthalpy}</span><strong>${rx.enthalpy}</strong></div>
      <div class="prop-item"><span>${ui.rxMolar}</span><strong>${rx.molarMass}</strong></div>
    `;
    rxDesc.textContent = propText;
  }

  function runReaction() {
    rxActiveReaction = window.findReaction(rxSelected);
    rxAnimProgress = 0;
    rxFlash = 0;
    updateReactionResultCard();
    resizeCanvas();
  }

  rxAddSlotBtn.addEventListener('click', () => {
    if (rxSelected.length >= 4) return;
    rxSelected.push('O');
    buildReactionSlots();
  });

  rxCombineBtn.addEventListener('click', runReaction);
  rxReplayBtn.addEventListener('click', () => { rxAnimProgress = 0; rxFlash = 0; });
  rxClearBtn.addEventListener('click', () => {
    rxSelected = ['H', 'O'];
    buildReactionSlots();
    runReaction();
  });

  document.querySelectorAll('.rx-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      rxSelected = chip.dataset.rx.split(',');
      buildReactionSlots();
      runReaction();
    });
  });

  // Toggle Periodic Table ("More") & Reaction Lab ("Reactions")
  function togglePeriodicTable(forceOpen = null) {
    const nextOpen = forceOpen !== null ? forceOpen : periodicSection.hidden;
    periodicSection.hidden = !nextOpen;
    moreTabBtn.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) {
      periodicSection.classList.remove('is-open');
      void periodicSection.offsetWidth;
      periodicSection.classList.add('is-open');
      setTimeout(() => periodicSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function toggleReactionLab(forceOpen = null) {
    const nextOpen = forceOpen !== null ? forceOpen : reactionSection.hidden;
    reactionSection.hidden = !nextOpen;
    reactionTabBtn.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) {
      reactionSection.classList.remove('is-open');
      void reactionSection.offsetWidth;
      reactionSection.classList.add('is-open');
      requestAnimationFrame(() => {
        resizeCanvas();
        runReaction();
      });
      setTimeout(() => {
        resizeCanvas();
        reactionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  moreTabBtn.addEventListener('click', () => togglePeriodicTable());
  reactionTabBtn.addEventListener('click', () => toggleReactionLab());
  navPeriodicBtn.addEventListener('click', () => togglePeriodicTable(true));

  // =========================================================================
  // Full 118-Element Futuristic Periodic Table
  // =========================================================================
  function openElementEditor(el) {
    editingElement = el;
    editElementTitle.textContent = `${el.number}. ${el.symbol} — ${el.name}`;
    elementEditForm.elements.name.value = el.name;
    elementEditForm.elements.category.value = el.category;
    elementEditForm.elements.phase.value = el.phase;
    elementEditForm.elements.mass.value = el.mass;
    wavelengthInput.value = el.wavelengthNm || '';
    photonEnergyInput.value = elementPhotonEv(el)?.toFixed(5) || '';
    elementEditDialog.showModal();
  }

  wavelengthInput.addEventListener('input', () => {
    photonEnergyInput.value = wavelengthInput.value ? (1239.841984 / Number(wavelengthInput.value)).toFixed(5) : '';
  });
  photonEnergyInput.addEventListener('input', () => {
    wavelengthInput.value = photonEnergyInput.value ? (1239.841984 / Number(photonEnergyInput.value)).toFixed(3) : '';
  });
  elementEditForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!editingElement) return;
    const data = new FormData(elementEditForm);
    Object.assign(editingElement, {
      name: String(data.get('name')).trim(),
      category: String(data.get('category')).trim(),
      phase: String(data.get('phase')),
      mass: Number(data.get('mass')),
      massNumber: Math.round(Number(data.get('mass'))),
      wavelengthNm: data.get('wavelengthNm') ? Number(data.get('wavelengthNm')) : null,
    });
    editingElement.neutrons = Math.max(0, editingElement.massNumber - editingElement.number);
    elementEdits[editingElement.symbol] = {
      name: editingElement.name, category: editingElement.category, phase: editingElement.phase,
      mass: editingElement.mass, massNumber: editingElement.massNumber,
      neutrons: editingElement.neutrons, wavelengthNm: editingElement.wavelengthNm,
    };
    localStorage.setItem('chemeng-element-edits', JSON.stringify(elementEdits));
    elementEditDialog.close();
    buildPeriodicTable();
    if (currentElement === editingElement) {
      updateElementHeader(currentElement);
      updateInfoPanel(currentElement);
    }
  });

  editTableBtn.addEventListener('click', () => {
    tableEditMode = !tableEditMode;
    editTableBtn.setAttribute('aria-pressed', String(tableEditMode));
    editTableBtn.textContent = tableEditMode ? 'Done editing' : 'Edit table';
    tableEditHelp.hidden = !tableEditMode;
    ptableGrid.classList.toggle('is-editing', tableEditMode);
  });
  resetTableBtn.hidden = !Object.keys(elementEdits).length;
  resetTableBtn.addEventListener('click', () => {
    ELEMENTS.forEach((el, index) => Object.assign(el, originalElements[index]));
    elementEdits = {};
    localStorage.removeItem('chemeng-element-edits');
    resetTableBtn.hidden = true;
    buildPeriodicTable();
    updateElementHeader(currentElement);
    updateInfoPanel(currentElement);
  });

  function buildPeriodicTable() {
    const ui = window.tUI(currentLang);
    const frag = document.createDocumentFragment();

    const phLa = document.createElement('div');
    phLa.className = 'el-placeholder';
    phLa.style.gridRow = '6';
    phLa.style.gridColumn = '3';
    phLa.innerHTML = '<span>57–71</span>';
    frag.appendChild(phLa);

    const phAc = document.createElement('div');
    phAc.className = 'el-placeholder';
    phAc.style.gridRow = '7';
    phAc.style.gridColumn = '3';
    phAc.innerHTML = '<span>89–103</span>';
    frag.appendChild(phAc);

    const lblLa = document.createElement('div');
    lblLa.className = 'fblock-label';
    lblLa.style.gridRow = '9';
    lblLa.style.gridColumn = '1 / span 3';
    lblLa.textContent = ui.lanthanides;
    frag.appendChild(lblLa);

    const lblAc = document.createElement('div');
    lblAc.className = 'fblock-label';
    lblAc.style.gridRow = '10';
    lblAc.style.gridColumn = '1 / span 3';
    lblAc.textContent = ui.actinides;
    frag.appendChild(lblAc);

    ELEMENTS.forEach((el) => {
      const localName = displayElementName(el);
      const safeName = escapeHtml(localName);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `el-tile phase-${el.phase}${el.number === currentElement.number ? ' is-selected' : ''}`;
      btn.style.gridRow = String(el.row);
      btn.style.gridColumn = String(el.col);
      btn.dataset.z = String(el.number);
      btn.dataset.phase = el.phase;
      btn.dataset.search = `${el.number} ${el.symbol.toLowerCase()} ${el.name.toLowerCase()} ${localName.toLowerCase()} ${el.category.toLowerCase()}`;
      btn.setAttribute('aria-label', `${el.number} ${localName} (${el.symbol}), ${window.tPhase(el.phase, currentLang)}`);
      btn.title = `${localName} (${el.symbol}) · ${window.tPhase(el.phase, currentLang)} · ${el.config}`;
      btn.style.setProperty('--spectral-color', wavelengthColor(el.wavelengthNm));

      btn.innerHTML = `
        <div class="el-top">
          <span>${el.number}</span>
          <i class="el-phase-dot"></i>
        </div>
        <div class="el-sym">${el.symbol}</div>
        <div class="el-name">${safeName}</div>
        <div class="el-spectrum" title="${el.wavelengthNm ? `${el.wavelengthNm} nm · ${(1239.841984 / el.wavelengthNm).toFixed(3)} eV` : 'Set a representative emission wavelength in Edit table'}"><i></i><span>${el.wavelengthNm ? `${el.wavelengthNm} nm · ${(1239.841984 / el.wavelengthNm).toFixed(2)} eV` : 'λ / eV —'}</span></div>
      `;

      btn.addEventListener('click', () => tableEditMode ? openElementEditor(el) : selectElement(el.number, true, true));
      frag.appendChild(btn);
    });

    ptableGrid.innerHTML = '';
    ptableGrid.appendChild(frag);
    applyTableFilter();
  }

  let activePhaseFilter = 'all';
  function applyTableFilter() {
    const q = (elementSearch.value || '').trim().toLowerCase();
    document.querySelectorAll('.el-tile').forEach((tile) => {
      const matchPhase = activePhaseFilter === 'all' || tile.dataset.phase === activePhaseFilter;
      const matchQuery = !q || tile.dataset.search.includes(q);
      tile.classList.toggle('is-dimmed', !(matchPhase && matchQuery));
    });
  }

  stateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activePhaseFilter = btn.dataset.phase;
      stateBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      applyTableFilter();
    });
  });

  elementSearch.addEventListener('input', applyTableFilter);

  // =========================================================================
  // Boot Application
  // =========================================================================
  window.addEventListener('resize', resizeCanvas);
  buildAtom(currentElement);
  populateBecherSelectors();
  updateBecherState();
  applyStaticTranslations();
  buildPeriodicTable();
  resizeCanvas();
  requestAnimationFrame(render);
})();
