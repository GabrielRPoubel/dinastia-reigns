export function InkFilters() {
  return (
    <svg
      className="ink-filters-svg"
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
    >
      <defs>
        {/* Vermilion & dynasty carved stone chop seal bleed into handmade cotton Xuan paper */}
        <filter
          id="ink-bleed-seal"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.068 0.088"
            numOctaves="3"
            seed="17"
            result="sealNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="sealNoise"
            scale="1.85"
            xChannelSelector="R"
            yChannelSelector="G"
            result="carvedEdge"
          />
          <feGaussianBlur in="carvedEdge" stdDeviation="0.22" result="softInk" />
          <feMerge>
            <feMergeNode in="softInk" />
            <feMergeNode in="carvedEdge" />
          </feMerge>
        </filter>

        {/* Subtle dry-brush irregularity for sumi ink strokes and Enso rings */}
        <filter
          id="brush-rough"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.048 0.064"
            numOctaves="2"
            seed="9"
            result="brushNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="brushNoise"
            scale="1.45"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Tactile Xuan rice-paper micro-fiber surface tooth */}
        <filter
          id="paper-tooth"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65 0.32"
            numOctaves="3"
            seed="4"
            stitchTiles="stitch"
            result="paperFibers"
          />
          <feDiffuseLighting
            in="paperFibers"
            lightingColor="#fbf6ea"
            surfaceScale="0.85"
            result="paperRelief"
          >
            <feDistantLight azimuth="48" elevation="64" />
          </feDiffuseLighting>
          <feBlend in="SourceGraphic" in2="paperRelief" mode="multiply" />
        </filter>

        {/* Soft organic ink-wash edge feathering for crisis atmospheric overlays */}
        <filter
          id="ink-wash-feather"
          x="-15%"
          y="-15%"
          width="130%"
          height="130%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.032 0.045"
            numOctaves="2"
            seed="23"
            result="washNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="washNoise"
            scale="3.2"
            xChannelSelector="R"
            yChannelSelector="G"
            result="washEdge"
          />
          <feGaussianBlur in="washEdge" stdDeviation="0.55" />
        </filter>
      </defs>
    </svg>
  );
}

export default InkFilters;
