const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const STYLE_OVERLAY = {
  pointerEvents: 'none',
};

const STYLE_LAYER_BASE = {
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
};

const STYLE_TOP_WASH = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: 'clamp(92px, 14vh, 140px)',
  display: 'block',
};

const STYLE_TOP_LEFT = {
  position: 'absolute',
  top: 0,
  left: 'clamp(0px, 2.2vw, 34px)',
  width: 'clamp(220px, 29vw, 430px)',
  height: 'auto',
  display: 'block',
};

const STYLE_TOP_RIGHT = {
  position: 'absolute',
  top: 0,
  right: 'clamp(0px, 2.2vw, 34px)',
  width: 'clamp(220px, 29vw, 430px)',
  height: 'auto',
  display: 'block',
};

const STYLE_BOTTOM_LEFT = {
  position: 'absolute',
  bottom: '54px',
  left: 'clamp(14px, 2.6vw, 40px)',
  width: 'clamp(145px, 17vw, 238px)',
  height: 'auto',
  display: 'block',
};

const STYLE_BOTTOM_RIGHT = {
  position: 'absolute',
  bottom: '54px',
  right: 'clamp(14px, 2.6vw, 40px)',
  width: 'clamp(145px, 17vw, 238px)',
  height: 'auto',
  display: 'block',
};

const STYLE_FLANK_LEFT = {
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 'clamp(0px, 2.2vw, 34px)',
  width: 'clamp(58px, 6.8vw, 108px)',
  height: '100%',
  display: 'block',
};

const STYLE_FLANK_RIGHT = {
  position: 'absolute',
  top: 0,
  bottom: 0,
  right: 'clamp(0px, 2.2vw, 34px)',
  width: 'clamp(58px, 6.8vw, 108px)',
  height: '100%',
  display: 'block',
};

const STYLE_CORNER_TL = {
  position: 'absolute',
  top: 0,
  left: 'clamp(0px, 2.2vw, 34px)',
  width: 'clamp(124px, 13vw, 188px)',
  height: 'auto',
  display: 'block',
};

const STYLE_CORNER_TR = {
  position: 'absolute',
  top: 0,
  right: 'clamp(0px, 2.2vw, 34px)',
  width: 'clamp(124px, 13vw, 188px)',
  height: 'auto',
  display: 'block',
};

const STYLE_CORNER_BL = {
  position: 'absolute',
  bottom: '52px',
  left: 'clamp(14px, 2.6vw, 40px)',
  width: 'clamp(112px, 11.5vw, 168px)',
  height: 'auto',
  display: 'block',
};

const STYLE_CORNER_BR = {
  position: 'absolute',
  bottom: '52px',
  right: 'clamp(14px, 2.6vw, 40px)',
  width: 'clamp(112px, 11.5vw, 168px)',
  height: 'auto',
  display: 'block',
};

function XiangyunCloudWing({ mirror = false }) {
  return (
    <svg
      className={mirror ? 'crisis-svg crisis-svg--tr' : 'crisis-svg crisis-svg--tl'}
      style={mirror ? STYLE_TOP_RIGHT : STYLE_TOP_LEFT}
      viewBox="0 0 430 148"
      preserveAspectRatio="xMinYMin meet"
      aria-hidden="true"
    >
      <g transform={mirror ? 'scale(-1, 1) translate(-430, 0)' : undefined}>
        {/* Swirling traditional Xiangyun storm-cloud filigree */}
        <g fill="none" stroke="#1f2736" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M8 18 C54 18 74 48 118 44 C144 42 156 22 136 16 C120 11 108 26 122 34 M118 44 C158 44 182 76 232 64 C266 56 280 34 258 26 C240 20 226 36 242 46 M232 64 C278 68 318 48 368 30 C392 21 410 22 424 14"
            strokeWidth="2.1"
            opacity="0.64"
          />
          <path
            d="M18 44 C64 56 96 84 148 76 C178 71 192 52 172 47 C157 44 150 57 162 63 M24 72 C70 90 116 106 170 94 C200 88 224 74 252 78"
            strokeWidth="1.35"
            opacity="0.46"
          />
          <path
            d="M68 78 L56 122 M108 90 L98 128 M152 96 L144 126"
            strokeWidth="1.05"
            opacity="0.34"
            strokeDasharray="6 6"
          />
        </g>
      </g>
    </svg>
  );
}

function CeuLowMotif() {
  return (
    <>
      <svg
        className="crisis-svg crisis-svg--wash"
        style={STYLE_TOP_WASH}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="crisis-ceu-storm-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d2432" stopOpacity="0.44" />
            <stop offset="56%" stopColor="#2a3140" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#2a3140" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="100" height="100" fill="url(#crisis-ceu-storm-grad)" />
      </svg>
      <XiangyunCloudWing />
      <XiangyunCloudWing mirror />
    </>
  );
}

function SacredHaloWing({ mirror = false }) {
  return (
    <svg
      className={mirror ? 'crisis-svg crisis-svg--tr' : 'crisis-svg crisis-svg--tl'}
      style={mirror ? STYLE_TOP_RIGHT : STYLE_TOP_LEFT}
      viewBox="0 0 430 140"
      preserveAspectRatio="xMinYMin meet"
      aria-hidden="true"
    >
      <g transform={mirror ? 'scale(-1, 1) translate(-430, 0)' : undefined}>
        {/* Sacred golden talismanic cloud-collar & celestial sunburst filigree */}
        <g fill="none" stroke="#9b6514" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 14 L424 14" strokeWidth="1.35" opacity="0.52" />
          <path d="M22 24 C146 24 236 56 368 26" strokeWidth="1.45" opacity="0.56" />
          <path
            d="M44 24 C78 54 122 60 166 40 C192 28 218 44 204 60 C192 73 170 64 178 50 M100 50 C118 76 152 84 186 68"
            strokeWidth="1.75"
            opacity="0.64"
          />
          <path
            d="M278 14 L268 38 M326 14 L322 32 M376 14 L384 30"
            stroke="#b43e22"
            strokeWidth="1.2"
            opacity="0.46"
          />
          <circle cx="128" cy="36" r="4.2" stroke="#b43e22" strokeWidth="1.25" opacity="0.58" />
        </g>
      </g>
    </svg>
  );
}

function CeuHighMotif() {
  return (
    <>
      <svg
        className="crisis-svg crisis-svg--wash"
        style={STYLE_TOP_WASH}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="crisis-ceu-sacred-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c68c24" stopOpacity="0.34" />
            <stop offset="56%" stopColor="#d9a844" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#d9a844" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="100" height="100" fill="url(#crisis-ceu-sacred-grad)" />
      </svg>
      <SacredHaloWing />
      <SacredHaloWing mirror />
    </>
  );
}

function PovoLowCorner({ mirror = false }) {
  const gradId = mirror ? 'crisis-povo-parch-br' : 'crisis-povo-parch-bl';
  return (
    <svg
      className={mirror ? 'crisis-svg crisis-svg--br' : 'crisis-svg crisis-svg--bl'}
      style={mirror ? STYLE_BOTTOM_RIGHT : STYLE_BOTTOM_LEFT}
      viewBox="0 0 300 210"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="0%" cy="100%" r="86%">
          <stop offset="0%" stopColor="#7a4c22" stopOpacity="0.34" />
          <stop offset="58%" stopColor="#946234" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#946234" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={mirror ? 'scale(-1, 1) translate(-300, 0)' : undefined}>
        <rect x="0" y="0" width="300" height="210" fill={`url(#${gradId})`} />
        {/* Dry cracked-earth ink fissures branching organically from bottom corner */}
        <g fill="none" stroke="#4a311c" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M8 206 L52 168 L86 176 L134 142 L174 150 L218 128"
            strokeWidth="2.0"
            opacity="0.6"
          />
          <path
            d="M52 168 L44 126 L76 98 L66 64 M86 176 L110 204 M134 142 L124 108 L152 86"
            strokeWidth="1.45"
            opacity="0.48"
          />
          <path
            d="M18 146 L44 126 M174 150 L194 184 L240 198 M76 98 L112 112"
            strokeWidth="1.15"
            opacity="0.38"
          />
        </g>
      </g>
    </svg>
  );
}

function PovoLowMotif() {
  return (
    <>
      <PovoLowCorner />
      <PovoLowCorner mirror />
    </>
  );
}

function PovoHighCorner({ mirror = false }) {
  const gradId = mirror ? 'crisis-lantern-glow-br' : 'crisis-lantern-glow-bl';
  return (
    <svg
      className={mirror ? 'crisis-svg crisis-svg--br' : 'crisis-svg crisis-svg--bl'}
      style={mirror ? STYLE_BOTTOM_RIGHT : STYLE_BOTTOM_LEFT}
      viewBox="0 0 260 220"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="26%" cy="72%" r="65%">
          <stop offset="0%" stopColor="#ea7e38" stopOpacity="0.36" />
          <stop offset="52%" stopColor="#b82924" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#b82924" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={mirror ? 'scale(-1, 1) translate(-260, 0)' : undefined}>
        <rect x="0" y="0" width="260" height="220" fill={`url(#${gradId})`} />
        {/* Festive crimson palace lantern silhouette & swinging silk tassel */}
        <g stroke="#961e1a" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M68 24 L68 58" strokeWidth="1.4" opacity="0.58" />
          <rect x="55" y="58" width="26" height="6" rx="1.5" fill="#961e1a" opacity="0.68" />
          <path
            d="M52 64 C30 82 30 120 52 138 L84 138 C106 120 106 82 84 64 Z"
            fill="#c43428"
            fillOpacity="0.3"
            strokeWidth="1.8"
            opacity="0.72"
          />
          <path
            d="M62 64 C50 88 50 114 62 138 M74 64 C86 88 86 114 74 138"
            strokeWidth="1.1"
            opacity="0.52"
          />
          <rect x="55" y="138" width="26" height="6" rx="1.5" fill="#961e1a" opacity="0.68" />
          <path
            d="M68 144 L68 160 M63 160 L58 196 M68 160 L68 202 M73 160 L78 196"
            stroke="#b82924"
            strokeWidth="1.35"
            opacity="0.62"
          />
          <circle cx="68" cy="156" r="3.4" fill="#c98e2c" stroke="none" opacity="0.78" />
        </g>
      </g>
    </svg>
  );
}

function PovoHighMotif() {
  return (
    <>
      <PovoHighCorner />
      <PovoHighCorner mirror />
    </>
  );
}

function ExercitoLowFlank({ mirror = false }) {
  const gradId = mirror ? 'crisis-smoke-right' : 'crisis-smoke-left';
  return (
    <svg
      className={mirror ? 'crisis-svg crisis-svg--right' : 'crisis-svg crisis-svg--left'}
      style={mirror ? STYLE_FLANK_RIGHT : STYLE_FLANK_LEFT}
      viewBox="0 0 130 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#26201e" stopOpacity="0.46" />
          <stop offset="56%" stopColor="#42332c" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#42332c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={mirror ? 'scale(-1, 1) translate(-130, 0)' : undefined}>
        <rect x="0" y="0" width="126" height="900" fill={`url(#${gradId})`} />
        <path
          d="M0 90 C34 128 16 188 48 236 C70 268 34 318 60 364 C82 400 28 454 58 510 C78 548 36 612 66 674 C84 714 42 776 20 840 L0 840 Z"
          fill="#2d2320"
          opacity="0.22"
        />
        <g fill="none" stroke="#362620" strokeLinecap="round">
          <path
            d="M16 160 L44 214 L24 266 L58 334 M20 470 L52 524 L28 584 L56 648"
            strokeWidth="1.8"
            opacity="0.48"
          />
          <path
            d="M40 290 L70 262 M36 600 L66 574"
            stroke="#9c321e"
            strokeWidth="1.35"
            opacity="0.52"
          />
        </g>
      </g>
    </svg>
  );
}

function ExercitoLowMotif() {
  return (
    <>
      <ExercitoLowFlank />
      <ExercitoLowFlank mirror />
    </>
  );
}

function ExercitoHighFlank({ mirror = false }) {
  const gradId = mirror ? 'crisis-banner-right' : 'crisis-banner-left';
  return (
    <svg
      className={mirror ? 'crisis-svg crisis-svg--right' : 'crisis-svg crisis-svg--left'}
      style={mirror ? STYLE_FLANK_RIGHT : STYLE_FLANK_LEFT}
      viewBox="0 0 130 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8c1c18" stopOpacity="0.42" />
          <stop offset="58%" stopColor="#a8241e" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#a8241e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={mirror ? 'scale(-1, 1) translate(-130, 0)' : undefined}>
        <rect x="0" y="0" width="124" height="900" fill={`url(#${gradId})`} />
        {/* Crimson imperial war-banner scalloped edges & spear tension along flank */}
        <g fill="none" stroke="#8f1e1a" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 110 L18 790" strokeWidth="2.4" opacity="0.62" />
          <path d="M18 110 L12 84 L18 64 L24 84 Z" fill="#8f1e1a" opacity="0.68" />
          <path
            d="M18 132 L68 164 L38 196 L74 232 L40 268 L70 304 L18 338"
            fill="#b02620"
            fillOpacity="0.22"
            strokeWidth="1.8"
            opacity="0.68"
          />
          <path
            d="M18 540 L64 570 L36 602 L68 638 L38 672 L64 706 L18 738"
            fill="#b02620"
            fillOpacity="0.2"
            strokeWidth="1.8"
            opacity="0.64"
          />
        </g>
      </g>
    </svg>
  );
}

function ExercitoHighMotif() {
  return (
    <>
      <ExercitoHighFlank />
      <ExercitoHighFlank mirror />
    </>
  );
}

function CrackedCoinCorner({ className, style, flipX = false, flipY = false }) {
  const tx = flipX ? 'scale(-1, 1) translate(-200, 0)' : '';
  const ty = flipY ? 'scale(1, -1) translate(0, -180)' : '';
  const transform = [tx, ty].filter(Boolean).join(' ') || undefined;
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 180"
      preserveAspectRatio="xMinYMin meet"
      aria-hidden="true"
    >
      <g transform={transform}>
        <path d="M0 0 L190 0 C112 24 44 74 0 172 Z" fill="#6b727c" opacity="0.16" />
        <g fill="none" stroke="#4c535e" strokeLinecap="round" strokeLinejoin="round">
          <circle
            cx="56"
            cy="54"
            r="28"
            strokeWidth="1.8"
            opacity="0.58"
            strokeDasharray="34 6 24 5 46 8"
          />
          <rect x="46" y="44" width="20" height="20" strokeWidth="1.5" opacity="0.55" />
          <path d="M36 30 L50 48 L62 58 L78 82" strokeWidth="1.6" opacity="0.68" />
          <path d="M50 48 L32 62 M62 58 L84 46" strokeWidth="1.15" opacity="0.48" />
          <path
            d="M94 20 L156 20 M116 20 L132 34 M20 92 L20 148 M20 112 L34 128"
            strokeWidth="1.25"
            opacity="0.46"
          />
        </g>
      </g>
    </svg>
  );
}

function TesouroLowMotif() {
  return (
    <>
      <CrackedCoinCorner className="crisis-svg crisis-svg--tl" style={STYLE_CORNER_TL} />
      <CrackedCoinCorner className="crisis-svg crisis-svg--tr" style={STYLE_CORNER_TR} flipX />
      <CrackedCoinCorner className="crisis-svg crisis-svg--bl" style={STYLE_CORNER_BL} flipY />
      <CrackedCoinCorner className="crisis-svg crisis-svg--br" style={STYLE_CORNER_BR} flipX flipY />
    </>
  );
}

function GildedCorner({ className, style, flipX = false, flipY = false }) {
  const tx = flipX ? 'scale(-1, 1) translate(-200, 0)' : '';
  const ty = flipY ? 'scale(1, -1) translate(0, -180)' : '';
  const transform = [tx, ty].filter(Boolean).join(' ') || undefined;
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 180"
      preserveAspectRatio="xMinYMin meet"
      aria-hidden="true"
    >
      <g transform={transform}>
        <path d="M0 0 L196 0 C124 22 52 78 0 176 Z" fill="#c7952c" opacity="0.2" />
        <g fill="none" stroke="#9e6d16" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M16 16 L158 16 M16 16 L16 144 M28 28 L128 28 L128 40 L114 40 L114 34 L122 34 M28 28 L28 116 L40 116 L40 102 L34 102 L34 110"
            strokeWidth="1.65"
            opacity="0.62"
          />
          <path
            d="M44 58 C44 48 82 48 82 58 C88 64 84 74 63 74 C42 74 38 64 44 58 Z"
            fill="#d4a038"
            fillOpacity="0.22"
            strokeWidth="1.5"
            opacity="0.65"
          />
          <path d="M52 54 C56 44 70 44 74 54" strokeWidth="1.35" opacity="0.6" />
        </g>
      </g>
    </svg>
  );
}

function TesouroHighMotif() {
  return (
    <>
      <GildedCorner className="crisis-svg crisis-svg--tl" style={STYLE_CORNER_TL} />
      <GildedCorner className="crisis-svg crisis-svg--tr" style={STYLE_CORNER_TR} flipX />
      <GildedCorner className="crisis-svg crisis-svg--bl" style={STYLE_CORNER_BL} flipY />
      <GildedCorner className="crisis-svg crisis-svg--br" style={STYLE_CORNER_BR} flipX flipY />
    </>
  );
}

function renderCrisisGraphic(key) {
  switch (key) {
    case 'ceu_low':
      return <CeuLowMotif />;
    case 'ceu_high':
      return <CeuHighMotif />;
    case 'povo_low':
      return <PovoLowMotif />;
    case 'povo_high':
      return <PovoHighMotif />;
    case 'exercito_low':
      return <ExercitoLowMotif />;
    case 'exercito_high':
      return <ExercitoHighMotif />;
    case 'tesouro_low':
      return <TesouroLowMotif />;
    case 'tesouro_high':
      return <TesouroHighMotif />;
    default:
      return null;
  }
}

export function CrisisOverlay({ crises = [] }) {
  if (!crises || crises.length === 0) return null;

  return (
    <div className="crisis-overlay" style={STYLE_OVERLAY}>
      {crises.map((crisis) => {
        const sev = clamp01(typeof crisis.severity === 'number' ? crisis.severity : 0.5);
        const layerOpacity = Number((0.36 + sev * 0.56).toFixed(3));
        return (
          <div
            key={crisis.key}
            className={`crisis-layer crisis-layer--${crisis.pillar} crisis-layer--${crisis.key}`}
            style={{
              ...STYLE_LAYER_BASE,
              opacity: layerOpacity,
              '--crisis-severity': String(sev.toFixed(3)),
            }}
            aria-hidden="true"
          >
            {renderCrisisGraphic(crisis.key)}
          </div>
        );
      })}

      <div className="crisis-omen-strip" role="status" aria-live="polite">
        {crises.map((crisis) => (
          <span
            key={crisis.key}
            className={`crisis-omen-item crisis-omen-item--${crisis.pillar} crisis-omen-item--${crisis.side}`}
          >
            <span className="crisis-omen-chop" aria-hidden="true">
              {crisis.hanzi}
            </span>
            <span className="crisis-omen-label">{crisis.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default CrisisOverlay;
