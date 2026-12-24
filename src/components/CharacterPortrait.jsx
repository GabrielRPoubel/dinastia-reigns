import { useState } from 'react';
import { getCharacterPortraitUrl } from '../data/cards.js';

export function CharacterPortrait({ character, dynastyId = 'han' }) {
  const { id, portraitType, portraitImage, robeColor, trimColor, accentColor, hanzi, name } =
    character;
  const [failedUrls, setFailedUrls] = useState([]);

  const dynastyUrl = id ? getCharacterPortraitUrl(id, dynastyId) : portraitImage;
  const candidates = [];
  if (dynastyUrl) candidates.push(dynastyUrl);
  if (portraitImage && portraitImage !== dynastyUrl) candidates.push(portraitImage);

  const activeSrc = candidates.find((url) => !failedUrls.includes(url)) || null;

  const handleImageError = () => {
    if (!activeSrc) return;
    setFailedUrls((prev) => (prev.includes(activeSrc) ? prev : [...prev, activeSrc]));
  };

  return (
    <div
      className="portrait-frame"
      style={{
        '--portrait-accent': accentColor,
        '--portrait-trim': trimColor,
      }}
    >
      <div className="portrait-silk-mat">
        <div className="portrait-miter">
          <div className="portrait-window">
            {activeSrc ? (
              <img
                key={activeSrc}
                src={activeSrc}
                alt={name}
                className="portrait-img"
                loading="eager"
                decoding="async"
                draggable={false}
                onError={handleImageError}
              />
            ) : (
              <svg
                viewBox="0 0 160 190"
                className="portrait-svg"
                role="img"
                aria-label={name}
              >
                <defs>
                  <radialGradient id={`xuan-bg-${portraitType}`} cx="50%" cy="38%" r="68%">
                    <stop offset="0%" stopColor="#f8f2e4" />
                    <stop offset="68%" stopColor="#ebe0c9" />
                    <stop offset="100%" stopColor="#d8c7a7" />
                  </radialGradient>
                </defs>
                <rect width="160" height="190" fill={`url(#xuan-bg-${portraitType})`} />
                {/* Distant ink-wash ridge */}
                <path
                  d="M0 132 C28 112, 54 124, 84 108 C112 94, 136 106, 160 98 L160 190 L0 190 Z"
                  fill="#1c1a17"
                  opacity="0.06"
                />
                {/* Hanfu robe silhouette */}
                <path
                  d="M22 190 C30 138, 52 118, 80 118 C108 118, 130 138, 138 190 Z"
                  fill={robeColor}
                  stroke="#1c1a17"
                  strokeWidth="2.2"
                />
                {/* Crossed collar */}
                <path
                  d="M58 119 L84 162 L102 119"
                  fill="none"
                  stroke={trimColor}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M61 120 L84 156 L99 120"
                  fill="none"
                  stroke="#1c1a17"
                  strokeWidth="1.2"
                  opacity="0.45"
                />
                {/* Neck */}
                <rect
                  x="70"
                  y="98"
                  width="20"
                  height="24"
                  rx="6"
                  fill="#ead4b8"
                  stroke="#1c1a17"
                  strokeWidth="1.8"
                />
                {/* Head */}
                <ellipse
                  cx="80"
                  cy="76"
                  rx="23"
                  ry="28"
                  fill="#efe0c8"
                  stroke="#1c1a17"
                  strokeWidth="2"
                />
                {/* Subtle hair crown */}
                <path
                  d="M57 72 C57 50, 68 42, 80 42 C92 42, 103 50, 103 72 C98 58, 90 54, 80 54 C70 54, 62 58, 57 72 Z"
                  fill="#1c1a17"
                />
                {/* Minimal court hat mark */}
                <path d="M52 50 L108 50" stroke="#1c1a17" strokeWidth="3.5" strokeLinecap="round" />
                <rect x="66" y="34" width="28" height="16" rx="3" fill="#1c1a17" />
              </svg>
            )}
            <div className="portrait-vignette" aria-hidden="true" />
          </div>
        </div>
      </div>

      <span className="portrait-hanzi-seal" aria-hidden="true">
        {hanzi}
      </span>
    </div>
  );
}
