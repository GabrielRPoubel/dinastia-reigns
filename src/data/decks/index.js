const DECK_LOADERS = {
  han: () => import('./han.js').then((m) => m.HAN_DECK),
  tang: () => import('./tang.js').then((m) => m.TANG_DECK),
  song: () => import('./song.js').then((m) => m.SONG_DECK),
  ming: () => import('./ming.js').then((m) => m.MING_DECK),
  qin: () => import('./qin.js').then((m) => m.QIN_DECK),
  yuan: () => import('./yuan.js').then((m) => m.YUAN_DECK),
};

export const DYNASTY_IDS = Object.keys(DECK_LOADERS);

export const DYNASTY_EVENT_COUNTS = {
  han: 36,
  tang: 36,
  song: 36,
  ming: 36,
  qin: 36,
  yuan: 36,
};

const LOADED_DECKS = new Map();
const PENDING_LOADS = new Map();
const LOADED_CARD_BY_ID = new Map();

function indexDeckCards(deck) {
  if (!deck || !Array.isArray(deck.cards)) return;
  for (const card of deck.cards) {
    if (card && typeof card.id === 'string') {
      LOADED_CARD_BY_ID.set(card.id, card);
    }
  }
}

export function getDynastyEventCount(dynastyId) {
  const loaded = LOADED_DECKS.get(dynastyId);
  if (loaded && Array.isArray(loaded.events)) {
    return loaded.events.length;
  }
  return DYNASTY_EVENT_COUNTS[dynastyId] ?? 0;
}

export function isDynastyDeckLoaded(dynastyId) {
  return LOADED_DECKS.has(dynastyId);
}

export function getLoadedDeck(dynastyId) {
  return LOADED_DECKS.get(dynastyId) ?? null;
}

export function getLoadedCardsForDynasty(dynastyId) {
  const deck = LOADED_DECKS.get(dynastyId);
  return deck && Array.isArray(deck.cards) ? deck.cards : [];
}

export function getLoadedCardById(cardId) {
  return LOADED_CARD_BY_ID.get(cardId);
}

export function loadDynastyDeck(dynastyId) {
  if (!dynastyId || !(dynastyId in DECK_LOADERS)) {
    return Promise.resolve(null);
  }
  if (LOADED_DECKS.has(dynastyId)) {
    return Promise.resolve(LOADED_DECKS.get(dynastyId));
  }
  if (PENDING_LOADS.has(dynastyId)) {
    return PENDING_LOADS.get(dynastyId);
  }

  const promise = DECK_LOADERS[dynastyId]()
    .then((deck) => {
      if (deck) {
        LOADED_DECKS.set(dynastyId, deck);
        indexDeckCards(deck);
      }
      return deck ?? null;
    })
    .finally(() => {
      PENDING_LOADS.delete(dynastyId);
    });

  PENDING_LOADS.set(dynastyId, promise);
  return promise;
}

export async function loadAllDynastyDecks() {
  const entries = await Promise.all(
    DYNASTY_IDS.map(async (id) => [id, await loadDynastyDeck(id)])
  );
  return Object.fromEntries(entries);
}
