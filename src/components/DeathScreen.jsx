import { PILLARS } from '../data/emperors.js';
import { PillarIcon, ScrollIcon } from './Icons.jsx';

export function DeathScreen({
  emperor,
  yearsRuled,
  dynastyYear,
  deathCause,
  isNewRecord,
  onRestart,
  onOpenLineage,
}) {
  const pillarMeta = PILLARS[deathCause.pillar];
  const hasDynastyYear = Number.isFinite(dynastyYear) && dynastyYear > 0;

  return (
    <section className="edict-stage" aria-labelledby="edict-title">
      <div className="edict-visual">
        <img
          src={`${import.meta.env.BASE_URL}images/ui/death-edict.jpg`}
          alt="Selo imperial de jade rachado"
          className="edict-img"
          draggable={false}
        />
        <div className="edict-seal" aria-hidden="true">
          <span>{deathCause.sealText}</span>
        </div>
      </div>

      <div className="edict-editorial">
        <p className="edict-kicker">
          Fim do Reinado · Dinastia {emperor.dynasty} ({emperor.dynastyHanzi})
          {hasDynastyYear ? ` · Ano ${dynastyYear}` : ''}
        </p>

        <h2 id="edict-title" className="edict-title">
          {deathCause.title}
        </h2>

        <p className="edict-subtitle">{deathCause.subtitle}</p>

        <div className="edict-pillar-line">
          <PillarIcon id={deathCause.pillar} size={18} />
          <span>
            {pillarMeta?.label} em {deathCause.extreme === 'low' ? 'colapso' : 'excesso'}
          </span>
        </div>

        <p className="edict-description">{deathCause.description}</p>

        {deathCause.chronicleSummary && (
          <p className="edict-chronicle-quote">{deathCause.chronicleSummary}</p>
        )}

        <div className="edict-ledger">
          <div className="edict-ledger-item">
            <span className="edict-ledger-label">Soberano</span>
            <strong className="edict-ledger-value">
              {emperor.name}
              {deathCause.epithet && (
                <em className="edict-epithet">, {deathCause.epithet}</em>
              )}
            </strong>
          </div>
          <div className="edict-ledger-item">
            <span className="edict-ledger-label">Duração</span>
            <strong className="edict-ledger-value">
              {yearsRuled} {yearsRuled === 1 ? 'ano' : 'anos'}
              {isNewRecord && <em className="edict-record-note"> · Novo Recorde</em>}
            </strong>
          </div>
        </div>

        <div className="edict-actions">
          <button type="button" className="seal-cta" onClick={onRestart}>
            Coroar Sucessor
          </button>
          <button type="button" className="ink-link" onClick={onOpenLineage}>
            <ScrollIcon size={16} />
            <span>Abrir Anais</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default DeathScreen;
