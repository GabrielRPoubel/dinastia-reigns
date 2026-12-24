import { useEffect, useRef } from 'react';

const MAX_DPR = 2;
const INK_MOTE_COUNT = 28;
const BASE_PETAL_COUNT = 10;
const MAX_PETAL_COUNT = 42;
const EMBER_COUNT = 44;
const LANTERN_COUNT = 14;
const GOLD_FLECK_COUNT = 34;
const INCENSE_RIBBON_COUNT = 5;
const STEPPE_DUST_COUNT = 30;
const CRIMSON_ASH_COUNT = 28;
const LAKE_RIPPLE_COUNT = 18;
const MAX_INK_BURSTS = 6;
const RIDGE_SEGMENTS = 128;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (edge0, edge1, x) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

function lerpRgb(out, target, t) {
  out[0] = lerp(out[0], target[0], t);
  out[1] = lerp(out[1], target[1], t);
  out[2] = lerp(out[2], target[2], t);
}

// Apply cold ashen desaturation when tesouro is critically low
function applyAshDesat(r, g, b, amount) {
  if (amount <= 0.005) return [Math.round(r), Math.round(g), Math.round(b)];
  const lum = r * 0.299 + g * 0.587 + b * 0.114;
  const ashR = lum * 0.96 + 8;
  const ashG = lum * 0.98 + 10;
  const ashB = lum * 1.04 + 14;
  return [
    Math.round(lerp(r, ashR, amount)),
    Math.round(lerp(g, ashG, amount)),
    Math.round(lerp(b, ashB, amount)),
  ];
}

// Deterministic PRNG for harmonious, reproducible compositions
function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Directional critical-faction intensity (ramping smoothly once <= 22 or >= 78)
function getLowCrisisIntensity(value) {
  if (typeof value !== 'number' || Number.isNaN(value) || value > 22) return 0;
  return 0.34 + 0.66 * smoothstep(22, 4, value);
}

function getHighCrisisIntensity(value) {
  if (typeof value !== 'number' || Number.isNaN(value) || value < 78) return 0;
  return 0.34 + 0.66 * smoothstep(78, 96, value);
}

// 6 distinct Dynasty visual worlds for smooth painterly interpolation
const DYNASTY_THEMES = {
  han: {
    ridges: [
      [48, 60, 55],
      [38, 45, 42],
      [31, 32, 29],
      [27, 25, 22],
    ],
    sunCore: [240, 204, 132],
    sunGlow: [220, 178, 102],
    sunCenter: [253, 241, 212],
    sunPos: [0.6, 0.35],
    mistRgb: [249, 241, 225],
    skyWashRgb: [236, 214, 172],
    skyWashAlpha: 0.06,
    petalPalette: [
      [186, 42, 36],
      [202, 58, 46],
      [164, 34, 30],
    ],
    burstAccent: [184, 42, 36],
    ridgeRelief: 1.0,
    cragWeight: 0.0,
    mistScale: 1.0,
    ambientEmber: 0.0,
    ambientDust: 0.0,
  },
  tang: {
    ridges: [
      [112, 78, 44],
      [88, 58, 34],
      [66, 42, 26],
      [48, 30, 20],
    ],
    sunCore: [252, 198, 104],
    sunGlow: [236, 152, 68],
    sunCenter: [255, 243, 206],
    sunPos: [0.57, 0.32],
    mistRgb: [252, 237, 208],
    skyWashRgb: [244, 192, 114],
    skyWashAlpha: 0.11,
    petalPalette: [
      [196, 38, 52],
      [220, 154, 42],
      [172, 28, 44],
    ],
    burstAccent: [194, 118, 28],
    ridgeRelief: 1.06,
    cragWeight: 0.08,
    mistScale: 0.96,
    ambientEmber: 0.0,
    ambientDust: 0.0,
  },
  song: {
    ridges: [
      [40, 86, 76],
      [30, 70, 62],
      [24, 54, 48],
      [19, 40, 36],
    ],
    sunCore: [208, 232, 218],
    sunGlow: [148, 196, 176],
    sunCenter: [242, 250, 245],
    sunPos: [0.63, 0.34],
    mistRgb: [232, 244, 238],
    skyWashRgb: [176, 212, 196],
    skyWashAlpha: 0.095,
    petalPalette: [
      [46, 112, 92],
      [126, 166, 144],
      [36, 86, 72],
    ],
    burstAccent: [32, 102, 84],
    ridgeRelief: 1.12,
    cragWeight: 0.12,
    mistScale: 1.32,
    ambientEmber: 0.0,
    ambientDust: 0.0,
  },
  ming: {
    ridges: [
      [42, 70, 118],
      [32, 56, 100],
      [24, 44, 82],
      [19, 34, 64],
    ],
    sunCore: [228, 238, 250],
    sunGlow: [164, 190, 226],
    sunCenter: [248, 251, 255],
    sunPos: [0.61, 0.31],
    mistRgb: [240, 245, 252],
    skyWashRgb: [184, 204, 232],
    skyWashAlpha: 0.1,
    petalPalette: [
      [42, 82, 144],
      [176, 40, 46],
      [86, 122, 174],
    ],
    burstAccent: [32, 70, 128],
    ridgeRelief: 1.08,
    cragWeight: 0.16,
    mistScale: 1.1,
    ambientEmber: 0.0,
    ambientDust: 0.0,
  },
  qin: {
    ridges: [
      [68, 54, 42],
      [52, 40, 31],
      [38, 29, 24],
      [27, 21, 18],
    ],
    sunCore: [216, 152, 102],
    sunGlow: [176, 108, 64],
    sunCenter: [242, 216, 186],
    sunPos: [0.56, 0.37],
    mistRgb: [228, 218, 200],
    skyWashRgb: [188, 148, 114],
    skyWashAlpha: 0.095,
    petalPalette: [
      [164, 62, 40],
      [136, 78, 46],
      [114, 42, 32],
    ],
    burstAccent: [156, 54, 34],
    ridgeRelief: 1.24,
    cragWeight: 0.42,
    mistScale: 0.84,
    ambientEmber: 0.28,
    ambientDust: 0.0,
  },
  yuan: {
    ridges: [
      [56, 70, 98],
      [44, 56, 82],
      [35, 45, 66],
      [27, 35, 52],
    ],
    sunCore: [224, 234, 248],
    sunGlow: [162, 182, 214],
    sunCenter: [246, 250, 255],
    sunPos: [0.65, 0.28],
    mistRgb: [232, 238, 247],
    skyWashRgb: [174, 194, 224],
    skyWashAlpha: 0.105,
    petalPalette: [
      [168, 128, 84],
      [120, 138, 164],
      [186, 164, 130],
    ],
    burstAccent: [46, 72, 114],
    ridgeRelief: 0.72,
    cragWeight: -0.18,
    mistScale: 0.9,
    ambientEmber: 0.0,
    ambientDust: 0.62,
  },
};

function cloneTheme(theme) {
  return {
    ridges: theme.ridges.map((c) => [...c]),
    sunCore: [...theme.sunCore],
    sunGlow: [...theme.sunGlow],
    sunCenter: [...theme.sunCenter],
    sunPos: [...theme.sunPos],
    mistRgb: [...theme.mistRgb],
    skyWashRgb: [...theme.skyWashRgb],
    skyWashAlpha: theme.skyWashAlpha,
    petalPalette: theme.petalPalette.map((c) => [...c]),
    burstAccent: [...theme.burstAccent],
    ridgeRelief: theme.ridgeRelief,
    cragWeight: theme.cragWeight,
    mistScale: theme.mistScale,
    ambientEmber: theme.ambientEmber,
    ambientDust: theme.ambientDust,
  };
}

function easeTheme(current, target, t) {
  for (let i = 0; i < current.ridges.length; i += 1) {
    lerpRgb(current.ridges[i], target.ridges[i], t);
  }
  lerpRgb(current.sunCore, target.sunCore, t);
  lerpRgb(current.sunGlow, target.sunGlow, t);
  lerpRgb(current.sunCenter, target.sunCenter, t);
  current.sunPos[0] = lerp(current.sunPos[0], target.sunPos[0], t);
  current.sunPos[1] = lerp(current.sunPos[1], target.sunPos[1], t);
  lerpRgb(current.mistRgb, target.mistRgb, t);
  lerpRgb(current.skyWashRgb, target.skyWashRgb, t);
  current.skyWashAlpha = lerp(current.skyWashAlpha, target.skyWashAlpha, t);
  for (let i = 0; i < current.petalPalette.length; i += 1) {
    lerpRgb(current.petalPalette[i], target.petalPalette[i], t);
  }
  lerpRgb(current.burstAccent, target.burstAccent, t);
  current.ridgeRelief = lerp(current.ridgeRelief, target.ridgeRelief, t);
  current.cragWeight = lerp(current.cragWeight, target.cragWeight, t);
  current.mistScale = lerp(current.mistScale, target.mistScale, t);
  current.ambientEmber = lerp(current.ambientEmber, target.ambientEmber, t);
  current.ambientDust = lerp(current.ambientDust, target.ambientDust, t);
}

// Layered Song-dynasty Shan Shui mountain ridge definitions (back to front, lower ~38% of viewport)
const RIDGE_SPECS = [
  {
    baseY: 0.725,
    amp: 0.115,
    parallaxX: 10,
    parallaxY: 4,
    alphaTop: 0.1,
    alphaMid: 0.062,
    alphaBottom: 0.01,
    poolAlpha: 0.058,
    strokeAlpha: 0.11,
    strokeWidth: 1.0,
    seedPhase: 0.4,
    peakOffset: 0.62,
    peakHeight: 0.095,
    peakWidth: 0.23,
    dianCount: 16,
    dianScale: 0.72,
    harmonics: [
      { freq: 1.25, amp: 0.5, phase: 0.8 },
      { freq: 2.7, amp: 0.26, phase: 2.1 },
      { freq: 5.3, amp: 0.13, phase: 4.3 },
      { freq: 9.7, amp: 0.055, phase: 1.1 },
    ],
  },
  {
    baseY: 0.785,
    amp: 0.105,
    parallaxX: 20,
    parallaxY: 7,
    alphaTop: 0.145,
    alphaMid: 0.086,
    alphaBottom: 0.014,
    poolAlpha: 0.082,
    strokeAlpha: 0.145,
    strokeWidth: 1.15,
    seedPhase: 1.9,
    peakOffset: 0.24,
    peakHeight: 0.09,
    peakWidth: 0.21,
    dianCount: 22,
    dianScale: 0.9,
    harmonics: [
      { freq: 1.5, amp: 0.48, phase: 3.1 },
      { freq: 3.1, amp: 0.25, phase: 0.5 },
      { freq: 6.2, amp: 0.12, phase: 2.7 },
      { freq: 11.4, amp: 0.05, phase: 5.2 },
    ],
  },
  {
    baseY: 0.85,
    amp: 0.09,
    parallaxX: 34,
    parallaxY: 10,
    alphaTop: 0.175,
    alphaMid: 0.104,
    alphaBottom: 0.02,
    poolAlpha: 0.098,
    strokeAlpha: 0.175,
    strokeWidth: 1.35,
    seedPhase: 3.7,
    peakOffset: 0.79,
    peakHeight: 0.08,
    peakWidth: 0.25,
    dianCount: 18,
    dianScale: 1.05,
    harmonics: [
      { freq: 1.35, amp: 0.46, phase: 1.4 },
      { freq: 2.9, amp: 0.27, phase: 4.8 },
      { freq: 5.8, amp: 0.14, phase: 0.9 },
      { freq: 10.6, amp: 0.06, phase: 3.6 },
    ],
  },
  {
    baseY: 0.92,
    amp: 0.075,
    parallaxX: 52,
    parallaxY: 14,
    alphaTop: 0.195,
    alphaMid: 0.118,
    alphaBottom: 0.028,
    poolAlpha: 0.108,
    strokeAlpha: 0.2,
    strokeWidth: 1.55,
    seedPhase: 5.2,
    peakOffset: 0.16,
    peakHeight: 0.07,
    peakWidth: 0.27,
    dianCount: 10,
    dianScale: 1.12,
    harmonics: [
      { freq: 1.6, amp: 0.44, phase: 5.5 },
      { freq: 3.3, amp: 0.28, phase: 1.7 },
      { freq: 6.7, amp: 0.15, phase: 3.9 },
      { freq: 12.1, amp: 0.06, phase: 0.2 },
    ],
  },
];

// Drifting Xuan rice-paper mist ribbons interleaved between ridges
const MIST_RIBBONS = [
  { afterRidge: 0, y: 0.765, height: 0.125, speed: 0.011, phase: 0.2, alpha: 0.34, parallax: 14 },
  { afterRidge: 1, y: 0.825, height: 0.135, speed: -0.009, phase: 2.1, alpha: 0.38, parallax: 25 },
  { afterRidge: 2, y: 0.89, height: 0.14, speed: 0.007, phase: 4.0, alpha: 0.35, parallax: 40 },
  { afterRidge: 3, y: 0.965, height: 0.145, speed: -0.006, phase: 5.3, alpha: 0.3, parallax: 56 },
];

// Upper-horizon brooding storm ink clouds (for ceu_low and dead eclipse)
const CLOUD_BANKS = [
  { y: 0.09, height: 0.16, speed: 0.008, phase: 0.6, widthFactor: 0.72, xCenter: 0.2 },
  { y: 0.15, height: 0.18, speed: -0.007, phase: 2.4, widthFactor: 0.78, xCenter: 0.76 },
  { y: 0.21, height: 0.14, speed: 0.006, phase: 4.1, widthFactor: 0.64, xCenter: 0.48 },
  { y: 0.12, height: 0.15, speed: 0.009, phase: 5.5, widthFactor: 0.56, xCenter: 0.88 },
];

function evaluateRidgeOffset(spec, u) {
  let offset = 0;
  for (let i = 0; i < spec.harmonics.length; i += 1) {
    const h = spec.harmonics[i];
    offset += Math.sin(u * Math.PI * 2 * h.freq + h.phase) * h.amp;
  }
  const dx = u - spec.peakOffset;
  const skew = dx < 0 ? spec.peakWidth * 0.85 : spec.peakWidth * 1.15;
  const gaussianPeak = Math.exp(-(dx * dx) / (2 * skew * skew)) * spec.peakHeight;
  const baseDelta = offset * spec.amp * 0.42 + gaussianPeak;

  // Smooth organic secondary crag modulation (zero hard geometric angles)
  const cragDelta =
    (Math.sin(u * Math.PI * 2 * 7.8 + spec.seedPhase * 1.7) * 0.011 +
      Math.cos(u * Math.PI * 2 * 13.4 - spec.seedPhase) * 0.005) *
    (0.35 + gaussianPeak * 5.2);

  return { baseDelta, cragDelta };
}

function evaluateRidgeY(spec, u, relief = 1, cragWeight = 0) {
  const { baseDelta, cragDelta } = evaluateRidgeOffset(spec, u);
  return spec.baseY - baseDelta * relief - cragDelta * cragWeight;
}

function buildRidgePoints(spec, segments = RIDGE_SEGMENTS) {
  // Store [u, baseDelta, cragDelta] per sample so dynasty relief/crag smoothly interpolates with zero allocation
  const pts = new Float32Array((segments + 1) * 3);
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const u = -0.1 + t * 1.2;
    const { baseDelta, cragDelta } = evaluateRidgeOffset(spec, u);
    pts[i * 3] = u;
    pts[i * 3 + 1] = baseDelta;
    pts[i * 3 + 2] = cragDelta;
  }
  return pts;
}

function findRidgeCrestAnchor(spec, pts, uMin, uMax) {
  const count = pts.length / 3;
  let bestU = (uMin + uMax) * 0.5;
  let bestY = 1;
  for (let i = 0; i < count; i += 1) {
    const u = pts[i * 3];
    const y = spec.baseY - pts[i * 3 + 1];
    if (u >= uMin && u <= uMax && y < bestY) {
      bestY = y;
      bestU = u;
    }
  }
  return { u: bestU };
}

function buildRidgeDianClusters(specs, ridgePoints, pagodaAnchor) {
  const rng = createRng(0x3c91f2a7);

  return specs.map((spec, ridgeIndex) => {
    const pts = ridgePoints[ridgeIndex];
    const clusters = [];
    const targetCount = spec.dianCount;

    let attempts = 0;
    while (clusters.length < targetCount && attempts < targetCount * 8) {
      attempts += 1;
      const u =
        rng() < 0.55
          ? spec.peakOffset + (rng() - 0.5) * 0.48
          : -0.02 + rng() * 1.04;
      if (u < -0.04 || u > 1.04) continue;

      if (ridgeIndex === 1 && Math.abs(u - pagodaAnchor.u) < 0.024) continue;
      if (ridgeIndex === 3 && u > 0.34 && u < 0.72) continue;

      const { baseDelta, cragDelta } = evaluateRidgeOffset(spec, u);
      const isPine = ridgeIndex >= 1 && ridgeIndex <= 2 && rng() < 0.38;
      const scale = spec.dianScale * (0.72 + rng() * 0.55);
      const lean = (rng() - 0.5) * 0.42;

      const dabs = [];
      const dabCount = isPine ? 3 + Math.floor(rng() * 2) : 2 + Math.floor(rng() * 3);
      for (let d = 0; d < dabCount; d += 1) {
        dabs.push({
          ox: (rng() - 0.5) * (isPine ? 5.8 : 7.5),
          oy: isPine ? -(2.2 + d * 2.1 + rng() * 1.1) : -rng() * 2.8 + 0.6,
          rx: (isPine ? 3.2 - d * 0.45 : 2.1 + rng() * 2.2) * scale,
          ry: (isPine ? 1.05 + rng() * 0.45 : 1.05 + rng() * 0.95) * scale,
          rot: (rng() - 0.5) * 0.48,
          alphaMul: 0.65 + rng() * 0.55,
        });
      }

      const idx = clamp(Math.round(((u + 0.1) / 1.2) * RIDGE_SEGMENTS), 1, RIDGE_SEGMENTS - 1);
      const yPrev = spec.baseY - pts[(idx - 1) * 3 + 1];
      const yNext = spec.baseY - pts[(idx + 1) * 3 + 1];
      const slope = (yNext - yPrev) / (pts[(idx + 1) * 3] - pts[(idx - 1) * 3]);

      clusters.push({
        u,
        baseDelta,
        cragDelta,
        isPine,
        scale,
        lean,
        slope: clamp(slope, -0.45, 0.45),
        trunkH: (5.2 + rng() * 4.4) * scale,
        dabs,
      });
    }

    const folds = [
      {
        u: spec.peakOffset + 0.015,
        rx: 0.095 + rng() * 0.035,
        ry: 0.055 + rng() * 0.025,
        yOffset: 0.042,
        rot: 0.38,
        alpha: 0.046 + ridgeIndex * 0.01,
      },
      {
        u: spec.peakOffset - 0.085,
        rx: 0.08 + rng() * 0.03,
        ry: 0.046 + rng() * 0.022,
        yOffset: 0.036,
        rot: -0.34,
        alpha: 0.036 + ridgeIndex * 0.008,
      },
      {
        u: (spec.peakOffset + 0.48) % 0.9,
        rx: 0.09 + rng() * 0.03,
        ry: 0.048 + rng() * 0.02,
        yOffset: 0.038,
        rot: ridgeIndex % 2 === 0 ? 0.3 : -0.3,
        alpha: 0.038 + ridgeIndex * 0.008,
      },
    ];

    return { clusters, folds };
  });
}

function createSceneEntities() {
  const rng = createRng(0x5a7e19c3);

  const motes = [];
  for (let i = 0; i < INK_MOTE_COUNT; i += 1) {
    motes.push({
      x: rng(),
      y: rng() * 0.96,
      r: 0.9 + rng() * 2.1,
      vx: (rng() - 0.5) * 0.006,
      vy: -(0.002 + rng() * 0.006),
      alpha: 0.07 + rng() * 0.14,
      phase: rng() * Math.PI * 2,
      freq: 0.4 + rng() * 0.8,
      depth: 0.35 + rng() * 0.65,
    });
  }

  const petals = [];
  for (let i = 0; i < MAX_PETAL_COUNT; i += 1) {
    const depth = 0.45 + rng() * 0.55;
    petals.push({
      x: rng() * 1.15 - 0.075,
      y: rng() * 1.1 - 0.05,
      size: (3.2 + rng() * 4.6) * depth,
      vy: (0.015 + rng() * 0.022) * (0.7 + depth * 0.5),
      vx: -(0.009 + rng() * 0.018),
      swayAmp: 0.012 + rng() * 0.024,
      swayFreq: 0.55 + rng() * 0.95,
      rot: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 1.25,
      flipPhase: rng() * Math.PI * 2,
      flipSpeed: 0.8 + rng() * 1.2,
      alpha: (0.28 + rng() * 0.42) * depth,
      shadeIdx: Math.floor(rng() * 3),
      depth,
      isExtra: i >= BASE_PETAL_COUNT,
    });
  }

  const embers = [];
  const emberShades = [
    [216, 92, 46],
    [236, 134, 62],
    [194, 58, 38],
  ];
  for (let i = 0; i < EMBER_COUNT; i += 1) {
    const shade = emberShades[Math.floor(rng() * emberShades.length)];
    embers.push({
      x: rng(),
      y: 0.52 + rng() * 0.42,
      r: 0.95 + rng() * 2.1,
      vy: -(0.026 + rng() * 0.048),
      vx: (rng() - 0.32) * 0.018,
      flickerPhase: rng() * Math.PI * 2,
      flickerFreq: 2.2 + rng() * 3.4,
      alpha: 0.28 + rng() * 0.52,
      rgb: shade,
      depth: 0.35 + rng() * 0.65,
    });
  }

  // Rising glowing crimson festival lanterns when povo >= 78
  const lanterns = [];
  for (let i = 0; i < LANTERN_COUNT; i += 1) {
    const depth = 0.45 + rng() * 0.55;
    // Concentrate lanterns softly in the left & right horizon wings so center card stays serene
    const side = i % 2 === 0 ? rng() * 0.36 : 0.64 + rng() * 0.36;
    lanterns.push({
      x: side,
      y: 0.25 + rng() * 0.8,
      scale: (0.72 + rng() * 0.58) * depth,
      vy: -(0.011 + rng() * 0.014) * (0.7 + depth * 0.4),
      swayAmp: 0.008 + rng() * 0.014,
      swayFreq: 0.45 + rng() * 0.55,
      phase: rng() * Math.PI * 2,
      flickerFreq: 2.1 + rng() * 2.2,
      alpha: (0.42 + rng() * 0.36) * depth,
      depth,
    });
  }

  // Drifting antique gold-leaf flecks when tesouro >= 78
  const goldFlecks = [];
  const goldShades = [
    [206, 162, 72],
    [224, 186, 98],
    [178, 134, 52],
  ];
  for (let i = 0; i < GOLD_FLECK_COUNT; i += 1) {
    const depth = 0.4 + rng() * 0.6;
    goldFlecks.push({
      x: rng() * 1.08 - 0.04,
      y: rng() * 1.08 - 0.04,
      w: (2.2 + rng() * 3.4) * depth,
      h: (1.6 + rng() * 2.4) * depth,
      vx: (rng() - 0.45) * 0.011,
      vy: 0.007 + rng() * 0.014,
      rot: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 1.4,
      shimmerPhase: rng() * Math.PI * 2,
      shimmerFreq: 1.8 + rng() * 2.6,
      alpha: (0.3 + rng() * 0.42) * depth,
      rgb: goldShades[Math.floor(rng() * goldShades.length)],
      depth,
    });
  }

  // Sacred golden incense smoke ribbons drifting upward when ceu >= 78
  const incenseRibbons = [];
  const incenseXs = [0.14, 0.27, 0.72, 0.84, 0.91];
  for (let i = 0; i < INCENSE_RIBBON_COUNT; i += 1) {
    incenseRibbons.push({
      x: incenseXs[i],
      yStart: 0.84 + (i % 3) * 0.03,
      height: 0.46 + (i % 2) * 0.14,
      width: 10 + (i % 3) * 5,
      speed: 0.55 + rng() * 0.38,
      phase: rng() * Math.PI * 2,
      alpha: 0.12 + rng() * 0.07,
    });
  }

  // Pale wind-swept steppe dust wisps for Yuan dynasty
  const steppeDust = [];
  for (let i = 0; i < STEPPE_DUST_COUNT; i += 1) {
    const depth = 0.35 + rng() * 0.65;
    steppeDust.push({
      x: rng() * 1.2 - 0.1,
      y: 0.14 + rng() * 0.76,
      len: (10 + rng() * 22) * depth,
      vx: 0.032 + rng() * 0.042,
      vy: (rng() - 0.42) * 0.004,
      alpha: (0.09 + rng() * 0.14) * depth,
      phase: rng() * Math.PI * 2,
      depth,
    });
  }

  const cranes = [
    {
      x: 0.28,
      yBase: 0.175,
      speed: 0.0112,
      scale: 0.96,
      depth: 0.82,
      alpha: 0.29,
      wingFreq: 1.48,
      bobAmp: 0.014,
      bobFreq: 0.42,
      phase: 0.5,
    },
    {
      x: 0.19,
      yBase: 0.225,
      speed: 0.0102,
      scale: 0.78,
      depth: 0.64,
      alpha: 0.23,
      wingFreq: 1.36,
      bobAmp: 0.012,
      bobFreq: 0.38,
      phase: 2.35,
    },
    {
      x: 0.74,
      yBase: 0.128,
      speed: 0.0084,
      scale: 0.62,
      depth: 0.45,
      alpha: 0.18,
      wingFreq: 1.24,
      bobAmp: 0.01,
      bobFreq: 0.34,
      phase: 4.15,
    },
  ];

  const crimsonAsh = [];
  const ashShades = [
    [164, 34, 34],
    [136, 28, 32],
    [186, 48, 42],
    [82, 34, 38],
  ];
  for (let i = 0; i < CRIMSON_ASH_COUNT; i += 1) {
    const shade = ashShades[Math.floor(rng() * ashShades.length)];
    const depth = 0.4 + rng() * 0.6;
    const isLeaf = i % 3 !== 0;
    crimsonAsh.push({
      x: rng() * 1.12 - 0.06,
      y: rng() * 1.1 - 0.05,
      size: (isLeaf ? 3.4 + rng() * 4.2 : 1.6 + rng() * 2.4) * depth,
      vy: (0.009 + rng() * 0.014) * (0.7 + depth * 0.45),
      vx: -(0.004 + rng() * 0.009),
      swayAmp: 0.01 + rng() * 0.022,
      swayFreq: 0.4 + rng() * 0.65,
      rot: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 0.85,
      flipPhase: rng() * Math.PI * 2,
      flipSpeed: 0.55 + rng() * 0.85,
      alpha: (0.28 + rng() * 0.4) * depth,
      rgb: shade,
      depth,
      isLeaf,
    });
  }

  const lakeRipples = [];
  for (let i = 0; i < LAKE_RIPPLE_COUNT; i += 1) {
    const depthT = i / (LAKE_RIPPLE_COUNT - 1);
    lakeRipples.push({
      x: 0.06 + rng() * 0.88,
      y: 0.934 + depthT * 0.056 + (rng() - 0.5) * 0.006,
      halfLen: (0.024 + rng() * 0.064) * (0.72 + depthT * 0.55),
      thickness: 0.75 + rng() * 1.15 + depthT * 0.45,
      speed: (rng() < 0.5 ? 1 : -1) * (0.003 + rng() * 0.005),
      phase: rng() * Math.PI * 2,
      freq: 0.35 + rng() * 0.55,
      alpha: 0.026 + rng() * 0.04,
      isSunlit: rng() < 0.45,
    });
  }

  return {
    motes,
    petals,
    embers,
    lanterns,
    goldFlecks,
    incenseRibbons,
    steppeDust,
    cranes,
    crimsonAsh,
    lakeRipples,
  };
}

function drawSkyWash(ctx, width, height, theme, mood) {
  const [wr, wg, wb] = applyAshDesat(
    theme.skyWashRgb[0],
    theme.skyWashRgb[1],
    theme.skyWashRgb[2],
    mood.tesouroLow * 0.65
  );
  const washAlpha = theme.skyWashAlpha * lerp(1, 0.35, mood.deadFactor);
  if (washAlpha > 0.004) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.68);
    skyGrad.addColorStop(0, `rgba(${wr}, ${wg}, ${wb}, ${washAlpha.toFixed(4)})`);
    skyGrad.addColorStop(0.65, `rgba(${wr}, ${wg}, ${wb}, ${(washAlpha * 0.32).toFixed(4)})`);
    skyGrad.addColorStop(1, `rgba(${wr}, ${wg}, ${wb}, 0)`);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height * 0.68);
  }

  // Parched sepia dust haze across mid-lower horizon when povo is critically low
  if (mood.povoLow > 0.02 && mood.deadFactor < 0.95) {
    const a = 0.14 * mood.povoLow * (1 - mood.deadFactor * 0.7);
    const parched = ctx.createLinearGradient(0, height * 0.45, 0, height);
    parched.addColorStop(0, 'rgba(164, 118, 66, 0)');
    parched.addColorStop(0.55, `rgba(154, 108, 56, ${(a * 0.72).toFixed(4)})`);
    parched.addColorStop(1, `rgba(128, 86, 44, ${a.toFixed(4)})`);
    ctx.fillStyle = parched;
    ctx.fillRect(0, height * 0.45, width, height * 0.55);
  }
}

function drawSunHalo(ctx, width, height, px, py, time, theme, mood) {
  const { balance, danger, deadFactor, ceuHigh, tesouroLow } = mood;
  const cx = width * lerp(theme.sunPos[0], 0.36, deadFactor) - px * 5;
  const cy = height * lerp(theme.sunPos[1], 0.34, deadFactor) - py * 4;
  const minDim = Math.min(width, height);
  const breathe = 1 + Math.sin(time * 0.28) * 0.018 * (1 - deadFactor * 0.55);
  const sacredExpand = 1 + ceuHigh * 0.18;
  const outerRadius = minDim * lerp(0.32, 0.42, balance) * breathe * sacredExpand;
  const discRadius = minDim * lerp(0.082, 0.104, balance);

  const aliveStrength = (0.48 + 0.52 * balance + ceuHigh * 0.26) * (1 - danger * 0.34);
  const calmStrength = lerp(aliveStrength, 0.52, deadFactor);

  const baseCoreR = lerp(theme.sunCore[0], 248, ceuHigh * 0.45);
  const baseCoreG = lerp(theme.sunCore[1], 212, ceuHigh * 0.45);
  const baseCoreB = lerp(theme.sunCore[2], 122, ceuHigh * 0.45);

  const baseGlowR = lerp(theme.sunGlow[0], 232, ceuHigh * 0.45);
  const baseGlowG = lerp(theme.sunGlow[1], 178, ceuHigh * 0.45);
  const baseGlowB = lerp(theme.sunGlow[2], 82, ceuHigh * 0.45);

  const [coreR, coreG, coreB] = applyAshDesat(
    lerp(baseCoreR, 206, deadFactor),
    lerp(baseCoreG, 214, deadFactor),
    lerp(baseCoreB, 222, deadFactor),
    tesouroLow * 0.58
  );
  const [glowR, glowG, glowB] = applyAshDesat(
    lerp(baseGlowR, 146, deadFactor),
    lerp(baseGlowG, 158, deadFactor),
    lerp(baseGlowB, 170, deadFactor),
    tesouroLow * 0.65
  );
  const [discCenterR, discCenterG, discCenterB] = applyAshDesat(
    lerp(theme.sunCenter[0], 224, deadFactor),
    lerp(theme.sunCenter[1], 230, deadFactor),
    lerp(theme.sunCenter[2], 236, deadFactor),
    tesouroLow * 0.45
  );

  const haloGrad = ctx.createRadialGradient(cx, cy, discRadius * 0.15, cx, cy, outerRadius);
  haloGrad.addColorStop(0, `rgba(${coreR}, ${coreG}, ${coreB}, ${(0.44 * calmStrength).toFixed(4)})`);
  haloGrad.addColorStop(0.28, `rgba(${glowR}, ${glowG}, ${glowB}, ${(0.25 * calmStrength).toFixed(4)})`);
  haloGrad.addColorStop(0.62, `rgba(${glowR}, ${glowG}, ${glowB}, ${(0.085 * calmStrength).toFixed(4)})`);
  haloGrad.addColorStop(1, `rgba(${glowR}, ${glowG}, ${glowB}, 0)`);

  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerRadius, 0, Math.PI * 2);
  ctx.fill();

  const discGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, discRadius * 1.18);
  discGrad.addColorStop(
    0,
    `rgba(${discCenterR}, ${discCenterG}, ${discCenterB}, ${(0.6 * calmStrength).toFixed(4)})`
  );
  discGrad.addColorStop(0.7, `rgba(${coreR}, ${coreG}, ${coreB}, ${(0.35 * calmStrength).toFixed(4)})`);
  discGrad.addColorStop(0.92, `rgba(${glowR}, ${glowG}, ${glowB}, ${(0.14 * calmStrength).toFixed(4)})`);
  discGrad.addColorStop(1, `rgba(${glowR}, ${glowG}, ${glowB}, 0)`);

  ctx.fillStyle = discGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, discRadius * 1.18, 0, Math.PI * 2);
  ctx.fill();

  // Haunting pale-slate ink eclipse occlusion when screen === 'dead'
  if (deadFactor > 0.02) {
    const eclipseProgress = smoothstep(0.06, 0.94, deadFactor);
    const ex = cx + (1 - eclipseProgress) * discRadius * 0.92;
    const ey = cy - (1 - eclipseProgress) * discRadius * 0.28;
    const eclipseR = discRadius * 0.84;

    const umbraGrad = ctx.createRadialGradient(ex, ey, eclipseR * 0.08, ex, ey, eclipseR * 1.48);
    umbraGrad.addColorStop(0, `rgba(36, 44, 54, ${(0.24 * deadFactor).toFixed(4)})`);
    umbraGrad.addColorStop(0.42, `rgba(48, 58, 70, ${(0.15 * deadFactor).toFixed(4)})`);
    umbraGrad.addColorStop(0.75, `rgba(74, 86, 100, ${(0.05 * deadFactor).toFixed(4)})`);
    umbraGrad.addColorStop(1, 'rgba(82, 94, 108, 0)');

    ctx.fillStyle = umbraGrad;
    ctx.beginPath();
    ctx.arc(ex, ey, eclipseR * 1.48, 0, Math.PI * 2);
    ctx.fill();

    const coronaOuter = discRadius * 1.24 * breathe;
    const coronaGrad = ctx.createRadialGradient(cx, cy, discRadius * 0.72, cx, cy, coronaOuter);
    coronaGrad.addColorStop(0, 'rgba(220, 228, 236, 0)');
    coronaGrad.addColorStop(0.45, `rgba(220, 228, 236, ${(0.16 * eclipseProgress).toFixed(4)})`);
    coronaGrad.addColorStop(0.75, `rgba(182, 194, 206, ${(0.07 * eclipseProgress).toFixed(4)})`);
    coronaGrad.addColorStop(1, 'rgba(182, 194, 206, 0)');

    ctx.fillStyle = coronaGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, coronaOuter, 0, Math.PI * 2);
    ctx.fill();
  }

  const auraAlpha = (0.045 + 0.08 * balance + ceuHigh * 0.09) * (1 - danger * 0.55) * (1 - deadFactor * 0.75);
  if (auraAlpha > 0.008) {
    const auraOuter = discRadius * 1.68 * breathe;
    const auraGrad = ctx.createRadialGradient(cx, cy, discRadius * 1.04, cx, cy, auraOuter);
    auraGrad.addColorStop(0, `rgba(${glowR}, ${glowG}, ${glowB}, 0)`);
    auraGrad.addColorStop(0.42, `rgba(${glowR}, ${glowG}, ${glowB}, ${(auraAlpha * 0.84).toFixed(4)})`);
    auraGrad.addColorStop(0.74, `rgba(${glowR}, ${glowG}, ${glowB}, ${(auraAlpha * 0.36).toFixed(4)})`);
    auraGrad.addColorStop(1, `rgba(${glowR}, ${glowG}, ${glowB}, 0)`);

    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, auraOuter, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawInkCloudsAndLightning(ctx, width, height, px, py, time, mood, lightningState, reducedMotion) {
  const stormIntensity = clamp01(mood.ceuLow * 1.05 + mood.deadFactor * 0.44);
  if (stormIntensity <= 0.01) return;

  ctx.save();

  // Brooding storm canopy wash at very top of scroll when Heaven withdraws
  if (mood.ceuLow > 0.02) {
    const canopyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.34);
    canopyGrad.addColorStop(0, `rgba(28, 32, 42, ${(0.17 * mood.ceuLow).toFixed(4)})`);
    canopyGrad.addColorStop(0.55, `rgba(38, 43, 54, ${(0.075 * mood.ceuLow).toFixed(4)})`);
    canopyGrad.addColorStop(1, 'rgba(38, 43, 54, 0)');
    ctx.fillStyle = canopyGrad;
    ctx.fillRect(0, 0, width, height * 0.34);
  }

  for (let i = 0; i < CLOUD_BANKS.length; i += 1) {
    const c = CLOUD_BANKS[i];
    const drift = Math.sin(time * c.speed * 2.1 + c.phase) * 0.065;
    const cx = (c.xCenter + drift) * width - px * (10 + i * 4);
    const cy = c.y * height - py * (3 + i * 2);
    const rx = width * c.widthFactor * 0.52;
    const ry = height * c.height * 0.54;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);

    const grad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    const alpha = (0.068 + i * 0.016) * stormIntensity;
    const r = Math.round(lerp(32, 26, mood.deadFactor));
    const g = Math.round(lerp(35, 34, mood.deadFactor));
    const b = Math.round(lerp(42, 46, mood.deadFactor));

    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`);
    grad.addColorStop(0.52, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.52).toFixed(4)})`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Rare faint organic ink-lightning fork flickering in upper storm clouds when ceu_low is active
  if (!reducedMotion && mood.ceuLow > 0.12 && lightningState.flash > 0.01) {
    const f = lightningState.flash * mood.ceuLow;
    const pts = lightningState.mainPoints;
    const branch = lightningState.branchPoints;
    if (pts.length >= 2) {
      const originX = pts[0].x * width;
      const originY = pts[0].y * height;

      // Soft pale-silver storm illumination bloom inside the cloud bank
      const bloomR = Math.min(width, height) * 0.22;
      const bloomGrad = ctx.createRadialGradient(originX, originY, 4, originX, originY, bloomR);
      bloomGrad.addColorStop(0, `rgba(232, 238, 248, ${(0.18 * f).toFixed(4)})`);
      bloomGrad.addColorStop(0.5, `rgba(182, 194, 214, ${(0.07 * f).toFixed(4)})`);
      bloomGrad.addColorStop(1, 'rgba(182, 194, 214, 0)');
      ctx.fillStyle = bloomGrad;
      ctx.beginPath();
      ctx.arc(originX, originY, bloomR, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Soft dark-ink atmospheric halo around fork (calligraphic sumi feel)
      ctx.strokeStyle = `rgba(34, 42, 58, ${(0.22 * f).toFixed(4)})`;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      for (let i = 0; i < pts.length; i += 1) {
        const lx = pts[i].x * width;
        const ly = pts[i].y * height;
        if (i === 0) ctx.moveTo(lx, ly);
        else ctx.lineTo(lx, ly);
      }
      ctx.stroke();

      // Faint pale-jade/silver core filament
      ctx.strokeStyle = `rgba(236, 242, 252, ${(0.44 * f).toFixed(4)})`;
      ctx.lineWidth = 1.45;
      ctx.stroke();

      if (branch.length >= 2) {
        ctx.strokeStyle = `rgba(226, 234, 248, ${(0.3 * f).toFixed(4)})`;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        for (let i = 0; i < branch.length; i += 1) {
          const bx = branch[i].x * width;
          const by = branch[i].y * height;
          if (i === 0) ctx.moveTo(bx, by);
          else ctx.lineTo(bx, by);
        }
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

function drawSacredIncenseColumns(ctx, width, height, ribbons, px, py, time, ceuHigh, deadFactor) {
  const intensity = ceuHigh * (1 - deadFactor * 0.85);
  if (intensity <= 0.015) return;

  ctx.save();
  ctx.lineCap = 'round';
  const steps = 28;

  for (let i = 0; i < ribbons.length; i += 1) {
    const rb = ribbons[i];
    const baseX = rb.x * width - px * (14 + i * 3);
    const yBottom = rb.yStart * height - py * 5;
    const totalH = rb.height * height;

    // Soft golden incense core + halo curl drifting lazily upward
    for (let pass = 0; pass < 2; pass += 1) {
      const isHalo = pass === 0;
      ctx.beginPath();
      for (let s = 0; s <= steps; s += 1) {
        const u = s / steps;
        const y = yBottom - u * totalH;
        const curl =
          Math.sin(u * Math.PI * 3.2 - time * rb.speed + rb.phase) * (8 + u * 18) +
          Math.cos(u * Math.PI * 5.1 - time * rb.speed * 0.7 + rb.phase * 1.4) * (3 + u * 6);
        const x = baseX + curl;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const grad = ctx.createLinearGradient(baseX, yBottom, baseX, yBottom - totalH);
      const peakA = rb.alpha * intensity * (isHalo ? 0.52 : 1.0);
      grad.addColorStop(0, 'rgba(214, 174, 86, 0)');
      grad.addColorStop(0.22, `rgba(224, 184, 96, ${(peakA * 0.85).toFixed(4)})`);
      grad.addColorStop(0.58, `rgba(244, 218, 146, ${peakA.toFixed(4)})`);
      grad.addColorStop(1, 'rgba(250, 236, 192, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = isHalo ? rb.width * 1.65 : rb.width * 0.45;
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawInkCranes(ctx, width, height, cranes, px, py, time, theme, mood) {
  const minDim = Math.min(width, height);
  const baseScale = clamp(minDim / 900, 0.72, 1.22);
  const baseRidge = theme.ridges[1];
  const [r, g, b] = applyAshDesat(
    lerp(baseRidge[0], 42, mood.deadFactor),
    lerp(baseRidge[1], 48, mood.deadFactor),
    lerp(baseRidge[2], 56, mood.deadFactor),
    mood.tesouroLow * 0.55
  );

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < cranes.length; i += 1) {
    const c = cranes[i];
    const edgeFade = smoothstep(-0.08, 0.07, c.x) * smoothstep(1.08, 0.93, c.x);
    const alpha = c.alpha * edgeFade * lerp(1, 0.46, mood.deadFactor);
    if (alpha <= 0.01) continue;

    const bob = Math.sin(time * c.bobFreq + c.phase) * c.bobAmp;
    const x = c.x * width - px * (16 * c.depth);
    const y = (c.yBase + bob) * height - py * (6 * c.depth);
    const s = c.scale * baseScale;

    const raw = time * c.wingFreq + c.phase;
    const flap = Math.sin(raw) * 0.72 + Math.sin(raw * 2 + 0.4) * 0.16;
    const pitch = Math.cos(time * c.bobFreq + c.phase) * 0.065;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(pitch);
    ctx.scale(s, s);

    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.72).toFixed(4)})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(2.4, -0.8);
    ctx.quadraticCurveTo(-0.8, -6.2 + flap * 3.6, -7.8, -5.8 + flap * 7.2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.85).toFixed(4)})`;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(-11.5, 1.7);
    ctx.lineTo(-4.2, 0.7);
    ctx.stroke();

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
    ctx.beginPath();
    ctx.moveTo(-5.2, 0.4);
    ctx.quadraticCurveTo(0.4, -1.6, 5.2, -0.4);
    ctx.quadraticCurveTo(0.4, 1.5, -5.2, 0.4);
    ctx.fill();

    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.96).toFixed(4)})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(4.2, -0.3);
    ctx.quadraticCurveTo(8.4, -1.4, 12.2, -0.8);
    ctx.stroke();

    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 1.05).toFixed(4)})`;
    ctx.lineWidth = 1.65;
    ctx.beginPath();
    ctx.moveTo(1.6, 0.0);
    ctx.quadraticCurveTo(-3.4, -5.6 + flap * 5.2, -11.6, -3.4 + flap * 9.8);
    ctx.stroke();

    ctx.strokeStyle = `rgba(${Math.max(12, r - 12)}, ${Math.max(12, g - 12)}, ${Math.max(12, b - 10)}, ${(
      alpha * 1.15
    ).toFixed(4)})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(-7.6, -4.2 + flap * 7.4);
    ctx.quadraticCurveTo(-10.4, -3.8 + flap * 9.0, -13.2, -2.5 + flap * 10.6);
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}

function drawRidgeDian(ctx, width, height, spec, dianData, shiftX, shiftY, r, g, b, baseAlpha, minDim, relief, cragWeight) {
  const scaleFactor = clamp(minDim / 900, 0.72, 1.24);
  const { clusters } = dianData;

  ctx.save();
  ctx.lineCap = 'round';

  for (let i = 0; i < clusters.length; i += 1) {
    const c = clusters[i];
    const x = c.u * width + shiftX;
    const ridgeY = spec.baseY - c.baseDelta * relief - c.cragDelta * cragWeight;
    const y = ridgeY * height + shiftY;
    if (x < -40 || x > width + 40) continue;

    if (c.isPine) {
      const h = c.trunkH * scaleFactor;
      const leanX = c.lean * h * 0.75;
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.92).toFixed(4)})`;
      ctx.lineWidth = Math.max(0.8, 1.05 * c.scale * scaleFactor);
      ctx.beginPath();
      ctx.moveTo(x, y + 1.5);
      ctx.quadraticCurveTo(x + leanX * 0.4, y - h * 0.48, x + leanX, y - h);
      ctx.stroke();

      for (let d = 0; d < c.dabs.length; d += 1) {
        const dab = c.dabs[d];
        const dx = x + leanX * (0.45 + d * 0.18) + dab.ox * scaleFactor * 0.55;
        const dy = y + dab.oy * scaleFactor;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.38, baseAlpha * dab.alphaMul).toFixed(4)})`;
        ctx.beginPath();
        ctx.ellipse(dx, dy, dab.rx * scaleFactor, dab.ry * scaleFactor, dab.rot * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      for (let d = 0; d < c.dabs.length; d += 1) {
        const dab = c.dabs[d];
        const dx = x + dab.ox * scaleFactor;
        const dy = y + dab.oy * scaleFactor + dab.ox * c.slope * 0.25;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.32, baseAlpha * 0.78 * dab.alphaMul).toFixed(4)})`;
        ctx.beginPath();
        ctx.ellipse(
          dx,
          dy,
          dab.rx * scaleFactor,
          dab.ry * scaleFactor,
          dab.rot + c.slope * 0.5,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
  }

  ctx.restore();
}

function drawCliffPagoda(ctx, width, height, spec, anchor, px, py, time, theme, mood) {
  const shiftX = -px * spec.parallaxX + Math.sin(time * 0.08 + spec.seedPhase) * 2.5;
  const shiftY = -py * spec.parallaxY;
  const x = anchor.u * width + shiftX;
  const ridgeY = evaluateRidgeY(spec, anchor.u, theme.ridgeRelief, theme.cragWeight);
  const y = ridgeY * height + shiftY;
  const minDim = Math.min(width, height);
  const s = clamp(minDim / 900, 0.7, 1.24);

  const darkBoost = 1 + mood.deadFactor * 0.36 + mood.ceuLow * 0.18;
  const ridgeColor = theme.ridges[1];
  const [r, g, b] = applyAshDesat(
    lerp(ridgeColor[0] - 4, 24, mood.deadFactor * 0.52),
    lerp(ridgeColor[1] - 4, 30, mood.deadFactor * 0.48),
    lerp(ridgeColor[2] - 2, 38, mood.deadFactor * 0.56),
    mood.tesouroLow * 0.65
  );
  const baseAlpha = Math.min(0.38, 0.23 * darkBoost);

  ctx.save();
  ctx.translate(x, y + 1.5 * s);
  ctx.scale(s, s);

  const baseGrad = ctx.createLinearGradient(0, -4, 0, 5);
  baseGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.92).toFixed(4)})`);
  baseGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.moveTo(-9.5, 4.5);
  ctx.lineTo(-7.2, -2.5);
  ctx.lineTo(7.2, -2.5);
  ctx.lineTo(9.5, 4.5);
  ctx.closePath();
  ctx.fill();

  const tiers = [
    { yBottom: -2.2, wallH: 5.4, wallW: 5.6, eaveW: 11.4, roofH: 3.1, lift: 1.5 },
    { yBottom: -9.8, wallH: 4.8, wallW: 4.4, eaveW: 9.2, roofH: 2.7, lift: 1.35 },
    { yBottom: -16.6, wallH: 4.2, wallW: 3.3, eaveW: 7.2, roofH: 2.5, lift: 1.2 },
  ];

  for (let i = 0; i < tiers.length; i += 1) {
    const t = tiers[i];
    const wallTop = t.yBottom - t.wallH;
    const roofPeak = wallTop - t.roofH;

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.72).toFixed(4)})`;
    ctx.fillRect(-t.wallW, wallTop, t.wallW * 2, t.wallH);

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 1.05).toFixed(4)})`;
    ctx.beginPath();
    ctx.moveTo(0, roofPeak);
    ctx.quadraticCurveTo(t.eaveW * 0.48, wallTop - 0.1, t.eaveW, wallTop - t.lift);
    ctx.quadraticCurveTo(t.eaveW * 0.72, wallTop + 1.0, t.wallW * 0.95, wallTop + 0.6);
    ctx.lineTo(-t.wallW * 0.95, wallTop + 0.6);
    ctx.quadraticCurveTo(-t.eaveW * 0.72, wallTop + 1.0, -t.eaveW, wallTop - t.lift);
    ctx.quadraticCurveTo(-t.eaveW * 0.48, wallTop - 0.1, 0, roofPeak);
    ctx.closePath();
    ctx.fill();
  }

  ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.98).toFixed(4)})`;
  ctx.lineWidth = 1.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -23.1);
  ctx.lineTo(0, -30.2);
  ctx.stroke();

  ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.95).toFixed(4)})`;
  ctx.beginPath();
  ctx.arc(0, -26.2, 1.05, 0, Math.PI * 2);
  ctx.fill();

  const sidePines = [
    { px: -14.5, py: 1.5, h: 7.2, lean: -2.6 },
    { px: 12.8, py: 2.2, h: 5.8, lean: 2.2 },
  ];
  for (let i = 0; i < sidePines.length; i += 1) {
    const p = sidePines[i];
    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.76).toFixed(4)})`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(p.px, p.py + 1);
    ctx.quadraticCurveTo(p.px + p.lean * 0.35, p.py - p.h * 0.5, p.px + p.lean, p.py - p.h);
    ctx.stroke();

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.72).toFixed(4)})`;
    ctx.beginPath();
    ctx.ellipse(p.px + p.lean * 0.85, p.py - p.h * 0.82, 3.4, 1.15, p.lean * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(p.px + p.lean * 1.05, p.py - p.h * 1.02, 2.3, 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawMountainRidge(ctx, width, height, spec, ridgeIdx, pts, dianData, px, py, time, theme, mood) {
  const shiftX = -px * spec.parallaxX + Math.sin(time * 0.08 + spec.seedPhase) * 2.5;
  const shiftY = -py * spec.parallaxY;
  const pointCount = pts.length / 3;
  const minDim = Math.min(width, height);
  const relief = theme.ridgeRelief;
  const cragWeight = theme.cragWeight;

  const darkBoost = 1 + mood.deadFactor * 0.42 + mood.ceuLow * 0.18 + mood.exercitoAny * 0.08;
  const baseRgb = theme.ridges[ridgeIdx];
  const [r, g, b] = applyAshDesat(
    lerp(baseRgb[0], 24, mood.deadFactor * 0.52),
    lerp(baseRgb[1], 31, mood.deadFactor * 0.48),
    lerp(baseRgb[2], 40, mood.deadFactor * 0.58),
    mood.tesouroLow * 0.72
  );

  let minY = height;
  ctx.beginPath();
  for (let i = 0; i < pointCount; i += 1) {
    const x = pts[i * 3] * width + shiftX;
    const yNorm = spec.baseY - pts[i * 3 + 1] * relief - pts[i * 3 + 2] * cragWeight;
    const y = yNorm * height + shiftY;
    if (y < minY) minY = y;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineTo(width * 1.15 + shiftX, height + 24);
  ctx.lineTo(-width * 0.15 + shiftX, height + 24);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, minY, 0, height);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${Math.min(0.38, spec.alphaTop * 1.16 * darkBoost).toFixed(4)})`);
  grad.addColorStop(0.11, `rgba(${r}, ${g}, ${b}, ${Math.min(0.3, spec.alphaTop * 0.84 * darkBoost).toFixed(4)})`);
  grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${Math.min(0.25, spec.alphaMid * darkBoost).toFixed(4)})`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${Math.min(0.13, spec.alphaBottom * darkBoost).toFixed(4)})`);

  ctx.fillStyle = grad;
  ctx.fill();

  ctx.save();
  ctx.clip();

  ctx.beginPath();
  for (let i = 0; i < pointCount; i += 1) {
    const x = pts[i * 3] * width + shiftX;
    const yNorm = spec.baseY - pts[i * 3 + 1] * relief - pts[i * 3 + 2] * cragWeight;
    const y = yNorm * height + shiftY + 1.8;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = `rgba(${Math.max(12, r - 6)}, ${Math.max(12, g - 6)}, ${Math.max(14, b - 4)}, ${Math.min(
    0.24,
    spec.poolAlpha * darkBoost
  ).toFixed(4)})`;
  ctx.lineWidth = spec.strokeWidth * 3.8;
  ctx.lineJoin = 'round';
  ctx.stroke();

  for (let f = 0; f < dianData.folds.length; f += 1) {
    const fold = dianData.folds[f];
    const fx = fold.u * width + shiftX;
    const fy = (evaluateRidgeY(spec, fold.u, relief, cragWeight) + fold.yOffset) * height + shiftY;
    const rx = Math.max(1, fold.rx * width);
    const ry = Math.max(1, fold.ry * height);
    const peakAlpha = Math.min(0.12, fold.alpha * darkBoost);

    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(fold.rot);
    ctx.scale(1, ry / rx);

    const foldGrad = ctx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx);
    foldGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${peakAlpha.toFixed(4)})`);
    foldGrad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${(peakAlpha * 0.44).toFixed(4)})`);
    foldGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    ctx.fillStyle = foldGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();

  ctx.beginPath();
  for (let i = 0; i < pointCount; i += 1) {
    const x = pts[i * 3] * width + shiftX;
    const yNorm = spec.baseY - pts[i * 3 + 1] * relief - pts[i * 3 + 2] * cragWeight;
    const y = yNorm * height + shiftY - 0.6;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.09, spec.poolAlpha * 0.5 * darkBoost).toFixed(4)})`;
  ctx.lineWidth = spec.strokeWidth * 4.4;
  ctx.lineJoin = 'round';
  ctx.stroke();

  ctx.beginPath();
  for (let i = 0; i < pointCount; i += 1) {
    const x = pts[i * 3] * width + shiftX;
    const yNorm = spec.baseY - pts[i * 3 + 1] * relief - pts[i * 3 + 2] * cragWeight;
    const y = yNorm * height + shiftY;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.36, spec.strokeAlpha * darkBoost).toFixed(4)})`;
  ctx.lineWidth = spec.strokeWidth;
  ctx.lineJoin = 'round';
  ctx.stroke();

  drawRidgeDian(
    ctx,
    width,
    height,
    spec,
    dianData,
    shiftX,
    shiftY,
    r,
    g,
    b,
    Math.min(0.32, spec.strokeAlpha * 1.15 * darkBoost),
    minDim,
    relief,
    cragWeight
  );
}

function drawMistRibbon(ctx, width, height, ribbon, px, py, time, theme, mood) {
  const driftPhase = time * ribbon.speed * Math.PI * 2;
  const shiftX = -px * ribbon.parallax;
  const shiftY = -py * (ribbon.parallax * 0.25);
  const baseY = ribbon.y * height + shiftY;
  const bandH = ribbon.height * height * lerp(1, 1.16, mood.tesouroLow);

  // Shift mist subtly toward parched sepia on povo_low or cold ash on tesouro_low
  let mr = lerp(theme.mistRgb[0], 198, mood.deadFactor);
  let mg = lerp(theme.mistRgb[1], 206, mood.deadFactor);
  let mb = lerp(theme.mistRgb[2], 215, mood.deadFactor);

  if (mood.povoLow > 0.01) {
    mr = lerp(mr, 214, mood.povoLow * 0.45);
    mg = lerp(mg, 184, mood.povoLow * 0.45);
    mb = lerp(mb, 140, mood.povoLow * 0.48);
  }
  const [r, g, b] = applyAshDesat(mr, mg, mb, mood.tesouroLow * 0.72);
  const peakAlpha = Math.min(
    0.52,
    ribbon.alpha * theme.mistScale * lerp(1, 0.82, mood.deadFactor) * (1 + mood.tesouroLow * 0.28)
  );

  const segments = 48;
  ctx.beginPath();
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const x = (-0.12 + t * 1.24) * width + shiftX;
    const wave =
      Math.sin(t * Math.PI * 3.1 + driftPhase * 3.2 + ribbon.phase) * bandH * 0.18 +
      Math.sin(t * Math.PI * 6.4 - driftPhase * 2.1 + ribbon.phase * 1.7) * bandH * 0.07;
    const y = baseY - bandH * 0.5 + wave;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  for (let i = segments; i >= 0; i -= 1) {
    const t = i / segments;
    const x = (-0.12 + t * 1.24) * width + shiftX;
    const wave =
      Math.sin(t * Math.PI * 2.7 - driftPhase * 2.6 + ribbon.phase * 0.8) * bandH * 0.14;
    const y = baseY + bandH * 0.55 + wave;
    ctx.lineTo(x, y);
  }
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, baseY - bandH * 0.65, 0, baseY + bandH * 0.65);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
  grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, ${peakAlpha.toFixed(4)})`);
  grad.addColorStop(0.75, `rgba(${r}, ${g}, ${b}, ${(peakAlpha * 0.45).toFixed(4)})`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fill();
}

function drawWarHorizonSmokeAndEmbers(ctx, width, height, embers, px, py, time, theme, mood) {
  const warIntensity = mood.exercitoAny;
  const totalEmberIntensity = clamp01(Math.max(warIntensity, theme.ambientEmber * (1 - mood.deadFactor * 0.8)));

  ctx.save();

  // Smoky horizon wash & distant war-fire glow when exercito is critical (low or high)
  if (warIntensity > 0.015) {
    const smokeTop = height * 0.52;
    const smokeGrad = ctx.createLinearGradient(0, smokeTop, 0, height);
    const isCoup = mood.exercitoHigh > mood.exercitoLow;
    const glowR = isCoup ? 168 : 142;
    const glowG = isCoup ? 44 : 62;
    const glowB = isCoup ? 34 : 42;
    smokeGrad.addColorStop(0, 'rgba(38, 30, 28, 0)');
    smokeGrad.addColorStop(0.42, `rgba(42, 34, 34, ${(0.11 * warIntensity).toFixed(4)})`);
    smokeGrad.addColorStop(0.78, `rgba(${glowR}, ${glowG}, ${glowB}, ${(0.14 * warIntensity).toFixed(4)})`);
    smokeGrad.addColorStop(1, `rgba(28, 20, 20, ${(0.18 * warIntensity).toFixed(4)})`);
    ctx.fillStyle = smokeGrad;
    ctx.fillRect(0, smokeTop, width, height - smokeTop);
  }

  if (totalEmberIntensity > 0.015) {
    for (let i = 0; i < embers.length; i += 1) {
      // Ambient Qin embers use only every 3rd ember for subtlety
      if (warIntensity <= 0.02 && i % 3 !== 0) continue;
      const e = embers[i];
      const x = e.x * width - px * (16 + e.depth * 24);
      const y = e.y * height - py * (6 + e.depth * 8);
      const flicker = 0.6 + 0.4 * Math.sin(time * e.flickerFreq + e.flickerPhase);
      const heightFade = smoothstep(0.95, 0.72, e.y) * smoothstep(0.28, 0.56, e.y);
      const alpha = e.alpha * totalEmberIntensity * flicker * heightFade;
      if (alpha <= 0.01) continue;

      const glowR = e.r * (3.4 + warIntensity * 1.2);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, glowR);
      grad.addColorStop(0, `rgba(${e.rgb[0]}, ${e.rgb[1]}, ${e.rgb[2]}, ${alpha.toFixed(4)})`);
      grad.addColorStop(0.45, `rgba(${e.rgb[0]}, ${e.rgb[1]}, ${e.rgb[2]}, ${(alpha * 0.36).toFixed(4)})`);
      grad.addColorStop(1, `rgba(${e.rgb[0]}, ${e.rgb[1]}, ${e.rgb[2]}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, glowR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawFestivalLanterns(ctx, width, height, lanterns, px, py, time, povoHigh, deadFactor) {
  const intensity = povoHigh * (1 - deadFactor * 0.9);
  if (intensity <= 0.015) return;

  ctx.save();
  for (let i = 0; i < lanterns.length; i += 1) {
    const l = lanterns[i];
    const sway = Math.sin(time * l.swayFreq + l.phase) * l.swayAmp * width;
    const x = l.x * width + sway - px * (20 * l.depth);
    const y = l.y * height - py * (8 * l.depth);
    const verticalFade = smoothstep(0.98, 0.8, l.y) * smoothstep(0.02, 0.18, l.y);
    const flicker = 0.86 + 0.14 * Math.sin(time * l.flickerFreq + l.phase);
    const alpha = l.alpha * intensity * verticalFade * flicker;
    if (alpha <= 0.01) continue;

    const r = 7.2 * l.scale;
    const h = 9.4 * l.scale;

    // Warm crimson-amber lantern radiance halo
    const auraR = r * 3.6;
    const aura = ctx.createRadialGradient(x, y, r * 0.2, x, y, auraR);
    aura.addColorStop(0, `rgba(248, 174, 78, ${(alpha * 0.52).toFixed(4)})`);
    aura.addColorStop(0.45, `rgba(212, 68, 44, ${(alpha * 0.24).toFixed(4)})`);
    aura.addColorStop(1, 'rgba(212, 68, 44, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(x, y, auraR, 0, Math.PI * 2);
    ctx.fill();

    // Paper sky-lantern silhouette (kongmingdeng)
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.cos(time * l.swayFreq + l.phase) * 0.07);

    const bodyGrad = ctx.createLinearGradient(0, -h * 0.65, 0, h * 0.65);
    bodyGrad.addColorStop(0, `rgba(182, 36, 32, ${(alpha * 0.88).toFixed(4)})`);
    bodyGrad.addColorStop(0.55, `rgba(222, 68, 42, ${(alpha * 0.92).toFixed(4)})`);
    bodyGrad.addColorStop(1, `rgba(252, 206, 114, ${(alpha * 0.95).toFixed(4)})`);

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-r * 0.62, -h * 0.56);
    ctx.quadraticCurveTo(0, -h * 0.78, r * 0.62, -h * 0.56);
    ctx.quadraticCurveTo(r * 0.88, 0, r * 0.42, h * 0.54);
    ctx.lineTo(-r * 0.42, h * 0.54);
    ctx.quadraticCurveTo(-r * 0.88, 0, -r * 0.62, -h * 0.56);
    ctx.closePath();
    ctx.fill();

    // Tiny flame point at lantern base
    ctx.fillStyle = `rgba(255, 244, 204, ${(alpha * 0.95).toFixed(4)})`;
    ctx.beginPath();
    ctx.arc(0, h * 0.36, r * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
  ctx.restore();
}

function drawGoldLeafFlecks(ctx, width, height, flecks, px, py, time, tesouroHigh, deadFactor) {
  const intensity = tesouroHigh * (1 - deadFactor * 0.85);
  if (intensity <= 0.015) return;

  ctx.save();
  for (let i = 0; i < flecks.length; i += 1) {
    const f = flecks[i];
    const x = f.x * width - px * (22 * f.depth);
    const y = f.y * height - py * (10 * f.depth);
    const glint = 0.45 + 0.55 * Math.abs(Math.sin(time * f.shimmerFreq + f.shimmerPhase));
    const alpha = f.alpha * intensity * glint;
    if (alpha <= 0.01) continue;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(f.rot);
    ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(time * f.shimmerFreq * 0.7 + f.shimmerPhase)));

    // Irregular antique hammered gold-leaf flake (jinbo)
    ctx.fillStyle = `rgba(${f.rgb[0]}, ${f.rgb[1]}, ${f.rgb[2]}, ${alpha.toFixed(4)})`;
    ctx.beginPath();
    ctx.moveTo(-f.w, -f.h * 0.6);
    ctx.lineTo(f.w * 0.85, -f.h * 0.9);
    ctx.lineTo(f.w, f.h * 0.65);
    ctx.lineTo(-f.w * 0.7, f.h * 0.95);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawSteppeDust(ctx, width, height, steppeDust, px, py, time, theme, mood) {
  const intensity = theme.ambientDust * (1 - mood.deadFactor * 0.7);
  if (intensity <= 0.015) return;

  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < steppeDust.length; i += 1) {
    const d = steppeDust[i];
    const x = d.x * width - px * (20 * d.depth);
    const y = d.y * height + Math.sin(time * 0.9 + d.phase) * 5 - py * (7 * d.depth);
    const alpha = d.alpha * intensity * (0.7 + 0.3 * Math.sin(time * 1.1 + d.phase));
    if (alpha <= 0.008) continue;

    ctx.strokeStyle = `rgba(184, 194, 210, ${alpha.toFixed(4)})`;
    ctx.lineWidth = 1.05 * d.depth;
    ctx.beginPath();
    ctx.moveTo(x - d.len * 0.5, y);
    ctx.quadraticCurveTo(x, y - 1.6, x + d.len * 0.5, y + 0.8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAshenFrostVeil(ctx, width, height, tesouroLow, deadFactor) {
  const intensity = tesouroLow * (1 - deadFactor * 0.75);
  if (intensity <= 0.015) return;

  // Cold ashen mist glaze draining warmth & saturation across the scroll
  const ashGrad = ctx.createLinearGradient(0, 0, 0, height);
  ashGrad.addColorStop(0, `rgba(156, 162, 168, ${(0.12 * intensity).toFixed(4)})`);
  ashGrad.addColorStop(0.5, `rgba(182, 186, 190, ${(0.08 * intensity).toFixed(4)})`);
  ashGrad.addColorStop(1, `rgba(116, 122, 130, ${(0.16 * intensity).toFixed(4)})`);
  ctx.fillStyle = ashGrad;
  ctx.fillRect(0, 0, width, height);
}

function drawMistLakeShimmer(ctx, width, height, ripples, px, py, time, theme, mood) {
  const { balance, deadFactor, tesouroLow } = mood;
  const horizonY = height * 0.925 - py * 10;
  const sunX = width * lerp(theme.sunPos[0], 0.48, deadFactor) - px * 16;

  ctx.save();

  const waterGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  const [wR, wG, wB] = applyAshDesat(
    lerp(theme.mistRgb[0] - 4, 186, deadFactor),
    lerp(theme.mistRgb[1] - 6, 196, deadFactor),
    lerp(theme.mistRgb[2] - 8, 208, deadFactor),
    tesouroLow * 0.6
  );
  waterGrad.addColorStop(0, `rgba(${wR}, ${wG}, ${wB}, 0)`);
  waterGrad.addColorStop(0.45, `rgba(${wR}, ${wG}, ${wB}, ${(0.14 * lerp(1, 0.85, deadFactor)).toFixed(4)})`);
  waterGrad.addColorStop(1, `rgba(${wR}, ${wG}, ${wB}, ${(0.22 * lerp(1, 0.8, deadFactor)).toFixed(4)})`);
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  const colRadius = width * 0.24;
  const colGrad = ctx.createRadialGradient(
    sunX,
    height * 0.955,
    colRadius * 0.04,
    sunX,
    height * 0.955,
    colRadius
  );
  const [sR, sG, sB] = applyAshDesat(
    lerp(theme.sunCore[0], 184, deadFactor),
    lerp(theme.sunCore[1], 196, deadFactor),
    lerp(theme.sunCore[2], 210, deadFactor),
    tesouroLow * 0.65
  );
  const colStrength = lerp(0.065 + balance * 0.055, 0.06, deadFactor);
  colGrad.addColorStop(0, `rgba(${sR}, ${sG}, ${sB}, ${colStrength.toFixed(4)})`);
  colGrad.addColorStop(0.55, `rgba(${sR}, ${sG}, ${sB}, ${(colStrength * 0.42).toFixed(4)})`);
  colGrad.addColorStop(1, `rgba(${sR}, ${sG}, ${sB}, 0)`);
  ctx.fillStyle = colGrad;
  ctx.fillRect(sunX - colRadius, horizonY, colRadius * 2, height - horizonY);

  const baseInk = theme.ridges[0];
  const [inkR, inkG, inkB] = applyAshDesat(
    lerp(baseInk[0], 46, deadFactor),
    lerp(baseInk[1], 54, deadFactor),
    lerp(baseInk[2], 64, deadFactor),
    tesouroLow * 0.6
  );

  for (let i = 0; i < ripples.length; i += 1) {
    const rp = ripples[i];
    const drift = Math.sin(time * rp.freq + rp.phase) * 0.018 + time * rp.speed;
    const wrappedX = ((((rp.x + drift) % 1.12) + 1.12) % 1.12) - 0.06;
    const cx = wrappedX * width - px * 42;
    const cy = rp.y * height - py * 11;
    const breathe = 0.78 + 0.22 * Math.sin(time * (rp.freq * 1.4) + rp.phase);
    const halfW = rp.halfLen * width * breathe;
    const h = rp.thickness;

    const sunProximity = smoothstep(width * 0.34, 0, Math.abs(cx - sunX));
    const useWarm = rp.isSunlit && sunProximity > 0.15;
    const rr = useWarm ? sR : inkR;
    const gg = useWarm ? sG : inkG;
    const bb = useWarm ? sB : inkB;
    const alpha =
      rp.alpha *
      (useWarm ? 1.1 + sunProximity * 0.85 : 0.88) *
      (0.72 + 0.28 * Math.sin(time * rp.freq * 0.9 + rp.phase * 1.7));

    ctx.fillStyle = `rgba(${rr}, ${gg}, ${bb}, ${alpha.toFixed(4)})`;
    ctx.beginPath();
    ctx.moveTo(cx - halfW, cy);
    ctx.quadraticCurveTo(cx, cy - h, cx + halfW, cy);
    ctx.quadraticCurveTo(cx, cy + h * 0.85, cx - halfW, cy);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function traceOrganicBloomPath(ctx, cx, cy, baseRadius, seedPhase, lobeFreq1, lobeFreq2, lobeAmp, dir) {
  const steps = 40;
  for (let i = 0; i <= steps; i += 1) {
    const angle = (i / steps) * Math.PI * 2;
    const directionalStretch = 1 + dir * Math.cos(angle) * 0.1;
    const organic =
      1 +
      Math.sin(angle * lobeFreq1 + seedPhase) * lobeAmp +
      Math.cos(angle * lobeFreq2 - seedPhase * 1.3) * (lobeAmp * 0.55);
    const r = baseRadius * directionalStretch * organic;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawInkBursts(ctx, width, height, bursts, theme, deadFactor) {
  if (bursts.length === 0) return;
  const minDim = Math.min(width, height);

  ctx.save();
  for (let i = 0; i < bursts.length; i += 1) {
    const b = bursts[i];
    const p = clamp01(b.age / b.duration);
    if (p >= 1) continue;

    const ease = 1 - (1 - p) * (1 - p) * (1 - p);
    const fadeIn = smoothstep(0, 0.08, p);
    const fadeOut = Math.pow(1 - p, 1.5);
    const env = fadeIn * fadeOut;
    if (env <= 0.004) continue;

    const cx = b.nx * width + b.dir * ease * minDim * 0.07;
    const cy = b.ny * height - ease * minDim * 0.014;

    const inkRadius = minDim * (0.032 + ease * 0.31);
    const baseInk = theme.ridges[2];
    const inkR = Math.round(b.dir > 0 ? baseInk[0] : baseInk[0] + 6);
    const inkG = Math.round(b.dir > 0 ? baseInk[1] + 6 : baseInk[1]);
    const inkB = Math.round(b.dir > 0 ? baseInk[2] + 4 : baseInk[2]);

    ctx.beginPath();
    traceOrganicBloomPath(
      ctx,
      cx,
      cy,
      inkRadius,
      b.seedPhase,
      b.lobeFreq1,
      b.lobeFreq2,
      b.lobeAmp,
      b.dir
    );

    const inkGrad = ctx.createRadialGradient(cx, cy, inkRadius * 0.08, cx, cy, inkRadius * 1.15);
    inkGrad.addColorStop(0, `rgba(${inkR}, ${inkG}, ${inkB}, ${(0.018 * env).toFixed(4)})`);
    inkGrad.addColorStop(0.62, `rgba(${inkR}, ${inkG}, ${inkB}, ${(0.044 * env).toFixed(4)})`);
    inkGrad.addColorStop(0.86, `rgba(${inkR}, ${inkG}, ${inkB}, ${(0.088 * env).toFixed(4)})`);
    inkGrad.addColorStop(1, `rgba(${inkR}, ${inkG}, ${inkB}, 0)`);
    ctx.fillStyle = inkGrad;
    ctx.fill();

    const vermRadius = minDim * (0.042 + ease * 0.37);
    const vermBoost = b.dir < 0 ? 1.18 : 0.88;
    const acc = theme.burstAccent;
    const vermR = Math.round(lerp(acc[0], 148, deadFactor * 0.45));
    const vermG = Math.round(lerp(acc[1], 38, deadFactor * 0.45));
    const vermB = Math.round(lerp(acc[2], 40, deadFactor * 0.45));

    ctx.beginPath();
    traceOrganicBloomPath(
      ctx,
      cx + b.dir * minDim * 0.012 * ease,
      cy,
      vermRadius,
      b.seedPhase + 1.1,
      b.lobeFreq1 + 1,
      b.lobeFreq2,
      b.lobeAmp * 0.85,
      b.dir
    );
    ctx.strokeStyle = `rgba(${vermR}, ${vermG}, ${vermB}, ${(0.135 * env * vermBoost).toFixed(4)})`;
    ctx.lineWidth = lerp(3.4, 1.0, ease);
    ctx.stroke();

    const vermGrad = ctx.createRadialGradient(cx, cy, vermRadius * 0.58, cx, cy, vermRadius * 1.12);
    vermGrad.addColorStop(0, `rgba(${vermR}, ${vermG}, ${vermB}, 0)`);
    vermGrad.addColorStop(0.74, `rgba(${vermR}, ${vermG}, ${vermB}, ${(0.042 * env * vermBoost).toFixed(4)})`);
    vermGrad.addColorStop(1, `rgba(${vermR}, ${vermG}, ${vermB}, 0)`);
    ctx.fillStyle = vermGrad;
    ctx.fill();

    const outerRadius = minDim * (0.06 + ease * 0.43);
    ctx.beginPath();
    traceOrganicBloomPath(
      ctx,
      cx,
      cy,
      outerRadius,
      b.seedPhase + 2.4,
      b.lobeFreq1,
      b.lobeFreq2 + 1,
      b.lobeAmp * 0.65,
      b.dir
    );
    ctx.strokeStyle = `rgba(${inkR}, ${inkG}, ${inkB}, ${(0.065 * env).toFixed(4)})`;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    for (let d = 0; d < b.droplets.length; d += 1) {
      const drop = b.droplets[d];
      const dist = minDim * (0.045 + ease * drop.dist);
      const dx = cx + Math.cos(drop.angle) * dist;
      const dy = cy + Math.sin(drop.angle) * dist + ease * ease * 10;
      const dr = drop.r * lerp(0.7, 1.35, ease);
      const dAlpha = drop.alpha * env;
      if (dAlpha <= 0.005) continue;

      ctx.fillStyle = drop.isVermilion
        ? `rgba(${vermR}, ${vermG}, ${vermB}, ${dAlpha.toFixed(4)})`
        : `rgba(${inkR}, ${inkG}, ${inkB}, ${dAlpha.toFixed(4)})`;
      ctx.beginPath();
      ctx.arc(dx, dy, dr, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawInkMotes(ctx, width, height, motes, px, py, time, theme, deadFactor) {
  const baseInk = theme.ridges[1];
  const r = Math.round(lerp(baseInk[0], 30, deadFactor));
  const g = Math.round(lerp(baseInk[1], 35, deadFactor));
  const b = Math.round(lerp(baseInk[2], 44, deadFactor));

  ctx.save();
  for (let i = 0; i < motes.length; i += 1) {
    const m = motes[i];
    const x = m.x * width - px * (18 * m.depth);
    const y = m.y * height - py * (8 * m.depth);
    const pulse = 0.65 + 0.35 * Math.sin(time * m.freq + m.phase);
    const alpha = m.alpha * pulse * lerp(1, 0.85, deadFactor);

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
    ctx.beginPath();
    ctx.arc(x, y, m.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDynastyPetals(ctx, width, height, petals, px, py, time, theme, mood) {
  ctx.save();
  for (let i = 0; i < petals.length; i += 1) {
    const p = petals[i];
    const visibility = p.isExtra ? mood.povoLow : 1;
    if (visibility <= 0.02) continue;

    const galeSway = 1 + mood.povoLow * 1.15;
    const sway = Math.sin(time * p.swayFreq * (1 + mood.povoLow * 0.6) + p.flipPhase) * p.swayAmp * galeSway * width;
    const x = p.x * width + sway - px * (28 * p.depth);
    const y = p.y * height - py * (12 * p.depth);
    const flipScale = 0.42 + 0.58 * Math.abs(Math.cos(time * p.flipSpeed + p.flipPhase));

    const paletteRgb = theme.petalPalette[p.shadeIdx];
    // Shift petals toward parched autumn ochre-rust when povo is critically low
    const autumnR = lerp(paletteRgb[0], 158, mood.povoLow * 0.68);
    const autumnG = lerp(paletteRgb[1], 92, mood.povoLow * 0.68);
    const autumnB = lerp(paletteRgb[2], 44, mood.povoLow * 0.68);

    const [r, g, b] = applyAshDesat(
      lerp(autumnR, 118, mood.deadFactor * 0.5),
      lerp(autumnG, 40, mood.deadFactor * 0.5),
      lerp(autumnB, 44, mood.deadFactor * 0.5),
      mood.tesouroLow * 0.68
    );
    const alpha = p.alpha * visibility * lerp(1, 0.68, mood.deadFactor);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.rot);
    ctx.scale(1, flipScale);

    const s = p.size;
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.15);
    ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.85, s * 0.65, 0, s * 1.15);
    ctx.bezierCurveTo(-s * 0.85, s * 0.65, -s * 0.95, -s * 0.55, 0, -s * 1.15);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawCrimsonAsh(ctx, width, height, crimsonAsh, px, py, time, deadFactor) {
  if (deadFactor <= 0.02) return;

  ctx.save();
  for (let i = 0; i < crimsonAsh.length; i += 1) {
    const a = crimsonAsh[i];
    const sway = Math.sin(time * a.swayFreq + a.flipPhase) * a.swayAmp * width;
    const x = a.x * width + sway - px * (24 * a.depth);
    const y = a.y * height - py * (10 * a.depth);
    const flipScale = 0.36 + 0.64 * Math.abs(Math.cos(time * a.flipSpeed + a.flipPhase));
    const alpha = a.alpha * deadFactor;
    if (alpha <= 0.01) continue;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a.rot);
    ctx.scale(1, flipScale);

    const s = a.size;
    ctx.fillStyle = `rgba(${a.rgb[0]}, ${a.rgb[1]}, ${a.rgb[2]}, ${alpha.toFixed(4)})`;

    if (a.isLeaf) {
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.25);
      ctx.bezierCurveTo(s * 0.82, -s * 0.45, s * 0.72, s * 0.55, 0, s * 1.2);
      ctx.bezierCurveTo(-s * 0.65, s * 0.5, -s * 0.92, -s * 0.42, 0, -s * 1.25);
      ctx.fill();

      ctx.strokeStyle = `rgba(36, 26, 30, ${(alpha * 0.48).toFixed(4)})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.85);
      ctx.lineTo(0, s * 0.85);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-s * 1.1, -s * 0.25);
      ctx.lineTo(s * 0.35, -s * 0.72);
      ctx.lineTo(s * 1.15, s * 0.18);
      ctx.lineTo(-s * 0.2, s * 0.76);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
  ctx.restore();
}

function drawDeadEclipseVeil(ctx, width, height, deadFactor) {
  if (deadFactor <= 0.01) return;

  const veilGrad = ctx.createLinearGradient(0, 0, 0, height);
  veilGrad.addColorStop(0, `rgba(34, 43, 54, ${(0.22 * deadFactor).toFixed(4)})`);
  veilGrad.addColorStop(0.36, `rgba(176, 186, 196, ${(0.14 * deadFactor).toFixed(4)})`);
  veilGrad.addColorStop(0.72, `rgba(68, 79, 92, ${(0.13 * deadFactor).toFixed(4)})`);
  veilGrad.addColorStop(1, `rgba(22, 28, 36, ${(0.25 * deadFactor).toFixed(4)})`);
  ctx.fillStyle = veilGrad;
  ctx.fillRect(0, 0, width, height);

  const outerR = Math.hypot(width, height) * 0.6;
  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.44,
    outerR * 0.28,
    width * 0.5,
    height * 0.44,
    outerR
  );
  vignette.addColorStop(0, 'rgba(24, 30, 38, 0)');
  vignette.addColorStop(0.68, `rgba(30, 38, 48, ${(0.08 * deadFactor).toFixed(4)})`);
  vignette.addColorStop(1, `rgba(18, 23, 30, ${(0.24 * deadFactor).toFixed(4)})`);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

function buildLightningFork(rng) {
  // Choose upper-left or upper-right sky so center headline/pillars stay clear
  const startX = rng() < 0.5 ? 0.14 + rng() * 0.18 : 0.68 + rng() * 0.18;
  const startY = 0.03 + rng() * 0.04;
  const mainPoints = [{ x: startX, y: startY }];
  let cx = startX;
  let cy = startY;
  const segs = 6;
  for (let i = 1; i <= segs; i += 1) {
    cx += (rng() - 0.5) * 0.038;
    cy += 0.022 + rng() * 0.018;
    mainPoints.push({ x: cx, y: cy });
  }
  const pivot = mainPoints[2];
  const dir = rng() < 0.5 ? -1 : 1;
  const branchPoints = [
    { x: pivot.x, y: pivot.y },
    { x: pivot.x + dir * (0.016 + rng() * 0.014), y: pivot.y + 0.024 + rng() * 0.012 },
    { x: pivot.x + dir * (0.032 + rng() * 0.018), y: pivot.y + 0.048 + rng() * 0.014 },
  ];
  return { mainPoints, branchPoints };
}

function computeTargetMood(state) {
  const s = state.stats || {};
  const isPlaying = state.screen === 'playing';
  const ceu = typeof s.ceu === 'number' ? s.ceu : 50;
  const povo = typeof s.povo === 'number' ? s.povo : 50;
  const exercito = typeof s.exercito === 'number' ? s.exercito : 50;
  const tesouro = typeof s.tesouro === 'number' ? s.tesouro : 50;

  const ceuLow = isPlaying ? getLowCrisisIntensity(ceu) : 0;
  const ceuHigh = isPlaying ? getHighCrisisIntensity(ceu) : 0;
  const povoLow = isPlaying ? getLowCrisisIntensity(povo) : 0;
  const povoHigh = isPlaying ? getHighCrisisIntensity(povo) : 0;
  const exercitoLow = isPlaying ? getLowCrisisIntensity(exercito) : 0;
  const exercitoHigh = isPlaying ? getHighCrisisIntensity(exercito) : 0;
  const exercitoAny = Math.max(exercitoLow, exercitoHigh);
  const tesouroLow = isPlaying ? getLowCrisisIntensity(tesouro) : 0;
  const tesouroHigh = isPlaying ? getHighCrisisIntensity(tesouro) : 0;

  const avgDeviation =
    (Math.abs(ceu - 50) +
      Math.abs(povo - 50) +
      Math.abs(exercito - 50) +
      Math.abs(tesouro - 50)) /
    200;
  const balance = clamp01(1 - avgDeviation);
  const danger = Math.max(
    ceuLow,
    ceuHigh,
    povoLow,
    povoHigh,
    exercitoAny,
    tesouroLow,
    tesouroHigh
  );
  const deadFactor = state.screen === 'dead' ? 1 : 0;

  return {
    balance,
    danger,
    ceuLow,
    ceuHigh,
    povoLow,
    povoHigh,
    exercitoLow,
    exercitoHigh,
    exercitoAny,
    tesouroLow,
    tesouroHigh,
    deadFactor,
  };
}

export function SumieCanvas({ stats, screen = 'playing', dynastyId = 'han' }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ stats, screen, dynastyId });
  const drawStaticRef = useRef(null);

  // Sync latest React props into ref inside useEffect without tearing down the canvas loop
  useEffect(() => {
    stateRef.current = { stats, screen, dynastyId };
    if (drawStaticRef.current) {
      drawStaticRef.current();
    }
  }, [stats, screen, dynastyId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const ridgePoints = RIDGE_SPECS.map((spec) => buildRidgePoints(spec, RIDGE_SEGMENTS));
    const pagodaAnchor = findRidgeCrestAnchor(RIDGE_SPECS[1], ridgePoints[1], 0.19, 0.3);
    const ridgeDianSets = buildRidgeDianClusters(RIDGE_SPECS, ridgePoints, pagodaAnchor);
    const {
      motes,
      petals,
      embers,
      lanterns,
      goldFlecks,
      incenseRibbons,
      steppeDust,
      cranes,
      crimsonAsh,
      lakeRipples,
    } = createSceneEntities();
    const inkBursts = [];
    const burstRng = createRng(0x9b4d7123);
    const lightningRng = createRng(0x71e4c9a1);
    const lightningState = {
      cooldown: 3.4,
      flash: 0,
      mainPoints: [],
      branchPoints: [],
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let rafId = null;
    let lastTs = 0;
    let elapsed = 0;

    let targetPx = 0;
    let targetPy = 0;
    let px = 0;
    let py = 0;

    const initialMood = computeTargetMood(stateRef.current);
    const mood = { ...initialMood };

    const initialTheme = DYNASTY_THEMES[stateRef.current.dynastyId] || DYNASTY_THEMES.han;
    const currentTheme = cloneTheme(initialTheme);

    function spawnInkBurst(detail) {
      if (reducedMotion) return;
      const dir = detail?.direction === 'left' ? -1 : detail?.direction === 'right' ? 1 : 0;
      const vw = Math.max(1, width || window.innerWidth || 1);
      const vh = Math.max(1, height || window.innerHeight || 1);
      const rawX = typeof detail?.x === 'number' && !Number.isNaN(detail.x) ? detail.x : vw * 0.5;
      const rawY = typeof detail?.y === 'number' && !Number.isNaN(detail.y) ? detail.y : vh * 0.52;

      const droplets = [];
      for (let i = 0; i < 7; i += 1) {
        const baseAngle =
          dir === 0
            ? burstRng() * Math.PI * 2
            : (dir < 0 ? Math.PI : 0) + (burstRng() - 0.5) * 2.1;
        droplets.push({
          angle: baseAngle,
          dist: 0.14 + burstRng() * 0.24,
          r: 1.3 + burstRng() * 2.6,
          alpha: 0.08 + burstRng() * 0.11,
          isVermilion: i % 2 === 0,
        });
      }

      inkBursts.push({
        nx: clamp01(rawX / vw),
        ny: clamp01(rawY / vh),
        dir,
        age: 0,
        duration: 1.65 + burstRng() * 0.3,
        seedPhase: burstRng() * Math.PI * 2,
        lobeFreq1: 3 + Math.floor(burstRng() * 3),
        lobeFreq2: 5 + Math.floor(burstRng() * 3),
        lobeAmp: 0.065 + burstRng() * 0.045,
        droplets,
      });

      if (inkBursts.length > MAX_INK_BURSTS) {
        inkBursts.shift();
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width || window.innerWidth);
      height = Math.max(1, rect.height || window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reducedMotion) {
        drawStatic();
      }
    }

    function paintScene(time) {
      ctx.clearRect(0, 0, width, height);

      // 1. Dynasty sky atmospheric glaze & parched drought haze (povo_low)
      drawSkyWash(ctx, width, height, currentTheme, mood);

      // 2. Celestial sun / moon halo (adapts to dynasty palette, ceu_high radiance, and death eclipse)
      drawSunHalo(ctx, width, height, px, py, time, currentTheme, mood);

      // 3. Brooding storm ink clouds + rare faint organic ink-lightning fork (ceu_low)
      drawInkCloudsAndLightning(
        ctx,
        width,
        height,
        px,
        py,
        time,
        mood,
        lightningState,
        reducedMotion
      );

      // 4. Sacred golden incense columns drifting upward (ceu_high)
      drawSacredIncenseColumns(
        ctx,
        width,
        height,
        incenseRibbons,
        px,
        py,
        time,
        mood.ceuHigh,
        mood.deadFactor
      );

      // 5. Gliding ink cranes in the upper scroll sky
      drawInkCranes(ctx, width, height, cranes, px, py, time, currentTheme, mood);

      // 6. Layered Shan Shui ridges, cliff pagoda, dian pines, war smoke/embers, and mist ribbons
      for (let i = 0; i < RIDGE_SPECS.length; i += 1) {
        if (i === 1) {
          drawCliffPagoda(
            ctx,
            width,
            height,
            RIDGE_SPECS[1],
            pagodaAnchor,
            px,
            py,
            time,
            currentTheme,
            mood
          );
        }

        drawMountainRidge(
          ctx,
          width,
          height,
          RIDGE_SPECS[i],
          i,
          ridgePoints[i],
          ridgeDianSets[i],
          px,
          py,
          time,
          currentTheme,
          mood
        );

        if (i === 1) {
          drawWarHorizonSmokeAndEmbers(
            ctx,
            width,
            height,
            embers,
            px,
            py,
            time,
            currentTheme,
            mood
          );
          drawFestivalLanterns(
            ctx,
            width,
            height,
            lanterns,
            px,
            py,
            time,
            mood.povoHigh,
            mood.deadFactor
          );
        }

        for (let m = 0; m < MIST_RIBBONS.length; m += 1) {
          if (MIST_RIBBONS[m].afterRidge === i) {
            drawMistRibbon(
              ctx,
              width,
              height,
              MIST_RIBBONS[m],
              px,
              py,
              time,
              currentTheme,
              mood
            );
          }
        }
      }

      // 7. Calligraphic mist-lake reflection shimmer
      drawMistLakeShimmer(ctx, width, height, lakeRipples, px, py, time, currentTheme, mood);

      // 8. Expanding watercolor ink + dynasty-pigment ripple blooms on committed choices
      drawInkBursts(ctx, width, height, inkBursts, currentTheme, mood.deadFactor);

      // 9. Ambient motes, Yuan steppe dust, dynasty petals / autumn gale, antique gold-leaf flecks
      drawInkMotes(ctx, width, height, motes, px, py, time, currentTheme, mood.deadFactor);
      drawSteppeDust(ctx, width, height, steppeDust, px, py, time, currentTheme, mood);
      drawDynastyPetals(ctx, width, height, petals, px, py, time, currentTheme, mood);
      drawGoldLeafFlecks(
        ctx,
        width,
        height,
        goldFlecks,
        px,
        py,
        time,
        mood.tesouroHigh,
        mood.deadFactor
      );

      // 10. Cold ashen desaturating mist veil when tesouro is critically low
      drawAshenFrostVeil(ctx, width, height, mood.tesouroLow, mood.deadFactor);

      // 11. Death eclipse veil & slow-falling crimson ash/leaves
      drawDeadEclipseVeil(ctx, width, height, mood.deadFactor);
      drawCrimsonAsh(ctx, width, height, crimsonAsh, px, py, time, mood.deadFactor);
    }

    function stepParticles(dt) {
      const slowScale = lerp(1, 0.45, mood.deadFactor);

      for (let i = 0; i < cranes.length; i += 1) {
        const c = cranes[i];
        c.x += c.speed * dt * lerp(1, 0.55, mood.deadFactor);
        if (c.x > 1.12) c.x = -0.12;
      }

      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        m.x += m.vx * dt * slowScale;
        m.y += m.vy * dt * slowScale;
        if (m.y < -0.04) {
          m.y = 1.03;
          m.x = (m.x + 0.37) % 1;
        }
        if (m.x < -0.04) m.x = 1.03;
        else if (m.x > 1.04) m.x = -0.03;
      }

      // Petals accelerate into a swirling autumn leaf gale when povo <= 22
      const petalVxMult = (1 + mood.povoLow * 2.1) * slowScale;
      const petalVyMult = (1 + mood.povoLow * 0.85) * slowScale;
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.x += p.vx * dt * petalVxMult;
        p.y += p.vy * dt * petalVyMult;
        p.rot += p.rotSpeed * dt * (1 + mood.povoLow * 1.1) * slowScale;
        if (p.y > 1.08) {
          p.y = -0.06;
          p.x = ((p.x + 0.61) % 1.15) - 0.05;
        }
        if (p.x < -0.1) p.x = 1.08;
      }

      // Embers step when exercito is critical OR during Qin dynasty ambient glow
      if (mood.exercitoAny > 0.01 || currentTheme.ambientEmber > 0.02) {
        const surge = 1 + mood.exercitoAny * 0.55;
        for (let i = 0; i < embers.length; i += 1) {
          const e = embers[i];
          e.x += e.vx * dt * surge * slowScale;
          e.y += e.vy * dt * surge * slowScale;
          if (e.y < 0.28) {
            e.y = 0.89 + (i % 7) * 0.014;
            e.x = (e.x + 0.29) % 1;
          }
          if (e.x < -0.04) e.x = 1.03;
          else if (e.x > 1.04) e.x = -0.03;
        }
      }

      if (mood.povoHigh > 0.01) {
        for (let i = 0; i < lanterns.length; i += 1) {
          const l = lanterns[i];
          l.y += l.vy * dt * slowScale;
          if (l.y < -0.08) {
            l.y = 1.04;
            const sideBase = i % 2 === 0 ? 0.04 : 0.66;
            l.x = sideBase + ((l.x * 1.7 + 0.13) % 0.3);
          }
        }
      }

      if (mood.tesouroHigh > 0.01) {
        for (let i = 0; i < goldFlecks.length; i += 1) {
          const f = goldFlecks[i];
          f.x += f.vx * dt * slowScale;
          f.y += f.vy * dt * slowScale;
          f.rot += f.rotSpeed * dt * slowScale;
          if (f.y > 1.06) {
            f.y = -0.04;
            f.x = (f.x + 0.41) % 1;
          }
          if (f.x < -0.06) f.x = 1.05;
          else if (f.x > 1.06) f.x = -0.05;
        }
      }

      if (currentTheme.ambientDust > 0.02) {
        for (let i = 0; i < steppeDust.length; i += 1) {
          const d = steppeDust[i];
          d.x += d.vx * dt * slowScale;
          d.y += d.vy * dt * slowScale;
          if (d.x > 1.12) {
            d.x = -0.12;
            d.y = 0.14 + ((d.y + 0.23) % 0.76);
          }
        }
      }

      // Rare organic lightning cadence during ceu_low
      if (mood.ceuLow > 0.12 && mood.deadFactor < 0.5) {
        if (lightningState.flash > 0) {
          lightningState.flash = Math.max(0, lightningState.flash - dt * 3.4);
        } else {
          lightningState.cooldown -= dt;
          if (lightningState.cooldown <= 0) {
            const fork = buildLightningFork(lightningRng);
            lightningState.mainPoints = fork.mainPoints;
            lightningState.branchPoints = fork.branchPoints;
            lightningState.flash = 0.92;
            lightningState.cooldown = 4.6 + lightningRng() * 4.4;
          }
        }
      } else {
        lightningState.flash = Math.max(0, lightningState.flash - dt * 4);
      }

      if (mood.deadFactor > 0.01) {
        for (let i = 0; i < crimsonAsh.length; i += 1) {
          const a = crimsonAsh[i];
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          a.rot += a.rotSpeed * dt;
          if (a.y > 1.08) {
            a.y = -0.06;
            a.x = ((a.x + 0.43) % 1.12) - 0.06;
          }
          if (a.x < -0.1) a.x = 1.08;
        }
      }

      for (let i = inkBursts.length - 1; i >= 0; i -= 1) {
        inkBursts[i].age += dt;
        if (inkBursts[i].age >= inkBursts[i].duration) {
          inkBursts.splice(i, 1);
        }
      }
    }

    function drawStatic() {
      const target = computeTargetMood(stateRef.current);
      Object.assign(mood, target);
      const targetTheme = DYNASTY_THEMES[stateRef.current.dynastyId] || DYNASTY_THEMES.han;
      easeTheme(currentTheme, targetTheme, 1);
      px = 0;
      py = 0;
      inkBursts.length = 0;
      lightningState.flash = 0;
      paintScene(0.8);
    }

    function tick(ts) {
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      elapsed += dt;

      const parallaxEase = 1 - Math.exp(-dt * 3.8);
      px = lerp(px, targetPx, parallaxEase);
      py = lerp(py, targetPy, parallaxEase);

      const target = computeTargetMood(stateRef.current);
      const moodEase = 1 - Math.exp(-dt * 2.4);
      mood.balance = lerp(mood.balance, target.balance, moodEase);
      mood.danger = lerp(mood.danger, target.danger, moodEase);
      mood.ceuLow = lerp(mood.ceuLow, target.ceuLow, moodEase);
      mood.ceuHigh = lerp(mood.ceuHigh, target.ceuHigh, moodEase);
      mood.povoLow = lerp(mood.povoLow, target.povoLow, moodEase);
      mood.povoHigh = lerp(mood.povoHigh, target.povoHigh, moodEase);
      mood.exercitoLow = lerp(mood.exercitoLow, target.exercitoLow, moodEase);
      mood.exercitoHigh = lerp(mood.exercitoHigh, target.exercitoHigh, moodEase);
      mood.exercitoAny = lerp(mood.exercitoAny, target.exercitoAny, moodEase);
      mood.tesouroLow = lerp(mood.tesouroLow, target.tesouroLow, moodEase);
      mood.tesouroHigh = lerp(mood.tesouroHigh, target.tesouroHigh, moodEase);
      mood.deadFactor = lerp(mood.deadFactor, target.deadFactor, moodEase * 0.7);

      const targetTheme = DYNASTY_THEMES[stateRef.current.dynastyId] || DYNASTY_THEMES.han;
      const themeEase = 1 - Math.exp(-dt * 2.8);
      easeTheme(currentTheme, targetTheme, themeEase);

      stepParticles(dt);
      paintScene(elapsed);

      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafId !== null) return;
      drawStaticRef.current = null;
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function handleMouseMove(e) {
      if (reducedMotion) return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      targetPx = (e.clientX / vw - 0.5) * 2;
      targetPy = (e.clientY / vh - 0.5) * 2;
    }

    function handleMouseLeave() {
      targetPx = 0;
      targetPy = 0;
    }

    function handleInkBurst(e) {
      spawnInkBurst(e?.detail);
    }

    function handleMotionChange(e) {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        drawStaticRef.current = drawStatic;
        drawStatic();
      } else {
        startLoop();
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('sumie:ink-burst', handleInkBurst);
    motionQuery.addEventListener('change', handleMotionChange);

    if (reducedMotion) {
      drawStaticRef.current = drawStatic;
      drawStatic();
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      drawStaticRef.current = null;
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('sumie:ink-burst', handleInkBurst);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="sumie-canvas" aria-hidden="true" />;
}

export default SumieCanvas;
