import test from 'node:test';
import assert from 'node:assert/strict';

import { CHARACTERS } from '../src/data/cards.js';
import {
  DYNASTY_EVENT_COUNTS,
  DYNASTY_IDS,
  getDynastyEventCount,
  getLoadedCardsForDynasty,
  loadAllDynastyDecks,
} from '../src/data/decks/index.js';
import { DYNASTY_TRANSITION_CARD } from '../src/data/dynastyCards.js';
import {
  DEATH_SCENARIOS,
  DYNASTIES,
  DYNASTY_DURATION,
  PILLAR_LIST,
} from '../src/data/emperors.js';
import {
  applyChoice,
  createNewReign,
  invokeDragonSeal,
  normalizeUnlockedDynasties,
  rehydrateReign,
  serializeReign,
} from '../src/engine/gameEngine.js';
import {
  buildChronicleSummary,
  computeEmperorEpithet,
  getDynastyAct,
  getSeasonForTurn,
} from '../src/engine/storyDirector.js';

const fixedRng = () => 0.42;

test('all 6 dynasty decks load with 36 events, 180 cards each (1,080 total) and valid integrity', async () => {
  const decks = await loadAllDynastyDecks();
  assert.deepEqual(Object.keys(decks).sort(), [...DYNASTY_IDS].sort());
  assert.equal(DYNASTY_IDS.length, 6);

  const validCharacterIds = new Set(Object.keys(CHARACTERS));
  const seenCardIds = new Set();
  const seenEventIds = new Set();
  let totalCards = 0;
  let totalEvents = 0;

  for (const dynastyId of DYNASTY_IDS) {
    const deck = decks[dynastyId];
    assert.ok(deck, `Deck missing for ${dynastyId}`);
    assert.equal(deck.events.length, 36, `${dynastyId} should have 36 events`);
    assert.equal(deck.cards.length, 180, `${dynastyId} should have 180 cards`);
    assert.equal(
      DYNASTY_EVENT_COUNTS[dynastyId],
      deck.events.length,
      `DYNASTY_EVENT_COUNTS mismatch for ${dynastyId}`
    );
    assert.equal(
      getDynastyEventCount(dynastyId),
      deck.events.length,
      `getDynastyEventCount mismatch for ${dynastyId}`
    );
    assert.equal(getLoadedCardsForDynasty(dynastyId).length, 180);

    totalEvents += deck.events.length;
    totalCards += deck.cards.length;

    const dynastyCardIds = new Set(deck.cards.map((c) => c.id));
    for (const event of deck.events) {
      assert.ok(typeof event.id === 'string' && event.id.length > 0);
      assert.ok(!seenEventIds.has(event.id), `Duplicate event id: ${event.id}`);
      seenEventIds.add(event.id);
      assert.ok(Array.isArray(event.cardIds) && event.cardIds.length > 0);
      for (const cid of event.cardIds) {
        assert.ok(dynastyCardIds.has(cid), `Event ${event.id} references missing card ${cid}`);
      }
    }

    for (const card of deck.cards) {
      assert.ok(typeof card.id === 'string' && card.id.length > 0);
      assert.ok(!seenCardIds.has(card.id), `Duplicate card id: ${card.id}`);
      seenCardIds.add(card.id);

      assert.ok(
        validCharacterIds.has(card.characterId),
        `Card ${card.id} has invalid characterId: ${card.characterId}`
      );
      assert.ok(
        typeof card.prompt === 'string' && card.prompt.trim().length > 0,
        `Card ${card.id} has empty prompt`
      );

      for (const side of ['left', 'right']) {
        const choice = card[side];
        assert.ok(choice && typeof choice === 'object', `Card ${card.id} missing ${side}`);
        assert.ok(
          typeof choice.label === 'string' && choice.label.trim().length > 0,
          `Card ${card.id}.${side} missing label`
        );
        assert.ok(
          choice.effects && typeof choice.effects === 'object',
          `Card ${card.id}.${side} missing effects`
        );
        for (const [pillar, val] of Object.entries(choice.effects)) {
          assert.ok(
            PILLAR_LIST.includes(pillar),
            `Card ${card.id}.${side} has unknown pillar: ${pillar}`
          );
          assert.ok(
            typeof val === 'number' && Number.isFinite(val),
            `Card ${card.id}.${side}.${pillar} must be finite number`
          );
        }
        if (choice.queueCard) {
          assert.ok(
            dynastyCardIds.has(choice.queueCard.id),
            `Card ${card.id}.${side} queues missing card ${choice.queueCard.id}`
          );
        }
      }
    }
  }

  assert.equal(totalEvents, 216);
  assert.equal(totalCards, 1080);
});

test('gameEngine createNewReign, applyChoice, clamping, and death ending work correctly', async () => {
  await loadAllDynastyDecks();

  const reign = createNewReign([], { dynastyIndex: 0, dynastyYear: 1 }, fixedRng);
  assert.equal(reign.status, 'playing');
  assert.equal(reign.dynasty.id, 'han');
  assert.ok(reign.currentCard, 'Initial reign should draw a card');
  assert.deepEqual(reign.stats, { ceu: 50, povo: 50, exercito: 50, tesouro: 50 });

  const afterOne = applyChoice(reign, 'right', fixedRng);
  assert.equal(afterOne.turn, reign.turn + 1);
  assert.ok(afterOne.year >= reign.year);
  assert.ok(afterOne.dynastyYear >= reign.dynastyYear);
  for (const pillar of PILLAR_LIST) {
    assert.ok(afterOne.stats[pillar] >= 0 && afterOne.stats[pillar] <= 100);
  }

  // Trigger a guaranteed death via extreme stat
  const doomed = {
    ...reign,
    stats: { ceu: 1, povo: 50, exercito: 50, tesouro: 50 },
    currentCard: {
      ...reign.currentCard,
      left: { label: 'Desafiar o Céu', effects: { ceu: -10 } },
    },
  };
  const ended = applyChoice(doomed, 'left', fixedRng);
  assert.equal(ended.status, 'dead');
  assert.ok(ended.deathCause, 'Death should include deathCause');
  assert.ok(
    DEATH_SCENARIOS[ended.deathCause.key],
    `Unknown death scenario key: ${ended.deathCause.key}`
  );
  assert.equal(ended.stats.ceu, 0);
});

test('invokeDragonSeal stabilizes worst pillar and is strictly single-use per reign', async () => {
  await loadAllDynastyDecks();
  const reign = createNewReign([], { dynastyIndex: 0, dynastyYear: 10 }, fixedRng);
  const crisisState = {
    ...reign,
    stats: { ceu: 48, povo: 12, exercito: 55, tesouro: 50 },
  };

  const sealed = invokeDragonSeal(crisisState, fixedRng);
  assert.equal(sealed.dragonSealUsed, true);
  assert.equal(sealed.stats.povo, 22);
  assert.ok(sealed.currentCard);

  const sealedAgain = invokeDragonSeal(sealed, fixedRng);
  assert.equal(sealedAgain, sealed, 'Second Dragon Seal call in same reign must be ignored');
});

test('serializeReign and rehydrateReign round-trip preserves reign state', async () => {
  await loadAllDynastyDecks();
  const reign = createNewReign([], { dynastyIndex: 2, dynastyYear: 125 }, fixedRng);
  const advanced = applyChoice(reign, 'left', fixedRng);

  const snapshot = serializeReign(advanced);
  assert.ok(snapshot);
  assert.equal(snapshot.dynastyIndex, 2);
  assert.equal(snapshot.currentCardId, advanced.currentCard.id);

  const restored = rehydrateReign(snapshot);
  assert.ok(restored);
  assert.equal(restored.dynasty.id, 'song');
  assert.equal(restored.turn, advanced.turn);
  assert.equal(restored.year, advanced.year);
  assert.deepEqual(restored.stats, advanced.stats);
  assert.equal(restored.currentCard.id, advanced.currentCard.id);
});

test('year-400 transition queues DYNASTY_TRANSITION_CARD and advances to next dynasty', async () => {
  await loadAllDynastyDecks();
  const reign = createNewReign([], { dynastyIndex: 0, dynastyYear: DYNASTY_DURATION }, fixedRng);
  const atTransition = applyChoice(reign, 'right', fixedRng);

  assert.equal(atTransition.status, 'playing');
  assert.equal(atTransition.currentCard.id, DYNASTY_TRANSITION_CARD.id);

  const nextDynastyState = applyChoice(atTransition, 'left', fixedRng);
  assert.equal(nextDynastyState.dynastyChanged, true);
  assert.equal(nextDynastyState.dynastyIndex, 1);
  assert.equal(nextDynastyState.dynasty.id, DYNASTIES[1].id);
  assert.equal(nextDynastyState.dynastyYear, 1);
  assert.ok(nextDynastyState.currentCard);
});

test('normalizeUnlockedDynasties always keeps Han unlocked and accepts valid dynasty IDs', () => {
  const result = normalizeUnlockedDynasties(['invalid_id', 'song'], [{ dynastyId: 'tang' }]);
  assert.ok(result.includes('han'));
  assert.ok(result.includes('tang'));
  assert.ok(result.includes('song'));
  assert.ok(!result.includes('invalid_id'));
});

test('storyDirector season, dynasty act, epithet, and chronicle summary helpers behave accurately', () => {
  assert.equal(getSeasonForTurn(0, 1).id, 'primavera');
  assert.equal(getSeasonForTurn(1, 1).id, 'verao');
  assert.equal(getSeasonForTurn(2, 1).id, 'outono');
  assert.equal(getSeasonForTurn(3, 1).id, 'inverno');

  assert.equal(getDynastyAct(1).id, 'fundacao');
  assert.equal(getDynastyAct(120).id, 'apogeu');
  assert.equal(getDynastyAct(260).id, 'intriga');
  assert.equal(getDynastyAct(390).id, 'crepusculo');

  const epithet = computeEmperorEpithet({
    year: 32,
    statsProfile: { ceu: 10, povo: 40, exercito: 5, tesouro: 8, choices: 15 },
    diplomacyCount: 1,
    dragonSealUsed: false,
    hadCriticalCrisis: false,
    deathCause: { key: 'povo_low' },
  });
  assert.ok(typeof epithet === 'string' && epithet.length > 0);

  const summary = buildChronicleSummary({
    emperor: { name: 'Imperador Wen', dynasty: 'Han' },
    yearsRuled: 28,
    epithet,
    highlights: ['Reforma dos celeiros'],
    deathCause: { title: 'Fome Imperial' },
  });
  assert.ok(typeof summary === 'string' && summary.length > 0);
});

test('hidden heir archetype modifiers, custom name, and relics apply cleanly', async () => {
  await loadAllDynastyDecks();
  const { HEIR_ARCHETYPES } = await import('../src/data/gameplaySystems.js');
  const { computeEffectiveEffects, invokeRelic, isCardFogged } = await import(
    '../src/engine/gameEngine.js'
  );

  const reign = createNewReign(
    [],
    {
      dynastyIndex: 0,
      dynastyYear: 1,
      customName: '  Imperador Mingyuan  ',
      heirArchetypeId: 'fronteira',
      vowId: 'vow_longevidade',
      relics: ['selo_anistia', 'cofre_seda', 'mapa_estrelas'],
    },
    fixedRng
  );

  assert.equal(reign.emperor.name, 'Imperador Mingyuan');
  assert.equal(reign.heirArchetypeId, 'fronteira');
  assert.equal(reign.stats.exercito, 54);
  assert.equal(reign.stats.tesouro, 47);
  assert.equal(reign.reignVow.id, 'vow_longevidade');
  assert.ok(HEIR_ARCHETYPES.fronteira.hiddenModifiers.exercito.negativeMultiplier < 1);

  const effNormal = computeEffectiveEffects({ exercito: -10 }, [], { heirArchetypeId: 'fronteira' });
  assert.equal(effNormal.exercito, -8);

  const withAmnesty = invokeRelic(reign, 'selo_anistia', fixedRng);
  assert.equal(withAmnesty.activeRelicBuffs.amnestyNext, true);
  assert.ok(!withAmnesty.relics.includes('selo_anistia'));
  const shielded = computeEffectiveEffects({ povo: -15, ceu: -10, exercito: -10 }, [], {
    activeRelicBuffs: withAmnesty.activeRelicBuffs,
  });
  assert.equal(shielded.povo, 0);
  assert.equal(shielded.ceu, 0);
  assert.equal(shielded.exercito, -10);

  const withSilk = invokeRelic(withAmnesty, 'cofre_seda', fixedRng);
  assert.equal(withSilk.stats.tesouro, 61);
  assert.equal(withSilk.activeRelicBuffs.silkShieldNext, true);

  const hostileState = { ...withSilk, activeConspiracy: { advisorId: 'eunuco', turnsLeft: 3 } };
  assert.equal(isCardFogged(hostileState), true);
  const withStarMap = invokeRelic(hostileState, 'mapa_estrelas', fixedRng);
  assert.equal(withStarMap.activeRelicBuffs.starMapTurns, 3);
  assert.equal(isCardFogged(withStarMap), false);
});

test('espada_imperial, court audience, and timed pacts work end-to-end', async () => {
  await loadAllDynastyDecks();
  const { invokeRelic, performCourtAudience, addTimedPact } = await import(
    '../src/engine/gameEngine.js'
  );

  const base = createNewReign(
    [],
    { dynastyIndex: 0, dynastyYear: 10, relics: ['espada_imperial'] },
    fixedRng
  );
  const conspiring = {
    ...base,
    courtLoyalty: { ...base.courtLoyalty, eunuco: -3, mercador: 2 },
    activeConspiracy: { advisorId: 'eunuco', turnsLeft: 3 },
  };

  // Sword dismisses card and crushes conspiracy at -4 ceu
  const slashed = invokeRelic(conspiring, 'espada_imperial', fixedRng);
  assert.equal(slashed.activeConspiracy, null);
  assert.equal(slashed.stats.ceu, 46);

  // Audience appease clears hostile loyalty and triggers cooldown
  const appeased = performCourtAudience(conspiring, 'eunuco', 'acalmar');
  assert.equal(appeased.courtLoyalty.eunuco, -1);
  assert.equal(appeased.activeConspiracy, null);
  assert.equal(appeased.audienceCooldown, 6);

  // While on cooldown, second audience is ignored
  const blocked = performCourtAudience(appeased, 'mercador', 'favor');
  assert.equal(blocked, appeased);

  // Favor grants bonus when off cooldown and loyalty >= 2
  const favored = performCourtAudience({ ...appeased, audienceCooldown: 0 }, 'mercador', 'favor');
  assert.equal(favored.stats.tesouro, appeased.stats.tesouro + 10);
  assert.equal(favored.courtLoyalty.mercador, 1);

  // Timed pact drains stat on choice and decrements turnsLeft
  const withPact = addTimedPact(base, 'emprestimo_prata');
  const next = applyChoice(
    {
      ...withPact,
      currentCard: { ...withPact.currentCard, left: { label: 'Ok', effects: {} } },
    },
    'left',
    fixedRng
  );
  assert.equal(next.stats.tesouro, 48);
  assert.equal(next.timedPacts[0].turnsLeft, 4);
});

test('two-tier defeat distinguishes dynasty fall Game Over from normal death/deposition', async () => {
  await loadAllDynastyDecks();
  const base = createNewReign([], { dynastyIndex: 0, dynastyYear: 50 }, fixedRng);

  // Multi-pillar simultaneous collapse triggers Dynasty Fall (Game Over)
  const doubleDoom = {
    ...base,
    stats: { ceu: 2, povo: 2, exercito: 50, tesouro: 50 },
    currentCard: {
      ...base.currentCard,
      left: { label: 'Colapso', effects: { ceu: -10, povo: -10 } },
    },
  };
  const fell = applyChoice(doubleDoom, 'left', fixedRng);
  assert.equal(fell.status, 'dead');
  assert.equal(fell.deathCause.isDynastyFall, true);
  assert.equal(fell.deathCause.deathType, 'queda_dinastia');

  // Third short reign in a row escalates even a normal death into Dynasty Fall
  const shortRun = {
    ...base,
    year: 3,
    consecutiveShortReigns: 2,
    stats: { ceu: 50, povo: 50, exercito: 2, tesouro: 50 },
    currentCard: {
      ...base.currentCard,
      left: { label: 'Cair', effects: { exercito: -10 } },
    },
  };
  const shortEnded = applyChoice(shortRun, 'left', fixedRng);
  assert.equal(shortEnded.status, 'dead');
  assert.equal(shortEnded.deathCause.isDynastyFall, true);
  assert.equal(shortEnded.deathCause.deathType, 'queda_dinastia');
});

test('Era Trial triggers, progresses across 4 stages, and rewards a relic on victory', async () => {
  await loadAllDynastyDecks();
  const reign = createNewReign(
    [],
    { dynastyIndex: 0, dynastyYear: 74, vowId: 'vow_provacao' },
    fixedRng
  );
  // Advance past turn 4 so trial threshold fires
  let s = { ...reign, turn: 4 };
  s = applyChoice(
    {
      ...s,
      currentCard: { ...s.currentCard, right: { label: 'Avançar', effects: {} } },
    },
    'right',
    fixedRng
  );
  assert.ok(s.activeTrial, 'Trial should trigger at dynasty year >= 75');
  assert.equal(s.currentCard.isTrialCard, true);

  // Play all 4 stages choosing the strong response to guarantee victory
  for (let i = 0; i < 4; i += 1) {
    assert.equal(s.currentCard.isTrialCard, true);
    s = applyChoice(s, 'right', fixedRng);
  }
  assert.equal(s.activeTrial, null);
  assert.equal(s.lastTrialResult.won, true);
  assert.ok(s.completedTrials.includes('trial_seca'));
  assert.ok(s.relics.includes('selo_anistia'));
  assert.equal(s.reignVow.completed, true);

  // Serialize/rehydrate preserves new gameplay state fields cleanly
  const snap = serializeReign(s);
  const restored = rehydrateReign(snap);
  assert.ok(restored);
  assert.deepEqual(restored.completedTrials, s.completedTrials);
  assert.deepEqual(restored.relics, s.relics);
  assert.equal(restored.reignVow.id, 'vow_provacao');
  assert.equal(restored.reignVow.completed, true);
});

test('temptation cards, tactical encounters, living diplomacy, heirlooms, and whispers work correctly', async () => {
  await loadAllDynastyDecks();
  const {
    TEMPTATION_CARD_BY_ID,
    getEncounterStageCard,
    getHeirWhisperForState,
  } = await import('../src/data/gameplaySystems.js');

  // 1. Temptation card applies large gain + voluntary timed pact
  const base = createNewReign(
    [],
    { dynastyIndex: 0, dynastyYear: 10, heirArchetypeId: 'fronteira' },
    fixedRng
  );
  const tempted = applyChoice(
    {
      ...base,
      stats: { ceu: 50, povo: 50, exercito: 50, tesouro: 20 },
      currentCard: TEMPTATION_CARD_BY_ID.tempt_banqueiros,
    },
    'right',
    fixedRng
  );
  assert.equal(tempted.stats.tesouro, 42);
  assert.ok(tempted.timedPacts.some((p) => p.id === 'emprestimo_prata'));

  // 2. Hidden heir whisper has zero digits
  const whisper = getHeirWhisperForState({ ...base, turn: 2 });
  assert.ok(typeof whisper === 'string' && whisper.length > 0);
  assert.equal(/\d/.test(whisper), false, 'Whisper must not expose numeric bonuses');

  // 3. Tactical encounter (imperial_trial) resolves victory and clears conspiracy
  const encCard1 = getEncounterStageCard('imperial_trial', 0);
  let encState = {
    ...base,
    activeEncounter: { encounterId: 'imperial_trial', stageIndex: 0, score: 0 },
    activeConspiracy: { advisorId: 'eunuco', turnsLeft: 2 },
    currentCard: encCard1,
  };
  encState = applyChoice(encState, 'left', fixedRng);
  assert.equal(encState.currentCard.isEncounterCard, true);
  assert.equal(encState.activeEncounter.stageIndex, 1);
  encState = applyChoice(encState, 'right', fixedRng);
  assert.equal(encState.activeEncounter, null);
  assert.equal(encState.activeConspiracy, null);
  assert.ok(encState.relics.includes('mapa_estrelas'));

  // 4. Living diplomacy allied aid rescues critical pillar once per reign
  const aided = applyChoice(
    {
      ...base,
      stats: { ceu: 50, povo: 22, exercito: 50, tesouro: 50 },
      currentCard: { ...base.currentCard, left: { label: 'Drenar', effects: { povo: -5 } } },
    },
    'left',
    fixedRng,
    { diplomacySummary: { alliedCount: 2, hostileCount: 0 } }
  );
  assert.equal(aided.stats.povo, 27);
  assert.equal(aided.alliedAidUsed, true);

  // 5. Dynasty heirlooms: lost 1 on deposition, lost all on dynasty fall
  const withHeirlooms = {
    ...base,
    heirlooms: ['estandarte_fundador', 'grande_canal'],
    stats: { ceu: 50, povo: 50, exercito: 2, tesouro: 50 },
    currentCard: { ...base.currentCard, left: { label: 'Colapso', effects: { exercito: -10 } } },
  };
  const endedFall = applyChoice(withHeirlooms, 'left', fixedRng);
  assert.equal(endedFall.status, 'dead');
  if (endedFall.deathCause.isDynastyFall) {
    assert.equal(endedFall.heirlooms.length, 0);
  } else if (endedFall.deathCause.deathType === 'deposicao') {
    assert.equal(endedFall.heirlooms.length, 1);
    assert.ok(endedFall.deathCause.lostHeirloomTitle);
  }
});
