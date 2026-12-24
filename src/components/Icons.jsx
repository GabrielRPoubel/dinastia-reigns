export function PillarIcon({ id, className = '', size = 28 }) {
  switch (id) {
    case 'ceu':
      // Altar of Heaven (Qiniandian) woodblock silhouette
      return (
        <svg
          className={className}
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Finial spire */}
          <path d="M18 2.2c.65 1.15 1.25 2.1 1.55 3.2L18 6.4l-1.55-1c.3-1.1.9-2.05 1.55-3.2z" />
          {/* Upper upturned eave */}
          <path d="M18 6.8c2.9 2 6.2 3.7 9.9 4.7-1.1.95-1.9 1.65-2.6 2.55-2.3-.55-4.7-.85-7.3-.85s-5 .3-7.3.85c-.7-.9-1.5-1.6-2.6-2.55 3.7-1 7-2.7 9.9-4.7z" />
          {/* Upper drum */}
          <path d="M11.6 14.3h12.8v2.6H11.6z" />
          {/* Middle upturned eave */}
          <path d="M18 16.5c4.2 0 8.5.75 12.1 2.2-1.1.85-1.9 1.5-2.5 2.35-3-.65-6.2-.95-9.6-.95s-6.6.3-9.6.95c-.6-.85-1.4-1.5-2.5-2.35 3.6-1.45 7.9-2.2 12.1-2.2z" />
          {/* Lower pavilion wall */}
          <path d="M9.6 21.3h16.8v3H9.6z" />
          {/* Broad lower eave */}
          <path d="M18 23.8c5.2 0 10.3.7 14 2.15-.95.75-1.6 1.3-2.15 2-3.7-.6-7.7-.85-11.85-.85s-8.15.25-11.85.85c-.55-.7-1.2-1.25-2.15-2 3.7-1.45 8.8-2.15 14-2.15z" />
          {/* Altar tiers */}
          <rect x="8.5" y="28.3" width="19" height="2" rx="0.6" />
          <rect x="5.5" y="31.2" width="25" height="2.2" rx="0.7" />
        </svg>
      );
    case 'povo':
      // Woven conical bamboo hat (douli) over rice bowl
      return (
        <svg
          className={className}
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Conical hat silhouette */}
          <path d="M18 5.2c1.1 0 1.7.7 2.2 1.3 4.2 4.5 8.8 7.8 13.1 10.2.8.45.9 1.65.15 2.15-.35.25-.8.35-1.3.35-4.7-.55-9.4-.85-14.15-.85s-9.45.3-14.15.85c-.5 0-.95-.1-1.3-.35-.75-.5-.65-1.7.15-2.15 4.3-2.4 8.9-5.7 13.1-10.2.5-.6 1.1-1.3 2.2-1.3z" />
          {/* Rice mound peeking into bowl */}
          <path d="M12.2 21.8c1.7-1.5 3.7-2.2 5.8-2.2s4.1.7 5.8 2.2H12.2z" opacity="0.72" />
          {/* Bowl body */}
          <path d="M9.6 22.8h16.8c-.45 4.2-3.3 7.1-6.8 7.6h-3.2c-3.5-.5-6.35-3.4-6.8-7.6z" />
          {/* Bowl foot ring */}
          <rect x="13" y="31.2" width="10" height="2.2" rx="0.8" />
        </svg>
      );
    case 'exercito':
      // Chinese Ji halberd & imperial shield silhouette
      return (
        <svg
          className={className}
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Leaf-shaped spearhead */}
          <path d="M18 2c1.4 3 2.8 5.6 3.5 8.2L18 11.4l-3.5-1.2C15.2 7.6 16.6 5 18 2z" />
          {/* Pole shaft */}
          <rect x="16.75" y="10.8" width="2.5" height="22.8" rx="0.8" />
          {/* Left crescent side blade (yueya) */}
          <path d="M16.2 12.2v6.6c-2.1-1.3-4.3-1.9-6.5-1.8-.95.05-1.6-.75-1.3-1.65.9-2.55 3.3-4.05 6.4-3.7.5.05 1 .25 1.4.55z" />
          {/* Right crescent side blade */}
          <path d="M19.8 12.2v6.6c2.1-1.3 4.3-1.9 6.5-1.8.95.05 1.6-.75 1.3-1.65-.9-2.55-3.3-4.05-6.4-3.7-.5.05-1 .25-1.4.55z" />
          {/* Imperial faceted shield */}
          <path d="M18 18.4l6.8 2.55v4.85c0 3.7-2.95 6.7-6.8 7.85-3.85-1.15-6.8-4.15-6.8-7.85v-4.85L18 18.4z" />
        </svg>
      );
    case 'tesouro':
    default:
      // Ancient round Tongqian coin with square center cutout
      return (
        <svg
          className={className}
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 3C9.716 3 3 9.716 3 18s6.716 15 15 15 15-6.716 15-15S26.284 3 18 3zm0 3.4c6.407 0 11.6 5.193 11.6 11.6S24.407 29.6 18 29.6 6.4 24.407 6.4 18 11.593 6.4 18 6.4z"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 7.8c-5.633 0-10.2 4.567-10.2 10.2S12.367 28.2 18 28.2 28.2 23.633 28.2 18 23.633 7.8 18 7.8zm-4.4 5.8h8.8v8.8h-8.8v-8.8z"
          />
        </svg>
      );
  }
}

export function ScrollIcon({ size = 18, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 4h11.5a2 2 0 0 1 2 2v10" />
      <path d="M7 4a2.5 2.5 0 0 0-2.5 2.5v11A2.5 2.5 0 0 0 7 20h10.5a2 2 0 0 0 2-2v-2" />
      <path d="M4.5 17.5A2.5 2.5 0 0 1 7 15h11" />
      <path d="M8.5 8.5h7" />
      <path d="M8.5 11.8h5" />
    </svg>
  );
}

export function BellIcon({ muted = false, size = 18, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Hanging beam & suspension loop */}
      <path d="M8.5 3.5h7" />
      <path d="M12 3.5v2.2" />
      {/* Temple bell silhouette (zhong) */}
      <path d="M7.2 15.8c.55-3.1.8-6.4 1.6-8.1.75-1.55 2-2 3.2-2s2.45.45 3.2 2c.8 1.7 1.05 5 1.6 8.1l1.15 2.2c-1.95-.55-3.95-.8-5.95-.8s-4 .25-5.95.8l1.15-2.2z" />
      {/* Decorative waist band */}
      <path d="M8.4 11.6h7.2" opacity="0.6" />
      {/* Striker bead */}
      <circle cx="12" cy="19.6" r="1.2" fill="currentColor" stroke="none" />
      {/* Diagonal ink slash when muted */}
      {muted && <path d="M4.2 4.2l15.6 15.6" strokeWidth="1.9" />}
    </svg>
  );
}

export function BrushArrow({ direction = 'left', size = 24, className = '' }) {
  const width = Math.round(size * 1.24);
  const flip = direction === 'right';

  return (
    <svg
      className={className}
      width={width}
      height={size}
      viewBox="0 0 28 22"
      fill="currentColor"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Sculptural calligraphic brush arrow pointing left */}
      <path d="M2.2 11c3.6-2.7 6.9-5.4 9.6-8.4.7-.75 1.9-.15 1.4.75-1.2 2.15-2.5 4.1-3.8 5.8 5.2-.2 11.2-.05 16 .6.85.13 1.1.7 1.1 1.25s-.25 1.12-1.1 1.25c-4.8.65-10.8.8-16 .6 1.3 1.7 2.6 3.65 3.8 5.8.5.9-.7 1.5-1.4.75-2.7-3-6-5.7-9.6-8.4z" />
    </svg>
  );
}

export function PlaqueCorner({ className = '' }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {/* Traditional stepped Chinese leiwen / huiwen corner bracket */}
      <path d="M1.5 16.5V1.5H16.5" />
      <path d="M1.5 12.2H5.2V5.2H12.2V1.5" opacity="0.82" />
      <path d="M8.5 11.5V8.5H11.5" opacity="0.58" />
    </svg>
  );
}

export function EnsoRing({ className = '', size = 54 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Hand-brushed open Enso ink circle with organic pressure variation */}
      <path d="M35.8 5.2c-9.9-.8-19.7 3.6-25.4 11.9-5.8 8.4-6.4 19.6-1.4 28.6 5.1 9.2 15.5 14.6 25.9 13.7 10.6-.9 20.1-8.5 23.3-18.8 1.9-6.2 1.5-13.2-1.4-19-.7-1.4-1.5-2.7-2.4-3.9-.4-.5-1.2-.2-.9.4 1.6 3.5 2.4 7.3 2.1 11.2-.6 8.9-6.2 17-14.3 20.8-8.7 4-19.6 2.1-26.2-4.8-6.4-6.7-7.7-17.2-3.4-25.4 4.1-7.8 12.6-12.7 21.4-12.3 2.6.1 5.1.7 7.5 1.6.9.3 1.7-.9.9-1.5-1.7-1.3-3.6-2.3-5.7-2.5z" />
      {/* Secondary dry-brush bristle wisp near the trailing gap */}
      <path
        d="M52.3 13.4c2.1 2.2 3.7 4.9 4.7 7.8.2.5-.5.8-.8.3-1.2-2.6-2.8-5.1-4.6-7.3-.4-.4.2-1.2.7-.8z"
        opacity="0.45"
      />
    </svg>
  );
}

export function ScrollFlourish({ className = '' }) {
  return (
    <svg
      className={`scroll-flourish ${className}`.trim()}
      width="156"
      height="14"
      viewBox="0 0 180 14"
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Left tapered calligraphy stroke */}
      <path d="M6 7.2c19-.9 39.5-1.2 59.5-.9 4.2.05 8.1.2 11.4.7-3.4.55-7.4.7-11.6.75-19.9.25-40.3-.05-59.3-.55z" />
      {/* Right tapered calligraphy stroke */}
      <path d="M174 7.2c-19-.9-39.5-1.2-59.5-.9-4.2.05-8.1.2-11.4.7 3.4.55 7.4.7 11.6.75 19.9.25 40.3-.05 59.3-.55z" />
      {/* Central diamond brush knot */}
      <path d="M90 2.6c1.5 1.7 3.2 3.1 5.2 4.4-2 1.3-3.7 2.7-5.2 4.4-1.5-1.7-3.2-3.1-5.2-4.4 2-1.3 3.7-2.7 5.2-4.4z" />
      {/* Delicate flanking ink dots */}
      <circle cx="79.5" cy="7" r="1.25" opacity="0.65" />
      <circle cx="100.5" cy="7" r="1.25" opacity="0.65" />
    </svg>
  );
}

export function BrushStrokeBg({ direction = 'left', className = '' }) {
  const flip = direction === 'right';

  return (
    <svg
      className={className}
      viewBox="0 0 320 96"
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* 1. Outer soft translucent ink-bleed wash hugging the paper fibers */}
      <path
        d="M308 26c-42-9-118-13-188-10-44 2-78 6-98 12-9 3-11 10-8 16-4 8-3 17 5 22 24 14 78 19 152 17 58-2 110-7 137-16 8-3 11-11 7-20 2-9 1-18-7-21z"
        opacity="0.2"
      />

      {/* 2. Main dense wolf-hair Sumi-e brushstroke body (press on inner right, taper into dry bristles left) */}
      <path
        d="M294 18c8-1 14 6 12 16-1 5 2 11 1 18-1 8-6 15-13 18-24 10-72 13-138 14-56 1-101-3-122-10-5-2-9-4-12-7 8-2 14-5 15-8-10 1-19-1-25-4 6-3 12-5 15-8-8-1-16-2-21-5 11-3 22-4 32-5-14-3-25-5-31-9 20-7 66-12 126-14 58-2 116-1 151 4z"
        opacity="0.92"
      />

      {/* 3. Secondary inner wet-ink ridge for subtle organic pigment pooling */}
      <path
        d="M286 24c-38-4-98-5-156-2-41 2-78 5-98 10 22-1 45-1 67 1-24 2-46 5-60 9 32 1 68 1 104 0-30 3-57 6-75 11 32 5 76 6 126 5 44-1 80-4 97-10 4-6 3-17-5-24z"
        opacity="0.28"
      />

      {/* 4. Dry-bristle feibai (flying white) streaks trailing past the left tip */}
      <path
        d="M44 25c-11 1-22 2-31 5 8 1 19 0 32-1 1-1 1-3-1-4zM36 44c-12 1-23 2-30 5 10 1 20 0 31-2 1-1 0-3-1-3zM48 63c-10 1-19 2-26 5 9 1 18-1 27-2 1-1 1-2-1-3z"
        opacity="0.62"
      />

      {/* 5. Natural ink-flick droplets off the dry tip and heel */}
      <circle cx="8" cy="34" r="2.2" opacity="0.58" />
      <circle cx="14" cy="58" r="1.6" opacity="0.48" />
      <circle cx="4" cy="49" r="1.2" opacity="0.42" />
      <circle cx="311" cy="24" r="1.5" opacity="0.38" />
    </svg>
  );
}
