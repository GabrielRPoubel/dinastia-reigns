import {
  DYNASTIES,
  getDynastyByIndex,
} from '../data/emperors.js';
import { ScrollFlourish, ScrollIcon } from './Icons.jsx';

export function TitleScreen({
  totalReigns = 0,
  selectedDynastyIndex = 0,
  unlockedDynastyIds = [DYNASTIES[0].id],
  hasSavedReign = false,
  onSelectDynasty,
  onStart,
  onNewReign,
  onOpenLineage,
}) {
  const active = getDynastyByIndex(selectedDynastyIndex);
  const unlockedSet = new Set(
    Array.isArray(unlockedDynastyIds) && unlockedDynastyIds.length > 0
      ? unlockedDynastyIds
      : [DYNASTIES[0].id]
  );
  unlockedSet.add(DYNASTIES[0].id);

  return (
    <section className="title-stage" aria-labelledby="title-heading">
      <div className="title-mark-wrap" aria-hidden="true">
        <div className="title-hanzi">天命</div>
        <div className="title-chop-seal">
          <span>御璽</span>
        </div>
      </div>

      <h1 id="title-heading" className="title-heading">
        MANDATO DOS CÉUS
      </h1>

      <ScrollFlourish className="title-flourish" />

      <div
        className="dynasty-seal-picker"
        role="radiogroup"
        aria-label="Escolher Dinastia"
      >
        {DYNASTIES.map((dynasty, idx) => {
          const isUnlocked = unlockedSet.has(dynasty.id);
          const isSelected = dynasty.id === active.id;
          return (
            <button
              key={dynasty.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-disabled={!isUnlocked}
              disabled={!isUnlocked}
              className={`dynasty-seal-btn${isSelected ? ' is-selected' : ''}${
                !isUnlocked ? ' is-locked' : ''
              }`}
              style={
                dynasty.swatch
                  ? {
                      '--seal-paper': dynasty.swatch.paper,
                      '--seal-accent': dynasty.swatch.accent,
                      '--seal-secondary': dynasty.swatch.secondary,
                    }
                  : undefined
              }
              title={
                !isUnlocked
                  ? `Alcance a Dinastia ${dynasty.name} no jogo para desbloquear`
                  : `Dinastia ${dynasty.name}`
              }
              onClick={() => {
                if (isUnlocked) {
                  onSelectDynasty?.(idx);
                }
              }}
            >
              {!isUnlocked && (
                <span className="dynasty-seal-lock" aria-hidden="true">
                  封
                </span>
              )}
              <span className="dynasty-seal-hanzi" aria-hidden="true">
                {dynasty.hanzi}
              </span>
              <span className="dynasty-seal-name">{dynasty.name}</span>
            </button>
          );
        })}
      </div>

      <p className="dynasty-seal-subtitle">
        Dinastia {active.name} · {active.eraSubtitle}
      </p>

      <button type="button" className="seal-cta" onClick={onStart}>
        {hasSavedReign ? 'Retomar Reinado' : 'Assumir o Trono'}
      </button>

      {hasSavedReign && onNewReign && (
        <button
          type="button"
          className="ink-link title-new-reign-link"
          onClick={onNewReign}
        >
          <span>Novo Reinado</span>
        </button>
      )}

      {totalReigns > 0 && (
        <footer className="title-record">
          <button
            type="button"
            className="ink-link"
            onClick={onOpenLineage}
          >
            <ScrollIcon size={15} />
            <span>Anais da Dinastia</span>
          </button>
        </footer>
      )}
    </section>
  );
}

export default TitleScreen;
