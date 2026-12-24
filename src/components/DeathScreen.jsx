import { useMemo, useState } from 'react';
import { getDeathType, PILLARS } from '../data/emperors.js';
import { pickHeirCandidates, pickReignVows } from '../data/gameplaySystems.js';
import { PillarIcon, ScrollIcon } from './Icons.jsx';

export function DeathScreen({
  emperor,
  yearsRuled,
  dynastyYear,
  deathCause,
  isNewRecord,
  suggestedSuccessorName = '',
  onRestart,
  onDynastyReset,
  onOpenLineage,
}) {
  const pillarMeta = PILLARS[deathCause.pillar];
  const hasDynastyYear = Number.isFinite(dynastyYear) && dynastyYear > 0;
  const deathType = getDeathType(deathCause);
  const isDynastyFall = Boolean(deathCause.isDynastyFall) || deathType === 'queda_dinastia';

  const heirCandidates = useMemo(() => pickHeirCandidates(), []);
  const vowCandidates = useMemo(() => pickReignVows(), []);

  const [selectedHeirId, setSelectedHeirId] = useState(heirCandidates[0]?.id ?? null);
  const [selectedVowId, setSelectedVowId] = useState(vowCandidates[0]?.id ?? null);
  const [customName, setCustomName] = useState(suggestedSuccessorName || '');

  const defeatLabel = isDynastyFall
    ? 'QUEDA DA DINASTIA · FIM DE JOGO'
    : deathType === 'deposicao'
      ? 'DEPOSIÇÃO DO SOBERANO'
      : 'MORTE DO SOBERANO';

  const handleConfirmSuccession = () => {
    onRestart?.({
      customName: customName.trim(),
      heirArchetypeId: selectedHeirId,
      vowId: selectedVowId,
    });
  };

  return (
    <section
      className={`edict-stage${isDynastyFall ? ' edict-stage--fall' : ''}`}
      aria-labelledby="edict-title"
    >
      {/* Left Column — Imperial Obituary & Cracked Jade Seal */}
      <div className="edict-obituary-col">
        <div className="edict-obituary-head">
          <div className="edict-visual">
            <img
              src={`${import.meta.env.BASE_URL}images/ui/death-edict.jpg`}
              alt="Selo imperial de jade rachado"
              className="edict-img"
              draggable={false}
            />
            <div className={`edict-seal${isDynastyFall ? ' edict-seal--fall' : ''}`} aria-hidden="true">
              <span>{deathCause.sealText}</span>
            </div>
          </div>

          <div className="edict-head-copy">
            <p className={`edict-kicker${isDynastyFall ? ' edict-kicker--fall' : ''}`}>
              {defeatLabel}
            </p>
            <p className="edict-dynasty-meta">
              Dinastia {emperor.dynasty} ({emperor.dynastyHanzi})
              {hasDynastyYear ? ` · Ano ${dynastyYear}` : ''}
            </p>
            <h2 id="edict-title" className="edict-title">
              {deathCause.title}
            </h2>
            <p className="edict-subtitle">{deathCause.subtitle}</p>
          </div>
        </div>

        <div className="edict-pillar-line">
          <PillarIcon id={deathCause.pillar} size={16} />
          <span>
            {pillarMeta?.label} em {deathCause.extreme === 'low' ? 'colapso' : 'excesso'}
          </span>
        </div>

        <p className="edict-description">{deathCause.description}</p>

        {deathCause.chronicleSummary && (
          <p className="edict-chronicle-quote">{deathCause.chronicleSummary}</p>
        )}

        {deathCause.lostHeirloomTitle && (
          <p className="edict-lost-heirloom" role="status">
            <strong>Herança saqueada:</strong> {deathCause.lostHeirloomTitle} foi perdido na queda do trono.
          </p>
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
      </div>

      {/* Right Column — Succession Ceremony or Dynasty Fall Game Over */}
      <div className="edict-succession-col">
        {isDynastyFall ? (
          <div className="dynasty-fall-notice" role="alert">
            <p>
              A Casa de <strong>{emperor.dynasty}</strong> foi removida do poder. A dinastia
              deverá recomeçar do <strong>Ano I</strong>.
            </p>
            <div className="edict-actions">
              <button
                type="button"
                className="seal-cta seal-cta--fall"
                onClick={onDynastyReset}
              >
                Recomeçar Dinastia (Ano I)
              </button>
              <button type="button" className="ink-link" onClick={onOpenLineage}>
                <ScrollIcon size={16} />
                <span>Abrir Anais</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="succession-panel">
            <label className="successor-name-field">
              <span className="succession-label">Nome do Sucessor</span>
              <input
                type="text"
                className="successor-name-input"
                maxLength={32}
                value={customName}
                onChange={(event) => setCustomName(event.target.value)}
                placeholder={suggestedSuccessorName || 'Ex.: Imperador Taizong'}
              />
            </label>

            <div className="succession-group">
              <span className="succession-label">Escolha o Herdeiro</span>
              <div className="heir-grid" role="radiogroup" aria-label="Candidatos ao trono">
                {heirCandidates.map((heir) => {
                  const selected = selectedHeirId === heir.id;
                  return (
                    <button
                      key={heir.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`heir-card${selected ? ' is-selected' : ''}`}
                      onClick={() => setSelectedHeirId(heir.id)}
                    >
                      <span className="heir-hanzi" aria-hidden="true">
                        {heir.hanzi}
                      </span>
                      <strong className="heir-title">{heir.title}</strong>
                      <span className="heir-flavor">{heir.flavor}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="succession-group">
              <span className="succession-label">Voto de Reinado</span>
              <div className="vow-grid" role="radiogroup" aria-label="Voto de Reinado">
                {vowCandidates.map((vow) => {
                  const selected = selectedVowId === vow.id;
                  return (
                    <button
                      key={vow.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`vow-chip${selected ? ' is-selected' : ''}`}
                      onClick={() => setSelectedVowId(vow.id)}
                    >
                      <span className="vow-hanzi" aria-hidden="true">{vow.hanzi}</span>
                      <span className="vow-copy">
                        <strong>{vow.title}</strong>
                        <small>{vow.description}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="edict-actions">
              <button type="button" className="seal-cta" onClick={handleConfirmSuccession}>
                Coroar Sucessor
              </button>
              <button type="button" className="ink-link" onClick={onOpenLineage}>
                <ScrollIcon size={16} />
                <span>Abrir Anais</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default DeathScreen;
