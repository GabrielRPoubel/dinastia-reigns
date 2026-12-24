import { useCallback, useEffect, useRef, useState } from 'react';
import { CHARACTERS } from '../data/cards.js';
import { RELICS } from '../data/gameplaySystems.js';
import { CharacterPortrait } from './CharacterPortrait.jsx';
import { BrushArrow, BrushStrokeBg } from './Icons.jsx';

const COMMIT_THRESHOLD = 95;
const MOBILE_COMMIT_THRESHOLD = 64;
const FLICK_MIN_OFFSET = 36;
const FLICK_MIN_VELOCITY = 0.45; // px/ms
const PREVIEW_THRESHOLD = 22;
const MAX_DRAG = 210;
const MAX_TILT_DEG = 5;
const LEAN_X = 24;
const LEAN_DEG = 4;
const REST_TILT = { rx: 0, ry: 0, sx: 50, sy: 48, active: false };

function getCommitThreshold(pointerType = null) {
  if (pointerType === 'touch') {
    return MOBILE_COMMIT_THRESHOLD;
  }
  if (typeof window !== 'undefined' && window.innerWidth <= 980) {
    return MOBILE_COMMIT_THRESHOLD;
  }
  return COMMIT_THRESHOLD;
}

export function SwipeCard({
  card,
  dynastyId = 'han',
  advisorMood = 'neutro',
  dragonSealUsed = false,
  onInvokeDragonSeal = null,
  activeTrial = null,
  relics = [],
  activeRelicBuffs = null,
  onInvokeRelic = null,
  isFogged = false,
  showExactEffects = false,
  activeConspiracy = null,
  heirWhisper = null,
  onChoose,
  onPreviewChange,
  onHoverSound,
}) {
  const character = CHARACTERS[card.characterId] || CHARACTERS.chanceler;
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTouchDrag, setIsTouchDrag] = useState(false);
  const [exitDirection, setExitDirection] = useState(null);
  const [exitOrigin, setExitOrigin] = useState({ x: 0, y: 0, rot: 0 });
  const [hoveredSide, setHoveredSide] = useState(null);
  const [tilt, setTilt] = useState(REST_TILT);

  const startXRef = useRef(0);
  const activePointerIdRef = useRef(null);
  const activePointerTypeRef = useRef(null);
  const dragStartTimeRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const lastVelocityRef = useRef(0);
  const isAnimatingOutRef = useRef(false);
  const exitTimerRef = useRef(null);
  const lastPreviewRef = useRef(null);
  const lastHoverSoundSideRef = useRef(null);

  const emitPreview = useCallback(
    (side) => {
      if (lastPreviewRef.current === side) return;
      lastPreviewRef.current = side;
      onPreviewChange?.(side);
    },
    [onPreviewChange]
  );

  // Clean up any pending exit timer on unmount
  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Derived active direction for decree ribbon, stamp ghost & pillar dot preview
  const dragDirection =
    dragOffset <= -PREVIEW_THRESHOLD
      ? 'left'
      : dragOffset >= PREVIEW_THRESHOLD
        ? 'right'
        : null;

  const activePreview = exitDirection ? null : dragDirection || hoveredSide;

  const handleFlankEnter = useCallback(
    (side) => {
      if (isAnimatingOutRef.current) return;
      setTilt(REST_TILT);
      setHoveredSide(side);
      emitPreview(side);
      if (lastHoverSoundSideRef.current !== side) {
        lastHoverSoundSideRef.current = side;
        onHoverSound?.();
      }
    },
    [emitPreview, onHoverSound]
  );

  const handleFlankLeave = useCallback(() => {
    lastHoverSoundSideRef.current = null;
    setHoveredSide(null);
    if (!isDragging) {
      emitPreview(null);
    }
  }, [emitPreview, isDragging]);

  const triggerChoice = useCallback(
    (direction, dragOverride = null, isTouchCommit = false) => {
      if (isAnimatingOutRef.current) return;
      isAnimatingOutRef.current = true;
      lastHoverSoundSideRef.current = null;

      if (isTouchCommit) {
        try {
          navigator.vibrate?.(10);
        } catch {
          // Ignore unsupported or blocked haptic APIs
        }
      }

      let originX = 0;
      let originY = 0;
      let originRot = 0;
      if (typeof dragOverride === 'number') {
        originX = Math.max(-MAX_DRAG, Math.min(MAX_DRAG, dragOverride));
        originY = -4 + Math.abs(originX) * 0.04;
        originRot = originX * 0.055;
      } else if (hoveredSide === 'left') {
        originX = -LEAN_X;
        originY = 2;
        originRot = -LEAN_DEG;
      } else if (hoveredSide === 'right') {
        originX = LEAN_X;
        originY = 2;
        originRot = LEAN_DEG;
      }

      setExitOrigin({ x: originX, y: originY, rot: originRot });
      setHoveredSide(null);
      setTilt(REST_TILT);
      setExitDirection(direction);
      emitPreview(null);

      window.dispatchEvent(
        new CustomEvent('sumie:ink-burst', {
          detail: {
            direction,
            x: window.innerWidth * 0.5,
            y: window.innerHeight * 0.52,
          },
        })
      );

      exitTimerRef.current = window.setTimeout(() => {
        onChoose(direction);
      }, 660);
    },
    [emitPreview, hoveredSide, onChoose]
  );

  // Keyboard shortcuts (ArrowLeft / A, ArrowRight / D)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat || isAnimatingOutRef.current) return;
      const target = event.target;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
        event.preventDefault();
        triggerChoice('left');
      } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
        event.preventDefault();
        triggerChoice('right');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerChoice]);

  const handlePointerDown = useCallback((event) => {
    if (isAnimatingOutRef.current) return;
    if (event.button !== undefined && event.button !== 0) return;

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const pointerType = event.pointerType || 'mouse';
    activePointerIdRef.current = event.pointerId;
    activePointerTypeRef.current = pointerType;
    startXRef.current = event.clientX;
    dragStartTimeRef.current = now;
    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = now;
    lastVelocityRef.current = 0;
    setTilt(REST_TILT);
    setHoveredSide(null);
    lastHoverSoundSideRef.current = null;
    setIsTouchDrag(pointerType === 'touch');
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const handlePointerMove = useCallback(
    (event) => {
      if (isAnimatingOutRef.current) return;

      if (isDragging && activePointerIdRef.current === event.pointerId) {
        const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
        const dt = now - lastPointerTimeRef.current;
        if (dt > 0) {
          lastVelocityRef.current = (event.clientX - lastPointerXRef.current) / dt;
          lastPointerXRef.current = event.clientX;
          lastPointerTimeRef.current = now;
        }
        const dx = event.clientX - startXRef.current;
        const clamped = Math.max(-MAX_DRAG, Math.min(MAX_DRAG, dx));
        setDragOffset(clamped);

        const nextPreview =
          clamped <= -PREVIEW_THRESHOLD
            ? 'left'
            : clamped >= PREVIEW_THRESHOLD
              ? 'right'
              : null;
        if (nextPreview && lastHoverSoundSideRef.current !== nextPreview) {
          lastHoverSoundSideRef.current = nextPreview;
          onHoverSound?.();
        } else if (!nextPreview) {
          lastHoverSoundSideRef.current = null;
        }
        emitPreview(nextPreview);
        return;
      }

      // Subtle tactile 3D tilt + dynamic specular sheen following cursor on the card
      if (!isDragging && !hoveredSide && event.pointerType !== 'touch') {
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        const px = nx - 0.5;
        const py = ny - 0.5;
        const ry = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, px * MAX_TILT_DEG * 2));
        const rx = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, -py * MAX_TILT_DEG * 2));
        setTilt({ rx, ry, sx: nx * 100, sy: ny * 100, active: true });
      }
    },
    [emitPreview, hoveredSide, isDragging, onHoverSound]
  );

  const handlePointerLeave = useCallback(() => {
    if (!isDragging) {
      setTilt(REST_TILT);
    }
  }, [isDragging]);

  const handlePointerUp = useCallback(
    (event) => {
      if (!isDragging || activePointerIdRef.current !== event.pointerId) return;
      const pointerType = event.pointerType || activePointerTypeRef.current;
      const isTouch = pointerType === 'touch';
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const dx = event.clientX - startXRef.current;
      const totalDt = Math.max(1, now - dragStartTimeRef.current);
      const overallVelocity = dx / totalDt;
      const timeSinceLastMove = now - lastPointerTimeRef.current;
      const effectiveVelocity =
        timeSinceLastMove <= 80 && Math.abs(lastVelocityRef.current) > 0
          ? lastVelocityRef.current
          : overallVelocity;
      const isTouchFlick =
        isTouch &&
        Math.abs(dx) >= FLICK_MIN_OFFSET &&
        Math.abs(effectiveVelocity) >= FLICK_MIN_VELOCITY &&
        Math.sign(effectiveVelocity) === Math.sign(dx);

      activePointerIdRef.current = null;
      activePointerTypeRef.current = null;
      lastVelocityRef.current = 0;
      lastHoverSoundSideRef.current = null;
      setIsTouchDrag(false);
      setIsDragging(false);

      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture was already released
      }

      const threshold = getCommitThreshold(pointerType);
      if (dx <= -threshold || (isTouchFlick && dx < 0)) {
        triggerChoice('left', dx, isTouch);
      } else if (dx >= threshold || (isTouchFlick && dx > 0)) {
        triggerChoice('right', dx, isTouch);
      } else {
        setDragOffset(0);
        emitPreview(null);
      }
    },
    [emitPreview, isDragging, triggerChoice]
  );

  const handlePointerCancel = useCallback(() => {
    activePointerIdRef.current = null;
    activePointerTypeRef.current = null;
    lastVelocityRef.current = 0;
    lastHoverSoundSideRef.current = null;
    setIsTouchDrag(false);
    setIsDragging(false);
    setDragOffset(0);
    setTilt(REST_TILT);
    emitPreview(null);
  }, [emitPreview]);

  // Unified transform & tactile sheen/lift properties across all interactive states
  const commitThreshold = getCommitThreshold(isTouchDrag ? 'touch' : null);
  let visualX = 0;
  let visualY = 0;
  let visualRotateZ = 0;
  let visualRotateX = 0;
  let visualRotateY = 0;
  let sheenX = 50;
  let sheenY = 48;
  let lift = 0;

  if (exitDirection === 'left') {
    sheenX = 12;
    sheenY = 30;
    lift = 1;
  } else if (exitDirection === 'right') {
    sheenX = 88;
    sheenY = 30;
    lift = 1;
  } else if (isDragging) {
    const dragNorm = dragOffset / MAX_DRAG;
    const dragProgress = Math.min(1, Math.abs(dragOffset) / commitThreshold);
    visualX = dragOffset;
    visualY = -4 + Math.abs(dragOffset) * 0.04;
    visualRotateZ = dragOffset * 0.055;
    visualRotateY = dragNorm * 7;
    sheenX = Math.max(0, Math.min(100, 50 + dragNorm * 46));
    sheenY = Math.max(0, Math.min(100, 44 - Math.abs(dragNorm) * 18));
    lift = Math.min(1, 0.52 + dragProgress * 0.48);
  } else if (hoveredSide === 'left') {
    visualX = -LEAN_X;
    visualY = 2;
    visualRotateZ = -LEAN_DEG;
    visualRotateY = -3;
    sheenX = 24;
    sheenY = 36;
    lift = 0.56;
  } else if (hoveredSide === 'right') {
    visualX = LEAN_X;
    visualY = 2;
    visualRotateZ = LEAN_DEG;
    visualRotateY = 3;
    sheenX = 76;
    sheenY = 36;
    lift = 0.56;
  } else {
    visualRotateX = tilt.rx;
    visualRotateY = tilt.ry;
    sheenX = tilt.sx;
    sheenY = tilt.sy;
    if (tilt.active) {
      const tiltMagnitude = Math.min(1, Math.hypot(tilt.rx, tilt.ry) / MAX_TILT_DEG);
      lift = 0.24 + tiltMagnitude * 0.24;
    }
  }

  const commitProgress = dragDirection
    ? Math.min(
        1,
        (Math.abs(dragOffset) - PREVIEW_THRESHOLD) /
          Math.max(1, commitThreshold - PREVIEW_THRESHOLD)
      )
    : hoveredSide
      ? 0.85
      : 0;

  const ribbonOpacity = dragDirection ? Math.min(1, 0.28 + commitProgress * 0.72) : 0;
  const stampOpacity = activePreview ? Math.min(0.88, 0.16 + commitProgress * 0.72) : 0;
  const stampScale = activePreview ? 0.82 + commitProgress * 0.24 : 0.78;

  const cardClasses = [
    'swipe-card',
    exitDirection ? '' : 'card-enter',
    isDragging ? 'is-dragging' : '',
    exitDirection ? `is-exiting is-exiting--${exitDirection}` : '',
    !isDragging && !exitDirection && hoveredSide === 'left' ? 'is-leaning-left' : '',
    !isDragging && !exitDirection && hoveredSide === 'right' ? 'is-leaning-right' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const promptText = card.prompt || '';
  const firstChar = promptText.slice(0, 1);
  const restPrompt = promptText.slice(1);
  const formatEffectsHint = (effects) => {
    if (!effects || typeof effects !== 'object') return '';
    const LABELS = { ceu: 'Céu', povo: 'Povo', exercito: 'Exército', tesouro: 'Tesouro' };
    return Object.entries(effects)
      .filter(([, v]) => Number.isFinite(v) && v !== 0)
      .map(([k, v]) => `${v > 0 ? '+' : ''}${v} ${LABELS[k] || k}`)
      .join(' · ');
  };
  const showBuffBadge =
    Boolean(activeRelicBuffs?.amnestyNext) ||
    Boolean(activeRelicBuffs?.silkShieldNext) ||
    (activeRelicBuffs?.starMapTurns ?? 0) > 0;

  return (
    <div className="audience-stage">
      {card.isTrialCard && activeTrial && (
        <div className="trial-progress-banner" role="status" aria-live="polite">
          <div className="trial-progress-head">
            <span className="trial-progress-title">
              <span className="trial-progress-hanzi" aria-hidden="true">
                {card.trialHanzi || '試'}
              </span>
              {card.trialTitle || 'Provação de Era'}
            </span>
            <span className="trial-progress-stage">
              Etapa {(card.stageIndex ?? 0) + 1}/{card.totalStages ?? 4} · {activeTrial.progress}%
            </span>
          </div>
          <div className="trial-progress-track">
            <div
              className="trial-progress-fill"
              style={{ width: `${Math.max(4, Math.min(100, activeTrial.progress))}%` }}
            />
          </div>
        </div>
      )}

      {card.isEncounterCard && (
        <div className="trial-progress-banner trial-progress-banner--encounter" role="status" aria-live="polite">
          <div className="trial-progress-head">
            <span className="trial-progress-title">
              <span className="trial-progress-hanzi" aria-hidden="true">
                {card.encounterHanzi || '戰'}
              </span>
              {card.encounterTitle || 'Confronto Tático'}
            </span>
            <span className="trial-progress-stage">
              Etapa {(card.stageIndex ?? 0) + 1}/{card.totalStages ?? 2}
            </span>
          </div>
        </div>
      )}

      {(isFogged || activeConspiracy) && (
        <div className="intrigue-status-strip" role="status">
          {activeConspiracy && (
            <span className="intrigue-chip intrigue-chip--conspiracy">
              謀 Conspiração em {activeConspiracy.turnsLeft}t
            </span>
          )}
          {isFogged && (
            <span className="intrigue-chip intrigue-chip--fog">
              ? Efeitos sob névoa
            </span>
          )}
        </div>
      )}

      {/* Imperial unfurling petition scroll (奏摺) */}
      <div className="prompt-scroll">
        <div className="petition-scroll-vessel">
          <div className="petition-roller petition-roller--left" aria-hidden="true" />
          <div className="petition-parchment">
            {card.eventTitle && (
              <div className="event-chronicle-tag" aria-label={`Evento: ${card.eventTitle}`}>
                <span className="event-chronicle-ornament" aria-hidden="true">✦</span>
                <span>{card.eventTitle}</span>
              </div>
            )}
            <span className="petition-watermark" aria-hidden="true">
              {character.hanzi}
            </span>
            <div className="prompt-manuscript">
              <span className="prompt-quote prompt-quote--open" aria-hidden="true">
                「
              </span>
              <p className="prompt-text">
                {firstChar && <span className="prompt-dropcap">{firstChar}</span>}
                {restPrompt}
              </p>
              <span className="prompt-quote prompt-quote--close" aria-hidden="true">
                」
              </span>
            </div>
            {heirWhisper && (
              <p className="heir-whisper-line" aria-label="Sussurro da corte">
                {heirWhisper}
              </p>
            )}
          </div>
          <div className="petition-roller petition-roller--right" aria-hidden="true" />
        </div>
      </div>

      {/* Grand central Gongbi portrait card */}
      <div className="card-center-column">
        <div className={`card-stack${exitDirection ? ' is-wind-exiting' : ''}`}>
          <div className="card-back card-back--2" aria-hidden="true" />
          <div className="card-back card-back--1" aria-hidden="true" />

          {exitDirection && (
            <div
              className={`wind-gust-layer wind-gust-layer--${exitDirection}`}
              aria-hidden="true"
            >
              <svg
                className="wind-gust-svg"
                viewBox="0 0 560 420"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  className="wind-ribbon wind-ribbon--1"
                  d="M28 214 C132 198, 240 226, 360 202 C438 186, 494 196, 546 184"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  className="wind-ribbon wind-ribbon--2"
                  d="M16 258 C130 272, 248 242, 372 254 C446 262, 498 246, 548 238"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  className="wind-ribbon wind-ribbon--3"
                  d="M68 172 C178 164, 278 182, 392 162 C452 152, 502 156, 542 146"
                  stroke="currentColor"
                  strokeWidth="1.0"
                  strokeLinecap="round"
                />
              </svg>
              <span className="wind-mote wind-mote--1" />
              <span className="wind-mote wind-mote--2" />
              <span className="wind-mote wind-mote--3" />
              <span className="wind-mote wind-mote--4" />
              <span className="wind-mote wind-mote--5" />
            </div>
          )}

          <article
            className={cardClasses}
            style={{
              '--sheen-x': `${sheenX.toFixed(1)}%`,
              '--sheen-y': `${sheenY.toFixed(1)}%`,
              '--lift': lift.toFixed(3),
              ...(exitDirection
                ? {
                    '--exit-x': `${exitOrigin.x.toFixed(1)}px`,
                    '--exit-y': `${exitOrigin.y.toFixed(1)}px`,
                    '--exit-rot': `${exitOrigin.rot.toFixed(2)}deg`,
                  }
                : {
                    transform: `perspective(950px) translate3d(${visualX}px, ${visualY}px, 0) rotate(${visualRotateZ}deg) rotateX(${visualRotateX}deg) rotateY(${visualRotateY}deg)`,
                  }),
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            aria-live="polite"
          >
            {/* Artisanal calligraphic decree ribbon (drag only so plaque hover avoids duplicate text) */}
            <div
              className={`decree-ribbon ${
                dragDirection === 'left'
                  ? 'decree-ribbon--left is-visible'
                  : dragDirection === 'right'
                    ? 'decree-ribbon--right is-visible'
                    : ''
              }`}
              style={{ opacity: dragDirection ? ribbonOpacity : 0 }}
              aria-hidden="true"
            >
              <span className="decree-ribbon-text">
                {dragDirection === 'left'
                  ? card.left.label
                  : dragDirection === 'right'
                    ? card.right.label
                    : ''}
              </span>
            </div>

            {/* Ghost vermilion/jade seal stamp previewing commit */}
            <div
              className={`decree-stamp-ghost ${
                activePreview === 'left'
                  ? 'decree-stamp-ghost--left'
                  : activePreview === 'right'
                    ? 'decree-stamp-ghost--right'
                    : ''
              }`}
              style={{
                opacity: activePreview ? stampOpacity : 0,
                scale: stampScale.toFixed(3),
              }}
              aria-hidden="true"
            >
              {activePreview === 'left' ? '否' : activePreview === 'right' ? '允' : ''}
            </div>

            <div className="card-body">
              <CharacterPortrait character={character} dynastyId={dynastyId} />

              <div className="character-meta">
                <span className="character-role">
                  {character.role}
                  {advisorMood !== 'neutro' && (
                    <span
                      className={`advisor-mood-dot advisor-mood-dot--${advisorMood}`}
                      title={advisorMood === 'leal' ? 'Conselheiro leal' : 'Conselheiro ressentido'}
                      aria-label={advisorMood === 'leal' ? 'Conselheiro leal' : 'Conselheiro ressentido'}
                    />
                  )}
                </span>
                <h2 className="character-name">{character.name}</h2>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Sumi-e dry-brushstroke option buttons placed cleanly below the card */}
      <div className="choice-row-below">
        <button
          type="button"
          className={`choice-plaque choice-plaque--left ${
            activePreview === 'left' ? 'is-active' : ''
          }`}
          onMouseEnter={() => handleFlankEnter('left')}
          onMouseLeave={handleFlankLeave}
          onFocus={() => handleFlankEnter('left')}
          onBlur={handleFlankLeave}
          onClick={() => triggerChoice('left')}
        >
          <BrushStrokeBg direction="left" className="plaque-brush-bg" />
          <span className="plaque-brush-content">
            <BrushArrow direction="left" size={16} className="plaque-brush-arrow" />
            <span className="plaque-label-wrap">
              <span className="plaque-label">{card.left.label}</span>
              {showExactEffects && (
                <span className="plaque-exact-hint">{formatEffectsHint(card.left.effects)}</span>
              )}
              {isFogged && !showExactEffects && (
                <span className="plaque-exact-hint plaque-exact-hint--fog">? efeito oculto</span>
              )}
            </span>
          </span>
        </button>

        <button
          type="button"
          className={`choice-plaque choice-plaque--right ${
            activePreview === 'right' ? 'is-active' : ''
          }`}
          onMouseEnter={() => handleFlankEnter('right')}
          onMouseLeave={handleFlankLeave}
          onFocus={() => handleFlankEnter('right')}
          onBlur={handleFlankLeave}
          onClick={() => triggerChoice('right')}
        >
          <BrushStrokeBg direction="right" className="plaque-brush-bg" />
          <span className="plaque-brush-content">
            <span className="plaque-label-wrap">
              <span className="plaque-label">{card.right.label}</span>
              {showExactEffects && (
                <span className="plaque-exact-hint">{formatEffectsHint(card.right.effects)}</span>
              )}
              {isFogged && !showExactEffects && (
                <span className="plaque-exact-hint plaque-exact-hint--fog">? efeito oculto</span>
              )}
            </span>
            <BrushArrow direction="right" size={16} className="plaque-brush-arrow" />
          </span>
        </button>
      </div>

      <div className="seal-actions-row">
        {typeof onInvokeDragonSeal === 'function' && (
          <button
            type="button"
            className={`dragon-seal-btn${dragonSealUsed ? ' is-used' : ''}`}
            disabled={dragonSealUsed}
            onClick={onInvokeDragonSeal}
            title={
              dragonSealUsed
                ? 'Selo do Dragão já usado neste reinado'
                : 'Selo do Dragão: acalma o pilar mais crítico e adia esta audiência (1× por reinado)'
            }
            aria-label={
              dragonSealUsed
                ? 'Selo do Dragão já utilizado neste reinado'
                : 'Invocar Selo do Dragão'
            }
          >
            <span className="dragon-seal-chop" aria-hidden="true">龍</span>
            <span className="dragon-seal-label">
              {dragonSealUsed ? 'Selo Usado' : 'Selo do Dragão'}
            </span>
          </button>
        )}

        {Array.isArray(relics) &&
          relics.map((relicId) => {
            const relic = RELICS[relicId];
            if (!relic) return null;
            return (
              <button
                key={relic.id}
                type="button"
                className="relic-seal-btn"
                onClick={() => onInvokeRelic?.(relic.id)}
                title={`${relic.title}: ${relic.description}`}
                aria-label={`Ativar relíquia ${relic.title}`}
              >
                <span className="relic-seal-chop" aria-hidden="true">{relic.hanzi}</span>
                <span className="relic-seal-label">{relic.shortLabel}</span>
              </button>
            );
          })}
      </div>

      {showBuffBadge && (
        <div className="active-relic-buffs" role="status">
          {activeRelicBuffs?.amnestyNext && <span>赦 Anistia ativa</span>}
          {activeRelicBuffs?.silkShieldNext && <span>帛 Escudo da Seda ativo</span>}
          {(activeRelicBuffs?.starMapTurns ?? 0) > 0 && (
            <span>星 Visão Estelar ({activeRelicBuffs.starMapTurns}t)</span>
          )}
        </div>
      )}
    </div>
  );
}
