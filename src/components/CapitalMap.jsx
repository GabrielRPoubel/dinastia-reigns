import { useEffect, useId, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CAPITAL_BLUEPRINTS,
  CAPITAL_GROWTH_STAGES,
  getCapitalGrowthStage,
} from '../data/capitalMaps.js';
import { detectCapitalScene } from '../data/capitalEvents.js';

const ROMAN_TIERS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const MAP_SPRITE_BASE = `${import.meta.env.BASE_URL}images/map/`;

const AVAILABLE_SPRITES = new Set([
  'palace-grand',
  'palace-wing',
  'house-siheyuan',
  'house-suburb',
  'market-bazaar',
  'pagoda',
  'temple-altar',
  'drum-tower',
  'observatory',
  'tree-pine',
  'yurt-camp',
  'siege-camp',
  'ship-junk',
]);

function renderSpriteImage(name, { x, y, width, height, opacity = 1, key }) {
  if (!AVAILABLE_SPRITES.has(name)) return null;
  return (
    <image
      key={key}
      href={`${MAP_SPRITE_BASE}${name}.png`}
      x={x}
      y={y}
      width={width}
      height={height}
      opacity={opacity}
      preserveAspectRatio="xMidYMid meet"
    />
  );
}

function toRomanTier(tier) {
  return ROMAN_TIERS[tier] || 'I';
}

function resolveRoofColor(palette, roofTone, isPoverty) {
  if (isPoverty) return palette.roofCommon;
  if (roofTone === 'gold') return palette.roofGold;
  if (roofTone === 'primary') return palette.roofPrimary;
  if (roofTone === 'secondary') return palette.roofSecondary;
  return palette.roofCommon;
}

function darkenHex(hex, amount = 0.22) {
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return '#2d231b';
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.round(((num >> 16) & 255) * (1 - amount)));
  const g = Math.max(0, Math.round(((num >> 8) & 255) * (1 - amount)));
  const b = Math.max(0, Math.round((num & 255) * (1 - amount)));
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * 3/4 aerial Chinese hip-and-gable roof (歇山頂) with drop shadow,
 * sunlit/shaded pitched slopes, curved ridge beam, upturned eaves,
 * and optional golden palace finials.
 */
function renderHipGableRoof({
  x,
  y,
  w,
  h,
  roofFill,
  ink,
  gold,
  finials = false,
  opacity = 1,
  key,
}) {
  const shadeFill = darkenHex(roofFill, 0.26);
  const eaveOver = Math.min(2.6, Math.max(1.2, Math.min(w, h) * 0.14));
  const rx = x - eaveOver * 0.5;
  const ry = y - eaveOver * 0.4;
  const rw = w + eaveOver;
  const rh = h + eaveOver * 0.8;
  const ridgeInset = Math.min(rw * 0.22, rh * 0.48);
  const ridgeY = ry + rh * 0.44;
  const ridgeX1 = rx + ridgeInset;
  const ridgeX2 = rx + rw - ridgeInset;
  const sweep = finials ? 2.2 : 1.1;

  return (
    <g key={key} opacity={opacity}>
      {/* Drop shadow */}
      <rect
        x={rx + 1.4}
        y={ry + 1.8}
        width={rw}
        height={rh}
        rx="0.8"
        fill={ink}
        opacity="0.24"
      />
      {/* Base gable silhouette */}
      <path
        d={`M ${rx - sweep} ${ry + rh} Q ${rx} ${ry + rh * 0.52}, ${rx + 1} ${ry + 0.6} L ${rx + rw - 1} ${ry + 0.6} Q ${rx + rw} ${ry + rh * 0.52}, ${rx + rw + sweep} ${ry + rh} Z`}
        fill={roofFill}
        stroke={ink}
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      {/* Shaded lower front slope */}
      <polygon
        points={`${ridgeX1},${ridgeY} ${ridgeX2},${ridgeY} ${rx + rw + sweep * 0.6},${ry + rh} ${rx - sweep * 0.6},${ry + rh}`}
        fill={shadeFill}
        opacity="0.58"
      />
      {/* Sunlit upper ridge edge */}
      <polygon
        points={`${rx + 1},${ry + 0.7} ${rx + rw - 1},${ry + 0.7} ${ridgeX2},${ridgeY} ${ridgeX1},${ridgeY}`}
        fill="#fff8e8"
        opacity="0.18"
      />
      {/* Hip diagonal creases */}
      <line x1={rx + 1} y1={ry + 0.8} x2={ridgeX1} y2={ridgeY} stroke={ink} strokeWidth="0.45" opacity="0.52" />
      <line x1={rx + rw - 1} y1={ry + 0.8} x2={ridgeX2} y2={ridgeY} stroke={ink} strokeWidth="0.45" opacity="0.52" />
      <line x1={rx - sweep * 0.4} y1={ry + rh} x2={ridgeX1} y2={ridgeY} stroke={ink} strokeWidth="0.45" opacity="0.45" />
      <line x1={rx + rw + sweep * 0.4} y1={ry + rh} x2={ridgeX2} y2={ridgeY} stroke={ink} strokeWidth="0.45" opacity="0.45" />
      {/* Curved main ridge beam (正脊) */}
      <path
        d={`M ${ridgeX1} ${ridgeY} Q ${(ridgeX1 + ridgeX2) * 0.5} ${ridgeY - 0.8}, ${ridgeX2} ${ridgeY}`}
        fill="none"
        stroke={finials ? gold : ink}
        strokeWidth={finials ? 1.35 : 0.95}
        strokeLinecap="round"
      />
      {/* Golden ridge finials (鴟吻) */}
      {finials && (
        <>
          <circle cx={ridgeX1} cy={ridgeY - 0.6} r="1.25" fill={gold} stroke={ink} strokeWidth="0.4" />
          <circle cx={ridgeX2} cy={ridgeY - 0.6} r="1.25" fill={gold} stroke={ink} strokeWidth="0.4" />
        </>
      )}
    </g>
  );
}

/**
 * Multi-courtyard residential ward (坊 / Siheyuan block)
 */
function renderWardBlock({ ward, palette, isPoverty, isFestival, key }) {
  const { x, y, w, h, courtyards = 2, roofTone = 'common', minTier = 0 } = ward;
  const isSuburb = minTier >= 5 || courtyards <= 1 || w * h < 340;
  const spriteName = isSuburb ? 'house-suburb' : 'house-siheyuan';

  if (AVAILABLE_SPRITES.has(spriteName)) {
    const opacity = isPoverty ? 0.72 : 0.98;
    const isWideStrip = w > h * 2.15 && w >= 32;
    const isTallStrip = h > w * 1.9 && h >= 30;
    const cx = x + w * 0.5;
    const cy = y + h * 0.5;
    let images = null;

    if (isWideStrip) {
      const s = Math.max(20, Math.min(w * 0.58, h * 2.1, 28));
      images = [
        renderSpriteImage(spriteName, {
          x: x + w * 0.28 - s * 0.5,
          y: cy - s * 0.54,
          width: s,
          height: s,
          opacity,
          key: `${key}-w0`,
        }),
        renderSpriteImage(spriteName, {
          x: x + w * 0.72 - s * 0.5,
          y: cy - s * 0.54,
          width: s,
          height: s,
          opacity,
          key: `${key}-w1`,
        }),
      ];
    } else if (isTallStrip) {
      const s = Math.max(20, Math.min(h * 0.58, w * 2.0, 28));
      images = [
        renderSpriteImage(spriteName, {
          x: cx - s * 0.5,
          y: y + h * 0.28 - s * 0.54,
          width: s,
          height: s,
          opacity,
          key: `${key}-t0`,
        }),
        renderSpriteImage(spriteName, {
          x: cx - s * 0.5,
          y: y + h * 0.72 - s * 0.54,
          width: s,
          height: s,
          opacity,
          key: `${key}-t1`,
        }),
      ];
    } else {
      const s = Math.max(22, Math.min(Math.max(w * 1.18, h * 1.24), Math.min(w, h) * 2.25, 48));
      images = renderSpriteImage(spriteName, {
        x: cx - s * 0.5,
        y: cy - s * 0.54,
        width: s,
        height: s,
        opacity,
        key: `${key}-sp`,
      });
    }

    return (
      <g key={key}>
        <ellipse
          cx={cx}
          cy={cy + h * 0.08}
          rx={Math.max(9, w * 0.46)}
          ry={Math.max(6, h * 0.36)}
          fill={palette.ink}
          opacity="0.11"
        />
        {images}
        {isFestival && (
          <circle
            cx={cx}
            cy={cy}
            r="1.6"
            fill="#f5b242"
            opacity="0.82"
          />
        )}
      </g>
    );
  }

  const roofFill = resolveRoofColor(palette, roofTone, isPoverty);
  const wallBg = isPoverty ? palette.fieldDry : palette.road;
  const hallH = Math.min(7.2, Math.max(4.4, h * 0.32));
  const cols = w > 34 ? Math.min(3, Math.max(2, Math.round(courtyards / 2))) : w > 22 ? 2 : 1;
  const rows = h > 28 ? 2 : 1;
  const cellW = (w - 2) / cols;
  const cellH = (h - 2) / rows;
  const nodes = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const cx = x + 1 + c * cellW;
      const cy = y + 1 + r * cellH;
      const pad = 1.1;
      // Courtyard ground & wall
      nodes.push(
        <rect
          key={`cy-${r}-${c}`}
          x={cx + pad * 0.4}
          y={cy + pad * 0.4}
          width={Math.max(3, cellW - pad * 0.8)}
          height={Math.max(3, cellH - pad * 0.8)}
          fill={wallBg}
          stroke={palette.wallShadow}
          strokeWidth="0.4"
          opacity="0.92"
        />
      );
      // North main hall roof
      nodes.push(
        renderHipGableRoof({
          x: cx + pad,
          y: cy + pad * 0.8,
          w: Math.max(4, cellW - pad * 2),
          h: Math.min(hallH, Math.max(3, cellH * 0.42)),
          roofFill,
          ink: palette.ink,
          gold: palette.roofGold,
          opacity: isPoverty ? 0.72 : 0.94,
          key: `nr-${r}-${c}`,
        })
      );
      // South secondary hall if tall enough
      if (cellH >= 14) {
        nodes.push(
          renderHipGableRoof({
            x: cx + pad + 0.6,
            y: cy + cellH - Math.min(hallH * 0.75, 4.6) - pad * 0.6,
            w: Math.max(3.6, cellW - pad * 2 - 1.2),
            h: Math.min(hallH * 0.72, 4.4),
            roofFill: resolveRoofColor(palette, 'common', isPoverty),
            ink: palette.ink,
            gold: palette.roofGold,
            opacity: isPoverty ? 0.66 : 0.86,
            key: `sr-${r}-${c}`,
          })
        );
      }
      // Subtle courtyard pine/lantern dot
      if (cellW >= 12 && cellH >= 14) {
        nodes.push(
          <circle
            key={`ct-${r}-${c}`}
            cx={cx + cellW * 0.5}
            cy={cy + cellH * 0.54}
            r="1.15"
            fill={isFestival ? '#f5b242' : palette.tree}
            opacity={isFestival ? 0.95 : 0.55}
          />
        );
      }
    }
  }

  return (
    <g key={key}>
      <rect
        x={x + 0.9}
        y={y + 1.1}
        width={w}
        height={h}
        fill={palette.ink}
        opacity="0.14"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="0.8"
        fill={palette.wallTop}
        stroke={palette.ink}
        strokeWidth="0.55"
        opacity="0.9"
      />
      {nodes}
    </g>
  );
}

/**
 * Imperial Palace complex (grand, wing, terrace, island)
 */
function renderPalace({ palace, palette, isPoverty, forbiddenGlow, key }) {
  const { x, y, w, h, style = 'grand', roofColor = 'gold' } = palace;
  const spriteName = style === 'grand' || style === 'island' ? 'palace-grand' : 'palace-wing';

  if (AVAILABLE_SPRITES.has(spriteName)) {
    const cx = x + w * 0.5;
    const cy = y + h * 0.5;
    const isGrandLike = style === 'grand' || style === 'island';
    const maxCap = isGrandLike ? 88 : 54;
    const minFloor = style === 'island' ? 28 : isGrandLike ? 42 : 30;
    const size = Math.max(minFloor, Math.min(w * 1.18, h * 1.9, maxCap));
    const opacity = isPoverty ? 0.78 : 1;

    return (
      <g key={key}>
        {forbiddenGlow && style === 'grand' && (
          <ellipse
            cx={cx}
            cy={cy}
            rx={w * 0.76}
            ry={h * 0.76}
            fill={palette.roofGold}
            opacity="0.34"
            className="map-forbidden-aura"
          />
        )}
        {style === 'island' && (
          <ellipse
            cx={cx}
            cy={cy + 2}
            rx={Math.max(15, w * 0.76)}
            ry={Math.max(11, h * 0.72)}
            fill={palette.field}
            stroke={palette.waterDeep}
            strokeWidth="1"
          />
        )}
        <ellipse
          cx={cx}
          cy={cy + size * 0.14}
          rx={size * 0.4}
          ry={size * 0.18}
          fill={palette.ink}
          opacity="0.16"
        />
        {renderSpriteImage(spriteName, {
          x: cx - size * 0.5,
          y: cy - size * 0.56,
          width: size,
          height: size,
          opacity,
          key: `${key}-sp`,
        })}
      </g>
    );
  }

  const roofFill = resolveRoofColor(palette, roofColor, isPoverty);
  const isGrand = style === 'grand' || style === 'terrace';

  return (
    <g key={key}>
      {forbiddenGlow && style === 'grand' && (
        <ellipse
          cx={x + w * 0.5}
          cy={y + h * 0.5}
          rx={w * 0.78}
          ry={h * 0.78}
          fill={palette.roofGold}
          opacity="0.34"
          className="map-forbidden-aura"
        />
      )}

      {/* Island earthen base */}
      {style === 'island' && (
        <ellipse
          cx={x + w * 0.5}
          cy={y + h * 0.5}
          rx={w * 0.72}
          ry={h * 0.68}
          fill={palette.field}
          stroke={palette.waterDeep}
          strokeWidth="1"
        />
      )}

      {/* Stepped marble terrace platform */}
      <rect
        x={x + 1.6}
        y={y + 2}
        width={w}
        height={h}
        fill={palette.ink}
        opacity="0.22"
      />
      <rect
        x={x - (isGrand ? 3 : 1)}
        y={y - (isGrand ? 2.5 : 1)}
        width={w + (isGrand ? 6 : 2)}
        height={h + (isGrand ? 5 : 2)}
        rx="1.2"
        fill="#f7f0df"
        stroke={palette.wall}
        strokeWidth="0.85"
      />
      {isGrand && (
        <rect
          x={x - 1}
          y={y - 0.8}
          width={w + 2}
          height={h + 1.6}
          fill="none"
          stroke={palette.roofGold}
          strokeWidth="0.65"
          opacity="0.7"
        />
      )}

      {/* Main imperial roof */}
      {renderHipGableRoof({
        x: x + 2,
        y: y + 2,
        w: w - 4,
        h: h * (isGrand ? 0.48 : 0.66),
        roofFill,
        ink: palette.ink,
        gold: palette.roofGold,
        finials: true,
        key: `${key}-main`,
      })}

      {/* Flanking courtyard wing & southern gate hall for grand palaces */}
      {isGrand && h >= 24 && (
        <>
          <rect
            x={x + w * 0.22}
            y={y + h * 0.58}
            width={w * 0.56}
            height={h * 0.14}
            fill={palette.accent}
            opacity="0.22"
          />
          {renderHipGableRoof({
            x: x + w * 0.16,
            y: y + h * 0.68,
            w: w * 0.68,
            h: Math.max(5.5, h * 0.24),
            roofFill: resolveRoofColor(palette, 'primary', isPoverty),
            ink: palette.ink,
            gold: palette.roofGold,
            finials: true,
            key: `${key}-front`,
          })}
        </>
      )}

      {/* Terrace steps */}
      {isGrand && (
        <g stroke={palette.wallShadow} strokeWidth="0.5" opacity="0.65">
          <line x1={x + w * 0.42} y1={y + h + 0.5} x2={x + w * 0.58} y2={y + h + 0.5} />
          <line x1={x + w * 0.42} y1={y + h + 2} x2={x + w * 0.58} y2={y + h + 2} />
        </g>
      )}
    </g>
  );
}

/**
 * Distinct historical monuments: pagoda, altar, observatory, drumtower, stupa, temple
 */
function renderMonument({ monument, palette, isPoverty, key }) {
  const { type, x, y, scale = 1 } = monument;
  const spriteMap = {
    pagoda: { name: 'pagoda', size: 42, yAnchor: 0.78, shadowRy: 4.4 },
    stupa: { name: 'pagoda', size: 38, yAnchor: 0.78, shadowRy: 4.2 },
    altar: { name: 'temple-altar', size: 40, yAnchor: 0.58, shadowRy: 7.2 },
    temple: { name: 'temple-altar', size: 34, yAnchor: 0.58, shadowRy: 6.2 },
    drumtower: { name: 'drum-tower', size: 36, yAnchor: 0.64, shadowRy: 5.8 },
    observatory: { name: 'observatory', size: 34, yAnchor: 0.56, shadowRy: 6.2 },
  };
  const spriteSpec = spriteMap[type] || spriteMap.pagoda;

  if (spriteSpec && AVAILABLE_SPRITES.has(spriteSpec.name)) {
    const s = spriteSpec.size * scale;
    const opacity = isPoverty ? 0.76 : 1;
    return (
      <g key={key} transform={`translate(${x}, ${y})`}>
        <ellipse
          cx="0"
          cy={s * 0.14}
          rx={s * 0.28}
          ry={spriteSpec.shadowRy * scale}
          fill={palette.ink}
          opacity="0.18"
        />
        {renderSpriteImage(spriteSpec.name, {
          x: -s * 0.5,
          y: -s * spriteSpec.yAnchor,
          width: s,
          height: s,
          opacity,
          key: `${key}-sp`,
        })}
      </g>
    );
  }

  const roof = resolveRoofColor(palette, 'primary', isPoverty);
  const roofAlt = resolveRoofColor(palette, 'secondary', isPoverty);

  if (type === 'altar') {
    // Circular Ming Temple of Heaven (天壇)
    return (
      <g key={key} transform={`translate(${x}, ${y}) scale(${scale})`}>
        <circle cx="1.2" cy="1.8" r="14" fill={palette.ink} opacity="0.22" />
        <circle cx="0" cy="0" r="13.5" fill="#f7f2e8" stroke={palette.wall} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="10.2" fill="#e9e1d2" stroke={palette.wallShadow} strokeWidth="0.55" />
        <circle cx="0" cy="0" r="7.4" fill={palette.roofPrimary} stroke={palette.roofGold} strokeWidth="1" />
        <circle cx="0" cy="0" r="4.2" fill={darkenHex(palette.roofPrimary, 0.2)} stroke={palette.roofGold} strokeWidth="0.7" />
        <circle cx="0" cy="0" r="1.8" fill={palette.roofGold} />
      </g>
    );
  }

  if (type === 'stupa') {
    // Yuan White Dagoba Stupa (白塔)
    return (
      <g key={key} transform={`translate(${x}, ${y}) scale(${scale})`}>
        <ellipse cx="1.5" cy="4.5" rx="8.5" ry="4" fill={palette.ink} opacity="0.22" />
        <rect x="-7" y="1" width="14" height="5" fill="#e8dfd0" stroke={palette.ink} strokeWidth="0.6" />
        <path
          d="M -5.5 1 C -6.8 -5.5, -3.5 -9.5, 0 -10.5 C 3.5 -9.5, 6.8 -5.5, 5.5 1 Z"
          fill="#fbf8f2"
          stroke={palette.ink}
          strokeWidth="0.65"
        />
        <rect x="-2" y="-13" width="4" height="3" fill={palette.roofGold} stroke={palette.ink} strokeWidth="0.45" />
        <line x1="0" y1="-13" x2="0" y2="-16.5" stroke={palette.roofGold} strokeWidth="1.2" />
        <circle cx="0" cy="-16.8" r="1.3" fill={palette.roofGold} />
      </g>
    );
  }

  if (type === 'observatory') {
    return (
      <g key={key} transform={`translate(${x}, ${y}) scale(${scale})`}>
        <circle cx="1" cy="1.6" r="9.5" fill={palette.ink} opacity="0.2" />
        <circle cx="0" cy="0" r="9.2" fill="#f3ebd8" stroke={palette.wall} strokeWidth="1" />
        <circle cx="0" cy="0" r="6.2" fill="none" stroke={palette.roofGold} strokeWidth="1.2" />
        <ellipse cx="0" cy="0" rx="6.2" ry="2.6" fill="none" stroke={palette.roofGold} strokeWidth="0.9" transform="rotate(-32)" />
        <ellipse cx="0" cy="0" rx="6.2" ry="2.6" fill="none" stroke={palette.accent} strokeWidth="0.7" transform="rotate(38)" />
        <circle cx="0" cy="0" r="1.8" fill={palette.accent} />
      </g>
    );
  }

  if (type === 'drumtower') {
    return (
      <g key={key} transform={`translate(${x}, ${y}) scale(${scale})`}>
        <rect x="-7.5" y="-5.5" width="17" height="14" fill={palette.ink} opacity="0.24" />
        <rect x="-8" y="-3" width="16" height="9" fill={palette.wall} stroke={palette.ink} strokeWidth="0.65" />
        <path d="M -3 6 L -3 1 Q 0 -1.5, 3 1 L 3 6 Z" fill={palette.ink} opacity="0.7" />
        {renderHipGableRoof({
          x: -9.5,
          y: -7.5,
          w: 19,
          h: 6.2,
          roofFill: roofAlt,
          ink: palette.ink,
          gold: palette.roofGold,
          finials: true,
          key: `${key}-dtr1`,
        })}
        {renderHipGableRoof({
          x: -6.8,
          y: -11.5,
          w: 13.6,
          h: 4.8,
          roofFill: roof,
          ink: palette.ink,
          gold: palette.roofGold,
          finials: true,
          key: `${key}-dtr2`,
        })}
      </g>
    );
  }

  if (type === 'temple') {
    return (
      <g key={key} transform={`translate(${x}, ${y}) scale(${scale})`}>
        <rect x="-9" y="-6" width="18" height="14" fill="#f3ebda" stroke={palette.wall} strokeWidth="0.7" />
        {renderHipGableRoof({
          x: -7.5,
          y: -5,
          w: 15,
          h: 6.5,
          roofFill: roof,
          ink: palette.ink,
          gold: palette.roofGold,
          finials: true,
          key: `${key}-tmr`,
        })}
        <circle cx="0" cy="4.6" r="1.5" fill={palette.roofGold} stroke={palette.ink} strokeWidth="0.4" />
      </g>
    );
  }

  // Default: Multi-tiered Pagoda (寶塔)
  return (
    <g key={key} transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="1.8" cy="6.2" rx="8.5" ry="3.2" fill={palette.ink} opacity="0.24" />
      <rect x="-7" y="2.8" width="14" height="3.2" fill={palette.wallTop} stroke={palette.ink} strokeWidth="0.55" />
      {/* Tier 1 */}
      <polygon points="-9,3 9,3 6.2,-1.5 -6.2,-1.5" fill={roof} stroke={palette.ink} strokeWidth="0.55" />
      <rect x="-4.5" y="-4" width="9" height="2.6" fill="#f6efe0" stroke={palette.ink} strokeWidth="0.45" />
      {/* Tier 2 */}
      <polygon points="-7.2,-3.8 7.2,-3.8 4.8,-7.6 -4.8,-7.6" fill={roofAlt} stroke={palette.ink} strokeWidth="0.55" />
      <rect x="-3.2" y="-9.8" width="6.4" height="2.3" fill="#f6efe0" stroke={palette.ink} strokeWidth="0.4" />
      {/* Tier 3 */}
      <polygon points="-5.4,-9.5 5.4,-9.5 2.8,-13.2 -2.8,-13.2" fill={roof} stroke={palette.ink} strokeWidth="0.5" />
      {/* Golden spire */}
      <line x1="0" y1="-13.2" x2="0" y2="-17.5" stroke={palette.roofGold} strokeWidth="1.2" />
      <circle cx="0" cy="-17.8" r="1.4" fill={palette.roofGold} stroke={palette.ink} strokeWidth="0.35" />
    </g>
  );
}

/**
 * Bustling enclosed market (東市 / 西市)
 */
function renderMarket({ market, palette, isPoverty, isFestival, key }) {
  const { x, y, w, h, stalls = 4 } = market;

  if (AVAILABLE_SPRITES.has('market-bazaar')) {
    const cx = x + w * 0.5;
    const cy = y + h * 0.5;
    const size = Math.max(38, Math.min(Math.max(w, h) * 1.24, 58));
    return (
      <g key={key}>
        {isFestival && (
          <ellipse
            cx={cx}
            cy={cy}
            rx={size * 0.48}
            ry={size * 0.34}
            fill="#f5b242"
            opacity="0.24"
          />
        )}
        <ellipse
          cx={cx}
          cy={cy + size * 0.1}
          rx={size * 0.42}
          ry={size * 0.22}
          fill={palette.ink}
          opacity="0.12"
        />
        {renderSpriteImage('market-bazaar', {
          x: cx - size * 0.5,
          y: cy - size * 0.52,
          width: size,
          height: size,
          opacity: isPoverty ? 0.68 : 0.98,
          key: `${key}-sp`,
        })}
      </g>
    );
  }

  const awningPalette = isFestival
    ? ['#c6332a', '#d89b2c', '#2a6f59', '#b94b2a']
    : isPoverty
      ? ['#9d9486', '#8d8476']
      : [palette.roofPrimary, palette.roofSecondary, palette.roofGold];

  const stallCols = Math.min(stalls, Math.max(2, Math.floor((w - 6) / 7)));
  const stallW = (w - 8) / stallCols;
  const stallNodes = [];
  for (let i = 0; i < stallCols; i += 1) {
    const color = awningPalette[i % awningPalette.length];
    stallNodes.push(
      <rect
        key={`st-n-${i}`}
        x={x + 4 + i * stallW + 0.6}
        y={y + 3}
        width={Math.max(2.5, stallW - 1.2)}
        height={Math.min(5.2, h * 0.24)}
        fill={color}
        stroke={palette.ink}
        strokeWidth="0.35"
        opacity={isPoverty ? 0.45 : 0.9}
      />
    );
    if (!isPoverty && h >= 20) {
      stallNodes.push(
        <rect
          key={`st-s-${i}`}
          x={x + 4 + i * stallW + 0.6}
          y={y + h - 3 - Math.min(5.2, h * 0.24)}
          width={Math.max(2.5, stallW - 1.2)}
          height={Math.min(5.2, h * 0.24)}
          fill={awningPalette[(i + 1) % awningPalette.length]}
          stroke={palette.ink}
          strokeWidth="0.35"
          opacity="0.88"
        />
      );
    }
  }

  return (
    <g key={key}>
      <rect x={x + 1} y={y + 1.2} width={w} height={h} fill={palette.ink} opacity="0.14" />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={isPoverty ? palette.fieldDry : palette.paperTop}
        stroke={palette.accent}
        strokeWidth="0.95"
      />
      <rect
        x={x + 2}
        y={y + h * 0.42}
        width={w - 4}
        height={h * 0.16}
        fill={palette.road}
        opacity="0.9"
      />
      {stallNodes}
    </g>
  );
}

/**
 * Arched wooden/stone bridge with shadow and parapet railings
 */
function renderBridge({ bridge, palette, key }) {
  const { x, y, angle = 0, length = 24, width = 11, arched = false } = bridge;
  const hw = length * 0.5;
  const hh = width * 0.5;
  // capitalMaps.js stores the local waterway tangent angle; rotate +90deg so the deck spans across the river
  return (
    <g key={key} transform={`translate(${x}, ${y}) rotate(${angle + 90})`}>
      <rect x={-hw + 1.2} y={-hh + 2.2} width={length} height={width} rx="1.4" fill={palette.waterDeep} opacity="0.5" />
      <rect
        x={-hw}
        y={-hh}
        width={length}
        height={width}
        rx={arched ? 2.4 : 0.8}
        fill={palette.wallTop}
        stroke={palette.ink}
        strokeWidth="0.7"
      />
      <line x1={-hw + 1} y1={-hh + 1.4} x2={hw - 1} y2={-hh + 1.4} stroke={palette.paperTop} strokeWidth="0.9" opacity="0.88" />
      <line x1={-hw + 1} y1={hh - 1.4} x2={hw - 1} y2={hh - 1.4} stroke={palette.paperTop} strokeWidth="0.9" opacity="0.88" />
      {arched && (
        <path
          d={`M ${-hw * 0.65} ${-hh + 2} Q 0 ${-hh - 1.8}, ${hw * 0.65} ${-hh + 2}`}
          fill="none"
          stroke={palette.roofSecondary}
          strokeWidth="1.2"
        />
      )}
      <line x1={-hw + 2} y1={0} x2={hw - 2} y2={0} stroke={palette.ink} strokeWidth="0.4" strokeDasharray="2 2" opacity="0.42" />
    </g>
  );
}

function renderTree(tree, palette, isBare, key) {
  const { x, y, r = 4.6 } = tree;
  if (isBare) {
    return (
      <g key={key} stroke={palette.ink} strokeWidth="0.85" strokeLinecap="round" opacity="0.6">
        <line x1={x} y1={y + r * 0.8} x2={x} y2={y - r * 0.55} />
        <line x1={x} y1={y + r * 0.1} x2={x - r * 0.62} y2={y - r * 0.65} />
        <line x1={x} y1={y + r * 0.2} x2={x + r * 0.58} y2={y - r * 0.45} />
      </g>
    );
  }
  if (AVAILABLE_SPRITES.has('tree-pine')) {
    const size = Math.max(16, r * 4.4);
    return (
      <g key={key}>
        <ellipse
          cx={x}
          cy={y + size * 0.16}
          rx={size * 0.26}
          ry={size * 0.11}
          fill={palette.treeDark}
          opacity="0.2"
        />
        {renderSpriteImage('tree-pine', {
          x: x - size * 0.5,
          y: y - size * 0.72,
          width: size,
          height: size,
          opacity: 0.96,
          key: `${key}-sp`,
        })}
      </g>
    );
  }

  return (
    <g key={key}>
      <circle cx={x + 1.1} cy={y + 1.4} r={r} fill={palette.treeDark} opacity="0.34" />
      <circle cx={x} cy={y} r={r} fill={palette.tree} opacity="0.9" />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.48} fill="#e8f2d8" opacity="0.22" />
      <circle cx={x + r * 0.35} cy={y + r * 0.2} r={r * 0.42} fill={palette.treeDark} opacity="0.28" />
    </g>
  );
}

function renderSmokePlume(x, y, key, dark = true, scale = 1) {
  return (
    <g key={key} transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className="map-smoke-plume">
        <circle cx="0" cy="0" r="6" fill={dark ? '#28211c' : '#574e47'} opacity="0.56" />
        <circle cx="4.5" cy="-8" r="7.5" fill={dark ? '#3c322b' : '#70655d'} opacity="0.44" />
        <circle cx="-2" cy="-16" r="9" fill={dark ? '#544a42' : '#8a7f76'} opacity="0.3" />
      </g>
    </g>
  );
}

function renderJunk(x, y, angle, palette, isDiplomatic, key) {
  const safeY = Math.max(22, Math.min(344, y));
  const sc = isDiplomatic ? (y < 36 ? 0.88 : 1.05) : 0.82;

  if (AVAILABLE_SPRITES.has('ship-junk')) {
    const size = isDiplomatic ? 36 : 30;
    const flipX = Math.abs(angle) > 90 ? -1 : 1;
    const gentleTilt = Math.max(-10, Math.min(10, Math.sin((angle * Math.PI) / 180) * 10));
    return (
      <g key={key} transform={`translate(${x}, ${safeY}) scale(${sc})`}>
        <g className="map-ship-bob">
          <ellipse cx="0" cy="4.2" rx="13" ry="3.4" fill={palette.waterFoam} opacity="0.48" />
          <g transform={`rotate(${gentleTilt}) scale(${flipX}, 1)`}>
            {renderSpriteImage('ship-junk', {
              x: -size * 0.5,
              y: -size * 0.76,
              width: size,
              height: size,
              opacity: 0.98,
              key: `${key}-sp`,
            })}
          </g>
        </g>
      </g>
    );
  }

  return (
    <g key={key} transform={`translate(${x}, ${safeY}) rotate(${angle}) scale(${sc})`}>
      {/* Water wake */}
      <ellipse cx="0" cy="2.6" rx="13" ry="3.2" fill={palette.waterFoam} opacity="0.45" />
      {/* Curved junk hull */}
      <path
        d="M -12 0 L -8 4.2 L 8 4.2 L 13 -1.2 L 9 0.8 L -7 0.8 Z"
        fill="#4f2d1c"
        stroke={palette.ink}
        strokeWidth="0.7"
      />
      {/* Main ribbed fan sail */}
      <path
        d="M -2 0.4 L -2 -14 C 5 -13, 8.5 -7, 6.5 -0.2 Z"
        fill={isDiplomatic ? '#fcf2dc' : '#b83226'}
        stroke={palette.ink}
        strokeWidth="0.65"
      />
      <line x1="-1.5" y1="-10" x2="6" y2="-9" stroke={palette.ink} strokeWidth="0.45" opacity="0.55" />
      <line x1="-1.5" y1="-6.5" x2="7.2" y2="-5.8" stroke={palette.ink} strokeWidth="0.45" opacity="0.55" />
      <line x1="-1.5" y1="-3" x2="6.8" y2="-2.8" stroke={palette.ink} strokeWidth="0.45" opacity="0.55" />
      {/* Fore sail */}
      <path
        d="M 5.5 -0.5 L 5.5 -9.5 C 10 -8.5, 11.8 -4.2, 10.2 -0.5 Z"
        fill={isDiplomatic ? '#e8c477' : '#f7ead0'}
        stroke={palette.ink}
        strokeWidth="0.55"
      />
      {/* Mast pennant */}
      <path
        d="M -2 -14 L -8 -12.5 L -2 -11 Z"
        fill={isDiplomatic ? palette.roofGold : palette.accent}
      />
    </g>
  );
}

function renderCaravel(x, y, angle, palette) {
  const safeY = Math.max(28, Math.min(340, y));
  const sc = y < 36 ? 0.86 : 1;

  if (AVAILABLE_SPRITES.has('ship-caravel')) {
    const size = 40;
    const flipX = Math.abs(angle) > 90 ? -1 : 1;
    const gentleTilt = Math.max(-10, Math.min(10, Math.sin((angle * Math.PI) / 180) * 10));
    return (
      <g transform={`translate(${x}, ${safeY}) scale(${sc})`}>
        <g className="map-ship-bob">
          <ellipse cx="0" cy="4.5" rx="16" ry="3.8" fill={palette.waterFoam} opacity="0.52" />
          <g transform={`rotate(${gentleTilt}) scale(${flipX}, 1)`}>
            {renderSpriteImage('ship-caravel', {
              x: -size * 0.5,
              y: -size * 0.76,
              width: size,
              height: size,
              opacity: 0.98,
              key: 'caravel-sp',
            })}
          </g>
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${safeY}) rotate(${angle}) scale(${sc})`}>
      <g className="map-ship-bob">
        {/* Water reflection / wake */}
        <ellipse cx="0" cy="4.2" rx="18" ry="4" fill={palette.waterFoam} opacity="0.52" />
        {/* Dark oak European galleon hull */}
        <path
          d="M -16 -2 L -13 4.5 L 11 4.5 L 17 -1.5 L 12 0 L -11 -1 Z"
          fill="#4b2f1f"
          stroke="#1b120b"
          strokeWidth="0.85"
        />
        {/* Raised stern quarterdeck */}
        <rect x="-15.5" y="-5" width="7" height="4" fill="#683e26" stroke="#1b120b" strokeWidth="0.65" />
        {/* Three masts */}
        <line x1="-7" y1="0" x2="-7" y2="-16" stroke="#2c1b10" strokeWidth="1.2" />
        <line x1="2" y1="0" x2="2" y2="-21" stroke="#2c1b10" strokeWidth="1.4" />
        <line x1="10" y1="0" x2="10" y2="-15" stroke="#2c1b10" strokeWidth="1.1" />
        {/* Square billowed white sails */}
        <path d="M -2.5 -17.5 Q 5.5 -14.5, 6.2 -7.5 L -2.5 -7.5 Q -1.5 -13, -2.5 -17.5 Z" fill="#fcfaf4" stroke="#3c3024" strokeWidth="0.65" />
        <path d="M -10 -13.5 Q -4.2 -11.5, -3.8 -6 L -10 -6 Z" fill="#f7f3ea" stroke="#3c3024" strokeWidth="0.6" />
        <path d="M 7.2 -13 Q 12.2 -11, 12.8 -6.2 L 7.2 -6.2 Z" fill="#fcfaf4" stroke="#3c3024" strokeWidth="0.55" />
        {/* Subtle cross mark on main sail */}
        <path d="M 2 -14.8 L 2 -9.8 M -0.2 -12.3 L 4.2 -12.3" stroke="#b82c24" strokeWidth="1" />
        {/* Rigging lines */}
        <line x1="-7" y1="-15" x2="2" y2="-20" stroke="#2a2018" strokeWidth="0.4" opacity="0.55" />
        <line x1="2" y1="-20" x2="10" y2="-14" stroke="#2a2018" strokeWidth="0.4" opacity="0.55" />
        {/* Crimson / orange diplomatic pennants */}
        <path d="M 2 -21 L 9 -19.5 L 2 -18 Z" fill="#c93622" />
        <path d="M -7 -16 L -1.5 -15 L -7 -14 Z" fill="#e07422" />
      </g>
    </g>
  );
}

/**
 * Traditional Chinese fretwork (回紋 / huiwen) corner ornament
 */
function renderFretCorner(position, strokeColor) {
  const transforms = {
    tl: 'translate(2, 2)',
    tr: 'translate(358, 2) scale(-1, 1)',
    bl: 'translate(2, 358) scale(1, -1)',
    br: 'translate(358, 358) scale(-1, -1)',
  };
  return (
    <g key={`fc-${position}`} transform={transforms[position]} fill="none" stroke={strokeColor} strokeWidth="1.35" opacity="0.78">
      <path d="M 0 22 L 0 0 L 22 0" />
      <path d="M 4 17 L 4 4 L 17 4 L 17 10 L 10 10 L 10 7 L 13 7" strokeWidth="0.95" />
    </g>
  );
}

export function CapitalMap({
  dynastyId = 'han',
  dynastyYear = 1,
  stats = {},
  flags = [],
  activeCrises = [],
  currentCard = null,
  season = 'primavera',
  compact = false,
}) {
  const uid = useId().replace(/:/g, '');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isExpanded) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);
  const bp = CAPITAL_BLUEPRINTS[dynastyId] || CAPITAL_BLUEPRINTS.han;
  const stage = getCapitalGrowthStage(dynastyYear);

  const scene = useMemo(
    () =>
      detectCapitalScene({
        dynastyId,
        dynastyYear,
        stats,
        flags,
        activeCrises,
        currentCard,
      }),
    [dynastyId, dynastyYear, stats, flags, activeCrises, currentCard]
  );

  const { palette, waterways, walls, avenues, eventAnchors } = bp;
  const seasonalPalette = useMemo(() => {
    if (season === 'outono') {
      return { ...palette, tree: '#b57b36', treeDark: '#7d4d20' };
    }
    if (season === 'inverno') {
      return { ...palette, tree: '#cfd6dc', treeDark: '#8b96a3' };
    }
    if (season === 'primavera') {
      return { ...palette, tree: '#7f9960', treeDark: '#526b3f' };
    }
    return palette;
  }, [palette, season]);
  const { effects, landmarks, ribbon, diplomacyType, severity } = scene;
  const tier = stage.tier;

  const effectiveRiverWidth = effects.famine
    ? Math.max(8, waterways.main.width * 0.56)
    : effects.flood
      ? waterways.main.width * 1.48
      : waterways.main.width;

  const waterFill = effects.famine
    ? '#a4aa96'
    : effects.flood
      ? '#446a87'
      : palette.water;

  const waterEdgeFill = effects.famine ? '#7f8371' : palette.waterDeep;

  const hasDisaster =
    effects.war ||
    effects.coup ||
    effects.famine ||
    effects.locusts ||
    effects.flood ||
    effects.storm ||
    effects.fire ||
    effects.plague ||
    effects.omen ||
    effects.comet;

  const rootClass = [
    'capital-map-block',
    compact ? 'capital-map-block--mobile' : '',
    hasDisaster ? 'has-disaster' : '',
    effects.festival && !hasDisaster ? 'has-festival' : '',
    `severity--${severity}`,
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = ribbon
    ? `Mapa aéreo da capital ${bp.name}, estágio ${stage.fullLabel}, evento: ${ribbon.label}`
    : `Mapa aéreo da capital ${bp.name}, estágio ${stage.fullLabel}`;

  const tierList = [0, 1, 2, 3, 4, 5, 6, 7];
  const activeTiers = tierList.filter((t) => t <= tier);
  const palaceCenter = eventAnchors?.palaceCenter || [180, 180];
  const firePt = eventAnchors?.fireDistrict || [220, 150];
  const refugePt = eventAnchors?.refugeeCamp || [60, 290];
  const coupPt = eventAnchors?.coupOrigin || [180, 310];
  const gatePt = eventAnchors?.diplomacyGate || [180, 292];
  const harborShip = eventAnchors?.harborShip || waterways.harborPoint || { x: 84, y: 278, angle: -24 };

  const renderMapSvg = (svgUid) => (
    <svg
      className="capital-map-svg"
      viewBox="0 0 360 360"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`map-paper-lin-${svgUid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.paperTop} />
          <stop offset="52%" stopColor={palette.paperMid} />
          <stop offset="100%" stopColor={palette.paperBot} />
        </linearGradient>
        <radialGradient id={`map-paper-rad-${svgUid}`} cx="50%" cy="48%" r="72%">
          <stop offset="0%" stopColor="#fffaf0" stopOpacity="0.28" />
          <stop offset="72%" stopColor={palette.paperMid} stopOpacity="0" />
          <stop offset="100%" stopColor={palette.ink} stopOpacity="0.16" />
        </radialGradient>
        <radialGradient id={`map-fire-glow-${svgUid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff0a6" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#f37c21" stopOpacity="0.65" />
          <stop offset="76%" stopColor="#b82318" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#b82318" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`map-comet-tail-${svgUid}`} cx="18%" cy="50%" r="82%">
          <stop offset="0%" stopColor="#fff6cf" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#e6a944" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#e6a944" stopOpacity="0" />
        </radialGradient>
        <pattern
          id={`map-grid-${svgUid}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke={palette.ink}
            strokeWidth="0.45"
            opacity="0.085"
          />
          <circle cx="0" cy="0" r="0.65" fill={palette.ink} opacity="0.12" />
        </pattern>
        <clipPath id={`map-clip-${svgUid}`}>
          <rect x="0" y="0" width="360" height="360" />
        </clipPath>
      </defs>

      <g clipPath={`url(#map-clip-${svgUid})`}>
        {/* 1. Aged Silk/Rice Paper Base + Survey Grid */}
        <rect x="0" y="0" width="360" height="360" fill={`url(#map-paper-lin-${svgUid})`} />
        <rect x="0" y="0" width="360" height="360" fill={`url(#map-grid-${svgUid})`} />
        <rect x="0" y="0" width="360" height="360" fill={`url(#map-paper-rad-${svgUid})`} />

            {/* 2. Sumi-e Layered Mountain Washes */}
            <g className="map-mountains">
              {(bp.mountains || []).map((m, idx) => (
                <g key={`mnt-${idx}`}>
                  <path
                    d={m.d}
                    fill={palette.mountain}
                    opacity={(m.opacity ?? 0.35) * 0.42}
                  />
                  <path
                    d={m.d}
                    fill="none"
                    stroke={palette.mountain}
                    strokeWidth="1.5"
                    opacity={Math.min(0.68, (m.opacity ?? 0.35) * 1.15)}
                  />
                </g>
              ))}
            </g>

            {/* 3. Arid Famine Wash & Soil Fissures */}
            {effects.famine && (
              <rect x="0" y="0" width="360" height="360" fill="#b48636" opacity="0.22" />
            )}

            {/* 4. Agricultural Field Plots with Furrows */}
            {activeTiers.map((t) => {
              const fields = (bp.fields || []).filter((f) => (f.minTier ?? 0) === t);
              if (fields.length === 0) return null;
              return (
                <g key={`fields-t${t}`} className={t > 0 ? 'capital-layer capital-layer--reveal' : undefined}>
                  {fields.map((f, idx) => {
                    const rows = Math.max(2, f.rows || 4);
                    const step = f.h / rows;
                    const rowLines = [];
                    for (let r = 1; r < rows; r += 1) {
                      rowLines.push(
                        <line
                          key={`fl-${r}`}
                          x1={f.x + 1.5}
                          y1={f.y + r * step}
                          x2={f.x + f.w - 1.5}
                          y2={f.y + r * step}
                          stroke={effects.famine ? '#7f5e2c' : palette.treeDark}
                          strokeWidth="0.55"
                          opacity="0.34"
                        />
                      );
                    }
                    return (
                      <g key={`fld-${t}-${idx}`}>
                        <rect
                          x={f.x}
                          y={f.y}
                          width={f.w}
                          height={f.h}
                          rx="1.2"
                          fill={effects.famine ? palette.fieldDry : palette.field}
                          stroke={palette.ink}
                          strokeWidth="0.45"
                          opacity={effects.famine ? 0.72 : 0.64}
                        />
                        {rowLines}
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* 5. Multi-layered Waterways & River Dikes */}
            <g className="map-waterways">
              {/* Outer bank shadow */}
              <path
                d={waterways.main.d}
                fill="none"
                stroke={waterEdgeFill}
                strokeWidth={effectiveRiverWidth + 5}
                strokeLinecap="round"
                opacity="0.52"
              />
              {/* Dikes landmark stone embankments */}
              {landmarks.dikes && (
                <path
                  d={waterways.main.d}
                  fill="none"
                  stroke={palette.wall}
                  strokeWidth={effectiveRiverWidth + 9}
                  strokeDasharray="10 4"
                  opacity="0.72"
                />
              )}
              {/* Primary river stream */}
              <path
                d={waterways.main.d}
                fill="none"
                stroke={waterFill}
                strokeWidth={effectiveRiverWidth}
                strokeLinecap="round"
              />
              {/* Subtle animated foam shimmer */}
              <path
                d={waterways.main.d}
                fill="none"
                stroke={palette.waterFoam}
                strokeWidth={Math.max(1.2, effectiveRiverWidth * 0.14)}
                strokeDasharray="12 18"
                strokeLinecap="round"
                className="map-river-shimmer"
                opacity={effects.famine ? 0.25 : 0.56}
              />

              {/* Secondary waterway if defined */}
              {waterways.secondary && (
                <>
                  <path
                    d={waterways.secondary.d}
                    fill="none"
                    stroke={waterEdgeFill}
                    strokeWidth={
                      (effects.famine ? waterways.secondary.width * 0.6 : waterways.secondary.width) + 3
                    }
                    strokeLinecap="round"
                    opacity="0.48"
                  />
                  <path
                    d={waterways.secondary.d}
                    fill="none"
                    stroke={waterFill}
                    strokeWidth={effects.famine ? waterways.secondary.width * 0.6 : waterways.secondary.width}
                    strokeLinecap="round"
                  />
                  <path
                    d={waterways.secondary.d}
                    fill="none"
                    stroke={palette.waterFoam}
                    strokeWidth="1.2"
                    strokeDasharray="10 16"
                    className="map-river-shimmer"
                    opacity="0.45"
                  />
                </>
              )}

              {/* Imperial lakes & ponds */}
              {(waterways.lakes || [])
                .filter((lk) => (lk.minTier ?? 0) <= tier)
                .map((lk, idx) => (
                  <g key={`lake-${idx}`} className="capital-layer capital-layer--reveal">
                    <path
                      d={lk.d}
                      fill={waterFill}
                      stroke={waterEdgeFill}
                      strokeWidth="1.6"
                      opacity="0.92"
                    />
                    <path
                      d={lk.d}
                      fill="none"
                      stroke={palette.waterFoam}
                      strokeWidth="0.9"
                      strokeDasharray="8 12"
                      opacity="0.48"
                    />
                  </g>
                ))}

              {/* Flood overflow wash & pulsing ripples */}
              {effects.flood && waterways.floodPath && (
                <g className="map-flood-layer">
                  <path
                    d={waterways.floodPath}
                    fill="#345b78"
                    opacity="0.42"
                    className="map-flood-wash"
                  />
                  <ellipse
                    cx={harborShip.x}
                    cy={harborShip.y}
                    rx="20"
                    ry="8"
                    fill="none"
                    stroke={palette.waterFoam}
                    strokeWidth="1.2"
                    className="map-ripple"
                  />
                </g>
              )}
            </g>

            {/* 6. Avenues, Silk Road & Yam Relay Post */}
            <g className="map-avenues">
              {/* Main imperial axis */}
              <line
                x1={avenues.mainAxis.x1}
                y1={avenues.mainAxis.y1}
                x2={avenues.mainAxis.x2}
                y2={avenues.mainAxis.y2}
                stroke={palette.roadBorder}
                strokeWidth={(tier >= 3 ? avenues.mainAxis.width : avenues.mainAxis.width * 0.72) + 2}
              />
              <line
                x1={avenues.mainAxis.x1}
                y1={avenues.mainAxis.y1}
                x2={avenues.mainAxis.x2}
                y2={avenues.mainAxis.y2}
                stroke={palette.road}
                strokeWidth={tier >= 3 ? avenues.mainAxis.width : avenues.mainAxis.width * 0.72}
              />
              {/* Cross axis */}
              <line
                x1={avenues.crossAxis.x1}
                y1={avenues.crossAxis.y1}
                x2={avenues.crossAxis.x2}
                y2={avenues.crossAxis.y2}
                stroke={palette.roadBorder}
                strokeWidth={(tier >= 2 ? avenues.crossAxis.width : avenues.crossAxis.width * 0.7) + 1.6}
              />
              <line
                x1={avenues.crossAxis.x1}
                y1={avenues.crossAxis.y1}
                x2={avenues.crossAxis.x2}
                y2={avenues.crossAxis.y2}
                stroke={palette.road}
                strokeWidth={tier >= 2 ? avenues.crossAxis.width : avenues.crossAxis.width * 0.7}
              />
              {/* Tiered secondary streets */}
              {(avenues.secondary || [])
                .filter((st) => (st.minTier ?? 0) <= tier)
                .map((st, idx) => (
                  <line
                    key={`sec-st-${idx}`}
                    x1={st.x1}
                    y1={st.y1}
                    x2={st.x2}
                    y2={st.y2}
                    stroke={palette.road}
                    strokeWidth={st.width || 4.2}
                    opacity="0.88"
                  />
                ))}
              {/* Ceremonial golden imperial way border at Tier 6+ */}
              {tier >= 6 && (
                <line
                  x1={avenues.mainAxis.x1}
                  y1={avenues.mainAxis.y1 + 26}
                  x2={avenues.mainAxis.x2}
                  y2={avenues.mainAxis.y2 - 26}
                  stroke={palette.roofGold}
                  strokeWidth="1.2"
                  strokeDasharray="6 4"
                  opacity="0.72"
                />
              )}
              {/* Silk Road caravan track */}
              {(landmarks.silkRoad || (effects.diplomacy && diplomacyType === 'caravan')) &&
                eventAnchors?.caravanPath && (
                  <path
                    d={eventAnchors.caravanPath}
                    fill="none"
                    stroke={palette.roofGold}
                    strokeWidth="2.8"
                    strokeDasharray="5 4"
                    opacity="0.92"
                  />
                )}
            </g>

            {/* 7. Bridges */}
            {(bp.bridges || [])
              .filter((br) => (br.minTier ?? 0) <= tier)
              .map((br, idx) =>
                renderBridge({ bridge: br, palette, key: `br-${idx}` })
              )}

            {/* 8. Inner & Outer Walls, Moat, Gates, Bastions & Great Wall */}
            <g className="map-walls">
              {/* Great Wall Northern Defense (muralha_erguida) */}
              {landmarks.greatWall && (
                <g className="capital-layer capital-layer--reveal">
                  <line
                    x1="0"
                    y1={walls.greatWallY + 2}
                    x2="360"
                    y2={walls.greatWallY + 2}
                    stroke={palette.ink}
                    strokeWidth="9"
                    opacity="0.22"
                  />
                  <line
                    x1="0"
                    y1={walls.greatWallY}
                    x2="360"
                    y2={walls.greatWallY}
                    stroke={palette.wall}
                    strokeWidth="7.2"
                  />
                  <line
                    x1="0"
                    y1={walls.greatWallY - 1.5}
                    x2="360"
                    y2={walls.greatWallY - 1.5}
                    stroke={palette.wallTop}
                    strokeWidth="2.2"
                    strokeDasharray="5 6"
                  />
                  {[42, 118, 242, 318].map((bx, idx) => (
                    <g key={`gw-tw-${idx}`} transform={`translate(${bx}, ${walls.greatWallY})`}>
                      <rect x="-6.5" y="-6.5" width="13" height="13" fill={palette.wall} stroke={palette.ink} strokeWidth="0.8" />
                      <rect x="-3.8" y="-3.8" width="7.6" height="7.6" fill={palette.wallTop} opacity="0.65" />
                      {effects.war && (
                        <>
                          <circle cx="0" cy="-2" r="4" fill="#f07e22" opacity="0.85" className="map-fire-flicker" />
                          <circle cx="0" cy="-2" r="2" fill="#ffe899" />
                        </>
                      )}
                    </g>
                  ))}
                </g>
              )}

              {/* Inner Citadel Moat */}
              {walls.inner?.hasMoat && tier >= (walls.inner.minTier ?? 1) && (
                <rect
                  x={walls.inner.x - 6}
                  y={walls.inner.y - 6}
                  width={walls.inner.w + 12}
                  height={walls.inner.h + 12}
                  rx="2"
                  fill="none"
                  stroke={walls.inner.moatColor || waterFill}
                  strokeWidth="4.6"
                  opacity="0.88"
                />
              )}

              {/* Inner Palace Wall */}
              {walls.inner && (
                <g>
                  <rect
                    x={walls.inner.x}
                    y={walls.inner.y}
                    width={walls.inner.w}
                    height={walls.inner.h}
                    fill={palette.paperTop}
                    fillOpacity="0.46"
                    stroke={tier >= (walls.inner.minTier ?? 1) ? palette.wall : palette.wallTop}
                    strokeWidth={tier >= (walls.inner.minTier ?? 1) ? 4.4 : 2.1}
                    strokeDasharray={tier >= (walls.inner.minTier ?? 1) ? 'none' : '6 4'}
                  />
                  {tier >= (walls.inner.minTier ?? 1) && (
                    <>
                      <rect
                        x={walls.inner.x}
                        y={walls.inner.y}
                        width={walls.inner.w}
                        height={walls.inner.h}
                        fill="none"
                        stroke={palette.wallTop}
                        strokeWidth="1.2"
                        opacity="0.58"
                      />
                      {[
                        [walls.inner.x, walls.inner.y],
                        [walls.inner.x + walls.inner.w, walls.inner.y],
                        [walls.inner.x, walls.inner.y + walls.inner.h],
                        [walls.inner.x + walls.inner.w, walls.inner.y + walls.inner.h],
                      ].map(([tx, ty], idx) => (
                        <rect
                          key={`in-tw-${idx}`}
                          x={tx - 4.2}
                          y={ty - 4.2}
                          width="8.4"
                          height="8.4"
                          fill={palette.wall}
                          stroke={palette.ink}
                          strokeWidth="0.7"
                        />
                      ))}
                    </>
                  )}
                </g>
              )}

              {/* Outer City Wall (Tier >= outer.minTier) */}
              {walls.outer && tier >= (walls.outer.minTier ?? 3) && (
                <g className="capital-layer capital-layer--reveal">
                  <path
                    d={walls.outer.d}
                    fill="none"
                    stroke={palette.ink}
                    strokeWidth="7.4"
                    opacity="0.22"
                    transform="translate(1.5, 2)"
                  />
                  <path
                    d={walls.outer.d}
                    fill="none"
                    stroke={palette.wall}
                    strokeWidth="6"
                  />
                  <path
                    d={walls.outer.d}
                    fill="none"
                    stroke={palette.wallTop}
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    opacity="0.65"
                  />
                  {/* Corner Bastions */}
                  {(walls.outer.bastions || []).map(([bx, by], idx) => (
                    <rect
                      key={`bst-${idx}`}
                      x={bx - 7}
                      y={by - 7}
                      width="14"
                      height="14"
                      fill={palette.wall}
                      stroke={palette.ink}
                      strokeWidth="0.9"
                    />
                  ))}
                  {/* Gatehouses / Barbicans */}
                  {(walls.outer.gatePoints || [])
                    .filter((g) => (g.minTier ?? 3) <= tier)
                    .map((g, idx) => (
                      <g key={`gate-${idx}`} transform={`translate(${g.x}, ${g.y})`}>
                        <rect
                          x={g.orient === 'h' ? -10 : -5.5}
                          y={g.orient === 'h' ? -5.5 : -10}
                          width={g.orient === 'h' ? 20 : 11}
                          height={g.orient === 'h' ? 11 : 20}
                          fill={palette.wall}
                          stroke={palette.ink}
                          strokeWidth="0.75"
                        />
                        {renderHipGableRoof({
                          x: g.orient === 'h' ? -8 : -4.2,
                          y: g.orient === 'h' ? -4.5 : -7.5,
                          w: g.orient === 'h' ? 16 : 8.4,
                          h: g.orient === 'h' ? 7 : 12,
                          roofFill: resolveRoofColor(palette, 'primary', effects.poverty),
                          ink: palette.ink,
                          gold: palette.roofGold,
                          finials: true,
                          key: `gt-rf-${idx}`,
                        })}
                        {effects.war && (
                          <path
                            d={g.orient === 'h' ? 'M 9 -4 L 9 -13 L 16 -10 L 9 -7' : 'M 4 -9 L 4 -18 L 11 -15 L 4 -12'}
                            fill="#b8251e"
                            stroke={palette.ink}
                            strokeWidth="0.45"
                          />
                        )}
                      </g>
                    ))}
                </g>
              )}
            </g>

            {/* 9. Urban Districts Scaling Smoothly Across All 8 Tiers */}
            {activeTiers.map((t) => {
              const tWards = (bp.wards || []).filter((w) => (w.minTier ?? 0) === t);
              const tMarkets = (bp.markets || []).filter((m) => (m.minTier ?? 0) === t);
              const tPalaces = (bp.palaces || []).filter((p) => (p.minTier ?? 0) === t);
              const tMonuments = (bp.monuments || []).filter((m) => (m.minTier ?? 0) === t);
              const tYurts = (bp.yurts || []).filter(([, , mt = 1]) => mt === t);
              const tArches = (avenues.arches || []).filter((a) => (a.minTier ?? 0) === t);

              if (
                tWards.length === 0 &&
                tMarkets.length === 0 &&
                tPalaces.length === 0 &&
                tMonuments.length === 0 &&
                tYurts.length === 0 &&
                tArches.length === 0
              ) {
                return null;
              }

              return (
                <g key={`urban-t${t}`} className={t > 0 ? 'capital-layer capital-layer--reveal' : undefined}>
                  {tWards.map((ward, idx) =>
                    renderWardBlock({
                      ward,
                      palette,
                      isPoverty: effects.poverty,
                      isFestival: effects.festival && !hasDisaster,
                      key: `wd-${t}-${idx}`,
                    })
                  )}
                  {tMarkets.map((market, idx) =>
                    renderMarket({
                      market,
                      palette,
                      isPoverty: effects.poverty,
                      isFestival: effects.festival && !hasDisaster,
                      key: `mk-${t}-${idx}`,
                    })
                  )}
                  {tPalaces.map((palace, idx) =>
                    renderPalace({
                      palace,
                      palette,
                      isPoverty: effects.poverty,
                      forbiddenGlow: landmarks.forbiddenGlow,
                      key: `pl-${palace.id || `${t}-${idx}`}`,
                    })
                  )}
                  {tMonuments.map((monument, idx) =>
                    renderMonument({
                      monument,
                      palette,
                      isPoverty: effects.poverty,
                      key: `mn-${monument.id || `${t}-${idx}`}`,
                    })
                  )}
                  {/* Yuan Suburban Yurts */}
                  {tYurts.map(([yx, yy], idx) =>
                    AVAILABLE_SPRITES.has('yurt-camp') ? (
                      <g key={`yurt-${t}-${idx}`}>
                        <ellipse cx={yx} cy={yy + 3.2} rx="7.6" ry="3.4" fill={palette.ink} opacity="0.16" />
                        {renderSpriteImage('yurt-camp', {
                          x: yx - 10,
                          y: yy - 12,
                          width: 20,
                          height: 20,
                          opacity: effects.poverty ? 0.74 : 0.98,
                          key: `yurt-sp-${t}-${idx}`,
                        })}
                      </g>
                    ) : (
                      <g key={`yurt-${t}-${idx}`}>
                        <ellipse cx={yx + 1} cy={yy + 2} rx="6.2" ry="5.6" fill={palette.ink} opacity="0.18" />
                        <circle cx={yx} cy={yy} r="6.2" fill="#f4efe5" stroke={palette.wall} strokeWidth="0.8" />
                        <circle cx={yx} cy={yy} r="3.4" fill="none" stroke={palette.accent} strokeWidth="0.55" opacity="0.5" />
                        <circle cx={yx} cy={yy} r="1.4" fill={palette.roofGold} />
                      </g>
                    )
                  )}
                  {/* Ceremonial Paifang Arches */}
                  {tArches.map((arch, idx) => (
                    <g
                      key={`arch-${t}-${idx}`}
                      transform={`translate(${arch.x}, ${arch.y}) rotate(${arch.orient === 'v' ? 90 : 0})`}
                    >
                      <rect x="-10" y="-2.2" width="20" height="4.4" fill={palette.accent} stroke={palette.ink} strokeWidth="0.55" />
                      <line x1="-11.5" y1="-2.2" x2="11.5" y2="-2.2" stroke={palette.roofGold} strokeWidth="1.2" />
                      <circle cx="-8.5" cy="0" r="1.1" fill={palette.roofGold} />
                      <circle cx="8.5" cy="0" r="1.1" fill={palette.roofGold} />
                    </g>
                  ))}
                </g>
              );
            })}

            {/* 10. Active Decree Landmarks */}
            <g className="map-landmarks">
              {/* Treasure Fleet Dragon Junks */}
              {landmarks.treasureFleet &&
                (waterways.bargePoints || []).map((pt, idx) =>
                  renderJunk(pt.x, pt.y, pt.angle || 0, palette, false, `tf-${idx}`)
                )}

              {/* Imperial Academy Pavilion (Exames Keju / Academia Hanlin) */}
              {landmarks.academy && (
                <g transform="translate(80, 146)">
                  <rect x="-10" y="-8" width="20" height="16" fill="#f6efe0" stroke={palette.accent} strokeWidth="0.9" />
                  {renderHipGableRoof({
                    x: -8.5,
                    y: -6.5,
                    w: 17,
                    h: 9,
                    roofFill: palette.roofSecondary,
                    ink: palette.ink,
                    gold: palette.roofGold,
                    finials: true,
                    key: 'lm-acad',
                  })}
                </g>
              )}

              {/* Imperial Observatory (Calendário Reformado) */}
              {landmarks.observatory &&
                renderMonument({
                  monument: { type: 'observatory', x: 282, y: 128, scale: 0.96 },
                  palette,
                  isPoverty: effects.poverty,
                  key: 'lm-obs',
                })}

              {/* Terracotta Warrior Formation */}
              {landmarks.terracotta && (
                <g transform="translate(308, 190)">
                  <rect x="-14" y="-12" width="28" height="24" fill={palette.fieldDry} stroke={palette.wall} strokeWidth="0.8" opacity="0.9" />
                  {[0, 5, 10, 15].map((dy) =>
                    [0, 5.5, 11, 16.5].map((dx) => (
                      <rect
                        key={`tc-${dx}-${dy}`}
                        x={dx - 9.5}
                        y={dy - 8.5}
                        width="3"
                        height="3"
                        rx="0.4"
                        fill={palette.accent}
                        stroke={palette.ink}
                        strokeWidth="0.3"
                      />
                    ))
                  )}
                </g>
              )}

              {/* Jiaozi Banknote Guild Hall */}
              {landmarks.jiaoziGuild && (
                <g transform="translate(262, 232)">
                  <rect x="-9.5" y="-7.5" width="19" height="15" fill="#f9f2e1" stroke={palette.roofGold} strokeWidth="1" />
                  {renderHipGableRoof({
                    x: -8,
                    y: -6,
                    w: 16,
                    h: 8,
                    roofFill: palette.roofGold,
                    ink: palette.ink,
                    gold: '#fff2c2',
                    finials: true,
                    key: 'lm-jiaozi',
                  })}
                  <line x1="8" y1="-2" x2="8" y2="-13" stroke={palette.ink} strokeWidth="0.7" />
                  <rect x="8" y="-13" width="5" height="6" fill={palette.accent} stroke={palette.roofGold} strokeWidth="0.5" />
                </g>
              )}

              {/* Yam Postal Relay Station */}
              {landmarks.yamPost && (
                <g
                  transform={`translate(${Math.min(332, Math.max(28, gatePt[0] + (gatePt[0] > 260 ? -24 : 24)))}, ${Math.min(332, Math.max(28, gatePt[1] + (gatePt[1] > 280 ? -16 : 14)))})`}
                >
                  <rect x="-7.5" y="-5.5" width="15" height="11" fill="#f5eddc" stroke={palette.wall} strokeWidth="0.8" />
                  {renderHipGableRoof({
                    x: -6.5,
                    y: -4.5,
                    w: 13,
                    h: 6.5,
                    roofFill: palette.roofPrimary,
                    ink: palette.ink,
                    gold: palette.roofGold,
                    key: 'lm-yam',
                  })}
                  <path d="M 6 -5 L 6 -12 L 13 -10 L 6 -7.5" fill={palette.roofGold} stroke={palette.ink} strokeWidth="0.4" />
                </g>
              )}
            </g>

            {/* 11. Trees (Lush or Bare in Famine) */}
            {(bp.trees || [])
              .filter((tr) => (tr.minTier ?? 0) <= tier)
              .map((tr, idx) =>
                renderTree(tr, seasonalPalette, effects.famine, `tr-${idx}`)
              )}

            {/* Subtle Seasonal Atmospheric Wash */}
            {season === 'inverno' && (
              <rect x="0" y="0" width="360" height="360" fill="#eef4fb" opacity="0.18" pointerEvents="none" />
            )}
            {season === 'outono' && (
              <rect x="0" y="0" width="360" height="360" fill="#c98838" opacity="0.06" pointerEvents="none" />
            )}

            {/* 12. Poverty Muted Desaturation Wash */}
            {effects.poverty && !hasDisaster && (
              <rect x="0" y="0" width="360" height="360" fill="#70665a" opacity="0.16" />
            )}

            {/* 13. Dramatic Event & Crisis Scenes */}

            {/* Famine: Cracked Soil Fissures & Refugee Tents */}
            {effects.famine && (
              <g>
                <g stroke="#694b22" strokeWidth="1" fill="none" opacity="0.65">
                  <path d="M 18 92 L 32 104 L 24 118 M 32 104 L 46 108" />
                  <path d="M 304 260 L 320 272 L 310 288 M 320 272 L 334 276" />
                  <path d="M 28 272 L 42 284 L 34 298" />
                  <path d="M 308 72 L 324 82 L 318 94" />
                </g>
                <g transform={`translate(${refugePt[0]}, ${refugePt[1]})`}>
                  {[[-12, 0], [0, -6], [12, 2], [-4, 10]].map(([dx, dy], idx) => (
                    <polygon
                      key={`ref-${idx}`}
                      points={`${dx},${dy - 6} ${dx - 6},${dy + 4} ${dx + 6},${dy + 4}`}
                      fill="#b89d73"
                      stroke="#5c4727"
                      strokeWidth="0.7"
                    />
                  ))}
                </g>
              </g>
            )}

            {/* Locust Swarm */}
            {effects.locusts && (
              <g className="map-locust-swarm" fill="#3a2d18" opacity="0.78">
                {[
                  [28, 130], [44, 122], [58, 138], [76, 126], [94, 142],
                  [268, 212], [284, 224], [302, 216], [318, 232], [334, 220],
                  [130, 62], [148, 54], [166, 68], [182, 58],
                ].map(([lx, ly], idx) => (
                  <ellipse key={`loc-${idx}`} cx={lx} cy={ly} rx="2.6" ry="1.1" transform={`rotate(${(idx * 23) % 180} ${lx} ${ly})`} />
                ))}
              </g>
            )}

            {/* War: Siege Camps, Arcing Fire Arrows, Smoke Plumes */}
            {effects.war && (
              <g className="map-war-layer">
                {(eventAnchors?.siegeCamps || [[38, 118], [322, 124]]).map(([sx, sy], idx) =>
                  AVAILABLE_SPRITES.has('siege-camp') ? (
                    <g key={`sc-${idx}`} transform={`translate(${sx}, ${sy})`}>
                      <ellipse cx="0" cy="4" rx="14" ry="5.5" fill={palette.ink} opacity="0.18" />
                      {renderSpriteImage('siege-camp', {
                        x: -17,
                        y: -20,
                        width: 34,
                        height: 34,
                        opacity: 0.98,
                        key: `sc-sp-${idx}`,
                      })}
                    </g>
                  ) : (
                    <g key={`sc-${idx}`} transform={`translate(${sx}, ${sy})`}>
                      <polygon points="0,-10 -10,6 10,6" fill="#7c201a" stroke="#f7e6cb" strokeWidth="0.9" />
                      <polygon points="14,-2 6,10 22,10" fill="#5e1915" stroke="#f7e6cb" strokeWidth="0.75" />
                      <line x1="0" y1="-10" x2="0" y2="-18" stroke={palette.ink} strokeWidth="0.9" />
                      <path d="M 0 -18 L 10 -15 L 0 -12 Z" fill="#c73226" />
                    </g>
                  )
                )}
                {/* Arcing fire arrows from siege camps toward the city walls */}
                {(eventAnchors?.siegeCamps || [[38, 118], [322, 124]]).slice(0, 2).map(([sx, sy], idx) => {
                  const tx = sx + (palaceCenter[0] - sx) * 0.56;
                  const ty = sy + (palaceCenter[1] - sy) * 0.56;
                  const mx = (sx + tx) * 0.5;
                  const my = Math.min(sy, ty) - 26;
                  return (
                    <path
                      key={`arr-${idx}`}
                      d={`M ${sx} ${sy} Q ${mx} ${my}, ${tx} ${ty}`}
                      fill="none"
                      stroke="#cf331e"
                      strokeWidth="2.1"
                      strokeDasharray="6 5"
                      className="map-arrow-arc"
                    />
                  );
                })}
                {renderSmokePlume(98, 118, 'war-sm-1', true, 1.1)}
                {renderSmokePlume(262, 218, 'war-sm-2', true, 1.05)}
              </g>
            )}

            {/* Coup: Advancing Crimson Torch Column & Warning Halo */}
            {effects.coup && (() => {
              const dist = Math.hypot(palaceCenter[0] - coupPt[0], palaceCenter[1] - coupPt[1]);
              const startX = dist < 24 ? palaceCenter[0] : coupPt[0];
              const startY = dist < 24 ? Math.min(316, palaceCenter[1] + 92) : coupPt[1];
              const endX = palaceCenter[0];
              const endY = palaceCenter[1] + (startY > palaceCenter[1] ? 20 : -20);
              return (
                <g>
                  {walls.inner && (
                    <rect
                      x={walls.inner.x - 4}
                      y={walls.inner.y - 4}
                      width={walls.inner.w + 8}
                      height={walls.inner.h + 8}
                      fill="none"
                      stroke="#b81c17"
                      strokeWidth="3.2"
                      className="map-lantern-pulse"
                    />
                  )}
                  <line
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    stroke="#a81b16"
                    strokeWidth="3.2"
                    strokeDasharray="6 4"
                  />
                  {[0.2, 0.45, 0.7, 0.92].map((f, idx) => {
                    const tx = startX + (endX - startX) * f;
                    const ty = startY + (endY - startY) * f;
                    return (
                      <g key={`torch-${idx}`} className="map-fire-flicker">
                        <circle cx={tx - 5} cy={ty} r="3.4" fill="#d9421e" opacity="0.88" />
                        <circle cx={tx + 5} cy={ty} r="3.4" fill="#f3a431" opacity="0.88" />
                      </g>
                    );
                  })}
                </g>
              );
            })()}

            {/* Fire: Multi-layered Blaze, Radial Glow, Smoke & Embers */}
            {effects.fire && (
              <g>
                <circle
                  cx={firePt[0]}
                  cy={firePt[1]}
                  r="34"
                  fill={`url(#map-fire-glow-${svgUid})`}
                  className="map-fire-flicker"
                />
                <g transform={`translate(${firePt[0]}, ${firePt[1]})`}>
                  <g className="map-fire-flicker">
                    <path d="M -12 8 Q -16 -6, -4 -14 Q 0 -22, 6 -12 Q 18 -6, 12 8 Z" fill="#d94318" opacity="0.88" />
                    <path d="M -7 6 Q -9 -4, 0 -13 Q 7 -4, 7 6 Z" fill="#f58b24" opacity="0.92" />
                    <circle cx="0" cy="2" r="4.5" fill="#fff0a6" />
                  </g>
                </g>
                {renderSmokePlume(firePt[0] + 2, firePt[1] - 12, 'fire-sm-1', true, 1.3)}
                {renderSmokePlume(firePt[0] - 8, firePt[1] - 20, 'fire-sm-2', false, 1.05)}
              </g>
            )}

            {/* Plague: Miasma Clouds & Crossed Bamboo Quarantine Seals */}
            {effects.plague && (
              <g>
                {(eventAnchors?.plagueDistricts || [[106, 232], [252, 208]]).map(([px, py], idx) => (
                  <g key={`plg-${idx}`}>
                    <ellipse
                      cx={px}
                      cy={py}
                      rx="32"
                      ry="18"
                      fill="#5a6e51"
                      opacity="0.38"
                      className="map-cloud-drift"
                    />
                    <g stroke="#283623" strokeWidth="2.2" strokeLinecap="round" opacity="0.78">
                      <line x1={px - 7} y1={py - 7} x2={px + 7} y2={py + 7} />
                      <line x1={px + 7} y1={py - 7} x2={px - 7} y2={py + 7} />
                    </g>
                  </g>
                ))}
              </g>
            )}

            {/* Flood / Storm: Diagonal Rain Sheets & Subtle Lightning Flash */}
            {(effects.flood || effects.storm) && (
              <g stroke="#2b4e68" strokeWidth="1.2" opacity="0.48" className="map-rain-layer">
                {[24, 58, 92, 128, 162, 198, 232, 268, 304, 338].map((rx, idx) => (
                  <line
                    key={`rn-${idx}`}
                    x1={rx}
                    y1={(idx * 41) % 270}
                    x2={rx - 14}
                    y2={((idx * 41) % 270) + 34}
                  />
                ))}
              </g>
            )}
            {effects.storm && (
              <rect x="0" y="0" width="360" height="360" fill="#eef4fa" opacity="0" className="map-lightning-flash" />
            )}

            {/* Omen / Comet: Solar Eclipse, Storm Clouds & Streaking Comet */}
            {effects.omen && (
              <g>
                <g transform="translate(48, 46)">
                  <circle cx="0" cy="0" r="18" fill="#d49c33" opacity="0.65" />
                  <circle cx="5" cy="-3" r="15" fill="#1c1816" opacity="0.88" />
                </g>
                <path
                  d="M 16 74 Q 44 58, 76 68 Q 92 54, 114 70 Q 72 86, 16 74 Z"
                  fill="#242020"
                  opacity="0.34"
                  className="map-cloud-drift"
                />
                <path
                  d="M 218 62 Q 246 44, 276 56 Q 298 46, 318 66 Q 272 78, 218 62 Z"
                  fill="#242020"
                  opacity="0.3"
                  className="map-cloud-drift"
                />
              </g>
            )}
            {effects.comet && (
              <g transform="translate(44, 58) rotate(24)">
                <g className="map-comet-streak">
                  <ellipse cx="32" cy="0" rx="34" ry="5.5" fill={`url(#map-comet-tail-${svgUid})`} />
                  <circle cx="0" cy="0" r="4.5" fill="#fff8d6" stroke="#e2a63b" strokeWidth="1" />
                </g>
              </g>
            )}

            {/* Festival: Floating Sky Lanterns, Golden Garlands & Firework Bursts */}
            {effects.festival && !hasDisaster && (
              <g>
                {/* Floating sky lanterns */}
                {[[76, 86], [286, 98], [116, 286], [244, 274], [182, 54]].map(([lx, ly], idx) => (
                  <g key={`sky-l-${idx}`} transform={`translate(${lx}, ${ly})`}>
                    <g
                      className="map-lantern-float"
                      style={{ animationDelay: `${idx * 0.45}s` }}
                    >
                      <circle cx="0" cy="0" r="7" fill="#f7b238" opacity="0.28" />
                      <rect x="-3" y="-4" width="6" height="8" rx="2" fill="#f27a24" stroke="#7a2c0e" strokeWidth="0.5" />
                      <circle cx="0" cy="1" r="1.4" fill="#fff2ad" />
                    </g>
                  </g>
                ))}
                {/* Avenue golden lantern garlands */}
                {[92, 128, 164, 200, 236, 272].map((ly, idx) => (
                  <circle
                    key={`gar-${idx}`}
                    cx={avenues.mainAxis.x1 + (idx % 2 === 0 ? -9 : 9)}
                    cy={ly}
                    r="3.2"
                    fill="#f29a24"
                    className="map-lantern-pulse"
                    style={{ animationDelay: `${idx * 0.25}s` }}
                  />
                ))}
                {/* Radial firework bursts */}
                {(eventAnchors?.fireworks || [[64, 62], [288, 66]]).map(([fx, fy], idx) => (
                  <g key={`fw-${idx}`} transform={`translate(${fx}, ${fy})`}>
                    <g
                      className="map-firework-burst"
                      style={{ animationDelay: `${idx * 1.1}s` }}
                    >
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
                        <line
                          key={`ray-${ang}`}
                          x1="0"
                          y1="0"
                          x2={Math.cos((ang * Math.PI) / 180) * 14}
                          y2={Math.sin((ang * Math.PI) / 180) * 14}
                          stroke={ang % 90 === 0 ? '#f6bd3c' : '#d64527'}
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      ))}
                      <circle cx="0" cy="0" r="2.5" fill="#fff6c7" />
                    </g>
                  </g>
                ))}
              </g>
            )}

            {/* Diplomacy Scenes: Caravel, Junk, Caravan, Envoy */}
            {effects.diplomacy && diplomacyType === 'caravel' &&
              renderCaravel(harborShip.x, harborShip.y, harborShip.angle || 0, palette)}

            {effects.diplomacy && diplomacyType === 'junk' &&
              renderJunk(harborShip.x, harborShip.y, harborShip.angle || 0, palette, true, 'dip-junk')}

            {effects.diplomacy && diplomacyType === 'caravan' && (() => {
              const isWestGate = gatePt[0] < 100;
              const isNorthGate = gatePt[1] < 100;
              const baseX = isWestGate ? Math.max(18, gatePt[0] - 28) : gatePt[0] - 18;
              const baseY = isNorthGate ? Math.max(24, gatePt[1] - 22) : Math.min(332, gatePt[1] + 18);
              return (
                <g className="map-diplomacy-caravan">
                  {[0, 1, 2, 3].map((i) => (
                    <g
                      key={`cv-${i}`}
                      transform={`translate(${Math.min(340, baseX + i * 11)}, ${baseY + (isWestGate ? 0 : i * -2)})`}
                    >
                      <circle cx="0" cy="0" r="3.4" fill="#c79532" stroke={palette.ink} strokeWidth="0.6" />
                      <circle cx="-1" cy="-2" r="1.4" fill="#fcf3db" />
                    </g>
                  ))}
                  <path
                    d={`M ${gatePt[0] - 2} ${baseY - 2} L ${gatePt[0] - 2} ${baseY - 14} L ${gatePt[0] + 7} ${baseY - 11} L ${gatePt[0] - 2} ${baseY - 8}`}
                    fill={palette.roofGold}
                    stroke={palette.ink}
                    strokeWidth="0.5"
                  />
                </g>
              );
            })()}

            {effects.diplomacy && diplomacyType === 'envoy' && (() => {
              const isWestGate = gatePt[0] < 100;
              const isNorthGate = gatePt[1] < 100;
              const ex = isWestGate ? Math.max(24, gatePt[0] - 16) : gatePt[0];
              const ey = isNorthGate ? Math.max(28, gatePt[1] - 18) : Math.min(328, gatePt[1] + 18);
              return (
                <g className="map-diplomacy-envoy">
                  {[-10, 0, 10].map((dx, i) => (
                    <circle
                      key={`ev-${i}`}
                      cx={ex + dx}
                      cy={ey}
                      r="3.6"
                      fill={i === 1 ? palette.roofGold : palette.accent}
                      stroke={palette.ink}
                      strokeWidth="0.65"
                    />
                  ))}
                  <line x1={ex} y1={ey - 3} x2={ex} y2={ey - 16} stroke={palette.ink} strokeWidth="0.9" />
                  <path
                    d={`M ${ex} ${ey - 16} L ${ex + 10} ${ey - 12.5} L ${ex} ${ey - 9} Z`}
                    fill={palette.roofGold}
                    stroke={palette.ink}
                    strokeWidth="0.45"
                  />
                </g>
              );
            })()}

            {/* 14. Cartographic Compass Seal (North · 上右) */}
            <g transform="translate(324, 34)" opacity="0.86">
              <circle cx="0" cy="0" r="15" fill={palette.paperTop} stroke={palette.ink} strokeWidth="1" opacity="0.9" />
              <circle cx="0" cy="0" r="12.2" fill="none" stroke={palette.accent} strokeWidth="0.55" opacity="0.6" />
              <text
                x="0"
                y="5.5"
                textAnchor="middle"
                fontSize="16"
                fontFamily="var(--font-brush)"
                fill={palette.accent}
              >
                北
              </text>
            </g>

            {/* 15. Inner Woodblock Double Border & Fretwork Corner Ornaments */}
            <rect
              x="6"
              y="6"
              width="348"
              height="348"
              fill="none"
              stroke={palette.ink}
              strokeWidth="1.2"
              opacity="0.34"
            />
            <rect
              x="10.5"
              y="10.5"
              width="339"
              height="339"
              fill="none"
              stroke={palette.accent}
              strokeWidth="0.6"
              opacity="0.36"
            />
            {renderFretCorner('tl', palette.ink)}
            {renderFretCorner('tr', palette.ink)}
            {renderFretCorner('bl', palette.ink)}
            {renderFretCorner('br', palette.ink)}
          </g>
        </svg>
  );

  return (
    <figure className={rootClass} aria-label={ariaLabel}>
      <div className="capital-map-header">
        <div className="capital-map-id">
          <span className="capital-map-title">
            {bp.name}
            <span className="capital-map-hanzi" aria-hidden="true">
              {bp.hanzi}
            </span>
          </span>
          <span className="capital-map-stage">
            {toRomanTier(tier)} · {stage.shortLabel}
          </span>
        </div>
        <div
          className="capital-growth-pips"
          aria-hidden="true"
        >
          {CAPITAL_GROWTH_STAGES.map((s) => (
            <span
              key={s.tier}
              className={`capital-growth-pip${s.tier <= tier ? ' is-built' : ''}${s.tier === tier ? ' is-current' : ''}`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="capital-map-frame"
        onClick={() => setIsExpanded(true)}
        aria-label={`Ampliar ${ariaLabel}`}
        title="Clique para ampliar o mapa"
      >
        {renderMapSvg(uid)}
      </button>

      {isExpanded && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="capital-map-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            onClick={() => setIsExpanded(false)}
          >
            <div className="capital-map-lightbox-frame">
              {renderMapSvg(`${uid}-zoom`)}
            </div>
          </div>,
          document.body
        )}
    </figure>
  );
}
