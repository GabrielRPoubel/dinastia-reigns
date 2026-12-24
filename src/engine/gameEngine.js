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
  CRISIS_BADGES,
  DEATH_SCENARIOS,
  DYNASTIES,
  DYNASTY_DURATION,
  FLAG_EFFECTS,
  generateEmperor,
  getDeathScenariosFor,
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
  return getLoadedCardById(cardId);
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

export function computeEffectiveEffects(rawEffects = {}, flags = []) {
  const result = {};
  const safeFlags = Array.isArray(flags) ? flags : [];

  for (const pillar of PILLAR_LIST) {
    const rawDelta = rawEffects?.[pillar] ?? 0;
    if (!Number.isFinite(rawDelta) || rawDelta === 0) {
      if (pillar in (rawEffects || {})) {
        result[pillar] = 0;
      }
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

export function getImpactIndicators(choiceEffects = {}, flags = []) {
  const effective = computeEffectiveEffects(choiceEffects, flags);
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
  for (const pillar of PILLAR_LIST) {
    const val = stats[pillar];
    if (val <= 0) {
      if (!worst || val < worst.value) {
        worst = { value: val, pillar, extreme: 'low' };
      }
    } else if (val >= 100) {
      if (!worst || 100 - val < worst.value) {
        worst = { value: 100 - val, pillar, extreme: 'high' };
      }
    }
  }
  if (!worst) return null;

  const candidates = getDeathScenariosFor(worst.pillar, worst.extreme);
  if (candidates.length === 0) {
    return DEATH_SCENARIOS[`${worst.pillar}_${worst.extreme}`] ?? null;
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

  // 2. Filter eligible cards from general deck scoped to the active dynasty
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
  const emperor = generateEmperor(reignNumber, dynastyIndex, previousEmperor);

  const initialState = {
    emperor,
    year: 1,
    turn: 0,
    dynastyIndex,
    dynastyYear,
    dynasty,
    dynastyChanged,
    stats: { ...INITIAL_STATS },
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

export function applyChoice(state, direction, rng = Math.random) {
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

  const effectiveEffects = computeEffectiveEffects(choice.effects || {}, state.flags);
  const nextStats = { ...state.stats };
  const lastDelta = {};

  for (const pillar of PILLAR_LIST) {
    const appliedDelta = effectiveEffects[pillar] ?? 0;
    const prev = state.stats[pillar];
    const next = clampStat(prev + appliedDelta);
    nextStats[pillar] = next;
    lastDelta[pillar] = appliedDelta;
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
  const nextHighlights = recordReignHighlight(
    state.reignHighlights,
    state.currentCard,
    choice
  );
  const prevProfile = state.statsProfile || { ceu: 0, povo: 0, exercito: 0, tesouro: 0, choices: 0 };
  const nextStatsProfile = {
    ceu: (prevProfile.ceu ?? 0) + Math.max(0, lastDelta.ceu ?? 0),
    povo: (prevProfile.povo ?? 0) + Math.max(0, lastDelta.povo ?? 0),
    exercito: (prevProfile.exercito ?? 0) + Math.max(0, lastDelta.exercito ?? 0),
    tesouro: (prevProfile.tesouro ?? 0) + Math.max(0, lastDelta.tesouro ?? 0),
    choices: (prevProfile.choices ?? 0) + 1,
  };

  const deathCause = checkDeath(nextStats, rng);
  if (deathCause) {
    const interregnumYears = INTERREGNUM_MIN + Math.floor(rng() * INTERREGNUM_SPAN);
    const epithet = computeEmperorEpithet({
      years: state.year,
      flags: nextFlags,
      statsProfile: nextStatsProfile,
      diplomacyCount: nextDiplomacyCount,
      hadCriticalCrisis,
      deathCause,
    });
    const chronicleSummary = buildChronicleSummary({
      emperor: state.emperor,
      years: state.year,
      epithet,
      highlights: nextHighlights,
      flags: nextFlags,
    });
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
      deathCause: { ...deathCause, epithet, chronicleSummary },
      lastDelta,
      hadCriticalCrisis,
      interregnumYears,
      completedEmperor: null,
      courtLoyalty: nextCourtLoyalty,
      narrativeTags: nextNarrativeTags,
      reignHighlights: nextHighlights,
      diplomacyCount: nextDiplomacyCount,
      statsProfile: nextStatsProfile,
    };
  }

  // Organic 2-3 years per decision pacing
  const yearsDelta = rng() < 0.5 ? 2 : 3;
  const nextYear = state.year + yearsDelta;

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
    };
  }

  const nextDynastyYear = currentDynastyYear + yearsDelta;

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
  };

  const { card: nextCard, queuedCards: finalQueue } = drawNextCard(intermediateState, rng);

  return {
    ...intermediateState,
    currentCard: nextCard,
    queuedCards: finalQueue,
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
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota/privacy mode errors
  }
}
