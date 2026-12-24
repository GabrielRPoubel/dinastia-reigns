import { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  DEATH_SCENARIOS,
  DYNASTIES,
  DYNASTY_DURATION,
  PILLARS,
} from '../data/emperors.js';
import { getDynastyEventCount } from '../data/decks/index.js';
import { DYNASTY_HEIRLOOMS } from '../data/gameplaySystems.js';
import { DIPLOMACY_NATIONS, getDiplomacyStatus } from '../engine/storyDirector.js';
import { PillarIcon } from './Icons.jsx';

function toRomanSimple(num) {
  const n = Math.max(1, Math.floor(num));
  const pairs = [
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let rem = n;
  let out = '';
  for (const [val, sym] of pairs) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

export function LineageModal({
  isOpen,
  onClose,
  bestYears = 0,
  lineage = [],
  currentDynasty = DYNASTIES[0],
  dynastyYear = 1,
  seenEventIds = [],
  diplomacyLog = {},
  goldenAgeDynasties = [],
  heirloomsByDynasty = {},
}) {
  const galleryRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleScrollGallery = useCallback((direction) => {
    const el = galleryRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 260,
      behavior: 'smooth',
    });
  }, []);

  const unlockedDeathKeys = useMemo(
    () =>
      new Set(
        lineage
          .map((item) => item.deathKey)
          .filter((key) => Boolean(key && DEATH_SCENARIOS[key]))
      ),
    [lineage]
  );

  if (!isOpen) return null;

  const scenarios = Object.values(DEATH_SCENARIOS);
  const totalScenarios = scenarios.length;
  const uniqueDeathCount = unlockedDeathKeys.size;
  const activeDynasty = currentDynasty ?? DYNASTIES[0];
  const safeYear = Number.isFinite(dynastyYear) ? Math.max(1, dynastyYear) : 1;
  const cyclePct = Math.min(100, Math.max(1, (safeYear / DYNASTY_DURATION) * 100));
  const totalDynastyEvents = getDynastyEventCount(activeDynasty.id);
  const seenInDynasty = Array.isArray(seenEventIds)
    ? seenEventIds.filter((id) => typeof id === 'string' && id.startsWith(`${activeDynasty.id}_`)).length
    : 0;

  return (
    <div
      className="handscroll-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="handscroll-title"
      onClick={onClose}
    >
      <div
        className="handscroll-vessel"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="handscroll-roller handscroll-roller--left"
          aria-hidden="true"
        >
          <div className="handscroll-stitch" />
        </div>

        <div className="handscroll-body">
          <header className="handscroll-header">
            <div className="handscroll-heading-group">
              <span className="handscroll-hanzi" aria-hidden="true">
                史記
              </span>
              <div className="handscroll-title-block">
                <h2 id="handscroll-title" className="handscroll-title">
                  Anais da Dinastia
                </h2>
                <span className="handscroll-subtitle">
                  Dinastia {activeDynasty.name} · {activeDynasty.eraSubtitle}
                </span>
              </div>
            </div>

            <div className="handscroll-stats" aria-label="Resumo dos Anais">
              <div className="handscroll-stat">
                <span className="handscroll-stat-label">Maior Reinado</span>
                <strong className="handscroll-stat-value">
                  {bestYears} {bestYears === 1 ? 'ano' : 'anos'}
                </strong>
              </div>
              <div className="handscroll-stat">
                <span className="handscroll-stat-label">Soberanos</span>
                <strong className="handscroll-stat-value">{lineage.length}</strong>
              </div>
              <div className="handscroll-stat">
                <span className="handscroll-stat-label">Destinos Selados</span>
                <strong className="handscroll-stat-value">
                  {uniqueDeathCount} / {totalScenarios}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="handscroll-close"
              onClick={onClose}
              aria-label="Fechar Anais da Dinastia"
            >
              ✕
            </button>
          </header>

          {/* SECTION 1 — Ciclo das Dinastias */}
          <section className="dynasty-era-strip" aria-label="Ciclo das Dinastias">
            <div className="dynasty-era-nodes">
              {DYNASTIES.map((dynasty) => {
                const isCurrent = dynasty.id === activeDynasty.id;
                const isGolden = Array.isArray(goldenAgeDynasties) && goldenAgeDynasties.includes(dynasty.id);
                return (
                  <div
                    key={dynasty.id}
                    className={`dynasty-era-node${isCurrent ? ' is-current' : ''}${isGolden ? ' is-golden' : ''}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    title={isGolden ? `Era Dourada alcançada na Dinastia ${dynasty.name}` : undefined}
                  >
                    <span className="dynasty-era-hanzi" aria-hidden="true">
                      {dynasty.hanzi}
                    </span>
                    <span className="dynasty-era-name">
                      {dynasty.name}
                      {isGolden ? ' ★' : ''}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="dynasty-era-progress">
              <div className="dynasty-era-meta-row">
                <span className="dynasty-era-counter">
                  Ano {safeYear} / {DYNASTY_DURATION}
                </span>
                {totalDynastyEvents > 0 && (
                  <span className="dynasty-era-events">
                    Eventos · {Math.min(seenInDynasty, totalDynastyEvents)} / {totalDynastyEvents}
                  </span>
                )}
              </div>
              <div className="dynasty-era-track" aria-hidden="true">
                <div
                  className="dynasty-era-fill"
                  style={{ width: `${cyclePct}%` }}
                />
              </div>
            </div>
          </section>

          {/* SECTION 2 — Galeria dos Soberanos */}
          <section className="emperor-gallery-wrap" aria-label="Galeria dos Soberanos">
            <div className="handscroll-section-head">
              <span className="handscroll-section-kicker">
                Galeria dos Soberanos
              </span>
              {lineage.length > 0 && (
                <div className="gallery-controls">
                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow--left"
                    onClick={() => handleScrollGallery(-1)}
                    aria-label="Rolar galeria para a esquerda"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow--right"
                    onClick={() => handleScrollGallery(1)}
                    aria-label="Rolar galeria para a direita"
                  >
                    ›
                  </button>
                </div>
              )}
            </div>

            <div className="emperor-gallery" ref={galleryRef}>
              {lineage.map((entry, idx) => {
                const cause = DEATH_SCENARIOS[entry.deathKey];
                const isTransition = entry.deathKey === 'transicao_dinastica';
                const pillar = cause ? PILLARS[cause.pillar] : null;
                const chopText = cause?.sealText || (isTransition ? '換朝' : '終');
                const causeTitle = cause
                  ? cause.title
                  : entry.deathTitle || (isTransition ? 'Fim do Ciclo de 400 Anos' : 'Fim do Reinado');

                return (
                  <article
                    key={`${entry.reignNumber}-${idx}`}
                    className={`emperor-tablet${isTransition ? ' emperor-tablet--transition' : ''}`}
                  >
                    <div className="emperor-tablet-top">
                      <div className="emperor-tablet-chop" aria-hidden="true">
                        <span>{chopText}</span>
                      </div>
                      <span className="emperor-tablet-years">
                        {entry.years} {entry.years === 1 ? 'ano' : 'anos'}
                      </span>
                    </div>

                    <strong className="emperor-tablet-name">
                      {entry.name}
                      {entry.epithet && (
                        <em className="emperor-tablet-epithet">, {entry.epithet}</em>
                      )}
                    </strong>

                    <p className="emperor-tablet-meta">
                      Dinastia {entry.dynasty} · Era “{entry.eraName}”
                    </p>

                    <p className="emperor-tablet-cause">
                      {causeTitle}
                      {pillar ? ` · ${pillar.label}` : ''}
                    </p>

                    {entry.chronicleSummary && (
                      <p className="emperor-tablet-chronicle">{entry.chronicleSummary}</p>
                    )}
                  </article>
                );
              })}

              {lineage.length < 4 &&
                Array.from({ length: Math.max(lineage.length === 0 ? 3 : 4 - lineage.length, 0) }).map(
                  (_, offset) => {
                    const futureNumber = lineage.length + offset + 1;
                    return (
                      <article
                        key={`future-${futureNumber}`}
                        className="emperor-tablet emperor-tablet--future"
                        aria-hidden="true"
                      >
                        <div className="emperor-tablet-top">
                          <div className="emperor-tablet-chop emperor-tablet-chop--future">
                            <span>未錄</span>
                          </div>
                          <span className="emperor-tablet-years">
                            Reinado {toRomanSimple(futureNumber)}
                          </span>
                        </div>
                        <strong className="emperor-tablet-name">
                          Sucessor por Vir
                        </strong>
                        <p className="emperor-tablet-meta">
                          Página em Branco
                        </p>
                        <p className="emperor-tablet-cause">
                          {lineage.length === 0 && offset === 0
                            ? 'O primeiro soberano ainda escreve seu destino.'
                            : 'Aguardando inscrição nos anais imperiais.'}
                        </p>
                      </article>
                    );
                  }
                )}
            </div>
          </section>

          {/* SECTION 3 — Códice dos Destinos */}
          <section className="codex-section" aria-label="Códice dos Destinos">
            <div className="handscroll-section-head">
              <span className="handscroll-section-kicker">
                Códice dos Destinos
              </span>
              <span className="codex-counter">
                {uniqueDeathCount} de {totalScenarios} revelados
              </span>
            </div>

            <div className="codex-seals-grid">
              {scenarios.map((scenario) => {
                const isUnlocked = unlockedDeathKeys.has(scenario.key);
                const pillarMeta = PILLARS[scenario.pillar];
                const extremeHint =
                  scenario.extreme === 'low' ? 'Colapso' : 'Excesso';

                if (!isUnlocked) {
                  return (
                    <article
                      key={scenario.key}
                      className="codex-seal-card is-locked"
                      aria-label="Destino não descoberto"
                    >
                      <span className="codex-seal-unknown" aria-hidden="true">
                        ?
                      </span>
                    </article>
                  );
                }

                return (
                  <article
                    key={scenario.key}
                    className="codex-seal-card is-unlocked"
                  >
                    <div className="codex-seal-chop" aria-hidden="true">
                      <span>{scenario.sealText}</span>
                    </div>

                    <div className="codex-seal-meta">
                      <strong className="codex-seal-title">
                        {scenario.title}
                      </strong>
                      <span className="codex-seal-pillar">
                        <PillarIcon id={scenario.pillar} size={13} />
                        <span>
                          {pillarMeta?.label} · {extremeHint}
                        </span>
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* SECTION 4 — Relações Diplomáticas (邦交) */}
          <section className="diplomacy-section" aria-label="Relações Diplomáticas">
            <div className="handscroll-section-head">
              <span className="handscroll-section-kicker">
                Relações Diplomáticas
              </span>
              <span className="codex-counter">
                {Object.keys(diplomacyLog || {}).filter((k) => (diplomacyLog[k]?.encounters ?? 0) > 0).length} de {DIPLOMACY_NATIONS.length} conhecidas
              </span>
            </div>

            <div className="diplomacy-grid">
              {DIPLOMACY_NATIONS.map((nation) => {
                const entry = diplomacyLog?.[nation.id];
                const status = getDiplomacyStatus(entry);
                const known = status.code !== 'unknown';
                return (
                  <article
                    key={nation.id}
                    className={`diplomacy-card diplomacy-card--${status.code}`}
                  >
                    <span className="diplomacy-chop" aria-hidden="true">
                      {known ? nation.hanzi : '?'}
                    </span>
                    <div className="diplomacy-meta">
                      <strong className="diplomacy-name">{nation.label}</strong>
                      <span className="diplomacy-status">
                        {status.label}
                        {known ? ` · ${entry.encounters}` : ''}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {(() => {
            const heldIds = Array.isArray(heirloomsByDynasty?.[activeDynasty.id])
              ? heirloomsByDynasty[activeDynasty.id]
              : [];
            if (heldIds.length === 0) return null;
            return (
              <section className="heirlooms-section" aria-label="Tesouro da Linhagem">
                <div className="handscroll-section-head">
                  <span className="handscroll-section-kicker">
                    Tesouro da Linhagem · {activeDynasty.name}
                  </span>
                </div>
                <div className="heirlooms-grid">
                  {heldIds.map((hid) => {
                    const item = DYNASTY_HEIRLOOMS[hid];
                    if (!item) return null;
                    return (
                      <article key={hid} className="heirloom-card">
                        <span className="heirloom-chop" aria-hidden="true">{item.hanzi}</span>
                        <div className="heirloom-meta">
                          <strong>{item.title}</strong>
                          <span>{item.description}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })()}
        </div>

        <div
          className="handscroll-roller handscroll-roller--right"
          aria-hidden="true"
        >
          <div className="handscroll-stitch" />
        </div>
      </div>
    </div>
  );
}

export default LineageModal;
