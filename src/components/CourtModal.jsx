import { useEffect } from 'react';
import { CHARACTERS } from '../data/cards.js';
import { COURT_AUDIENCE_ACTIONS } from '../data/gameplaySystems.js';
import { getAdvisorMood } from '../engine/storyDirector.js';

const MOOD_LABELS = {
  devotado: 'Devoto',
  favoravel: 'Favorável',
  neutro: 'Neutro',
  descontente: 'Descontente',
  hostil: 'Hostil',
};

const ADVISOR_IDS = Object.keys(CHARACTERS);

export function CourtModal({
  isOpen,
  onClose,
  courtLoyalty = {},
  audienceCooldown = 0,
  activeConspiracy = null,
  onAudienceAction,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canAct = audienceCooldown <= 0;

  return (
    <div
      className="handscroll-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="court-modal-title"
      onClick={onClose}
    >
      <div
        className="court-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="court-modal-header">
          <div>
            <p className="court-modal-kicker">Audiência Privada · 内廷</p>
            <h2 id="court-modal-title" className="court-modal-title">
              Conselho Imperial
            </h2>
          </div>
          <div className="court-modal-header-right">
            <span className={`court-cooldown-pill${canAct ? ' is-ready' : ''}`}>
              {canAct ? 'Audiência disponível' : `Próxima em ${audienceCooldown}t`}
            </span>
            <button
              type="button"
              className="handscroll-close"
              onClick={onClose}
              aria-label="Fechar Conselho Imperial"
            >
              ×
            </button>
          </div>
        </header>

        {activeConspiracy && (
          <div className="court-conspiracy-banner" role="status">
            <strong>Conspiração ativa:</strong>{' '}
            {CHARACTERS[activeConspiracy.advisorId]?.name || 'Um conselheiro'} prepara um golpe em{' '}
            <strong>{activeConspiracy.turnsLeft}</strong>{' '}
            {activeConspiracy.turnsLeft === 1 ? 'turno' : 'turnos'}.
          </div>
        )}

        <div className="court-advisor-grid">
          {ADVISOR_IDS.map((id) => {
            const advisor = CHARACTERS[id];
            const loyalty = courtLoyalty?.[id] ?? 0;
            const mood = getAdvisorMood(loyalty);
            const isConspirator = activeConspiracy?.advisorId === id;
            const pct = Math.round(((loyalty + 3) / 6) * 100);
            const canFavor = canAct && loyalty >= (COURT_AUDIENCE_ACTIONS.favor.requiresLoyalty ?? 2);

            return (
              <article
                key={id}
                className={`court-advisor-card${isConspirator ? ' is-conspirator' : ''}${loyalty >= 2 ? ' is-loyal' : ''}`}
              >
                <div className="court-advisor-head">
                  <span className="court-advisor-hanzi" aria-hidden="true">
                    {advisor.hanzi}
                  </span>
                  <div className="court-advisor-meta">
                    <strong className="court-advisor-name">{advisor.name}</strong>
                    <span className="court-advisor-role">{advisor.role}</span>
                  </div>
                  <span className={`court-mood-tag court-mood-tag--${mood}`}>
                    {MOOD_LABELS[mood] || 'Neutro'}
                  </span>
                </div>

                <div className="court-loyalty-track" aria-label={`Lealdade ${loyalty} de -3 a +3`}>
                  <div className="court-loyalty-mid" aria-hidden="true" />
                  <div
                    className={`court-loyalty-fill${loyalty < 0 ? ' is-neg' : loyalty > 0 ? ' is-pos' : ''}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="court-loyalty-caption">
                  <span>−3</span>
                  <strong>{loyalty > 0 ? `+${loyalty}` : loyalty}</strong>
                  <span>+3</span>
                </div>

                <div className="court-advisor-actions">
                  <button
                    type="button"
                    className="court-action-btn"
                    disabled={!canAct}
                    title={COURT_AUDIENCE_ACTIONS.acalmar.hint}
                    onClick={() => onAudienceAction?.(id, 'acalmar')}
                  >
                    <span>{COURT_AUDIENCE_ACTIONS.acalmar.hanzi}</span>
                    {COURT_AUDIENCE_ACTIONS.acalmar.label}
                  </button>
                  <button
                    type="button"
                    className="court-action-btn court-action-btn--favor"
                    disabled={!canFavor}
                    title={COURT_AUDIENCE_ACTIONS.favor.hint}
                    onClick={() => onAudienceAction?.(id, 'favor')}
                  >
                    <span>{COURT_AUDIENCE_ACTIONS.favor.hanzi}</span>
                    Favor
                  </button>
                  <button
                    type="button"
                    className="court-action-btn court-action-btn--purge"
                    disabled={!canAct}
                    title={COURT_AUDIENCE_ACTIONS.expurgar.hint}
                    onClick={() => onAudienceAction?.(id, 'expurgar')}
                  >
                    <span>{COURT_AUDIENCE_ACTIONS.expurgar.hanzi}</span>
                    Expurgar
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CourtModal;
