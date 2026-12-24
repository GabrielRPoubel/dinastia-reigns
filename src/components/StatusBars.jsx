import { PILLAR_LIST, PILLARS } from '../data/emperors.js';
import { EnsoRing, PillarIcon } from './Icons.jsx';

export function StatusBars({
  stats,
  previewIndicators = null,
  lastDelta = null,
  pulseKey = 0,
  crises = [],
  isFogged = false,
}) {
  const activeCrises = Array.isArray(crises) ? crises : [];

  return (
    <header className="status-bar" aria-label="Pilares do Império">
      {PILLAR_LIST.map((id) => {
        const meta = PILLARS[id];
        const rawValue = stats?.[id] ?? 50;
        const value = Math.max(0, Math.min(100, rawValue));
        const indicator = previewIndicators?.[id] ?? 'none';
        const delta = lastDelta?.[id] ?? 0;
        const crisis = activeCrises.find((c) => c.pillar === id) || null;
        const isCritical = Boolean(crisis);
        const isDanger = isCritical || value <= 15 || value >= 85;
        const deltaClass = delta > 0 ? 'delta-up' : delta < 0 ? 'delta-down' : '';
        const itemClasses = [
          'pillar-item',
          isDanger ? 'is-danger' : '',
          isCritical ? 'is-critical' : '',
          isCritical ? `is-critical--${crisis.side}` : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div
            key={id}
            className={itemClasses}
            style={
              isCritical && typeof crisis.severity === 'number'
                ? { '--crisis-severity': crisis.severity.toFixed(2) }
                : undefined
            }
          >
            {isDanger && (
              <span
                className={`pillar-danger-aura ${isCritical ? 'is-critical' : ''}`}
                aria-hidden="true"
              />
            )}

            {/* Floating impact dot when hovering or dragging a choice */}
            <div className="pillar-dot-slot" aria-hidden="true">
              {isFogged && (indicator === 'small' || indicator === 'large') ? (
                <span className="pillar-dot pillar-dot--fog">?</span>
              ) : (
                (indicator === 'small' || indicator === 'large') && (
                  <span className={`pillar-dot pillar-dot--${indicator}`} />
                )
              )}
            </div>

            {/* Vertical fill silhouette framed by brushed Enso ring */}
            <div
              key={`${id}-${pulseKey}`}
              className={`pillar-icon-wrap ${deltaClass}`}
              role="meter"
              aria-label={meta.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={value}
            >
              <EnsoRing className="pillar-enso-ring" size={82} />
              <div className="pillar-icon-bg">
                <PillarIcon id={id} size={48} />
              </div>
              <div
                className="pillar-icon-fill"
                style={{
                  clipPath: `inset(${100 - value}% 0 0 0)`,
                }}
              >
                <PillarIcon id={id} size={48} />
              </div>
              {isCritical && (
                <span className="pillar-crisis-hanzi" aria-hidden="true">
                  {crisis.side === 'low' ? '危' : '溢'}
                </span>
              )}
              {delta !== 0 && (
                <span
                  key={`${id}-${pulseKey}`}
                  className={`pillar-delta-mark ${delta > 0 ? 'pillar-delta-mark--up is-up' : 'pillar-delta-mark--down is-down'}`}
                  aria-hidden="true"
                >
                  {delta > 0 ? '+' : '−'}
                </span>
              )}
            </div>

            <div className="pillar-label-stack">
              <span className="pillar-hanzi" aria-hidden="true">
                {meta.hanzi}
              </span>
              <span className="pillar-label">{meta.label}</span>
            </div>
          </div>
        );
      })}
    </header>
  );
}
