const MUTE_STORAGE_KEY = 'mandato-do-ceu-muted';
const AMBIENCE_MUTE_STORAGE_KEY = 'mandato-do-ceu-ambience-muted';
const SFX_MUTE_STORAGE_KEY = 'mandato-do-ceu-sfx-muted';
const PAPER_HOVER_THROTTLE_MS = 120;
const GONG_FUNDAMENTAL = 73.42; // D2 — resonant imperial bronze fundamental

// Five traditional Chinese Wusheng (五聲) pentatonic modes anchored around D4..A5
const PENTATONIC_MODES = {
  // Gong (宮): D major pentatonic — radiant courtly poise (Han)
  gong: {
    scale: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0],
    bassRoot: 146.83, // D3
    bassFifth: 220.0, // A3
    bellChord: [293.66, 440.0, 587.33, 739.99],
  },
  // Tang Gong (唐宮): luminous E major pentatonic — golden Chang'an splendor (Tang)
  tang_gong: {
    scale: [329.63, 369.99, 415.3, 493.88, 554.37, 659.25, 739.99, 830.61, 987.77],
    bassRoot: 164.81, // E3
    bassFifth: 246.94, // B3
    bellChord: [329.63, 493.88, 659.25, 830.61],
  },
  // Shang (商): open, windswept steppe pentatonic (Yuan)
  shang: {
    scale: [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0],
    bassRoot: 146.83, // D3
    bassFifth: 220.0, // A3
    bellChord: [293.66, 392.0, 587.33, 783.99],
  },
  // Jue (角): serene celadon-mist contemplative pentatonic (Song)
  jue: {
    scale: [293.66, 349.23, 392.0, 466.16, 523.25, 587.33, 698.46, 783.99, 932.33],
    bassRoot: 146.83, // D3
    bassFifth: 196.0, // G3 (celadon 4th floor)
    bellChord: [293.66, 392.0, 523.25, 698.46],
  },
  // Zhi (徵): luminous porcelain classic Mo Li Hua mode (Ming)
  zhi: {
    scale: [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0],
    bassRoot: 146.83, // D3
    bassFifth: 220.0, // A3
    bellChord: [293.66, 440.0, 587.33, 783.99],
  },
  // Yu (羽): D minor pentatonic — solemn archaic bronze grandeur (Qin)
  yu: {
    scale: [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 783.99, 880.0],
    bassRoot: 146.83, // D3
    bassFifth: 220.0, // A3
    bellChord: [293.66, 349.23, 440.0, 587.33],
  },
};

const DYNASTY_MODE_MAP = {
  han: 'gong',
  tang: 'tang_gong',
  song: 'jue',
  ming: 'zhi',
  qin: 'yu',
  yuan: 'shang',
};

// 32-step melodic composition inspired by Mo Li Hua (茉莉花) & Gaoshan Liushui (高山流水).
// Each bar plays 2-3 expressive Guzheng arpeggio notes (~1.2-1.6s), Guqin bass fifth,
// and an airy Dizi bamboo flute harmonic on every 2nd/4th phrase.
const MELODIC_PHRASES = [
  // Stanza I — Dawn on the Jasmine Pavilion (bars 1-8)
  { notes: [2, 3, 5], times: [0.05, 0.24, 0.46], bass: 0, vibrato: true },
  { notes: [5, 6, 5], times: [0.05, 0.28, 0.56], bass: 3, dizi: 5, vibrato: false },
  { notes: [3, 2, 3], times: [0.05, 0.26, 0.5], bass: 2, vibrato: true },
  { notes: [2, 1, 0], times: [0.05, 0.3, 0.62], bass: 0, dizi: 3, diziRich: true, vibrato: true },
  { notes: [2, 3, 5], times: [0.05, 0.24, 0.48], bass: 0, vibrato: false },
  { notes: [6, 7, 5], times: [0.05, 0.26, 0.54], bass: 3, dizi: 6, vibrato: true },
  { notes: [4, 3, 2], times: [0.05, 0.28, 0.55], bass: 2, vibrato: false },
  { notes: [1, 2, 3], times: [0.05, 0.32, 0.66], bass: 0, dizi: 5, diziRich: true, vibrato: true },

  // Stanza II — High Mountains, Flowing Water (bars 9-16)
  { notes: [0, 2, 4], times: [0.05, 0.22, 0.44], bass: 0, vibrato: true },
  { notes: [5, 4, 3], times: [0.05, 0.27, 0.54], bass: 3, dizi: 7, vibrato: false },
  { notes: [2, 5, 6], times: [0.05, 0.25, 0.5], bass: 2, vibrato: true },
  { notes: [5, 3, 2], times: [0.05, 0.3, 0.6], bass: 0, dizi: 5, diziRich: true, vibrato: true },
  { notes: [3, 5, 7], times: [0.05, 0.23, 0.48], bass: 3, vibrato: false },
  { notes: [8, 7, 5], times: [0.05, 0.26, 0.56], bass: 3, dizi: 8, vibrato: true },
  { notes: [6, 5, 3], times: [0.05, 0.28, 0.58], bass: 2, vibrato: false },
  { notes: [2, 3, 5], times: [0.05, 0.34, 0.68], bass: 0, dizi: 5, diziRich: true, vibrato: true },

  // Stanza III — Mist Over the Southern River (bars 17-24)
  { notes: [5, 3], times: [0.06, 0.34], bass: 0, vibrato: true },
  { notes: [2, 3, 4], times: [0.05, 0.27, 0.55], bass: 2, dizi: 6, vibrato: false },
  { notes: [5, 6, 7], times: [0.05, 0.24, 0.49], bass: 3, vibrato: true },
  { notes: [6, 5, 3], times: [0.05, 0.31, 0.64], bass: 0, dizi: 7, diziRich: true, vibrato: true },
  { notes: [4, 5, 3], times: [0.05, 0.26, 0.52], bass: 2, vibrato: false },
  { notes: [2, 1, 2], times: [0.05, 0.29, 0.58], bass: 0, dizi: 5, vibrato: true },
  { notes: [0, 3, 5], times: [0.05, 0.24, 0.48], bass: 0, vibrato: false },
  { notes: [3, 2, 0], times: [0.05, 0.33, 0.66], bass: 0, dizi: 4, diziRich: true, vibrato: true },

  // Stanza IV — Return to the Jade Terrace (bars 25-32)
  { notes: [2, 5, 6], times: [0.05, 0.23, 0.47], bass: 3, vibrato: true },
  { notes: [7, 6, 5], times: [0.05, 0.27, 0.55], bass: 3, dizi: 7, vibrato: false },
  { notes: [3, 4, 5], times: [0.05, 0.25, 0.51], bass: 2, vibrato: true },
  { notes: [6, 5], times: [0.06, 0.36], bass: 3, dizi: 6, diziRich: true, vibrato: true },
  { notes: [5, 3, 2], times: [0.05, 0.26, 0.52], bass: 2, vibrato: false },
  { notes: [3, 2, 1], times: [0.05, 0.28, 0.56], bass: 0, dizi: 5, vibrato: true },
  { notes: [2, 3, 1], times: [0.05, 0.27, 0.54], bass: 0, vibrato: false },
  { notes: [0, 2, 5], times: [0.05, 0.32, 0.66], bass: 0, dizi: 5, diziRich: true, vibrato: true },
];

let audioCtx = null;
let masterBus = null;
let noiseBuffer = null;
let lastPaperHoverAt = -Infinity;
let phraseCursor = 0;
let activePhraseBus = null;
let ambienceWanted = false;
let ambienceDynastyId = 'han';
let ambienceNodes = null;

function readStorageFlag(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    return window.localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

function writeStorageFlag(key, value) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, String(Boolean(value)));
    }
  } catch {
    // Ignore storage errors (private mode, quota, sandboxed iframes).
  }
}

let muted = readStorageFlag(MUTE_STORAGE_KEY);
let ambienceMuted = readStorageFlag(AMBIENCE_MUTE_STORAGE_KEY);
let sfxMuted = readStorageFlag(SFX_MUTE_STORAGE_KEY);

function nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  return Date.now();
}

function getModeProfile(dynastyId = 'han') {
  const modeKey = DYNASTY_MODE_MAP[dynastyId] || 'gong';
  return PENTATONIC_MODES[modeKey] || PENTATONIC_MODES.gong;
}

function ensureAudioGraph() {
  if (muted || typeof window === 'undefined') {
    return null;
  }

  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) {
    return null;
  }

  if (!audioCtx) {
    try {
      audioCtx = new AudioCtor();

      // Gentle master warmth filter + soft limiter so layered sounds never clip or sound harsh
      const warmthFilter = audioCtx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 6800;
      warmthFilter.Q.value = 0.5;

      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 24;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.22;

      const masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.72;

      warmthFilter.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      masterBus = warmthFilter;
      noiseBuffer = createWarmNoiseBuffer(audioCtx, 1.5);
    } catch {
      audioCtx = null;
      masterBus = null;
      noiseBuffer = null;
      return null;
    }
  }

  if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
    try {
      const resumed = audioCtx.resume();
      if (resumed && typeof resumed.catch === 'function') {
        resumed.catch(() => {});
      }
    } catch {
      // Ignore autoplay resume rejections.
    }
  }

  return audioCtx;
}

// Slightly darkened pink-ish noise sounds much closer to Xuan paper & silk than harsh white noise
function createWarmNoiseBuffer(ctx, durationSec) {
  const sampleCount = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < sampleCount; i += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 1.9));
  }

  return buffer;
}

function triggerGuzhengPluck(
  ctx,
  dest,
  frequency,
  startTime,
  gainLevel = 0.11,
  duration = 1.45,
  options = {}
) {
  const { vibrato = false, pitchBendRatio = 1.0045 } = options;

  const noteGain = ctx.createGain();
  noteGain.gain.setValueAtTime(0.0001, startTime);
  noteGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.005);
  noteGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, gainLevel * 0.34), startTime + 0.24);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(frequency * 5.4, 4800), startTime);
  filter.frequency.exponentialRampToValueAtTime(Math.max(frequency * 1.7, 380), startTime + 0.24);
  filter.Q.value = 1.2;

  // Fundamental body (triangle) with expressive string-pluck pitch settle
  const fundamental = ctx.createOscillator();
  fundamental.type = 'triangle';
  fundamental.frequency.setValueAtTime(frequency * pitchBendRatio, startTime);
  fundamental.frequency.exponentialRampToValueAtTime(frequency, startTime + 0.034);

  // Subtle rouxian (揉弦) left-hand string-press vibrato bloom
  if (vibrato && duration >= 0.7) {
    const vibOsc = ctx.createOscillator();
    vibOsc.type = 'sine';
    vibOsc.frequency.setValueAtTime(4.8, startTime + 0.12);

    const vibGain = ctx.createGain();
    vibGain.gain.setValueAtTime(0.0001, startTime);
    vibGain.gain.linearRampToValueAtTime(frequency * 0.0065, startTime + 0.32);
    vibGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.88);

    vibOsc.connect(vibGain);
    vibGain.connect(fundamental.frequency);
    vibOsc.start(startTime + 0.08);
    vibOsc.stop(startTime + duration + 0.02);
  }

  // Soft octave harmonic that decays faster than the fundamental
  const harmonic = ctx.createOscillator();
  harmonic.type = 'sine';
  harmonic.frequency.setValueAtTime(frequency * 2, startTime);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.0001, startTime);
  harmonicGain.gain.linearRampToValueAtTime(0.28, startTime + 0.004);
  harmonicGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.48);

  fundamental.connect(filter);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(filter);
  filter.connect(noteGain);
  noteGain.connect(dest);

  fundamental.start(startTime);
  harmonic.start(startTime);
  fundamental.stop(startTime + duration + 0.03);
  harmonic.stop(startTime + duration * 0.52);

  // Delicate plectrum / fingernail transient
  if (noiseBuffer) {
    const pick = ctx.createBufferSource();
    pick.buffer = noiseBuffer;

    const pickFilter = ctx.createBiquadFilter();
    pickFilter.type = 'bandpass';
    pickFilter.frequency.setValueAtTime(Math.min(frequency * 4.2, 3200), startTime);
    pickFilter.Q.value = 2.4;

    const pickGain = ctx.createGain();
    pickGain.gain.setValueAtTime(0.0001, startTime);
    pickGain.gain.linearRampToValueAtTime(gainLevel * 0.24, startTime + 0.003);
    pickGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.026);

    pick.connect(pickFilter);
    pickFilter.connect(pickGain);
    pickGain.connect(dest);

    pick.start(startTime, Math.random() * 0.6, 0.04);
  }
}

// Warm silk-string Guqin bass fifth drone beneath melodic phrases
function triggerGuqinBass(ctx, dest, rootFreq, fifthFreq, startTime, duration = 1.45) {
  const bus = ctx.createBiquadFilter();
  bus.type = 'lowpass';
  bus.frequency.setValueAtTime(760, startTime);
  bus.frequency.exponentialRampToValueAtTime(340, startTime + duration);
  bus.Q.value = 0.7;
  bus.connect(dest);

  const voices = [
    { freq: rootFreq, gain: 0.052, slideFrom: rootFreq * 0.986, delay: 0 },
    { freq: fifthFreq, gain: 0.03, slideFrom: fifthFreq * 1.008, delay: 0.035 },
  ];

  for (const voice of voices) {
    const t0 = startTime + voice.delay;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(voice.slideFrom, t0);
    osc.frequency.exponentialRampToValueAtTime(voice.freq, t0 + 0.09);

    const body = ctx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(voice.freq, t0);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.0001, t0);
    bodyGain.gain.linearRampToValueAtTime(voice.gain * 0.25, t0 + 0.02);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration * 0.6);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(voice.gain, t0 + 0.022);
    g.gain.exponentialRampToValueAtTime(voice.gain * 0.4, t0 + 0.42);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    osc.connect(g);
    body.connect(bodyGain);
    bodyGain.connect(g);
    g.connect(bus);

    osc.start(t0);
    body.start(t0);
    osc.stop(t0 + duration + 0.04);
    body.stop(t0 + duration * 0.65);
  }
}

// Soft breathy Dizi (笛子) bamboo flute sustained harmonic
function triggerDiziBreath(
  ctx,
  dest,
  frequency,
  startTime,
  duration = 1.25,
  gainLevel = 0.044
) {
  const fluteFilter = ctx.createBiquadFilter();
  fluteFilter.type = 'lowpass';
  fluteFilter.frequency.setValueAtTime(Math.min(frequency * 3.6, 3600), startTime);
  fluteFilter.Q.value = 0.8;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(gainLevel, startTime + 0.2);
  env.gain.linearRampToValueAtTime(gainLevel * 0.78, startTime + duration * 0.62);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  fluteFilter.connect(env);
  env.connect(dest);

  // Pure bamboo tone with gentle upward breath scoop
  const main = ctx.createOscillator();
  main.type = 'sine';
  main.frequency.setValueAtTime(frequency * 0.992, startTime);
  main.frequency.exponentialRampToValueAtTime(frequency, startTime + 0.14);

  // Delicate dimo membrane overtone shimmer
  const overtone = ctx.createOscillator();
  overtone.type = 'sine';
  overtone.frequency.setValueAtTime(frequency * 2, startTime);

  const overtoneGain = ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.18, startTime);

  // Gentle lyrical bamboo vibrato
  const vib = ctx.createOscillator();
  vib.type = 'sine';
  vib.frequency.setValueAtTime(5.1, startTime + 0.16);

  const vibDepth = ctx.createGain();
  vibDepth.gain.setValueAtTime(0.0001, startTime);
  vibDepth.gain.linearRampToValueAtTime(frequency * 0.0055, startTime + 0.36);

  vib.connect(vibDepth);
  vibDepth.connect(main.frequency);

  main.connect(fluteFilter);
  overtone.connect(overtoneGain);
  overtoneGain.connect(fluteFilter);

  main.start(startTime);
  overtone.start(startTime);
  vib.start(startTime + 0.12);
  main.stop(startTime + duration + 0.04);
  overtone.stop(startTime + duration + 0.04);
  vib.stop(startTime + duration + 0.04);

  // Airy bamboo breath whisper
  if (noiseBuffer) {
    const air = ctx.createBufferSource();
    air.buffer = noiseBuffer;

    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.setValueAtTime(Math.min(frequency * 2.1, 2900), startTime);
    airFilter.Q.value = 4.2;

    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(0.0001, startTime);
    airGain.gain.linearRampToValueAtTime(gainLevel * 0.28, startTime + 0.18);
    airGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.92);

    air.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(dest);

    air.start(startTime, Math.random() * 0.35, Math.min(duration, 1.4));
  }
}

// Resonant bronze Bianzhong (編鐘) imperial chime bell voice
function triggerBianzhongBell(ctx, dest, frequency, startTime, gainLevel = 0.055, decay = 2.65) {
  const bellFilter = ctx.createBiquadFilter();
  bellFilter.type = 'lowpass';
  bellFilter.frequency.setValueAtTime(Math.min(frequency * 6.5, 5200), startTime);
  bellFilter.frequency.exponentialRampToValueAtTime(Math.max(frequency * 1.9, 620), startTime + decay);
  bellFilter.Q.value = 0.7;
  bellFilter.connect(dest);

  // Oval bronze bells produce a slight dual-tone shimmer + crystalline upper partial
  const partials = [
    { ratio: 1.0, gain: gainLevel, decay },
    { ratio: 1.0038, gain: gainLevel * 0.52, decay: decay * 0.9 },
    { ratio: 2.008, gain: gainLevel * 0.32, decay: decay * 0.62 },
    { ratio: 2.985, gain: gainLevel * 0.14, decay: decay * 0.42 },
  ];

  for (const partial of partials) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency * partial.ratio, startTime);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(partial.gain, startTime + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + partial.decay);

    osc.connect(g);
    g.connect(bellFilter);
    osc.start(startTime);
    osc.stop(startTime + partial.decay + 0.05);
  }
}

function fadeOutActivePhrase(ctx, startTime) {
  if (!activePhraseBus) {
    return;
  }
  const retiringBus = activePhraseBus;
  activePhraseBus = null;

  try {
    const param = retiringBus.gain;
    if (typeof param.cancelScheduledValues === 'function') {
      param.cancelScheduledValues(startTime);
    }
    const current =
      typeof param.value === 'number' && param.value > 0.0001 ? param.value : 1;
    param.setValueAtTime(current, startTime);
    param.exponentialRampToValueAtTime(0.0001, startTime + 0.095);
  } catch {
    // Ignore automation errors on torn-down nodes
  }

  if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
    window.setTimeout(() => {
      try {
        retiringBus.disconnect();
      } catch {
        // Already disconnected
      }
    }, 180);
  }
}

function stopSafe(node) {
  if (!node) return;
  try {
    node.stop();
  } catch {
    // ignore already stopped node
  }
}

// Gentle procedural calls of iconic Chinese birds (Hwamei, Bulbul, Bamboo Warbler, Red-Crowned Crane)
function triggerChineseBirdCall(ctx, targetBus) {
  if (!ctx || !targetBus || muted || ambienceMuted || !ambienceWanted) return;

  const start = ctx.currentTime + 0.02;
  const species = Math.floor(Math.random() * 4);
  const out = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
  if (out) {
    out.pan.setValueAtTime((Math.random() - 0.5) * 1.1, start);
    out.connect(targetBus);
  }
  const dest = out || targetBus;

  const playNote = (f0, f1, offset, dur, peak, vibRate = 0, vibDepth = 0) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const t0 = start + offset;
    osc.frequency.setValueAtTime(f0, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(120, f1), t0 + dur);

    let vib = null;
    if (vibRate > 0 && vibDepth > 0) {
      vib = ctx.createOscillator();
      vib.type = 'sine';
      vib.frequency.setValueAtTime(vibRate, t0);
      const vGain = ctx.createGain();
      vGain.gain.setValueAtTime(vibDepth, t0);
      vib.connect(vGain);
      vGain.connect(osc.frequency);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(peak, t0 + Math.min(0.035, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(t0);
    osc.stop(t0 + dur + 0.04);
    if (vib) {
      vib.start(t0);
      vib.stop(t0 + dur + 0.04);
    }
  };

  if (species === 0) {
    // Hwamei (畫眉) — lyrical 3-note melodious song with delicate vibrato
    playNote(2150, 2680, 0.0, 0.22, 0.014, 18, 28);
    playNote(2860, 2320, 0.28, 0.19, 0.012, 16, 22);
    playNote(2480, 3120, 0.54, 0.31, 0.016, 22, 34);
  } else if (species === 1) {
    // Chinese Bulbul (白頭鵯) — crisp two-syllable trill
    playNote(3200, 2450, 0.0, 0.11, 0.013);
    playNote(2700, 3550, 0.16, 0.14, 0.015, 24, 30);
  } else if (species === 2) {
    // Bamboo Warbler (竹葉鶯) — soft silvery descending chirp
    playNote(3600, 2620, 0.0, 0.18, 0.011, 14, 18);
    playNote(3180, 2740, 0.26, 0.15, 0.01);
  } else {
    // Red-Crowned Crane (丹頂鶴) — distant serene mist call
    playNote(1080, 1240, 0.0, 0.42, 0.011, 6, 12);
    playNote(1180, 980, 0.48, 0.46, 0.009, 5, 10);
  }

  if (out && typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
    window.setTimeout(() => {
      try {
        out.disconnect();
      } catch {
        // ignore
      }
    }, 1500);
  }
}

function stopAmbienceAudioNodes(nodes) {
  stopSafe(nodes.windSource);
  stopSafe(nodes.windLfo);
  stopSafe(nodes.streamSource);
  stopSafe(nodes.streamLfo);
  stopSafe(nodes.babbleSource);
  stopSafe(nodes.babbleLfo);
  stopSafe(nodes.babbleAmpLfo);
  stopSafe(nodes.droneRoot);
  stopSafe(nodes.droneFifth);
  stopSafe(nodes.droneLfo);
  try {
    nodes.bus.disconnect();
  } catch {
    // ignore
  }
}

function teardownAmbienceNodes(immediate = false) {
  if (!ambienceNodes) {
    return;
  }
  const nodes = ambienceNodes;
  ambienceNodes = null;

  if (nodes.birdTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(nodes.birdTimer);
    nodes.birdTimer = null;
  }

  const ctx = audioCtx;
  if (!ctx || immediate) {
    stopAmbienceAudioNodes(nodes);
    return;
  }

  const now = ctx.currentTime;
  try {
    nodes.bus.gain.cancelScheduledValues?.(now);
    nodes.bus.gain.setValueAtTime(Math.max(0.0001, nodes.bus.gain.value || 1), now);
    nodes.bus.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
  } catch {
    // ignore
  }

  if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
    window.setTimeout(() => {
      stopAmbienceAudioNodes(nodes);
    }, 520);
  }
}

function ensureAmbienceRunning() {
  if (!ambienceWanted || muted || ambienceMuted || ambienceNodes) {
    return;
  }
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus || !noiseBuffer) {
    return;
  }

  const start = ctx.currentTime;
  const profile = getModeProfile(ambienceDynastyId);

  const bus = ctx.createGain();
  bus.gain.setValueAtTime(0.0001, start);
  bus.gain.exponentialRampToValueAtTime(1, start + 1.4);
  bus.connect(masterBus);

  // 1. Soft mountain breeze through silk scroll (delicate background layer)
  const windSource = ctx.createBufferSource();
  windSource.buffer = noiseBuffer;
  windSource.loop = true;

  const windFilter = ctx.createBiquadFilter();
  windFilter.type = 'bandpass';
  windFilter.frequency.setValueAtTime(480, start);
  windFilter.Q.value = 1.65;

  const windLfo = ctx.createOscillator();
  windLfo.type = 'sine';
  windLfo.frequency.setValueAtTime(0.09, start);

  const windLfoDepth = ctx.createGain();
  windLfoDepth.gain.setValueAtTime(140, start);

  windLfo.connect(windLfoDepth);
  windLfoDepth.connect(windFilter.frequency);

  const windGain = ctx.createGain();
  windGain.gain.setValueAtTime(0.009, start);

  windSource.connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(bus);

  // 2. Gentle mountain brook (smooth low waterbed + subtle stone babble)
  const streamSource = ctx.createBufferSource();
  streamSource.buffer = noiseBuffer;
  streamSource.loop = true;

  const streamBand = ctx.createBiquadFilter();
  streamBand.type = 'bandpass';
  streamBand.frequency.setValueAtTime(720, start);
  streamBand.Q.value = 0.75;

  const streamLowpass = ctx.createBiquadFilter();
  streamLowpass.type = 'lowpass';
  streamLowpass.frequency.setValueAtTime(2200, start);

  const streamLfo = ctx.createOscillator();
  streamLfo.type = 'sine';
  streamLfo.frequency.setValueAtTime(0.18, start);

  const streamLfoDepth = ctx.createGain();
  streamLfoDepth.gain.setValueAtTime(190, start);
  streamLfo.connect(streamLfoDepth);
  streamLfoDepth.connect(streamBand.frequency);

  const streamGain = ctx.createGain();
  streamGain.gain.setValueAtTime(0.022, start);

  streamSource.connect(streamBand);
  streamBand.connect(streamLowpass);
  streamLowpass.connect(streamGain);
  streamGain.connect(bus);

  // Secondary gentle babbling shimmer over pebbles
  const babbleSource = ctx.createBufferSource();
  babbleSource.buffer = noiseBuffer;
  babbleSource.loop = true;

  const babbleBand = ctx.createBiquadFilter();
  babbleBand.type = 'bandpass';
  babbleBand.frequency.setValueAtTime(2350, start);
  babbleBand.Q.value = 2.2;

  const babbleLfo = ctx.createOscillator();
  babbleLfo.type = 'sine';
  babbleLfo.frequency.setValueAtTime(0.37, start);

  const babbleLfoDepth = ctx.createGain();
  babbleLfoDepth.gain.setValueAtTime(520, start);
  babbleLfo.connect(babbleLfoDepth);
  babbleLfoDepth.connect(babbleBand.frequency);

  const babbleGain = ctx.createGain();
  babbleGain.gain.setValueAtTime(0.0085, start);

  const babbleAmpLfo = ctx.createOscillator();
  babbleAmpLfo.type = 'sine';
  babbleAmpLfo.frequency.setValueAtTime(0.29, start);

  const babbleAmpDepth = ctx.createGain();
  babbleAmpDepth.gain.setValueAtTime(0.0038, start);
  babbleAmpLfo.connect(babbleAmpDepth);
  babbleAmpDepth.connect(babbleGain.gain);

  babbleSource.connect(babbleBand);
  babbleBand.connect(babbleGain);
  babbleGain.connect(bus);

  // 3. Barely-there warm silk-string harmonic drone tuned to dynasty mode
  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = 'lowpass';
  droneFilter.frequency.setValueAtTime(320, start);
  droneFilter.Q.value = 0.6;

  const droneGain = ctx.createGain();
  droneGain.gain.setValueAtTime(0.006, start);

  const droneLfo = ctx.createOscillator();
  droneLfo.type = 'sine';
  droneLfo.frequency.setValueAtTime(0.11, start);

  const droneLfoDepth = ctx.createGain();
  droneLfoDepth.gain.setValueAtTime(0.0022, start);

  droneLfo.connect(droneLfoDepth);
  droneLfoDepth.connect(droneGain.gain);

  const droneRoot = ctx.createOscillator();
  droneRoot.type = 'sine';
  droneRoot.frequency.setValueAtTime(profile.bassRoot, start);

  const droneFifth = ctx.createOscillator();
  droneFifth.type = 'sine';
  droneFifth.frequency.setValueAtTime(profile.bassFifth, start);

  const fifthTrim = ctx.createGain();
  fifthTrim.gain.setValueAtTime(0.55, start);

  droneRoot.connect(droneFilter);
  droneFifth.connect(fifthTrim);
  fifthTrim.connect(droneFilter);
  droneFilter.connect(droneGain);
  droneGain.connect(bus);

  windSource.start(start);
  windLfo.start(start);
  streamSource.start(start);
  streamLfo.start(start);
  babbleSource.start(start, 0.7);
  babbleLfo.start(start);
  babbleAmpLfo.start(start);
  droneRoot.start(start);
  droneFifth.start(start);
  droneLfo.start(start);

  const nodes = {
    bus,
    windSource,
    windLfo,
    streamSource,
    streamLfo,
    babbleSource,
    babbleLfo,
    babbleAmpLfo,
    droneRoot,
    droneFifth,
    droneLfo,
    birdTimer: null,
  };
  ambienceNodes = nodes;

  // 4. Recurring gentle calls from iconic Chinese birds every 3.0–6.5s
  if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
    const scheduleNextBird = (initial = false) => {
      if (ambienceNodes !== nodes) return;
      const delayMs = initial
        ? 1400 + Math.random() * 1400
        : 3000 + Math.random() * 3500;
      nodes.birdTimer = window.setTimeout(() => {
        if (ambienceNodes !== nodes || muted || ambienceMuted || !ambienceWanted) return;
        triggerChineseBirdCall(ctx, bus);
        scheduleNextBird(false);
      }, delayMs);
    };
    scheduleNextBird(true);
  }
}

export function startAmbience(dynastyId = 'han') {
  ambienceWanted = true;
  ambienceDynastyId = dynastyId || 'han';
  ensureAmbienceRunning();
  setAmbienceDynasty(ambienceDynastyId);
}

export function stopAmbience() {
  ambienceWanted = false;
  if (sceneMoodTimer !== null) {
    window.clearInterval(sceneMoodTimer);
    sceneMoodTimer = null;
  }
  activeSceneMoodKey = 'calm';
  teardownAmbienceNodes(false);
}

export function setAmbienceDynasty(dynastyId = 'han') {
  ambienceDynastyId = dynastyId || 'han';
  if (!ambienceNodes || !audioCtx) {
    return;
  }
  const profile = getModeProfile(ambienceDynastyId);
  const now = audioCtx.currentTime;
  try {
    ambienceNodes.droneRoot.frequency.exponentialRampToValueAtTime(profile.bassRoot, now + 0.9);
    ambienceNodes.droneFifth.frequency.exponentialRampToValueAtTime(profile.bassFifth, now + 0.9);
  } catch {
    // ignore ramp errors on mock/older contexts
  }
}

export function getAudioSettings() {
  return {
    muted,
    ambienceMuted,
    sfxMuted,
  };
}

export function isMuted() {
  return muted || (ambienceMuted && sfxMuted);
}

export function toggleAmbienceMute() {
  if (muted) {
    muted = false;
    ambienceMuted = false;
    writeStorageFlag(MUTE_STORAGE_KEY, false);
    writeStorageFlag(AMBIENCE_MUTE_STORAGE_KEY, false);
    if (ambienceWanted) {
      ensureAmbienceRunning();
    }
    return getAudioSettings();
  }

  ambienceMuted = !ambienceMuted;
  writeStorageFlag(AMBIENCE_MUTE_STORAGE_KEY, ambienceMuted);
  if (ambienceMuted) {
    teardownAmbienceNodes(false);
  } else if (ambienceWanted) {
    ensureAmbienceRunning();
  }
  return getAudioSettings();
}

export function toggleSfxMute() {
  if (muted) {
    muted = false;
    sfxMuted = false;
    writeStorageFlag(MUTE_STORAGE_KEY, false);
    writeStorageFlag(SFX_MUTE_STORAGE_KEY, false);
    if (ambienceWanted && !ambienceMuted) {
      ensureAmbienceRunning();
    }
    return getAudioSettings();
  }

  sfxMuted = !sfxMuted;
  writeStorageFlag(SFX_MUTE_STORAGE_KEY, sfxMuted);
  if (sfxMuted && audioCtx) {
    fadeOutActivePhrase(audioCtx, audioCtx.currentTime);
  }
  return getAudioSettings();
}

export function toggleMute() {
  const currentlyAllMuted = muted || (ambienceMuted && sfxMuted);
  muted = !currentlyAllMuted;
  writeStorageFlag(MUTE_STORAGE_KEY, muted);
  if (muted) {
    if (audioCtx) {
      fadeOutActivePhrase(audioCtx, audioCtx.currentTime);
    }
    teardownAmbienceNodes(false);
  } else {
    if (ambienceMuted && sfxMuted) {
      ambienceMuted = false;
      sfxMuted = false;
      writeStorageFlag(AMBIENCE_MUTE_STORAGE_KEY, false);
      writeStorageFlag(SFX_MUTE_STORAGE_KEY, false);
    }
    if (ambienceWanted && !ambienceMuted) {
      ensureAmbienceRunning();
    }
  }
  return muted;
}

export function playCoronation(dynastyId = 'han') {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const profile = getModeProfile(dynastyId);
  const start = ctx.currentTime + 0.015;

  // Ascending pentatonic guzheng glissando with gentle human phrasing
  const offsets = [0, 0.072, 0.148, 0.23, 0.318, 0.415];
  const levels = [0.09, 0.098, 0.105, 0.112, 0.108, 0.125];
  const tails = [1.4, 1.45, 1.55, 1.65, 1.8, 2.35];

  for (let i = 0; i < offsets.length; i += 1) {
    const freq = profile.scale[i] || profile.scale[profile.scale.length - 1];
    triggerGuzhengPluck(ctx, masterBus, freq, start + offsets[i], levels[i], tails[i], {
      vibrato: i === offsets.length - 1,
    });
  }

  // Soft imperial bronze shimmer beneath the final notes
  const shimmerStart = start + 0.28;
  const shimmerPartials = [
    { freq: profile.bassRoot, gain: 0.042, decay: 2.35 },
    { freq: profile.scale[5], gain: 0.028, decay: 2.2 },
    { freq: profile.scale[5] * 1.0038, gain: 0.018, decay: 2.0 },
    { freq: profile.scale[8], gain: 0.016, decay: 1.85 },
    { freq: 1618.7, gain: 0.008, decay: 1.45 },
  ];

  for (const partial of shimmerPartials) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(partial.freq, shimmerStart);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, shimmerStart);
    g.gain.linearRampToValueAtTime(partial.gain, shimmerStart + 0.18);
    g.gain.exponentialRampToValueAtTime(0.0001, shimmerStart + partial.decay);

    osc.connect(g);
    g.connect(masterBus);

    osc.start(shimmerStart);
    osc.stop(shimmerStart + partial.decay + 0.05);
  }
}

export function playPaperHover() {
  if (muted || sfxMuted) return;
  const now = nowMs();
  if (now - lastPaperHoverAt < PAPER_HOVER_THROTTLE_MS) {
    return;
  }

  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus || !noiseBuffer) {
    return;
  }

  lastPaperHoverAt = now;

  const start = ctx.currentTime;
  const duration = 0.068;

  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1450 + Math.random() * 250, start);
  filter.frequency.exponentialRampToValueAtTime(2250, start + duration);
  filter.Q.value = 1.9;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(0.062, start + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(masterBus);

  source.start(start, Math.random() * 0.85, duration + 0.02);
}

export function playCardCommit(direction = 'right', options = {}) {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const safeOptions = options && typeof options === 'object' ? options : {};
  const dynastyId = safeOptions.dynastyId || 'han';
  const hasCrisis = Boolean(safeOptions.hasCrisis);
  const isLeft = direction === 'left';
  const start = ctx.currentTime;

  // 1. Subtle Xuan paper swipe underneath the musical bar
  if (noiseBuffer) {
    const swoosh = ctx.createBufferSource();
    swoosh.buffer = noiseBuffer;

    const swooshFilter = ctx.createBiquadFilter();
    swooshFilter.type = 'bandpass';
    swooshFilter.frequency.setValueAtTime(isLeft ? 1750 : 1280, start);
    swooshFilter.frequency.exponentialRampToValueAtTime(isLeft ? 860 : 2250, start + 0.16);
    swooshFilter.Q.value = 1.4;

    const swooshGain = ctx.createGain();
    swooshGain.gain.setValueAtTime(0.0001, start);
    swooshGain.gain.linearRampToValueAtTime(0.052, start + 0.028);
    swooshGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);

    swoosh.connect(swooshFilter);
    swooshFilter.connect(swooshGain);
    swooshGain.connect(masterBus);

    swoosh.start(start, Math.random() * 0.7, 0.2);
  }

  // 2. Tactile jade seal tap underneath
  const stampStart = start + 0.018;
  const thudOsc = ctx.createOscillator();
  thudOsc.type = 'sine';
  thudOsc.frequency.setValueAtTime(isLeft ? 124 : 136, stampStart);
  thudOsc.frequency.exponentialRampToValueAtTime(54, stampStart + 0.075);

  const thudGain = ctx.createGain();
  thudGain.gain.setValueAtTime(0.0001, stampStart);
  thudGain.gain.linearRampToValueAtTime(0.115, stampStart + 0.005);
  thudGain.gain.exponentialRampToValueAtTime(0.0001, stampStart + 0.12);

  thudOsc.connect(thudGain);
  thudGain.connect(masterBus);
  thudOsc.start(stampStart);
  thudOsc.stop(stampStart + 0.14);

  const knockOsc = ctx.createOscillator();
  knockOsc.type = 'triangle';
  knockOsc.frequency.setValueAtTime(isLeft ? 380 : 440, stampStart);
  knockOsc.frequency.exponentialRampToValueAtTime(210, stampStart + 0.024);

  const knockFilter = ctx.createBiquadFilter();
  knockFilter.type = 'lowpass';
  knockFilter.frequency.value = 780;

  const knockGain = ctx.createGain();
  knockGain.gain.setValueAtTime(0.0001, stampStart);
  knockGain.gain.linearRampToValueAtTime(0.038, stampStart + 0.002);
  knockGain.gain.exponentialRampToValueAtTime(0.0001, stampStart + 0.032);

  knockOsc.connect(knockFilter);
  knockFilter.connect(knockGain);
  knockGain.connect(masterBus);
  knockOsc.start(stampStart);
  knockOsc.stop(stampStart + 0.045);

  // 3. Advance 32-step Chinese pentatonic melodic phrase sequencer with smooth voice-stealing
  fadeOutActivePhrase(ctx, start);
  const phraseBus = ctx.createGain();
  phraseBus.gain.setValueAtTime(1, start);
  phraseBus.connect(masterBus);
  activePhraseBus = phraseBus;

  const profile = getModeProfile(dynastyId);
  const scale = profile.scale;
  const stepIndex = phraseCursor;
  phraseCursor = (phraseCursor + 1) % MELODIC_PHRASES.length;
  const phrase = MELODIC_PHRASES[stepIndex];

  // Inflect final cadence note: left = Yin (descending), right = Yang (ascending)
  const inflectedDegrees = phrase.notes.map((deg, idx) => {
    if (idx !== phrase.notes.length - 1) {
      return deg;
    }
    const delta = isLeft ? -1 : 1;
    return Math.max(0, Math.min(scale.length - 1, deg + delta));
  });

  // Tang blooms slightly brighter; Qin feels slightly heavier
  const dynGainScale = dynastyId === 'tang' ? 1.06 : dynastyId === 'qin' ? 0.96 : 1.0;

  // 3a. Expressive Guzheng arpeggio (~1.2-1.6s total bar decay)
  for (let i = 0; i < inflectedDegrees.length; i += 1) {
    const degree = inflectedDegrees[i];
    const freq = scale[degree] || scale[0];
    const offset = phrase.times[i] ?? 0.05 + i * 0.24;
    const isFinalNote = i === inflectedDegrees.length - 1;
    const gain = (isFinalNote ? 0.092 : 0.074) * dynGainScale;
    const tail = isFinalNote ? 1.15 : 0.92;
    const pitchBendRatio = isFinalNote && isLeft ? 0.994 : 1.005;

    triggerGuzhengPluck(ctx, phraseBus, freq, start + offset, gain, tail, {
      vibrato: isFinalNote && phrase.vibrato,
      pitchBendRatio,
    });
  }

  // 3b. Warm Guqin bass fifth resonance
  const bassRoot =
    phrase.bass > 0 && scale[phrase.bass]
      ? scale[phrase.bass] * 0.5
      : profile.bassRoot;
  const bassFifth = bassRoot * 1.498; // pure fifth resonance
  triggerGuqinBass(ctx, phraseBus, bassRoot, bassFifth, start + 0.04, 1.42);

  // 3c. Breathy Dizi bamboo flute sustained harmonic on every 2nd/4th phrase
  if (typeof phrase.dizi === 'number') {
    const diziIndex = Math.max(
      0,
      Math.min(scale.length - 1, phrase.dizi + (isLeft ? 0 : 1))
    );
    const diziFreq = scale[diziIndex] || scale[5];
    const diziGain = phrase.diziRich ? 0.046 : 0.034;
    const diziDuration = phrase.diziRich ? 1.38 : 1.12;
    triggerDiziBreath(ctx, phraseBus, diziFreq, start + 0.22, diziDuration, diziGain);
  }

  // 4. Subtle low taigu drum undertone when any imperial pillar is in crisis
  if (hasCrisis) {
    triggerTaiguHit(ctx, masterBus, start + 0.055, 76, 39, 0.13, 0.56);
  }
}

export function playDynastyChange(dynastyId = 'han') {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const profile = getModeProfile(dynastyId);
  const start = ctx.currentTime + 0.02;

  // 1. Grand sweeping 9-note ceremonial Guzheng glissando across the new dynasty's mode
  const scale = profile.scale;
  for (let i = 0; i < scale.length; i += 1) {
    const progress = i / Math.max(1, scale.length - 1);
    const offset = progress * 0.56 + progress * progress * 0.12;
    const gain = 0.075 + progress * 0.045;
    const tail = 1.45 + progress * 1.15;
    triggerGuzhengPluck(ctx, masterBus, scale[i], start + offset, gain, tail, {
      vibrato: i >= scale.length - 2,
    });
  }

  // 2. Warm Guqin ceremonial foundation
  triggerGuqinBass(ctx, masterBus, profile.bassRoot, profile.bassFifth, start + 0.1, 2.6);

  // 3. Resonant bronze Bianzhong (編鐘) imperial bell chord
  const chordStart = start + 0.34;
  const bellNotes = profile.bellChord;
  for (let i = 0; i < bellNotes.length; i += 1) {
    triggerBianzhongBell(
      ctx,
      masterBus,
      bellNotes[i],
      chordStart + i * 0.085,
      0.054 - i * 0.006,
      2.85 - i * 0.18
    );
  }

  // 4. Airy Dizi flourish crowning the new Mandate cycle
  const crownFreq = scale[scale.length - 1] || 880.0;
  triggerDiziBreath(ctx, masterBus, crownFreq, start + 0.62, 1.75, 0.038);
}

function triggerTaiguHit(ctx, dest, startTime, startFreq, endFreq, gainLevel, decay) {
  const distanceFilter = ctx.createBiquadFilter();
  distanceFilter.type = 'lowpass';
  distanceFilter.frequency.value = 420;
  distanceFilter.Q.value = 0.7;
  distanceFilter.connect(dest);

  // Deep drum membrane
  const body = ctx.createOscillator();
  body.type = 'sine';
  body.frequency.setValueAtTime(startFreq, startTime);
  body.frequency.exponentialRampToValueAtTime(endFreq, startTime + 0.14);

  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, startTime);
  bodyGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.012);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay);

  body.connect(bodyGain);
  bodyGain.connect(distanceFilter);
  body.start(startTime);
  body.stop(startTime + decay + 0.04);

  // Warm wooden shell resonance
  const shell = ctx.createOscillator();
  shell.type = 'triangle';
  shell.frequency.setValueAtTime(startFreq * 1.48, startTime);
  shell.frequency.exponentialRampToValueAtTime(endFreq * 1.15, startTime + 0.11);

  const shellGain = ctx.createGain();
  shellGain.gain.setValueAtTime(0.0001, startTime);
  shellGain.gain.linearRampToValueAtTime(gainLevel * 0.24, startTime + 0.009);
  shellGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay * 0.55);

  shell.connect(shellGain);
  shellGain.connect(distanceFilter);
  shell.start(startTime);
  shell.stop(startTime + decay * 0.6);

  // Soft felt-mallet thump
  if (noiseBuffer) {
    const beater = ctx.createBufferSource();
    beater.buffer = noiseBuffer;

    const beaterFilter = ctx.createBiquadFilter();
    beaterFilter.type = 'lowpass';
    beaterFilter.frequency.setValueAtTime(260, startTime);
    beaterFilter.Q.value = 1.1;

    const beaterGain = ctx.createGain();
    beaterGain.gain.setValueAtTime(0.0001, startTime);
    beaterGain.gain.linearRampToValueAtTime(gainLevel * 0.3, startTime + 0.008);
    beaterGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.065);

    beater.connect(beaterFilter);
    beaterFilter.connect(beaterGain);
    beaterGain.connect(distanceFilter);
    beater.start(startTime, Math.random() * 0.6, 0.085);
  }
}

export function playDangerDrum() {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const start = ctx.currentTime + 0.01;

  // Heartbeat double-thump evoking a distant imperial taigu drum
  triggerTaiguHit(ctx, masterBus, start, 92, 46, 0.24, 0.42);
  triggerTaiguHit(ctx, masterBus, start + 0.24, 84, 41, 0.19, 0.68);
}

export function playDeathGong() {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const start = ctx.currentTime + 0.01;

  const gongBus = ctx.createGain();
  gongBus.gain.setValueAtTime(0.95, start);

  // Subtle slow shimmer tremolo on the bronze gong body
  const shimmerBus = ctx.createGain();
  shimmerBus.gain.setValueAtTime(0.85, start);

  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(2.6, start);

  const lfoDepth = ctx.createGain();
  lfoDepth.gain.setValueAtTime(0.11, start);

  lfo.connect(lfoDepth);
  lfoDepth.connect(shimmerBus.gain);
  lfo.start(start);
  lfo.stop(start + 3.85);

  const gongFilter = ctx.createBiquadFilter();
  gongFilter.type = 'lowpass';
  gongFilter.frequency.setValueAtTime(1600, start);
  gongFilter.frequency.linearRampToValueAtTime(2600, start + 0.26);
  gongFilter.frequency.exponentialRampToValueAtTime(620, start + 3.6);
  gongFilter.Q.value = 0.6;

  shimmerBus.connect(gongFilter);
  gongFilter.connect(gongBus);
  gongBus.connect(masterBus);

  // Layered inharmonic bronze partials with staggered bloom & long (~3.5s) decay
  const partials = [
    { ratio: 1.0, type: 'sine', gain: 0.22, attack: 0.045, decay: 3.65, shimmer: false },
    { ratio: 1.008, type: 'sine', gain: 0.13, attack: 0.07, decay: 3.5, shimmer: false },
    { ratio: 1.515, type: 'sine', gain: 0.09, attack: 0.055, decay: 3.1, shimmer: false },
    { ratio: 2.025, type: 'triangle', gain: 0.068, attack: 0.04, decay: 2.75, shimmer: true },
    { ratio: 2.76, type: 'sine', gain: 0.055, attack: 0.11, decay: 2.85, shimmer: true },
    { ratio: 3.19, type: 'sine', gain: 0.036, attack: 0.16, decay: 2.45, shimmer: true },
    { ratio: 4.14, type: 'sine', gain: 0.024, attack: 0.22, decay: 2.1, shimmer: true },
    { ratio: 5.42, type: 'sine', gain: 0.012, attack: 0.26, decay: 1.7, shimmer: true },
  ];

  for (const partial of partials) {
    const osc = ctx.createOscillator();
    osc.type = partial.type;
    osc.frequency.setValueAtTime(GONG_FUNDAMENTAL * partial.ratio, start);

    const pGain = ctx.createGain();
    pGain.gain.setValueAtTime(0.0001, start);
    pGain.gain.linearRampToValueAtTime(partial.gain, start + partial.attack);
    pGain.gain.exponentialRampToValueAtTime(0.0001, start + partial.decay);

    osc.connect(pGain);
    pGain.connect(partial.shimmer ? shimmerBus : gongBus);

    osc.start(start);
    osc.stop(start + partial.decay + 0.08);
  }

  // Soft bronze wash / mallet bloom
  if (noiseBuffer) {
    const wash = ctx.createBufferSource();
    wash.buffer = noiseBuffer;

    const washFilter = ctx.createBiquadFilter();
    washFilter.type = 'bandpass';
    washFilter.frequency.setValueAtTime(280, start);
    washFilter.frequency.exponentialRampToValueAtTime(1150, start + 0.28);
    washFilter.frequency.exponentialRampToValueAtTime(420, start + 1.35);
    washFilter.Q.value = 1.1;

    const washGain = ctx.createGain();
    washGain.gain.setValueAtTime(0.0001, start);
    washGain.gain.linearRampToValueAtTime(0.068, start + 0.085);
    washGain.gain.exponentialRampToValueAtTime(0.0001, start + 1.4);

    wash.connect(washFilter);
    washFilter.connect(washGain);
    washGain.connect(masterBus);

    wash.start(start, 0.02, 1.45);
  }
}

export function playChronicleOpen() {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const start = ctx.currentTime;

  // Gentle wooden roller click as the scroll breaks open
  const clickOsc = ctx.createOscillator();
  clickOsc.type = 'triangle';
  clickOsc.frequency.setValueAtTime(340, start);
  clickOsc.frequency.exponentialRampToValueAtTime(175, start + 0.028);

  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.0001, start);
  clickGain.gain.linearRampToValueAtTime(0.032, start + 0.003);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.042);

  clickOsc.connect(clickGain);
  clickGain.connect(masterBus);
  clickOsc.start(start);
  clickOsc.stop(start + 0.055);

  // Soft filtered sweep evoking a silk-bound scroll unfurling
  if (noiseBuffer) {
    const unfurl = ctx.createBufferSource();
    unfurl.buffer = noiseBuffer;

    const sweep = ctx.createBiquadFilter();
    sweep.type = 'bandpass';
    sweep.frequency.setValueAtTime(520, start + 0.01);
    sweep.frequency.exponentialRampToValueAtTime(1880, start + 0.24);
    sweep.frequency.exponentialRampToValueAtTime(1080, start + 0.44);
    sweep.Q.value = 1.45;

    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.0001, start + 0.01);
    sweepGain.gain.linearRampToValueAtTime(0.072, start + 0.13);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.46);

    unfurl.connect(sweep);
    sweep.connect(sweepGain);
    sweepGain.connect(masterBus);

    unfurl.start(start + 0.01, Math.random() * 0.5, 0.48);
  }
}

export function playMissionComplete() {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const start = ctx.currentTime + 0.02;
  // Gentle 3-note ascending pentatonic Guzheng chime (D5, E5, A5)
  const notes = [
    { freq: 587.33, offset: 0, gain: 0.085, duration: 0.95 },
    { freq: 659.25, offset: 0.12, gain: 0.09, duration: 1.05 },
    { freq: 880.0, offset: 0.25, gain: 0.105, duration: 1.45 },
  ];

  for (const note of notes) {
    triggerGuzhengPluck(
      ctx,
      masterBus,
      note.freq,
      start + note.offset,
      note.gain,
      note.duration,
      { vibrato: note.offset >= 0.2 }
    );
  }
}

// Solemn Imperial Dragon Seal chime (bronze bell harmonic + ascending pentatonic flourish)
export function playDragonSeal() {
  if (muted || sfxMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx || !masterBus) {
    return;
  }

  const start = ctx.currentTime + 0.01;
  const bellFreqs = [293.66, 440.0, 587.33, 880.0];
  bellFreqs.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = i === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, start + i * 0.055);
    const gain = ctx.createGain();
    const peak = 0.068 / (1 + i * 0.35);
    gain.gain.setValueAtTime(0.0001, start + i * 0.055);
    gain.gain.linearRampToValueAtTime(peak, start + i * 0.055 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + i * 0.055 + 1.55);
    osc.connect(gain);
    gain.connect(masterBus);
    osc.start(start + i * 0.055);
    osc.stop(start + i * 0.055 + 1.6);
  });
}

// Reactive subtle scene soundscape cues (war distant drum, rain wash, omen bell)
let sceneMoodTimer = null;
let activeSceneMoodKey = 'calm';

export function setSceneMood(effects = null) {
  let nextKey = 'calm';
  if (effects && typeof effects === 'object') {
    if (effects.war || effects.coup) nextKey = 'war';
    else if (effects.flood || effects.storm) nextKey = 'rain';
    else if (effects.omen || effects.comet) nextKey = 'omen';
  }
  if (nextKey === activeSceneMoodKey) return;
  activeSceneMoodKey = nextKey;

  if (sceneMoodTimer !== null) {
    window.clearInterval(sceneMoodTimer);
    sceneMoodTimer = null;
  }
  if (nextKey === 'calm' || readInitialMuteState()) return;

  const pulseMood = () => {
    if (readInitialMuteState() || !ambienceWanted) return;
    const ctx = ensureAudioGraph();
    if (!ctx || !masterBus) return;
    const now = ctx.currentTime;

    if (activeSceneMoodKey === 'war') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(86, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.38);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.048, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(gain);
      gain.connect(masterBus);
      osc.start(now);
      osc.stop(now + 0.48);
    } else if (activeSceneMoodKey === 'rain' && noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(920, now);
      filter.Q.value = 0.65;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.018, now + 0.5);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(masterBus);
      src.start(now, 0, 2.9);
    } else if (activeSceneMoodKey === 'omen') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.018, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      osc.connect(gain);
      gain.connect(masterBus);
      osc.start(now);
      osc.stop(now + 2.45);
    }
  };

  if (typeof window !== 'undefined') {
    const interval = nextKey === 'war' ? 2900 : nextKey === 'rain' ? 2600 : 4800;
    sceneMoodTimer = window.setInterval(pulseMood, interval);
  }
}
