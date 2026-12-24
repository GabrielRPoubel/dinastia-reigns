// =============================================================================
// PANORAMAS ANIMADOS EXCLUSIVOS POR DINASTIA (Canvas 2D · Sumi-e)
// Cada dinastia possui uma paisagem histórica própria nas alas do horizonte,
// preservando a leitura serena das cartas e textos no centro da tela.
// =============================================================================

const DYNASTY_IDS = ['han', 'tang', 'song', 'ming', 'qin', 'yuan'];

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);

function rgbStr(rgb, alpha) {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${clamp01(alpha).toFixed(4)})`;
}

function getInkTone(theme, mood) {
  const base = theme.ridges?.[1] || [42, 42, 38];
  const desat = clamp01(mood.tesouroLow * 0.55);
  const dead = clamp01(mood.deadFactor * 0.45);
  const lum = base[0] * 0.299 + base[1] * 0.587 + base[2] * 0.114;
  const r = base[0] * (1 - desat) + (lum * 0.96 + 8) * desat;
  const g = base[1] * (1 - desat) + (lum * 0.98 + 10) * desat;
  const b = base[2] * (1 - desat) + (lum * 1.04 + 14) * desat;
  return [
    r * (1 - dead) + 26 * dead,
    g * (1 - dead) + 30 * dead,
    b * (1 - dead) + 38 * dead,
  ];
}

function drawCurvedRoof(ctx, x, y, halfW, roofH, lift, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - roofH);
  ctx.quadraticCurveTo(x + halfW * 0.52, y - 0.15 * roofH, x + halfW, y - lift);
  ctx.quadraticCurveTo(x + halfW * 0.72, y + roofH * 0.26, x + halfW * 0.8, y + roofH * 0.18);
  ctx.lineTo(x - halfW * 0.8, y + roofH * 0.18);
  ctx.quadraticCurveTo(x - halfW * 0.72, y + roofH * 0.26, x - halfW, y - lift);
  ctx.quadraticCurveTo(x - halfW * 0.52, y - 0.15 * roofH, x, y - roofH);
  ctx.closePath();
  ctx.fill();
}

function drawSmokeRibbon(ctx, x, y, time, phase, scale, color, alpha) {
  ctx.save();
  ctx.strokeStyle = rgbStr(color, alpha);
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i += 1) {
    const h = (26 + i * 16) * scale;
    const sway1 = Math.sin(time * 0.55 + phase + i * 0.9) * (6 + i * 3) * scale;
    const sway2 = Math.cos(time * 0.42 + phase + i * 1.4) * (10 + i * 4) * scale;
    ctx.lineWidth = (3.4 + i * 1.8) * scale;
    ctx.globalAlpha = clamp01((0.8 - i * 0.22));
    ctx.beginPath();
    ctx.moveTo(x + (i - 1) * 1.8 * scale, y);
    ctx.bezierCurveTo(
      x + sway1,
      y - h * 0.36,
      x + sway2,
      y - h * 0.72,
      x + sway1 * 0.65 + (i - 1) * 4 * scale,
      y - h
    );
    ctx.stroke();
  }
  ctx.restore();
}

function drawBanner(ctx, x, y, h, time, phase, color, alpha) {
  const wave = Math.sin(time * 2.1 + phase) * 3.8;
  ctx.strokeStyle = rgbStr(color, alpha);
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - h);
  ctx.stroke();

  ctx.fillStyle = rgbStr(color, alpha * 0.85);
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.quadraticCurveTo(x + 8, y - h + 2 + wave * 0.45, x + 15, y - h + 3.5 + wave);
  ctx.lineTo(x + 12, y - h + 7 + wave * 0.85);
  ctx.quadraticCurveTo(x + 6, y - h + 6.5 + wave * 0.35, x, y - h + 9);
  ctx.closePath();
  ctx.fill();
}

function drawSailBoat(ctx, x, y, scale, dir, color, sailRgb, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * dir, scale);

  // Subtle wake reflection
  ctx.strokeStyle = rgbStr(color, alpha * 0.35);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-22, 2.6);
  ctx.lineTo(18, 2.6);
  ctx.stroke();

  // Hull
  ctx.fillStyle = rgbStr(color, alpha);
  ctx.beginPath();
  ctx.moveTo(-16, -1.5);
  ctx.lineTo(-10, 2.5);
  ctx.lineTo(11, 2.5);
  ctx.lineTo(18, -3.5);
  ctx.lineTo(12, -1);
  ctx.lineTo(-11, -1);
  ctx.closePath();
  ctx.fill();

  // Mast + ribbed junk sail
  ctx.strokeStyle = rgbStr(color, alpha * 0.9);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(1, -1);
  ctx.lineTo(1, -24);
  ctx.stroke();

  ctx.fillStyle = rgbStr(sailRgb, alpha * 0.72);
  ctx.beginPath();
  ctx.moveTo(1, -22);
  ctx.quadraticCurveTo(13, -15, 11, -4);
  ctx.lineTo(-3, -4);
  ctx.quadraticCurveTo(-5, -13, 1, -22);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = rgbStr(color, alpha * 0.45);
  ctx.lineWidth = 0.6;
  for (let ry = -18; ry <= -7; ry += 3.6) {
    ctx.beginPath();
    ctx.moveTo(-3.2, ry);
    ctx.lineTo(10.5, ry + 0.6);
    ctx.stroke();
  }

  ctx.restore();
}

// =============================================================================
// 1. HAN — Rota da Seda, Portão de Jade (玉門關) & Caravana de Camelos
// =============================================================================
function drawHanBackdrop(ctx, width, height, px, py, time, theme, mood) {
  const ink = getInkTone(theme, mood);
  const accent = theme.burstAccent || [184, 42, 36];
  const minDim = Math.min(width, height);
  const s = clamp(minDim / 880, 0.58, 1.18);
  const alpha = 0.24 + mood.deadFactor * 0.08;
  const shiftX = -px * 16;
  const shiftY = -py * 6;

  // Sweeping Silk Road desert dunes
  ctx.fillStyle = rgbStr([184, 142, 86], 0.085);
  ctx.beginPath();
  ctx.moveTo(-40, height);
  ctx.quadraticCurveTo(width * 0.16 + shiftX * 0.5, height * 0.66 + shiftY, width * 0.38 + shiftX * 0.4, height * 0.78 + shiftY);
  ctx.quadraticCurveTo(width * 0.68 + shiftX * 0.4, height * 0.85 + shiftY, width + 40, height * 0.69 + shiftY);
  ctx.lineTo(width + 40, height);
  ctx.closePath();
  ctx.fill();

  // Left Wing: Jade Gate (Yumen Pass) fortress + beacon tower
  const gx = width * 0.16 + shiftX;
  const gy = height * 0.715 + shiftY;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(s, s);

  // Rammed-earth gate base
  ctx.fillStyle = rgbStr(ink, alpha * 0.92);
  ctx.fillRect(-38, -22, 54, 28);
  // Gate arch cutout feel
  ctx.fillStyle = rgbStr(theme.mistRgb || [249, 241, 225], 0.65);
  ctx.beginPath();
  ctx.arc(-11, 6, 8, Math.PI, 0);
  ctx.fill();
  // Gate battlements
  for (let bx = -36; bx <= 10; bx += 9) {
    ctx.fillStyle = rgbStr(ink, alpha);
    ctx.fillRect(bx, -26, 5, 4);
  }
  // Watchtower pavilion on left corner
  ctx.fillRect(-32, -39, 24, 14);
  drawCurvedRoof(ctx, -20, -39, 20, 7, 2.2, rgbStr(ink, alpha * 1.05));
  // Han cinnabar banner
  drawBanner(ctx, 11, -24, 22, time, 0.4, accent, alpha * 1.25);

  // Distant beacon tower (fengsui)
  ctx.fillStyle = rgbStr(ink, alpha * 0.72);
  ctx.beginPath();
  ctx.moveTo(42, 4);
  ctx.lineTo(46, -24);
  ctx.lineTo(56, -24);
  ctx.lineTo(60, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Rising smoke signal from the Han beacon tower
  drawSmokeRibbon(ctx, gx + 51 * s, gy - 25 * s, time, 0.8, s * 0.85, ink, alpha * 0.72);

  // Animated Camel Caravan traversing the right-to-center dune horizon
  const progress = ((time * 0.011) % 1.24) - 0.12;
  const baseCaravanX = width * (0.98 - progress * 0.34) + shiftX * 0.8;
  for (let i = 0; i < 4; i += 1) {
    const cx = baseCaravanX + i * 26 * s;
    if (cx < width * 0.56 || cx > width + 36) continue;
    const cy = height * (0.718 + Math.sin(cx / width * Math.PI * 2.2) * 0.012) + shiftY;
    const bob = Math.sin(time * 3.1 + i * 1.3) * 1.1 * s;
    ctx.save();
    ctx.translate(cx, cy + bob);
    ctx.scale(s * 0.76, s * 0.76);
    ctx.fillStyle = rgbStr(ink, alpha * 0.95);
    // Body + double hump
    ctx.beginPath();
    ctx.ellipse(0, -8, 8.5, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-2.6, -12, 3.2, 0, Math.PI * 2);
    ctx.arc(3.0, -11.6, 2.9, 0, Math.PI * 2);
    ctx.fill();
    // Neck + head (facing left)
    ctx.strokeStyle = rgbStr(ink, alpha * 0.95);
    ctx.lineWidth = 2.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-7, -9);
    ctx.quadraticCurveTo(-11, -13, -12.5, -16);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-13.8, -16.2, 2.1, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    const step = Math.sin(time * 3.8 + i * 1.2) * 2.1;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(-4, -5);
    ctx.lineTo(-4 - step, 2);
    ctx.moveTo(4, -5);
    ctx.lineTo(4 + step, 2);
    ctx.stroke();
    ctx.restore();
  }

  // Right flank weathered banner & ridge pillar
  drawBanner(ctx, width * 0.87 + shiftX, height * 0.73 + shiftY, 24 * s, time, 2.1, accent, alpha * 1.0);
}

// =============================================================================
// 2. TANG — Esplendor Dourado de Chang'an (長安盛世)
// =============================================================================
function drawTangBackdrop(ctx, width, height, px, py, time, theme, mood) {
  const ink = getInkTone(theme, mood);
  const gold = [214, 154, 52];
  const vermilion = [188, 52, 48];
  const minDim = Math.min(width, height);
  const s = clamp(minDim / 880, 0.58, 1.2);
  const alpha = 0.25 + mood.deadFactor * 0.06;
  const shiftX = -px * 15;
  const shiftY = -py * 5;

  // Soft golden Qujiang Lake glow at lower horizon
  const lakeY = height * 0.82 + shiftY;
  const lakeGrad = ctx.createLinearGradient(0, lakeY - 12, 0, height);
  lakeGrad.addColorStop(0, rgbStr(gold, 0.0));
  lakeGrad.addColorStop(0.45, rgbStr(gold, 0.11));
  lakeGrad.addColorStop(1, rgbStr(gold, 0.02));
  ctx.fillStyle = lakeGrad;
  ctx.fillRect(0, lakeY - 12, width, height - lakeY + 12);

  // Left Wing: Daming Palace Hanyuan Hall on monumental terrace
  ctx.save();
  ctx.translate(width * 0.17 + shiftX, height * 0.745 + shiftY);
  ctx.scale(s, s);
  ctx.fillStyle = rgbStr(ink, alpha * 0.72);
  ctx.beginPath();
  ctx.moveTo(-66, 12);
  ctx.lineTo(-56, -8);
  ctx.lineTo(56, -8);
  ctx.lineTo(66, 12);
  ctx.closePath();
  ctx.fill();
  // Wing corridors
  ctx.fillRect(-52, -20, 18, 12);
  ctx.fillRect(34, -20, 18, 12);
  drawCurvedRoof(ctx, -43, -20, 16, 6, 2.2, rgbStr(ink, alpha));
  drawCurvedRoof(ctx, 43, -20, 16, 6, 2.2, rgbStr(ink, alpha));
  // Central grand hall (double eave)
  ctx.fillStyle = rgbStr(ink, alpha * 0.85);
  ctx.fillRect(-28, -28, 56, 20);
  drawCurvedRoof(ctx, 0, -24, 38, 8, 3.0, rgbStr(ink, alpha * 1.05));
  ctx.fillStyle = rgbStr(gold, alpha * 0.65);
  ctx.fillRect(-18, -37, 36, 9);
  drawCurvedRoof(ctx, 0, -37, 29, 10, 3.8, rgbStr(ink, alpha * 1.15));
  // Golden finials
  ctx.fillStyle = rgbStr(gold, alpha * 1.1);
  ctx.fillRect(-16, -47, 3, 5);
  ctx.fillRect(13, -47, 3, 5);
  ctx.restore();

  // Right Wing: Giant Wild Goose Pagoda (7 graceful tiers)
  ctx.save();
  ctx.translate(width * 0.83 + shiftX, height * 0.755 + shiftY);
  ctx.scale(s, s);
  let yCursor = 6;
  for (let t = 0; t < 7; t += 1) {
    const hw = 18 - t * 1.75;
    const h = 11 - t * 0.55;
    ctx.fillStyle = rgbStr(ink, alpha * (0.82 + t * 0.03));
    ctx.fillRect(-hw, yCursor - h, hw * 2, h);
    drawCurvedRoof(ctx, 0, yCursor - h, hw + 5.5, 3.6, 1.4, rgbStr(ink, alpha * 1.08));
    // Warm sunlit doorway dot
    ctx.fillStyle = rgbStr(gold, alpha * 0.78);
    ctx.fillRect(-1.8, yCursor - h * 0.65, 3.6, h * 0.45);
    yCursor -= h + 1.8;
  }
  ctx.strokeStyle = rgbStr(gold, alpha * 0.95);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, yCursor - 2);
  ctx.lineTo(0, yCursor - 13);
  ctx.stroke();
  ctx.restore();

  // Subtle floating golden water lanterns on Qujiang flanks
  const lanternXs = [0.09, 0.14, 0.24, 0.76, 0.87, 0.92];
  for (let i = 0; i < lanternXs.length; i += 1) {
    const lx = width * lanternXs[i] + Math.sin(time * 0.5 + i * 1.7) * 6 + shiftX * 0.6;
    const ly = lakeY + (i % 2) * 14 * s + Math.cos(time * 0.8 + i) * 1.6;
    const pulse = 0.6 + 0.4 * Math.sin(time * 2.2 + i * 1.4);
    ctx.fillStyle = rgbStr(vermilion, 0.22 * pulse);
    ctx.beginPath();
    ctx.arc(lx, ly, 4.8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = rgbStr(gold, 0.58 * pulse);
    ctx.beginPath();
    ctx.arc(lx, ly, 2.0 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

// =============================================================================
// 3. SONG — Picos Cársticos de Guilin, Ponte do Arco-Íris & Juncos na Névoa
// =============================================================================
function drawSongBackdrop(ctx, width, height, px, py, time, theme, mood) {
  const ink = getInkTone(theme, mood);
  const jade = [54, 118, 102];
  const minDim = Math.min(width, height);
  const s = clamp(minDim / 880, 0.58, 1.2);
  const alpha = 0.22 + mood.deadFactor * 0.06;
  const shiftX = -px * 18;
  const shiftY = -py * 6;

  // Slender Guilin karst peaks emerging through celadon mist (left & right wings)
  const peaks = [
    { u: 0.07, h: 0.36, w: 0.08, a: 0.14 },
    { u: 0.15, h: 0.44, w: 0.065, a: 0.19 },
    { u: 0.24, h: 0.31, w: 0.07, a: 0.12 },
    { u: 0.78, h: 0.32, w: 0.075, a: 0.12 },
    { u: 0.87, h: 0.46, w: 0.068, a: 0.19 },
    { u: 0.95, h: 0.34, w: 0.08, a: 0.13 },
  ];
  for (let i = 0; i < peaks.length; i += 1) {
    const p = peaks[i];
    const cx = width * p.u + shiftX * (0.45 + (i % 3) * 0.2);
    const topY = height * (0.82 - p.h) + shiftY;
    const hw = width * p.w;
    const pg = ctx.createLinearGradient(cx, topY, cx, height * 0.88);
    pg.addColorStop(0, rgbStr(jade, p.a * 1.15));
    pg.addColorStop(0.55, rgbStr(ink, p.a * 0.65));
    pg.addColorStop(1, rgbStr(theme.mistRgb || [232, 244, 238], 0));
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(cx - hw, height * 0.88);
    ctx.bezierCurveTo(cx - hw * 0.55, topY + height * 0.18, cx - hw * 0.28, topY + 6, cx, topY);
    ctx.bezierCurveTo(cx + hw * 0.24, topY + 6, cx + hw * 0.6, topY + height * 0.2, cx + hw, height * 0.88);
    ctx.closePath();
    ctx.fill();
  }

  // Tall Slender Iron Pagoda on left karst crest
  ctx.save();
  ctx.translate(width * 0.15 + shiftX * 0.65, height * 0.43 + shiftY);
  ctx.scale(s * 0.85, s * 0.85);
  let pyc = 0;
  for (let t = 0; t < 6; t += 1) {
    const hw = 7.5 - t * 0.85;
    ctx.fillStyle = rgbStr(ink, alpha * 0.92);
    ctx.fillRect(-hw, pyc - 8, hw * 2, 8);
    drawCurvedRoof(ctx, 0, pyc - 8, hw + 3.2, 2.4, 1.1, rgbStr(ink, alpha * 1.1));
    pyc -= 9;
  }
  ctx.restore();

  // Arched Rainbow Bridge (Hongqiao) across right mist lake
  const bx = width * 0.82 + shiftX;
  const by = height * 0.81 + shiftY;
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(s, s);
  ctx.strokeStyle = rgbStr(ink, alpha * 0.95);
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.arc(0, 14, 34, Math.PI * 1.14, Math.PI * 1.86);
  ctx.stroke();
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(0, 11, 35, Math.PI * 1.16, Math.PI * 1.84);
  ctx.stroke();
  ctx.restore();

  // Two gentle sampan junks gliding across the misty Song waters
  const boat1X = width * (0.04 + ((time * 0.008) % 0.28)) + shiftX * 0.7;
  const boat2X = width * (0.94 - ((time * 0.0065 + 0.12) % 0.26)) + shiftX * 0.7;
  drawSailBoat(
    ctx,
    boat1X,
    height * 0.835 + Math.sin(time * 1.4) * 1.8 + shiftY,
    s * 0.95,
    1,
    ink,
    [224, 238, 232],
    alpha * 1.1
  );
  drawSailBoat(
    ctx,
    boat2X,
    height * 0.862 + Math.cos(time * 1.2 + 1) * 1.6 + shiftY,
    s * 0.78,
    -1,
    ink,
    [224, 238, 232],
    alpha * 0.95
  );
}

// =============================================================================
// 4. MING — Grande Muralha, Templo do Céu & Frota do Tesouro (萬里長城)
// =============================================================================
function drawMingBackdrop(ctx, width, height, px, py, time, theme, mood) {
  const ink = getInkTone(theme, mood);
  const cobalt = [32, 70, 128];
  const lacquer = [166, 36, 42];
  const minDim = Math.min(width, height);
  const s = clamp(minDim / 880, 0.58, 1.2);
  const alpha = 0.25 + mood.deadFactor * 0.06;
  const shiftX = -px * 15;
  const shiftY = -py * 5;

  // Left Wing: Great Wall snaking over mountain crests with watchtowers
  ctx.save();
  const wallStartX = -16 + shiftX;
  const wallPts = [
    [wallStartX, height * 0.67 + shiftY],
    [width * 0.09 + shiftX, height * 0.625 + shiftY],
    [width * 0.2 + shiftX, height * 0.685 + shiftY],
    [width * 0.31 + shiftX, height * 0.735 + shiftY],
  ];
  ctx.strokeStyle = rgbStr(ink, alpha * 0.95);
  ctx.lineWidth = 6.5 * s;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(wallPts[0][0], wallPts[0][1]);
  ctx.quadraticCurveTo(wallPts[1][0], wallPts[1][1] - 12 * s, wallPts[2][0], wallPts[2][1]);
  ctx.quadraticCurveTo(width * 0.255 + shiftX, height * 0.73 + shiftY, wallPts[3][0], wallPts[3][1]);
  ctx.stroke();

  // Lighter stone battlement crest
  ctx.strokeStyle = rgbStr([228, 236, 248], alpha * 0.65);
  ctx.lineWidth = 1.8 * s;
  ctx.setLineDash([4 * s, 5 * s]);
  ctx.beginPath();
  ctx.moveTo(wallPts[0][0], wallPts[0][1] - 2.4 * s);
  ctx.quadraticCurveTo(wallPts[1][0], wallPts[1][1] - 14.4 * s, wallPts[2][0], wallPts[2][1] - 2.4 * s);
  ctx.quadraticCurveTo(width * 0.255 + shiftX, height * 0.706 + shiftY, wallPts[3][0], wallPts[3][1] - 2.4 * s);
  ctx.stroke();
  ctx.setLineDash([]);

  // Watchtowers along the Great Wall
  [
    [wallPts[1][0], wallPts[1][1] - 5 * s],
    [wallPts[2][0], wallPts[2][1] - 2 * s],
  ].forEach(([tx, ty]) => {
    ctx.fillStyle = rgbStr(ink, alpha * 1.05);
    ctx.fillRect(tx - 8 * s, ty - 14 * s, 16 * s, 16 * s);
    drawCurvedRoof(ctx, tx, ty - 14 * s, 12 * s, 4.5 * s, 1.8 * s, rgbStr(cobalt, alpha * 1.15));
  });
  ctx.restore();

  // Right Wing: Circular Triple-Roof Temple of Heaven (Tiantan)
  ctx.save();
  ctx.translate(width * 0.85 + shiftX, height * 0.735 + shiftY);
  ctx.scale(s, s);
  // Three-tiered marble terrace
  ctx.fillStyle = rgbStr(theme.mistRgb || [240, 245, 252], 0.55);
  ctx.fillRect(-34, -4, 68, 7);
  ctx.fillRect(-26, -10, 52, 6);
  // Circular hall body
  ctx.fillStyle = rgbStr(lacquer, alpha * 0.92);
  ctx.fillRect(-16, -24, 32, 14);
  // Triple cobalt porcelain roofs
  drawCurvedRoof(ctx, 0, -24, 26, 8, 2.4, rgbStr(cobalt, alpha * 1.2));
  drawCurvedRoof(ctx, 0, -34, 20, 7.5, 2.1, rgbStr(cobalt, alpha * 1.22));
  drawCurvedRoof(ctx, 0, -43, 14, 9, 1.6, rgbStr(cobalt, alpha * 1.26));
  // Golden apex sphere
  ctx.fillStyle = rgbStr([214, 170, 72], alpha * 1.2);
  ctx.beginPath();
  ctx.arc(0, -54, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Treasure Fleet Grand Junk sailing gently in left porcelain mist water
  const shipX = width * (0.08 + Math.sin(time * 0.14) * 0.04) + shiftX * 0.75;
  drawSailBoat(
    ctx,
    shipX,
    height * 0.86 + Math.sin(time * 1.3) * 1.6 + shiftY,
    s * 1.18,
    1,
    ink,
    [238, 242, 248],
    alpha * 1.08
  );
}

// =============================================================================
// 5. QIN — Desfiladeiros de Guanzhong, Fortaleza & Piras de Bronze (秦關古道)
// =============================================================================
function drawQinBackdrop(ctx, width, height, px, py, time, theme, mood) {
  const ink = getInkTone(theme, mood);
  const terracotta = [164, 58, 36];
  const bronze = [184, 118, 52];
  const minDim = Math.min(width, height);
  const s = clamp(minDim / 880, 0.58, 1.2);
  const alpha = 0.27 + mood.deadFactor * 0.08;
  const shiftX = -px * 16;
  const shiftY = -py * 6;

  // Angular Guanzhong fortress citadel on left cliff
  ctx.save();
  ctx.translate(width * 0.16 + shiftX, height * 0.72 + shiftY);
  ctx.scale(s, s);
  ctx.fillStyle = rgbStr(ink, alpha * 0.96);
  ctx.fillRect(-52, -32, 104, 42);
  // Heavy trapezoidal bastions
  ctx.fillRect(-60, -42, 22, 52);
  ctx.fillRect(38, -42, 22, 52);
  for (let bx = -58; bx <= 54; bx += 10) {
    ctx.fillRect(bx, -46, 5, 4);
  }
  drawCurvedRoof(ctx, -49, -46, 17, 6.5, 2.2, rgbStr(ink, alpha * 1.12));
  drawCurvedRoof(ctx, 49, -46, 17, 6.5, 2.2, rgbStr(ink, alpha * 1.12));
  // Qin military banners
  drawBanner(ctx, -20, -32, 22, time, 0.2, terracotta, alpha * 1.2);
  drawBanner(ctx, 20, -32, 22, time, 1.5, terracotta, alpha * 1.2);
  ctx.restore();

  // Pulsing bronze fire braziers on left & right passes
  const braziers = [
    [width * 0.11 + shiftX, height * 0.72 + shiftY - 46 * s],
    [width * 0.21 + shiftX, height * 0.72 + shiftY - 46 * s],
    [width * 0.84 + shiftX, height * 0.735 + shiftY],
  ];
  for (let i = 0; i < braziers.length; i += 1) {
    const [fx, fy] = braziers[i];
    const flicker = 0.72 + 0.28 * Math.sin(time * 5.2 + i * 1.9);
    const glow = ctx.createRadialGradient(fx, fy - 4 * s, 1, fx, fy - 4 * s, 26 * s);
    glow.addColorStop(0, rgbStr([236, 134, 52], 0.32 * flicker));
    glow.addColorStop(1, rgbStr(terracotta, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(fx, fy - 4 * s, 26 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgbStr(bronze, 0.65 * flicker);
    ctx.beginPath();
    ctx.arc(fx, fy - 3 * s, 3.2 * s, 0, Math.PI * 2);
    ctx.fill();
    drawSmokeRibbon(ctx, fx, fy - 6 * s, time, i * 1.6, s * 0.58, ink, alpha * 0.56);
  }

  // Right Wing: Row of Qin halberds / military standards on ridge
  const baseRX = width * 0.78 + shiftX;
  const baseRY = height * 0.76 + shiftY;
  for (let i = 0; i < 4; i += 1) {
    drawBanner(
      ctx,
      baseRX + i * 18 * s,
      baseRY - (i % 2) * 5 * s,
      (20 + (i % 2) * 6) * s,
      time,
      i * 0.9,
      i % 2 === 0 ? ink : terracotta,
      alpha * 1.05
    );
  }
}

// =============================================================================
// 6. YUAN — Estepes Infinitas, Yurts de Xanadu, Cavaleiros & Estupa Branca
// =============================================================================
function drawYuanBackdrop(ctx, width, height, px, py, time, theme, mood) {
  const ink = getInkTone(theme, mood);
  const lapis = [46, 72, 114];
  const cream = [242, 240, 234];
  const minDim = Math.min(width, height);
  const s = clamp(minDim / 880, 0.58, 1.2);
  const alpha = 0.24 + mood.deadFactor * 0.06;
  const shiftX = -px * 16;
  const shiftY = -py * 5;

  // Left Wing: Royal Mongol Yurt (Ger) Camp
  const yurts = [
    { x: width * 0.1 + shiftX, y: height * 0.79 + shiftY, sc: 0.92 },
    { x: width * 0.17 + shiftX, y: height * 0.77 + shiftY, sc: 1.18 },
    { x: width * 0.24 + shiftX, y: height * 0.8 + shiftY, sc: 0.82 },
  ];
  for (let i = 0; i < yurts.length; i += 1) {
    const yt = yurts[i];
    ctx.save();
    ctx.translate(yt.x, yt.y);
    ctx.scale(s * yt.sc, s * yt.sc);
    ctx.fillStyle = rgbStr(cream, alpha * 1.45);
    ctx.strokeStyle = rgbStr(ink, alpha * 0.95);
    ctx.lineWidth = 0.9;
    // Cylinder base
    ctx.fillRect(-16, -9, 32, 11);
    ctx.strokeRect(-16, -9, 32, 11);
    // Domed conical felt roof
    ctx.beginPath();
    ctx.moveTo(-18, -9);
    ctx.quadraticCurveTo(0, -21, 18, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Accent doorway
    ctx.fillStyle = rgbStr(lapis, alpha * 1.25);
    ctx.fillRect(-3.5, -5, 7, 7);
    ctx.restore();
    if (i === 1) {
      drawSmokeRibbon(ctx, yt.x, yt.y - 18 * s, time, 0.5, s * 0.65, ink, alpha * 0.52);
    }
  }

  // Right Wing: White Stupa of Dadu (Miaoying Si)
  ctx.save();
  ctx.translate(width * 0.85 + shiftX, height * 0.75 + shiftY);
  ctx.scale(s, s);
  // Square terrace
  ctx.fillStyle = rgbStr(ink, alpha * 0.85);
  ctx.fillRect(-20, -6, 40, 12);
  // Inverted bell / bowl white stupa body
  ctx.fillStyle = rgbStr(cream, alpha * 1.6);
  ctx.strokeStyle = rgbStr(ink, alpha * 0.92);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-12, -6);
  ctx.bezierCurveTo(-18, -22, -13, -34, 0, -36);
  ctx.bezierCurveTo(13, -34, 18, -22, 12, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Golden stepped spire
  ctx.fillStyle = rgbStr([204, 152, 68], alpha * 1.2);
  ctx.beginPath();
  ctx.moveTo(-6, -36);
  ctx.lineTo(0, -56);
  ctx.lineTo(6, -36);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Animated Mongol horsemen riding slowly along the right steppe horizon
  const rideProg = ((time * 0.022) % 0.36);
  for (let i = 0; i < 3; i += 1) {
    const rx = width * (0.64 + rideProg) - i * 22 * s + shiftX * 0.8;
    if (rx < width * 0.62 || rx > width * 0.98) continue;
    const ry = height * 0.78 + shiftY + Math.abs(Math.sin(time * 5.2 + i * 1.5)) * -2.2 * s;
    ctx.save();
    ctx.translate(rx, ry);
    ctx.scale(s * 0.72, s * 0.72);
    ctx.fillStyle = rgbStr(ink, alpha * 0.95);
    ctx.beginPath();
    ctx.ellipse(0, -6, 7.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Rider + lance
    ctx.fillRect(-1.5, -14, 3.4, 7.5);
    ctx.beginPath();
    ctx.arc(0.2, -15.5, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = rgbStr(ink, alpha * 0.88);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(2, -12);
    ctx.lineTo(9, -22);
    ctx.stroke();
    ctx.restore();
  }

  // Two soaring steppe eagles gliding in slow wide ellipses in upper wings
  for (let i = 0; i < 2; i += 1) {
    const ex = width * (i === 0 ? 0.22 : 0.78) + Math.cos(time * 0.28 + i * 3.1) * 48 * s + shiftX * 0.4;
    const ey = height * (i === 0 ? 0.24 : 0.2) + Math.sin(time * 0.56 + i * 2.2) * 14 * s + shiftY * 0.4;
    const flap = Math.sin(time * 1.6 + i * 2.4) * 2.8 * s;
    ctx.strokeStyle = rgbStr(ink, alpha * 0.68);
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - 11 * s, ey + flap);
    ctx.quadraticCurveTo(ex - 4 * s, ey - 4 * s, ex, ey);
    ctx.quadraticCurveTo(ex + 4 * s, ey - 4 * s, ex + 11 * s, ey + flap);
    ctx.stroke();
  }
}

const BACKDROP_DRAWERS = {
  han: drawHanBackdrop,
  tang: drawTangBackdrop,
  song: drawSongBackdrop,
  ming: drawMingBackdrop,
  qin: drawQinBackdrop,
  yuan: drawYuanBackdrop,
};

export function drawDynastyBackdrop(
  ctx,
  width,
  height,
  dynastyWeights,
  px,
  py,
  time,
  theme,
  mood
) {
  if (!ctx || width <= 0 || height <= 0) return;

  for (let i = 0; i < DYNASTY_IDS.length; i += 1) {
    const id = DYNASTY_IDS[i];
    const weight = dynastyWeights?.[id] ?? 0;
    if (weight <= 0.01) continue;

    const drawer = BACKDROP_DRAWERS[id];
    if (!drawer) continue;

    ctx.save();
    ctx.globalAlpha = clamp01(weight);
    drawer(ctx, width, height, px, py, time, theme, mood);
    ctx.restore();
  }
}
