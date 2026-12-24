import {
  getLoadedCardById,
  getLoadedCardsForDynasty,
  loadDynastyDeck,
} from '../data/decks/index.js';
import { DYNASTY_TRANSITION_CARD } from '../data/dynastyCards.js';
import { getMissionById, refillActiveMissions } from '../data/missions.js';
import {
  buildChronicleSummary,
  buildSuccessionLegacyCard,
  computeEmperorEpithet,
  computeStoryWeightMultiplier,
  extractNarrativeTags,
  getSeasonForTurn,
  INITIAL_COURT_LOYALTY,
  mergeNarrativeTags,
  normalizeCourtLoyalty,
  recordReignHighlight,
  updateCourtLoyalty,
} from './storyDirector.js';
import {
  CONSPIRACY_TURNS,
  COURT_AUDIENCE_ACTIONS,
  COURT_AUDIENCE_COOLDOWN,
  DYNASTY_HEIRLOOMS,
  ERA_TRIAL_BY_ID,
  ERA_TRIALS,
  getAdvisorFavorEffects,
  getEncounterStageCard,
  getTrialStageCard,
  HEIR_ARCHETYPES,
  MAX_RELICS,
  pickRandomRelic,
  pickTemptationCard,
  REIGN_VOWS,
  RELICS,
  TACTICAL_ENCOUNTER_BY_ID,
  TEMPTATION_CARD_BY_ID,
  TIMED_PACTS,
} from '../data/gameplaySystems.js';
import {
  CRISIS_BADGES,
  DEATH_SCENARIOS,
  DYNASTIES,
  DYNASTY_DURATION,
  DYNASTY_FALL_COLLAPSE,
  DYNASTY_FALL_CONSPIRACY,
  FLAG_EFFECTS,
  generateEmperor,
  getDeathScenariosFor,
  getDeathType,
  getDynastyByIndex,
  PILLAR_LIST,
} from '../data/emperors.js';

export const INITIAL_STATS = {
  ceu: 50,
  povo: 50,
  exercito: 50,
  tesouro: 50,
};

export const STORAGE_KEY = 'mandato-do-ceu-v1';

export { loadDynastyDeck as ensureDynastyDeckLoaded };

function lookupCardById(cardId) {
  if (typeof cardId !== 'string') return undefined;
  if (cardId === DYNASTY_TRANSITION_CARD.id) {
    return DYNASTY_TRANSITION_CARD;
  }
  if (TEMPTATION_CARD_BY_ID[cardId]) {
    return TEMPTATION_CARD_BY_ID[cardId];
  }
  const trialMatch = /^(trial_[a-z]+)_(\d+)$/.exec(cardId);
  if (trialMatch) {
    const idx = Number(trialMatch[2]) - 1;
    const trialCard = getTrialStageCard(trialMatch[1], idx);
    if (trialCard) return trialCard;
  }
  const encMatch = /^enc_([a-z_]+)_(\d+)$/.exec(cardId);
  if (encMatch) {
    const idx = Number(encMatch[2]) - 1;
    const encCard = getEncounterStageCard(encMatch[1], idx);
    if (encCard) return encCard;
  }
  return getLoadedCardById(cardId);
}

function normalizeHeirlooms(raw) {
  if (!Array.isArray(raw)) return [];
  return uniqueStrings(raw.filter((id) => typeof id === 'string' && Boolean(DYNASTY_HEIRLOOMS[id])));
}

function addHeirloomIfMissing(list, id) {
  if (!id || !DYNASTY_HEIRLOOMS[id]) return normalizeHeirlooms(list);
  const current = normalizeHeirlooms(list);
  return current.includes(id) ? current : [...current, id];
}

function normalizeActiveEncounter(raw) {
  if (!raw || typeof raw !== 'object' || !TACTICAL_ENCOUNTER_BY_ID[raw.encounterId]) return null;
  const enc = TACTICAL_ENCOUNTER_BY_ID[raw.encounterId];
  const stageIndex = Number.isFinite(raw.stageIndex)
    ? Math.max(0, Math.min(enc.stages.length - 1, Math.floor(raw.stageIndex)))
    : 0;
  const score = Number.isFinite(raw.score) ? Math.max(0, Math.floor(raw.score)) : 0;
  return { encounterId: enc.id, stageIndex, score };
}

const DEFAULT_RELIC_BUFFS = {
  amnestyNext: false,
  silkShieldNext: false,
  starMapTurns: 0,
};

function normalizeRelicBuffs(raw) {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_RELIC_BUFFS };
  }
  return {
    amnestyNext: Boolean(raw.amnestyNext),
    silkShieldNext: Boolean(raw.silkShieldNext),
    starMapTurns: Number.isFinite(raw.starMapTurns) ? Math.max(0, Math.floor(raw.starMapTurns)) : 0,
  };
}

function normalizeRelics(raw) {
  if (!Array.isArray(raw)) return [];
  return uniqueStrings(raw.filter((id) => typeof id === 'string' && Boolean(RELICS[id]))).slice(0, MAX_RELICS);
}

function addRelicIfSpace(relics, relicId) {
  if (!relicId || !RELICS[relicId]) return normalizeRelics(relics);
  const current = normalizeRelics(relics);
  if (current.includes(relicId) || current.length >= MAX_RELICS) return current;
  return [...current, relicId];
}

function normalizeTimedPacts(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((p) => p && typeof p.id === 'string' && TIMED_PACTS[p.id] && Number.isFinite(p.turnsLeft) && p.turnsLeft > 0)
    .map((p) => ({ id: p.id, turnsLeft: Math.max(1, Math.floor(p.turnsLeft)) }));
}

function normalizeActiveTrial(raw) {
  if (!raw || typeof raw !== 'object' || !ERA_TRIAL_BY_ID[raw.trialId]) return null;
  const trial = ERA_TRIAL_BY_ID[raw.trialId];
  const stageIndex = Number.isFinite(raw.stageIndex)
    ? Math.max(0, Math.min(trial.stages.length - 1, Math.floor(raw.stageIndex)))
    : 0;
  const progress = Number.isFinite(raw.progress) ? clampStat(raw.progress) : 20;
  return { trialId: trial.id, stageIndex, progress };
}

function normalizeConspiracy(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.advisorId !== 'string') return null;
  if (!Number.isFinite(raw.turnsLeft) || raw.turnsLeft <= 0) return null;
  return { advisorId: raw.advisorId, turnsLeft: Math.max(1, Math.floor(raw.turnsLeft)) };
}

function normalizeReignVow(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string' || !REIGN_VOWS[raw.id]) {
    return null;
  }
  return {
    id: raw.id,
    completed: Boolean(raw.completed),
    balancedStreak: Number.isFinite(raw.balancedStreak) ? Math.max(0, Math.floor(raw.balancedStreak)) : 0,
    missionsCompleted: Number.isFinite(raw.missionsCompleted) ? Math.max(0, Math.floor(raw.missionsCompleted)) : 0,
    trialsWonInReign: Number.isFinite(raw.trialsWonInReign) ? Math.max(0, Math.floor(raw.trialsWonInReign)) : 0,
  };
}

export function isCardFogged(state) {
  if (!state || !state.currentCard) return false;
  if (state.currentCard.id === DYNASTY_TRANSITION_CARD.id) return false;
  const buffs = normalizeRelicBuffs(state.activeRelicBuffs);
  if (buffs.starMapTurns > 0) return false;
  if ((state.courtLoyalty?.astrologo ?? 0) >= 3) return false;
  if (state.activeConspiracy) return true;
  const advisorLoyalty = state.courtLoyalty?.[state.currentCard.characterId] ?? 0;
  return advisorLoyalty <= -2;
}

export function addTimedPact(state, pactId) {
  const def = TIMED_PACTS[pactId];
  if (!state || !def) return state;
  const current = normalizeTimedPacts(state.timedPacts);
  const existingIdx = current.findIndex((p) => p.id === pactId);
  const next =
    existingIdx >= 0
      ? current.map((p, i) => (i === existingIdx ? { id: pactId, turnsLeft: def.duration } : p))
      : [...current, { id: pactId, turnsLeft: def.duration }];
  return { ...state, timedPacts: next };
}

const RECENT_WINDOW = 8;
const CRISIS_LOW_THRESHOLD = 22;
const CRISIS_LOW_PEAK = 4;
const CRISIS_HIGH_THRESHOLD = 78;
const CRISIS_HIGH_PEAK = 96;
const NEGATIVE_FLAGS = new Set(['guerra_norte', 'seita_ativa', 'fome_ativa', 'eunucos_fortes']);
const INTERREGNUM_MIN = 18;
const INTERREGNUM_SPAN = 13; // 18..30 years

function clampStat(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function uniqueStrings(list) {
  return Array.from(new Set(list));
}

function normalizeDynastyIndex(index = 0) {
  const len = DYNASTIES.length;
  const numeric = Number.isFinite(index) ? Math.floor(index) : 0;
  return ((numeric % len) + len) % len;
}

function normalizeDynastyYear(year = 1) {
  if (!Number.isFinite(year) || year < 1) {
    return 1;
  }
  return Math.min(DYNASTY_DURATION, Math.floor(year));
}

function buildTransitionCard(currentDynasty, nextDynasty) {
  return {
    ...DYNASTY_TRANSITION_CARD,
    prompt: `Quatro séculos da Dinastia ${currentDynasty.name} se cumpriram e o ciclo celestial chega ao fim. Um novo fundador da Dinastia ${nextDynasty.name} aguarda o Mandato do Céu.`,
  };
}

export function computeEffectiveEffects(rawEffects = {}, flags = [], options = {}) {
  const result = {};
  const safeFlags = Array.isArray(flags) ? flags : [];
  const heirMods =
    options?.heirArchetypeId && HEIR_ARCHETYPES[options.heirArchetypeId]
      ? HEIR_ARCHETYPES[options.heirArchetypeId].hiddenModifiers || {}
      : {};
  const buffs = normalizeRelicBuffs(options?.activeRelicBuffs);

  for (const pillar of PILLAR_LIST) {
    const rawDelta = rawEffects?.[pillar] ?? 0;
    if (!Number.isFinite(rawDelta) || rawDelta === 0) {
      if (pillar in (rawEffects || {})) {
        result[pillar] = 0;
      }
      continue;
    }

    if (rawDelta < 0 && buffs.amnestyNext && (pillar === 'povo' || pillar === 'ceu')) {
      result[pillar] = 0;
      continue;
    }
    if (rawDelta < 0 && buffs.silkShieldNext && pillar === 'tesouro') {
      result[pillar] = 0;
      continue;
    }

    let posMult = 1;
    let negMult = 1;
    let minPosBonus = 0;

    for (const flag of safeFlags) {
      const mod = FLAG_EFFECTS[flag]?.modifiers?.[pillar];
      if (!mod) continue;
      if (typeof mod.positiveMultiplier === 'number') {
        posMult *= mod.positiveMultiplier;
      }
      if (typeof mod.negativeMultiplier === 'number') {
        negMult *= mod.negativeMultiplier;
      }
      if (typeof mod.minPositiveBonus === 'number' && mod.minPositiveBonus > minPosBonus) {
        minPosBonus = mod.minPositiveBonus;
      }
    }

    const hMod = heirMods[pillar];
    if (hMod) {
      if (typeof hMod.positiveMultiplier === 'number') posMult *= hMod.positiveMultiplier;
      if (typeof hMod.negativeMultiplier === 'number') negMult *= hMod.negativeMultiplier;
    }

    if (rawDelta > 0) {
      const scaled = Math.round(rawDelta * posMult);
      result[pillar] = Math.max(1, minPosBonus > 0 ? Math.max(scaled, rawDelta + minPosBonus) : scaled);
    } else {
      const scaled = Math.round(rawDelta * negMult);
      result[pillar] = Math.min(-1, scaled);
    }
  }

  return result;
}

export function getImpactIndicators(choiceEffects = {}, flags = [], options = {}) {
  const effective = computeEffectiveEffects(choiceEffects, flags, options);
  const indicators = {};
  for (const pillar of PILLAR_LIST) {
    const val = Math.abs(effective[pillar] ?? 0);
    if (val >= 15) {
      indicators[pillar] = 'large';
    } else if (val > 0) {
      indicators[pillar] = 'small';
    } else {
      indicators[pillar] = 'none';
    }
  }
  return indicators;
}

export function getActiveCrises(stats = {}) {
  const active = [];
  if (!stats || typeof stats !== 'object') {
    return active;
  }

  for (const pillar of PILLAR_LIST) {
    const val = stats[pillar];
    if (typeof val !== 'number' || !Number.isFinite(val)) {
      continue;
    }

    if (val <= CRISIS_LOW_THRESHOLD) {
      const severity = Math.max(
        0,
        Math.min(1, (CRISIS_LOW_THRESHOLD - val) / (CRISIS_LOW_THRESHOLD - CRISIS_LOW_PEAK))
      );
      const key = `${pillar}_low`;
      const badge = CRISIS_BADGES[key] || { hanzi: '', label: '' };
      active.push({
        pillar,
        side: 'low',
        severity,
        key,
        hanzi: badge.hanzi,
        label: badge.label,
      });
    } else if (val >= CRISIS_HIGH_THRESHOLD) {
      const severity = Math.max(
        0,
        Math.min(1, (val - CRISIS_HIGH_THRESHOLD) / (CRISIS_HIGH_PEAK - CRISIS_HIGH_THRESHOLD))
      );
      const key = `${pillar}_high`;
      const badge = CRISIS_BADGES[key] || { hanzi: '', label: '' };
      active.push({
        pillar,
        side: 'high',
        severity,
        key,
        hanzi: badge.hanzi,
        label: badge.label,
      });
    }
  }

  return active;
}

export function checkDeath(stats, rng = Math.random) {
  let worst = null;
  let extremeCount = 0;
  for (const pillar of PILLAR_LIST) {
    const val = stats[pillar];
    if (val <= 0) {
      extremeCount += 1;
      if (!worst || val < worst.value) {
        worst = { value: val, pillar, extreme: 'low' };
      }
    } else if (val >= 100) {
      extremeCount += 1;
      if (!worst || 100 - val < worst.value) {
        worst = { value: 100 - val, pillar, extreme: 'high' };
      }
    }
  }
  if (!worst) return null;

  if (extremeCount >= 2) {
    return {
      ...DYNASTY_FALL_COLLAPSE,
      pillar: worst.pillar,
      extreme: worst.extreme,
    };
  }

  const candidates = getDeathScenariosFor(worst.pillar, worst.extreme);
  if (candidates.length === 0) {
    const fallback = DEATH_SCENARIOS[`${worst.pillar}_${worst.extreme}`];
    if (!fallback) return null;
    const dt = getDeathType(fallback);
    return { ...fallback, deathType: dt, isDynastyFall: dt === 'queda_dinastia' };
  }
  const idx = Math.min(
    candidates.length - 1,
    Math.max(0, Math.floor(rng() * candidates.length))
  );
  return candidates[idx];
}

function isCardAllowedForDynasty(card, dynastyId) {
  if (!Array.isArray(card.dynasties) || card.dynasties.length === 0) {
    return true;
  }
  return card.dynasties.includes(dynastyId);
}

function weightedRandomPick(candidates, stats, dynastyId, state = null, rng = Math.random) {
  const anyExtreme = PILLAR_LIST.some(
    (p) => stats[p] <= CRISIS_LOW_THRESHOLD || stats[p] >= CRISIS_HIGH_THRESHOLD
  );
  const season = state ? getSeasonForTurn(state.turn, state.year) : null;

  const weighted = candidates.map((card) => {
    let weight = card.weight ?? 1;
    if (Array.isArray(card.dynasties) && card.dynasties.includes(dynastyId)) {
      weight *= 1.35;
    }
    if (typeof card.condition === 'function') {
      weight *= 1.35;
    }
    if (anyExtreme && card.id.startsWith('crise_')) {
      weight *= 1.8;
    }
    if (state) {
      weight *= computeStoryWeightMultiplier(card, state, season);
    }
    return { card, weight };
  });

  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  let cursor = rng() * totalWeight;
  for (const item of weighted) {
    cursor -= item.weight;
    if (cursor <= 0) {
      return item.card;
    }
  }
  return weighted[weighted.length - 1].card;
}

export function drawNextCard(state, rng = Math.random) {
  const activeDynastyId =
    state.dynasty?.id ?? getDynastyByIndex(state.dynastyIndex ?? 0).id;

  // 1. Advance queued follow-up cards
  const updatedQueue = (Array.isArray(state.queuedCards) ? state.queuedCards : []).map(
    (entry) => ({
      ...entry,
      delay: entry.delay - 1,
    })
  );

  const readyIndex = updatedQueue.findIndex((entry) => {
    if (entry.delay > 0) return false;
    const queuedCard = lookupCardById(entry.id);
    if (!queuedCard) return false;
    return isCardAllowedForDynasty(queuedCard, activeDynastyId);
  });

  if (readyIndex !== -1) {
    const [ready] = updatedQueue.splice(readyIndex, 1);
    return {
      card: lookupCardById(ready.id),
      queuedCards: updatedQueue,
    };
  }

  // 2. Temptation card chance when a pillar runs dangerously low
  if (!state.activeTrial && !state.activeEncounter && state.turn >= 2 && rng() < 0.35) {
    const temptation = pickTemptationCard(state, rng);
    if (temptation) {
      return {
        card: temptation,
        queuedCards: updatedQueue,
      };
    }
  }

  // 3. Filter eligible cards from general deck scoped to the active dynasty
  const dynastyCards = getLoadedCardsForDynasty(activeDynastyId);
  if (dynastyCards.length === 0) {
    return {
      card: null,
      queuedCards: updatedQueue,
    };
  }

  const baseEligible = dynastyCards.filter((card) => {
    if (card.isFollowUpOnly) return false;
    if (!isCardAllowedForDynasty(card, activeDynastyId)) return false;
    if (card.unique && state.seenCardIds.includes(card.id)) return false;
    if (typeof card.condition === 'function' && !card.condition(state)) return false;
    return true;
  });

  const nonRecent = baseEligible.filter((card) => !state.recentCardIds.includes(card.id));
  const poolBase =
    nonRecent.length > 0
      ? nonRecent
      : baseEligible.length > 0
        ? baseEligible
        : dynastyCards.filter(
            (card) => !card.isFollowUpOnly && isCardAllowedForDynasty(card, activeDynastyId)
          );

  // When a multi-stage event is already queued, interleave a DIFFERENT event arc or standalone card
  let pool = poolBase;
  if (updatedQueue.length > 0) {
    const queuedEventIds = new Set(
      updatedQueue.map((entry) => lookupCardById(entry.id)?.eventId).filter(Boolean)
    );
    const otherArcs = poolBase.filter((card) => !card.eventId || !queuedEventIds.has(card.eventId));
    if (otherArcs.length > 0) {
      pool = otherArcs;
    }
  }

  const selected = weightedRandomPick(pool, state.stats, activeDynastyId, state, rng);

  return {
    card: selected,
    queuedCards: updatedQueue,
  };
}

export function createNewReign(lineageHistory = [], options = {}, rng = Math.random) {
  const isLegacyRng = typeof options === 'function';
  const resolvedRng = isLegacyRng ? options : rng;
  const safeOptions = !isLegacyRng && options && typeof options === 'object' ? options : {};

  let dynastyIndex = normalizeDynastyIndex(safeOptions.dynastyIndex ?? 0);
  let dynastyYear = normalizeDynastyYear(safeOptions.dynastyYear ?? 1);
  let dynastyChanged = false;

  const interregnum = Number.isFinite(safeOptions.interregnumYears)
    ? Math.max(0, Math.floor(safeOptions.interregnumYears))
    : 0;

  if (interregnum > 0) {
    if (dynastyYear + interregnum > DYNASTY_DURATION) {
      dynastyIndex = (dynastyIndex + 1) % DYNASTIES.length;
      dynastyYear = 1;
      dynastyChanged = true;
    } else {
      dynastyYear = dynastyYear + interregnum;
    }
  }

  const dynasty = getDynastyByIndex(dynastyIndex);
  const safeLineage = Array.isArray(lineageHistory) ? lineageHistory : [];
  const reignNumber = safeLineage.length + 1;
  const previousEmperor = safeLineage.length > 0 ? safeLineage[0] : null;
  const heirArchetypeId =
    safeOptions.heirArchetypeId && HEIR_ARCHETYPES[safeOptions.heirArchetypeId]
      ? safeOptions.heirArchetypeId
      : null;
  const emperor = generateEmperor(
    reignNumber,
    dynastyIndex,
    previousEmperor,
    safeOptions.customName || ''
  );

  // Apply subtle hidden initial bias from the chosen heir archetype
  const startingStats = { ...INITIAL_STATS };
  const bias = heirArchetypeId ? HEIR_ARCHETYPES[heirArchetypeId].initialBias : null;
  if (bias) {
    for (const pillar of PILLAR_LIST) {
      if (Number.isFinite(bias[pillar])) {
        startingStats[pillar] = Math.max(35, Math.min(65, startingStats[pillar] + bias[pillar]));
      }
    }
  }

  const vowId =
    safeOptions.vowId && REIGN_VOWS[safeOptions.vowId] ? safeOptions.vowId : null;
  const initialCompletedTrials = dynastyChanged
    ? []
    : Array.isArray(safeOptions.completedTrials)
      ? uniqueStrings(safeOptions.completedTrials.filter((id) => Boolean(ERA_TRIAL_BY_ID[id])))
      : [];
  const initialShortReigns = dynastyChanged
    ? 0
    : Number.isFinite(safeOptions.consecutiveShortReigns)
      ? Math.max(0, Math.floor(safeOptions.consecutiveShortReigns))
      : 0;

  const initialState = {
    emperor,
    year: 1,
    turn: 0,
    dynastyIndex,
    dynastyYear,
    dynasty,
    dynastyChanged,
    stats: startingStats,
    flags: [],
    seenCardIds: [],
    recentCardIds: [],
    queuedCards: [],
    currentCard: null,
    status: 'playing',
    deathCause: null,
    lastDelta: null,
    hadCriticalCrisis: false,
    interregnumYears: 0,
    completedEmperor: null,
    courtLoyalty: { ...INITIAL_COURT_LOYALTY },
    narrativeTags: [],
    reignHighlights: [],
    dragonSealUsed: false,
    diplomacyCount: 0,
    statsProfile: { ceu: 0, povo: 0, exercito: 0, tesouro: 0, choices: 0 },
    heirArchetypeId,
    reignVow: vowId
      ? { id: vowId, completed: false, balancedStreak: 0, missionsCompleted: 0, trialsWonInReign: 0 }
      : null,
    relics: normalizeRelics(safeOptions.relics),
    activeRelicBuffs: { ...DEFAULT_RELIC_BUFFS },
    activeTrial: null,
    completedTrials: initialCompletedTrials,
    activeConspiracy: null,
    audienceCooldown: 0,
    timedPacts: [],
    consecutiveShortReigns: initialShortReigns,
    heirlooms: normalizeHeirlooms(safeOptions.heirlooms),
    activeEncounter: null,
    usedEncounters: [],
    alliedAidUsed: false,
    lastTrialResult: null,
    lastSystemNote: null,
  };

  // Predecessor legacy opening card when applicable (not first reign, not dynasty change)
  if (!dynastyChanged && previousEmperor?.deathKey && !safeOptions.skipMemoryCard) {
    const legacyCard = buildSuccessionLegacyCard(previousEmperor, dynasty);
    if (legacyCard) {
      return {
        ...initialState,
        currentCard: legacyCard,
      };
    }
  }

  const { card, queuedCards } = drawNextCard(initialState, resolvedRng);
  return {
    ...initialState,
    currentCard: card,
    queuedCards,
  };
}

export function applyChoice(state, direction, rng = Math.random, extraContext = {}) {
  if (state.status !== 'playing' || !state.currentCard) {
    return state;
  }

  const choice = direction === 'left' ? state.currentCard.left : state.currentCard.right;
  if (!choice) {
    return state;
  }

  const currentDynastyIndex = normalizeDynastyIndex(state.dynastyIndex ?? 0);
  const currentDynastyYear = normalizeDynastyYear(state.dynastyYear ?? 1);
  const currentDynasty = state.dynasty ?? getDynastyByIndex(currentDynastyIndex);

  // Handle ceremonial 400-year Dynasty Transition card
  if (state.currentCard.id === DYNASTY_TRANSITION_CARD.id) {
    const nextDynastyIndex = (currentDynastyIndex + 1) % DYNASTIES.length;
    const nextDynasty = getDynastyByIndex(nextDynastyIndex);
    const nextReignNumber = (state.emperor?.reignNumber ?? 1) + 1;
    const founder = generateEmperor(nextReignNumber, nextDynastyIndex, state.emperor);

    const transDeathCause = { key: 'transicao_dinastica', pillar: 'ceu', extreme: 'high' };
    const transEpithet = computeEmperorEpithet({
      years: state.year,
      flags: state.flags,
      statsProfile: state.statsProfile,
      diplomacyCount: state.diplomacyCount ?? 0,
      hadCriticalCrisis: Boolean(state.hadCriticalCrisis),
      deathCause: transDeathCause,
    });
    const transChronicle = buildChronicleSummary({
      emperor: state.emperor,
      years: state.year,
      epithet: transEpithet,
      highlights: state.reignHighlights,
      flags: state.flags,
    });

    const completedEmperor = {
      reignNumber: state.emperor?.reignNumber ?? 1,
      name: state.emperor?.name ?? 'Imperador',
      dynasty: currentDynasty.name,
      dynastyId: currentDynasty.id,
      eraName: state.emperor?.eraName ?? '',
      years: state.year,
      dynastyYear: DYNASTY_DURATION,
      deathKey: 'transicao_dinastica',
      deathTitle: 'Fim do Ciclo de 400 Anos',
      epithet: transEpithet,
      chronicleSummary: transChronicle,
    };

    const constructiveFlags = (Array.isArray(state.flags) ? state.flags : []).filter(
      (flag) => !NEGATIVE_FLAGS.has(flag)
    );

    const isPeaceful = direction === 'left';
    const nextStats = isPeaceful
      ? { ceu: 50, povo: 50, exercito: 50, tesouro: 50 }
      : { ceu: 55, povo: 45, exercito: 60, tesouro: 50 };
    const nextFlags = isPeaceful ? constructiveFlags.slice(0, 1) : constructiveFlags;

    const transitionBase = {
      emperor: founder,
      year: 1,
      turn: 0,
      dynastyIndex: nextDynastyIndex,
      dynastyYear: 1,
      dynasty: nextDynasty,
      dynastyChanged: true,
      stats: nextStats,
      flags: nextFlags,
      seenCardIds: [],
      recentCardIds: [],
      queuedCards: [],
      currentCard: null,
      status: 'playing',
      deathCause: null,
      lastDelta: null,
      hadCriticalCrisis: false,
      interregnumYears: 0,
      completedEmperor,
      courtLoyalty: { ...INITIAL_COURT_LOYALTY },
      narrativeTags: [],
      reignHighlights: [],
      dragonSealUsed: false,
      diplomacyCount: 0,
      statsProfile: { ceu: 0, povo: 0, exercito: 0, tesouro: 0, choices: 0 },
      heirArchetypeId: state.heirArchetypeId ?? null,
      reignVow: null,
      relics: normalizeRelics(state.relics),
      activeRelicBuffs: { ...DEFAULT_RELIC_BUFFS },
      activeTrial: null,
      completedTrials: [],
      activeConspiracy: null,
      audienceCooldown: 0,
      timedPacts: [],
      consecutiveShortReigns: 0,
      lastTrialResult: null,
      lastSystemNote: null,
    };

    const { card: openingCard, queuedCards: openingQueue } = drawNextCard(
      transitionBase,
      rng
    );

    return {
      ...transitionBase,
      currentCard: openingCard,
      queuedCards: openingQueue,
    };
  }

  const prevBuffs = normalizeRelicBuffs(state.activeRelicBuffs);
  const effectiveEffects = computeEffectiveEffects(choice.effects || {}, state.flags, {
    heirArchetypeId: state.heirArchetypeId,
    activeRelicBuffs: prevBuffs,
  });
  const nextStats = { ...state.stats };
  const lastDelta = {};

  for (const pillar of PILLAR_LIST) {
    const appliedDelta = effectiveEffects[pillar] ?? 0;
    const prev = state.stats[pillar];
    const next = clampStat(prev + appliedDelta);
    nextStats[pillar] = next;
    lastDelta[pillar] = appliedDelta;
  }

  // Consume one-shot relic shields and tick star map duration
  let nextBuffs = {
    amnestyNext: false,
    silkShieldNext: false,
    starMapTurns: Math.max(0, prevBuffs.starMapTurns - 1),
  };

  // Tick timed pacts / scars (apply subtle per-turn drain and decrement counter)
  let nextTimedPacts = [];
  for (const pact of normalizeTimedPacts(state.timedPacts)) {
    const def = TIMED_PACTS[pact.id];
    if (def?.perTurnEffects) {
      for (const pillar of PILLAR_LIST) {
        const pd = def.perTurnEffects[pillar] ?? 0;
        if (pd !== 0) {
          nextStats[pillar] = clampStat(nextStats[pillar] + pd);
          lastDelta[pillar] = (lastDelta[pillar] ?? 0) + pd;
        }
      }
    }
    if (pact.turnsLeft - 1 > 0) {
      nextTimedPacts.push({ id: pact.id, turnsLeft: pact.turnsLeft - 1 });
    }
  }

  const diplomacySummary = extraContext?.diplomacySummary || state.diplomacySummary || { alliedCount: 0, hostileCount: 0 };
  const alliedCount = Number.isFinite(diplomacySummary.alliedCount) ? diplomacySummary.alliedCount : 0;
  const hostileCount = Number.isFinite(diplomacySummary.hostileCount) ? diplomacySummary.hostileCount : 0;

  let nextAudienceCooldown = Math.max(0, (state.audienceCooldown ?? 0) - 1);
  let nextRelics = normalizeRelics(state.relics);
  let nextHeirlooms = normalizeHeirlooms(state.heirlooms);
  let nextCompletedTrials = Array.isArray(state.completedTrials)
    ? uniqueStrings(state.completedTrials.filter((id) => Boolean(ERA_TRIAL_BY_ID[id])))
    : [];
  let nextActiveTrial = normalizeActiveTrial(state.activeTrial);
  let nextActiveEncounter = normalizeActiveEncounter(state.activeEncounter);
  let nextUsedEncounters = Array.isArray(state.usedEncounters)
    ? uniqueStrings(state.usedEncounters.filter((id) => Boolean(TACTICAL_ENCOUNTER_BY_ID[id])))
    : [];
  let nextAlliedAidUsed = Boolean(state.alliedAidUsed);
  let nextTrialResult = null;
  let nextSystemNote = null;

  // Apply voluntary timed pact attached to temptation choices
  if (choice.addTimedPact && TIMED_PACTS[choice.addTimedPact]) {
    const def = TIMED_PACTS[choice.addTimedPact];
    nextTimedPacts = [
      ...nextTimedPacts.filter((p) => p.id !== choice.addTimedPact),
      { id: choice.addTimedPact, turnsLeft: def.duration },
    ];
    nextSystemNote = `Pacto selado: ${def.label} (${def.duration}t).`;
  }

  // Resolve Trial of Era stage choice if active card belongs to a trial
  let forcedNextCard = null;
  let trialWonThisTurn = false;
  if (state.currentCard.isTrialCard && nextActiveTrial && state.currentCard.trialId === nextActiveTrial.trialId) {
    const trialDef = ERA_TRIAL_BY_ID[nextActiveTrial.trialId];
    const progressDelta = Number.isFinite(choice.progressDelta) ? choice.progressDelta : 18;
    const updatedProgress = clampStat(nextActiveTrial.progress + progressDelta);

    if (trialDef && nextActiveTrial.stageIndex + 1 < trialDef.stages.length) {
      nextActiveTrial = {
        trialId: trialDef.id,
        stageIndex: nextActiveTrial.stageIndex + 1,
        progress: updatedProgress,
      };
      forcedNextCard = getTrialStageCard(trialDef.id, nextActiveTrial.stageIndex);
    } else if (trialDef) {
      // Trial concluded!
      if (updatedProgress >= 65) {
        trialWonThisTurn = true;
        nextCompletedTrials = uniqueStrings([...nextCompletedTrials, trialDef.id]);
        if (trialDef.victoryBonus) {
          for (const pillar of PILLAR_LIST) {
            const vb = trialDef.victoryBonus[pillar] ?? 0;
            if (vb !== 0) {
              nextStats[pillar] = clampStat(nextStats[pillar] + vb);
              lastDelta[pillar] = (lastDelta[pillar] ?? 0) + vb;
            }
          }
        }
        nextRelics = addRelicIfSpace(nextRelics, trialDef.rewardRelic);
        nextTrialResult = {
          trialId: trialDef.id,
          title: trialDef.title,
          won: true,
          rewardRelic: trialDef.rewardRelic,
        };
        nextSystemNote = `Provação vencida: ${trialDef.title}!`;
      } else {
        if (trialDef.failPact && TIMED_PACTS[trialDef.failPact]) {
          nextTimedPacts = [
            ...nextTimedPacts.filter((p) => p.id !== trialDef.failPact),
            { id: trialDef.failPact, turnsLeft: TIMED_PACTS[trialDef.failPact].duration },
          ];
        }
        nextTrialResult = {
          trialId: trialDef.id,
          title: trialDef.title,
          won: false,
          failPact: trialDef.failPact,
        };
        nextSystemNote = `Provação falhou: ${trialDef.title} deixou cicatriz.`;
      }
      nextActiveTrial = null;
    }
  }

  // Resolve 2-stage Tactical Encounter choice
  let clearedConspiracyByEncounter = false;
  if (state.currentCard.isEncounterCard && nextActiveEncounter && state.currentCard.encounterId === nextActiveEncounter.encounterId) {
    const encDef = TACTICAL_ENCOUNTER_BY_ID[nextActiveEncounter.encounterId];
    const nextScore = nextActiveEncounter.score + (choice.correct ? 1 : 0);
    if (encDef && nextActiveEncounter.stageIndex + 1 < encDef.stages.length) {
      nextActiveEncounter = {
        encounterId: encDef.id,
        stageIndex: nextActiveEncounter.stageIndex + 1,
        score: nextScore,
      };
      forcedNextCard = getEncounterStageCard(encDef.id, nextActiveEncounter.stageIndex);
    } else if (encDef) {
      const won = nextScore >= 1;
      nextUsedEncounters = uniqueStrings([...nextUsedEncounters, encDef.id]);
      if (won) {
        for (const [p, d] of Object.entries(encDef.victoryBonus || {})) {
          if (PILLAR_LIST.includes(p)) {
            nextStats[p] = clampStat(nextStats[p] + d);
            lastDelta[p] = (lastDelta[p] ?? 0) + d;
          }
        }
        nextRelics = addRelicIfSpace(nextRelics, encDef.rewardRelic);
        if (encDef.clearsConspiracy) {
          clearedConspiracyByEncounter = true;
        }
        nextSystemNote = encDef.victoryNote;
      } else {
        for (const [p, d] of Object.entries(encDef.defeatPenalty || {})) {
          if (PILLAR_LIST.includes(p)) {
            nextStats[p] = clampStat(nextStats[p] + d);
            lastDelta[p] = (lastDelta[p] ?? 0) + d;
          }
        }
        nextSystemNote = encDef.defeatNote;
      }
      nextActiveEncounter = null;
    }
  }

  let nextFlags = [...state.flags];
  if (Array.isArray(choice.addFlags) && choice.addFlags.length > 0) {
    nextFlags = uniqueStrings([...nextFlags, ...choice.addFlags]);
  }
  if (Array.isArray(choice.removeFlags) && choice.removeFlags.length > 0) {
    const removeSet = new Set(choice.removeFlags);
    nextFlags = nextFlags.filter((flag) => !removeSet.has(flag));
  }

  const nextQueued = [...state.queuedCards];
  if (choice.queueCard && lookupCardById(choice.queueCard.id)) {
    nextQueued.push({
      id: choice.queueCard.id,
      delay: Math.max(1, (choice.queueCard.delay ?? 0) + 1),
    });
  }

  const nextSeen = uniqueStrings([...state.seenCardIds, state.currentCard.id]);
  const nextRecent = [...state.recentCardIds, state.currentCard.id].slice(-RECENT_WINDOW);
  const nextTurn = state.turn + 1;
  const hadCriticalCrisis =
    Boolean(state.hadCriticalCrisis) || getActiveCrises(nextStats).length > 0;

  const nextCourtLoyalty = updateCourtLoyalty(
    state.courtLoyalty,
    state.currentCard.characterId,
    effectiveEffects
  );
  const nextNarrativeTags = mergeNarrativeTags(
    state.narrativeTags,
    extractNarrativeTags(state.currentCard, choice)
  );
  const isDiplomacyChoice = /jap[aã]o|coreia|mong[oó]is|r[uú]ssia|tibete|vietn|portugu|holand|ingl[eê]s|embaixad|emiss[aá]ri|goryeo|silla|gojoseon|dai viet|đại việt|annam|jiaozhi|macau|formosa|cant[aã]o|amur/i.test(
    `${state.currentCard.eventTitle || ''} ${state.currentCard.prompt || ''}`
  );
  const nextDiplomacyCount = (state.diplomacyCount ?? 0) + (isDiplomacyChoice ? 1 : 0);
  let nextHighlights = recordReignHighlight(
    state.reignHighlights,
    state.currentCard,
    choice
  );
  if (nextTrialResult?.won) {
    nextHighlights = recordReignHighlight(
      nextHighlights,
      { eventTitle: `Superou ${nextTrialResult.title}`, id: nextTrialResult.trialId },
      { addFlags: ['_trial'] }
    );
  }

  // Update court conspiracy state (triggers at loyalty <= -3, clears when raised > -3)
  let nextConspiracy = normalizeConspiracy(state.activeConspiracy);
  if (clearedConspiracyByEncounter) {
    nextConspiracy = null;
  }
  if (nextConspiracy) {
    if ((nextCourtLoyalty[nextConspiracy.advisorId] ?? 0) > -3) {
      nextConspiracy = null;
      nextSystemNote = nextSystemNote || 'A conspiração na corte foi desfeita.';
    } else {
      nextConspiracy = { ...nextConspiracy, turnsLeft: nextConspiracy.turnsLeft - 1 };
    }
  } else {
    const hostileAdvisor = Object.entries(nextCourtLoyalty).find(([, val]) => val <= -3);
    if (hostileAdvisor) {
      nextConspiracy = { advisorId: hostileAdvisor[0], turnsLeft: CONSPIRACY_TURNS };
      nextSystemNote = nextSystemNote || 'Sussurros de conspiração rondam o palácio!';
    }
  }

  // Living Diplomacy: allied emergency aid when a pillar is critical (1×/reign), hostile spies stir court
  if (alliedCount >= 1 && !nextAlliedAidUsed) {
    const criticalLow = PILLAR_LIST.find((p) => nextStats[p] > 0 && nextStats[p] <= 20);
    if (criticalLow) {
      nextStats[criticalLow] = clampStat(nextStats[criticalLow] + 10);
      lastDelta[criticalLow] = (lastDelta[criticalLow] ?? 0) + 10;
      nextAlliedAidUsed = true;
      nextSystemNote = nextSystemNote || 'Um reino aliado enviou auxílio emergencial (+10).';
    }
  }
  if (hostileCount >= 2 && !nextConspiracy && !clearedConspiracyByEncounter && rng() < 0.12) {
    const targetKey = 'eunuco';
    nextCourtLoyalty[targetKey] = Math.max(-3, (nextCourtLoyalty[targetKey] ?? 0) - 1);
    nextSystemNote = nextSystemNote || 'Espiões estrangeiros semearam intriga na corte.';
  }

  // Evaluate Reign Vow progress & completion
  let nextReignVow = normalizeReignVow(state.reignVow);
  if (nextReignVow && !nextReignVow.completed) {
    const allBalanced = PILLAR_LIST.every((p) => nextStats[p] >= 25 && nextStats[p] <= 75);
    nextReignVow = {
      ...nextReignVow,
      balancedStreak: allBalanced ? nextReignVow.balancedStreak + 1 : 0,
      trialsWonInReign: nextReignVow.trialsWonInReign + (trialWonThisTurn ? 1 : 0),
    };
  }

  const prevProfile = state.statsProfile || { ceu: 0, povo: 0, exercito: 0, tesouro: 0, choices: 0 };
  const nextStatsProfile = {
    ceu: (prevProfile.ceu ?? 0) + Math.max(0, lastDelta.ceu ?? 0),
    povo: (prevProfile.povo ?? 0) + Math.max(0, lastDelta.povo ?? 0),
    exercito: (prevProfile.exercito ?? 0) + Math.max(0, lastDelta.exercito ?? 0),
    tesouro: (prevProfile.tesouro ?? 0) + Math.max(0, lastDelta.tesouro ?? 0),
    choices: (prevProfile.choices ?? 0) + 1,
  };

  let deathCause = checkDeath(nextStats, rng);
  if (!deathCause && nextConspiracy && nextConspiracy.turnsLeft <= 0) {
    const hasCritical = getActiveCrises(nextStats).length > 0;
    deathCause = hasCritical
      ? { ...DYNASTY_FALL_CONSPIRACY }
      : {
          ...DEATH_SCENARIOS.exercito_high,
          deathType: 'deposicao',
          isDynastyFall: false,
          title: 'Golpe Palaciano',
          subtitle: 'Um conselheiro hostil tomou o salão do trono',
        };
  }

  if (deathCause) {
    const prevShortReigns = Number.isFinite(state.consecutiveShortReigns)
      ? Math.max(0, Math.floor(state.consecutiveShortReigns))
      : 0;
    const isShortReign = state.year <= 4;
    const nextShortReigns = isShortReign ? prevShortReigns + 1 : 0;
    let resolvedDeathCause = {
      ...deathCause,
      deathType: getDeathType(deathCause),
      isDynastyFall: Boolean(deathCause.isDynastyFall) || getDeathType(deathCause) === 'queda_dinastia',
    };

    if (nextShortReigns >= 3 && !resolvedDeathCause.isDynastyFall) {
      resolvedDeathCause = {
        ...resolvedDeathCause,
        deathType: 'queda_dinastia',
        isDynastyFall: true,
        subtitle: 'Três reinados breves seguidos encerraram a linhagem',
      };
    }

    const interregnumYears = INTERREGNUM_MIN + Math.floor(rng() * INTERREGNUM_SPAN);
    const epithet = computeEmperorEpithet({
      years: state.year,
      flags: nextFlags,
      statsProfile: nextStatsProfile,
      diplomacyCount: nextDiplomacyCount,
      hadCriticalCrisis,
      deathCause: resolvedDeathCause,
    });
    const chronicleSummary = buildChronicleSummary({
      emperor: state.emperor,
      years: state.year,
      epithet,
      highlights: nextHighlights,
      flags: nextFlags,
    });
    // Award dynasty heirlooms on major accomplishments
    if (nextTrialResult?.won) {
      if (nextTrialResult.trialId === 'trial_cerco') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'estandarte_fundador');
      if (nextTrialResult.trialId === 'trial_seca') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'grande_canal');
      if (nextTrialResult.trialId === 'trial_palacio') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'cronica_jade');
      if (nextTrialResult.trialId === 'trial_armada') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'bussola_celeste');
    }

    let lostHeirloomTitle = null;
    if (resolvedDeathCause.isDynastyFall) {
      nextHeirlooms = [];
    } else if (resolvedDeathCause.deathType === 'deposicao' && nextHeirlooms.length > 0) {
      const removedId = nextHeirlooms[nextHeirlooms.length - 1];
      lostHeirloomTitle = DYNASTY_HEIRLOOMS[removedId]?.title || null;
      nextHeirlooms = nextHeirlooms.slice(0, -1);
    }

    return {
      ...state,
      stats: nextStats,
      flags: nextFlags,
      seenCardIds: nextSeen,
      recentCardIds: nextRecent,
      queuedCards: nextQueued,
      turn: nextTurn,
      year: state.year,
      dynastyIndex: currentDynastyIndex,
      dynastyYear: currentDynastyYear,
      dynasty: currentDynasty,
      dynastyChanged: false,
      currentCard: null,
      status: 'dead',
      deathCause: { ...resolvedDeathCause, epithet, chronicleSummary, lostHeirloomTitle },
      lastDelta,
      hadCriticalCrisis,
      interregnumYears,
      completedEmperor: null,
      courtLoyalty: nextCourtLoyalty,
      narrativeTags: nextNarrativeTags,
      reignHighlights: nextHighlights,
      diplomacyCount: nextDiplomacyCount,
      statsProfile: nextStatsProfile,
      relics: nextRelics,
      activeRelicBuffs: nextBuffs,
      activeTrial: null,
      completedTrials: nextCompletedTrials,
      activeConspiracy: nextConspiracy,
      audienceCooldown: nextAudienceCooldown,
      timedPacts: nextTimedPacts,
      reignVow: nextReignVow,
      consecutiveShortReigns: resolvedDeathCause.isDynastyFall ? 0 : nextShortReigns,
      heirlooms: nextHeirlooms,
      activeEncounter: null,
      usedEncounters: nextUsedEncounters,
      alliedAidUsed: nextAlliedAidUsed,
      lastTrialResult: nextTrialResult,
      lastSystemNote: nextSystemNote,
    };
  }

  // Organic 2-3 years per decision pacing
  const yearsDelta = rng() < 0.5 ? 2 : 3;
  const nextYear = state.year + yearsDelta;

  if (nextReignVow && !nextReignVow.completed) {
    const vowDef = REIGN_VOWS[nextReignVow.id];
    const probeState = {
      ...state,
      year: nextYear,
      stats: nextStats,
      courtLoyalty: nextCourtLoyalty,
      diplomacyCount: nextDiplomacyCount,
      reignVow: nextReignVow,
    };
    if (vowDef?.check(probeState)) {
      nextReignVow = { ...nextReignVow, completed: true };
      const rewardId = vowDef.rewardRelicId || pickRandomRelic(nextRelics, rng);
      nextRelics = addRelicIfSpace(nextRelics, rewardId);
      nextSystemNote = nextSystemNote || `Voto cumprido: ${vowDef.title}!`;
      nextHighlights = recordReignHighlight(
        nextHighlights,
        { eventTitle: `Voto cumprido: ${vowDef.title}`, id: vowDef.id },
        { addFlags: ['_vow'] }
      );
    }
  }

  // Trigger ceremonial Dynasty Transition card upon reaching year 400
  if (currentDynastyYear + yearsDelta >= DYNASTY_DURATION) {
    const nextDynasty = getDynastyByIndex(currentDynastyIndex + 1);
    const transitionCard = buildTransitionCard(currentDynasty, nextDynasty);
    return {
      ...state,
      emperor: state.emperor,
      stats: nextStats,
      flags: nextFlags,
      seenCardIds: nextSeen,
      recentCardIds: nextRecent,
      queuedCards: nextQueued,
      turn: nextTurn,
      year: nextYear,
      dynastyIndex: currentDynastyIndex,
      dynastyYear: DYNASTY_DURATION,
      dynasty: currentDynasty,
      dynastyChanged: false,
      currentCard: transitionCard,
      lastDelta,
      hadCriticalCrisis,
      interregnumYears: 0,
      completedEmperor: null,
      courtLoyalty: nextCourtLoyalty,
      narrativeTags: nextNarrativeTags,
      reignHighlights: nextHighlights,
      diplomacyCount: nextDiplomacyCount,
      statsProfile: nextStatsProfile,
      relics: nextRelics,
      activeRelicBuffs: nextBuffs,
      activeTrial: null,
      completedTrials: nextCompletedTrials,
      activeConspiracy: nextConspiracy,
      audienceCooldown: nextAudienceCooldown,
      timedPacts: nextTimedPacts,
      reignVow: nextReignVow,
      lastTrialResult: nextTrialResult,
      lastSystemNote: nextSystemNote,
    };
  }

  const nextDynastyYear = currentDynastyYear + yearsDelta;

  // Award Dynasty Heirlooms for lasting milestones
  if (nextTrialResult?.won) {
    if (nextTrialResult.trialId === 'trial_cerco') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'estandarte_fundador');
    if (nextTrialResult.trialId === 'trial_seca') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'grande_canal');
    if (nextTrialResult.trialId === 'trial_palacio') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'cronica_jade');
    if (nextTrialResult.trialId === 'trial_armada') nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'bussola_celeste');
  }
  if (nextDynastyYear >= 100) nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'estandarte_fundador');
  if (nextDynastyYear >= 200) nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'grande_canal');
  if (nextReignVow?.completed) nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'cronica_jade');
  if (alliedCount >= 3) nextHeirlooms = addHeirloomIfMissing(nextHeirlooms, 'bussola_celeste');

  // Trigger a new Era Trial when crossing its historical year threshold (after turn 3)
  if (!forcedNextCard && !nextActiveTrial && !nextActiveEncounter && !nextTrialResult && nextTurn >= 4) {
    const nextTrialDef = ERA_TRIALS.find(
      (t) => nextDynastyYear >= t.triggerYear && !nextCompletedTrials.includes(t.id)
    );
    if (nextTrialDef) {
      nextActiveTrial = { trialId: nextTrialDef.id, stageIndex: 0, progress: 25 };
      forcedNextCard = getTrialStageCard(nextTrialDef.id, 0);
      nextSystemNote = nextSystemNote || `Provação de Era: ${nextTrialDef.title}`;
    }
  }

  // Trigger a 2-stage Tactical Encounter organically during danger or intrigue
  if (!forcedNextCard && !nextActiveTrial && !nextActiveEncounter && nextTurn >= 5 && rng() < 0.28) {
    const wantsWar =
      !nextUsedEncounters.includes('war_council') &&
      (nextStats.exercito <= 28 || nextFlags.includes('guerra_norte'));
    const wantsTrial =
      !nextUsedEncounters.includes('imperial_trial') &&
      (Boolean(nextConspiracy) || Object.values(nextCourtLoyalty).some((v) => v <= -2));
    const pickEnc = wantsTrial ? 'imperial_trial' : wantsWar ? 'war_council' : null;
    if (pickEnc) {
      nextActiveEncounter = { encounterId: pickEnc, stageIndex: 0, score: 0 };
      forcedNextCard = getEncounterStageCard(pickEnc, 0);
      nextSystemNote = nextSystemNote || TACTICAL_ENCOUNTER_BY_ID[pickEnc].title;
    }
  }

  const intermediateState = {
    ...state,
    emperor: state.emperor,
    stats: nextStats,
    flags: nextFlags,
    seenCardIds: nextSeen,
    recentCardIds: nextRecent,
    queuedCards: nextQueued,
    turn: nextTurn,
    year: nextYear,
    dynastyIndex: currentDynastyIndex,
    dynastyYear: nextDynastyYear,
    dynasty: currentDynasty,
    dynastyChanged: false,
    lastDelta,
    hadCriticalCrisis,
    interregnumYears: 0,
    completedEmperor: null,
    courtLoyalty: nextCourtLoyalty,
    narrativeTags: nextNarrativeTags,
    reignHighlights: nextHighlights,
    diplomacyCount: nextDiplomacyCount,
    statsProfile: nextStatsProfile,
    relics: nextRelics,
    activeRelicBuffs: nextBuffs,
    activeTrial: nextActiveTrial,
    completedTrials: nextCompletedTrials,
    activeConspiracy: nextConspiracy,
    audienceCooldown: nextAudienceCooldown,
    timedPacts: nextTimedPacts,
    reignVow: nextReignVow,
    heirlooms: nextHeirlooms,
    activeEncounter: nextActiveEncounter,
    usedEncounters: nextUsedEncounters,
    alliedAidUsed: nextAlliedAidUsed,
    lastTrialResult: nextTrialResult,
    lastSystemNote: nextSystemNote,
  };

  if (forcedNextCard) {
    return {
      ...intermediateState,
      currentCard: forcedNextCard,
      queuedCards: nextQueued,
    };
  }

  const { card: nextCard, queuedCards: finalQueue } = drawNextCard(intermediateState, rng);

  return {
    ...intermediateState,
    currentCard: nextCard,
    queuedCards: finalQueue,
  };
}

// Activatable imperial relic power (max 3 held per reign)
export function invokeRelic(state, relicId, rng = Math.random) {
  if (!state || state.status !== 'playing' || !RELICS[relicId]) {
    return state;
  }
  const currentRelics = normalizeRelics(state.relics);
  if (!currentRelics.includes(relicId)) {
    return state;
  }
  const remainingRelics = currentRelics.filter((id) => id !== relicId);
  const buffs = normalizeRelicBuffs(state.activeRelicBuffs);

  if (relicId === 'selo_anistia') {
    return {
      ...state,
      relics: remainingRelics,
      activeRelicBuffs: { ...buffs, amnestyNext: true },
      lastSystemNote: 'Selo de Anistia ativo: perdas de Povo e Céu anuladas na próxima escolha.',
    };
  }

  if (relicId === 'cofre_seda') {
    const nextStats = {
      ...state.stats,
      tesouro: clampStat((state.stats?.tesouro ?? 50) + 14),
    };
    return {
      ...state,
      stats: nextStats,
      lastDelta: { ceu: 0, povo: 0, exercito: 0, tesouro: 14 },
      relics: remainingRelics,
      activeRelicBuffs: { ...buffs, silkShieldNext: true },
      lastSystemNote: 'Cofre da Seda aberto: +14 Tesouro e proteção na próxima carta.',
    };
  }

  if (relicId === 'mapa_estrelas') {
    return {
      ...state,
      relics: remainingRelics,
      activeRelicBuffs: { ...buffs, starMapTurns: Math.max(buffs.starMapTurns, 3) },
      lastSystemNote: 'Mapa das Estrelas aberto: efeitos exatos revelados por 3 cartas.',
    };
  }

  if (relicId === 'espada_imperial') {
    if (!state.currentCard || state.currentCard.id === DYNASTY_TRANSITION_CARD.id) {
      return state;
    }
    const nextStats = {
      ...state.stats,
      ceu: clampStat((state.stats?.ceu ?? 50) - 4),
    };
    const nextRecent = [...(state.recentCardIds || []), state.currentCard.id].slice(-RECENT_WINDOW);
    const clearedConspiracy = Boolean(state.activeConspiracy);
    const intermediate = {
      ...state,
      stats: nextStats,
      lastDelta: { ceu: -4, povo: 0, exercito: 0, tesouro: 0 },
      relics: remainingRelics,
      recentCardIds: nextRecent,
      activeConspiracy: null,
      lastSystemNote: clearedConspiracy
        ? 'Espada Imperial erguida: carta encerrada e conspiração esmagada (−4 Céu).'
        : 'Espada Imperial erguida: audiência encerrada (−4 Céu).',
    };
    if (state.currentCard.isTrialCard && state.activeTrial) {
      const trialDef = ERA_TRIAL_BY_ID[state.activeTrial.trialId];
      if (trialDef) {
        const nextProgress = clampStat(state.activeTrial.progress + 20);
        const nextIdx = state.activeTrial.stageIndex + 1;
        if (nextIdx < trialDef.stages.length) {
          return {
            ...intermediate,
            activeTrial: { ...state.activeTrial, stageIndex: nextIdx, progress: nextProgress },
            currentCard: getTrialStageCard(trialDef.id, nextIdx),
          };
        }
      }
    }
    const { card: nextCard, queuedCards: finalQueue } = drawNextCard(intermediate, rng);
    return {
      ...intermediate,
      currentCard: nextCard,
      queuedCards: finalQueue,
    };
  }

  return state;
}

// Private Court Audience action (cooldown between uses)
export function performCourtAudience(state, advisorId, actionId) {
  if (!state || state.status !== 'playing') return state;
  if ((state.audienceCooldown ?? 0) > 0) return state;
  const action = COURT_AUDIENCE_ACTIONS[actionId];
  if (!action || typeof advisorId !== 'string' || !(advisorId in INITIAL_COURT_LOYALTY)) {
    return state;
  }

  const loyaltyMap = normalizeCourtLoyalty(state.courtLoyalty);
  const currentLoyalty = loyaltyMap[advisorId] ?? 0;

  if (actionId === 'favor' && currentLoyalty < (action.requiresLoyalty ?? 2)) {
    return state;
  }

  const nextStats = { ...state.stats };
  const lastDelta = { ceu: 0, povo: 0, exercito: 0, tesouro: 0 };
  const nextLoyalty = { ...loyaltyMap };
  let nextBuffs = normalizeRelicBuffs(state.activeRelicBuffs);
  let nextConspiracy = normalizeConspiracy(state.activeConspiracy);
  let note = '';

  if (actionId === 'acalmar') {
    nextLoyalty[advisorId] = Math.min(3, currentLoyalty + (action.loyaltyDelta ?? 2));
    for (const [p, d] of Object.entries(action.effects || {})) {
      if (PILLAR_LIST.includes(p)) {
        nextStats[p] = clampStat(nextStats[p] + d);
        lastDelta[p] += d;
      }
    }
    if (nextConspiracy?.advisorId === advisorId && nextLoyalty[advisorId] > -3) {
      nextConspiracy = null;
    }
    note = 'Audiência privada: confiança restaurada na corte.';
  } else if (actionId === 'favor') {
    nextLoyalty[advisorId] = Math.max(-3, currentLoyalty + (action.loyaltyDelta ?? -1));
    const favor = getAdvisorFavorEffects(advisorId);
    for (const [p, d] of Object.entries(favor.stats || {})) {
      if (PILLAR_LIST.includes(p)) {
        nextStats[p] = clampStat(nextStats[p] + d);
        lastDelta[p] += d;
      }
    }
    if (favor.starMapTurns) {
      nextBuffs = { ...nextBuffs, starMapTurns: Math.max(nextBuffs.starMapTurns, favor.starMapTurns) };
    }
    note = favor.note;
  } else if (actionId === 'expurgar') {
    nextLoyalty[advisorId] = action.loyaltyResetTo ?? 0;
    for (const [p, d] of Object.entries(action.effects || {})) {
      if (PILLAR_LIST.includes(p)) {
        nextStats[p] = clampStat(nextStats[p] + d);
        lastDelta[p] += d;
      }
    }
    if (nextConspiracy?.advisorId === advisorId) {
      nextConspiracy = null;
    }
    note = 'Expurgo decretado: intriga silenciada (−6 Céu).';
  }

  return {
    ...state,
    stats: nextStats,
    lastDelta,
    courtLoyalty: nextLoyalty,
    activeRelicBuffs: nextBuffs,
    activeConspiracy: nextConspiracy,
    audienceCooldown: COURT_AUDIENCE_COOLDOWN,
    lastSystemNote: note,
  };
}

// One-time Imperial Dragon Seal power per reign: calm the most extreme pillar & defer the current card
export function invokeDragonSeal(state, rng = Math.random) {
  if (
    !state ||
    state.status !== 'playing' ||
    state.dragonSealUsed ||
    !state.currentCard ||
    state.currentCard.id === DYNASTY_TRANSITION_CARD.id
  ) {
    return state;
  }

  let worstPillar = 'ceu';
  let maxDist = -1;
  for (const pillar of PILLAR_LIST) {
    const val = state.stats?.[pillar] ?? 50;
    const dist = Math.abs(val - 50);
    if (dist > maxDist) {
      maxDist = dist;
      worstPillar = pillar;
    }
  }

  const currentVal = state.stats?.[worstPillar] ?? 50;
  const calmDelta = currentVal < 50 ? Math.min(10, 50 - currentVal) : currentVal > 50 ? -Math.min(10, currentVal - 50) : 0;
  const nextStats = {
    ...state.stats,
    [worstPillar]: clampStat(currentVal + calmDelta),
  };
  const lastDelta = {
    ceu: 0,
    povo: 0,
    exercito: 0,
    tesouro: 0,
    [worstPillar]: calmDelta,
  };

  // Defer current card slightly only if it belongs to deck
  const nextQueued = [...(Array.isArray(state.queuedCards) ? state.queuedCards : [])];
  if (lookupCardById(state.currentCard.id) && !state.currentCard.isLegacyCard) {
    nextQueued.push({ id: state.currentCard.id, delay: 3 });
  }
  const nextRecent = [...(Array.isArray(state.recentCardIds) ? state.recentCardIds : []), state.currentCard.id].slice(-RECENT_WINDOW);

  const intermediate = {
    ...state,
    stats: nextStats,
    lastDelta,
    recentCardIds: nextRecent,
    queuedCards: nextQueued,
    dragonSealUsed: true,
    reignHighlights: recordReignHighlight(
      state.reignHighlights,
      { eventTitle: 'Selo do Dragão invocado', id: 'dragon_seal' },
      { addFlags: ['_seal'] }
    ),
  };

  const { card: nextCard, queuedCards: finalQueue } = drawNextCard(intermediate, rng);
  return {
    ...intermediate,
    currentCard: nextCard,
    queuedCards: finalQueue,
  };
}

export function evaluateMissions(state, activeMissionIds = [], completedMissionIds = []) {
  const activeCrises = getActiveCrises(state?.stats);
  const completedSet = new Set(Array.isArray(completedMissionIds) ? completedMissionIds : []);
  const stillActive = [];
  const newlyCompleted = [];

  for (const id of Array.isArray(activeMissionIds) ? activeMissionIds : []) {
    const mission = getMissionById(id);
    if (!mission || completedSet.has(id)) continue;

    let done = false;
    try {
      done = Boolean(mission.check(state, activeCrises));
    } catch {
      done = false;
    }

    if (done) {
      completedSet.add(id);
      newlyCompleted.push(mission);
    } else {
      stillActive.push(id);
    }
  }

  const nextCompleted = Array.from(completedSet);
  const dynastyId = state?.dynasty?.id ?? getDynastyByIndex(state?.dynastyIndex ?? 0).id;
  const nextActive = refillActiveMissions(stillActive, nextCompleted, dynastyId, 3);

  return {
    activeMissionIds: nextActive,
    completedMissionIds: nextCompleted,
    newlyCompleted,
  };
}

export function serializeReign(gameState) {
  if (!gameState || gameState.status !== 'playing' || !gameState.currentCard) {
    return null;
  }

  return {
    emperor: gameState.emperor,
    year: gameState.year,
    turn: gameState.turn,
    dynastyIndex: normalizeDynastyIndex(gameState.dynastyIndex ?? 0),
    dynastyYear: normalizeDynastyYear(gameState.dynastyYear ?? 1),
    dynastyChanged: Boolean(gameState.dynastyChanged),
    stats: {
      ceu: clampStat(gameState.stats?.ceu ?? 50),
      povo: clampStat(gameState.stats?.povo ?? 50),
      exercito: clampStat(gameState.stats?.exercito ?? 50),
      tesouro: clampStat(gameState.stats?.tesouro ?? 50),
    },
    flags: Array.isArray(gameState.flags) ? uniqueStrings(gameState.flags.filter((f) => typeof f === 'string')) : [],
    seenCardIds: Array.isArray(gameState.seenCardIds)
      ? uniqueStrings(gameState.seenCardIds.filter((id) => typeof id === 'string'))
      : [],
    recentCardIds: Array.isArray(gameState.recentCardIds)
      ? gameState.recentCardIds.filter((id) => typeof id === 'string').slice(-RECENT_WINDOW)
      : [],
    queuedCards: Array.isArray(gameState.queuedCards)
      ? gameState.queuedCards
          .filter((entry) => entry && typeof entry.id === 'string' && Number.isFinite(entry.delay))
          .map((entry) => ({ id: entry.id, delay: Math.max(0, Math.floor(entry.delay)) }))
      : [],
    currentCardId: gameState.currentCard.id,
    hadCriticalCrisis: Boolean(gameState.hadCriticalCrisis),
    lastDelta: gameState.lastDelta ?? null,
    courtLoyalty: normalizeCourtLoyalty(gameState.courtLoyalty),
    narrativeTags: Array.isArray(gameState.narrativeTags) ? gameState.narrativeTags.slice(-12) : [],
    reignHighlights: Array.isArray(gameState.reignHighlights) ? gameState.reignHighlights.slice(0, 4) : [],
    dragonSealUsed: Boolean(gameState.dragonSealUsed),
    diplomacyCount: Number.isFinite(gameState.diplomacyCount) ? gameState.diplomacyCount : 0,
    statsProfile: gameState.statsProfile || { ceu: 0, povo: 0, exercito: 0, tesouro: 0, choices: 0 },
    heirArchetypeId: gameState.heirArchetypeId ?? null,
    reignVow: normalizeReignVow(gameState.reignVow),
    relics: normalizeRelics(gameState.relics),
    activeRelicBuffs: normalizeRelicBuffs(gameState.activeRelicBuffs),
    activeTrial: normalizeActiveTrial(gameState.activeTrial),
    completedTrials: Array.isArray(gameState.completedTrials)
      ? uniqueStrings(gameState.completedTrials.filter((id) => Boolean(ERA_TRIAL_BY_ID[id])))
      : [],
    activeConspiracy: normalizeConspiracy(gameState.activeConspiracy),
    audienceCooldown: Number.isFinite(gameState.audienceCooldown) ? Math.max(0, Math.floor(gameState.audienceCooldown)) : 0,
    timedPacts: normalizeTimedPacts(gameState.timedPacts),
    consecutiveShortReigns: Number.isFinite(gameState.consecutiveShortReigns)
      ? Math.max(0, Math.floor(gameState.consecutiveShortReigns))
      : 0,
    heirlooms: normalizeHeirlooms(gameState.heirlooms),
    activeEncounter: normalizeActiveEncounter(gameState.activeEncounter),
    usedEncounters: Array.isArray(gameState.usedEncounters)
      ? uniqueStrings(gameState.usedEncounters.filter((id) => Boolean(TACTICAL_ENCOUNTER_BY_ID[id])))
      : [],
    alliedAidUsed: Boolean(gameState.alliedAidUsed),
  };
}

export function rehydrateReign(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') {
    return null;
  }
  if (typeof snapshot.currentCardId !== 'string' || !lookupCardById(snapshot.currentCardId)) {
    return null;
  }
  if (!snapshot.emperor || typeof snapshot.emperor !== 'object' || !snapshot.emperor.name) {
    return null;
  }
  if (!snapshot.stats || typeof snapshot.stats !== 'object') {
    return null;
  }

  for (const pillar of PILLAR_LIST) {
    const val = snapshot.stats[pillar];
    if (typeof val !== 'number' || !Number.isFinite(val)) {
      return null;
    }
  }

  const dynastyIndex = normalizeDynastyIndex(snapshot.dynastyIndex ?? 0);
  const dynastyYear = normalizeDynastyYear(snapshot.dynastyYear ?? 1);
  const dynasty = getDynastyByIndex(dynastyIndex);

  let currentCard = lookupCardById(snapshot.currentCardId);
  if (currentCard.id === DYNASTY_TRANSITION_CARD.id) {
    currentCard = buildTransitionCard(dynasty, getDynastyByIndex(dynastyIndex + 1));
  }

  return {
    emperor: { ...snapshot.emperor },
    year: Number.isFinite(snapshot.year) && snapshot.year >= 1 ? Math.floor(snapshot.year) : 1,
    turn: Number.isFinite(snapshot.turn) && snapshot.turn >= 0 ? Math.floor(snapshot.turn) : 0,
    dynastyIndex,
    dynastyYear,
    dynasty,
    dynastyChanged: Boolean(snapshot.dynastyChanged),
    stats: {
      ceu: clampStat(snapshot.stats.ceu),
      povo: clampStat(snapshot.stats.povo),
      exercito: clampStat(snapshot.stats.exercito),
      tesouro: clampStat(snapshot.stats.tesouro),
    },
    flags: Array.isArray(snapshot.flags) ? uniqueStrings(snapshot.flags.filter((f) => typeof f === 'string')) : [],
    seenCardIds: Array.isArray(snapshot.seenCardIds)
      ? uniqueStrings(snapshot.seenCardIds.filter((id) => typeof id === 'string'))
      : [],
    recentCardIds: Array.isArray(snapshot.recentCardIds)
      ? snapshot.recentCardIds.filter((id) => typeof id === 'string').slice(-RECENT_WINDOW)
      : [],
    queuedCards: Array.isArray(snapshot.queuedCards)
      ? snapshot.queuedCards
          .filter(
            (entry) =>
              entry &&
              typeof entry.id === 'string' &&
              Boolean(lookupCardById(entry.id)) &&
              Number.isFinite(entry.delay)
          )
          .map((entry) => ({ id: entry.id, delay: Math.max(0, Math.floor(entry.delay)) }))
      : [],
    currentCard,
    status: 'playing',
    deathCause: null,
    lastDelta: snapshot.lastDelta && typeof snapshot.lastDelta === 'object' ? snapshot.lastDelta : null,
    hadCriticalCrisis: Boolean(snapshot.hadCriticalCrisis),
    interregnumYears: 0,
    completedEmperor: null,
    courtLoyalty: normalizeCourtLoyalty(snapshot.courtLoyalty),
    narrativeTags: Array.isArray(snapshot.narrativeTags)
      ? snapshot.narrativeTags.filter((t) => typeof t === 'string').slice(-12)
      : [],
    reignHighlights: Array.isArray(snapshot.reignHighlights)
      ? snapshot.reignHighlights.filter((h) => typeof h === 'string').slice(0, 4)
      : [],
    dragonSealUsed: Boolean(snapshot.dragonSealUsed),
    diplomacyCount: Number.isFinite(snapshot.diplomacyCount) ? snapshot.diplomacyCount : 0,
    statsProfile: snapshot.statsProfile && typeof snapshot.statsProfile === 'object'
      ? {
          ceu: Number.isFinite(snapshot.statsProfile.ceu) ? snapshot.statsProfile.ceu : 0,
          povo: Number.isFinite(snapshot.statsProfile.povo) ? snapshot.statsProfile.povo : 0,
          exercito: Number.isFinite(snapshot.statsProfile.exercito) ? snapshot.statsProfile.exercito : 0,
          tesouro: Number.isFinite(snapshot.statsProfile.tesouro) ? snapshot.statsProfile.tesouro : 0,
          choices: Number.isFinite(snapshot.statsProfile.choices) ? snapshot.statsProfile.choices : 0,
        }
      : { ceu: 0, povo: 0, exercito: 0, tesouro: 0, choices: 0 },
    heirArchetypeId:
      snapshot.heirArchetypeId && HEIR_ARCHETYPES[snapshot.heirArchetypeId]
        ? snapshot.heirArchetypeId
        : null,
    reignVow: normalizeReignVow(snapshot.reignVow),
    relics: normalizeRelics(snapshot.relics),
    activeRelicBuffs: normalizeRelicBuffs(snapshot.activeRelicBuffs),
    activeTrial: normalizeActiveTrial(snapshot.activeTrial),
    completedTrials: Array.isArray(snapshot.completedTrials)
      ? uniqueStrings(snapshot.completedTrials.filter((id) => Boolean(ERA_TRIAL_BY_ID[id])))
      : [],
    activeConspiracy: normalizeConspiracy(snapshot.activeConspiracy),
    audienceCooldown: Number.isFinite(snapshot.audienceCooldown) ? Math.max(0, Math.floor(snapshot.audienceCooldown)) : 0,
    timedPacts: normalizeTimedPacts(snapshot.timedPacts),
    consecutiveShortReigns: Number.isFinite(snapshot.consecutiveShortReigns)
      ? Math.max(0, Math.floor(snapshot.consecutiveShortReigns))
      : 0,
    heirlooms: normalizeHeirlooms(snapshot.heirlooms),
    activeEncounter: normalizeActiveEncounter(snapshot.activeEncounter),
    usedEncounters: Array.isArray(snapshot.usedEncounters)
      ? uniqueStrings(snapshot.usedEncounters.filter((id) => Boolean(TACTICAL_ENCOUNTER_BY_ID[id])))
      : [],
    alliedAidUsed: Boolean(snapshot.alliedAidUsed),
    lastTrialResult: null,
    lastSystemNote: null,
  };
}

const VALID_DYNASTY_IDS = new Set(DYNASTIES.map((d) => d.id));

export function normalizeUnlockedDynasties(unlockedIds = [], lineage = []) {
  const firstId = DYNASTIES[0].id;
  const result = new Set([firstId]);

  if (Array.isArray(unlockedIds)) {
    for (const id of unlockedIds) {
      if (typeof id === 'string' && VALID_DYNASTY_IDS.has(id)) {
        result.add(id);
      }
    }
  }

  if (Array.isArray(lineage)) {
    for (const entry of lineage) {
      const id = entry?.dynastyId;
      if (typeof id === 'string' && VALID_DYNASTY_IDS.has(id)) {
        result.add(id);
      }
    }
  }

  return Array.from(result);
}

export function loadPersistence() {
  const defaults = {
    bestYears: 0,
    lineage: [],
    dynastyIndex: 0,
    dynastyYear: 1,
    activeReign: null,
    activeMissionIds: [],
    completedMissionIds: [],
    seenEventIds: [],
    unlockedDynastyIds: [DYNASTIES[0].id],
    diplomacyLog: {},
    completedTrialsByDynasty: {},
    goldenAgeDynasties: [],
    consecutiveShortReigns: 0,
    heirloomsByDynasty: {},
  };
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return defaults;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return defaults;
    }
    const lineage = Array.isArray(parsed.lineage) ? parsed.lineage : [];
    return {
      bestYears: Number.isFinite(parsed.bestYears) ? parsed.bestYears : 0,
      lineage,
      dynastyIndex: normalizeDynastyIndex(parsed.dynastyIndex ?? 0),
      dynastyYear: normalizeDynastyYear(parsed.dynastyYear ?? 1),
      activeReign: parsed.activeReign && typeof parsed.activeReign === 'object' ? parsed.activeReign : null,
      activeMissionIds: Array.isArray(parsed.activeMissionIds)
        ? parsed.activeMissionIds.filter((id) => typeof id === 'string')
        : [],
      completedMissionIds: Array.isArray(parsed.completedMissionIds)
        ? parsed.completedMissionIds.filter((id) => typeof id === 'string')
        : [],
      seenEventIds: Array.isArray(parsed.seenEventIds)
        ? uniqueStrings(parsed.seenEventIds.filter((id) => typeof id === 'string'))
        : [],
      unlockedDynastyIds: normalizeUnlockedDynasties(parsed.unlockedDynastyIds, lineage),
      diplomacyLog: parsed.diplomacyLog && typeof parsed.diplomacyLog === 'object' ? parsed.diplomacyLog : {},
      completedTrialsByDynasty:
        parsed.completedTrialsByDynasty && typeof parsed.completedTrialsByDynasty === 'object'
          ? parsed.completedTrialsByDynasty
          : {},
      goldenAgeDynasties: Array.isArray(parsed.goldenAgeDynasties)
        ? uniqueStrings(parsed.goldenAgeDynasties.filter((id) => VALID_DYNASTY_IDS.has(id)))
        : [],
      consecutiveShortReigns: Number.isFinite(parsed.consecutiveShortReigns)
        ? Math.max(0, Math.floor(parsed.consecutiveShortReigns))
        : 0,
      heirloomsByDynasty:
        parsed.heirloomsByDynasty && typeof parsed.heirloomsByDynasty === 'object'
          ? parsed.heirloomsByDynasty
          : {},
    };
  } catch {
    return defaults;
  }
}

export function savePersistence(data = {}) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    const lineage = Array.isArray(data.lineage) ? data.lineage : [];
    const payload = {
      bestYears: Number.isFinite(data.bestYears) ? data.bestYears : 0,
      lineage,
      dynastyIndex: normalizeDynastyIndex(data.dynastyIndex ?? 0),
      dynastyYear: normalizeDynastyYear(data.dynastyYear ?? 1),
      activeReign: data.activeReign ?? null,
      activeMissionIds: Array.isArray(data.activeMissionIds) ? data.activeMissionIds : [],
      completedMissionIds: Array.isArray(data.completedMissionIds) ? data.completedMissionIds : [],
      seenEventIds: Array.isArray(data.seenEventIds)
        ? uniqueStrings(data.seenEventIds.filter((id) => typeof id === 'string'))
        : [],
      unlockedDynastyIds: normalizeUnlockedDynasties(data.unlockedDynastyIds, lineage),
      diplomacyLog: data.diplomacyLog && typeof data.diplomacyLog === 'object' ? data.diplomacyLog : {},
      completedTrialsByDynasty:
        data.completedTrialsByDynasty && typeof data.completedTrialsByDynasty === 'object'
          ? data.completedTrialsByDynasty
          : {},
      goldenAgeDynasties: Array.isArray(data.goldenAgeDynasties)
        ? uniqueStrings(data.goldenAgeDynasties.filter((id) => VALID_DYNASTY_IDS.has(id)))
        : [],
      consecutiveShortReigns: Number.isFinite(data.consecutiveShortReigns)
        ? Math.max(0, Math.floor(data.consecutiveShortReigns))
        : 0,
      heirloomsByDynasty:
        data.heirloomsByDynasty && typeof data.heirloomsByDynasty === 'object'
          ? data.heirloomsByDynasty
          : {},
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota/privacy mode errors
  }
}
