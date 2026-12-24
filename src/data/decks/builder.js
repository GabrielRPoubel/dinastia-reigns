// =============================================================================
// CONSTRUTOR MODULAR DE EVENTOS E BARALHOS DINÁSTICOS
// Cada evento histórico expande-se em 5 cartas em arco diamante:
//   intro (1) -> branchLeft (2a) | branchRight (2b) -> climax (3) -> epilogue (4)
// =============================================================================

const STAGE_KEYS = [
  { prop: 'intro', suffix: '1', isFollowUp: false },
  { prop: 'branchLeft', suffix: '2a', isFollowUp: true },
  { prop: 'branchRight', suffix: '2b', isFollowUp: true },
  { prop: 'climax', suffix: '3', isFollowUp: true },
  { prop: 'epilogue', suffix: '4', isFollowUp: true },
];

function normalizeChoice(rawChoice, defaultQueueId, defaultDelay = 1) {
  if (Array.isArray(rawChoice)) {
    const [label, effects, extra] = rawChoice;
    const choice = {
      label,
      effects: effects || {},
    };
    if (extra && typeof extra === 'object') {
      if (Array.isArray(extra.addFlags)) choice.addFlags = extra.addFlags;
      if (Array.isArray(extra.removeFlags)) choice.removeFlags = extra.removeFlags;
      if (extra.queueCard) choice.queueCard = extra.queueCard;
    }
    if (!choice.queueCard && defaultQueueId) {
      choice.queueCard = { id: defaultQueueId, delay: defaultDelay };
    }
    return choice;
  }

  const choice = {
    label: rawChoice.label,
    effects: rawChoice.effects || {},
  };
  if (Array.isArray(rawChoice.addFlags)) choice.addFlags = rawChoice.addFlags;
  if (Array.isArray(rawChoice.removeFlags)) choice.removeFlags = rawChoice.removeFlags;
  if (rawChoice.queueCard) {
    choice.queueCard = rawChoice.queueCard;
  } else if (defaultQueueId) {
    choice.queueCard = { id: defaultQueueId, delay: defaultDelay };
  }
  return choice;
}

export function buildDynastyEvent(dynastyId, eventDef) {
  const fullEventId = `${dynastyId}_${eventDef.id}`;
  const stages = eventDef.stages || {};

  // Pre-resolve stage IDs so automatic queueCard chaining always points to the exact card id
  const ids = {};
  for (const spec of STAGE_KEYS) {
    const stage = stages[spec.prop];
    if (!stage) continue;
    ids[spec.prop] = stage.id || `${fullEventId}_${spec.suffix}`;
  }

  const cards = [];

  for (const spec of STAGE_KEYS) {
    const stage = stages[spec.prop];
    if (!stage) continue;

    let defaultLeftQueue = null;
    let defaultRightQueue = null;
    let defaultDelay = 1;
    if (spec.prop === 'intro') {
      defaultLeftQueue = ids.branchLeft || ids.climax || null;
      defaultRightQueue = ids.branchRight || ids.climax || null;
      defaultDelay = 1;
    } else if (spec.prop === 'branchLeft' || spec.prop === 'branchRight') {
      defaultLeftQueue = ids.climax || ids.epilogue || null;
      defaultRightQueue = ids.climax || ids.epilogue || null;
      defaultDelay = 2;
    } else if (spec.prop === 'climax') {
      defaultLeftQueue = ids.epilogue || null;
      defaultRightQueue = ids.epilogue || null;
      defaultDelay = 2;
    }

    const card = {
      id: ids[spec.prop],
      dynasties: [dynastyId],
      eventId: fullEventId,
      eventTitle: eventDef.title,
      characterId: stage.characterId || stage.char,
      prompt: stage.prompt,
      left: normalizeChoice(stage.left || stage.l, defaultLeftQueue, defaultDelay),
      right: normalizeChoice(stage.right || stage.r, defaultRightQueue, defaultDelay),
    };

    if (spec.isFollowUp) {
      card.isFollowUpOnly = true;
    } else {
      card.unique = eventDef.unique !== undefined ? Boolean(eventDef.unique) : true;
      card.weight = typeof eventDef.weight === 'number' ? eventDef.weight : 1.25;
    }

    cards.push(card);
  }

  return {
    cards,
    eventMeta: {
      id: fullEventId,
      dynastyId,
      title: eventDef.title,
      cardIds: cards.map((c) => c.id),
    },
  };
}

export function buildDynastyDeck(dynastyId, events) {
  const cards = [];
  const eventList = [];

  for (const eventDef of events) {
    const built = buildDynastyEvent(dynastyId, eventDef);
    cards.push(...built.cards);
    eventList.push(built.eventMeta);
  }

  return {
    dynastyId,
    cards,
    events: eventList,
  };
}
